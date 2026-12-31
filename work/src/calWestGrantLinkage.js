// At 2515 the two upper office volumes sit forward of the shop line.
// Ten fins along the return, a glazed terrace above the passage, and
// pilotis keep the north and west walks open below the white soffits.
import {M,pi,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {glass} from './display.js'
import {guard,sash} from './calBirchJoinery.js'
import {starShop} from './calWestGrantStar.js'

const white=0xeae9e3,alum=0xc6c7c0,mull=0x5c615f,dark=0x343d3a,stone=0x9d988b
const sea=0x9db0ae,honey=0xc48f5a,cream=0xe0d9cb,body=0xa5a69f
const word=0xffbb0e,shadow=0x332923,glassEdge=0xacccca,officeBlue=0x395658
const h=4.01,sill=5.154,head=8.691
function letters(f,l){
 // A boxed shadow and reveals stand the gold lettering off the cladding.
 sign(f,0,4.613,.077,4.636,.703,'Starbird',shadow,'Sans',750,1)
 sign(f,0,4.648,.142,4.636,.703,'Starbird',word,'Sans',750,1)
 if(l===2)for(let x of [-1.621,-.334,.388,1.472])f.box(x,4.677,.052,.043,.167,.093,shadow,M.METAL)
}
function front(f,l,w,n,brand=false,side=false){
 const edge=w*.5-.482,r=edge-.188,W=2*r/n
 // A continuous shadow gap separates the projecting perimeter from
 // the narrower inset curtain wall behind the sunshades.
 f.box(0,side?9.679:9.671,-.147,w,.479,.373,white,M.METAL,51)
 f.box(0,side?4.232:4.22,-.157,w,.504,.381,white,M.METAL,51)
 f.box(0,4.812,-.169,2*edge,.718,.227,brand?white:body,M.METAL,51)
 f.box(0,9.089,-.169,2*edge,.881,.247,body,M.METAL,51)
 for(let side of [-1,1]){
  f.box((edge+.25)*side,6.937,-.137,.508,5.006,.363,white,M.METAL,13)
  f.box((r+.095)*side,6.911,-.235,.192,5.081,.154,mull,M.METAL,13)
 }
 // Office glass with three horizontal lights. A few open blinds
 // stand back from the outer plane at the bays over Sherman.
 f.front(0,6.917,-.412,2*r+.087,3.872,officeBlue,M.WINDOW)
 glass(f,0,2*r,sill,head,-.112,.373)
 if(brand)letters(f,l)
 const j=t=>t*W-r
 for(let y of [sill,5.944,6.981,head])f.box(0,y,-.096,2*r,.059,.107,alum,M.METAL,51)
 for(let i=0;i<=n;i++){
  const x=j(i)
  f.box(x,6.918,-.077,.059,3.661,.109,alum,M.METAL,15)
  if(i===0||i===n)continue
  if(l===2&&i%5===0)for(let k=0;k<7;k++)f.front(x+.488*W,8.561-.092*k,-.25,W-.071,.073,0xa3ada2,M.MATTE)
  if(l){
   for(let y of [5.195,8.656])f.box(x,y,.113,.068,.051,.349,mull,M.METAL)
   for(let y of [5.236,8.588,9.1,4.765]){
    const t=y<5||y>9
    if(!t)f.box(x,y,.062,.035,.053,.167,steel,M.CHROME)
    else f.front(x,y,t?-.033:.031,.017,y>9?.712:.537,0x858882,M.MATTE)
   }
   const p=f.sub(x,.163,-pi/2)
   glass(p,0,.373,5.168,8.658,0,.461)
   p.front(0,6.913,.01,.349,3.446,glassEdge,M.GLASS)
  }
  f.box(x,6.915,.332,.036,3.482,.042,glassEdge,M.METAL,15)
 }
}
const steel=0xb5b9b0
function soffit(f,l,x,z,X,Z,y){
 const a=(x+X)*.5,b=(z+Z)*.5
 f.box(a,y+.071,b,X-x,.142,Z-z,0xd0d2cd,M.METAL,32)
 if(!l)return
 const m=Math.round((X-x)/1.667),n=Math.round((Z-z)/1.652)
 for(let i=1;i<m;i++){
  const u=x+(X-x)*i/m
  f.box(u,y-.0023,b,.012,.004,Z-z,0x909590,M.METAL,32)
  if(i%2)continue
  for(let j=1;j<n;j+=2){
   const v=z+(Z-z)*j/n
   if(v>119.67&&u< -159.98&&u> -173.49||v>124.9&&u< -144.11&&u> -153.4)continue
   f.box(u-.264,y-.013,v,.297,.014,.203,dark,M.METAL,47)
   f.box(u-.264,y-.024,v,.154,.014,.077,0xffedc5,M.GLOW,47)
  }
 }
 for(let j=1;j<n;j++)f.box(a,y-.0027,z+(Z-z)*j/n,X-x,.011,.012,0x90908a,M.METAL,32)
}
function top(f,l){
 // Office bridge. The opaque core behind the balcony returns into
 // the residential roof. The passage runs below, uninterrupted.
 f.box(-156.732,7.079,130.719,6.623,5.902,10.531,white,M.STUCCO)
 f.box(-156.804,4.591,124.724,6.812,.62,1.947,white,M.METAL)
 f.box(-156.813,7.471,125.486,5.955,5.008,.333,cream,M.STUCCO)
 const b=f.sub(-156.788,125.247,pi)
 b.front(0,6.139,.021,4.543,2.543,officeBlue,M.WINDOW)
 glass(b,0,4.393,4.952,7.364,.052,.286)
 for(let x of [-2.192,-1.109,0,1.113,2.19])b.box(x,6.152,.073,.043,2.427,.079,mull,M.METAL)
 const a=b.sub(0,1.388)
 a.box(0,5.461,0,6.68,1.158,.036,0xb7cac8,M.GLASS)
 glass(a,0,6.691,4.88,6.051,.023,.294)
 for(let i=-2;i<=2;i++)a.box(i*1.248,5.459,.008,.033,1.161,.043,steel,M.CHROME,15)
 a.box(0,6.049,.012,6.722,.027,.059,steel,M.METAL,51)
 if(l){
  b.box(0,7.42,.56,4.663,.058,1.026,0xacc3bf,M.GLASS)
  for(let x of [-2.119,0,2.119])b.box(x,7.385,.583,.052,.049,1.08,mull,M.METAL,15)
 }
 for(let [x,z,X,Z,brand]of [[-177.421,116.294,-159.734,134.766,true],[-153.641,121.169,-138.541,136.355,false]]){
  const u=(X+x)/2,v=(z+Z)/2,w=X-x,d=Z-z
  f.box(u,6.965,v,w-.754,5.883,d-.75,brand?0xa9aaa2:0x999d97,M.STUCCO,15)
  f.box(u,9.854,v,w-.054,.191,d-.052,0xdadbd4,M.ROOF,31)
  front(f.sub(u,z,pi),l,w,brand?11:10,brand)
  if(brand)front(f.sub(x,v,pi/2),l,d-.093,11,true,true)
  // Solid board joints on the inner reveals of both pavilions.
  const inner=f.sub(brand?X:x,v,brand?-pi/2:pi/2)
  inner.box(0,6.918,-.203,d-.063,5.934,.432,white,M.METAL,15)
  if(l)for(let j=1;j<=10;j++)inner.front(j*(d-.114)/11-d*.5,6.861,.017,.014,5.647,0xa8a9a2,M.MATTE)
  if(!brand){
   const end=f.sub(X,v,-pi/2)
   end.box(0,6.981,-.203,d-.085,5.952,.446,white,M.METAL,15)
   end.front(-1.134,6.345,.034,9.017,2.907,dark,M.WINDOW)
   for(let j=-3;j<=3;j++)end.box(-1.134+j*1.47,6.326,.061,.063,3.011,.107,mull,M.METAL)
   const rear=f.sub(u,Z)
   rear.box(0,7.015,-.177,w-.074,5.874,.408,white,M.METAL,15)
   for(let j=0;j<6;j++){
    const a=(j-2.5)*2.194
    rear.front(a,6.938,.036,2.017,2.496,mull,M.WINDOW)
    rear.box(a,6.953,.073,.073,2.536,.096,steel,M.METAL)
   }
  }else f.box(u,6.954,Z-.238,w-.367,5.861,.479,body,M.METAL,15)
  soffit(f,l,x,z,X,Z,h-.083)
 }
 f.box(-166.568,10.326,129.142,16.533,.849,8.245,0xc6c5bb,M.STUCCO,31)
 if(l)for(let j=0;j<3;j++){
  const q=f.sub(-170.888+4.134*j,128.374)
  q.box(0,11.13,0,2.991,.84,3.809,0xfbfbf3,M.METAL,31)
  q.pole(0,0,11.419,.198,.917,0xb7b7af,M.METAL,.92,10)
  q.pole(0,0,11.598,.034,.683,mull,M.METAL,.684,10)
 }
}


function boulevard(f,l){
 // Secondary door to the lobby at the covered walk. Looking out
 // through the Sherman glass, the courtyard is visible beyond it.
 const q=f.sub(-148.792,124.942,pi)
 const joints=[-4.621,-3.522,-2.401,-1.187,.018,1.218,2.38,3.489,4.616]
 sash(q,l,joints,{base:.158,sill:.219,head:3.876,doors:[2,3],transom:2.519,clear:true,coating:.371,frame:mull,width:.057})
 const east=f.sub(-153.431,130.389,pi/2)
 sash(east,l,[-5.393,-4.047,-2.698,-1.352,0,1.375,2.673,4.068,5.429],{
  base:.159,sill:.203,head:3.823,transom:2.519,clear:true,coating:.295,frame:mull
 })
 f.flat(-148.8,.17,130.374,9.357,10.918,0xaeaca0,M.STONE)
 f.box(-148.73,2.061,135.787,9.219,3.941,.24,body,M.CONCRETE,3)
 f.box(-144.098,2.073,130.453,.227,3.947,10.942,honey,M.PLANK,13)
 f.box(-149.884,2.053,132.926,4.298,3.919,1.345,cream,M.STUCCO)
 f.box(-147.346,.676,129.776,4.858,1.034,.767,0xb89c77,M.PLANK)
 f.box(-147.329,1.211,129.77,4.967,.069,.916,white,M.STONE)
 if(l){
  for(let x of [-3.896,-1.388,1.559,3.747]){
   q.box(x,3.611,-3.763,.047,.658,.048,alum,M.METAL,15)
   q.pole(x,-3.763,3.486,.115,.264,white,M.METAL,.169,9)
   q.pole(x,-3.763,3.479,.011,.239,0xffe5b7,M.GLOW,.239,9)
   q.box(x*.717,2.259,-7.16,1.01,1.465,.046,tint(honey,1+.052*x),M.MATTE)
  }
  for(let x of [-146.378,-147.932])f.box(x,1.425,129.81,.412,.349,.067,shadow,M.METAL)
 }
 const door=f.sub(-159.386,128.324,-pi/2)
 door.box(0,2.176,-.329,7.272,4.163,.603,honey,M.PLANK,15)
 sash(door.sub(0,.141),l,[-1.03,0,1.03],{base:.161,sill:.162,head:3.476,doors:[0,1],frame:mull,transom:2.459,clear:true})
 door.front(0,1.777,.033,1.977,3.342,dark,M.WINDOW)
 sign(door,0,2.94,.216,1.383,.159,'2515',white,'Sans',616,4)
 // The address directory is deliberately at eye height, readable up close.
 if(l){
  door.box(-1.68,1.658,.071,.816,.721,.087,0x234b45,M.METAL)
  sign(door,-1.68,1.822,.122,.691,.084,'ONE MEDICAL',white,'Sans',670,3)
  sign(door,-1.68,1.56,.122,.551,.054,'SUITE 201',white,'Sans',565,6)
 }
 f.box(-157.09,4.419,130.48,6.164,.591,10.741,stone,M.CONCRETE)
 for(let [i,x]of [-159.84,-154.014].entries()){
  f.box(x,2.046,133.534,.467,4.241,4.794,stone,M.CONCRETE,15)
  if(l)for(let j=0;j<4;j++)f.box(x+(i?-.267:.267),2.364,131.713+1.11*j,.069,.165,.117,0xffddb2,M.GLOW)
 }
}
export function linkage(f,l,g){
 starShop(f.b,l,g)
 for(let [x,z,r]of [[-176.48,120.086,.394],[-165.377,119.073,.312],[-160.103,119.121,.351],[-148.325,123.313,.304],[-143.342,122.039,.305]]){
  if(g){g.post(f,x,z,r);continue}
  f.pole(x,z,.104,3.845,r,0xbcb5ab,M.CONCRETE,r,l?16:9,false)
  f.pole(x,z,3.864,.072,r+.011,0x979791,M.METAL,r+.013,12,false)
 }
 if(g){
  g.rect(f,-148.782,130.364,9.32,10.856,.057)
  g.rect(f,-159.711,128.324,.594,7.272,.069)
  g.rect(f,-159.839,133.613,.472,4.794,.053)
  g.rect(f,-154.014,133.534,.476,4.794,.053)
  guard(g,f,-159.79,131.973,-159.79,135.514,.151)
  return
 }
 top(f,l)
 boulevard(f,l)
}
