// The 108 showroom is a long light oak room. The two display runs
// ease back from the glass at different depths, under a low cross beam.
import {M,pi,sin,cos,round,rng,tint} from './palette.js'
import {shopDoor,envelope,placard} from './villageRoom.js'
import {briggs as s} from './villageSuitePlan.js'
import {cushion} from './upholstery.js'
import {sign} from './atlas.js'
import {printView} from './peninsulaPrints.js'
import {tablet,counter} from './display.js'
import {sprig} from './villageParlor.js'
const black=0x1a1c22,blue=0x233149,slate=0x364957,taupe=0x948671,pine=0x4a503f,bronze=0x866944,
 paper=0xf8f5ed,oak=0xb7874e,brass=0xbe9255,white=0xfff7ef,steel=0xa19c92
const colors=[blue,slate,black,0x1f242c,0x2b2928,pine,taupe,0x323538,0x33333f,0x524946,0x3e4f67]

export function briggsFront(f,v,l){
 shopDoor(f,v,l,s,{b:.198,h:2.216,hardware:brass,glassStrength:.216,spacing:1.643})
 sign(f,-.987,1.977,.021,1.713,.189,'BRIGGS & RILEY',white,'Sans',570,7)
}
function grip(q,x,y,z,k,c){
 for(let j of [-1,1])q.pipe([x+j*.079,y,z],[x+j*.065,y+k,z],.011,c,M.FABRIC,.009,6)
 q.pipe([x-.063,y+k,z],[x+.063,y+k,z],.011,c,M.FABRIC,.012,6)
}
function roller(f,l,w,h,d,hard,color,raised,angle=0){
 const q=f.sub(0,0,angle)
 const body=h-.073,Y=h-body/2
 const dim=tint(color,.658),shine=tint(color,1.366),metal=hard?M.METAL:M.FABRIC
 const face=d*.49
 cushion(q,l,0,Y,0,w,body,d,color,-1,0,0,.054,.004,metal)
 if(!l)return
 for(let k of [-1,1]){
  const x=k*(w/2-.061)
  if(l===2){
   for(let j of [-1,1]){
    const z=j*(d*.5-.052)
    q.pipe([x-.026,.031,z],[x+.026,.031,z],.031,black,M.MATTE,.031,8)
    q.pole(x,z,.043,.053,.019,steel,M.METAL,.023,6)
    q.pipe([x-.027,.031,z],[x+.027,.031,z],.013,steel,M.METAL,.013,7)
   }
  }else q.box(x,.043,0,.047,.072,.141,black,M.MATTE)
  q.box(k*(w/2+.003),Y,-.014,.009,body-.112,.016,dim,M.MATTE,15)
  q.box(x,Y,-face,.042,body-.127,.018,shine,metal)
 }
 const z=-d*.34
 if(raised){
  for(let k of [-1,1]){
   q.pole(k*.072,z,h-.061,.372,.011,steel,M.CHROME,.011,6)
   q.pole(k*.072,z,h-.05,.209,.016,dim,M.METAL,.015,6)
  }
  q.box(0,h+.316,z,.184,.029,.034,dim,M.MATTE)
 }
 if(l===2){
  q.box(0,h,.009,w-.104,.018,.036,dim,M.METAL)
  grip(q,0,h,.001,.033,black)
  q.box(w*.5+.011,Y+.09,.004,.019,.182,.032,dim,M.METAL)
  q.pipe([w*.5+.021,Y+.009,0],[w*.5+.021,Y+.175,0],.014,black,M.METAL,.015,5)
 }
 if(hard){
  for(let i=0;i<6;i++){
   const x=w*.127*(i-2.5),z=face+.009,h=body-(i===2||i===3?.216:.157)
   q.box(x,Y-.032,z,.013,h,.016,shine,metal)
  }
 }else{
  const p=body*.478,t=Y-.116*body
  cushion(q,1,0,t,face,w-.054,p,.049,shine,-1,0,0,.021,.003)
  q.front(0,t+p*.269,face+.03,w-.091,.009,dim,M.METAL)
  q.front(-w*.318,t+p*.269-.011,face+.033,.009,.033,steel,M.METAL)
 }
 if(l===2){
  q.front(0,h-.092,face+.013,.096,.022,brass,M.METAL)
  q.front(.011,h-.092,face+.015,.068,.006,bronze,M.METAL)
  if(raised){
   q.pipe([.068,h+.083,z],[.114,h-.035,face+.037],.0045,brass,M.METAL,.0045,4)
   q.box(.114,h-.093,face+.041,.073,.116,.008,paper,M.MATTE)
   q.front(.114,h-.061,face+.048,.048,.026,bronze,M.SIGN,printView(2,'paper'))
  }
 }
}
function satchel(q,l,c,tall,pack=false){
 const w=tall?.321:.448,h=tall?.457:.317,d=tall?.219:.237
 cushion(q,l,0,h*.5,0,w,h,d,c,-1,0,0,tall?.091:.068,.011)
 if(!l)return
 const edge=tint(c,.698),shine=tint(c,1.216)
 const H=tall?.134:.076
 for(let j of [-1,1]){
  if(!pack||j<0)grip(q,0,h-.016,j*d*.268,H,edge)
  if(pack)q.pipe([j*w*.263,h*.814,-d*.348],[j*w*.369,h*.273,-.166],.021,edge,M.FABRIC,.018,6)
  else q.box(j*.092,h*.55,.113,.022,h*.809,.017,edge,M.FABRIC)
 }
 const Y=h*(pack?.384:.456)
 cushion(q,1,0,Y,d*.5,w*(pack?.869:.662),h*.427,.065,shine,-1,-.078,0,.028,.005)
 q.front(0,Y+.121*h,d*.5+.037,w*.571,.012,black,M.MATTE)
 q.front(-.077,Y+.121*h-.011,d*.5+.041,.008,.029,brass,M.METAL)
 q.front(0,h*.767,d*.469+.014,.075,.017,brass,M.METAL)
}
// Case sizes and heights vary by run. Keep an uninterrupted wash of
// light along the oak lip at the front of the floating shelves.
function flight(q,l,w,d,seed){
 const r=rng(seed*257)
 q.box(0,1.239,-d*.461,w-.011,2.403,.042,0xe1ded9,M.MATTE)
 if(l)for(let j=0;j<round(w/.79);j++){
  const x=w*((j+.5)/round(w/.79)-.5)
  q.box(x,1.21,-d*.407,.023,2.331,.046,steel,M.METAL)
 }
 const levels=[.204,1.114,1.913]
 for(let j=0;j<3;j++){
  const y=levels[j],D=d-(j?.133:.024),u=-(d-D)/2
  q.box(0,y-.036,u,w-.012,.07,D,oak,M.PLANK)
  q.flat(0,y+.003,u,w-.044,D-.037,paper,M.MATTE)
  if(!l)continue
  q.box(0,y-.078,u+D/2-.052,w-.064,.018,.021,0xfff0cb,M.GLOW)
  const N=round(w/(j===0?.537:.611))
  for(let i=0;i<N;i++){
   const x=(i+.5-N/2)*w/N,h=r.pick([.549,.632,.717,.749]),color=r.pick(colors)
   let a=q.sub(x,u+.019,r.b(-.097,.119),y+.006)
   if(j===0)roller(a,l,.236+h*.237,h,.182+h*.113,i%3!==1,color,false)
   else if(j===1&&i%3===0)roller(a,l,.346,.548,.237,false,color,false)
   else if(j===1||i%5<3)satchel(a,l,color,j===1&&i%3===1,i%2===0)
   else if(i%5===3)sprig(a,0,0,0,l,.725)
   else{
    a.box(0,.134,0,.335,.272,.042,paper)
    a.front(0,.131,.024,.301,.201,white,M.SIGN,printView(seed%6,'paper'))
   }
  }
 }
}
function fig(q,l){
 q.pole(0,0,.018,.416,.19,0x6c5039,M.FABRIC,.27,16)
 q.pole(0,0,.421,.025,.256,0x382c26,M.SOIL,.259,16)
 q.pole(0,0,.434,1.337,.044,0x695244,M.BARK,.015,8)
 if(!l)return
 const r=rng(403)
 for(let i=0;i<21;i++){
  let a=i*2.368,y=.621+i*.054,f=q.sub(0,0,a,y)
  const c=r.pick([0x39552b,0x5a7137,0x314527,0x436036])
  f.pipe([0,0,0],[.197,.148,0],.008,0x65502e,M.BARK,.006,5)
  const rib=(x,y,z)=>f.p(x,.124+y*.112,z*.119)
  for(let k of [-1,1]){
   f.b.quad(rib(.123,-.107,0),rib(.237,.557,k*.843),rib(.329,.886,k*.961),rib(.386,1.06,0),c,M.FABRIC)
  }
 }
 if(l===2)for(let i=0;i<21;i++){
  const x=cos(i*2*pi/21),z=sin(i*2*pi/21)
  q.pipe([.19*x,.028,.19*z],[.263*x,.419,.263*z],.012,oak,M.FABRIC,.012,5)
 }
}
function roof(f,l){
 f.box(0,2.456,-7.101,4.67,.564,.305,paper,M.MATTE)
 sign(f,0,2.397,-6.933,3.427,.236,'Experience the Art of Travel',0x966540,'Sans',600,1,false,true)
 for(let i=0;i<6;i++){
  const z=-1.174-i*2.577
  f.box(0,2.665,z,4.648,.141,.141,paper,M.MATTE)
  if(!l)continue
  for(let k of [-1,1]){
   const x=1.233*k
   if(!i)f.box(x,2.553,-8.325,.056,.061,16.122,0xd4cdc0,M.METAL)
   f.pole(x,z,2.435,.128,.067,paper,M.METAL,.074,10)
   f.pole(x,z,2.433,.004,.057,white,M.GLOW,.057,10)
  }
 }
}
export function briggsStock(f,l){
 envelope(f,s,0xd5ac7d,0xeae5db,paper,paper,0xc0ae94)
 roof(f,l)
 let seed=0
 for(let [id,x,z,w,d]of s.pieces){
  const q=f.sub(x,z)
  if(id==='flight')flight(q.sub(0,0,x<0?-pi*.5:pi*.5),l,d,w,++seed)
  if(id==='window'){
   q.box(0,.157,0,w-.117,.297,d-.171,oak,M.PLANK)
   q.box(0,.316,0,w-.069,.031,d-.105,paper,M.MATTE)
   if(!l)continue
   roller(q.sub(-.792,-.169,-.612,.333),l,.387,.616,.242,false,black,true)
   roller(q.sub(-.172,.043,.139,.333),l,.422,.752,.297,true,slate,false)
   roller(q.sub(.405,-.153,.141,.333),l,.383,.633,.296,true,blue,true)
   satchel(q.sub(.694,.216,-.128,.333),l,taupe,false)
  }
  if(id==='fig')fig(q,l)
  if(id==='carry'){
   const h=x<-.362?.566:.732
   q.box(0,h-.036,0,w,.076,d,paper,M.MATTE)
   for(let j of [-1,1])q.box(j*(w/2-.034),h*.5,0,.067,h-.023,d-.011,paper,M.MATTE)
   q.box(0,.053,0,w-.122,.072,d-.068,oak,M.PLANK)
   if(!l)continue
   roller(q.sub(0,-.307,.013,h+.006),2,.36,.526,.232,true,slate,true)
   if(h>.71)roller(q.sub(0,.349,0,.089),1,.328,.483,.223,false,black,false)
   satchel(q.sub(0,.244,-.101,h+.007),l,x<-.362?taupe:blue,true,true)
  }
  if(id==='register'){
   q.box(.512,.437,-.014,.638,.855,d-.048,paper,M.MATTE)
   const a=q.sub(-.436,0,pi/2)
   counter(a,d-.093,1.018,.786,oak,white,M.PLANK,.008)
   tablet(a,.234,-.051,1.031,l)
   if(l){
    sign(a,0,.567,.42,1.628,.181,'BRIGGS & RILEY',white,'Sans',510,7)
    sprig(a,-1.106,1.031,.01,l,.796)
   }
  }
  if(id==='repair'){
   q.box(0,.428,0,w-.051,.856,d-.034,oak,M.PLANK)
   q.box(0,.869,0,w,.038,d,paper,M.MATTE)
   for(let k of [-1,1]){
    q.front(.859*k,1.594,-.301,1.308,1.253,0x4c4842,M.PLANK)
    placard(q,.859*k,1.594,-.277,1.128,.901,printView(k===1?1:3,'paper'))
    if(l){
     satchel(q.sub(1.197*k,.08,.341*k,.888),l,slate,false)
     q.box(.83*k,.418,.355,1.56,.682,.039,0xe9dfcc,M.MATTE)
    }
   }
   sign(q,0,2.461,-.309,2.793,.238,'BRIGGS & RILEY',bronze,'Sans',540,9)
  }
 }
}
