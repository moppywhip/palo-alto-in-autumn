// @ts-check
// 306 has two courts at street level and an upper deck tucked behind
// the warehouse. Only the side passage is visible from Lot 2.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,rng,pi} from './palette.js'
import {pic} from './atlas.js'
import {pane,units} from './calAshMasonry.js'
import {chair} from './calAshPatios.js'
import {bush} from './garden.js'

const mist=0xdedfd9,alu=0x939b9b,metal=0x4d504d,cedar=0x8e7352
const orange=0xcf642d,wood=0xad8d68

// A new little painted panorama of the foothills for the deck returns.
/** @param {CanvasRenderingContext2D} c */
function hills(c){
 const r=rng(306)
 const sky=c.createLinearGradient(0,0,0,232)
 sky.addColorStop(0,'#6e9aba')
 sky.addColorStop(1,'#efe7cc')
 c.fillStyle=sky
 c.fillRect(0,0,624,292)
 for(const [i,col]of ['#82958b','#607667','#738244','#b19966','#66703d'].entries()){
  c.beginPath()
  c.moveTo(0,292)
  for(let t=0;t<=624;t+=3){
   const v=89+i*39+12*Math.sin(.039*t+.864*i)+22*Math.cos(.019*t+1.73*i)
   c.lineTo(t,v+r.b(-2,2))
  }
  c.lineTo(624,292)
  c.fillStyle=col
  c.fill()
  for(let j=0;j<264;j++){
   const x=624*r(),y=112+i*39+12*Math.sin(.039*x+.864*i)+22*Math.cos(.019*x+1.73*i)+r.b(-18,24)
   c.fillStyle=r.pick(['#24392148','#595b3885','#d6ce8b6c','#d3b26e4d','#0e492750'])
   c.beginPath()
   c.arc(x,y,r.b(1,7),0,2*pi)
   c.fill()
  }
 }
 for(let i=0;i<774;i++){
  c.fillStyle=r.pick(['#f9d894','#d1c177','#e4c9bf','#7a8371','#9b948b'])
  c.fillRect(r()*624,235+r()*57,r.b(1,4),r.b(1,4))
 }
}
/** @param {Frame} q @param {Detail} l */
function overlook(q,l){
 q.flat(0,0,0,4.441,5.039,0x948674,M.PLANK)
 const uv=pic('306 foothill deck',624,292,hills)
 for(const t of [q.sub(0,2.492,pi),q.sub(-2.187,0,-pi/2)]){
  const w=t.u<-.7?4.425:5.022
  t.box(0,1.311,-.014,w,t.u<-.7?2.705:2.735,.133,mist,M.STUCCO,31)
  t.front(0,1.217,.057,w-.023,2.429,0xffffff,M.SIGN,uv)
 }
 if(!l)return
 for(const [x,z,a]of [[-1.241,1.631,pi-.32],[-.138,1.79,pi+.077],[-1.393,-1.475,-.517]]){
  const s=q.sub(x,z,a)
  s.box(0,.214,0,.809,.352,.823,0x75584b,M.FABRIC)
  s.box(0,.427,.077,.792,.141,.738,orange,M.FABRIC,31)
  s.box(0,.702,-.334,.804,.669,.143,0xc56a41,M.FABRIC)
 }
 q.pole(-.386,-.138,.493,.065,.451,wood,M.PLANK,.453,18,'end')
 for(let x of [-.631,-.134])for(let z of [-.391,.101])q.pole(x,z,.004,.507,.026,metal,M.METAL,.027,5)
}
/** @param {Frame} q @param {Detail} l @param {number} n @param {number} w */
function gate(q,l,n,w){
 for(const y of [.284,2.073])q.box(0,y,0,w,.078,.058,metal,M.IRON,31)
 const k=l?n:6
 for(let j=0;j<=k;j++)q.box(w*(j/k-.5),1.169,0,.041,1.935,.046,metal,M.IRON,31)
 q.box(w*.435,1.152,.027,.129,.193,.069,metal,M.METAL)
}
/** @param {Frame} t @param {Detail} l @param {number} ground */
function tileTable(t,l,ground){
 const q=t.sub(0,0,0,ground)
 q.pole(0,0,.029,.036,.193,metal,M.METAL,.193,9,'end')
 q.pole(0,0,.042,.676,.038,metal,M.METAL,.033,7)
 q.pole(0,0,.701,.047,.337,0x764b31,M.TILE,.348,15,'end')
 if(!l)return
 for(const [i,r] of [.321,.303,.267,.138,.099].entries())
  q.pole(0,0,.743+i*.004,.009,r,i%2?0xcb8c60:0x484683,M.TILE,r,18,'end')
 for(const s of [-1,1])chair(q.sub(.071,.562*s,s>0?pi:0),l,metal,'steel')
}
/** @param {Frame} p @param {Detail} l */
function courtyard(p,l){
 // A pair of tree grates and tiled bistro tables on the rear patio.
 const r=rng(26001)
 for(const z of [-136.715,-138.207])
  p.box(176.849,z===-136.715?.23:1.32,z,12.846,z===-136.715?.191:2.351,.113,cedar,M.PLANK)
 gate(p.sub(182.501,-138.113),l,13,1.297)
 p.box(170.439,1.276,-136.861,.152,2.278,2.669,cedar,M.VERTICAL_SIDING)
 for(const x of [172.373,178.952]){
  const q=p.sub(x,-137.218)
  q.flat(0,.193,0,1.016,.995,0x815a3b,M.IRON)
  q.pole(0,0,.191,2.416,.062,0x605038,M.BARK,.026,7)
  bush(q,0,1.822,0,.973,1.426,0x657f3b,r,l)
 }
 if(l)for(let x of [174.734,180.903])tileTable(p.sub(x,-136.756,pi*.5),l,.183)
 // Slim fence and built-in planters in the entry passage.
 p.box(182.645,1.227,-123.012,.128,2.173,7.563,0x8a674c,M.VERTICAL_SIDING,31)
 gate(p.sub(182.645,-118.378,-pi/2),l,14,1.673)
 for(const z of [-120.161,-122.78,-125.55]){
  p.box(182.238,.428,z,.551,.584,1.758,mist,M.STUCCO)
  p.flat(182.238,.725,z,.454,1.666,0x664c36,M.SOIL)
  for(const d of [-.473,.037,.563])bush(p,182.188,.676,z+d,.393,.703,r.pick([0x627444,0x546839]),r,l)
 }
}
/** @param {Frame} p @param {Detail} l */
export function patios306(p,l){
 const q=p.sub(176.843,-126.746)
 q.box(0,2.994,-4.393,12.904,5.952,8.786,mist,M.STUCCO,31)
 q.box(.578,1.688,2.543,5.478,3.313,5.126,mist,M.STUCCO,31)
 q.box(2.128,4.517,2.517,2.36,2.933,5.129,0xd9d8d1,M.STUCCO,31)
 q.box(-3.955,1.596,2.521,5.858,3.183,5.032,0xc2bfae,M.STUCCO,15)
 const e=p.sub(180.155,-121.744,-pi/2)
 pane(e,l,2.271,1.447,.025,4.18,2.329,alu,0x585e5e,1,4)
 pane(p.sub(176.846,-135.533,pi),l,-1.977,1.676,.014,8.576,2.46,alu,0x797c72,1,6)
 pane(q,l,-1.245,4.532,0,4.339,2.295,alu,0x696f72,1,3)
 pane(q.sub(.945,2.527,pi/2),l,0,4.494,.025,4.676,2.335,alu,0x625f59,1,5)
 q.flat(0,5.998,-4.39,12.93,8.811,0xbab8ab,M.AGGREGATE)
 for(const s of [-1,1])q.box(s*6.435,6.103,-4.364,.147,.342,8.949,mist,M.STUCCO)
 units(q,l,6.008,[[3.723,-5.701,1.657,1.428,1.196],[1.671,-6.698,1.025,1.087,.985]])
 overlook(p.sub(172.502,-124.236,0,3.22),l)
 courtyard(p,l)
}
