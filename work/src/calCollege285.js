// @ts-check
import {verge} from './calCollegeVerge.js'
// The wings of 285 face the shared driveway, with a second approach
// through the flower bed and the stairway off the College sidewalk.
/** @import {Frame,Batch} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng} from './palette.js'
import {site,ash,apron,solids,wall} from './calAshPlan.js'
import {mansard,doubleHung,inside,street,short,back,a,b,end,white} from './calCollegeMansard.js'
import {gallery,galleryBounds,galleryFloor} from './calCollegeGallery.js'
import {service,units} from './calAshMasonry.js'
import {bush,tuft} from './garden.js'
import {sign} from './atlas.js'
import {motorCourt} from './calCambridgePublic.js'
import {paint} from './motors.js'

const body=0xe1d9c8,tan=0xbab2a4,ink=0x42372e,steel=0x7d776d
const drive=.166
/** @template {Batch|null} B @param {Frame<B>} f */
const frame=f=>f.sub(207.232,-177.267,pi+.0017)
const paving=apron(),ground=frame(ash(null))
paving.put(ground,[-4.671,-.486,4.92,-.618,5.046,2.046,4.354,2.993,2.217,3.341,
 -3.472,3.341,-4.204,3.129],.147,0x7b5b42,M.SOIL)
paving.put(ash(null),[199.651,-182.794,203.129,-182.796,203.048,-180.374,202.651,-178.807,
 202.597,-168.979,206.105,-168.796,206.113,-155.065,201.541,-155.034,201.498,-146.318,
 199.783,-146.182,199.632,-172.171],drive,0xb3a997,M.AGGREGATE)
galleryFloor(paving,ground)
const cars=motorCourt([],drive,[[203.169,-159.995,pi+.007,1,paint[7],drive+.002]])
/** @param {Frame} q @param {Detail} l */
function groundFloor(q,l){
 const height=3.109,y=height/2-.068
 // The roof bends back on itself twice. Preserve both right angles,
 // with a lower landing between the head of the drive and the gate.
 q.box((inside+street)/2,y,a/2,street-inside,height-.036,-a,body,M.STUCCO,15)
 q.box((inside+short)/2,y,(a+b)/2,short-inside,height-.036,a-b,body,M.STUCCO,12)
 q.box((inside+back)/2,y,(end+b)/2,back-inside,height-.036,b-end,body,M.STUCCO,15)
 sign(q,4.088,2.173,.016,.765,.256,'285',ink,'Serif',690,3)
 const west=q.sub(street,0,-pi/2),court=q.sub(short,0,-pi/2)
 doubleHung(west,l,2.799,2.061,.527,.718)
 service(west,l,6.739,.021,0x533d32,.947,2.125)
 west.box(6.737,2.516,.149,1.482,.083,.374,tan,M.PLANK)
 for(const x of [1.31,5.091,7.962])west.front(x,.426,.012,.387,.163,steel,M.BLINDS)
 const rear=q.sub(0,b),tail=q.sub(back,0,-pi/2)
 doubleHung(court,l,10.182,1.804,1.09,1.365)
 doubleHung(court,l,17.281,2.047,.698,.898)
 doubleHung(court,l,20.702,1.837,1.134,1.418)
 service(court,l,12.392,.018,0x695143)
 service(court,l,18.961,.014,0x695143)
 for(const t of [12.392,18.961]){
  court.box(t,2.528,.232,1.495,.161,.549,white,M.PLANK)
  court.box(t-.763,1.698,.048,.231,.304,.161,0x575045,M.METAL)
  if(l)court.box(t-.763,1.845,.041,.259,.047,.217,steel,M.METAL)
 }
 rear.box(3.709,1.504,.034,3.665,2.856,.118,body,M.STUCCO,29)
 rear.front(3.278,.494,.103,.451,.128,ink,M.BLINDS)
 doubleHung(tail,l,26.688,1.951,.926,1.067)
 const side=q.sub(inside,0,pi/2)
 for(const x of [-13.93,-18.462,-21.775,-27.599])doubleHung(side,l,x,1.964,1.189,1.153)
 const backWall=q.sub(0,end,pi)
 for(const x of [-3.842,-1.965,1.265,2.961])doubleHung(backWall,l,x,1.763,1.119,1.354)
 if(!l)return
 units(q,l,.164,[[3.246,-21.318,1.061,.815,.734],[1.933,-15.218,.819,.838,.72]])
 for(const z of [-7.689,-10.874,-14.977,-19.462,-21.976])q.flat(5.667,.171,z,z> -8?1.538:8.088,.018,0x786556,M.MATTE)
}
/** @param {Frame} q @param {Detail} l */
function garden(q,l){
 const r=rng(28503)
 for(let j=0;j<8;j++){
  const u=j*1.096-3.549
  bush(q,u,.144,r.b(.393,1.046),r.b(.38,.689),r.b(.529,.842),r.pick([0x3e5c34,0x6a7936,0x496432]),r,l,j%3===1?0xe9dfa8:0)
 }
 for(const x of [-3.23,-1.427,.21,1.488,3.259]){
  bush(q,x,.151,1.816,.396,r.b(.421,.711),0x516332,r,l,0xf1dfcc)
 }
 if(!l)return
 for(let i=0;i<25;i++)tuft(q,r.b(-3.921,4.421),.151,r.b(1.286,2.482),.34,r.b(.214,.669),r.pick([0x858641,0x789345,0x859246]),r)
 // A thin, multi-stemmed garden tree between the two pairs of shutters.
 for(const s of [-1,1,0]){
  const a=s*.234-2.633,b=.856+.194*s,c=2.297+.211*s
  q.pipe([-2.574,.129,1.152],[a,c,b],.041,0x68523c,M.BARK,.026,7)
  for(const t of [-1,1]){
   q.pipe([a,c-.734,b],[a+t*.592,c+.645,b+.127],.024,0x705a44,M.BARK,.014,6)
   bush(q,a+.548*t,c+.227,b+.217,r.b(.498,.667),r.b(.531,.921),r.pick([0x586538,0x876d39]),r,l)
  }
 }
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 verge(f,l,285)
 const q=frame(f)
 groundFloor(q,l)
 mansard(q,l)
 gallery(q,l)
 garden(q,l)
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 const q=frame(f)
 solids(g,q,[[inside,street,0,a],[inside,short,a,b],[inside,back,b,end]])
 wall(g,q,-3.375,.864,4.031,.931,.529)
 g.rect(q,3.246,-21.318,1.06,.813,.03)
 g.rect(q,1.933,-15.218,.811,.83,.038)
 galleryBounds(q,g)
 cars.occupy(g)
}
export const mansard285={...site(44713,draw,walls,paving),extra:cars.park}
