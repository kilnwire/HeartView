import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { afibQuiver, chamberScales } from '../cardiac'
import { useHeart } from '../state/HeartContext'
import { COLORS, deformGeometry, tubeGeometry } from './materials'
import {
  AORTA,
  ARCH_BRANCHES,
  IVC,
  LAD,
  LCX,
  PA_LEFT,
  PA_RIGHT,
  PULMONARY,
  PV_PATHS,
  RCA,
  SVC,
} from './paths'
import { PartGroup } from './PartGroup'
import { Valves } from './Valves'
import { BloodFlow } from './BloodFlow'
import { HeartLabels } from './HeartLabels'
import { ElectricalSystem } from './ElectricalSystem'
import type { PartId } from '../types'

function useHighlight(id: PartId) {
  const { hoveredPart, selectedPart } = useHeart()
  return hoveredPart === id || selectedPart === id
}

const EMPTY_CLIP: THREE.Plane[] = []

function useClipPlanes() {
  const { cutaway } = useHeart()
  const planes = useMemo(() => [new THREE.Plane(new THREE.Vector3(0, 0, -1), 0.22)], [])
  return cutaway ? planes : EMPTY_CLIP
}

function MuscleMat({
  color,
  side = THREE.FrontSide,
}: {
  color: string
  side?: THREE.Side
}) {
  const clip = useClipPlanes()
  return (
    <meshPhysicalMaterial
      color={color}
      roughness={0.52}
      metalness={0.04}
      clearcoat={0.18}
      clearcoatRoughness={0.45}
      sheen={0.35}
      sheenColor="#ff9a90"
      sheenRoughness={0.7}
      side={side}
      clippingPlanes={clip}
      clipShadows
    />
  )
}

function VesselMat({ color }: { color: string }) {
  const clip = useClipPlanes()
  return (
    <meshPhysicalMaterial
      color={color}
      roughness={0.38}
      metalness={0.08}
      clearcoat={0.25}
      clearcoatRoughness={0.4}
      clippingPlanes={clip}
    />
  )
}

function lvGeometry(wall: number) {
  const g = new THREE.SphereGeometry(0.72, 48, 36)
  return deformGeometry(g, (v) => {
    v.y *= 1.28
    v.x *= 1.05
    if (v.y < 0) {
      const t = -v.y / 0.72
      v.y -= t * 0.22
      v.x *= 1 - t * 0.12
      v.z *= 1 - t * 0.08
    } else {
      v.y *= 0.82
    }
    v.multiplyScalar(0.95 + wall * 0.08)
  })
}

function rvGeometry() {
  const g = new THREE.SphereGeometry(0.58, 40, 32)
  return deformGeometry(g, (v) => {
    v.x *= 0.85
    v.y *= 1.15
    v.z *= 1.05
    if (v.x < 0) v.x *= 0.45
    if (v.y < 0) v.y *= 1.12
  })
}

function atriumGeometry(side: 'left' | 'right') {
  const g = new THREE.SphereGeometry(0.42, 36, 28)
  return deformGeometry(g, (v) => {
    v.y *= 0.85
    v.x *= 1.08
    v.z *= 0.95
    if (side === 'left' && v.x < 0) v.x *= 1.15
    if (side === 'right' && v.x > 0) v.x *= 1.12
  })
}

export function AnatomicalHeart() {
  const { condition, phaseRef, playing, speed } = useHeart()
  const root = useRef<THREE.Group>(null)
  const lvRef = useRef<THREE.Group>(null)
  const rvRef = useRef<THREE.Group>(null)
  const laRef = useRef<THREE.Group>(null)
  const raRef = useRef<THREE.Group>(null)
  const apexRef = useRef<THREE.Group>(null)

  const lvGeom = useMemo(() => lvGeometry(condition.lvWall), [condition.lvWall])
  const rvGeom = useMemo(() => rvGeometry(), [])
  const laGeom = useMemo(() => atriumGeometry('left'), [])
  const raGeom = useMemo(() => atriumGeometry('right'), [])
  const septumGeom = useMemo(() => {
    const g = new THREE.SphereGeometry(0.55, 32, 24)
    return deformGeometry(g, (v) => {
      v.x *= 0.22
      v.y *= 1.15
      v.z *= 0.85
    })
  }, [])
  const paLeftGeom = useMemo(() => tubeGeometry(PA_LEFT, 0.1), [])
  const paRightGeom = useMemo(() => tubeGeometry(PA_RIGHT, 0.1), [])
  const pvGeoms = useMemo(() => PV_PATHS.map((pts) => tubeGeometry(pts, 0.07)), [])
  const archGeoms = useMemo(
    () => ARCH_BRANCHES.map((pts) => tubeGeometry(pts, 0.055, 24, 8)),
    [],
  )
  const fatGeom = useMemo(
    () =>
      tubeGeometry(
        [
          [0.55, 0.28, 0.25],
          [0.2, 0.32, 0.4],
          [-0.15, 0.34, 0.22],
          [-0.45, 0.3, -0.05],
          [-0.4, 0.26, -0.32],
        ],
        0.055,
        48,
        8,
      ),
    [],
  )

  const lvColor = condition.infarct
    ? COLORS.myocardiumDeep
    : condition.lvWall > 1.2
      ? COLORS.hypertrophic
      : COLORS.myocardium
  const lvHi = useHighlight('lv')
  const rvHi = useHighlight('rv')
  const laHi = useHighlight('la')
  const raHi = useHighlight('ra')
  const apexHi = useHighlight('apex')
  const sepHi = useHighlight('septum')

  useFrame((state) => {
    const phase = phaseRef.current
    const quiver = condition.rhythm === 'afib' ? afibQuiver(state.clock.elapsedTime) : 0
    const scales = chamberScales(phase, condition, quiver)
    lvRef.current?.scale.setScalar(scales.lv * condition.lvDilate)
    rvRef.current?.scale.setScalar(scales.rv * condition.rvDilate)
    laRef.current?.scale.setScalar(scales.la * condition.laDilate)
    raRef.current?.scale.setScalar(scales.ra * condition.raDilate)
    apexRef.current?.scale.setScalar(scales.lv * condition.lvDilate)

    if (root.current && playing) {
      root.current.position.y = Math.max(0, Math.sin(phase * Math.PI * 2) * 0.004 * speed)
    }
  })

  return (
    <group ref={root} rotation={[-0.38, 0.52, 0.12]} position={[0, 0.08, 0]}>
      <group ref={lvRef} position={[-0.16, -0.18, 0.0]}>
        <PartGroup id="lv">
          <mesh geometry={lvGeom} castShadow receiveShadow>
            <MuscleMat color={lvHi ? COLORS.highlight : lvColor} />
          </mesh>
          <mesh geometry={lvGeom} scale={0.72}>
            <MuscleMat color={COLORS.cavity} side={THREE.BackSide} />
          </mesh>
          <mesh position={[0.3, 0.06, 0.32]} scale={[0.9, 1.08, 0.72]} castShadow receiveShadow>
            <sphereGeometry args={[0.5, 32, 24]} />
            <MuscleMat color={lvHi ? COLORS.highlight : lvColor} />
          </mesh>
        </PartGroup>
        {condition.infarct ? <InfarctPatch /> : null}
      </group>

      <group ref={apexRef} position={[-0.28, -1.18, 0.1]}>
        <PartGroup id="apex">
          <mesh castShadow>
            <sphereGeometry args={[0.16, 24, 16]} />
            <MuscleMat color={apexHi ? COLORS.highlight : lvColor} />
          </mesh>
        </PartGroup>
      </group>

      <group ref={rvRef} position={[0.38, -0.08, 0.38]}>
        <PartGroup id="rv">
          <mesh geometry={rvGeom} castShadow receiveShadow>
            <MuscleMat color={rvHi ? COLORS.highlight : COLORS.myocardium} />
          </mesh>
          <mesh geometry={rvGeom} scale={0.72}>
            <MuscleMat color={COLORS.cavity} side={THREE.BackSide} />
          </mesh>
        </PartGroup>
      </group>

      <group ref={laRef} position={[-0.4, 0.5, -0.36]}>
        <PartGroup id="la">
          <mesh geometry={laGeom} castShadow receiveShadow>
            <MuscleMat color={laHi ? COLORS.highlight : COLORS.myocardium} />
          </mesh>
          <mesh geometry={laGeom} scale={0.7}>
            <MuscleMat color={COLORS.cavity} side={THREE.BackSide} />
          </mesh>
          <mesh position={[-0.28, 0.08, 0.06]} rotation={[0.2, 0.4, 0.8]} castShadow>
            <sphereGeometry args={[0.16, 20, 16]} />
            <MuscleMat color={COLORS.myocardiumDeep} />
          </mesh>
        </PartGroup>
      </group>

      <group ref={raRef} position={[0.5, 0.5, 0.12]}>
        <PartGroup id="ra">
          <mesh geometry={raGeom} castShadow receiveShadow>
            <MuscleMat color={raHi ? COLORS.highlight : COLORS.myocardium} />
          </mesh>
          <mesh geometry={raGeom} scale={0.7}>
            <MuscleMat color={COLORS.cavity} side={THREE.BackSide} />
          </mesh>
          <mesh position={[0.26, 0.1, 0.12]} rotation={[0.1, -0.3, -0.5]} castShadow>
            <sphereGeometry args={[0.15, 20, 16]} />
            <MuscleMat color={COLORS.myocardiumDeep} />
          </mesh>
        </PartGroup>
      </group>

      <group position={[0.06, -0.12, 0.04]}>
        <PartGroup id="septum">
          <mesh geometry={septumGeom} castShadow>
            <MuscleMat color={sepHi ? COLORS.highlight : COLORS.myocardiumDeep} />
          </mesh>
        </PartGroup>
      </group>

      <mesh geometry={fatGeom}>
        <meshPhysicalMaterial color={COLORS.fat} roughness={0.8} />
      </mesh>

      <VesselMesh id="aorta" points={AORTA} radius={0.13} color={COLORS.artery} extras={archGeoms} />
      <VesselMesh id="pa" points={PULMONARY} radius={0.125} color={COLORS.pulmonaryArtery} />
      <mesh geometry={paLeftGeom} castShadow>
        <VesselMat color={COLORS.pulmonaryArtery} />
      </mesh>
      <mesh geometry={paRightGeom} castShadow>
        <VesselMat color={COLORS.pulmonaryArtery} />
      </mesh>
      <VesselMesh id="svc" points={SVC} radius={0.11} color={COLORS.vein} />
      <VesselMesh id="ivc" points={IVC} radius={0.12} color={COLORS.vein} />

      <PulmonaryVeins geoms={pvGeoms} />

      <Coronaries />
      <Valves />
      <BloodFlow />
      <ElectricalSystem />
      <HeartLabels />
    </group>
  )
}

function PulmonaryVeins({ geoms }: { geoms: THREE.BufferGeometry[] }) {
  const highlight = useHighlight('pv')
  return (
    <PartGroup id="pv">
      {geoms.map((geom, i) => (
        <mesh key={i} geometry={geom} castShadow>
          <VesselMat color={highlight ? COLORS.highlight : COLORS.artery} />
        </mesh>
      ))}
    </PartGroup>
  )
}

function VesselMesh({
  id,
  points,
  radius,
  color,
  extras,
}: {
  id: PartId
  points: [number, number, number][]
  radius: number
  color: string
  extras?: THREE.BufferGeometry[]
}) {
  const highlight = useHighlight(id)
  const geom = useMemo(() => tubeGeometry(points, radius), [points, radius])
  const matColor = highlight ? COLORS.highlight : color
  return (
    <PartGroup id={id}>
      <mesh geometry={geom} castShadow>
        <VesselMat color={matColor} />
      </mesh>
      {extras?.map((extra, i) => (
        <mesh key={i} geometry={extra} castShadow>
          <VesselMat color={matColor} />
        </mesh>
      ))}
    </PartGroup>
  )
}

function InfarctPatch() {
  const highlight = useHighlight('lv')
  return (
    <mesh position={[0.02, -0.15, 0.58]} rotation={[0.4, 0.1, 0.15]} castShadow>
      <sphereGeometry args={[0.38, 24, 18, 0, Math.PI * 1.4, 0, Math.PI * 0.7]} />
      <meshPhysicalMaterial
        color={highlight ? COLORS.highlight : COLORS.infarct}
        roughness={0.7}
        metalness={0.02}
      />
    </mesh>
  )
}

function Coronaries() {
  const { condition } = useHeart()
  const ladGeom = useMemo(() => tubeGeometry(LAD, 0.032, 64, 8), [])
  const rcaGeom = useMemo(() => tubeGeometry(RCA, 0.03, 64, 8), [])
  const lcxGeom = useMemo(() => tubeGeometry(LCX, 0.03, 64, 8), [])
  const stenosed = useMemo(() => tubeGeometry(LAD.slice(1, 4), 0.05, 24, 8), [])
  const highlightLad = useHighlight('lad')
  const highlightRca = useHighlight('rca')
  const highlightLcx = useHighlight('lcx')

  return (
    <>
      <PartGroup id="lad">
        <mesh geometry={ladGeom} castShadow>
          <VesselMat color={highlightLad ? COLORS.highlight : COLORS.coronary} />
        </mesh>
        {condition.cad ? (
          <mesh geometry={stenosed}>
            <meshPhysicalMaterial color={COLORS.plaque} roughness={0.65} />
          </mesh>
        ) : null}
        {condition.infarct ? (
          <mesh position={[-0.1, -0.02, 0.58]}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshBasicMaterial color="#2a0e10" />
          </mesh>
        ) : null}
      </PartGroup>
      <PartGroup id="rca">
        <mesh geometry={rcaGeom} castShadow>
          <VesselMat color={highlightRca ? COLORS.highlight : COLORS.coronary} />
        </mesh>
      </PartGroup>
      <PartGroup id="lcx">
        <mesh geometry={lcxGeom} castShadow>
          <VesselMat color={highlightLcx ? COLORS.highlight : COLORS.coronary} />
        </mesh>
      </PartGroup>
    </>
  )
}
