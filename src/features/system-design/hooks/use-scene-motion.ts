import { useEffect, useRef, useState, type RefObject } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import { PILL_FONT } from '@/features/system-design/components/isometric-shapes'
import {
  linePath,
  activeConnections,
  connectionLine,
  positionAtStep,
  sceneLabels,
  stepLabelsAt,
  stepArrows,
  translation,
  stepSegments,
  sceneViewBox,
  type Camera,
  type StepLabel,
} from '@/features/system-design/lib/system-design-scene'
import { segmentContact } from '@/features/system-design/lib/system-design-silhouette'
import type { Scene } from '@/features/system-design/types/system-design'

interface SceneMotionConfig {
  scope: RefObject<Element | null>
  onSettle: () => void
}

export const PACKET_RADIUS = 7
const PACKET_SPEED = 240
const NODE_PAUSE = 0.18
const HIDDEN = PACKET_RADIUS + 2
const EXIT = { opacity: 0, duration: 0.25, ease: 'power2.out' }
const OFFSET = { duration: 0.6, ease: 'power2.inOut' }
const PILL_HIDDEN = { opacity: 0, y: -6 }
const PILL_ENTERING = { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out', immediateRender: false }

const MIN_PILL_FONT_ON_SCREEN = 11.5

/**
 * When the scene is small on the screen, the pill grows by the same ratio. This keeps the text
 * at MIN_PILL_FONT_ON_SCREEN or larger. Returns the scale of the scene on the screen.
 */
export function applyPillScale(svg: SVGSVGElement) {
  const { width, height } = svg.viewBox.animVal
  const frame = svg.getBoundingClientRect()
  const sceneScale = width && height ? Math.min(frame.width / width, frame.height / height) : 0

  if (sceneScale > 0) {
    const pillScale = Math.max(1, MIN_PILL_FONT_ON_SCREEN / (PILL_FONT * sceneScale))
    svg.style.setProperty('--pill-scale', String(pillScale))
  }

  return sceneScale
}

const byAttribute = (attribute: string, values: string[]) => values.map((value) => `[${attribute}="${value}"]`)
const items = (ids: string[]) => byAttribute('data-scene-item', ids).join(', ')
const itemsAndPills = (ids: string[]) =>
  [...byAttribute('data-scene-item', ids), ...byAttribute('data-scene-labels', ids)].join(', ')
const stepPills = (labels: StepLabel[]) =>
  byAttribute(
    'data-scene-step-label',
    labels.map((label) => label.key),
  ).join(', ')
const samePoint = (a?: { x: number; y: number }, b?: { x: number; y: number }) => a?.x === b?.x && a?.y === b?.y

function movingEntities(scene: Scene, from: number, to: number, camera: Camera) {
  return Object.keys(scene.entities).filter(
    (id) => !samePoint(positionAtStep(scene, id, from, camera), positionAtStep(scene, id, to, camera)),
  )
}

function moveNodes(timeline: gsap.core.Timeline, scene: Scene, index: number, camera: Camera, start: number) {
  const moving = movingEntities(scene, index - 1, index, camera)

  if (moving.length === 0) {
    return
  }

  moving.forEach((id) => {
    const position = positionAtStep(scene, id, index, camera)
    if (position) {
      timeline.to(`[data-scene-at="${id}"]`, { ...OFFSET, attr: { transform: translation(position) } }, start)
    }
  })

  Object.entries(scene.connections)
    .filter(([, connection]) => moving.includes(connection.from) || moving.includes(connection.to))
    .forEach(([id]) => {
      const line = connectionLine(scene, id, index, camera)
      if (line) {
        timeline.to(`[data-scene-stroke="${id}"]`, { ...OFFSET, attr: { d: linePath(line.from, line.to) } }, start)
        timeline.to(`[data-scene-at="${id}"]`, { ...OFFSET, attr: { transform: translation(line.mid) } }, start)
      }
    })

  timeline.to(
    'svg',
    {
      ...OFFSET,
      attr: { viewBox: sceneViewBox(scene, index, camera) },
      onUpdate: function (this: gsap.core.Tween) {
        this.targets<SVGSVGElement>().forEach(applyPillScale)
      },
    },
    start,
  )
}

const NUMBER_TEMPLATE = /\d+/

function countBetween(oldLabel: StepLabel, newLabel: StepLabel) {
  const from = NUMBER_TEMPLATE.exec(oldLabel.text)?.[0]
  const to = NUMBER_TEMPLATE.exec(newLabel.text)?.[0]
  const template = newLabel.text.replace(NUMBER_TEMPLATE, '#')

  return from && to && oldLabel.text.replace(NUMBER_TEMPLATE, '#') === template
    ? { from: Number(from), to: Number(to), template }
    : undefined
}

function swapLabel(
  timeline: gsap.core.Timeline,
  root: Element,
  oldLabel: StepLabel,
  newLabel: StepLabel,
  start: number,
) {
  const oldPill = stepPills([oldLabel])
  const newPill = stepPills([newLabel])
  const oldText = root.querySelector(`${oldPill} text`)
  const newText = root.querySelector(`${newPill} text`)
  const countUp = countBetween(oldLabel, newLabel)

  timeline.fromTo(oldPill, { opacity: 1, y: 0 }, { ...OFFSET, opacity: 0, immediateRender: false }, start)
  timeline.fromTo(newPill, { opacity: 0, y: 0 }, { ...OFFSET, opacity: 1, immediateRender: false }, start)

  if (!countUp || !oldText || !newText) {
    return
  }

  const value = { number: countUp.from }
  timeline.fromTo(
    value,
    { number: countUp.from },
    {
      ...OFFSET,
      number: countUp.to,
      immediateRender: false,
      onUpdate: () => {
        const text = countUp.template.replace('#', String(Math.round(value.number)))
        oldText.textContent = value.number === countUp.to ? oldLabel.text : text
        newText.textContent = value.number === countUp.from ? newLabel.text : text
      },
    },
    start,
  )
}

function buildTimeline(scene: Scene, root: Element, camera: Camera) {
  const timeline = gsap.timeline({ paused: true })
  const entityIds = Object.keys(scene.entities)
  const connectionIds = Object.keys(scene.connections)
  const labels = sceneLabels(scene)

  scene.steps.forEach((step, index) => {
    const previous = scene.steps[index - 1]
    const visibleBefore = (id: string) => previous?.visible.includes(id) ?? false
    const entering = (ids: string[]) => ids.filter((id) => step.visible.includes(id) && !visibleBefore(id))
    const leaving = (ids: string[]) => ids.filter((id) => !step.visible.includes(id) && visibleBefore(id))
    const labelsNow = stepLabelsAt(labels, step)
    const labelsBefore = stepLabelsAt(labels, previous)

    if (index === 0) {
      timeline.set(itemsAndPills([...entityIds, ...connectionIds]), { opacity: 0 })
      timeline.set(itemsAndPills(step.visible), { opacity: 1 })
      if (labels.length > 0) {
        timeline.set(stepPills(labels), { opacity: 0 })
      }
      if (labelsNow.length > 0) {
        timeline.set(stepPills(labelsNow), { opacity: 1 })
      }
      // The spacer puts the label after the sets. A seek to time 0 would undo the sets.
      // A label alone does not make the timeline longer, so the next step would start before it.
      timeline.to({}, { duration: 0.01 })
      timeline.addLabel(step.id)
      return
    }

    const leavingEntities = leaving(entityIds)
    const leavingConnections = leaving(connectionIds)
    const swaps = labelsNow.flatMap((newLabel) => {
      const oldLabel = labelsBefore.find((label) => label.target === newLabel.target && label !== newLabel)
      return oldLabel ? [{ oldLabel, newLabel }] : []
    })
    const swapped = new Set(swaps.flatMap(({ oldLabel, newLabel }) => [oldLabel, newLabel]))
    const leavingLabels = labelsBefore.filter((label) => !labelsNow.includes(label) && !swapped.has(label))
    const start = timeline.duration()

    moveNodes(timeline, scene, index, camera, start)
    swaps.forEach(({ oldLabel, newLabel }) => {
      swapLabel(timeline, root, oldLabel, newLabel, start)
    })

    if (leavingEntities.length > 0) {
      timeline.to(itemsAndPills(leavingEntities), { ...EXIT, y: 8 }, start)
    }
    if (leavingConnections.length > 0) {
      timeline.to(items(leavingConnections), EXIT, start)
    }
    if (leavingLabels.length > 0) {
      timeline.to(stepPills(leavingLabels), EXIT, start)
    }

    const hadExit = leavingEntities.length + leavingConnections.length + leavingLabels.length > 0
    const entry = start + (hadExit ? 0.15 : 0)
    const enteringEntities = entering(entityIds)
    const enteringLabels = labelsNow.filter((label) => !labelsBefore.includes(label) && !swapped.has(label))
    const labelsOnStayingNodes = enteringLabels.filter((label) => !enteringEntities.includes(label.target))

    enteringEntities.forEach((id, order) => {
      const pills = [
        `[data-scene-labels="${id}"] [data-scene-label]:not([data-scene-step-label])`,
        ...byAttribute(
          'data-scene-step-label',
          enteringLabels.filter((label) => label.target === id).map((label) => label.key),
        ),
      ]

      timeline.fromTo(
        itemsAndPills([id]),
        { opacity: 0, y: -16 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', immediateRender: false },
        entry + order * 0.06,
      )
      timeline.fromTo(pills.join(', '), PILL_HIDDEN, PILL_ENTERING, '<0.15')
    })

    if (labelsOnStayingNodes.length > 0) {
      timeline.fromTo(stepPills(labelsOnStayingNodes), PILL_HIDDEN, PILL_ENTERING, entry)
    }

    const activeIds = activeConnections(scene, index)

    entering(connectionIds).forEach((id) => {
      const stroke = root.querySelector<SVGPathElement>(`[data-scene-stroke="${id}"]`)
      const connection = scene.connections[id]
      const line = connectionLine(scene, id, index, camera)

      if (!stroke || !connection || !line || !activeIds.has(id)) {
        timeline.fromTo(
          items([id]),
          { opacity: 0 },
          { opacity: 1, duration: 0.4, ease: 'power2.out', immediateRender: false },
          entry + 0.1,
        )
        return
      }

      const length = Math.hypot(line.to.x - line.from.x, line.to.y - line.from.y)
      const drawsFromTarget = visibleBefore(connection.to) && !visibleBefore(connection.from)

      // React draws the dashes of an inactive connection. clearProps removes the draw dash and gives back the dashes.
      timeline.set(items([id]), { opacity: 1 }, entry + 0.1)
      timeline.fromTo(
        stroke,
        { strokeDasharray: length, strokeDashoffset: drawsFromTarget ? -length : length },
        {
          strokeDashoffset: 0,
          duration: 0.4,
          ease: 'power2.out',
          clearProps: 'strokeDasharray,strokeDashoffset',
          immediateRender: false,
        },
        entry + 0.1,
      )
    })

    timeline.addLabel(step.id)
  })

  return timeline
}

function buildPackets(scene: Scene, index: number, root: Element) {
  const packets = gsap.timeline()
  const segments = stepSegments(scene.steps[index])
  const flows = new Set(segments.map((segment) => segment.flow))

  flows.forEach((flow) => {
    const trip = gsap.timeline({ repeat: -1, repeatDelay: 0.7 })
    let departure = 0

    segments
      .filter((segment) => segment.flow === flow)
      .forEach((segment) => {
        const path = root.querySelector<SVGPathElement>(`[data-scene-segment="${segment.key}"]`)
        const packet = root.querySelector(`[data-scene-packet="${segment.key}"]`)
        const echo = root.querySelector(`[data-scene-echo="${segment.key}"]`)
        const node = root.querySelector(`[data-scene-node="${segment.to}"]`)

        if (!path || !packet || !echo || !node) {
          return
        }

        // The packet moves below the nodes. It hides when it hits the target and shows again on the other side.
        const length = path.getTotalLength()
        const { exit, impact } = segmentContact(
          root,
          segment.from,
          segment.to,
          path.getPointAtLength(0),
          path.getPointAtLength(length),
        )
        const start = Math.max(0, exit - HIDDEN)
        const end = Math.min(length, impact + HIDDEN)
        const hit = departure + (impact - start) / PACKET_SPEED
        const arrival = departure + (end - start) / PACKET_SPEED
        const contact = path.getPointAtLength(impact)
        const progress = { distance: start }
        const place = () => {
          const point = path.getPointAtLength(progress.distance)
          gsap.set(packet, { x: point.x, y: point.y })
        }

        place()
        gsap.set(echo, { attr: { cx: contact.x, cy: contact.y } })
        trip.set(packet, { opacity: 1 }, departure)
        trip.fromTo(
          progress,
          { distance: start },
          { distance: end, duration: arrival - departure, ease: 'none', onUpdate: place },
          departure,
        )
        trip.set(packet, { opacity: 0 }, arrival)
        trip.fromTo(node, { y: 0 }, { y: -4, duration: 0.12, ease: 'power2.out', yoyo: true, repeat: 1 }, hit)
        trip.fromTo(
          echo,
          { scale: 1 / 4, opacity: 0.9 },
          {
            scale: 1,
            opacity: 0,
            duration: 0.5,
            ease: 'power2.out',
            transformOrigin: '50% 50%',
            immediateRender: false,
          },
          hit,
        )
        departure = arrival + NODE_PAUSE
      })

    packets.add(trip, 0)
  })

  return packets
}

/** When a node moves, all arrows move. They hide and show again after the node stops. */
function revealNewArrows(scene: Scene, source: number, index: number, camera: Camera, root: Element, delay: number) {
  const nodesMoved = movingEntities(scene, source, index, camera).length > 0
  const prerequisites = new Set(nodesMoved ? [] : stepArrows(scene, source).map((arrow) => arrow.key))
  const newArrows = [...root.querySelectorAll('[data-scene-arrow]')].filter(
    (arrow) => !prerequisites.has(arrow.getAttribute('data-scene-arrow') ?? ''),
  )

  if (newArrows.length > 0) {
    gsap.fromTo(newArrows, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power2.out', delay: delay })
  }
}

/**
 * Each step is a timeline label. A step change moves the timeline to that label.
 * A jump of more than one step (a far dot, a goal) goes there immediately.
 */
export function useSceneMotion(scene: Scene, index: number, camera: Camera, { scope, onSettle }: SceneMotionConfig) {
  const timeline = useRef<gsap.core.Timeline | null>(null)
  const packets = useRef<gsap.core.Timeline | null>(null)
  const transition = useRef<gsap.core.Tween | null>(null)
  const isFirstRun = useRef(true)
  const previousIndex = useRef(index)
  const source = useRef(index)
  const packetDelay = useRef(0)
  const [scenePaused, setScenePaused] = useState<Scene | null>(null)
  const paused = scenePaused === scene
  const pausedNow = useRef(paused)

  useEffect(() => {
    pausedNow.current = paused
  }, [paused])

  useGSAP(
    () => {
      if (scope.current) {
        timeline.current = buildTimeline(scene, scope.current, camera)
      }
      return () => {
        timeline.current = null
        isFirstRun.current = true
      }
    },
    { scope, dependencies: [scene, camera] },
  )

  useGSAP(
    () => {
      const timelineLabel = scene.steps[index]?.id
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const longJump = Math.abs(index - previousIndex.current) > 1

      source.current = previousIndex.current
      previousIndex.current = index
      // Fast clicks do not add transitions. The previous one ends immediately, and only the new step animates.
      transition.current?.progress(1).kill()

      if (!timeline.current || !timelineLabel) {
        return
      }

      if (isFirstRun.current || reducedMotion || longJump) {
        // Without `false`, the seek stops onUpdate, and the pill count keeps the number of a different step.
        timeline.current.seek(timelineLabel, false)
        packetDelay.current = 0
      } else {
        transition.current = timeline.current.tweenTo(timelineLabel)
        packetDelay.current = transition.current.duration()
      }

      isFirstRun.current = false
    },
    { scope, dependencies: [scene, camera, index] },
  )

  // Packets and arrows measure the node shapes. The measure waits until the transition ends and the nodes stop.
  useGSAP(
    (_context, contextSafe) => {
      const root = scope.current
      const delay = packetDelay.current
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      gsap.delayedCall(delay, onSettle)

      if (root && contextSafe && !reducedMotion) {
        if (delay > 0) {
          revealNewArrows(scene, source.current, index, camera, root, delay)
        }
        gsap.delayedCall(
          delay,
          contextSafe(() => {
            packets.current = buildPackets(scene, index, root).paused(pausedNow.current)
          }),
        )
      }

      return () => {
        packets.current = null
      }
    },
    { scope, dependencies: [scene, camera, index], revertOnUpdate: true },
  )

  const togglePause = () => {
    packets.current?.paused(!paused)
    setScenePaused(paused ? null : scene)
  }

  return { paused, togglePause }
}
