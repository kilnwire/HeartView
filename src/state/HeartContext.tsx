import {
  createContext,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react'
import { CONDITIONS } from '../data/conditions'
import type { Condition, ConditionId, PartId } from '../types'

export type LabelMode = 'off' | 'major' | 'all'

type HeartContextValue = {
  conditionId: ConditionId
  condition: Condition
  setConditionId: (id: ConditionId) => void
  labelMode: LabelMode
  setLabelMode: (mode: LabelMode) => void
  cutaway: boolean
  setCutaway: (v: boolean) => void
  playing: boolean
  setPlaying: (v: boolean) => void
  speed: number
  setSpeed: (v: number) => void
  showFlow: boolean
  setShowFlow: (v: boolean) => void
  showElectrical: boolean
  setShowElectrical: (v: boolean) => void
  hoveredPart: PartId | null
  setHoveredPart: (id: PartId | null) => void
  selectedPart: PartId | null
  setSelectedPart: (id: PartId | null) => void
  phaseRef: RefObject<number>
  beatIndexRef: RefObject<number>
}

const HeartContext = createContext<HeartContextValue | null>(null)

export function HeartProvider({ children }: { children: ReactNode }) {
  const [conditionId, setConditionId] = useState<ConditionId>('healthy')
  const [labelMode, setLabelMode] = useState<LabelMode>('major')
  const [cutaway, setCutaway] = useState(false)
  const [playing, setPlaying] = useState(true)
  const [speed, setSpeed] = useState(1)
  const [showFlow, setShowFlow] = useState(true)
  const [showElectrical, setShowElectrical] = useState(false)
  const [hoveredPart, setHoveredPart] = useState<PartId | null>(null)
  const [selectedPart, setSelectedPart] = useState<PartId | null>(null)
  const phaseRef = useRef(0)
  const beatIndexRef = useRef(0)

  const condition = CONDITIONS[conditionId]

  const value = useMemo(
    () => ({
      conditionId,
      condition,
      setConditionId,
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
      hoveredPart,
      setHoveredPart,
      selectedPart,
      setSelectedPart,
      phaseRef,
      beatIndexRef,
    }),
    [
      conditionId,
      condition,
      labelMode,
      cutaway,
      playing,
      speed,
      showFlow,
      showElectrical,
      hoveredPart,
      selectedPart,
    ],
  )

  return <HeartContext.Provider value={value}>{children}</HeartContext.Provider>
}

export function useHeart() {
  const ctx = useContext(HeartContext)
  if (!ctx) throw new Error('useHeart must be used within HeartProvider')
  return ctx
}
