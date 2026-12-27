import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

// The drive-side storefront on Channing, and the curved canopy over the
// diagonal panel at Alma. Both differ markedly from the utilitarian west wall.
const scarlet=0xc32624,paint=0xc1c4bf,white=0xf5f2e6,black=0x242629,wine=0x83191c,clay=0xc9a775
const corner=b=>new Frame(b,-159.53,550.53,atan2(3.04,3.48))
const front=b=>new Frame(b,-151.65,551.94,-.01791)
function plan(r){
 const p=r[4].slice()
 p.splice(6,2)
 return p
}
function nameplate(q,l){
 const p=q.sub(-1.826,.028)
 p.box(0,0,0,1.128,1.128,.104,black,M.METAL)
 for(let [i,c] of [white,scarlet].entries()){
  let u=p.sub((i-.5)*.348,.076+.016*i)
  for(let d of [-1,1])u.box(.154*d,0,0,.107,.711,.058,c,M.METAL)
  u.box(0,i?-.077:.077,0,.34,.083,.054,c,M.METAL)
 }
 if(!l)return
 const top='HASSETT',bottom='HARDWARE'
 for(let [text,y,w,h,c]of [[top,.248,3.687,.569,scarlet],[bottom,-.294,3.628,.309,black]]){
  for(let [dx,dy]of [[.028,-.036],[-.017,-.011]])sign(q,.736+dx,y+dy,.076,w,h,text,0x4a4440,'Sans',740,text===top?1:8)
  sign(q,.736,y,.092,w,h,text,c,'Sans',740,text===top?1:8,false,true)
 }
}
function hardwareSign(q,l){
 if(!l)return
 // Raised red letters under the curved cap. The A is made from two wedges.
 q.front(0,5.043,.066,3.863,1.627,0xd1d0ca,M.STUCCO)
 for(let [z,c]of [[.103,0x552320],[.14,scarlet]]){
  let v=q.sub(z===.103?.036:0,0,0,z===.103?-.034:0)
  v.b.tri(v.p(-1.579,4.874,z),v.p(-1.133,4.874,z),v.p(-1.106,5.365,z),c,M.METAL)
  v.b.tri(v.p(-1.033,4.869,z),v.p(-.678,4.869,z),v.p(-.664,5.778,z),c,M.METAL)
  v.b.tri(v.p(-1.056,5.294,z),v.p(-1.033,4.869,z),v.p(-.664,5.778,z),c,M.METAL)
  v.ring(-.13,5.299,z,.403,.391,.245,c,M.METAL,28,.198*pi,1.804*pi)
  v.beam([.459,4.888,z],[.648,5.712,z],.273,.055,c,M.METAL)
  for(let [x,y,w]of [[.981,5.687,.887],[.951,5.291,.807],[.856,4.901,.919]])v.box(x,y,z,w,.212,.051,c,M.METAL)
 }
 sign(q,0,4.527,.176,2.93,.401,'Hardware',black,'Sans',740,0)
}
function canopyDisk(q,w,l){
 // Thin circular canopy, with steel backstays anchored to the tall fascia.
 let p=q.sub(0,-.116,0,3.719)
 p.pole(0,0,-.154,.289,2.648,0xaaaead,M.METAL,2.648,29)
 for(let d of [-1,1]){
  p.pipe([d*1.941,.143,1.562],[d*1.863,2.018,-.02],.021,steel,M.METAL,.014,6)
  p.pipe([d*.671,.12,2.411],[d*1.863,2.026,-.019],.017,steel,M.METAL,.013,6)
  if(l)p.box(d*1.201,-.169,.873,.173,.027,.177,0xffe9bc,M.GLOW)
 }
}
const steel=0x8e908d
function salesPoster(p,w,l,id){
 if(!l)return
 const c=[0x397451,0xc97939,0xa33836,0x916e49][id%4]
 p.front(0,1.962,.077,w,1.907,c,M.MATTE)
 p.front(0,1.271,.093,w,.456,white,M.MATTE)
 sign(p,0,2.572,.096,w*.823,.154,['OUTDOORS','TOOLS','PAINT','HOME'][id%4],white,'Narrow',731,1)
 if(l>1){
  let v=p.sub(0,.114)
  if(!(id%2)){
   v.disk(0,1.871,.018,w*.275,w*.248,black,M.METAL,14)
   v.box(0,1.684,.045,w*.624,.041,.073,white,M.MATTE)
   v.box(0,2.089,.063,w*.171,.043,.031,black,M.MATTE)
  }else{
   v.beam([-.134,1.584,0],[.095,2.212,0],.074,.029,0x57371e,M.MATTE)
   v.box(.098,2.166,.011,.367,.15,.073,steel,M.METAL)
  }
  for(let j=0;j<3;j++)p.front(0,1.161+j*.11,.129,w*(j===2?.729:.513),.039,black)
 }
}
function showroom(p,u,l){
 room(p,u,3.587,8.298,0xd8d3bf,0x918f85,0xc0bfad,.177)
 if(!l)return
 let R=rng(875)
 for(let d of [-1,1]){
  const rack=p.sub(1.893*d,-4.763,d*1.32)
  rack.box(0,1.486,-.26,4.484,2.66,.115,0x7c7763,M.METAL)
  for(let i=-1;i<=1;i++)rack.box(2.173*i,1.539,.061,.079,2.812,.069,scarlet,M.METAL)
  for(let j=0;j<5;j++){
   const y=.311+j*.466
   rack.box(0,y,0,4.437,.069,.597,steel,M.METAL)
   rack.box(0,y,.311,4.447,.079,.033,scarlet,M.METAL)
   if(l>1)for(let k=0;k<13;k++){
    const x=(k-6)*.323,c=R.pick([0x36948a,0xe4d05b,0x3a5284,0xbe5d26,0x7e9439,0xb87c46])
    rack.front(x,y,.339,.163,.047,white,M.MATTE)
    if(d<0){
     rack.pole(x,.138,y+.037,.311,.144,c,M.METAL,.144,8)
     rack.pole(x,.138,y+.333,.037,.151,silver,M.CHROME,.151,8)
     rack.front(x,y+.217,.286,.144,.149,white,M.MATTE)
    }else{
     rack.box(x,y+.206,.112,.258,.342,.247,c,M.MATTE)
     rack.front(x,y+.227,.249,.159,.153,black,M.MATTE)
    }
   }
  }
 }
 let desk=p.sub(.619,-6.975)
 counter(desk,2.673,1.17,1.01,scarlet,0xb6b0a1,M.METAL)
 tablet(desk,-.772,.189,1.192,l)
 p.box(-.868,3.065,-2.214,.713,.541,.046,scarlet,M.METAL)
 sign(p,-.862,3.057,-2.182,.311,.39,'1',white)
 for(let i=-1;i<=1;i++){
  p.box(i*1.68,3.446,-4.273,.203,.126,6.163,steel,M.METAL)
  p.box(i*1.68,3.379,-4.272,.173,.029,6.151,0xfff2d1,M.GLOW)
 }
}
function entryWall(q,w,l){
 let u=4.64
 showroom(q,u,l)
 q.box(0,4.769,-.143,w+.031,2.478,.329,paint,M.STUCCO)
 q.box(0,5.838,.03,w+.096,.376,.143,scarlet,M.METAL)
 q.box(0,3.526,.069,w+.072,.117,.351,0xa6a8a4,M.METAL)
 nameplate(q.sub(0,.143,0,4.609),l)
 for(let d of [-1,1]){
  const x=d*(w+u)/4,W=(w-u)/2
  let p=q.sub(x,0)
  p.box(0,1.787,-.087,W+.023,3.587,.227,paint,M.STUCCO)
  grating(p,0,W-1.027,.927,3.486,2,silver,23,l,.023,2)
  p.box(0,.581,.073,W-1.036,.844,.118,0x777b79,M.METAL)
  if(l)for(let i=0;i<12;i++)p.box(0,.249+i*.06,.147,W-1.084,.023,.047,0xa5a7a3,M.METAL)
  for(let i of [-1,1])salesPoster(p.sub(i*.654,.087),1.222,l,d<0?(i<0?0:1):(i<0?2:3))
 }
 for(let d of [-1,1]){
  let v=q.sub(d*1.721,0)
  glazing(v,0,1.176,.169,3.61,1,silver,l,-.068,2.811,.062)
  v.box(0,1.068,.037,1.186,.091,.099,steel,M.METAL)
  if(l){
   v.box(0,.613,.039,.953,.644,.033,white,M.MATTE)
   v.front(0,.799,.064,.851,.151,scarlet,M.MATTE)
   sign(v,0,.802,.083,.596,.139,d<0?'ACE':'TOOLS',white,'Sans',718,2)
   if(d===1)sign(v,0,1.934,.057,.687,.214,'875',white,'Sans',601,4)
  }
 }
 entry(q,0,-.117,2.292,3.603,silver,l,'',true,2.792,.172,true)
 q.box(0,2.851,-.018,u,.211,.205,steel,M.METAL)
 q.box(0,1.028,.018,2.397,.103,.094,steel,M.METAL)
 if(l){
  q.disk(.667,1.647,.046,.187,.186,0x567c84,M.METAL,17)
  q.ring(.661,1.644,.054,.152,.151,.023,white,M.METAL,18,0,2*pi)
  sign(q,-.663,1.837,.058,.669,.151,'OPEN',0xe35a48,'Sans',676,3,true)
 }
}
function barrel(v,l,green){
 const body=green?0x355a36:0x252b2b
 for(let d of [-1,1]){
  for(let k of [-1,1])v.beam([d*.344,.13,k*.256],[d*.331,.723,k*.226],.033,.046,black,M.METAL)
  v.disk(d*.351,.121,.274,.092,.092,black,M.MATTE,11)
  if(l)v.disk(d*.351,.121,.289,.039,.041,steel,M.METAL,9)
 }
 v.box(0,.272,0,.77,.05,.505,black,M.METAL)
 if(green){
  v.ball(0,.859,0,.382,body,M.STONE,.497,.382,l?12:7)
  v.pole(0,0,.884,.073,.386,black,M.METAL,.38,12)
  v.pole(0,0,1.311,.092,.084,black,M.METAL,.084,9)
  for(let d of [-1,1])v.box(d*.524,.844,0,.309,.047,.417,0x795837,M.PLANK)
 }else{
  v.pipe([-.458,.837,0],[.457,.837,0],.354,body,M.METAL,.354,l?15:8)
  v.box(0,.801,.343,.936,.026,.041,0x151a19,M.METAL)
  v.box(0,.933,.362,.471,.046,.056,silver,M.CHROME)
  v.pole(.369,-.061,1.059,.256,.047,black,M.METAL,.047,9)
  v.pole(.368,-.061,1.303,.053,.071,black,M.METAL,.093,9)
  if(l){
   v.box(.493,.933,.072,.201,.189,.157,black,M.METAL)
   v.front(.493,.946,.161,.152,.087,steel,M.METAL)
   v.disk(0,1.078,.263,.048,.048,silver,M.CHROME,9)
  }
 }
 if(l){
  v.box(-.212,.704,.369,.231,.297,.021,white,M.MATTE)
  v.front(-.214,.803,.389,.211,.069,scarlet,M.MATTE)
  v.front(-.198,.742,.389,.124,.029,black,M.MATTE)
 }
}
function cases(b,l,g){
 let c=corner(b),t=front(b)
 if(g){
  for(let x of [-.871,.787])g.rect(c,x,.599,1.045,.707)
  for(let d of [-1,1])g.rect(t,d*3.659,1.184,.096,1.979)
  g.rect(t,4.972,.616,.851,.562)
  return
 }
 barrel(c.sub(-.871,.599,-.119,.119),l,true)
 barrel(c.sub(.787,.599,.094,.119),l,false)
 let p=t.sub(4.972,.613,-.178,.115)
 p.box(0,.151,0,.683,.132,.424,0x2e6ca1,M.METAL)
 p.box(0,.621,-.149,.546,.966,.083,0x2464a1,M.METAL)
 for(let d of [-1,1]){
  p.disk(d*.306,.128,.166,.128,.128,black,M.MATTE,12)
  p.pipe([d*.226,.133,.181],[d*.226,1.407,-.068],.023,0x316297,M.METAL)
 }
 p.pipe([-.244,1.421,-.082],[.223,1.421,-.081],.031,0x245489,M.METAL)
 for(let d of [-1,1]){
  let v=t.sub(d*3.659,1.184,0,.112)
  for(let s of [-1,1])v.pole(0,s*.935,.019,.863,.025,black,M.METAL)
  v.pipe([0,.875,-.934],[0,.875,.938],.031,black,M.METAL)
  v.pipe([0,.438,-.934],[0,.438,.938],.016,black,M.METAL)
  v.flat(d*.078,.012,0,.132,1.897,0xf6ba29,M.WHITELINE)
 }
}
export function hassett(b,r,l){
 const shape=plan(r),h=5.911,u=r.slice()
 u[4]=shape
 b.poly([shape],h-.087,0x99958d,M.GRAVEL)
 perimeter(b,u,(q,w,i)=>{
  if(i===3){entryWall(q,w,l);return}
  if(i===2){
   q.box(0,3.27,-.087,w+.052,6.545,.164,paint,M.STUCCO)
   q.box(0,6.429,.053,w+.135,.24,.179,scarlet,M.METAL)
   hardwareSign(q,l)
   canopyDisk(q,w,l)
   q.box(0,1.759,.063,w-.939,3.489,.141,clay,M.STONE)
   q.box(0,1.534,.113,w-1.408,2.977,.203,0xd1d2cb,M.METAL)
   q.box(0,2.886,.199,w-1.555,1.03,.167,wine,M.METAL)
   q.front(0,2.863,.289,2.186,.903,0xaeb1a8,M.MATTE)
   if(l){
    // Monochrome street vignette on the old sign panel.
    for(let j=-4;j<=4;j++){
     q.front(j*.217,2.757,.299,.183,.259+.06*(j%3),0x676e6a,M.MATTE)
     for(let k of [-1,1])q.front(j*.219+k*.043,2.809,.308,.048,.069,0xacae9e)
    }
    for(let d of [-1,1])q.box(d*1.61,2.203,.121,.083,2.45,.094,steel,M.METAL)
   }
   return
  }
  q.front(0,h/2,-.028,w+.037,h+.047,paint,M.STUCCO)
  q.box(0,h-.087,.021,w+.058,.218,.141,i===1||i===4?scarlet:steel,M.METAL)
  if(i===1){
   grating(q,0,w-.898,3.144,3.909,18,white,23,l,.041,1)
   q.box(0,4.006,.172,w,.174,.518,tint(paint,.829),M.STUCCO)
   q.box(0,3.057,.087,w-.523,.108,.314,white,M.STUCCO)
   if(l)for(let k=-2;k<3;k++)q.front(k*5.134,1.737,.041,.023,3.028,0x969790,M.STUCCO)
  }
  if(i===4||i===5||i===6){
   if(w>7){
    const n=round(w/4.532)
    for(let k=0;k<n;k++){
     const v=q.sub(w*((k+.5)/n-.5),0)
     if(k===1){
      v.box(0,1.84,.041,3.38,3.357,.129,0x777975,M.METAL)
      if(l)for(let j=0;j<17;j++)v.box(0,.31+j*.186,.121,3.241,.027,.036,0x9a9b98,M.METAL)
     }else if(k===2)door(v,0,.037,1.237,2.73,0x665f55,l)
     else pane(v,0,3.189,2.719,3.692,3,silver,23,l,.039)
    }
   }else door(q,0,.03,1.377,2.566,iron,l)
  }
 })
 const v=new Frame(b,-149.741,551.642)
 v.flat(0,.116,-.061,28.793,5.73,0xb9b4a8,M.CONCRETE)
 v.flat(-12.207,.113,-14.549,4.058,27.439,0xb3b0a2,M.CONCRETE)
 v.flat(12.343,.114,-2.183,15.487,9.049,0x9a9996,M.ROAD)
 cases(b,l)
}
export function hardwareWalls(g,r){
 if(r[0]!==63586)return false
 g.poly(plan(r),.151)
 cases(null,0,g)
 return true
}
export function hardwareGuests(dine,stand){
 let v=front(null)
 stand(v.sub(-.863,-4.22,1.481),29)
 stand(v.sub(1.123,-2.388,.629),22)
 stand(v.sub(-.522,-7.761,pi/2),26)
 stand(corner(null).sub(-.193,1.533,-1.035),31)
}
export const hardware={63586:hassett}

