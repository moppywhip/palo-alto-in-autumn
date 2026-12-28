// Town & Country, suite 126. A low check-in desk, pale boards and the
// full depth of the machine rails visible behind the white posts.
import {M,pi,sin,cos,tint,rng} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {shopDoor,envelope,placard} from './villageRoom.js'
import {lagree} from './villageSuitePlan.js'
import {clubType,studioBill} from './studioPrint.js'
import {counter,tablet,tracklights} from './display.js'
import {cushion} from './upholstery.js'
import {sprig} from './villageParlor.js'
const porcelain=0xf5f1ea,snow=0xfffcf4,flax=0xe8d0a5,maple=0xd5b181,bronze=0xad7e38,
 nickel=0x97928a,chrome=0xc4c8c6,zinc=0x31373d,steel=0x232931,black=0x151619,foam=0x25252a
const grips=[0x713536,0xb0a196,0x21242b,0xf3e8d7,0x544c66]
export function lagreeFront(f,v,l){
 shopDoor(f,v,l,lagree,{b:.112,h:2.226,spacing:1.488,glassStrength:.152,hardware:bronze})
 sign(f,1.285,1.626,.013,1.045,.368,'L/F/C',snow,'Sans',816,4)
 if(l)placard(f,-2.141,1.367,-.127,.319,.457,studioBill(false))
}
function carriage(){
 return pic('lagree-pad',445,292,(c,w,h)=>{
  c.fillStyle='#363638';c.fillRect(0,0,w,h)
  for(let x of [9,w-9])for(let j=0;j<24;j++){
   c.fillStyle='#9a9998';c.fillRect(x-1,j*h/24,2,7)
  }
  for(let i=0;i<4;i++){
   const x=w*(i+.5)/4
   for(let y of [28,h-28])textFit(c,String(i+1),x,y,34,22,'Sans',675,'#e4e2df')
   if(i!==0)for(let j=0;j<14;j++){c.fillStyle='#aaa8a6';c.fillRect(w*i/4,j*h/14+4,2,12)}
  }
  c.fillStyle='#e9e7e5';c.fillRect(33,h*.5-1,w-66,2)
  for(let x of [34,w-34]){
   c.strokeStyle='#666463';c.lineWidth=3;c.beginPath()
   c.roundRect(x-12,69,24,71,12);c.fillStyle='#151718';c.fill();c.stroke()
  }
 })
}
function maker(){
 return pic('megapro-side',258,34,(c,w,h)=>{
  textFit(c,'MEGA',71,17,128,27,'Sans',830,'#f7f7f8',1,true)
  textFit(c,'PRO',194,17,103,27,'Sans',420,'#beb9b6',3,true)
 })
}
// A single tube bent through a sequence of tangent points. Each upriser
// ends at the 38.5 inch grip, with a separate lower foothold.
function bends(f,points,r,material,l){
 for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i]
  f.pipe(a,b,r,material,M.METAL,r,l===2?9:6,i===1||i===points.length-1)
  if(i>1&&l===2)f.ball(...a,r*1.053,material,M.METAL,r,r,6)
 }
}
function machine(f,l,j){
 // 125 x 35 inch steel frame and 45 x 31.25 inch moving bench.
 const center=.173+.033*(j%2),h=.367
 for(let s of [-1,1]){
  const q=f.sub(0,0,s===1?0:pi)
  q.box(0,.214,.327,3.047,.101,.049,zinc,M.METAL)
  q.pipe([-1.527,.262,.324],[1.527,.262,.324],.022,chrome,M.CHROME,.022,8)
  q.pipe([-1.535,.101,.361],[1.542,.101,.361],.019,steel,M.METAL,.019,7)
  if(l)q.front(.901,.215,.353,.457,.062,snow,M.SIGN,maker())
  for(let u of [-1.441,.194,1.441]){
   q.pipe([u,.217,.332],[u+.056*s,.022,.394],.034,steel,M.METAL,.025,6)
   q.box(u+.056*s,.016,.392,.133,.032,.084,black,M.MATTE)
  }
  q.box(1.274,.275,0,.479,.058,.775,zinc,M.METAL)
  cushion(q,l,1.274,.334,0,.494,.073,.702,foam,-1,0,0,.031,0,M.MATTE)
  if(!l)continue
  q.box(1.294,.371,0,.043,.003,.686,steel,M.MATTE)
  q.pipe([1.158,.375,-.32],[1.158,.375,.32],.007,nickel,M.METAL,.007,6)
  for(let k of [-1,1]){
   const z=.356*k
   bends(q,[[1.408,.23,z],[1.514,.31,z],[1.55,.458,z],[1.549,.88,z],[1.507,.945,z],[1.388,.956,z],[1.161,.947,z],[1.096,.92,z],[1.017,.797,z],[.992,.387,z],[1.043,.291,z]],.022,zinc,l)
   q.pipe([1.192,.949,z],[1.408,.956,z],.029,black,M.MATTE,.029,9)
   q.pipe([1.256,.308,z],[1.256,.634,z],.019,steel,M.METAL,.019)
   q.pipe([1.232,.623,z],[1.529,.607,z],.022,black,M.MATTE,.022)
   q.box(1.283,.286,z,.464,.053,.123,black,M.MATTE)
   if(l===2){
    q.pipe([1.492,.237,z-.069],[1.492,.237,z+.069],.018,chrome,M.CHROME,.016,8)
    q.pipe([1.36,.307,z],[.523,.267,z*.57],.008,black,M.METAL,.007,6)
    q.disk(1.236,.288,z+.063,.017,.017,nickel,M.METAL,7)
   }
  }
  q.pipe([1.539,.383,-.353],[1.539,.383,.353],.019,zinc,M.METAL,.019,7)
  q.pipe([1.539,.383,-.191],[1.539,.383,.191],.026,black,M.FABRIC,.026,7)
 }
 f.box(center,.282,0,1.076,.06,.68,steel,M.METAL)
 cushion(f,l,center,.328,0,1.143,.078,.794,foam,-1,0,0,.036,0,M.MATTE)
 if(!l)return
 f.flat(center,h+.002,0,1.073,.729,0xffffff,M.SIGN,carriage())
 for(const end of [-1,1])for(let side of [-1,1]){
  const x=center+.464*end,z=side*.323
  f.pipe([x,.25,z-.058],[x,.25,z+.058],.047,black,M.MATTE,.047,8)
  f.pipe([x,.25,z-.069],[x,.25,z+.069],.021,nickel,M.CHROME,.021,7)
 }
 for(let i=0;i<7;i++){
  const z=(i-3)*.058
  f.pipe([-.991,.172,z],[center-.47,.172,z],.016,i<3?0x9f9fa3:0x434448,M.METAL,.016,6)
  f.pipe([-1.011,.173,z],[-.911,.173,z],.022,i===4?0xd5473a:i>4?0xe9be27:chrome,M.METAL,.022,6)
 }
}

function lobby(f,l){
 const b=f.sub(2.224,-2.318)
 counter(b,3.316,1.014,.512,porcelain,snow,M.MATTE,0)
 b.box(0,.982,0,3.379,.081,.642,flax,M.TRAVERTINE)
 for(let s of [-1,1])b.box(s*1.639,.49,0,.088,.995,.62,flax,M.TRAVERTINE)
 b.box(0,1.375,-.986,3.412,2.743,.131,porcelain,M.MATTE)
 b.box(1.65,1.353,-.522,.106,2.704,.747,snow,M.MATTE)
 b.front(0,1.991,-.913,1.864,.691,0xffffff,M.SIGN,clubType(true))
 for(let s of [-1,1])b.box(s*1.684,1.37,-.878,.081,2.734,.142,snow,M.PLANK)
 b.box(0,2.674,-.855,3.436,.146,.217,snow,M.PLANK)
 const rack=f.sub(-3.747,-1.926,-pi/2)
 rack.box(0,.682,-.213,3.216,1.356,.058,maple,M.PLANK)
 for(let i=0;i<=4;i++)rack.box(0,.044+i*.319,0,3.267,.034,.473,porcelain,M.PLANK)
 for(let i=0;i<=8;i++)rack.box((i-4)*.398,.68,0,.028,1.279,.474,porcelain,M.PLANK)
 if(!l)return
 const r=rng(126)
 for(let i=0;i<8;i++)for(let j=0;j<4;j++){
  if(r()<.73)continue
  const c=r.pick(grips),h=.066+.319*j
  for(let k of [-1,1]){
   const q=rack.sub((i-3.5)*.398+k*.081,.042,r.b(-.093,.093))
   q.ball(0,h+.028,0,.069,snow,M.MATTE,.024,.138)
   q.ball(0,h+.056,0,.064,c,M.FABRIC,.044,.136)
   q.ball(0,h+.089,-.044,.059,c,M.FABRIC,.059,.076)
   q.ball(0,h+.126,-.064,.043,zinc,M.FABRIC,.027,.045)
   if(l===2)for(let a=0;a<3;a++)q.pipe([-.034,h+.106-.01*a,.008+.022*a],[.036,h+.105-.01*a,.008+.022*a],.004,snow,M.FABRIC,.004,4)
  }
 }
 tablet(b,-.943,.042,1.029,l)
 sprig(b,.863,1.023,-.005,l,.77)
 sign(rack,0,1.628,-.273,1.84,.124,'LEAVE SHOES HERE',zinc,'Sans',475,14)
 const drinks=f.sub(-2.424,-.477)
 drinks.box(0,.386,0,1.247,.77,.492,porcelain,M.PLANK)
 drinks.box(0,.773,0,1.276,.051,.531,flax,M.TRAVERTINE)
 for(let i=0;i<8;i++){
  const q=drinks.sub((i-3.5)*.143,.032,pi)
  q.pole(0,0,.813,.219,.046,i<3?0x96bcbd:i<6?0xe8b496:porcelain,M.METAL,.045,10)
  q.pole(0,0,1.032,.039,.036,nickel,M.CHROME,.036,9)
  q.front(0,.906,.047,.063,.031,0xffffff,M.SIGN,clubType(true))
 }
 const a=f.sub(3.728,-.717,pi/2)
 a.box(0,.921,-.147,1.174,1.842,.181,maple,M.PLANK)
 sign(a,0,1.674,-.047,1.043,.11,'GRIP SOCKS',zinc,'Sans',700,6)
 for(let j=0;j<3;j++)for(let i=0;i<5;i++){
  const x=(i-2)*.216,y=1.351-.42*j
  a.pipe([x,y+.113,-.074],[x,y+.113,.186],.007,zinc,M.METAL,.007,5)
  a.box(x,y,.1,.179,.324,.065,grips[(i+j)%5],M.FABRIC)
  a.box(x,y+.049,.1,.189,.077,.072,porcelain,M.MATTE)
  if(l===2)sign(a,x,y+.047,.139,.119,.047,'L/F/C',zinc,'Sans',720,2)
 }
 for(let k of [-1,0,1]){
  const x=.971*k,y=2.109+.053*k
  b.pole(x,-.241,y,.61,.005,bronze,M.METAL,.005,5)
  b.pole(x,-.241,y-.023,.089,.027,bronze,M.METAL,.022,8)
  b.ball(x,y-.063,-.241,.113,bronze,M.CHROME,.112,.113,12)
  b.pole(x,-.241,y-.168,.043,.067,0xffe6ba,M.GLOW,.093,12)
  b.ball(x+.216,y+.103,-.574,.074,chrome,M.CHROME,.074,.074,9)
  b.pole(x+.216,-.574,y+.113,.496,.004,zinc,M.METAL,.004,4)
 }
}
function floorSpace(f,l){
 const rear=f.sub(0,-13.669)
 rear.front(0,1.377,.012,7.887,2.422,0x555456,M.CHROME)
 for(let j=0;j<6;j++)rear.box((j-2.5)*1.31,1.382,.02,.012,2.437,.012,nickel,M.METAL)
 for(const s of [-1,1]){
  const q=f.sub(s*3.978,-8.739,s*pi/2)
  if(s===1){
   q.front(0,1.366,.006,9.412,2.422,0x545456,M.CHROME)
   for(let j=-3;j<=3;j++)q.box(1.344*j,1.366,.013,.013,2.453,.026,nickel,M.METAL)
  }else{
   q.front(.281,1.721,.005,2.348,.897,0xfffbf0,M.SIGN,clubType(true))
   for(let j=-3;j<=3;j++)q.box(1.324*j,1.37,0,.131,2.742,.12,snow,M.PLANK)
  }
  for(let y of [.129,2.613])q.box(0,y,.014,9.588,.079,.089,porcelain,M.METAL)
  q.box(0,2.679,.099,9.699,.061,.162,0xffdf9e,M.GLOW)
  const rack=f.sub(s*3.67,-13.081,s*pi/2)
  rack.box(0,.516,-.219,.981,1.032,.079,black,M.METAL)
  for(let h of [.114,.379,.65,.897]){
   rack.box(0,h,0,1.037,.028,.456,zinc,M.METAL)
   for(let j=0;j<3;j++){
    const x=(j-1)*.319
    rack.pipe([x-.106,h+.089,.099],[x+.106,h+.089,.099],.018,chrome,M.CHROME,.018,5)
    for(let k of [-1,1])rack.pipe([x+k*.051,h+.089,.099],[x+k*.124,h+.089,.099],.074,k===s?0x45484c:steel,M.MATTE,.072,6)
   }
  }
  for(let j=0;j<6;j++)machine(f.sub(s*2.228,-5.679-1.217*j,s<0?0:pi),l,j)
 }
 if(!l)return
 for(let i=0;i<4;i++){
  const z=-3.86-i*2.632
  f.box(0,2.606,z,8.052,.289,.208,porcelain,M.MATTE)
  tracklights(f,0,z-.667,2.706,7.731,5,l,snow)
 }
 for(let i=0;i<3;i++){
  const z=-5.412-i*3.344
  f.box(0,2.728,z,.824,.028,.414,nickel,M.METAL)
  if(l===2)for(let k=-4;k<=4;k++)f.box(0,2.706,z+.041*k,.753,.032,.015,porcelain,M.METAL)
 }
 tracklights(f,-1.728,-1.741,2.691,3.427,3,l,snow)
}
export function lagreeStock(f,l){
 envelope(f,lagree,0xe8be90,0xf4eee9,0xe2d4c1,0xf4f1ed,porcelain)
 lobby(f,l)
 floorSpace(f,l)
}
