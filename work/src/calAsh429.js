// Mediterranean Wraps and the stepped pair of former Fine Arts shop
// bays are recorded under one roof number. The long, pitched theatre
// roof continues behind the tall parapet as far as the back annex.
import {M,pi} from './palette.js'
import {site,apron,deck,solids,frontage} from './calAshPlan.js'
import {shell,service,downpipe,shutter,units,aluminum,cedar} from './calAshMasonry.js'
import {patio} from './calAshPatios.js'
import {med,medPatio,wraps} from './calAsh433.js'
import {thai,lotus} from './calAsh425.js'
import {paveBulb,bulb} from './calAshBulb.js'
import {catFront,catHalf,catDepth} from './calAshCatPlan.js'
import {theatreFace} from './calAshFineArts.js'
import {catRoom,catWalls} from './calAshCatTown.js'

const a=-61.413,b=-47.872,z=13.016,back=52.332,join=-51.741
export const finePatios=[...wraps,...lotus]
const path=apron()
path.slab(-66.846,a,12.702,14.791,0xb79877,M.CONCRETE,.157)
path.slab(-66.839,a,32.452,40.702,0xa99175,M.CONCRETE,.147)
path.slab(-67.837,-61.042,5.961,9.992,0x98897c,M.AGGREGATE,deck)
path.slab(a,join,12.807,14.317,0x9e6b56,M.STONE,.16)
path.slab(join,b,12.653,14.162,0xa58769,M.CONCRETE,.156)
path.slab(a,b,52.319,53.426,0xbda892,M.CONCRETE,.143)
path.slab(-47.851,-46.437,13.064,52.831,0xad9f88,M.CONCRETE,.145)
paveBulb(path)
function roof(f,l){
 shell(f,a,b,z,back,5.884,0xe5d5b9)
 const ridge=-54.698,front=15.671,rear=47.673
 const p=(x,y,d)=>f.p(x,y,d)
 const L=p(a,5.898,front),R=p(b,5.898,front),U=p(ridge,8.118,front)
 const A=p(a,5.897,rear),B=p(b,5.897,rear),V=p(ridge,8.556,rear)
 f.b.quad(A,V,U,L,0xaf9f86,M.ROOF)
 f.b.quad(V,B,R,U,0x9f917d,M.ROOF)
 f.b.tri(R,L,U,0xe2d7c7,M.STUCCO)
 f.b.tri(A,B,V,0xb8a081,M.STUCCO)
 f.pipe([ridge,8.11,front],[ridge,8.55,rear],.098,0x968e7c,M.TIN,.113,l?8:4)
 f.box(-54.632,5.954,50.026,13.579,.237,4.772,0xbeae96,M.ROOF,31)
 const side=f.sub(b,0,-pi/2)
 f.box(b-.113,6.343,17.359,.231,.959,4.858,0xdfd2bc,M.STUCCO,31)
 f.box(b-.175,6.997,14.809,.443,2.316,.498,0xdfd2bc,M.STUCCO,31)
 f.box(b-.183,8.052,15.893,.423,.224,2.646,0xdfd2bc,M.STUCCO,31)
 if(!l)return
 for(let u of [-26.336,-38.137,-50.537])downpipe(side,l,u,5.843)
 for(let u of [-31.499,-44.699]){
  service(side,l,u,.15,0x856f5c)
  shutter(side,l,u+.07,2.876,.093,.783,.519,0x9d8c69)
 }
 const wall=f.sub(-54.64,back)
 service(wall,l,-4.451,.059,0x7f715d,1.917)
 service(wall,l,5.071,.059,0x9d866e,1.106)
 for(let i=0;i<3;i++)shutter(wall,l,2.114*i-1.939,3.803,.061,1.669,.714,0x977e68)
 for(let x of [-6.386,-2.963,6.311])downpipe(wall,l,x,5.939)
 units(f,l,6.009,[[-58.789,50.311,1.328,1.528,.607],[-52.861,50.308,2.271,1.613,.349]])
}
function building(f,l){
 med(f,l)
 roof(f,l)
 thai(frontage(f,join,b,z),l)
 const q=catFront(f.b)
 theatreFace(q,l)
 catRoom(q,l)
 medPatio(f,l)
 patio(lotus[0],f,l)
 bulb(f,l)
}
function walls(f,g){
 solids(g,f,[[-66.838,-61.444,12.927,32.479],[join,b,z,back],[a,join,z+catDepth-.113,back]])
 catWalls(catFront(null),g)
 medPatio(f,0,g)
 patio(lotus[0],f,0,g)
 bulb(f,0,g)
}
export const fineArts=site(59730,building,walls,path)
