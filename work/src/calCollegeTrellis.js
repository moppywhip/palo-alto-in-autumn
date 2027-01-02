// @ts-check
// Timber canopy and side entrance at 277. A separate low garage
// sits well behind the bungalow under the tall rear trees.
/** @import {Frame,Batch} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,tint,rng} from './palette.js'
import {site,wall,solids} from './calAshPlan.js'
import {carriageDoor} from './calCollegeGarages.js'
import {cover,infill,window} from './calCollegeTimber.js'
import {bush,tuft,pots} from './garden.js'
import {facet,square} from './willowApproachCraft.js'

const post=0x875638,rail=0x936643,ivory=0xe0d7bc,sage=0xaca992
const frame=/** @template {Batch|null} B @param {Frame<B>} f */f=>f.sub(216.497,-157.763,pi+.033)
const span={x:.045,y:3.047,left:-2.073,right:2.176,front:.264,rear:-5.212,pitch:.231}
/** @param {Frame} f @param {Detail} l */
function garage(f,l){
 const q=frame(f)
 q.box(0,1.221,-2.479,3.733,2.588,4.958,sage,M.CLAP,15)
 infill(q,span,-1.8665,1.8665,2.515,0,sage,M.CLAP)
 infill(q.sub(0,-4.958,pi),{...span,x:-span.x},-1.8665,1.8665,2.515,0,sage,M.CLAP)
 cover(q,l,span,0x695648,ivory)
 carriageDoor(q,l,2.913,0x9e9377,4)
 const east=q.sub(-1.8665,0,pi/2)
 window(east,l,-2.83,1.681,1.124,.697,2,ivory)
 for(const s of [-1,1])q.box(1.821*s,1.397,.008,.11,2.509,.112,ivory,M.PLANK,29)
 if(l){
  q.front(0,2.711,.017,.569,.147,0x625543,M.BLINDS)
  q.box(0,2.457,.074,.316,.112,.172,0xc0af8c,M.METAL)
  q.front(0,2.443,.162,.253,.052,0xe4ca87,M.GLASS)
 }
}
/** @param {Placement} f @param {Obstacles} g */
function garageBounds(f,g){solids(g,frame(f),[[-1.867,1.867,0,-4.958]])}
export const trellisGarage=site(44728,garage,garageBounds)

const sides=[-1.786,1.764],row=[.117,-2.635,-5.421]
/** @template {Batch|null} B @param {Frame<B>} f */
const canopy=f=>f.sub(216.148,-179.091,pi+.008)
/** @param {Frame} f @param {Detail} l */
export function arbor(f,l){
 const q=canopy(f),r=rng(27711)
 facet(q,square(.011,-2.664,4.046,6.089),x=>2.581-.021*x,0x938065,M.METAL,.046,0x94724f)
 for(const s of sides){
  q.box(s,2.337-s*.021,-2.666,.144,.188,6.076,post,M.PLANK)
  for(const z of row){
   q.box(s,1.239,z,.142,2.242,.147,post,M.PLANK)
   q.box(s,.277,z,.202,.297,.207,0x635345,M.METAL,31)
   q.beam([s,1.746,z],[s*.65,2.397,z],.097,.102,rail,M.PLANK)
   if(z> -5)q.beam([s,1.617,z],[s,2.331,z-.762],.093,.091,rail,M.PLANK)
  }
 }
 q.beam([-2.069,2.51,.148],[2.043,2.427,.148],.219,.148,post,M.PLANK)
 if(l)for(let i=0;i<14;i++){
  const z=.343-i*.436
  q.beam([-2.028,2.515,z],[2.055,2.43,z],.128,.056,tint(rail,r.b(.84,1.069)),M.PLANK)
  q.box(-1.994+.301*i,2.493-.00632*i,.369,.116,.135,.257,post,M.PLANK,29)
 }
 // Screen the drive from the side entry of the mansard apartments.
 const screen=f.sub(213.467,-166.818,-pi/2)
 screen.box(0,1.052,0,25.664,1.864,.076,0x866043,M.FENCE,31)
 screen.box(0,2.014,.006,25.718,.092,.132,0x725136,M.PLANK)
 for(let i=-6;i<=6;i++){
  screen.box(i*2.13,1.074,.033,.137,1.989,.148,post,M.PLANK)
  if(!l)continue
  const x=i*2.13+.163
  bush(screen,x,.159,.389,.435,r.b(1.533,2.314),r.pick([0x586735,0x6f854d,0x668232]),r,l)
 }
 if(l)for(let i=0;i<11;i++){
  const z=r.b(-5.155,.382),h=r.b(1.114,2.148)
  bush(q,1.914,.155,z,r.b(.226,.465),h,r.pick([0x365135,0x405523,0x5e782d]),r,l)
  tuft(q,1.746,.157,z,.29,.655,0x889443,r)
 }
 const gate=q.sub(.546,-7.167)
 gate.box(0,1.041,0,2.39,1.833,.084,0x845638,M.FENCE)
 for(const s of [-1,1]){
  gate.box(1.248*s,1.079,.01,.129,1.998,.154,post,M.PLANK)
  gate.box(1.248*s,2.096,.016,.172,.06,.186,rail,M.PLANK)
  if(l)gate.beam([s*.076,.348,.058],[s*1.161,1.864,.058],.092,.074,rail,M.PLANK)
 }
 if(!l)return
 for(const h of [.357,1.845])gate.box(0,h,.06,2.391,.093,.077,rail,M.PLANK)
 gate.box(0,1.039,.058,.09,1.791,.053,post,M.PLANK)
 gate.box(.067,1.19,.084,.263,.064,.061,0x363634,M.METAL)
 pots(q,-1.766,-.237,r,l,.965,0x954b2d,.164)
}
/** @param {Placement} f @param {Obstacles} g */
export function arborBounds(f,g){
 const q=canopy(f)
 wall(g,f,213.543,-179.632,213.543,-153.996,.209)
 for(const x of sides)for(const z of row)g.rect(q,x,z,.159,.165,.041)
 wall(g,q,1.766,.163,1.766,-5.416,.303)
 wall(g,q,-.674,-7.167,1.798,-7.167,.072)
 g.post(q,-1.756,-.246,.291)
}
