export interface Point {
  x: number
  y: number
}

export interface Contact {
  length: number
  exit: number
  impact: number
}

const SAMPLE_STEP = 2

export function pointOnLine(source: Point, target: Point, distance: number): Point {
  const length = Math.hypot(target.x - source.x, target.y - source.y) || 1
  const fraction = distance / length

  return { x: source.x + (target.x - source.x) * fraction, y: source.y + (target.y - source.y) * fraction }
}

function insideNode(node: SVGGraphicsElement | null, center: Point, point: Point) {
  const nodeElement = node?.getCTM()

  if (!node || !nodeElement) {
    return false
  }

  const localPoint = new DOMPoint(point.x - center.x, point.y - center.y)

  return [...node.querySelectorAll<SVGGeometryElement>('polygon, path, ellipse, rect')]
    .filter((shape) => shape.ownerSVGElement === node.ownerSVGElement)
    .some((shape) => {
      const fromShape = shape.getCTM()
      return (
        fromShape !== null &&
        shape.isPointInFill(localPoint.matrixTransform(nodeElement.inverse().multiply(fromShape).inverse()))
      )
    })
}

/**
 * Measures on the drawing where the line between two nodes leaves the source silhouette and enters the target silhouette.
 * The measure uses the real node shape, so it is correct for a tall block seen from the back and a low block seen from the front.
 */
export function segmentContact(root: Element, from: string, to: string, source: Point, target: Point): Contact {
  const length = Math.hypot(target.x - source.x, target.y - source.y)
  const fromNode = root.querySelector<SVGGraphicsElement>(`[data-scene-node="${from}"]`)
  const toNode = root.querySelector<SVGGraphicsElement>(`[data-scene-node="${to}"]`)
  let exit = 0
  let impact = length

  while (exit < length && insideNode(fromNode, source, pointOnLine(source, target, exit))) {
    exit += SAMPLE_STEP
  }

  for (let distance = exit; distance < length; distance += SAMPLE_STEP) {
    if (insideNode(toNode, target, pointOnLine(source, target, distance))) {
      impact = distance
      break
    }
  }

  return { length, exit, impact }
}
