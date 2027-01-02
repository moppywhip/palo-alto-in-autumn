// @ts-check
// Three different sections along one sidewalk. The hip is just inside
// the lot, the flat roof is behind the wooden gate and the sharp gable
// is set back beyond the front hedge.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Point} from '../types/geometry.js' */
import {M,pi,tint} from './palette.js'
import {gableZ,hipZ,walls} from './bryantNeighborsRoof.js'
import {parcel,driveway} from './castillejaLots.js'
import {sconce} from './woodwork.js'

const white=0xedeae1,charcoal=0x434340,cream=0xd8d2c1,alum=0xc7c6bf
const grey=0x68696a,slate=0x575457,paint=0xe9e7dc

// The white fan backboard and the dark rim read as one object from the
// street. Keep the light silhouette on the smallest mesh too.
/** @param {Frame} q @param {Detail} l */
function basket(q,l){
 const y=3.028,red=0xa9482a,p=.189
 const pts=[[-.628,.034],[-.628,.431],[-.436,.626],[0,.713],[.436,.626],
  [.628,.431],[.628,.034],[.426,-.081],[-.426,-.081]]
 for(let j=0;j<pts.length;j++){
  const [x,h]=pts[j],[X,H]=pts[(j+1)%pts.length]
  const a=q.p(x,h+y,p),b=q.p(X,H+y,p),c=q.p(X,H+y,p-.062),d=q.p(x,h+y,p-.062)
  q.b.tri(q.p(0,y+.28,p),b,a,white,M.MATTE)
  q.b.quad(a,b,c,d,alum,M.METAL)
  if(l)q.b.tri(q.p(0,y+.28,p-.062),d,c,grey,M.METAL)
 }
 q.box(0,y+.138,.072,.493,.405,.136,grey,M.METAL)
 q.box(0,y-.02,.245,.167,.132,.128,red,M.METAL)
 q.box(0,y,.317,.078,.053,.117,red,M.METAL)
 const n=l?16:9
 /** @param {number} i @param {number} dy @param {number} r @returns {Point} */
 const at=(i,dy,r)=>[Math.sin(i*2*pi/n)*r,y+dy,.587+Math.cos(i*2*pi/n)*r]
 for(let i=0;i<n;i++){
  q.pipe(at(i,0,.224),at(i+1,0,.224),.015,red,M.METAL,.015,5,false)
  if(l===2&&i%2===0)for(const s of [-1,1]){
   q.pipe(at(i,0,.22),at(i+s,-.124,.151),.006,alum,M.FABRIC,.005,4,false)
   q.pipe(at(i+s,-.124,.151),at(i,-.282,.126),.005,alum,M.FABRIC,.005,4,false)
  }
 }
 if(l){
  for(const s of [-1,1])q.front(s*.278,y+.216,p+.008,.021,.396,alum,M.MATTE)
  for(const h of [.027,.412])q.front(0,y+h,p+.009,.539,.021,alum,M.MATTE)
 }
}

/** @param {Frame} q @param {Detail} l @param {number} w
 * @param {number} c @param {boolean} [windows] */
function shutter(q,l,w,c,windows=false){
 q.b.observeGarage?.(q,w)
 const end=w*.5,edge=tint(c,.764)
 q.front(0,1.18,.014,w+.092,2.106,charcoal,M.IRON)
 q.front(0,1.168,.033,w,2.031,c,M.MATTE)
 for(const s of [-1,1])q.box((end+.046)*s,1.174,.071,.103,2.103,.145,c,M.PLANK,29)
 q.box(0,2.236,.076,w+.236,.104,.159,c,M.PLANK,29)
 if(l){
  q.front(0,.171,.042,w,.063,edge,M.IRON)
  for(let j=1;j<=3;j++){
   const h=.144+j*.51
   q.front(0,h,.044,w-.014,j===3?.02:.011,edge,M.METAL)
   if(l===2)q.front(0,h+.016,.048,w-.029,.012,tint(c,1.084),M.METAL)
  }
 }
 if(!windows)return
 // Four banks, each divided into six small panes. The rails of the
 // raised panels below them line up with the outside mullions.
 for(let i=0;i<4;i++){
  const x=w*(i-1.5)/4,b=w*.25-.112
  q.front(x,1.93,.056,b+.037,.434,edge,M.METAL)
  q.front(x,1.93,.066,b,.405,0x494c4a,M.GLASS)
  if(!l)continue
  for(let s of [-1,1]){
   q.front(x+s*b/6,1.93,.076,.037,.411,white,M.PLANK)
   q.front(x+s*(b/2-.012),1.93,.076,.025,.418,white,M.PLANK)
  }
  q.front(x,1.93,.079,b,.027,white,M.PLANK)
  if(l===2)for(let k=0;k<3;k++){
   const y=.42+k*.506
   q.front(x,y,.057,b,.378,tint(c,.836),M.MATTE)
   q.box(x,y,.063,b-.069,.315,.041,tint(c,1.022),M.MATTE,61)
  }
 }
}

const front=-6.732,left=19.246,right=25.266,centre=(left+right)*.5
const close=[left,front,right,front,right,-14.062,left,-14.062]
const apron=driveway(49882,centre,front,5.778,22.267,5.454,-4.119,0xb0aaa0)
const garage=parcel({
 id:49882,plan:close,eave:2.447,peak:3.861,radius:11,
 draw(f,l){
  walls(f,close,2.548,{color:grey,skirt:.236})
  hipZ(f,l,{trim:charcoal,roof:slate,gutter:paint,finish:M.ROOF},
   18.78,-14.49,25.732,-6.211,2.447,3.861,3.436,3.368)
  const q=f.sub(centre,front)
  shutter(q,l,4.966,white)
  for(let s of [-1,1]){
   sconce(q,2.738*s,1.964,.003,l)
   q.box(2.959*s,1.213,.039,.104,2.259,.104,slate,M.METAL,61)
  }
  if(l)for(let i=-7;i<=7;i++)
   q.box(i*.417,2.283,.258,.081,.104,.486,charcoal,M.PLANK,45)
  apron.draw(f,l)
 },
 yard:apron.walls
})

const court=[10.748,-13.97,16.411,-13.97,16.411,-19.626,10.748,-19.626]
const gateDrive=driveway(49883,13.5795,court[1],5.238,13.431,3.536,-6.243,0x988f7b,M.AGGREGATE)
const courtyard=parcel({
 id:49883,plan:court,eave:2.451,peak:2.836,radius:17,
 draw(f,l){
  walls(f,court,2.549,{color:0xe6d6b9})
  const q=f.sub(13.5795,court[1]),lip=0xc8bfa7
  q.flat(0,2.537,-2.823,5.642,5.621,0x908577,M.GRAVEL)
  for(const s of [-1,1]){
   q.box(2.762*s,2.57,-2.89,.139,.172,5.528,cream,M.STUCCO)
   q.box(2.761*s,2.67,-2.892,.171,.052,5.532,lip,M.STONE)
  }
  q.box(0,2.651,-.068,5.671,.316,.159,0xe7dbbc,M.STUCCO)
  q.box(0,2.826,-.081,5.739,.062,.221,lip,M.STONE)
  q.box(0,2.601,-5.606,5.673,.122,.158,lip,M.STONE)
  shutter(q,l,4.592,0x957358)
  if(l){
   const ink=0x523d30
   q.box(0,2.424,.065,4.914,.068,.112,ink,M.PLANK)
   for(let s of [-1,1]){
    q.box(s*2.410,2.291,.064,.084,.28,.084,ink,M.PLANK)
    q.pipe([s*2.414,2.19,.123],[s*2.21,2.415,.124],.027,ink,M.IRON)
   }
  }
  gateDrive.draw(f,l)
 },
 yard:gateDrive.walls
})

const bx=-16.811,face=-15.698,back=-21.524,r=2.697
const gable=[bx-r,face,bx+r,face,bx+r,back,bx-r,back]
const taper=driveway(49885,bx,face,5.207,-14.857,3.277,-5.149,0xb2a99a)
const hoop=parcel({
 id:49885,plan:gable,eave:2.361,peak:5.25,radius:18,
 draw(f,l){
  const q=f.sub(bx,face),trim=0xeae5d8,h=2.379
  walls(f,gable,h,{color:cream,skirt:.213})
  gableZ(f,l,{color:cream,trim,roof:0x58504b,inset:.175,spring:h},
   bx-r-.175,back-.298,bx+r+.175,face+.244,2.361,5.25,back,face)
  shutter(q,l,4.659,paint,true)
  q.front(0,4.045,.024,.559,.537,white,M.PLANK)
  q.front(0,4.045,.033,.467,.462,0x706a5e,M.IRON)
  if(l)for(let i=-3;i<=3;i++)
   q.box(0,4.045+i*.061,.058,.486,.034,.067,white,M.PLANK)
  basket(q,l)
  taper.draw(f,l)
 },
 yard:taper.walls
})

export const castillejaGarages=[garage,courtyard,hoop]
