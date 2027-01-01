// The small centred dormer and two much taller sash windows face Yale.
// The scan separates the rear gable and the lower roof around a light well.
import {pi,M} from './palette.js'
import {ash,apron,site,solids,wall} from './calAshPlan.js'
import {facet,square} from './willowApproachCraft.js'
import {pane,downpipe} from './calAshMasonry.js'
import {hip,sash,cottageDoor,postLight} from './calOxfordNorthJoinery.js'
import {pitched,verge} from './calYaleGable.js'
import {dormerGarden} from './calYaleFern.js'

const lemon=0xe4d9b2,trim=0x5d6b5c,bead=0x869180,shadow=0x313b34
const slate=0x504e4f,stone=0xa49a83,glass=0x455353
const floors=[
 [-338.193,-329.265,-121.421,-111.974],
 [-342.075,-337.348,-117.103,-109.417],
 [-342.498,-337.596,-120.261,-116.491],
 [-349.343,-342.234,-122.912,-116.336],
 [-338.046,-333.216,-122.728,-120.835],
 [-337.944,-331.212,-112.282,-109.39]
]
const path=apron(),p=ash(null)
path.slab(-356.936,-326.429,-124.648,-109.244,0x886d54,M.SOIL,.142)
path.put(p,[-326.347,-108.866,-343.719,-108.902,-343.698,-106.411,-326.359,-105.578],
 .155,0x999486,M.AGGREGATE)
path.put(p,[-342.262,-116.254,-350.848,-116.361,-354.472,-109.69,-350.623,-107.036,
 -342.482,-106.95],.151,0xb5aa98,M.GRAVEL)
path.slab(-324.852,-324.087,-124.972,-109.394,0x657238,M.GRASS,.145)
path.slab(-330.635,-329.301,-111.054,-108.634,0xb4a88e,M.AGGREGATE,.158)
// Treads approach the side porch from the drive.
const stair=f=>f.sub(-329.965,-110.956)
const landing=.749
path.put(stair(p),square(0,-.547,2.441,1.109),landing,0xb0a08b)
for(let i=0;i<3;i++){
 const w=1.457+.006*i
 path.put(stair(p),square(0,.151+i*.285,w,.29),landing-.148*(i+1),0xb6ab94)
}
function yaleWindow(f,l,x){
 const q=f.sub(x,.038,0,2.461)
 q.box(0,0,0,1.287,2.135,.098,trim,M.PLANK,29)
 q.front(0,0,.054,1.062,1.92,shadow,M.PLANK)
 q.front(0,-.478,.06,.956,.861,0x323e39,M.WINDOW)
 for(let s of [-1,1])q.front(.248*s,.459,.062,.469,.918,glass,M.WINDOW)
 if(!l)return
 for(let s of [-1,1]){
  q.box(.573*s,0,.062,.044,2.024,.051,bead,M.PLANK,13)
  q.box(0,.991*s,.059,1.189,.043,.046,bead,M.PLANK,61)
 }
 q.box(0,.464,.076,.027,.925,.032,shadow,M.PLANK,13)
 q.box(0,-.021,.079,1.042,.054,.049,shadow,M.PLANK,29)
 q.box(0,-1.047,.014,1.392,.081,.289,trim,M.PLANK)
}
function front(f,l){
 const q=f.sub(-329.265,-116.698,-pi/2)
 hip(q.sub(.013,-4.875),l,10.217,10.742,4.208,6.918,slate,trim,.921)
 q.box(0,3.936,.022,9.494,.232,.123,trim,M.PLANK,45)
 q.box(0,.461,.015,9.514,.672,.104,stone,M.STUCCO,29)
 for(const x of [-2.79,2.641])yaleWindow(q,l,x)
 const bow=q.sub(.494,.432)
 const w=1.169,ridge=6.36,pitch=.643,eave=ridge-w*pitch
 bow.box(0,(eave+4.19)/2,-1.716,w*2,eave-4.19,3.432,lemon,M.CLAP,13)
 pitched(bow,w,ridge,pitch,-3.537,.293,slate,trim)
 verge(bow,w,ridge,pitch,l,lemon,trim,bead)
 pane(bow,l,0,4.995,.057,1.382,1.035,trim,0x566573,1,1,false,.089)
 if(l){
  bow.box(0,4.422,.094,1.483,.074,.238,shadow,M.PLANK,29)
  for(let x of [-4.626,4.626]){
   q.box(x,2.375,.019,.145,3.191,.091,bead,M.PLANK,13)
   downpipe(q,l,x+.075,4.129,.203,trim)
  }
 }
}
function roofs(f,l){
 // The gable ridge continues west from the south slope of the hip.
 const wing=f.sub(-336.819,-114.782,-pi/2)
 hip(wing.sub(.357,-2.178),l,5.664,6.82,4.176,5.94,0x514c49,trim,1.187)
 const valley=(x,z)=>3.965-.188*(z+112.407)
 const shed=[-342.381,-112.591,-330.76,-112.591,-330.76,-109.013,-342.381,-109.013]
 facet(f,shed,valley,0x625956,M.SHAKE,.134,trim)
 f.box(-336.58,3.231,-109.013,11.698,.163,.093,trim,M.PLANK,47)
 const cross=f.sub(-347.016,-117.53)
 pitched(cross,2.209,5.422,.535,-4.307,.276,slate,trim)
 verge(cross,2.209,5.422,.535,l,lemon,trim,bead)
 verge(cross.sub(0,-4.013,pi),2.209,5.422,.535,l,lemon,trim,bead)
 cross.box(0,3.653,-2.007,4.418,1.194,4.014,lemon,M.CLAP,15)
 for(let i of [-1,1])pane(cross,l,.904*i,3.947,.035,1.066,.905,trim,glass,1,2)
 // Two low roofs around the existing garden tree. The open slit
 // between them is visible from the north side of the property.
 for(const [x,z,w,d] of [[-335.739,-121.338,5.332,4.659],[-345.862,-120.219,7.899,7.128],
                          [-339.815,-118.357,5.203,4.432]]){
  const r=f.sub(x,z)
  facet(r,square(0,0,w,d),(_,v)=>3.065+.064*v,0x817d71,M.ROOF,.136,bead)
  r.box(0,3.016-.032*d,-d/2,w+.04,.139,.109,trim,M.PLANK,47)
 }
}
function porch(f,l,g){
 const q=stair(f)
 if(g){
  wall(g,q,-1.136,-1.011,-1.136,-.069)
  wall(g,q,1.131,-1.011,1.131,-.071)
  for(let s of [-1,1])wall(g,q,s*.69,.012,s*.69,.84)
  return
 }
 cottageDoor(q.sub(0,-1.018),l,-.042,landing,shadow,.876,trim)
 postLight(q.sub(0,-1.017),l,.737,2.466)
 hip(q.sub(.034,-.812),l,3.219,2.773,3.198,3.921,slate,trim,.214)
 for(let s of [-1,1]){
  const x=s*1.118
  q.box(x,1.937,-.104,.131,2.429,.145,trim,M.PLANK,15)
  q.box(x,1.084,-.103,.256,.769,.253,bead,M.PLANK,31)
  q.box(x,1.48,-.103,.311,.089,.301,trim,M.PLANK,31)
  q.pipe([.69*s,1.641,-.03],[.69*s,1.137,.834],.024,shadow,M.METAL,.024,7)
  for(let k=0;k<4;k++)q.pole(s*.69,.26*k-.014,landing-.148*k-.01,.902,.022,shadow,M.METAL,.021,6)
 }
}
function walls(f,l){
 const heights=[4.117,4.035,3.208,3.075,3.082,3.323]
 for(let [i,[u,U,v,V]] of floors.entries()){
  const y=heights[i]
  f.box((u+U)/2,(y+.08)/2,(v+V)/2,U-u,y-.08,V-v,lemon,M.CLAP,15)
 }
 front(f,l)
 roofs(f,l)
 for(let x of [-340.307,-336.14,-333.419])
  sash(f.sub(x,x< -339?-109.417:-109.39),l,0,1.895,1.489,1.548,2,.205,trim)
 for(let [x,z]of [[-347.259,-122.912],[-344.372,-122.912],[-335.607,-122.728],[-331.148,-121.421]])
  sash(f.sub(x,z,pi),l,0,1.941,1.496,1.282,2,.545,trim)
 const back=f.sub(-342.075,-113.786,pi/2)
 cottageDoor(back,l,.286,.178,trim)
 for(let x of [-2.221,2.211])pane(back,l,x,2.202,.028,1.282,1.246,trim,glass,1,2)
 sash(f.sub(-349.343,-119.126,pi/2),l,0,1.856,2.615,1.441,3,.541,trim)
}
function house(f,l,g){
 if(g)solids(g,f,floors)
 else walls(f,l)
 porch(f,l,g)
 dormerGarden(f,l,g)
}
export const yaleDormer=site(44402,house,(f,g)=>house(f,0,g),path)
