// The original private driveway is a loop around 555. Both mouths slope
// to College. The tight drive at the Yale end runs beside a trellis.
import {pi,M} from './palette.js'
import {specs,paint} from './motors.js'
import {sign,pic} from './atlas.js'
import {span,square} from './willowApproachCraft.js'
import {ash,site,apron,bollard} from './calAshPlan.js'
import {hedge,lot,row,stripedLot,access,tarmac,lip,arrow} from './calYaleLots.js'
import {bikeRack} from './calAshPatios.js'
import {chapelOffices,tinney} from './calOxfordCollege.js'

const p=apron(),f=ash(null),q=tinney(f)
// Both parking surfaces meet along the same straight join.
export const joint555=[-270.357,-191.034,-270.566,-166.19]
const ribbon=[...joint555.slice(0,2),-264.405,-191.016,-264.969,-186.833,-264.88,-171.602,
 -262.474,-171.673,-262.483,-166.607,-240.107,-166.484,-240.021,-170.251,
 -235.351,-170.231,-234.465,-190.966,-219.211,-190.86,-231.589,-145.234,
 -239.583,-145.892,-239.592,-148.645,-254.846,-148.742,-255.296,-148.751,-255.336,-150.187,
 -265.336,-150.226,-267.982,-152.591,-270.63,-158.217,...joint555.slice(2)]
p.put(f,ribbon,tarmac,0x696866,M.ROAD)
p.put(f,[-264.858,-191.038,-232.738,-190.934,-232.787,-187.718,-265.089,-186.726],
 .15,0xc4bba9,M.CONCRETE)
p.put(q,square(20.882,.153,14.662,1.932),.229,0xad674c,M.BRICKWALK)
p.put(q,square(2.547,.448,2.447,1.892),.21,0xa56849,M.BRICKWALK)
p.put(f,[-263.33,-166.113,-239.87,-165.908,-239.388,-169.245,-262.731,-169.945],
 .157,0xbdb4a4,M.CONCRETE)
p.put(f,[-224.039,-190.874,-219.443,-190.821,-224.532,-171.389,-225.899,-171.776,
 -221.856,-188.541,-224.364,-188.76],.181,0x876542,M.SOIL)
p.put(f,[-244.371,-152.811,-233.514,-152.688,-234.469,-145.763,-239.356,-146.317,
 -239.54,-148.733,-244.361,-148.906],.154,0xc4baa9,M.CONCRETE)
const sycamores=[[-238.303,-192.46],[-248.669,-192.507],[-258.826,-192.622]]
for(let [x,z]of sycamores)p.slab(x-2.023,x+2.157,z-.503,z+.457,0xa3a258,M.GRASS,.143)
const vehicles=lot(
 row(-260.381,-163.124,2.727,.003,-pi/2+.002,[[6,19],0,[10,4],[0,10],0,0,[2,1],0]),
 row(-262.052,-153.213,2.783,.016,pi/2,[[3,5],[11,14],0,0,[2,0],0],5.188,false),
 {...row(-237.921,-162.987,2.694,.033,-1.57,[[8,6],[3,12],0],5.304),endInset:.981},
 row(-224.779,-184.81,-.741,2.711,.266,[0,0,[11,6],0,[3,0],[6,5],0,[10,13]],5.041))
const angled={x:-218.69,z:-204.486,pitch:3.725,bearing:-2.375}
const street=[
 // Street stalls are at carriageway height, including the minis
 // under the dark canopies just east of the College driveway.
 [-254.843,-194.661,.01,1,9],[-242.86,-194.563,.008,6,6],
 [-217.277,-194.392,.019,0,8],[-211.356,-194.357,.003,9,11]
]
for(let [i,k]of [[0,10],[1,6],[2,3],[4,1]])street.push([angled.x+i*angled.pitch,angled.z,angled.bearing+.01*(2-i),k,[1,12,4,6,14][i]])
function populate(w){
 vehicles.add(w)
 for(let [x,z,a,k,c]of street){
  const q=f.sub(x,z,a)
  w.lotCars.push([q.x,q.z,q.a,k,paint[c],0])
 }
}
const stripe=0xeee8dc,pole=0x918f89
function bikeMark(q,l){
 if(!l)return
 const stencil=pic('College lane arrows',128,216,c=>{
  c.strokeStyle='#eeeade';c.lineJoin='round'
  for(let y of [11,46]){
   c.lineWidth=14;c.beginPath();c.moveTo(9,y+31);c.lineTo(64,y);c.lineTo(119,y+31);c.stroke()
  }
  c.lineWidth=6
  for(let x of [31,97]){c.beginPath();c.arc(x,176,24,0,pi*2);c.stroke()}
  c.beginPath();c.moveTo(31,176);c.lineTo(52,137);c.lineTo(84,137);c.lineTo(59,176)
  c.lineTo(31,176);c.moveTo(59,176);c.lineTo(44,117);c.moveTo(34,117);c.lineTo(54,117)
  c.moveTo(97,176);c.lineTo(77,115);c.lineTo(99,115);c.lineTo(103,124);c.stroke()
 })
 q.flat(0,.016,0,1.253,2.938,stripe,M.SIGN,stencil)
}
function paintCollege(f,l){
 for(let i=0;i<=5;i++){
  const q=f.sub(angled.x+(i-.5)*angled.pitch,angled.z,angled.bearing)
  q.flat(0,.013,0,5.917,.081,stripe,M.WHITELINE)
  if(l)q.flat(-2.916,.014,.184,.094,.429,stripe,M.WHITELINE)
 }
 for(let [x,z,d]of [[-258.217,-195.76,6.091],[-220.481,-195.591,6.217]]){
  const v=f.sub(x,z,.004)
  for(let i=0;i<=(x<-244?4:2);i++){
   v.flat(i*d,.013,0,.784,.087,stripe,M.WHITELINE)
   if(l)v.flat(i*d,.014,.184,.084,.413,stripe,M.WHITELINE)
  }
 }
 bikeMark(f.sub(-211.742,-200.971,-pi/2),l)
 const edge=span(f,-264.614,-193.247,-244.936,-193.193)
 edge.flat(0,.143,0,edge.len,.146,0x497a5e,M.MATTE)
 edge.front(0,.082,-.086,edge.len,.122,0x41715a,M.MATTE)
}
function restriction(q,l){
 q.pole(0,0,.069,3.123,.036,pole,M.METAL,.036,7)
 q.box(0,2.761,0,.613,.992,.06,stripe,M.METAL)
 if(!l)return
 const a=q.sub(0,0,pi)
 for(let [y,h,s]of [[3.136,.109,'SCHOOL'],[2.946,.112,'SPEED LIMIT'],[2.644,.338,'20'],[2.387,.079,'WHEN CHILDREN']])
  sign(a,0,y,.041,.56,h,s,0x25292c,'Narrow',754)
 a.front(0,3.132,.034,.592,.192,0xcddb4a,M.MATTE)
 q.box(0,2.08,0,.341,.295,.051,stripe,M.METAL)
 sign(q,0,2.09,.034,.303,.107,'P',0x3c6d53,'Sans',776)
}
function yard(f,l,g){
 const table=f.sub(-237.963,-150.419,.011)
 if(g){
  g.rect(table,0,0,1.963,1.621,.053)
  g.rect(f,-234.667,-147.442,1.972,1.554,.054)
 }else{
  for(let z of [-.242,-.081,.081,.242])table.box(0,.933,z,2.023,.068,.147,0x996842,M.PLANK)
  for(let s of [-1,1]){
   table.box(0,.599,.641*s,2.023,.078,.318,0x996842,M.PLANK)
   for(let t of [-1,1])table.beam([.711*s,.137,.669*t],[.711*s,.91,.103*t],.092,.112,0x644735,M.PLANK)
   table.box(.711*s,.517,0,.119,.084,1.619,0x795636,M.PLANK)
  }
  if(l)for(let x of [-235.047,-234.272])bikeRack(f.sub(x,-147.372,pi/2,.158),l,x<-235?0x446480:0)
 }
}
function office(f,l,g){
 chapelOffices(f,l,g)
 yard(f,l,g)
 hedge(f,g,l,-220.786,-188.276,-224.681,-173.419,.952,.683)
 for(const [x,X,z]of [[-247.634,-254.257,-190.371],[-239.924,-237.911,-189.699]])hedge(f,g,l,x,z,X,z,.779,.495)
 lip(f,g,l,-264.182,-150.019,-244.573,-149.784,.149,.106)
 if(g){
  vehicles.block(g)
  bollard(g,f,-258.096,-192.836,.061)
  for(let [x,z,a,k]of street){
   const [w,d]=specs[k]
   g.rect(f.sub(x,z,a),0,0,w-.108,d-.058,.067)
  }
  return
 }
 restriction(f.sub(-258.096,-192.836,.926),l)
 paintCollege(f,l)
 vehicles.mark(f,l)
 if(!l)return
 access(f.sub(-224.779,-184.81,.266))
 stripedLot(f.sub(-225.263,-182.855,.266),l,4.951,1.491)
 for(let [x,z,a]of [[-229.337,-184.423,1.734],[-233.467,-173.285,1.824],[-268.012,-181.06,-pi/2]])arrow(f.sub(x,z,a))
}
export const collegeOffices={...site(44528,office,(f,g)=>office(f,0,g),p),extra:populate}
