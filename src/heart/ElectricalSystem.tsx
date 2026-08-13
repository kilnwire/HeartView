import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useHeart } from '../state/HeartContext'
import { COLORS, tubeGeometry } from './materials'
import { CONDUCTION } from './paths'

export function ElectricalSystem() {
  const { showElectrical, phaseRef, condition } = useHeart()
  const pulse = useRef<THREE.Mesh>(null)
  const geom = useMemo(() => tubeGeometry(CONDUCTION, 0.018, 48, 8), [])
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(CONDUCTION.map((p) => new THREE.Vector3(...p))),
    [],
  )
  const pos = useMemo(() => new THREE.Vector3(), [])

  useFrame(() => {
    if (!pulse.current || !showElectrical) return
    const t = condition.rhythm === 'afib' ? (phaseRef.current * 3.4) % 1 : phaseRef.current
    curve.getPointAt(Math.min(t, 0.999), pos)
    pulse.current.position.copy(pos)
  })

  if (!showElectrical) return null

  return (
    <group>
      <mesh geometry={geom}>
        <meshBasicMaterial color={COLORS.conduction} transparent opacity={0.7} />
      </mesh>
      <mesh position={[0.62, 0.62, 0.22]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshBasicMaterial color="#ffe08a" />
      </mesh>
      <mesh ref={pulse}>
        <sphereGeometry args={[0.05, 12, 12]} />
        <meshBasicMaterial color="#fff6c8" />
      </mesh>
    </group>
  )
}
