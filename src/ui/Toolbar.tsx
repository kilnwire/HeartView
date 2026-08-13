import type { RefObject } from 'react'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { useHeart, type LabelMode } from '../state/HeartContext'

export function Toolbar({
  controlsRef,
}: {
  controlsRef: RefObject<OrbitControlsImpl | null>
}) {
  const {
    labelMode,
    setLabelMode,
    cutaway,
    setCutaway,
    playing,
    setPlaying,
    speed,
    setSpeed,
    showFlow,
    setShowFlow,
    showElectrical,
    setShowElectrical,
  } = useHeart()

  const cycleLabels = () => {
    const next: Record<LabelMode, LabelMode> = {
      off: 'major',
      major: 'all',
      all: 'off',
    }
    setLabelMode(next[labelMode])
  }

  const resetView = () => {
    const controls = controlsRef.current
    if (!controls) return
    controls.reset()
  }

  const labelText = labelMode === 'off' ? 'Labels off' : labelMode === 'major' ? 'Major labels' : 'All labels'

  return (
    <div className="toolbar">
      <button type="button" onClick={cycleLabels} className={labelMode !== 'off' ? 'is-on' : ''}>
        {labelText}
      </button>
      <button type="button" onClick={() => setCutaway(!cutaway)} className={cutaway ? 'is-on' : ''}>
        See inside
      </button>
      <button type="button" onClick={() => setShowFlow(!showFlow)} className={showFlow ? 'is-on' : ''}>
        Blood flow
      </button>
      <button
        type="button"
        onClick={() => setShowElectrical(!showElectrical)}
        className={showElectrical ? 'is-on' : ''}
      >
        Electrical
      </button>
      <button type="button" onClick={() => setPlaying(!playing)} className={playing ? 'is-on' : ''}>
        {playing ? 'Playing' : 'Paused'}
      </button>
      <label className="speed">
        Speed
        <input
          type="range"
          min={0.4}
          max={2}
          step={0.1}
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
        />
      </label>
      <button type="button" onClick={resetView}>
        Reset view
      </button>
      <p className="hint-inline">Drag to rotate · scroll to zoom</p>
    </div>
  )
}
