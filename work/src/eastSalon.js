// South of the Tasso intersection before the proposed replacement of
// 530 and 540. The city property lines and the 3DEP step in the roof
// establish the tenancies here more closely than the massing polygons.
import {M,pi,TAU,sin,cos,tint,rng,round} from './palette.js'
import {Frame} from './mesh.js'
import {paper,iron,pane,door} from './millwork.js'
import {sign} from './atlas.js'
import {glass,glazing,entry,room,counter,tracklights,tablet} from './display.js'
import {openings,sides,letters,crown} from './eastMasonry.js'
import {pots} from './garden.js'
import {chair} from './props.js'

const x530=567.084,x540=582.279,x546=597.491
const width=x540-x530,z=11.519
const honey=0xc8a574,stucco=0xd0ad7f,ivory=0xf0dbc1,gold=0xb88b4f,hardwood=0x85533b
const espresso=0x422e25,sash=0xcfc9bb,nickel=0x9c9990,cream=0xefe4d3,fawn=0xceae91
const polished=0xebd5b6,poppy=0x993e35

function stylingChair(f,l){
 // Continuous wrap-around back and two upholstered arms mounted on a
 // single hydraulic cylinder above the footrest.
 f.pole(0,0,.158,.048,.326,0x958776,M.CHROME,.281,10)
 f.pole(0,0,.181,.332,.062,nickel,M.CHROME,.061,8)
 f.box(0,.617,0,.617,.189,.609,0xe2ccaf,M.FABRIC)
 f.box(0,.971,-.255,.646,.704,.143,0xc5ad92,M.FABRIC)
 f.box(0,1.304,-.231,.584,.081,.198,polished,M.FABRIC)
 for(let s of sides){
  f.box(.329*s,.766,0,.089,.326,.653,fawn,M.FABRIC)
  f.box(.329*s,.961,.012,.094,.073,.624,0xe2ccae,M.FABRIC)
  if(l===2){
   f.beam([s*.193,.524,.184],[s*.193,.263,.449],.027,.032,gold,M.CHROME)
   f.front(s*.281,.98,-.177,.012,.554,ivory,M.FABRIC)
  }
 }
 if(l===2)f.box(0,.253,.493,.516,.053,.159,nickel,M.CHROME)
}
function polishBar(q,l){
 const R=rng(530)
 q.box(0,1.644,-.143,4.391,2.332,.274,0xdbb894,M.MAPLE)
 q.front(0,1.644,.016,4.209,2.152,paper,M.STUCCO)
 for(let i=0;i<5;i++){
  let y=.677+i*.392
  q.box(0,y,.127,4.177,.041,.194,gold,M.CHROME)
  q.front(0,y-.029,.142,4.023,.022,0xffe8b2,M.GLOW)
  if(!l)continue
  for(let j=0;j<19;j++){
   let x=(j-9)*.208
   const c=R.pick([0xf0baaa,0x944338,0xaa2c42,0xcc4151,0xf0ab94,0x7a3455,0xb16c72,0xac808b])
   q.box(x,y+.081,.139,.102,.143,.094,c,M.GLASS)
   if(l===2)q.box(x,y+.176,.139,.058,.087,.065,espresso,M.METAL)
  }
 }
 letters(q,0,2.588,.116,1.961,.176,'LE SALON DORÉ',espresso,'Sans',477,6)
 q.box(0,.714,1.953,3.883,.144,.669,polished,M.TRAVERTINE)
 for(let s of sides){
  q.box(s*1.722,.489,1.953,.081,.721,.577,gold,M.CHROME)
  if(l)for(let j=0;j<2;j++){
   chair(q.sub(s*(1.397-.973*j),2.558,pi,.148),l,ivory,gold)
   q.pole(s*(1.397-.973*j),1.979,.771,.192,.043,poppy,M.GLASS,.036,8)
  }
 }
}
function interior530(f,l){
 const q=f.sub(width/2,-.187)
 room(q,width-.629,3.213,6.939,0xe5d5bf,0xdad0bd,cream)
 const R=rng(53.1)
 counter(q.sub(.221,-3.582),3.118,1.149,.829,0xd6c7af,0xf3e1c9,M.TRAVERTINE)
 q.box(.221,.967,-3.155,3.108,.028,.018,gold,M.CHROME)
 q.box(.22,1.933,-6.812,3.361,2.96,.167,0xd4aa7e,M.MAPLE)
 letters(q,.22,2.266,-6.699,2.685,.304,'Le Salon Doré',paper,'Fraunces',528,2,true)
 polishBar(q.sub(-4.309,-5.273),l)
 if(!l)return
 for(let x of [2.427,4.397,6.227]){
  let v=q.sub(x,-4.017)
  v.box(0,1.426,-1.804,1.747,2.372,.131,ivory,M.LIMESTONE)
  v.box(0,1.716,-1.665,1.212,1.598,.049,0x94887a,M.CHROME)
  v.disk(0,2.485,-1.645,.601,.5,0x908478,M.CHROME,19)
  v.ring(0,2.477,-1.611,.603,.489,.057,gold,M.CHROME,l===2?22:11)
  for(let s of sides)v.box(s*.638,1.656,-1.592,.036,1.641,.037,0xffdbb1,M.GLOW)
  v.box(0,.904,-1.438,1.632,.132,.445,hardwood,M.PLANK)
  stylingChair(v.sub(0,-.124,pi),l)
 }
 for(let x of [-5.717,-3.591,-1.468,1.355,3.383,5.416]){
  q.pole(x,-2.286,2.387,.906,.021,gold,M.CHROME,.021,6)
  q.ball(x,2.272,-2.286,.155,0xffdda8,M.GLOW,.165,.155,9)
 }
 tracklights(q,0,-.977,3.098,width-1.083,12,l,gold)
 for(let s of sides){
  pots(q,s*6.557,-1.179,R,l,.962)
  q.box(s*4.548,.417,-1.074,2.482,.476,.665,0xc2a28e,M.FABRIC)
  q.box(s*4.548,.728,-.831,2.493,.583,.146,0xe8c8b6,M.FABRIC)
 }
 tablet(q,-.477,-3.601,1.158,l)
}
function salonEnvelope(f,l){
 const depth=30.774,h=5.72
 f.box(width*.5,5.609,-depth/2,width,.174,depth,0xa29886,M.GRAVEL)
 f.box(width*.5,6.054,-15.477,4.761,.857,19.146,0x939797,M.METAL)
 for(let i=0;i<=9;i++)f.box(width/2+(i-4.5)*.601,6.553,-12.273,.291,.128,18.572,0x767a77,M.METAL)
 for(let s of sides){
  let v=f.sub((s+1)*width/2,0,-s*pi/2)
  v.front(s*depth/2,h/2,-.012,depth,h,0xc0a37d,M.STUCCO)
  if(s>0){
   v.box(depth/2,5.748,0,depth,.181,.221,0xbaa080,M.METAL)
   if(l){
    v.pole(7.374,.098,.158,5.686,.064,0x8b7864,M.METAL,.06,7)
    v.pole(12.771,.084,.158,5.682,.065,0x8b7864,M.METAL,.061,7)
    door(v,16.28,.024,1.161,2.412,0x574b3e,l,'',false,23,false,1.78)
    v.front(11.052,2.864,.021,6.662,.492,0x887e6f,M.AGGREGATE)
   }
  }
 }
 f.sub(width/2,-depth,pi).front(0,h/2,0,width,h,0xb49c79,M.STUCCO)
}
export function salon530(b,r,l){
 const f=new Frame(b,x540,z,pi)
 salonEnvelope(f,l)
 interior530(f,l)
 let d=width/5
 const topCuts=[]
 for(let j=0;j<5;j++){
  let x=(.5+j)*d
  topCuts.push([x-.991,x+.991,4.142,5.159,.132])
 }
 const below=openings(f,width,0,3.856,stucco,M.STUCCO,[
  [.237,3.131,.169,3.272],[3.389,6.212,.169,3.272],
  [6.49,8.723,.172,3.272,.581],
  [9.031,11.829,.169,3.272],[12.067,width-.224,.169,3.272]
 ],.191)
 below.forEach((q,i)=>{
  if(i===2)entry(q,0,0,q.w,q.h,nickel,l,'530',true,2.461,.159,true)
  else{
   glazing(q,0,q.w,q.s,q.h,2,nickel,l,0,2.692,.055,.395)
   if(l===2){
    glass(q,0,q.w,.407,1.153,-.041,.172)
    q.front(0,.777,-.057,q.w-.041,.721,0xaa9386,M.FABRIC)
   }
  }
  for(let s of sides){
   q.box(s*q.w*.5,1.723,.109,.063,3.167,.179,ivory,M.STUCCO)
   if(l===2)q.front(s*q.w*.5,1.733,.204,.018,3.15,gold,M.CHROME)
  }
 })
 const top=openings(f,width,3.856,5.979,0xd2b489,M.STUCCO,topCuts)
 for(let q of top){
  pane(q,0,q.w,q.s,q.h,2,sash,23,l,0,4.883,.067,0xb2b3a8)
  q.box(0,4.084,.132,q.w+.234,.126,.271,0xddc9a6,M.LIMESTONE)
  for(let s of sides)q.front(s*(q.w/2+.041),4.641,.151,.082,1.159,ivory,M.STUCCO)
 }
 f.box(width/2,3.543,.072,width+.038,.548,.204,0xf1d7ae,M.LIMESTONE)
 f.box(width/2,3.295,.172,width+.027,.083,.093,ivory,M.LIMESTONE)
 f.box(width/2,3.818,.099,width+.027,.052,.121,0xb99b78,M.METAL)
 f.box(width/2,3.56,.253,2.312,.517,.128,0x4a3325,M.METAL)
 sign(f,width/2,3.577,.322,2.023,.283,'Le Salon Doré',0xffe8bb,'Fraunces',573,2,true)
 crown(f,width,5.994,0xead5b2,.189)
 if(l===2){
  sign(f,width/2-.67,1.581,-.427,.349,.09,'WELCOME',paper,'Sans',551,3)
  for(let x of [6.033,9.197])f.disk(x,3.487,.236,.057,.055,0xffe8bc,M.GLOW)
 }
}
export function salonWall(g){
 // The city parcel begins west of the older footprint. Retain the
 // breezeway to 500, and close the exposed sliver at the side wall.
 g.rect(new Frame(null,x530,z),.921,15.078,1.84,30.148,.105)
}


const redBrick=0x924637,charcoal=0x3c3334,screen=0x585049
const redWidth=x546-x540,bronzePane=0x312e30
function roundBrick(f,u,s,r,l){
 // A quarter cylinder in plan, the visible stretcher bond carrying round
 // the corner instead of starting a new texture every few degrees.
 let n=l===2?18:l?11:7,h=12.175
 const p=(a,y,extra=0)=>f.p(u+s*(r+extra)*sin(a),y,(r+extra)*cos(a)-r)
 for(let i=0;i<n;i++){
  let a=i*pi/2/n,b=(i+1)*pi/2/n
  const A=s>0?a:b,B=s>0?b:a
  const normal=[f.u*s*sin((a+b)/2)-f.v*cos((a+b)/2),0,f.v*s*sin((a+b)/2)+f.u*cos((a+b)/2)]
  f.b.quad(p(A,.011),p(B,.011),p(B,h),p(A,h),redBrick,M.BRICK,normal,[u+s*r*A/2.1,0,u+s*r*B/2.1,h/2.1])
  f.b.quad(p(A,h-.011,.026),p(B,h-.011,.026),p(B,h+.093,.026),p(A,h+.093,.026),0x552b26,M.METAL,normal)
  f.b.tri(p(A,h),p(B,h),f.p(u,h,-r),redBrick,M.BRICK,[0,1,0])
 }
 f.sub(u,-r/2,s*pi/2).front(0,h/2,0,r+.013,h,tint(redBrick,.874),M.BRICK)
 f.sub(u+s*r,-(2.206+r)/2,-s*pi/2).front(0,h/2,0,2.21-r,h,tint(redBrick,.913),M.BRICK)
 f.box(u+s*r/2,11.609,-1.848,r,.34,1.059,redBrick,M.BRICK)
}

function spectacles(f,x,y,z,k,c){
 let v=f.sub(x,z)
 for(let s of sides){
  const p=s*.041*k
  v.ring(p,y,0,.034*k,.023*k,.0051*k,c,M.METAL,10,0,TAU)
  v.beam([s*.075*k,y+.009,0],[s*.069*k,y+.005,-.086*k],.006*k,.006*k,c,M.METAL)
 }
 v.front(0,y+.006,.005,.017*k,.005*k,c,M.METAL)
}
function opticians(f,l,w){
 room(f,w-.031,3.038,5.049,0xddd9cc,0xaca195,paper)
 f.box(0,1.574,-4.893,w-.437,2.121,.191,0x886449,M.PLANK)
 f.front(0,1.491,-4.776,w-.682,1.726,0xcecbba,M.FABRIC)
 sign(f,0,2.437,-4.739,w*.661,.187,'PALO ALTO EYES',iron,'Sans',621,4)
 if(!l)return
 let R=rng(540),v=f.sub(.622,-1.044)
 v.box(0,1.176,0,1.794,.319,.469,0xbaa986,M.MAPLE)
 for(let s of sides){
  v.box(s*.822,.695,0,.073,.944,.47,0x876b51,M.PLANK)
  v.box(s*.818,1.761,0,.055,1.224,.183,nickel,M.CHROME)
 }
 v.box(0,2.428,0,1.937,.134,.381,0x9f794c,M.PLANK)
 v.box(0,2.359,.16,1.801,.018,.028,0xffefc8,M.GLOW)
 for(let j=0;j<4;j++){
  let y=1.39+j*.229
  v.box(0,y,0,1.717,.024,.273,0x98a6a2,M.GLASS)
  for(let i=0;i<5;i++)spectacles(v,(i-2)*.321,y+.046,.116,1.13,R.pick([0x302524,0x2e4c57,0x7b4124,0x233337]))
 }
 for(let j=0;j<6;j++){
  let y=.789+j*.228
  f.box(0,y,-4.666,w-.681,.031,.159,0x9b8e7a,M.METAL)
  if(l===2)for(let i=0;i<11;i++)spectacles(f,(i-5)*.269,y+.041,-4.541,1.07,R.pick([0x433335,0x282c34,0x794122]))
 }
 counter(f.sub(-.635,-2.995),1.771,1.053,.698,0x83674b,paper,M.PLANK)
 tablet(f,-.671,-2.982,1.063,l)
 tracklights(f,0,-1.331,2.971,w-.462,5,l,nickel)
}

function tintedBay(q,l,w,optical){
 let lo=.537
 q.box(0,.311,-.363,w,.622,.378,redBrick,M.BRICK)
 if(optical){
  opticians(q.sub(0,-.691),l,w)
  glazing(q,0,w,lo,3.13,2,bronzePane,l,-.611,2.449,.073,.424)
  q.box(-.742,2.791,-.357,2.935,.681,.408,0xe5e2d9,M.METAL)
  sign(q,-.414,2.883,-.141,1.919,.218,'Palo Alto Eyes',0x375477,'Fraunces',549,2)
  sign(q,-.392,2.643,-.141,1.641,.12,'OPTOMETRY',0x325981,'Sans',565,4)
  spectacles(q,-1.695,2.776,-.13,3.14,0x5b7487)
  if(l)sign(q,1.484,1.881,-.501,.571,.134,'540',paper,'Fraunces',523,3)
 }else{
  pane(q,0,w,lo,3.13,3,bronzePane,23,l,-.578,2.419,.07,0x838089)
  sign(q,0,2.787,-.468,1.022,.329,'540',0xf0d2a0,'Fraunces',481,6)
 }
 for(let j=0;j<3;j++){
  let y=3.584+j*3.794
  q.box(0,y,-.561,w,.928,.099,0x302d31,M.METAL)
  q.box(0,y-.408,-.493,w,.042,.149,0x594f45,M.METAL)
  if(l)q.box(0,y+.457,-.497,w,.028,.137,0x695f58,M.CHROME)
 }
 for(let j=0;j<2;j++){
  let b=4.036+j*3.787,t=b+2.889
  if(j===0&&!optical&&l){
   let v=q.sub(0,-.602)
   room(v,w,t,5.25,0xaca292,0x61574f,0xc4bfae,b)
   for(let x of [-1.073,1.073])for(let i=0;i<3;i++){
    v.box(x,t-.144,-.617-i*1.732,.091,.073,1.049,0xffe8c9,M.GLOW)
   }
   glazing(q,0,w,b,t,2,bronzePane,l,-.497,0,.057,.752)
  }else{
   pane(q,0,w,b,t,2,bronzePane,23,l,-.542,0,.072,0x695753)
   if(l){
    const d=optical?w*.419:w*.371
    let u=optical?w*.226:-w*.286
    for(let i=0;i<13;i++)q.box(u+(i-6)*d/13,(b+t)/2,-.506,.107,t-b-.118,.047,0x897b68,M.FABRIC,13)
   }
  }
 }
 q.box(0,11.697,-.367,w,.128,.516,bronzePane,M.METAL)
}

export function eyes540(b,r,l){
 const f=new Frame(b,x546,11.492,pi),w=redWidth
 const depth=30.43
 f.box(w/2,11.568,-depth/2-.663,w,.215,depth-1.337,0xa3917f,M.GRAVEL)
 f.box(w/2,.089,-depth/2,w,.14,depth,0x794438,M.BRICKWALK)
 // Straight party walls remain exposed above each lower neighbor.
 for(let s of sides){
  const q=f.sub(w*(s+1)/2,-depth/2-.526,-s*pi/2)
  q.front(0,5.824,0,depth-1.052,11.653,redBrick,M.BRICK)
  if(l)for(let j=0;j<3;j++)q.box((j-1)*8,8.669,.038,.286,5.92,.114,0x783627,M.BRICK)
 }
 f.sub(w/2,-depth,pi).front(0,5.817,0,w,11.629,redBrick,M.BRICK)
 f.box(6.941,11.877,-15.581,3.835,.581,5.184,0x897c6f,M.METAL)
 let a=.959,bay=4.274,turn=1.255
 for(let s of sides){
  const u=s<0?a:w-a
  roundBrick(f,u,s,a,l)
  roundBrick(f,u-s*bay,-s,turn,l)
  tintedBay(f.sub(u-s*bay/2,0),l,bay,s>0)
 }
 const q=f.sub(w/2,-turn)
 let center=w-2*(a+bay+turn)
 for(let s of sides)q.box(s*center/2,1.641,-.873,.101,3.282,1.744,tint(redBrick,.736),M.BRICK)
 q.box(0,3.247,-.886,center,.142,1.84,charcoal,M.METAL)
 door(q,0,-1.614,center-.092,3.157,bronzePane,l,'',true,23,false,.163)
 sign(q,0,2.597,-1.5,.608,.185,'540',paper,'Sans',540,13)
 pane(q,0,center,3.293,11.534,2,screen,23,l,-.498,7.262,.081,0x564f4a)
 q.box(0,7.368,-.401,center,1.045,.163,bronzePane,M.METAL)
 q.box(0,11.461,-.46,center,.37,.336,bronzePane,M.METAL)
 if(l){
  for(let j=0;j<4;j++)q.box(0,3.219+j*.084,-.354,center,.054,.578,nickel,M.METAL)
  q.pole(0,-.813,3.117,.041,.119,0xffd294,M.GLOW,.126,9)
  q.flat(0,.177,-.622,center-.231,1.361,0x443732,M.FABRIC)
 }
}
