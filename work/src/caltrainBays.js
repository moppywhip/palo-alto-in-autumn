// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi,cos,sin} from './palette.js'
import {sign} from './atlas.js'
import {race,gravel,cityBike,roadBike} from './roadbike.js'
import {coachFloor} from './caltrainLayout.js'
import {bikeMark,restroomMark} from './caltrainDecals.js'

const steel=0xaaaead,ink=0x243443,ivory=0xeae7db,blue=0x345d85,orange=0xe89324
const seam=0x777c80,white=0xfefdf9

/** @param {Frame} f @param {Detail} l */
export function bikeBays(f,l){
 for(const d of [-1,1]){
  const q=f.sub(0,0,d===1?0:pi,coachFloor)
  for(const x of [-3.887,-1.924,.039,2.002,3.965]){
   const rack=q.sub(x,0)
   rack.box(0,.022,1.082,1.888,.046,.48,seam,M.METAL)
   for(const z of [.863,1.105]){
    rack.box(0,.05,z,1.836,.025,.145,ink,M.MATTE)
    for(const s of [-1,1]){
     rack.box(0,.08,z+s*.071,1.861,.041,.018,steel,M.METAL)
     rack.pipe([s*.61,.068,z],[s*.81,.291,z],.018,steel,M.METAL,.018,7)
     rack.pipe([s*.81,.291,z],[s*.907,.038,z],.018,steel,M.METAL,.018,7)
    }
   }
   rack.pipe([-.927,.12,1.273],[-.927,1.828,1.273],.025,steel,M.CHROME,.025,8)
   rack.box(-.927,.807,1.261,.155,.139,.101,ink,M.MATTE)
   rack.box(-.927,.807,1.196,.074,.093,.042,orange,M.METAL)
   const facing=rack.sub(0,0,pi)
   facing.front(0,.49,-1.332,1.838,.234,blue)
   facing.front(.72,.498,-1.327,.197,.178,white,M.SIGN,bikeMark())
   if(l===2){
    sign(facing,-.116,.538,-1.324,1.285,.071,'BICYCLE STORAGE',white,'Sans',675,2)
    sign(facing,-.116,.44,-1.325,1.273,.051,'Please secure your bicycle',white,'Sans',545,1)
    rack.box(0,.018,.693,1.93,.036,.038,orange)
   }
  }
  // Several free channels remain on each side.
  for(const [i,x] of (d===1?[-3.887,.039,3.965]:[-1.924,2.002]).entries()){
   roadBike(q.sub(x,1.017,d===1?0:pi,.067),1,[race,gravel,cityBike][i],d>0?i+1:i+2)
   if(l===2){
    q.pipe([x-.915,.812,1.21],[x-.214,.674,.952],.011,orange,M.MATTE,.011,5)
    q.pipe([x-.214,.674,.952],[x+.298,.653,1.269],.011,orange,M.MATTE,.011,5)
   }
  }
  q.pole(4.939,1.27,0,1.842,.026,steel,M.CHROME,.026,9)
  // Folded seats at the end of the racks.
  const side=q.sub(5.02,0,-pi/2)
  for(const x of [-1.027,-.524]){
   side.box(x,1.22,.068,.452,.616,.129,blue,M.FABRIC)
   side.box(x,.645,.099,.438,.473,.154,ink,M.FABRIC)
   side.box(x,.883,.171,.422,.019,.016,orange,M.METAL)
   side.box(x,.304,.042,.149,.612,.124,steel,M.METAL)
  }
 }
}

/** @param {Frame} f @param {Detail} l */
export function mobilityBays(f,l){
 // The WC pod faces the open boarding area across the aisle. A curved
 // leading corner opens the approach to a recessed sliding door.
 const q=f.sub(0,0,0,coachFloor)
 q.box(3.643,.983,-.803,2.695,1.962,1.04,ivory,M.MATTE)
 for(const d of [-1,1]){
  const x=d===1?4.444:2.845
  q.box(x+d*.323,.966,-.706,.647,1.932,1.248,ivory,M.MATTE)
  for(let i=0;i<7;i++){
   const a=i*pi/14,b=(i+1)*pi/14
   const u=x+d*.362*sin(a),v=-.284+.362*cos(a)
   const U=x+d*.362*sin(b),V=-.284+.362*cos(b)
   q.b.quad(q.p(u,0,v),q.p(U,0,V),q.p(U,1.934,V),q.p(u,1.934,v),ivory,M.MATTE)
  }
  q.box(x,.948,-.094,.255,1.894,.33,ivory,M.MATTE)
 }
 q.box(3.645,.963,.004,1.597,1.932,.058,seam,M.METAL)
 q.box(3.645,.948,.039,1.202,1.873,.029,0xd0d2cc,M.METAL)
 q.front(3.645,1.399,.056,.421,.282,white,M.SIGN,restroomMark())
 q.box(3.645,.092,.058,1.195,.139,.022,steel,M.METAL)
 q.pipe([4.115,.739,.093],[4.115,1.225,.093],.017,steel,M.CHROME,.017,8)
 q.box(2.921,1.071,.092,.111,.271,.039,ink,M.MATTE)
 q.disk(2.921,1.085,.114,.034,.034,orange,M.GLOW,9)
 if(l===2){
  sign(q,3.645,1.191,.063,.428,.069,'RESTROOM',ink,'Narrow',720,1)
  for(let j=0;j<9;j++)q.box(3.646,.25+j*.024,.064,.578,.01,.014,seam,M.METAL)
 }
 const wall=q.sub(0,0,pi)
 for(const x of [-3.642,3.641]){
  wall.front(x,.476,-1.334,2.049,.242,blue,M.MATTE)
  sign(wall,x,.482,-1.322,1.779,.111,'PRIORITY SEATING',white,'Sans',657,3)
  for(const s of [-1,1]){
   wall.box(x,.009,-.894+s*.369,1.979,.012,.028,0xe8bf67,M.MATTE)
   wall.box(x+s*.992,.011,-.894,.027,.015,.764,0xe8bf67,M.MATTE)
   wall.box(x+.463*s,.317,-1.245,.857,.514,.134,0x3d5266,M.FABRIC)
   wall.box(x+.463*s,.593,-1.236,.863,.041,.135,steel,M.METAL)
  }
  wall.pole(x+.979,-1.131,0,1.85,.021,steel,M.CHROME,.021,9)
 }
}
