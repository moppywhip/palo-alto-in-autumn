// @ts-check
// Cambridge station at 265 Cambridge Avenue.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi} from './palette.js'
import {site,outline,sidewalk} from './calAshPlan.js'
import {bikeRack} from './calAshPatios.js'
import {sign} from './atlas.js'
import {W,E,N,S,step,wing,door,setback,postalBody,postalFront} from './calPostalFacade.js'
import {paving,park,drive,driveWalls} from './calPostalDrive.js'
import {letterbox} from './calPostalSigns.js'

const mail=[235.691,235.018,234.323,233.653]
const bike=[229.416,-94.06,.181]
const support=227.218
/** @param {Frame} f @param {Detail} l */
function curb(f,l){
 for(let [i,x] of mail.entries())letterbox(f.sub(x,-94.014,pi,sidewalk),l,i)
 bikeRack(f.sub(bike[0],bike[1],bike[2],sidewalk),l,0x24635f)
 const red=0xac4037,steel=0x899392
 // A continuous red kerb extends along the row of collection boxes.
 f.box(234.124,.114,-94.579,5.616,.062,.119,red,M.CONCRETE,31)
 for(let x of [support,236.389]){
  const q=f.sub(x,-94.073,x===support?pi+.256:pi/2+.124)
  q.pole(0,0,.142,2.567,.038,steel,M.METAL,.033,7)
  q.box(0,2.392,.033,.338,.518,.036,steel,M.METAL)
  q.front(0,2.392,.058,.333,.501,0xe1e1d5,M.METAL)
  if(!l)continue
  if(x===support){
   q.front(0,2.395,.061,.302,.465,0x306553,M.METAL)
   q.front(0,2.395,.064,.279,.441,0xe6e6dd,M.METAL)
   sign(q,0,2.547,.068,.228,.076,'POSTAL',0x265d46)
   sign(q,0,2.462,.068,.237,.053,'CUSTOMER',0x265d46)
   sign(q,0,2.387,.069,.229,.054,'PARKING',0x265d46)
   q.front(0,2.262,.071,.192,.019,0x265d46)
   q.b.tri(q.p(-.12,2.262,.07),q.p(-.059,2.222,.07),q.p(-.059,2.302,.07),0x265d46)
  }else{
   sign(q,0,2.504,.064,.242,.102,'NO',red)
   sign(q,0,2.406,.064,.316,.075,'PARKING',red)
   q.front(0,2.26,.065,.198,.015,red)
   q.box(-.389,2.015,.016,.795,.272,.042,steel,M.METAL)
   q.front(-.389,2.015,.042,.761,.246,0xf0ebd9,M.METAL)
   q.front(-.355,2.019,.046,.537,.058,0x282729)
   q.b.tri(q.p(-.704,2.017,.047),q.p(-.563,1.936,.047),q.p(-.563,2.101,.047),0x282729)
  }
 }
 const bed=f.sub(230.924,-93.968)
 bed.flat(0,.149,0,1.487,.992,0x533623,M.SOIL)
 for(const x of [-.7,.7])bed.flat(x,.152,0,.036,1.017,0xb2aa96,M.STONE)
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 postalBody(f,l)
 postalFront(f,l)
 drive(f,l)
 curb(f,l)
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 outline(g,f,[W,N,E-door-1.024,N,E-door-1.024,N+setback,E-door+1.024,N+setback,
              E-door+1.024,N,E,N,E,step,wing,step,wing,S,W,S])
 for(const x of mail)g.rect(f,x,-94.014,.572,.509,.038)
 for(const x of [support,236.389])g.post(f,x,-94.073,.061)
 g.rect(f.sub(bike[0],bike[1],bike[2]),0,.096,1.616,.378,.047)
 driveWalls(f,g)
}
export const cambridgePostal={...site(44758,draw,walls,paving),extra:park}
