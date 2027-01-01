// Four occupied spaces along the east side of Park. Leave the flared
// driveway at 2501, the bicycle lane and both crosswalk approaches open.
import {M,pi,rng} from './palette.js'
import {sign} from './atlas.js'
import {west} from './calParkFrame.js'
import {parked,carWalls} from './calParkSouthGarage.js'

const stalls=[
 [250.914,121.481,-pi/2-.007,6,0x454a51,0],
 [250.996,148.867,-pi/2+.016,10,0x992f33,0],
 [250.923,154.771,-pi/2-.012,1,0xebe9e3,0],
 [250.931,172.547,-pi/2+.009,5,0x676c71,0]
]
const soil=0x795842,edge=0xa8a28f

// The trunk flare and scattered leaves come from treeBase. The open
// rectangles lie between the back of the kerb and the walking strip.
export function well(f,l,u,v){
 const q=f.sub(u,v)
 q.flat(0,.144,0,.594,1.293,soil,M.SOIL)
 for(let s of [-1,1]){
  q.flat(s*.31,.147,0,.031,1.352,edge,M.CONCRETE)
  q.flat(0,.146,s*.661,.586,.034,edge,M.CONCRETE)
 }
 if(l===2){
  const r=rng(52*v)
  for(let j of [-1,1]){
   for(let i=0;i<8;i++){
    const p=q.sub(r.b(-.238,.24),j*r.b(.263,.6),r.b(-pi,pi))
    p.flat(0,.148+.0007*i,0,.016,r.b(.057,.123),r.pick([0x654436,0x8d6c4b,0x977651]),M.BARK)
   }
  }
 }
}
const green=0x1b5d56,paper=0xe8eadc,steel=0x878582
export function parkingSign(q,l){
 q.pole(0,0,.128,2.612,.037,steel,M.METAL,.033,7)
 q.pole(0,0,.142,.085,.063,0x706c62,M.METAL,.058,6)
 q.box(0,2.559,.057,.341,.482,.031,steel,M.METAL)
 q.front(0,2.559,.077,.336,.475,paper,M.METAL)
 q.front(0,2.559,.08,.315,.451,green,M.METAL)
 q.front(0,2.559,.083,.294,.427,paper,M.METAL)
 sign(q,-.067,2.663,.09,.099,.162,'2',green,'Sans',740)
 sign(q,.059,2.672,.091,.107,.081,'HR',green,'Sans',685)
 sign(q,0,2.537,.091,.258,.055,'PARKING',green,'Sans',710,2)
 if(!l)return
 q.front(0,2.411,.09,.204,.017,green,M.METAL)
 for(let s of [-1,1]){
  q.b.tri(q.p(s*.125,2.411,.092),q.p(s*.07,2.411+s*.035,.092),
   q.p(s*.07,2.411-s*.035,.092),green,M.METAL)
  q.disk(0,2.56+s*.191,.09,.009,.009,steel,M.METAL,6)
 }
 for(let j=0;j<11;j++)q.front(0,.311+j*.165,.037,.011,.015,0x383430,M.IRON)
}

export const parkCurbCars=w=>parked(w,stalls)
export function parkCurb(f,l,g){
 if(g)carWalls(f,g,stalls)
 for(const [u,v,turn]of [[252.481,118.053,-.247],[252.459,169.367,-.331]]){
  if(g)g.post(f,u,v,.054)
  else parkingSign(f.sub(u,v,west+turn),l)
 }
 if(g)return
 for(const [u,v]of [[252.481,146.313],[252.482,167.093],[252.491,181.376]])well(f,l,u,v)
}

const zinc=0x949595,yellow=0xf5b51a,ink=0x302718
/** @param {import('./mesh.js').Frame} q @param {import('../types/geometry.js').Detail} l @param {boolean} bump */
export function warningDiamond(q,l,bump){
 const h=bump?3.043:2.737,a=bump?.563:.53
 q.pole(0,0,.129,h+.25,.039,zinc,M.METAL,.032,7)
 q.pole(0,0,.134,.091,.073,0x635b51,M.METAL,.055,6)
 const p=(s,t,r,z)=>q.p(r*s,h+r*t,z)
 const sheet=(r,z,c,back=1)=>q.b.quad(p(0,-1,r,z),p(back,0,r,z),p(0,1,r,z),p(-back,0,r,z),c,M.METAL)
 sheet(a,.048,zinc,-1)
 sheet(a,.057,yellow)
 sheet(a-.022,.059,ink)
 sheet(a-.044,.061,yellow)
 if(bump){
  q.box(0,2.211,.052,.397,.466,.026,zinc,M.METAL)
  q.front(0,2.211,.069,.389,.46,yellow,M.METAL)
  q.front(0,2.211,.071,.368,.437,ink,M.METAL)
  q.front(0,2.211,.073,.348,.416,yellow,M.METAL)
 }
 if(!l)return
 sign(q,0,h+.077,.07,bump?.479:.199,.122,bump?'BUMP':'NO',ink,'Narrow',740)
 sign(q,0,h-.077,.07,bump?.511:.59,.113,bump?'AHEAD':'OUTLET',ink,'Narrow',740)
 if(bump){
  sign(q,0,2.27,.08,.242,.19,'15',ink,'Sans',730)
  sign(q,0,2.098,.08,.232,.075,'M P H',ink,'Narrow',710)
 }
 for(let j of [-1,1])q.disk(0,h+j*(a-.147),.074,.012,.012,zinc,M.METAL,6)
 for(let j=0;j<12;j++)q.front(0,.262+.139*j,.042,.012,.023,0x514b45,M.IRON)
}
