import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,atan2,hypot,min,max,abs,round,ceil,floor,tint,blend,rng,M,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,bronze,paper,silver,shell,course,reveal,pane,door,barnLamp,tiles,shade,blade,smallPrint} from './millwork.js'
import {glass,glazing,entry,room,tracklights,counter,tablet,displayCase} from './display.js'
import {chair,hoop} from './props.js'
import {pots,bush,tuft} from './garden.js'
import {arcade} from './ramona.js'
import {lime,wash,oak,aged,gild,panel,walls,sash,bracket,redTile,balcony,lantern,emblem,menu,cups,pendants,bottle,bottleRack} from './laneDetails.js'

import {display,rake,suspended,ribbon} from './laneGlass.js'

// Two parklets fit between the curb and the travel lane. The chair
// coordinates here also position the diners on the raised platforms.
const cocoa=0x765039,sage=0x386752,rail=0x392a23,pink=0xc96389
const sites=[
 [176.292,85.977,8.761,2.046,4],
 [176.317,119.794,12.738,2.064,7]
]
function deck(b,key){
 let [x,z,w,d,n]=sites[key]
 return {f:new Frame(b,x,z,pi/2,.169),w,d,n}
}
function pair(q,visit){
 for(let s of [-1,1])visit(q.sub(s*.624,0,s*pi/2),s)
}
function tables(b,key,fn){
 let {f,w,d,n}=deck(b,key)
 for(let i=0;i<n;i++)fn(f.sub(((i+.5)/n-.5)*w,.064,.02*sin(i*2.44)),i)
}
function fixtures(q,i,key,l){
 q.pole(0,0,.009,.667,.047,iron,M.METAL)
 q.pole(0,0,.003,.041,.224,iron,M.METAL,.213,8)
 if(key===0)q.pole(0,0,.692,.06,.419,0x7d523b,M.PLANK,.42,12)
 else q.box(0,.718,0,.736,.077,.729,0x78513b,M.PLANK)
 pair(q,(a,s)=>{
  chair(a,l,!key?0x96563e:0x534638,rail)
  if(l<2)return
  if(!key)cups(q,l,s*.177,.763,.016)
  else{
   q.pole(s*.203,.015,.767,.033,.111,paper,M.STONE,.121,10)
   q.pole(s*.201,.24,.771,.125,.039,0x887964,M.CHROME,.055,8)
   q.box(s*.188,.781,-.147,.181,.017,.073,paper,M.FABRIC)
  }
 })
 if(l===2&&key&&i%2)bottle(q,l,.013,.761,-.201,0x443d34,.041,.308,paper)
}
function garden(f,w,d,l){
 let stone=0xa37859
 f.box(0,.447,d/2,w,.889,.087,stone,M.PLANK)
 f.box(0,.953,d/2,w,.091,.187,0x75482c,M.PLANK)
 f.box(0,.692,d/2+.157,w+.038,.371,.317,0x96633b,M.PLANK)
 let r=rng(539129)
 if(l){
  for(let i=0;i<24;i++){
   let x=w*((i+.5)/24-.5),v=f.sub(x,d/2+.083)
   v.box(0,.683,.246,w/24-.022,.397,.025,0xbd8450,M.PLANK)
   bush(v,0,.87,.053,r.b(.22,.322),r.b(.283,.565),r.pick([0x55722d,0x4e5d35,0x4b6728]),r,l,r.pick([0xeeafdd,0xf8ede0,0xb13664]))
  }
 }
 for(let s of [-1,1]){
  let v=f.sub(w*.5*s,0,-s*pi/2)
  v.box(0,.426,0,d,.835,.084,0xad7f52,M.PLANK)
  v.box(0,.855,0,d+.074,.106,.133,cocoa,M.PLANK)
  for(let z of [-1,1]){
   let u=f.sub(.5*s*w,.5*z*d)
   u.box(0,1.169,0,.122,2.341,.122,cocoa,M.PLANK)
   if(l)u.beam([-.378*s,2.247,0],[0,1.815,0],.103,.092,cocoa,M.PLANK)
  }
  f.box(0,2.259,d*.5*s,w+.132,.151,.161,cocoa,M.PLANK)
 }
 for(let x of [-1.389,1.367]){
  f.box(x,1.156,.5*d,.102,2.358,.112,cocoa,M.PLANK)
  f.box(x,2.299,0,.129,.129,d+.244,cocoa,M.PLANK)
 }
 f.box(0,2.358,0,w+.436,.083,d+.385,pink,M.FABRIC)
 for(let s of [-1,1])f.box(0,2.346,s*(d/2+.186),w+.457,.122,.052,pink,M.FABRIC)
 if(l){
  for(let i=0;i<10;i++){
   let x=(i-4.5)*.846
   f.pole(x,-.41,2.151,.166,.01,rail,M.METAL,.011,5)
   f.pole(x,-.41,2.086,.081,.054,0xffd18a,M.GLOW,.045,7)
  }
  for(let s of [-1,1]){
   for(let x of [w/2+.354,w/2+.952])pots(f,x*s,.528,r,l,1.051,0xdd7ba2,-.149)
   pots(f,s*(w/2+.37),-.59,r,l,.821,0xf3e7df,-.149)
  }
 }
}
function louver(f,w,d,l){
 let cedar=0x90603e
 for(let [q,L,n] of [[f.sub(0,d/2),w,6],[f.sub(w/2,0,-pi/2),d,1],[f.sub(-w/2,0,pi/2),d,1]]){
  q.box(0,.446,0,L,.898,.109,sage,M.PLANK)
  for(let j=0;j<=n;j++){
   let x=L*(j/n-.5)
   q.box(x,.484,.062,.083,.965,.042,sage,M.PLANK)
   q.box(x,1.123,-.019,.107,2.271,.084,cocoa,M.PLANK)
  }
  q.box(0,.938,.044,L,.067,.124,sage,M.PLANK)
  for(let j=0;j<6;j++)q.box(0,1.066+j*.186,.038,L,.103,.069,tint(cedar,j%2?1.14:1),M.PLANK)
  q.box(0,2.193,0,L,.156,.139,cedar,M.PLANK)
 }
 f.box(0,2.268,0,w+.329,.072,d+.251,0x8e877b,M.METAL)
 f.box(0,2.197,-d/2,w+.125,.157,.164,cedar,M.PLANK)
 for(let i=0;i<=7;i++){
  let x=w*(i/7-.5)
  if(i%2===0||i===7)f.box(x,1.112,-d/2,.129,2.224,.129,cedar,M.PLANK)
  if(l){
   f.box(x,2.125,0,.166,.136,d+.095,cedar,M.PLANK)
   f.pole(x,0,2.014,.11,.079,0xffdda2,M.GLOW,.073,6)
  }
 }
 if(l===2)for(let i=0;i<30;i++)f.box(-w/2+i*(w/29),2.311,0,.035,.052,d+.26,0xb8af97,M.METAL)
}
export function bryantPatio(b,l,key){
 let {f,w,d}=deck(b,key)
 f.box(0,-.091,0,w,.181,d,0x674c3a,M.PLANK)
 ;(key?louver:garden)(f,w,d,l)
 if(l){
  tables(b,key,(q,i)=>fixtures(q,i,key,l))
  for(let i=0;i<5;i++){
   let v=f.sub((i/4-.5)*(w-.362),d/2+.417)
   v.pole(0,0,-.155,.084,.112,iron,M.METAL,.092,8)
   v.pole(0,0,-.076,.891,.036,paper,M.MATTE,.032,8)
   v.pole(0,0,.634,.082,.037,0xccc5ab,M.METAL,.037,8)
  }
 }
}
export function patioLimits(g,key){
 let {f,w,d}=deck(null,key)
 g.rect(f,0,0,w,d,.098)
 if(!key)for(let s of [-1,1])g.rect(f,s*(w/2+.54),.024,1.141,1.879,.094)
}
export function bryantPatrons(dine,stand){
 tables(null,0,(q,i)=>pair(q,(v,d)=>{if(i!==2&&!(i===1&&d<0))dine(v)}))
 tables(null,1,(q,i)=>pair(q,(v,d)=>{if(i!==4&&i!==5&&!(i===0&&d<0))dine(v)}))
 // The line at Nagi forms around the red crowd-control belts.
 for(let [x,z,a] of [[180.669,91.85,.28],[180.685,92.686,-1.64],[180.751,93.452,-1.489],[180.597,94.286,-2.72],[180.724,95.094,-1.63],
  [181.182,86.546,.27],[181.347,87.376,-1.86],[160.844,66.239,2.91],[161.66,66.629,3.66],[180.804,129.205,1.015],[180.658,130.116,-1.416]])stand(new Frame(null,x,z,a))
}

