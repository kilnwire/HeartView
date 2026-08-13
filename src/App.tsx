import { useRef } from 'react'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { HeartProvider, useHeart } from './state/HeartContext'
import { HeartScene } from './heart/HeartScene'
import { Sidebar } from './ui/Sidebar'
import { Toolbar } from './ui/Toolbar'
import { ECG } from './ui/ECG'
import { ANATOMY } from './data/anatomy'

function Shell() {
  const controlsRef = useRef<OrbitControlsImpl>(null)
  const { hoveredPart } = useHeart()
  const hoverName = hoveredPart ? ANATOMY[hoveredPart].name : null

  return (
    <div className="app">
      <Sidebar />
      <main className="stage">
        <Toolbar controlsRef={controlsRef} />
        <div className="canvas-wrap">
          <HeartScene controlsRef={controlsRef} />
          {hoverName ? <div className="hover-name">{hoverName}</div> : null}
          <div className="legend">
            <span>
              <i className="swatch swatch-red" /> Oxygen-rich blood
            </span>
            <span>
              <i className="swatch swatch-blue" /> Oxygen-poor blood
            </span>
            <span className="legend-note">Anterior view · apex points down and left</span>
          </div>
        </div>
        <ECG />
        <p className="disclaimer">
          For education with a clinician. Not a diagnosis or treatment plan.
        </p>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <HeartProvider>
      <Shell />
    </HeartProvider>
  )
}
