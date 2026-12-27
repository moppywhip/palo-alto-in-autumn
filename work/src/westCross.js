import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

// Forest Avenue looking toward the tracks from High. The former garages on
// the south side share a lot pattern but have different windows and roofs.
const slate=0x444750,black=0x252a2c,pale=0xe7e8df,brick=0x9f573d
function forest150(b,r,l){
 const h=5.434,R=rng(150)
 new Frame(b,-108.983,293.68).flat(0,.115,0,31.753,2.83,0xb9b5a8,M.CONCRETE)
 b.poly([r[4]],h,0x706e67,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  q.front(0,h/2,-.029,w+.013,h,slate,M.STUCCO)
  cap(q,w,h,0x44464c,M.METAL,.172)
  if(i===2){
   // The long sheet-metal hood sits asymmetrically over the old
   // garage entrance. The green tenant mark left with the lease.
   pane(q,-10.627,6.197,.148,3.458,5,black,23,l,.056,2.832)
   door(q,-10.627,.136,2.163,2.786,black,l,'',true,23,false,.124)
   q.box(-11.034,3.494,.784,10.236,.111,1.617,0xa4a5a6,M.METAL)
   if(l){
    for(let k=0;k<5;k++){
     const x=-15.089+k*2.151
     q.pipe([x,3.514,1.468],[x,4.389,.027],.017,iron,M.METAL)
     q.box(x,3.432,.715,.095,.024,.403,0xffedc9,M.GLOW)
    }
    sign(q,-10.611,3.086,.154,.713,.228,'150',pale,'Sans',530,4)
   }
   for(let k=0;k<4;k++){
    const x=-2.954+5.21*k
    strip(q,x,.729,3.422,2.302,black,l,1.038,.019,0xbec3bd)
    if(l)for(let d of [-1,1])q.front(x+d*1.839,1.847,.139,.116,2.546,0x353737,M.METAL)
   }
   if(l)for(let d of [-1,1]){
    const x=-10.68+4.252*d
    q.box(x,.316,.398,.881,.413,.744,0x3e4446,M.METAL)
    bush(q,x,.459,.398,.448,.613,0x4a693c,R,l)
   }
  }else if(i===1){
   for(let k=0;k<6;k++){
    let x=-14.231+k*5.729
    q.box(x,1.918,-.078,3.405,2.592,.227,black,M.METAL)
    grating(q,x,3.074,.739,3.147,3,black,23,l,.068,2,.078,k%2?0xc5c7c1:0xacb1b4)
    if(l){
     q.front(x,1.921,.169,3.03,.861,0xbac5bf,M.GLASS)
     if(k%2)q.box(x-2.597,3.572,.08,.171,.194,.192,black,M.METAL)
    }
   }
  }else if(i===3){
   for(let j=1;j<6;j++)grating(q,-17.519+j*5.498,2.651,1.32,3.079,5,black,23,l,.056,3)
   door(q,-15.661,.027,1.142,2.458,black,l)
   if(l)for(let j=-1;j<=1;j++)q.pole(-13.489+j*.268,.092,.123,h-.172,.061,0x616366,M.METAL)
  }else{
   for(let j=0;j<3;j++)q.pole(w/2-.38-j*.216,.081,.096,h-.173,.062,0x54555a,M.METAL)
   q.box(11.563,1.206,.061,2.33,2.423,.132,0x27282a,M.METAL)
  }
 })
}
function ladderBadge(v,l){
 if(!l)return
 v.disk(-1.476,.011,.027,.348,.348,pale,M.METAL,22)
 for(let d of [-1,1]){
  v.pipe([-1.479+d*.187,-.156,.043],[-1.478-d*.188,.149,.043],.026,black,M.METAL,.026,6)
  v.disk(-1.479+d*.144,-.134,.051,.061,.061,black,M.METAL,9)
  v.disk(-1.479+d*.144,.134,.051,.061,.061,black,M.METAL,9)
 }
 sign(v,.291,.016,.041,2.394,.587,'Ladder',pale,'Sans',635,0)
}
function dividedOffice(q,w,l){
 grating(q,0,w,.478,4.104,7,black,23,l,-.045,6,.041)
 for(let d of [-1,1])q.box(d*w*.169,2.315,.043,.061,3.696,.162,black,M.METAL)
 q.box(0,.389,.028,w+.103,.178,.361,0x6e4440,M.BRICK)
 if(l)q.front(0,1.378,.141,w-.081,.682,0x899497,M.GLASS)
}
function forest100(b,r,l){
 let h=6.335
 const lane=new Frame(b,-157.224,295.113)
 lane.flat(12.429,.114,-.714,28.438,3.481,0xb1ad9e,M.CONCRETE)
 lane.flat(-4.437,.113,9.718,5.074,23.036,0xb4aea4,M.CONCRETE)
 // The glass wing on the service lane continues over the retained
 // red brick facade. The taller storey sits several metres behind it.
 b.poly([r[4]],h-.088,0x726c62,M.GRAVEL)
 const up=new Frame(b,-143.886,306.572)
 up.box(0,8.096,0,20.782,4.481,15.711,0xada18f,M.STUCCO)
 up.box(0,10.247,0,21.079,.257,15.887,0xc9c3b6,M.STONE)
 for(let a of [0,pi/2,pi,-pi/2]){
  const axis=abs(sin(a))>.8
  let v=up.sub(0,0,a).sub(0,axis?10.391:7.859)
  grating(v,0,axis?14.227:18.794,6.419,9.611,axis?7:9,silver,23,l,.024,3,.053,0x94afb9)
 }
 perimeter(b,r,(q,w,i)=>{
  const main=i<2
  if(main){
   let W=i===0?22.476:w,n=i===0?4:3,u=W/n,cut=u-.875
   let t=q.sub(w/2-W/2,0)
   t.box(0,(h+4.121)*.5,-.164,W,h-4.08,.336,brick,M.BRICK)
   t.box(0,.225,-.123,W,.536,.241,brick,M.BRICK)
   cap(t,W,h,0x7b4a37,M.BRICK)
   if(l){
    for(let k=0;k<round(W/.202);k++){
     let x=.202*(k+.5-round(W/.202)/2)
     t.box(x,h-.351,.041,.094,.283,.081,k%4===0?0xae7359:0xb78169,M.BRICK)
    }
    t.box(0,h-.521,.02,W,.072,.168,0x713821,M.BRICK)
    t.box(0,h-.167,.026,W,.045,.158,0xb67453,M.BRICK)
   }
   for(let k=0;k<n;k++){
    let x=u*(k+.5-n/2),v=t.sub(x,0)
    v.box(-u*.5,2.186,-.172,u-cut,4.398,.38,brick,M.BRICK)
    if(i===0&&k===0){
     pane(v,0,cut,.145,4.133,4,black,23,l,-.048,3.036)
     door(v,0,.066,2.211,3.08,black,l,'',true,23,false,.15)
     canopy(v,0,3.192,4.672,.014,1.306,black,l,.09)
     if(l)sign(v,0,2.744,.231,.561,.213,'100',pale)
    }else{
     let j=reveal(v,0,cut,.478,4.152,.118,0x804632,M.BRICK)
     dividedOffice(j,cut,l)
    }
   }
   t.box(W/2,2.28,-.142,u-cut,4.671,.322,brick,M.BRICK)
   if(i===0){
    ladderBadge(t.sub(W*.5-u*.529,.067,0,5.192),l)
    let z=q.sub(-W/2,0)
    grating(z,0,w-W,.197,7.496,2,ice,23,l,.037,8,.066,0xbaccce)
    cap(z,w-W,7.578,silver,M.METAL)
   }
  }else if(i===7){
   grating(q,0,w,.212,7.456,7,ice,23,l,.042,8,.054,0xbacec8)
   cap(q,w,7.575,ice,M.METAL)
   door(q,-3.191,.151,2.523,3.41,silver,l,'',true)
  }else{
   q.front(0,h*.5,-.048,w+.136,h+.079,brick,M.BRICK)
   if(w>11)grating(q,0,w-.961,3.136,4.226,18,black,23,l,.013,2)
  }
 })
 const canopyFrame=new Frame(b,-143.244,303.674)
 canopyFrame.box(0,7.47,0,25.488,.124,17.532,0xa1a7a5,M.METAL)
}
const ice=0xd7dad2
function alma715(b,r,l){
 // Low interwar commercial building between the tall glass volume at
 // Forest and the street-facing apartments and steel shades at Alma Place.
 let h=6.946
 new Frame(b,-162.176,322.942).flat(0,.112,0,3.922,15.855,0xb3afa1,M.CONCRETE)
 b.poly([r[4]],h-.075,0x8e8478,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  q.box(0,h*.5,-.167,w+.034,h,.331,0xb4a996,M.STUCCO)
  cap(q,w,h,0xa89f93)
  if(i===0){
   let n=4,u=w/n
   q.box(0,4.212,.134,w,.091,.396,0xa6a096,M.STONE)
   for(let k=0;k<n;k++){
    let x=u*(k-1.5)
    grating(q,x,u-.368,.536,4.149,3,black,23,l,.044,3,.065)
    pane(q,x,u-.368,4.393,5.913,3,black,23,l,.044)
    if(l){
     q.box(x-u*.5,2.118,.091,.212,4.229,.247,0x968b80,M.STONE)
     if(k!==1)q.front(x,1.463,.116,u-.456,.671,0x96a39f,M.GLASS)
    }
   }
   let p=q.sub(-u/2,0)
   door(p,0,.168,1.498,2.978,black,l)
   canopy(p,0,3.136,3.453,.047,.986,0x60594d,l)
   if(l)sign(p,0,3.678,.171,.912,.292,'715',white)
  }else if(i===10){
   for(let k=-1;k<2;k++)grating(q,k*4.976,4.062,1.048,3.674,5,iron,23,l,.021,4)
   door(q,0,.124,1.117,2.764,iron,l)
   if(l)for(let j=-5;j<=5;j++)q.box(4.56,2.123+j*.245,.177,3.788,.087,.284,0x5e5b56,M.METAL)
  }
 })
}
const white=0xefede4
export const forestShops={51681:forest150,66089:forest100,66090:alma715}

