import type { AnatomyPart, PartId } from '../types'

export const ANATOMY: Record<PartId, AnatomyPart> = {
  lv: {
    id: 'lv',
    name: 'Left ventricle',
    group: 'chamber',
    description:
      'The main pumping chamber. Thick muscle squeezes oxygen-rich blood out through the aortic valve to the body.',
    position: [-0.18, -0.22, 0.02],
    labelOffset: [-1.55, -0.35, 0.4],
  },
  rv: {
    id: 'rv',
    name: 'Right ventricle',
    group: 'chamber',
    description:
      'Pumps oxygen-poor blood through the pulmonary valve to the lungs. It wraps around the front of the left ventricle and has a thinner wall.',
    position: [0.42, -0.12, 0.42],
    labelOffset: [1.55, -0.15, 0.7],
  },
  la: {
    id: 'la',
    name: 'Left atrium',
    group: 'chamber',
    description:
      'Receives oxygen-rich blood from the pulmonary veins, then passes it through the mitral valve into the left ventricle.',
    position: [-0.42, 0.52, -0.38],
    labelOffset: [-1.55, 0.85, -0.2],
  },
  ra: {
    id: 'ra',
    name: 'Right atrium',
    group: 'chamber',
    description:
      'Receives oxygen-poor blood from the vena cava, then passes it through the tricuspid valve into the right ventricle.',
    position: [0.52, 0.52, 0.12],
    labelOffset: [1.55, 0.85, 0.35],
  },
  apex: {
    id: 'apex',
    name: 'Apex',
    group: 'chamber',
    description:
      'The pointed tip of the heart, formed mainly by the left ventricle. It points down and toward the patient’s left.',
    position: [-0.28, -1.22, 0.12],
    labelOffset: [-0.9, -1.85, 0.35],
  },
  septum: {
    id: 'septum',
    name: 'Septum',
    group: 'chamber',
    description:
      'The muscular wall between the left and right ventricles. It keeps oxygen-rich and oxygen-poor blood apart and helps both chambers squeeze.',
    position: [0.08, -0.15, 0.02],
    labelOffset: [0.15, -1.9, 0.9],
  },
  aorta: {
    id: 'aorta',
    name: 'Aorta',
    group: 'vessel',
    description:
      'The body’s largest artery. It carries oxygen-rich blood from the left ventricle, arches over the heart, then descends to supply the body.',
    position: [-0.12, 1.35, -0.12],
    labelOffset: [-0.35, 2.05, -0.15],
  },
  pa: {
    id: 'pa',
    name: 'Pulmonary artery',
    group: 'vessel',
    description:
      'Carries oxygen-poor blood from the right ventricle to the lungs, where carbon dioxide is exchanged for oxygen.',
    position: [0.08, 1.05, 0.42],
    labelOffset: [0.95, 1.85, 0.7],
  },
  svc: {
    id: 'svc',
    name: 'Superior vena cava',
    group: 'vessel',
    description:
      'Large vein that returns oxygen-poor blood from the head, arms, and upper body into the right atrium.',
    position: [0.48, 1.25, 0.08],
    labelOffset: [1.55, 1.55, 0.15],
  },
  ivc: {
    id: 'ivc',
    name: 'Inferior vena cava',
    group: 'vessel',
    description:
      'Large vein that returns oxygen-poor blood from the abdomen and legs into the right atrium.',
    position: [0.42, -0.55, -0.22],
    labelOffset: [1.45, -0.95, -0.35],
  },
  pv: {
    id: 'pv',
    name: 'Pulmonary veins',
    group: 'vessel',
    description:
      'Four veins that return oxygen-rich blood from the lungs into the left atrium.',
    position: [-0.72, 0.48, -0.42],
    labelOffset: [-1.65, 0.35, -0.55],
  },
  lad: {
    id: 'lad',
    name: 'LAD artery',
    group: 'coronary',
    description:
      'Left anterior descending coronary artery — the “widow maker” when blocked. It runs down the front groove and supplies the front wall of the left ventricle.',
    position: [-0.08, -0.25, 0.58],
    labelOffset: [-1.15, -0.55, 1.15],
  },
  rca: {
    id: 'rca',
    name: 'Right coronary',
    group: 'coronary',
    description:
      'Right coronary artery. It supplies the right ventricle and, in most people, the inferior wall and the heart’s electrical conduction system.',
    position: [0.68, 0.22, 0.32],
    labelOffset: [1.55, 0.35, 0.85],
  },
  lcx: {
    id: 'lcx',
    name: 'Circumflex artery',
    group: 'coronary',
    description:
      'Left circumflex coronary artery. It wraps around the left side in the groove between atrium and ventricle and supplies the lateral wall.',
    position: [-0.58, 0.28, -0.08],
    labelOffset: [-1.7, 0.15, 0.15],
  },
  aorticValve: {
    id: 'aorticValve',
    name: 'Aortic valve',
    group: 'valve',
    description:
      'Three leaflets at the exit of the left ventricle. They open in systole to let blood into the aorta and close in diastole to prevent backflow.',
    position: [0.02, 0.48, 0.04],
    labelOffset: [0.85, 1.15, -0.55],
  },
  mitralValve: {
    id: 'mitralValve',
    name: 'Mitral valve',
    group: 'valve',
    description:
      'Two leaflets between the left atrium and left ventricle. They open in diastole to fill the ventricle and close in systole so blood goes out the aorta.',
    position: [-0.18, 0.22, -0.12],
    labelOffset: [-1.35, 0.55, -0.95],
  },
  tricuspidValve: {
    id: 'tricuspidValve',
    name: 'Tricuspid valve',
    group: 'valve',
    description:
      'Three leaflets between the right atrium and right ventricle. They keep blood moving forward toward the lungs.',
    position: [0.28, 0.22, 0.18],
    labelOffset: [1.45, 0.15, -0.35],
  },
  pulmonaryValve: {
    id: 'pulmonaryValve',
    name: 'Pulmonary valve',
    group: 'valve',
    description:
      'Three leaflets at the exit of the right ventricle. They open to send blood to the lungs and close to keep it from returning.',
    position: [0.16, 0.52, 0.38],
    labelOffset: [1.25, 0.95, 1.05],
  },
}

export const MAJOR_PARTS: PartId[] = [
  'ra',
  'rv',
  'la',
  'lv',
  'aorta',
  'pa',
  'svc',
  'ivc',
  'apex',
]

export const ALL_PARTS: PartId[] = Object.keys(ANATOMY) as PartId[]
