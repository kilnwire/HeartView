import * as THREE from 'three'

export const COLORS = {
  myocardium: '#c24a44',
  myocardiumDeep: '#9a3530',
  infarct: '#5a3d42',
  hypertrophic: '#a83b38',
  cavity: '#6b1f28',
  artery: '#d63c3c',
  vein: '#3d5f9e',
  pulmonaryArtery: '#4a6fb0',
  coronary: '#b4282c',
  plaque: '#d4b06a',
  fat: '#c9a06a',
  valve: '#e8d4c8',
  valveStenotic: '#c4b8a0',
  conduction: '#f0c14a',
  highlight: '#ffe08a',
}

export function tubeGeometry(
  points: [number, number, number][],
  radius: number,
  tubular = 72,
  radial = 10,
) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)))
  return new THREE.TubeGeometry(curve, tubular, radius, radial, false)
}

export function deformGeometry(
  geometry: THREE.BufferGeometry,
  deform: (v: THREE.Vector3, i: number) => void,
) {
  const pos = geometry.attributes.position
  const v = new THREE.Vector3()
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos as THREE.BufferAttribute, i)
    deform(v, i)
    pos.setXYZ(i, v.x, v.y, v.z)
  }
  geometry.computeVertexNormals()
  return geometry
}
