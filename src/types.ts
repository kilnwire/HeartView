export type ConditionId =
  | 'healthy'
  | 'cad'
  | 'mi'
  | 'hf'
  | 'afib'
  | 'as'
  | 'mr'
  | 'htn'

export type Rhythm = 'sinus' | 'afib'

export type PartId =
  | 'lv'
  | 'rv'
  | 'la'
  | 'ra'
  | 'aorta'
  | 'pa'
  | 'svc'
  | 'ivc'
  | 'pv'
  | 'lad'
  | 'rca'
  | 'lcx'
  | 'aorticValve'
  | 'mitralValve'
  | 'tricuspidValve'
  | 'pulmonaryValve'
  | 'apex'
  | 'septum'

export type Condition = {
  id: ConditionId
  name: string
  clinicalName: string
  summary: string
  whatYouSee: string[]
  howItWorks: string
  bpm: number
  ejectionFraction: number
  rhythm: Rhythm
  lvDilate: number
  rvDilate: number
  laDilate: number
  raDilate: number
  lvWall: number
  cad: boolean
  infarct: boolean
  aorticStenosis: boolean
  mitralRegurg: boolean
}

export type AnatomyPart = {
  id: PartId
  name: string
  group: 'chamber' | 'vessel' | 'valve' | 'coronary'
  description: string
  position: [number, number, number]
  labelOffset: [number, number, number]
}
