import type { Condition } from './types'

export function ventricularSystole(phase: number): number {
  if (phase < 0.04) return phase / 0.04
  if (phase < 0.32) return 1
  if (phase < 0.42) return 1 - (phase - 0.32) / 0.1
  return 0
}

export function atrialSystole(phase: number): number {
  if (phase < 0.82) return 0
  if (phase < 0.9) return (phase - 0.82) / 0.08
  if (phase < 0.98) return 1 - (phase - 0.9) / 0.08
  return 0
}

export function aorticOpen(phase: number): number {
  if (phase < 0.05) return 0
  if (phase < 0.1) return (phase - 0.05) / 0.05
  if (phase < 0.3) return 1
  if (phase < 0.36) return 1 - (phase - 0.3) / 0.06
  return 0
}

export function mitralOpen(phase: number): number {
  if (phase > 0.4 && phase < 0.82) {
    const t = (phase - 0.4) / 0.42
    return 0.85 + 0.15 * Math.sin(t * Math.PI)
  }
  if (phase >= 0.82 && phase < 0.96) return 1
  return 0
}

export type ChamberScales = {
  lv: number
  rv: number
  la: number
  ra: number
}

export function chamberScales(
  phase: number,
  condition: Condition,
  quiver: number,
): ChamberScales {
  const v = ventricularSystole(phase)
  const a = atrialSystole(phase)
  const ef = condition.ejectionFraction
  const squeeze = 0.2 + ef * 0.18

  let la = 1 - 0.1 * a + 0.06 * v
  let ra = 1 - 0.1 * a + 0.05 * v

  if (condition.rhythm === 'afib') {
    la = 1.04 + quiver * 0.045
    ra = 1.03 + quiver * 0.04
  }

  return {
    lv: 1 - squeeze * v,
    rv: 1 - squeeze * 0.85 * v,
    la,
    ra,
  }
}

export function afibQuiver(time: number): number {
  return (
    Math.sin(time * 28.3) * 0.45 +
    Math.sin(time * 41.7) * 0.3 +
    Math.sin(time * 19.1) * 0.25
  )
}
