import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useHeart } from '../state/HeartContext'
import {
  FLOW_BLUE,
  FLOW_BLUE_IVC,
  FLOW_MR_LEAK,
  FLOW_RED,
  curveFrom,
} from './paths'

const BLUE_COUNT = 90
const RED_COUNT = 110
const LEAK_COUNT = 36

function useParticleSystem(
  points: [number, number, number][],
  count: number,
  color: string,
  radius: number,
  speedMul: number,
  enabled: boolean,
) {
  const mesh = useRef<THREE.InstancedMesh>(null)
  const curve = useMemo(() => curveFrom(points), [points])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const offsets = useMemo(
    () => Float32Array.from({ length: count }, (_, i) => i / count),
    [count],
  )
  const { playing, speed, phaseRef } = useHeart()
  const pos = useMemo(() => new THREE.Vector3(), [])

  useFrame((_, dt) => {
    if (!mesh.current || !enabled) return
    const flow = playing ? dt * speedMul * speed * (0.35 + 0.65 * (0.4 + Math.sin(phaseRef.current * Math.PI * 2) * 0.15)) : 0
    for (let i = 0; i < count; i++) {
      offsets[i] = (offsets[i] + flow) % 1
      curve.getPointAt(offsets[i], pos)
      dummy.position.copy(pos)
      dummy.scale.setScalar(radius)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    }
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} visible={enabled}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </instancedMesh>
  )
}

export function BloodFlow() {
  const { showFlow, condition } = useHeart()
  const speed = 0.22 * (condition.ejectionFraction / 0.6)

  const blueA = useParticleSystem(FLOW_BLUE, BLUE_COUNT, '#6ea0ff', 0.035, speed, showFlow)
  const blueB = useParticleSystem(FLOW_BLUE_IVC, BLUE_COUNT, '#7aa8ff', 0.032, speed, showFlow)
  const red = useParticleSystem(
    FLOW_RED,
    RED_COUNT,
    condition.aorticStenosis ? '#ff8a6a' : '#ff5a52',
    0.036,
    condition.aorticStenosis ? speed * 0.7 : speed,
    showFlow,
  )
  const leak = useParticleSystem(
    FLOW_MR_LEAK,
    LEAK_COUNT,
    '#ff6b63',
    0.03,
    speed * 0.85,
    showFlow && condition.mitralRegurg,
  )

  return (
    <group>
      {blueA}
      {blueB}
      {red}
      {leak}
    </group>
  )
}
