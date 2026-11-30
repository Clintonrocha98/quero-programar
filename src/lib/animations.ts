import { gsap } from '@/lib/gsap'

type Preset = (targets: gsap.TweenTarget, vars?: gsap.TweenVars) => gsap.core.Tween

// Os presets terminam no estilo natural do elemento.
// Assim, com reduced motion (nenhum tween roda), o conteúdo já aparece completo.

export const fadeUp: Preset = (targets, vars) =>
  gsap.from(targets, { opacity: 0, y: 4, duration: 0.2, ease: 'power2.out', ...vars })

export const dropIn: Preset = (targets, vars) =>
  gsap.from(targets, { opacity: 0, y: -12, duration: 0.35, ease: 'back.out(2)', ...vars })

export const growUp: Preset = (targets, vars) =>
  gsap.from(targets, { scaleY: 0, duration: 0.45, ease: 'power3.out', ...vars })

export const spinOnce: Preset = (targets, vars) =>
  gsap.from(targets, { rotation: 360, duration: 0.7, ease: 'power1.inOut', ...vars })

export const dashFlow: Preset = (targets, vars) =>
  gsap.from(targets, { strokeDashoffset: 32, duration: 1.2, ease: 'none', ...vars })

export const typewriter = (targets: gsap.TweenTarget, characters: number, vars?: gsap.TweenVars) =>
  gsap.fromTo(
    targets,
    { clipPath: 'inset(0 100% 0 0)' },
    { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: `steps(${characters})`, ...vars },
  )

export const caretBlink: Preset = (targets, vars) =>
  gsap.to(targets, { opacity: 0, duration: 0.5, ease: 'steps(1)', repeat: -1, yoyo: true, ...vars })
