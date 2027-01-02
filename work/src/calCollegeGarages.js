// @ts-check
// One driveway ends at two offset doorways, the other at a gable and a
// double door. The wheel surfaces continue back to their different sills.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,tint,rng} from './palette.js'
import {site,apron,ash,solids,wall} from './calAshPlan.js'
import {cover,infill,window} from './calCollegeTimber.js'
import {paint} from './motors.js'
import {motorCourt} from './calCambridgePublic.js'
import {tuft,bush} from './garden.js'
const ivory=0xe5dcc4,cedar=0x755a43,metal=0x716f61
const q=ash(null),north=apron(),south=apron(),pad=.16
north.put(q,[290.441,-182.744,293.144,-182.738,293.26,-174.781,292.878,-173.649,292.972,-165.152,
 293.541,-163.317,296.931,-161.498,297.617,-158.079,294.007,-157.974,293.679,-156.987,
 289.874,-156.984,290.177,-163.324,290.406,-168.061,290.157,-173.484],
 pad,0xb1a184,M.AGGREGATE)
south.put(q,[277.348,-182.763,279.786,-182.758,279.146,-174.636,279.52,-170.147,
 280.053,-163.779,282.899,-160.742,282.977,-158.191,275.584,-157.851,
 275.99,-164.708,276.431,-171.493],.154,0x968571,M.GRAVEL)
north.slab(289.788,297.61,-151.412,-157.529,0xa59988,M.CONCRETE,.143)
south.slab(275.661,283.014,-151.623,-158.409,0xb6a58d,M.CONCRETE,.144)
const parked=motorCourt([],pad,[[291.763,-176.691,pi/2-.009,3,paint[12],pad+.002]])

/**
 * @param {Frame} p @param {Detail} l @param {number} width
 * @param {number} finish @param {number} panels
 */
export function carriageDoor(p,l,width,finish,panels){
 const trim=tint(finish,1.187)
 p.box(0,1.213,.031,width+.194,2.264,.131,trim,M.PLANK,29)
 p.front(0,1.191,.102,width+.038,2.069,0x4f493f,M.MATTE)
 p.front(0,1.193,.114,width,2.027,finish,M.PLANK)
 if(!l)return
 for(let j=-1;j<=1;j++)p.front(0,1.19+j*.501,.128,width,.016,0x72685a,M.MATTE)
 const dx=width/panels
 for(let j=0;j<panels;j++){
  const x=(j-(panels-1)/2)*dx
  p.box(x,1.921,.137,dx-.135,.318,.033,tint(finish,.85),M.PLANK,29)
  p.front(x,1.937,.16,dx-.203,.236,0x696f67,M.WINDOW)
  if(l===2)for(let k=0;k<3;k++){
   p.box(x,.442+.496*k,.132,dx-.114,.355,.026,tint(finish,.812),M.PLANK,31)
   p.front(x,.447+.496*k,.151,dx-.181,.287,tint(finish,1.024),M.PLANK)
  }
 }
 p.box(0,.859,.164,.211,.066,.068,metal,M.METAL)
 p.box(0,.181,.158,width,.051,.032,0x393a34,M.IRON)
}
/** @param {Frame} f @param {Detail} l @param {number} count */
function boardFence(f,l,count){
 for(let i=0;i<count;i++){
  const t=i*1.904
  f.box(t,.971,0,.136,1.767,.135,cedar,M.PLANK,31)
  f.box(t,1.873,0,.154,.051,.158,tint(cedar,.889),M.PLANK)
  if(i===count-1)continue
  const x=t+.952
  f.box(x,.973,0,1.802,1.63,.071,tint(cedar,.917),M.FENCE)
  for(let h of [.387,1.678])f.box(x,h,.069,1.795,.093,.061,cedar,M.PLANK,29)
  if(l)for(let j=-5;j<=5;j++)f.front(x+j*.151,.987,.041,.011,1.591,0x37251d,M.MATTE)
 }
}
/** @param {Frame} f @param {Detail} l */
function northGarage(f,l){
 const g=f.sub(293.745,-157.229,pi-.029)
 const r={x:.06,y:3.574,pitch:.248,left:-3.908,right:4.099,front:.297,rear:-6.062,step:1.12}
 const tan=0xc6b89d
 g.box(.079,1.259,-2.846,7.542,2.498,5.692,tan,M.CLAP,15)
 g.box(-1.814,1.258,.552,3.749,2.492,1.106,tan,M.CLAP,13)
 cover(g,l,r,0x695c4b,ivory)
 // One bay meets the extension of the main slope. There is no second
 // ridge running through the west door.
 const u=g.sub(0,1.104)
 g.sub(.06,0,-pi/2).front(-.553,2.962,0,1.104,.976,tan,M.CLAP)
 infill(g,r,.06,3.85,2.508,0,tan,M.CLAP)
 infill(u,r,-3.688,.06,2.504,.001,tan,M.CLAP)
 const end=g.sub(0,-5.692,pi)
 infill(end,{...r,x:-r.x},-3.85,3.692,2.508,0,tan,M.CLAP)
 carriageDoor(g.sub(1.894,0),l,2.776,0xb8b398,4)
 carriageDoor(u.sub(-1.785,0),l,2.76,0xb6af97,4)
 window(g.sub(-3.694,-2.184,pi/2),l,0,1.637,1.423,.741,2,ivory)
 boardFence(f.sub(290.148,-164.227,-pi/2-.028),l,9)
 for(let i=0;i<3;i++)f.flat(291.671,.164,-167.092-i*4.311,2.398,.021,0x86755f,M.MATTE)
}
/** @param {Frame} f @param {Detail} l */
function southGarage(f,l){
 const p=f.sub(279.331,-158.479,pi+.012)
 const r={x:.068,y:3.394,left:-3.882,right:3.794,front:.401,rear:-7.104,pitch:.272}
 const wall=0x7c8070,roof=0x544b42
 p.box(0,1.171,-3.368,7.079,2.32,6.736,wall,M.CLAP,15)
 cover(p,l,r,roof,ivory)
 infill(p,r,-3.539,3.539,2.331,0,wall,M.CLAP)
 infill(p.sub(0,-6.736,pi),{...r,x:-.068},-3.539,3.539,2.331,0,wall,M.CLAP)
 carriageDoor(p.sub(.338,0),l,5.262,0x847e70,8)
 for(let s of [-1,1])p.box(s*3.484,1.225,.028,.129,2.388,.088,ivory,M.PLANK)
 const fence=f.sub(275.314,-158.643,-pi/2+.023)
 boardFence(fence,l,12)
 const R=rng(235937)
 for(let i=0;i<15;i++){
  const z=-159.113-1.358*i
  if(l)tuft(f,275.828,.154,z,.276,.328,0x95864c,R)
  if(i>5)bush(f,275.997,.129,z+.218,R.b(.344,.579),R.b(.518,1.186),0x596533,R,l)
 }
}
/** @param {Placement} f @param {Obstacles} g */
function northWalls(f,g){
 const p=f.sub(293.745,-157.229,pi-.029)
 solids(g,p,[[-3.692,3.85,0,-5.692],[-3.692,.06,0,1.105]])
 wall(g,f,290.148,-164.227,289.723,-179.454,.073)
 parked.occupy(g)
}
/** @param {Placement} f @param {Obstacles} g */
function southWalls(f,g){
 const p=f.sub(279.331,-158.479,pi+.012)
 solids(g,p,[[-3.54,3.54,0,-6.736]])
 wall(g,f,275.314,-158.643,275.796,-179.582,.068)
}
export const garage221={...site(44775,northGarage,northWalls,north),extra:parked.park}
export const garage231=site(44776,southGarage,southWalls,south)
