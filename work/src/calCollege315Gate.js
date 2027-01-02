// @ts-check
// Timber fencing, the drive trellis, and the pale multi-stem tree on College.
/** @import {Frame} from './mesh.js' */
/** @import {Placement,Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng,tint} from './palette.js'
import {span} from './willowApproachCraft.js'
import {wall} from './calAshPlan.js'
import {bush,tuft,gardenTree} from './garden.js'
import {number} from './calCollegeTimber.js'

const wood=0x834e36,redwood=0x704029,wire=0x413b32,vine=0x687436
/** @type {Array<[number,number,number,number,number]>} */
const edges=[
 [167.75,-175.685,167.751,-181.054,1.632],[167.739,-181.074,162.847,-181.056,1.324],
 [161.06,-181.048,156.34,-181.033,1.311],[154.906,-181.033,153.069,-181.031,1.286],
 [167.71,-150.473,167.684,-141.471,1.744],[153.031,-180.964,153.048,-155.721,1.796]
]
// The driveway gate is partway across its track. There is a second,
// independent pedestrian entrance under a lattice in the middle of the lot.
const posts=[[153.348,-178.616],[156.166,-178.657],[153.36,-174.846],[156.192,-174.912]]
/** @param {Placement} f @param {Obstacles} g */
export function gateBounds(f,g){
 for(const [a,b,c,d]of edges)wall(g,f,a,b,c,d,.069)
 for(const [x,z]of posts)g.rect(f,x,z,.159,.167,.029)
 for(const x of [160.992,162.911])wall(g,f,x,-181.111,x,-180.126,.087)
 g.post(f,158.363,-178.734,.25)
 g.post(f,165.236,-178.036,.197)
 wall(g,f,163.369,-180.482,167.001,-180.536,.412)
 wall(g,f,160.49,-180.388,156.713,-180.443,.402)
}
/** @param {Frame} p @param {Detail} l @param {number} h @param {number} w */
function boards(p,l,h,w){
 const n=Math.ceil(w/.161),k=Math.ceil(w/2.1)
 p.box(0,.164+h/2,0,w,h,.066,wood,M.VERTICAL_SIDING,31)
 p.box(0,.181+h,.012,w+.043,.048,.124,redwood,M.PLANK,31)
 if(!l)return
 for(let i=0;i<=k;i++)p.box((i/k-.5)*w,h/2+.241,.026,.123,h+.144,.135,redwood,M.PLANK,31)
 for(const y of [.301,h+.004])p.box(0,y,-.049,w-.144,.082,.063,redwood,M.PLANK,31)
 for(let i=0;i<n;i++){
  const x=((i+.5)/n-.5)*w
  p.front(x,h/2+.17,.039,w/n-.011,h-.019,tint(wood,1+.14*Math.cos(x*42.63)),M.PLANK)
 }
}
/** @param {Frame} f @param {Detail} l */
export function gates(f,l){
 for(const [a,b,c,d,h]of edges){
  const p=span(f,a,b,c,d)
  boards(p,l,h,p.len-.039)
 }
 const q=f.sub(161.956,-181.112,pi)
 for(const u of [-.947,.947]){
  q.box(u,1.364,-.501,.133,2.558,.976,redwood,M.VERTICAL_SIDING,31)
  q.box(u,2.342,.046,.187,.547,.161,0x593928,M.PLANK)
 }
 q.box(0,2.497,-.121,2.458,.193,.175,redwood,M.PLANK)
 q.box(0,2.541,-.876,2.411,.142,.143,redwood,M.PLANK)
 for(let i=-4;i<=4;i++)q.box(.252*i,2.658,-.472,.111,.136,1.866,0x885339,M.PLANK)
 number(q,l,-1.483,1.337,.104,'315',0xe5dac4)
 const drive=f.sub(154.757,-176.789,pi)
 for(const [x,z]of posts){
  f.box(x,1.324,z,.146,2.419,.151,redwood,M.PLANK,31)
  f.box(x,.304,z,.176,.302,.182,wire,M.METAL,31)
 }
 for(const s of [-1,1]){
  drive.box(0,2.411,1.882*s,3.562,.209,.171,redwood,M.PLANK)
  for(const u of [-1,1]){
   drive.beam([u*1.399,1.819,s*1.867],[u*.813,2.376,s*1.867],.117,.151,wood,M.PLANK)
  }
 }
 for(let i=0;i<13;i++)drive.box((i-6)*.267,2.539,.044,.131,.164,4.749,wood,M.PLANK)
 if(l)for(let i=0;i<22;i++)drive.box(0,2.633,.219*i-2.242,3.409,.047,.051,0x754328,M.PLANK)
 const p=f.sub(154.612,-181.035,pi)
 p.box(.319,.161,.028,2.981,.023,.083,steel,M.METAL,31)
 p.box(.606,1.546,.095,1.924,.045,.047,wire,M.METAL)
 for(const x of [-.317,1.453])p.pole(x,.092,1.215,.352,.027,wire,M.METAL)
 if(!l)return
 p.box(.307,.483,.069,.102,.526,.108,wire,M.METAL,31)
 const r=rng(31559)
 for(const [x,z]of [[153.494,-178.577],[153.53,-175.39],[156.81,-179.49],[157.726,-179.532],[166.68,-180.189],
  [164.386,-180.332],[163.059,-180.521],[160.536,-180.418],[159.392,-180.572]]){
  const h=x<154?r.b(1.949,2.785):r.b(.76,1.588)
  bush(f,x,.134,z,r.b(.519,.868),h,r.pick([0x53602d,0x455a2b,0x694438,0x637a36]),r,l,x<154?0xdec487:0)
 }
 for(const u of [-.786,-.206,.467,.921])bush(q,u,2.433,r.b(-.793,.044),.544,r.b(.273,.547),vine,r,l)
 for(const z of [-178.861,-178.119,-176.83,-175.499])bush(f,153.175,2.234,z,.614,.526,0x86923c,r,l)
 gardenTree(f,165.236,-178.036,4.973,2.04,0x637538,31589,l,0,true)
 // The nearer pale stems split below the top of the fence. Thin lateral
 // shoots hang back down around the crossbeams rather than forming a ball.
 for(let k=0;k<5;k++){
  const a=k*2.399,h=4.452+.317*k
  const t=f.sub(158.363,-178.734,a)
  const tone=k%2?0xbda993:0xcabea6
  t.pipe([.131,.098,0],[.427,2.401,.037],.068,tone,M.BARK,.05,8)
  t.pipe([.423,2.394,.031],[.803,h,.259],.053,tone,M.BARK,.021,7)
  for(let j=0;j<3;j++){
   const u=r.b(1.149,1.957),v=j*.267-.311,y=h-.359*j
   t.pipe([.693,y-.548,.176],[u,y,v],.026,tone,M.BARK,.009,5)
   t.pipe([u,y,v],[u+.167,y-1.257,v+.037],.013,0x7a7146,M.BARK,.005,5)
   bush(t,u,y-1.281,v,.572,1.723,r.pick([0x6d842d,0x8c8637,0x52652c]),r,l)
  }
 }
 for(let i=0;i<17;i++)tuft(f,161.998+(i%2?1:-1)*r.b(1.329,2.682),.163,r.b(-179.835,-175.944),.374,.472,vine,r)
}
const steel=0x7e776e
