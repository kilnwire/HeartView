import { useMemo, type ReactNode } from 'react'
import type { ThreeEvent } from '@react-three/fiber'
import type { PartId } from '../types'
import { useHeart } from '../state/HeartContext'

function usePartPointer(id: PartId) {
  const { setHoveredPart, setSelectedPart } = useHeart()

  return useMemo(
    () => ({
      onPointerOver: (e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation()
        setHoveredPart(id)
        document.body.style.cursor = 'pointer'
      },
      onPointerOut: () => {
        setHoveredPart(null)
        document.body.style.cursor = 'auto'
      },
      onClick: (e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation()
        setSelectedPart(id)
      },
    }),
    [id, setHoveredPart, setSelectedPart],
  )
}

export function PartGroup({
  id,
  children,
}: {
  id: PartId
  children: ReactNode
}) {
  const pointer = usePartPointer(id)
  return (
    <group
      onPointerOver={pointer.onPointerOver}
      onPointerOut={pointer.onPointerOut}
      onClick={pointer.onClick}
    >
      {children}
    </group>
  )
}
