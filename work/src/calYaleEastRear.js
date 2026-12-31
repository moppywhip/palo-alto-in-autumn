// The seating outside the back door of 2335 can be seen from
// the covered exit. A small maple grows in the last planter.
import {M,pi,rng} from './palette.js'
import {entry,glazing,room} from './display.js'
import {patio} from './calAshPatios.js'
import {station,panels} from './calYaleDesk.js'
import {ivy} from './calYaleEastCourt.js'

const stone=0xd0c8b7,cap=0x879084,iron=0x2c3031,tile=.267
const porch={
 name:'2335 El Camino',base:tile,
 style:{chairs:[0x3f4041],table:0xb1a594,seat:'steel',legs:iron,canopy:2.545},
 rows:[[-150.281,-59.895,.016,5,0,0xd8d4ca,-.272]]
}
export function rearPaving(p){
 p.slab(-151.456,-149.282,-63.766,-55.738,0xab967e,M.BRICKWALK,tile)
 p.slab(-150.324,-148.789,-63.68,-62.674,0x74553e,M.SOIL,.351)
}
function maple(q,l){
 const r=rng(143),c=0x584233
 q.box(0,.193,0,1.596,.337,1.092,cap,M.CONCRETE,15)
 q.pipe([0,.311,0],[.086,1.634,.142],.056,c,M.BARK,.042,8)
 for(let k=0;k<(l?7:4);k++){
  const v=q.sub(0,.087,pi*2*k/7)
  const x=r.b(.227,.489),y=r.b(1.641,2.036),z=r.b(-.173,.263)
  v.pipe([.041,1.247,0],[x,y,z],.027,c,M.BARK,.018,6,false)
  for(let s of [-1,1]){
   const Y=y+r.b(.236,.733),X=x+r.b(.192,.374),Z=z+s*.283
   v.pipe([x,y,z],[X,Y,Z],.019,c,M.BARK,.008,5,false)
   const color=r.pick([0x91422a,0xbb582d,0x8f3924,0xae2d16])
   v.ball(X,Y,Z,.293,color,M.SHRUB,.269,.29,5)
   if(!l)continue
   for(let i=0;i<5;i++){
    const x=X+r.b(-.18,.179),a=pi*r()
    q.b.spray(v.p(x,Y+r.b(-.132,.241),Z+r.b(-.186,.211)),v.a+a,.086,.391,.411,r.b(-.718,.614),color,M.SHRUB,[0,1,0],.847,i%2)
   }
  }
 }
}
function cooling(q,l){
 q.box(-3.227,1.133,.543,1.685,1.891,.988,stone,M.METAL,29)
 q.box(-3.219,2.078,.54,1.734,.083,1.128,cap,M.METAL,31)
 for(let s of [-1,1]){
  q.box(-3.224+s*.408,1.154,1.061,.801,1.767,.047,0xbeae95,M.METAL,29)
  q.box(-3.225+s*.075,1.167,1.153,.095,.046,.131,iron,M.METAL)
 }
 if(l)for(let i=0;i<9;i++)q.front(-3.872+i*.161,1.771,1.087,.049,.183,0x6a655b,M.METAL)
}
function doors(q,l){
 for(let s of [-1,1]){
  q.box(s*4.172,3.565,-.114,1.051,7.111,.429,stone,M.AGGREGATE,29)
  if(l)for(let j=1;j<=23;j++)q.front(s*4.172,.148+j*.292,.104,1.027,.011,0xb8ad9c,M.MATTE)
 }
 q.box(0,3.737,-.121,7.313,.693,.362,stone,M.AGGREGATE,61)
 q.box(0,.144,-.131,7.312,.397,.387,stone,M.AGGREGATE,29)
 q.box(0,6.783,-.126,7.33,.654,.373,stone,M.AGGREGATE,61)
 glazing(q,0,7.322,4.017,6.473,8,iron,l,-.228,6.061,.065,.713)
 glazing(q,-.918,5.497,.316,3.451,6,iron,l,-.244,2.947,.062,.496)
 entry(q,2.742,-.247,1.811,3.436,iron,l,'',true,2.946,tile,true)
 room(q.sub(0,-.271),7.616,3.563,5.446,0xc7ba9a,0x9c8a7b,0xc1bba0,tile)
 room(q.sub(0,-.271),7.611,6.584,5.331,0xc1ad86,0x7a6853,stone,3.674)
 if(!l)return
 const a=q.sub(0,-.344)
 station(a.sub(-1.534,-1.913),l,1.73)
 station(a.sub(1.729,-3.183),l,1.383)
 station(a.sub(1.829,-1.276,.083,3.496),l,1.977)
 panels(a,l,0,-2.524,2.822,2,3.513)
 panels(a,l,0,-2.221,2.441,3,6.532)
 const r=rng(14837)
 ivy(q.sub(-4.531,.024),3.432,6.794,7.781,l,r,true)
 ivy(q.sub(-1.072,.03),2.197,7.413,7.864,l,r,true)
 ivy(q.sub(-4.531,.037),.781,3.218,6.849,l,r,true)
}
export function rear(f,l,g){
 patio(porch,f,l,g)
 const q=f.sub(-151.291,-59.17,-1.55494)
 if(g){
  g.rect(f,-149.561,-63.181,1.596,1.092,.046)
  g.rect(q,-3.227,.543,1.675,1.108,.039)
  g.rect(q,-4.076,-.146,1.194,.467,.039)
  return
 }
 doors(q,l)
 cooling(q,l)
 maple(f.sub(-149.561,-63.181),l)
}
