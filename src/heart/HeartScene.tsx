import { useEffect, useRef, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import * as THREE from 'three'
import { useHeart } from '../state/HeartContext'
import { AnatomicalHeart } from './AnatomicalHeart'

function CardiacDriver() {
  const { playing, speed, condition, phaseRef, beatIndexRef } = useHeart()
  const wait = useRef(0)
  const currentDuration = useRef(60 / 72)

  useFrame((_, dt) => {
    if (!playing) return
    const base = 60 / (condition.bpm * speed)
    if (condition.rhythm === 'afib') {
      currentDuration.current = base * (0.55 + hash(beatIndexRef.current) * 0.9)
    } else {
      currentDuration.current = base
    }
    wait.current += dt
    const dur = currentDuration.current
    if (wait.current >= dur) {
      wait.current -= dur
      beatIndexRef.current += 1
    }
    phaseRef.current = Math.min(wait.current / dur, 0.999)
  })

  return null
}

function hash(n: number) {
  const x = Math.sin(n * 127.1) * 43758.5453
  return x - Math.floor(x)
}

function ClippingSetup() {
  const { gl } = useThree()
  useEffect(() => {
    gl.localClippingEnabled = true
  }, [gl])
  return null
}

export function HeartScene({
  controlsRef,
}: {
  controlsRef: RefObject<OrbitControlsImpl | null>
}) {
  const { setSelectedPart } = useHeart()
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [2.8, 1.1, 4.2], fov: 38, near: 0.1, far: 40 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      style={{ width: '100%', height: '100%' }}
      onPointerMissed={() => setSelectedPart(null)}
    >
      <color attach="background" args={['#0c1118']} />
      <fog attach="fog" args={['#0c1118', 8, 16]} />
      <ClippingSetup />
      <CardiacDriver />
      <ambientLight intensity={0.32} />
      <directionalLight
        position={[4.2, 6.5, 3.2]}
        intensity={1.55}
        castShadow
        shadow-mapSize={1024}
      />
      <directionalLight position={[-3.5, 1.8, -2.2]} intensity={0.4} color="#8cb4ff" />
      <spotLight position={[0.4, 5.2, 4]} intensity={0.55} angle={0.42} penumbra={0.8} />
      <AnatomicalHeart />
      <ContactShadows position={[0, -1.85, 0]} opacity={0.38} scale={8} blur={2.4} far={3.5} />
      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.08}
        minDistance={2.2}
        maxDistance={9}
        target={[0, 0.15, 0]}
        makeDefault
      />
    </Canvas>
  )
}
