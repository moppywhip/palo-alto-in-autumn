// Bent steel seats and the two Sherman umbrellas sit on one level with
// the dining room. Place settings for the three interactive tables are
// separate actors. Occupied two-tops keep their own cups and trays.
import {M,pi,cos,sin,tint} from './palette.js'
import {looking,seated} from './pose.js'
import {starFront,starLayout,top} from './calWestGrantStarPlan.js'

const oak=0xc49662,brass=0xb3864a,ink=0x282524,sun=0xf8b619,steel=0xb4b2a7,paper=0xfff6df
function chair(f,l,outside){
 const c=outside?sun:ink,d=outside?0xf5ad19:oak
 f.box(0,.439,0,.424,.052,.404,d,outside?M.METAL:M.PLANK)
 if(!l){
  f.box(0,.213,0,.315,.434,.279,c,M.METAL,15)
  f.box(0,.622,-.209,.389,.373,.037,c,M.METAL,31)
  return
 }
 for(let x of [-.173,.173]){
  f.beam([x*1.123,.001,.192],[x*.93,.425,.151],.032,.037,c,M.METAL)
  f.beam([x*1.152,.001,-.191],[x*.94,.427,-.147],.032,.037,c,M.METAL)
  f.beam([x*1.049,.221,-.164],[x*1.027,.221,.173],.019,.025,c,M.METAL)
  f.pipe([x,.417,-.162],[x,.77,-.222],.019,c,M.METAL,.019,7)
  f.pipe([x,.769,-.222],[x*.71,.85,-.241],.019,c,M.METAL,.018,7)
  if(l===2){
   for(let z of [-.188,.19])f.pole(x*1.137,z,-.003,.032,.021,ink,M.MATTE,.021,6,false)
   f.ball(x,.77,-.222,.018,c,M.METAL,.022,.018,6)
  }
 }
 f.pipe([-.131,.849,-.241],[.131,.849,-.241],.019,c,M.METAL,.019,7)
 if(outside){
  f.beam([0,.442,-.161],[0,.85,-.239],.019,.145,d,M.METAL)
  if(l===2)for(let s of [-1,1])f.flat(.026*s,.4667,0,.009,.11,tint(d,.681))
 }else{
  f.beam([0,.628,-.198],[0,.825,-.232],.019,.349,oak,M.PLANK)
  if(l===2)for(let x of [-.123,.123])f.front(x,.785,-.203,.012,.012,brass,M.METAL)
 }
}
function table(f,l,outside){
 const c=outside?0x4f4d49:ink
 f.box(0,top-.025,0,.792,.05,.74,outside?0x67625d:0xd2af85,outside?M.METAL:M.PLANK)
 f.pole(0,0,-.004,.034,.234,c,M.METAL,.204,l===2?16:9)
 f.pole(0,0,.018,.691,.051,c,M.METAL,.046,l?9:6,false)
 if(!l)return
 f.box(0,.697,0,.305,.022,.256,c,M.METAL)
 f.pole(0,0,.016,.07,.097,c,M.METAL,.055,10)
 if(l===2){
  for(let j=-2;j<=2;j++)f.flat(.146*j,top+.0018,0,.0024,.73,outside?0x33322f:0xb99367,M.MATTE)
  for(let x of [-.123,.123])for(let z of [-.126,.126])f.pole(x,z,.031,.007,.012,steel,M.METAL,.009,6)
 }
}
function lunch(f,l,j){
 if(!l)return
 const tray=f.sub(.044,.507,-.069,top)
 tray.box(0,.009,0,.298,.015,.192,steel,M.METAL,31)
 tray.box(0,.017,0,.281,.004,.179,paper,M.MATTE,31)
 tray.box(-.049,.044,-.008,.126,.059,.119,sun,M.MATTE,31)
 tray.ball(-.049,.071,-.008,.054,0xb16424,M.MATTE,.054,.05,7)
 tray.pole(.067,.031,.018,.025,.027,ink,M.MATTE,.03,8)
 const drink=f.sub(-.224,.544,0,top)
 drink.pole(0,0,.001,.139,.032,j%2?0x87282c:0xa57424,M.MATTE,.046,9)
 drink.pole(0,0,.138,.011,.052,paper,M.MATTE,.048,10)
 if(l===2){
  drink.pipe([0,.147,0],[-.021,.216,.013],.004,0xf0c378,M.MATTE,.004,5)
  for(let k=0;k<3;k++)tray.ball(.034+.022*k,.026,-.033,.015,0xd89637,M.MATTE,.017,.024,5)
 }
}
const umbrellas=[[-5.19,-2.079],[8.565,-1.885]]
function shade(f,l){
 const N=8,r=1.481,y=2.247,m=M.FABRIC,tip=f.p(0,2.761,0),pole=0x533925
 f.pole(0,0,-.003,.059,.216,ink,M.METAL,.209,11)
 f.pole(0,0,.031,2.789,.029,pole,M.PLANK,.024,l?8:6)
 for(let j=0;j<N;j++){
  const a=pi*(j+.5)/4,b=a+pi/4
  const end=(u,h=0)=>f.p(r*cos(u),y+h,r*sin(u))
  const c=j%2?sun:0xf5b21a
  f.b.tri(tip,end(b),end(a),c,m)
  f.b.quad(end(a),end(b),end(b,-.11),end(a,-.11),tint(c,.921),m)
  if(l){
   f.pipe([0,2.728,0],[r*cos(a),y-.017,r*sin(a)],.011,pole,M.PLANK,.012,6)
   f.pipe([0,1.998,0],[r*cos(a)*.497,2.456,r*sin(a)*.497],.014,pole,M.PLANK,.011,6)
  }
 }
 if(l)f.pole(0,0,2.734,.053,.117,sun,M.FABRIC,.031,10)
}
export function starFurniture(b,l,g){
 starLayout(b,(f,j,outside)=>{
  if(g)g.rect(f,0,0,.789,.737,.021)
  else table(f,l,outside)
 },(p,id,j,i,side,outside)=>{
  if(g)g.rect(p,0,-.018,.425,.432,.028)
  else{
   chair(p,l,outside)
   if(id&&typeof id==='number')lunch(p,l,j+i)
  }
 })
 for(let [x,d]of umbrellas){
  const f=starFront(b).sub(x,-d)
  if(g)g.disc(f.x,f.z,.211)
  else shade(f,l)
 }
}
const shirts=[0x7d3925,0x304533,0x6e8891,0x763128,0x345164,0x5d483a,0x977037,0x5a3a52]
export function starVisitors(at){
 starLayout(null,null,(p,id,j,i)=>{
  if(!id||typeof id!=='number')return
  const size=.908+((i+4*j)%7)*.013
  at(p,0,.021,pi/2,seated,id,size,shirts[(j+3*i)%shirts.length],{bench:true,raise:.465/size-.465,foot:0,lap:'both'})
 })
 const q=starFront(null)
 at(q,-3.188,-7.304,pi/2+.1,looking,45,.973,0x292523)
 at(q,-.799,-7.301,pi/2-.066,looking,44,1,0x302a26)
}
