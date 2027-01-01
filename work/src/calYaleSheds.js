// Cambridge ends in a turning area behind the Yale houses. A wide
// L-shaped roof slopes away from the gravel. Opposite are two steeper
// gables, one of which runs north under the tree canopy.
import {M,pi,rng,tint} from './palette.js'
import {apron,ash,site,wall} from './calAshPlan.js'
import {facet,skirt} from './willowApproachCraft.js'
import {pane,downpipe} from './calAshMasonry.js'
import {verge,pitched} from './calYaleGable.js'
import {cottageDoor,postLight} from './calOxfordNorthJoinery.js'
import {lot,row} from './calYaleLots.js'
import {bush} from './garden.js'

const ivory=0xdaded1,cedar=0x88634a,iron=0x4f4f48,glass=0x4a585d
const sage=0x5f7162,chalk=0xe7dfcd,cream=0xded1ac,lichen=0x7d8074
const sheet=0xaba698
const f=ash(null),court=apron(),service=apron()
const parking=lot(row(-353.966,-96.32,0,0,.071,[[6,2]]))
// Preserve a continuous grade at the fork. The drive approaches from
// Yale and widens out on the other side of the last line of pickets.
court.put(f,[-365.033,-105.277,-358.186,-105.726,-353.808,-104.292,-351.01,-100.12,
 -351.127,-93.233,-355.987,-92.821,-356.201,-86.255,-364.644,-86.372],
 .151,0xb29a83,M.GRAVEL)
court.slab(-364.421,-356.387,-92.899,-86.844,0xaca193,M.CONCRETE,.161)
service.put(f,[-364.913,-110.159,-357.771,-110.677,-357.806,-105.271,-364.704,-104.515],
 .156,0xb5ada1,M.CONCRETE)
service.slab(-364.948,-357.169,-124.545,-109.06,0x805739,M.SOIL,.143)
service.slab(-357.333,-350.955,-117.972,-111.374,0x98846d,M.GRAVEL,.156)

function longBuilding(f,l,g){
 const q=f.sub(-360.451,-92.727,pi)
 if(g){
  wall(g,q,-4.003,-5.974,4.011,-5.974,.071)
  wall(g,q,4.006,0,4.006,-5.98,.074)
  g.rect(f,-354.116,-88.047,4.106,9.234,.036)
  for(const x of [-4.033,-1.327,1.352,4.009])g.rect(q,x,-.016,.128,.127,.028)
  parking.block(g)
  return
 }
 const p=[-364.759,-93.226,-351.727,-93.179,-351.815,-83.342,
          -356.146,-83.387,-356.133,-86.52,-364.79,-86.576]
 const pitch=(x,z)=>2.709-.0682*(z+93)+.0045*(x+352)
 facet(f,p,pitch,sheet,M.METAL,.123,chalk)
 skirt(f,p,pitch,.183,0xc6c4b3,M.METAL)
 // Timber frame against the corrugated back and west wall.
 q.box(.023,1.155,-5.962,8.103,2.146,.129,ivory,M.VERTICAL_SIDING,15)
 q.box(.007,2.418,-.022,8.221,.199,.152,cedar,M.PLANK,47)
 q.box(4.002,1.117,-2.984,.147,2.081,5.932,ivory,M.VERTICAL_SIDING,15)
 q.b.quad(q.p(4.078,2.152,-.041),q.p(4.078,2.145,-5.946),
  q.p(4.078,2.153,-5.946),q.p(4.078,2.566,-.041),ivory,M.VERTICAL_SIDING)
 for(const x of [-4.033,-1.327,1.352,4.009]){
  q.box(x,1.243,-.016,.128,2.38,.127,ivory,M.PLANK,15)
  q.box(x,.304,-.018,.167,.303,.175,0x8c8474,M.CONCRETE,31)
  if(l)q.beam([x,2.441,-.028],[x,2.062,-5.991],.118,.098,cedar,M.PLANK)
 }
 const r=f.sub(-354.116,-92.664,pi)
 r.box(0,1.312,-3.031,4.106,2.433,6.062,ivory,M.VERTICAL_SIDING,15)
 r.box(.014,1.067,-7.633,4.01,1.961,3.203,ivory,M.VERTICAL_SIDING,15)
 cottageDoor(r,l,-.696,.149,0x73604e,.865,cedar,.134)
 pane(r,l,.735,1.619,.028,1.425,.759,cedar,glass,1,3)
 const end=r.sub(-2.053,-2.654,pi/2)
 pane(end,l,0,1.514,.028,1.623,.733,cedar,glass,1,2,true)
 downpipe(r,l,1.89,2.459,.117,iron)
 if(!l)return
 for(let i=0;i<18;i++){
  const x=-364.347+i*.72,z=x< -356.15?-86.553:-83.413
  f.beam([x,pitch(x,-93.083)+.016,-93.083],[x,pitch(x,z)+.016,z],.029,.026,
   0xc5c1b6,M.METAL)
 }
 const rand=rng(44401)
 for(let i=0;i<8;i++)
  bush(f,-351.53,.143,-92.114+i*1.172,.433,rand.b(.663,1.546),0x647038,rand,1)
}
function shutter(q,l,width,c,panes){
 q.box(0,1.229,.046,width+.214,2.246,.131,iron,M.PLANK,29)
 q.front(0,1.218,.118,width,2.137,c,M.VERTICAL_SIDING)
 for(const s of [-1,1])q.box((width/2+.098)*s,1.193,.106,.117,2.195,.144,chalk,M.PLANK,13)
 q.box(.002,2.358,.1,width+.348,.157,.176,chalk,M.PLANK,61)
 for(let i=0;i<panes;i++){
  const x=((i+.5)/panes-.5)*width,w=width/panes-.113
  q.front(x,1.924,.121,w,.381,iron,M.METAL)
  q.front(x,1.924,.126,w-.071,.32,glass,M.WINDOW)
  if(l)q.front(x,1.924,.13,.031,.339,c,M.PLANK)
 }
 if(!l)return
 for(let i=1;i<4;i++)q.front(0,.148+i*.512,.133,width,.016,tint(c,.548),M.MATTE)
 q.box(0,.729,.158,.31,.042,.051,iron,M.METAL,29)
}
function endWall(q,l,d,w,h,pitch,c,trim,roof){
 const eave=h-pitch*w
 q.box(0,(eave+.131)/2,-d/2,w*2,eave-.131,d,c,M.CLAP,15)
 pitched(q,w,h,pitch,-d-.373,.374,roof,trim)
 verge(q,w,h,pitch,l,c,trim)
 const rear=q.sub(0,-d,pi)
 verge(rear,w,h,pitch,l,c,trim)
 for(let s of [-1,1]){
  const side=q.sub(s*w,-d/2,-s*pi/2)
  for(let z of d>8?[-3.338,.024,3.077]:[-.392])
   pane(side,l,z,1.684,.037,1.418,.734,trim,glass,1,2,s<0)
  downpipe(q,l,s*(w-.036),eave-.141,.158,trim)
 }
 if(!l)return
 q.box(0,eave+.284,.05,.422,.284,.117,trim,M.PLANK,29)
 q.front(0,eave+.284,.116,.368,.231,iron,M.MATTE)
 for(let j=-1;j<2;j++)q.front(0,eave+.284+j*.068,.121,.341,.029,c,M.PLANK)
}
function narrow(f,l,g){
 const q=f.sub(-353.673,-117.923,.012)
 if(g)return g.rect(q,0,-3.24,5.657,6.48,.054)
 endWall(q,l,6.48,2.829,3.405,.303,cream,sage,0x554f4e)
 shutter(q.sub(-.591,0),l,3.013,tint(sage,1.119),4)
 cottageDoor(q,l,1.532,.168,cedar,.817,sage)
 postLight(q,l,2.352,1.919)
}
function double(f,l,g){
 const q=f.sub(-361.403,-108.372,.009)
 if(g)return g.rect(q,0,-6.313,5.924,12.626,.042)
 endWall(q,l,12.626,2.962,3.468,.298,0xafaaa0,ivory,0x766b5b)
 shutter(q,l,4.971,lichen,7)
 pane(q.sub(0,-12.625,pi),l,.051,1.561,.048,2.36,.852,ivory,glass,1,3)
}
export const yaleSheds=[
 {...site(44401,longBuilding,(f,g)=>longBuilding(f,0,g),court),extra:parking.add},
 site(44406,narrow,(f,g)=>narrow(f,0,g)),
 site(44407,double,(f,g)=>double(f,0,g),service)
]
