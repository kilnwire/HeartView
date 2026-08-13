import { useLayoutEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { aorticOpen, mitralOpen } from '../cardiac'
import { useHeart } from '../state/HeartContext'
import { COLORS } from './materials'
import { PartGroup } from './PartGroup'

function AnimatedLeaflets({
  count,
  radius,
  getOpen,
  maxOpen,
  color,
}: {
  count: 2 | 3
  radius: number
  getOpen: () => number
  maxOpen: number
  color: string
}) {
  const group = useRef<THREE.Group>(null)

  useLayoutEffect(() => {
    if (!group.current) return
    group.current.children.forEach((child, i) => {
      child.rotation.y = (i / count) * Math.PI * 2
    })
  }, [count])

  useFrame(() => {
    if (!group.current) return
    const t = Math.min(getOpen(), maxOpen)
    const tilt = 0.12 + t * 0.7
    group.current.children.forEach((child) => {
      child.rotation.x = tilt
    })
  })

  return (
    <group ref={group}>
      {Array.from({ length: count }, (_, i) => (
        <mesh key={i} castShadow>
          <sphereGeometry args={[radius * 0.7, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshPhysicalMaterial
            color={color}
            roughness={0.32}
            metalness={0.04}
            side={THREE.DoubleSide}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
    </group>
  )
}

function ValveRing({
  highlight,
  color,
}: {
  highlight: boolean
  color: string
}) {
  return (
    <mesh>
      <torusGeometry args={[1, 0.14, 10, 24]} />
      <meshPhysicalMaterial color={highlight ? COLORS.highlight : color} roughness={0.4} />
    </mesh>
  )
}

export function Valves() {
  const { condition, phaseRef, hoveredPart, selectedPart } = useHeart()
  const aoOpen = useRef(0)
  const moOpen = useRef(0)

  const aorticMax = condition.aorticStenosis ? 0.28 : 1
  const mitralMax = condition.mitralRegurg ? 0.55 : 1
  const valveColor = condition.aorticStenosis ? COLORS.valveStenotic : COLORS.valve

  useFrame(() => {
    aoOpen.current = aorticOpen(phaseRef.current)
    moOpen.current = mitralOpen(phaseRef.current)
  })

  return (
    <>
      <PartGroup id="aorticValve">
        <group position={[0.02, 0.5, 0.02]} rotation={[Math.PI, 0, 0]} scale={0.13}>
          <ValveRing
            highlight={hoveredPart === 'aorticValve' || selectedPart === 'aorticValve'}
            color={valveColor}
          />
          <AnimatedLeaflets
            count={3}
            radius={0.92}
            getOpen={() => aoOpen.current}
            maxOpen={aorticMax}
            color={valveColor}
          />
        </group>
      </PartGroup>

      <PartGroup id="pulmonaryValve">
        <group position={[0.16, 0.5, 0.38]} rotation={[Math.PI * 0.85, 0.15, 0]} scale={0.11}>
          <ValveRing
            highlight={hoveredPart === 'pulmonaryValve' || selectedPart === 'pulmonaryValve'}
            color={COLORS.valve}
          />
          <AnimatedLeaflets
            count={3}
            radius={0.9}
            getOpen={() => aoOpen.current}
            maxOpen={1}
            color={COLORS.valve}
          />
        </group>
      </PartGroup>

      <PartGroup id="mitralValve">
        <group position={[-0.16, 0.22, -0.08]} rotation={[1.15, 0.2, 0.1]} scale={0.16}>
          <ValveRing
            highlight={hoveredPart === 'mitralValve' || selectedPart === 'mitralValve'}
            color={COLORS.valve}
          />
          <AnimatedLeaflets
            count={2}
            radius={0.94}
            getOpen={() => moOpen.current}
            maxOpen={mitralMax}
            color={COLORS.valve}
          />
        </group>
      </PartGroup>

      <PartGroup id="tricuspidValve">
        <group position={[0.28, 0.22, 0.16]} rotation={[1.05, -0.25, 0]} scale={0.14}>
          <ValveRing
            highlight={hoveredPart === 'tricuspidValve' || selectedPart === 'tricuspidValve'}
            color={COLORS.valve}
          />
          <AnimatedLeaflets
            count={3}
            radius={0.92}
            getOpen={() => moOpen.current}
            maxOpen={1}
            color={COLORS.valve}
          />
        </group>
      </PartGroup>
    </>
  )
}
