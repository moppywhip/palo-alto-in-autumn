import {Frame} from './mesh.js'
import {pi,tint,M} from './palette.js'
import {sign} from './atlas.js'
import {iron,paper,silver,pane,reveal} from './millwork.js'
import {glazing,entry,counter,tablet} from './display.js'
import {chair,hoop} from './props.js'
import {walls} from './laneDetails.js'

// The former Form Fitness gym at the Lytton corner reopened as the
// Bryant Street Community Center in June 2026. Two levels of glazing
// make La Comida's lunch room and the teen lounge legible from outside.
const plaster=0xeee9dc,roof=0x975338,nickel=0x85928f,blue=0x254369,
 warm=0xc1a586,smoke=0x6c7e83,wool=0xd6c7aa,brass=0xba8c54
const x=182.11,z=-131.974,X=208.173,Z=-101.867,U=190.784,V=-121.979
const outline=[x,z,x,Z,U,Z,U,V,X,V,X,z]
const racks=[192.745,193.765,194.781]
function kitchen(f,l){
 f.box(0,1.193,-3.404,3.528,2.106,.611,smoke,M.METAL)
 for(let i of [-1,0,1]){
  f.box(1.126*i,1.198,-3.076,1.054,1.946,.072,silver,M.METAL)
  f.front(1.126*i,1.523,-3.033,.919,.908,0x4e6066,M.GLASS)
 }
 counter(f.sub(0,-1.549),2.927,1.242,.763,warm,paper)
 if(l===2){
  tablet(f,-.962,-1.611,1.256,l)
  for(let x of [.871,.525])for(let y=1.247;y<1.387;y+=.019)f.pole(x,-1.552,y,.023,.137,paper,M.MATTE,.139,8)
 }
}
function lunch(f,l){
 for(let j=0;j<2;j++){
  let q=f.sub(0,-.997-1.747*j)
  q.box(0,.853,0,2.21,.059,.802,warm,M.PLANK)
  for(let s of [-1,1])for(let t of [-1,1]){
   q.box(s*.886,.488,t*.341,.048,.661,.048,nickel,M.METAL)
   if(l===2){
    chair(q.sub(s*.648,t*.573,t>0?pi:0,.161),l,smoke,iron)
    q.pole(s*.648,t*.126,.886,.025,.133,paper,M.MATTE,.148,8)
   }
  }
  q.box(0,.993,0,.101,.212,.096,0x6e9049,M.GLASS)
 }
}
function lounge(q,l){
 q.box(0,.452,-1.477,2.524,.522,1.041,wool,M.FABRIC)
 q.box(0,.917,-1.896,2.485,.617,.264,wool,M.FABRIC)
 for(let s of [-1,1]){
  q.box(s*1.088,.776,-1.526,.227,.434,1.013,tint(wool,.846),M.FABRIC)
  q.box(s*.654,.983,-1.657,.471,.491,.223,s>0?0xb77f50:0x516670,M.FABRIC)
  q.pole(s*1.441,-.708,.16,.422,.324,warm,M.PLANK,.319,8)
 }
 q.box(0,1.493,-3.236,1.963,1.034,.144,iron,M.METAL)
 q.front(0,1.498,-3.159,1.868,.985,0x244677,M.GLASS)
 sign(q,0,1.568,-3.151,1.637,.69,'Teen Center',0xadf7ff,'Script',480,0,true)
}
function games(q,l){
 q.box(0,1.039,-1.573,1.864,.382,.925,iron,M.METAL)
 q.flat(0,1.235,-1.573,1.791,.872,0x47798b,M.FABRIC)
 for(let t of [-1,1]){
  q.box(0,1.329,-1.573+t*.479,1.961,.246,.064,0xa53a2f,M.PLANK)
  for(let s of [-1,1])q.box(s*.773,.578,-1.573+t*.367,.098,.847,.101,iron,M.METAL)
 }
 if(l===2)for(let i=0;i<8;i++){
  const x=(i-3.5)*.211
  q.box(x,1.331,-1.575,.017,.017,1.296,silver,M.METAL)
  let s=i%2?-1:1
  q.box(x,1.331,-1.575+s*.641,.071,.053,.214,iron,M.METAL)
  for(let j=-1;j<=1;j++)q.box(x,1.334,-1.565+.24*j,.059,.176,.046,s>0?0xbe2e2f:iron,M.PLANK)
 }
}
function windows(v,l,w,upper=false,lobby=false){
 let base=lobby?.166:.54,top=upper?3.179:3.359,cross=upper?1.522:2.431
 let f=reveal(v,0,w,base,top,.187,plaster)
 if(lobby){
  entry(f,0,0,1.934,top,nickel,l,'429 BRYANT',true,cross)
  for(let s of [-1,1])glazing(f,s*(w+1.934)/4,(w-1.934)/2,base,top,1,nickel,l,0,cross,.052,.311)
 }else glazing(f,0,w,base,top,2,nickel,l,.001,cross,.049,.423)
 if(l){
  f.box(0,top-.146,-1.768,2.15,.061,.194,0xfff1cd,M.GLOW)
  if(!lobby&&f.x>187)f.box(0,top-.33,-.212,w-.038,.721,.034,0x91a69f,M.BLINDS)
 }
}
function activities(Q,l){
 // Open corner on both floors. The low wing ends at the glazed north
 // wall. No internal backdrops cut across the Lytton/Bryant lobby.
 for(let [u,v,w,d] of [[x,z,U-x,Z-z],[U,z,X-U,V-z]]){
  for(let j=0;j<2;j++){
   let Y=3.748*j
   Q.box(u+w/2,Y+.089,v+d/2,w-.012,.156,d-.011,j?wool:warm,M.PLANK)
   Q.box(u+w/2,Y+3.523,v+d/2,w-.011,.179,d-.011,plaster,M.STUCCO)
  }
 }
 if(!l)return
 for(let y of [.166,3.918]){
  for(let i=1;i<5;i++){
   Q.box(x+5.64,y+1.725,z+5.028*i,.39,3.519,.391,plaster,M.STUCCO)
   Q.box(x+4.323,y+3.038,z+5.028*i,8.171,.242,.451,silver,M.METAL)
  }
  Q.box(x+1.682,y+3.192,z+15.342,.513,.235,29.436,smoke,M.METAL)
  Q.box(x+12.812,y+3.168,z+2.479,24.991,.343,.257,smoke,M.METAL)
 }
 let f=Q.sub(184.821,z+1.247,pi)
 f.box(0,1.826,-4.439,4.669,3.335,.174,0xc1d6c4,M.STUCCO)
 counter(f.sub(0,-3.157),3.472,1.132,.757,0xc4a177,plaster)
 tablet(f,-.792,-3.137,1.13,l)
 f.box(0,.649,-2.772,3.477,.811,.058,0xb99875,M.PLANK)
 if(l===2)for(let j=-21;j<=21;j++)f.box(j*.079,.649,-2.732,.029,.826,.032,0x97764c,M.PLANK)
 sign(f,0,2.273,-4.343,3.171,.343,'BRYANT STREET',blue,'Sans',670,7)
 sign(f,0,1.877,-4.343,2.831,.239,'COMMUNITY CENTER',blue,'Sans',670,7)
 f.box(1,1.338,-3,.861,.343,.104,blue,M.METAL)
 sign(f,1,1.347,-2.943,.787,.219,'La Comida',paper,'Script',400,0)
 for(let i=0;i<3;i++)lunch(Q.sub(191.113+i*4.598,-131.627,pi),l)
 for(let i=0;i<4;i++)lunch(Q.sub(182.481,-119.61+i*4.511,pi/2),l)
 kitchen(Q.sub(186.979,-105.917,-pi/2),l)
 kitchen(Q.sub(204.461,-126.011,pi),l)
 let upper=Q.sub(182.284,-129.284,pi/2,3.748)
 lounge(upper.sub(0,-.516),l)
 games(upper.sub(4.921,-1.453),l)
 lounge(Q.sub(193.642,-131.044,pi,3.748),l)
 for(let z of [-116.363,-108.11])lunch(Q.sub(183.71,z,pi/2,3.748),l)
 for(let z of [-121.93,-112.41]){
  let q=Q.sub(190.463,z,pi/2,3.748)
  q.box(0,1.233,.053,6.478,2.112,.187,warm,M.PLANK)
  q.box(0,1.658,.177,4.597,1.241,.146,paper,M.METAL)
 }
}
function communityFace(q,l,w,n,front){
 let span=w/n,vWidth=span-1.176
 for(let k=0;k<n;k++){
  let v=q.sub(span*(k+.5),0),main=front&&k===n-1
  walls(v,-span*.5,span*.5,.071,3.997,[[0,vWidth,main?.166:.54,3.359]],plaster)
  windows(v,l,vWidth,false,main)
  let p=v.sub(0,.197,0,3.748)
  windows(p,l,vWidth,true)
  if(l){
   v.box(-span/2+.587,2.381,.12,.193,1.696,.196,nickel,M.METAL)
   v.front(-span/2+.587,2.384,.223,.131,1.622,0xeadfc7,M.GLOW)
  }
  p.box(0,.281,-.116,span,.523,.354,plaster,M.STUCCO)
  p.box(0,3.568,-.141,span,.783,.369,plaster,M.STUCCO)
  for(let s of [-1,1])p.box(s*(vWidth/2+.293),1.864,-.132,.589,2.688,.354,plaster,M.STUCCO)
  if(l)for(let j=0;j<17;j++)v.box(-span/2+span*j/17,3.398,.708,.049,.102,1.473,blue,M.METAL)
 }
 q.box(w/2,3.479,.728,w+.087,.151,1.569,blue,M.METAL)
 q.box(w/2,3.486,1.519,w+.083,.216,.097,tint(blue,1.187),M.METAL)
 q.box(w/2,7.746,.366,w+1.303,.138,.964,plaster,M.STUCCO)
 q.box(w/2,7.854,.379,w+1.356,.105,1.013,roof,M.METAL)
 if(l){
  q.box(w/2,7.956,.823,w+1.351,.098,.064,0xb47355,M.METAL)
  q.box(w/2,7.761,.869,w+1.321,.023,.053,0x703628,M.METAL)
 }
}
export function rise(b,r,l){
 const Q=new Frame(b)
 Q.b.poly([outline],7.733,0xcfc4b2,M.GRAVEL)
 for(let [q,w] of [[Q.sub(U,Z,-pi/2),Z-V],[Q.sub(X,V,-pi/2),V-z],[Q.sub(U,V),X-U]])q.box(w/2,3.9,-.093,w,7.803,.194,plaster,M.STUCCO)
 activities(Q,l)
 communityFace(Q.sub(x,z,pi/2),l,Z-z,6,false)
 communityFace(Q.sub(X,z,pi),l,X-x,5,true)
 let f=Q.sub(x,Z,0)
 for(let i=0;i<2;i++){
  let a=f.sub((U-x)*.5,0,0,3.886*i)
  a.box(0,1.97,-.102,U-x,3.972,.214,plaster,M.STUCCO)
  for(let s of [-1,1])pane(a,s*2.136,3.051,.772,3.373,2,nickel,23,l,.052,1.904)
 }
 f.box((U-x)*.5,7.811,.226,U-x+1.013,.158,.666,roof,M.METAL)
 for(let x of racks)hoop(Q.sub(x,-134.721,pi/2,.141),l)
 if(l){
  for(let x of [189.68,193.931,198.173])Q.box(x,8.338,-125.17,2.053,1.174,1.871,0xaaa599,M.METAL)
  for(let x of [184.293,206.647])for(let z of [-129,-125])Q.box(x,7.988,z,.341,.54,.426,0x777779,M.METAL)
 }
}
export function riseWalls(g){
 g.poly(outline,.08)
 for(let x of racks)g.rect(new Frame(null,x,-134.721),0,0,.137,.741)
 return true
}

