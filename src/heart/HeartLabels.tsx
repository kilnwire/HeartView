import { Html, Line } from '@react-three/drei'
import { ANATOMY, ALL_PARTS, MAJOR_PARTS } from '../data/anatomy'
import { useHeart } from '../state/HeartContext'
import type { PartId } from '../types'

export function HeartLabels() {
  const { labelMode, hoveredPart, selectedPart } = useHeart()
  if (labelMode === 'off' && !hoveredPart && !selectedPart) return null

  const visible: PartId[] =
    labelMode === 'all' ? ALL_PARTS : labelMode === 'major' ? MAJOR_PARTS : []

  const extra = [hoveredPart, selectedPart].filter(
    (id): id is PartId => !!id && !visible.includes(id),
  )

  const ids = [...visible, ...extra]

  return (
    <group>
      {ids.map((id) => {
        const part = ANATOMY[id]
        const active = hoveredPart === id || selectedPart === id
        return (
          <group key={id}>
            <Line
              points={[part.position, part.labelOffset]}
              color={active ? '#f3d38a' : '#8ea0b5'}
              lineWidth={active ? 1.5 : 1}
              transparent
              opacity={active ? 0.95 : 0.55}
              raycast={() => undefined}
            />
            <Html
              position={part.labelOffset}
              center
              distanceFactor={10}
              style={{ pointerEvents: 'none' }}
            >
              <div className={`heart-label${active ? ' is-active' : ''}`}>
                {part.name}
              </div>
            </Html>
          </group>
        )
      })}
    </group>
  )
}
