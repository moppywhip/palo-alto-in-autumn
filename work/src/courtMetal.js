// @ts-check
// Light through the grilles and the roof silhouettes have to survive even
// in the far mesh. Only the collars, handles and cap details drop out.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,tint} from './palette.js'

const black=0x353633
/**
 * @param {Frame} f @param {Detail} l @param {number} width
 * @param {number} low @param {number} high @param {number} [rise]
 * @param {number} [metal]
 */
export function grille(f,l,width,low,high,rise=0,metal=black){
 const half=width/2,n=Math.max(2,Math.round(width/(l?.135:.206)))
 /** @param {number} t */
 const y=t=>high+rise*Math.sin(Math.PI*t)**2
 f.box(0,low,0,width,.05,.044,metal,M.IRON)
 for(let i=0;i<=n;i++){
  const t=i/n,x=width*t-half,h=y(t)-low
  const end=i===0||i===n
  f.box(x,low+h*.5,0,end?.054:l?.022:.033,h,end?.061:.024,metal,M.IRON)
  if(l===2&&!end&&rise!==0)
   f.box(x,low+h-.166,0,.034,.059,.036,tint(metal,1.27),M.IRON)
 }
 const pieces=rise===0?1:l?12:6
 for(let j=0;j<pieces;j++){
  const a=j/pieces,b=(j+1)/pieces
  f.beam([a*width-half,y(a),0],[b*width-half,y(b),0],.047,.054,metal,M.IRON)
  if(l)f.beam([a*width-half,y(a)-.128,0],[b*width-half,y(b)-.128,0],.024,.028,metal,M.IRON)
 }
}

/** @param {Frame} f @param {Detail} l @param {number} x @param {number} z
 * @param {number} h @param {number} w @param {number} color */
export function cappedPier(f,l,x,z,h,w,color){
 const trim=tint(color,1.082),q=f.sub(x,z),stone=0xb1a588
 q.box(0,h/2,0,w,h,w,color,M.STUCCO,15)
 q.box(0,h+.029,0,w+.086,.072,w+.086,trim,M.STONE,31)
 if(l){
  q.box(0,h-.037,0,w+.036,.042,w+.036,stone,M.STONE)
  q.box(0,.208,0,w+.059,.164,w+.059,stone,M.STONE)
  q.box(0,.309,0,w+.084,.049,w+.084,trim,M.STONE)
 }
 const d=w/2+.038
 for(let i=0;i<4;i++){
  const face=q.sub(0,0,i*Math.PI/2)
  q.b.tri(face.p(-d,h+.065,d),face.p(d,h+.065,d),face.p(0,h+.153,0),trim,M.STONE)
 }
}

/** @param {Frame} f @param {Detail} l @param {number} width @param {number} h
 * @param {number} rise @param {boolean} [painted] */
export function pairedGate(f,l,width,h,rise,painted=false){
 const metal=painted?0x52544e:black
 grille(f,l,width,.296,h,rise,metal)
 for(const s of [-1,1]){
  f.box(s*.036,(.238+h+rise)/2,0,.048,h+rise-.238,.092,metal,M.IRON)
  if(!l)continue
  const x=s*(width/2-.008)
  for(const y of [.418,h-.098]){
   f.box(x,y,.015,.173,.073,.084,metal,M.IRON)
   if(l===2)f.pole(x+s*.063,.054,y-.069,.138,.018,0x262425,M.IRON,.018,7)
  }
  f.box(s*.058,1.101,.045,.1,.15,.028,metal,M.METAL)
  f.box(s*.081,1.089,.084,.086,.033,.062,0x927b54,M.METAL)
 }
}
