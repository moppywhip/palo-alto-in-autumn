// The two customer rooms have different finishes and dining layouts.
// A narrow stair rises over 444's yellow preparation wall. The long
// bar and planked floor at 448 use the earlier documented shell.
import {M,pi,cos,sin,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {silver,iron,paper} from './millwork.js'
import {atRestaurant,twoRestaurants,simmer,inner,stairs444,spots444,tables444,topH} from './university444Plan.js'
import {momoName,mountain,steamLabel} from './varsityTwinArt.js'
import {dishPicture} from './steamerCards.js'
import {plate444,forTable} from './varsityTwinMeals.js'
const cream=0xf5eddd,ivory=0xe3d5c3,white=0xfffaf0,khaki=0xba9768
const steel=0x393835,walnut=0x67442e,honey=0xc38752
const wood=M.PLANK,metal=M.METAL,stone=M.LIMESTONE,sides=[-1,1]
const yellow=0xe5b63e
function surface(f,w,d,x,z,h,c){
 if(w>0&&d>0)f.box(x,h+.039,z,w,.078,d,c,M.STUCCO,32)
}
function floor(q,t,l){
 const rice=t===simmer,d=t.depth-t.inset,z=-t.inset-d*.5
 q.flat(0,-.001,z,2*inner,d,rice?0xb5ac9e:0x573d2b,rice?stone:wood)
 if(l){
  const n=rice?8:22,D=rice?32:10
  const w=2*inner/n,r=rng(rice?201:285)
  for(let i=0;i<n;i++)for(let j=0;j<=D;j++){
   const a=rice?0:(i%4)*.239
   const s=Math.max(0,j-a)*d/D,S=Math.min(D,j+1-a)*d/D
   if(S-s<.02)continue
   const c=rice?tint(0xd8cbbc,r.b(.93,1.028)):tint(0xb8814f,r.b(.783,1.081))
   q.flat((i+.5)*w-inner,.001,-t.inset-(S+s)*.5,w-(rice?.004:.003),S-s-.004,c,rice?stone:wood)
  }
 }
 q.flat(t.dx,.009,-t.inset-.652,rice?1.263:1.175,.942,rice?0x2f2e2c:0x493e35,M.FABRIC)
 if(l)for(let i=-7;i<=7;i++)q.flat(t.dx,.011,-t.inset-.657+i*.058,rice?1.184:1.094,.006,0x524c43,M.FABRIC)
}
function whiteRails(f,l,x,d){
 const n=17,h=3.419,k=d/n,rise=h/n
 for(let i=0;i<n;i++){
  const u=(i+.5)*k,y=(i+1)*rise
  const base=i<11?0:2.012
  f.box(x,(base+y)*.5-.027,u,1.161,y-.04-base,k+.001,white,M.STUCCO,55)
  f.box(x,y-.018,u+.006,1.234,.036,k+.041,0x72503c,wood)
  if(!l)continue
  f.box(x+.598,y+.027,u,.072,.048,k+.013,ivory,wood)
  f.pole(x+.594,u,y+.014,.807,.021,white,wood,.017,6)
  if(l===2){
   for(let j=0;j<2;j++){
    const v=u+(j===0?.071:-.071)
    f.pole(x+.595,v,y+.033,.794,.011,cream,wood,.012,6)
    f.pole(x+.595,v,y+.153,.116,.022,white,wood,.019,6)
    f.ball(x+.595,y+.617,v,.024,white,M.STONE,.046,.023,5)
   }
   f.ball(x+.591,y+.542,u,.031,white,wood,.058,.031,6)
  }
 }
 f.beam([x+.594,.913,0],[x+.594,h+.918,d],.077,.096,white,wood)
 f.beam([x+.594,.172,0],[x+.594,h+.149,d],.063,.088,cream,wood)
 f.box(x+.595,.548,-.013,.118,1.092,.121,white,wood)
 f.ball(x+.595,1.14,-.011,.086,white,wood,.083,.081,7)
}
function stairs(f,l){
 const [x,A,X,B]=stairs444
 const d=B-A,H=3.416,x0=(x+X)*.5
 whiteRails(f.sub(0,-B),l,x0,d)
 // Open shelves are fitted under the high end of the flight.
 const cabinet=f.sub(x0,-A-.799,-pi/2)
 cabinet.box(0,.454,0,1.584,.877,1.182,ivory,wood)
 cabinet.box(0,.923,.033,1.557,.083,1.156,cream,stone)
 cabinet.box(0,1.49,.13,1.583,1.051,.039,white,wood)
 cabinet.box(0,1.998,.333,1.59,.14,.518,white,wood)
 for(let s of sides){
  cabinet.box(.393*s,.467,.602,.761,.806,.036,white,wood)
  cabinet.ball(.104*s,.721,.644,.025,white,M.GLAZE,.025,.027,5)
  cabinet.box(.766*s,1.462,.341,.101,1.129,.558,white,wood)
 }
 cabinet.box(.411,1.109,.37,.421,.276,.397,0x39342e,metal)
 cabinet.front(.417,1.132,.571,.196,.088,cream,M.FABRIC)
 if(l)for(let i=0;i<5;i++){
  const y=.989+i*.054,u=.262+i*.021
  cabinet.box(-.286,y,.392,u,.064,u,white,M.MATTE)
  cabinet.box(-.285,y+.024,.393,u+.023,.016,u+.022,ivory,M.MATTE)
 }
 // A clasp across the narrow foot prevents entrance to the service loft.
 const closed=f.sub(x0,-B,pi)
 for(let s of sides){
  closed.box(s*.461,.397,.026,.065,.797,.064,white,wood)
  closed.box(0,.448+s*.291,.032,1.019,.072,.048,ivory,wood)
 }
 for(let j=-3;j<=3;j++)closed.box(j*.128,.465,.035,.033,.574,.043,white,wood)
 f.box(x0,H*.5,-A,1.191,H,.083,cream,M.STUCCO)
 f.box(x0,H,-A+.122,1.261,.151,.499,honey,wood)
 const q=f.sub(x0,-A-.053,pi)
 q.box(0,H+.164,0,1.203,.343,.052,cream,wood)
 q.box(0,H+.506,0,.868,.338,.056,0x463321,wood)
 if(l){
  q.front(0,H+.497,.031,.719,.258,0xb09166,wood)
  for(let s of sides)q.box(s*.366,H+.507,.043,.043,.321,.052,white,wood)
 }
}
function wallArt444(s,l){
 const frames=[[2.383,1.921,0],[4.676,1.946,1],[7.221,2.237,2],[10.489,1.853,3],[13.124,1.879,4]]
 for(let [d,y,k]of frames){
  const p=s.sub(-d,.039)
  p.box(0,y,0,1.43,.984,.055,0xf7ecdc,wood)
  sign(p,0,y,.035,1.341,.904,dishPicture(k))
  if(l){
   p.box(0,y+.552,.079,1.519,.035,.189,white,wood)
   p.box(0,y+.531,.109,1.205,.014,.029,0xffefcb,M.GLOW)
  }
 }
}
function fresco(p,l,k){
 // A landscape assembled from three offset ridgelines, with colors
 // drawn from the merchant's blue mountain sign.
 const w=1.418
 p.box(0,0,0,1.545,1.119,.053,walnut,wood)
 const [sky,sun,far,middle,near]=[
  [0xe5cdb0,0xca763a,0x99a8ad,0x537683,0x304c55],
  [0xe0b084,0xffe1b5,0xb85e35,0x934530,0x573536],
  [0xbacbcd,0xf9ecd6,0x859f99,0x4d7061,0x2f483e],
  [0xd8af87,0xd97845,0xb47646,0x766136,0x363e2c],
  [0x9baab6,0xfbdaba,0x6f8398,0x455878,0x363b55],
  [0xe2be96,0xd66b47,0x997760,0x655256,0x463740]
 ][k]
 p.front(0,0,.032,w,.994,sky,stone)
 const radius=.116+.052*sin(19*k)
 p.disk(k%2?-.317:.338,.217+.062*cos(3.7*k),.035,radius,radius,sun,stone,19)
 const r=rng(Math.round(p.z*173.3))
 for(let j=0;j<3;j++){
  const n=24,X=i=>w*(i/n-.5),z=.04+.004*j
  const top=i=>.088+(.069+.083*sin(.971*k+.72))*cos(i*(.447-.017*j)+k*1.849)+r.b(-.087,.073)-j*.158
  let h=top(0)
  for(let i=0;i<n;i++){
   const H=top(i+1),c=[far,middle,near][j]
   const V=(i,y)=>p.p(X(i),Math.max(y,-.497),z)
   p.b.quad(V(i,-.497),V(i+1,-.497),V(i+1,H),V(i,h),c,M.MATTE,[ -p.v,0,p.u ])
   if(j===0&&l&&h>.116)p.b.tri(V(i,h),V(i+1,H),p.p(X(i)+.017,h-.096,z+.003),cream,M.MATTE)
   h=H
  }
 }
 if(l){
  // A separate low silhouette picks out the lakeside and pagoda scenes.
  if(k===0||k===3){
   for(let s of sides){
    const x=s*.29+(k===0?.084:.041),height=s>0?.082:.118
    p.front(x,-.233,.058,.079,height+.068,near,M.MATTE)
    for(let i=0;i<3;i++){
     const y=-.193+height*i*.381,d=.12-i*.031
     p.b.tri(p.p(x-d,y,.059),p.p(x+d,y,.059),p.p(x,y+.055,.059),near,M.MATTE)
    }
    p.front(x,-.105,.061,.012,.182,near,M.MATTE)
   }
  }else if(k===1||k===4){
   p.front(0,-.375,.058,1.401,.221,middle,M.MATTE)
   for(let i=0;i<31;i++){
    const x=r.b(-.568,.56),y=r.b(-.46,-.288),d=r.b(.037,.241)
    p.front(x,y,.063,d,.006,r.pick([far,near]),M.MATTE)
   }
  }else{
   for(let i=0;i<23;i++){
    const x=r.b(-.622,.632),h=r.b(.091,.372)
    for(let j=0;j<3;j++){
     const d=h*(.211-.046*j),y=-.47+.233*h*j
     p.b.tri(p.p(x-d,y,.064),p.p(x+d,y,.064),p.p(x,y+h*.55,.064),near,M.MATTE)
    }
   }
  }
 }
 for(let s of sides){
  p.box(w*.5*s,0,.041,.019,1.007,.032,khaki,metal)
  p.box(0,.497*s,.046,w+.005,.024,.026,khaki,metal)
 }
}
function walls(q,t,l){
 const rice=t===simmer,h=t.ceiling-t.y,D=t.depth,B=t.inset+.062
 const y=(D+B)*.5,d=D-B
 const height=rice?5.314:h+.041
 for(let s of sides){
  const v=q.sub(inner*s,0,s*pi/2),u=-s*y
  v.front(u,height*.5,0,d,height,rice?0xf8f3eb:0xe5d2b0,M.STUCCO)
  v.box(u,.083,.01,d,.166,.043,rice?ivory:walnut,wood)
  v.box(u,h-.047,.023,d,.099,.108,rice?white:walnut,wood)
  if(rice){
   v.box(u,1.073,.013,d,.063,.058,ivory,wood)
   if(s>0)wallArt444(v,l)
   else{
    v.front(2.652,1.437,.014,3.317,2.869,yellow,M.STUCCO)
    if(l)for(let j=0;j<2;j++){
     const p=v.sub(10.253+j*2.824,.024)
     p.box(0,1.824,0,1.262,.963,.046,0xf5ebd7,wood)
     sign(p,0,1.824,.029,1.17,.852,dishPicture(j+5))
    }
   }
  }else{
   v.front(u,.523,.023,d,.914,0x835538,wood)
   for(let h of [.169,.919,1.024])v.box(u,h,.036,d,.059,.048,walnut,wood)
   if(l)for(let i=0;i<32;i++)v.box(u+d*((i+.5)/32-.5),.534,.047,.037,.754,.025,0x71482e,wood)
   if(s===1)for(let i=0;i<5;i++)fresco(v.sub(-2.429-i*2.934,.043,0,1.929),l,i)
   else{
    const p=v.sub(2.663,.036)
    p.box(0,2.06,0,2.149,1.116,.053,walnut,wood)
    p.front(0,2.06,.032,2.028,1.026,cream,M.STUCCO)
    sign(p,0,2.344,.042,.992,.36,mountain(),0x426185)
    sign(p,0,1.931,.04,1.431,.581,momoName(),0x823829)
    fresco(v.sub(5.196,.041,0,1.88),l,5)
   }
  }
 }
 const rear=q.sub(0,-D)
 rear.front(0,h*.5,0,inner*2,h+.066,rice?0xf4ead8:0xffddb6,M.STUCCO)
 rear.box(0,.097,.016,inner*2,.195,.06,rice?ivory:walnut,wood)
 const door=rear.sub(-1.178,.062)
 door.box(0,1.147,0,1.087,2.364,.132,rice?0xb7966e:walnut,wood)
 door.front(0,1.097,.073,.937,2.237,rice?ivory:0x805439,wood)
 door.box(.36,1.077,.121,.144,.026,.102,silver,metal)
 door.front(0,1.602,.077,.347,.119,iron,metal)
 sign(door,0,1.602,.082,.307,.066,'STAFF',paper,'Sans',600,6)
 if(rice){
  rear.box(.69,1.889,.001,1.955,.942,.17,yellow,wood)
  sign(rear,.692,1.895,.091,1.693,.628,steamLabel(),0x493826)
  stairs(q,l)
 }
}
function ceiling(q,t,l){
 const rice=t===simmer,H=t.ceiling-t.y,D=t.depth
 if(rice){
  const [x,d,X,B]=stairs444
  surface(q,inner*2,d,0,-d*.5,H,cream)
  surface(q,inner-X,B-d,(inner+X)*.5,-(d+B)*.5,H,cream)
  surface(q,inner*2,D-B,0,-(D+B)*.5,H,cream)
  surface(q,X-x,B-d,(X+x)*.5,-(d+B)*.5,5.274,cream)
  // A timber trimmer runs along the open edge of the stairwell.
  q.box(X,H+.024,-(B+d)*.5,.144,.233,B-d+.246,white,wood)
  q.box((X+x)*.5,H+.691,-d,(X-x),1.188,.067,cream,M.STUCCO)
  q.box((X+x)*.5,H+1,-B,(X-x),2.171,.067,cream,M.STUCCO)
  q.box(X,H+1.18,-(B+d)*.5,.058,2.318,B-d,cream,M.STUCCO)
 }else{
  surface(q,inner*2,D,0,-D*.5,H,0xead6af)
  for(let i=0;i<8;i++){
   const d=.426+i*2.185
   q.box(0,H-.063,-d,2*inner,.148,.134,walnut,wood)
   if(l)for(let s of sides){
    q.box(s*(inner-.137),H-.139,-d,.303,.113,.173,walnut,wood)
    q.beam([s*(inner-.091),H-.412,-d],[s*(inner-.451),H-.147,-d],.064,.115,0x805035,wood)
   }
  }
 }
 const rail=rice?cream:0x422d1f
 for(let s of sides){
  const x=s*1.084
  const tracks=rice&&s<0?[[.441,4.189],[8.923,D-.291]]:[[.414,D-.237]]
  for(let [d,Z]of tracks)q.box(x,H-.18,-(Z+d)*.5,.057,.056,Z-d,rail,metal)
  for(let [i,d]of spots444.entries()){
   const z=rice?d:d+.314
   const skipped=rice&&s<0&&d>4.22&&d<8.936
   const p=q.sub(skipped?-.438:x,-z)
   if(skipped)p.pole(0,0,H-.184,.182,.023,rail,metal,.022,6)
   else p.pole(0,0,H-.184,.177,.009,silver,metal,.012,5)
   p.pole(0,0,H-.259,.096,.021,steel,metal,.021,6)
   p.pipe([0,H-.226,0],[s*.039,H-.35,.032],.063,rail,metal,.06,8)
   p.pipe([s*.036,H-.329,.029],[s*.047,H-.375,.039],.042,rice?0xffefce:0xffd8a9,M.GLOW,.048,8)
  }
 }
 const exit=q.sub(t.dx,-.397,pi)
 exit.box(0,2.69,0,.393,.217,.103,iron,metal)
 sign(exit,0,2.689,.058,.312,.166,'EXIT',0xf66c47,'Sans',750,2,true)
 for(let d of [2.537,8.031,12.919]){
  q.box(.481,H-.034,-d,.641,.062,.493,silver,metal)
  q.box(.481,H-.068,-d,.584,.018,.435,0x716c65,metal)
  if(l)for(let j=-4;j<=4;j++)q.box(.481,H-.082,-d+j*.047,.576,.015,.026,0xb6b5a7,metal)
 }
}
function seating(b,t,l){
 const rice=t===simmer,frame=rice?steel:0x533a2b,seat=rice?oakLight:0x513832
 const edge=rice?ivory:0x805033,H=t.ceiling-t.y
 tables444(b,t,(q,w,i,party)=>{
  q.box(0,topH-.039,0,w,.062,.741,edge,wood)
  q.box(0,topH-.011,0,w+.017,.022,.758,rice?0xfff3df:0xbf8655,rice?stone:wood)
  q.box(0,.374,0,.092,.687,.094,frame,metal)
  q.box(0,.056,0,w-.126,.058,.576,frame,metal)
  q.box(0,topH-.098,0,w-.103,.073,.577,frame,metal)
  forTable(q,rice,l,w,i,party)
  if(rice)return
  const y=2.142+.086*sin(i*2.4)
  q.pole(0,0,y+.288,H-y-.331,.009,frame,metal,.009,6)
  q.pole(0,0,y+.229,.124,.061,khaki,metal,.032,8)
  q.pole(0,0,y+.071,.182,.176,0xbb8044,metal,.073,11)
  q.pole(0,0,y+.044,.043,.178,0xdca562,metal,.178,11)
  q.pole(0,0,y+.036,.026,.171,0xffd69c,M.GLOW,.165,11)
  if(l)q.ball(0,y+.017,0,.049,0xffefd0,M.GLOW,.056,.051,6)
 },(q,k,i)=>{
  q.box(0,.412,.006,.434,.046,.427,frame,wood)
  q.box(0,.456,.011,.441,.056,.429,seat,rice?wood:M.FABRIC)
  for(let s of sides){
   q.box(s*.18,.209,.179,.039,.408,.042,frame,wood)
   q.beam([s*.188,.008,-.15],[s*.172,.861,-.201],.042,.047,frame,wood)
   if(l)q.box(s*.183,.181,.012,.028,.029,.313,frame,wood)
  }
  if(rice)q.box(0,.749,-.208,.419,.213,.034,oakLight,wood)
  else{
   q.box(0,.871,-.211,.412,.121,.042,walnut,wood)
   for(let j=-2;j<=2;j++)q.box(j*.06,.639,-.193,.031,.357,.031,walnut,wood)
  }
  plate444(q,rice,l,k,i)
 })
}
const oakLight=0xc99768
export function diningRooms(b,l){
 for(let t of twoRestaurants){
  const f=atRestaurant(b,t)
  floor(f,t,l)
  walls(f,t,l)
  ceiling(f,t,l)
  seating(b,t,l)
 }
}
