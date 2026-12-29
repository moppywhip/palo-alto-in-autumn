// Tables, mirrors, freestanding rails, candles and hat boxes downstairs.
import {M,pi,TAU,sin,cos,tint,rng} from '../palette.js'
import {sign,pic} from '../atlas.js'
import {glass} from '../display.js'
import {black,brass,chrome,milk,glow,rail,span,boards} from './shopfront.js'
import {leafPot,ring} from './salon.js'
import {rack,display,rounded,casework,desk,runway} from './retail.js'
import {stack,handbag,form,shoe,bottle} from './merch.js'
import {crock,lantern,sofa,pendant} from './ddHome.js'

const iron=0x36332e,honey=0xbd865f,polish=0xc19c62,cream=0xf6ebda
const pale=[0xf6e3cd,0xceb598,0x8d715b,0x9c4939,0x997153,0x532d28,0x655140,0x2c3437]
const jewel=[0x8f2f3a,0xa06958,0xc98343,0xd8bd87,0x8f9063,0x646f58,0x2a5962,0x3a393a]
const wool=[0xc47749,0xeebe84,0xd4ad87,0xb18d71,0x7e523d,0x684446,0x532e36,0x493438]
const blue=[0xe0e0d6,0xd9d6bd,0xbfc8c4,0x81b0c2,0x477893,0x3c5b68,0x41485a,0x1d2d38]
const colors=[pale,jewel,wool,blue]
function globeStand(q,l,W,k=0){
 q.pole(0,0,.046,.743,.294,0x966343,M.MAPLE,.259,12)
 q.pole(0,0,.119,.128,.366,0xc79061,M.MAPLE,.392,12)
 q.pole(0,0,.751,.068,W*.497,tint(honey,1.143),M.MAPLE,W*.499,21)
 if(!l)return
 const C=colors[k%4],P=rng(q.z*31)
 for(let j=0;j<6;j++){
  const v=q.sub(0,0,j*TAU/6,.823).sub(0,W*.312)
  if(k===3)stack(v,C[j],l,P,3)
  else if(j%2)handbag(v,P.pick(C),l,.916,1)
  else crock(v,P.pick(C),l,1.023)
 }
 q.pole(0,0,.816,.219,.271,0xeedcc7,M.STONE,.269,10)
 leafPot(q.sub(0,0,0,1.042),l,.637,0x927350,true)
}
function mirror(q,l,w,h){
 q.arch(0,0,.011,w,h,brass,M.CHROME,18)
 q.arch(0,.041,.025,w-.101,h-.103,0xeee6d6,M.MIRROR,18)
 for(let s of [-1,1])q.box(s*(w*.5-.012),h*.374,.011,.035,h*.745,.061,brass,M.METAL)
}
function hutch(q,l,w,k){
 const P=rng(q.x*.493+q.z*16),C=colors[k%4],c=k===1?0xb89261:0xe4c7a1
 const y=.659
 casework(q,w,y,.716,c,M.MAPLE,0xdfcaa9)
 q.box(0,1.853,-.284,w,2.434,.101,0xd0b99e,M.MAPLE)
 for(let s of [-1,1])q.box(s*(w*.5-.047),1.839,0,.077,2.419,.59,honey,M.MAPLE)
 q.box(0,3.047,0,w+.134,.125,.808,honey,M.MAPLE)
 if(!l)return
 const n=Math.floor(w/.421)
 for(let j=0;j<4;j++){
  let f=q.sub(0,0,0,y+.564*j)
  f.box(0,.01,0,w-.048,.043,.57,c,M.MAPLE)
  f.box(0,-.012,.241,w-.11,.019,.032,glow,M.GLOW)
  for(let i=0;i<n;i++){
   let x=(i-(n-1)*.5)*.9*w/n,g=f.sub(x,.016,P.b(-.209,.239),.032),a=P.pick(C)
   if(k===1){
    if(j===1||j===3)handbag(g,a,l,.932,1)
    else shoe(g,a,l,1.049,j===0)
   }else if(k===2){
    if(i%4===0)crock(g,P.pick([0x85a791,0xdba873,0xba7770]),l,1.083,1)
    else{
     g.pole(0,0,.006,.136,.093,a,M.MATTE,.098,8)
     g.pole(0,0,.143,.019,.102,cream,M.MATTE,.102,8)
     g.box(0,.081,.094,.089,.052,.012,milk,M.MATTE)
    }
   }else if(i%3===0)crock(g,a,l,P.b(.773,1.232))
   else if(i%3===1){
    for(let t=0;t<3;t++){
     let h=P.b(.183,.343)
     g.box((t-1)*.063,h*.5,0,.052,h,.199,P.pick(C),M.FABRIC)
     if(l===2)g.box((t-1)*.063,h*.728,.106,.049,.013,.013,cream,M.MATTE)
    }
   }else stack(g,a,l,P,2)
  }
 }
}
function beauty(q,l,w,k){
 const C=colors[k%4],b=0xd0b991,P=rng(q.x+q.z)
 casework(q,w,.831,.891,b,M.MAPLE,0xf0e2ca)
 q.box(0,1.257,-.408,w-.032,.794,.069,0xe0cab0,M.MAPLE)
 if(!l)return
 for(let j=0;j<3;j++){
  let y=.863+j*.194,z=.194-j*.211
  q.box(0,y-.103,z,w-.079,.203,.212,cream,M.MAPLE)
  q.box(0,y+.015,z,w-.073,.021,.212,brass,M.METAL)
  let n=Math.floor(w/(l===2?.159:.33))
  for(let i=0;i<n;i++){
   let x=((i+.5)/n-.5)*(w-.184)
   bottle(q.sub(x,z,P.b(-.12,.17),y+.027),C[Math.floor(i*8/n)],i%2?1:l,P.b(.473,.814),i%3,j?iron:brass)
  }
 }
 sign(q,0,1.504,-.358,w*.686,.139,k===2?'BATH & BODY':'BEAUTY',0x493727,'Serif',515,15)
}
function pedestal(q,l,w,k){
 let r=w*.38
 q.pole(0,0,.041,.139,r,0xbf8c5e,M.MAPLE,r*.923,17)
 q.pole(0,0,.184,.038,r*.939,brass,M.METAL,r*.95,17)
 if(!l)return
 for(let j=0;j<2;j++){
  let f=q.sub((j-.5)*.734,(j-.5)*.216,(j?1:-1)*.443,.226)
  form(f,l,colors[k%4][j?5:2],j===0,.968,true)
 }
 leafPot(q.sub(w*.403,0,0,.024),l,.693,0x9e6449,true)
}
function circular(q,l,k){
 const C=colors[k%4]
 q.pole(0,0,.061,1.806,.037,brass,M.METAL,.037,7)
 q.pole(0,0,.037,.057,.371,honey,M.MAPLE,.361,13)
 const n=l===2?17:10,P=rng(q.x*8.722+q.z)
 for(let j=0;j<n;j++){
  const v=q.sub(0,0,j*TAU/n),r=.591
  let a=v.sub(0,r,P.b(-.132,.238))
  const h=(j%3===0?1.095:.934)
  a.box(0,1.774,0,.201,.028,.414,0x8b673a,M.MAPLE)
  a.box(0,1.133,0,.193,h,.402,C[Math.floor(j*8/n)],M.FABRIC,15)
  if(l===2){
   a.box(0,1.105,.218,.179,h*.911,.036,tint(C[Math.floor(j*8/n)],1.091),M.FABRIC,15)
   a.pipe([0,1.666,0],[0,1.817,0],.011,brass,M.METAL,.011,4)
   v.box(0,1.811,r*.5,.019,.023,r,brass,M.METAL)
  }
 }
}
const styles={
 rack:(f,l,w,d,k)=>rack(f,w,l,colors[k%4],k===3?1:(k===1?2:3),brass,k===1?1.872:1.782),
 plinth:(f,l,w,d,k)=>pedestal(f,l,w,k),
 fold:(f,l,w,d,k)=>display(f,w,d,.732,honey,l,colors[k%4],k===3?0:1),
 round:(f,l,w,d,k)=>globeStand(f,l,w,k),
 rail:(f,l,w,d,k)=>circular(f,l,k),
 boudoir:(f,l,w,d,k)=>beauty(f,l,w,k),
 cupboard:(f,l,w,d,k)=>hutch(f,l,w,k),
 sofa:(f,l,w,d,k)=>sofa(f,l,w,colors[k%4][6]),
 lamps:(f,l,w,d,k)=>{
  casework(f,w,.721,d,0xd0a473,M.MAPLE,0xc99861)
  if(l)for(let j=-1;j<=1;j++)lantern(f.sub(j*w*.331,0,0,.724),l,1.262+j*.194)
 },
 mirror:(f,l,w,d,k)=>{
  f.box(0,1.479,0,w,2.967,.159,0xe4d1b6,M.MAPLE)
  if(l)for(let s of [-1,1])mirror(f.sub(0,.097*s,s===1?0:pi),l,w-.154,2.782)
 },
 pot:(f,l,w,d,k)=>leafPot(f,l,1.366,0xc19073),
 register:(f,l,w,d,k)=>desk(f,l,w,d,0xb68a5a,M.MAPLE,cream,k?'ANTHROPOLOGIE':'',0x492c20)
}
export function goods(f,l,items){
 for(let [x,z,w,d,a,style,k=0]of items)styles[style](f.sub(x,z,a),l,w,d,k)
}
