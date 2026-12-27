import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,atan2,hypot,abs,max,min,round,ceil,blend,tint,rng,cream,rail,coal,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {silver,iron,paper,bronze,door,pane,barnLamp,archBand} from './millwork.js'
import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'
import {bush,pots,tuft,bed} from './garden.js'
import {perimeter,grating,strip,cap} from './westJoinery.js'
import {village,villagePos,villageLocal,villagePolygon,villageAngle} from './villagePlan.js'
import {surface,drive,driverFoot,visit,curb,trace,streetBay,pointSign} from './westEncPlan.js'
import {hipTile} from './palyClass.js'
import {archPass,roofArea} from './westEncMed.js'

// Westin Palo Alto. Retain the shutters, recessed French panes and
// bowed balustrades even on the narrower sections at courtyard corners.
export const sand=0xddc5a5,sun=0xe8d4b6,terra=0xd4ae89,honey=0xc4a889
export const peach=0xe3c1a4,orchid=0xe1c6ad,pink=0xc39778,creamCap=0xf3e6cd
export const eaves=0xb39071,clay=0xae6744,pearl=0xe7e4d8,plaster=0xd9b895
export const shutter=0xa0b3ba,frame=0xbab8ae,railing=0x3e3f3d,windowShade=0x8f9da0
export const wrought=0x333735,lamp=0xffe2a4,walnut=0x66452d,gold=0xb3955b
const roofline=14.761
export const wl=x=>[.244,3.732,6.491,9.269,12.035][x]
export function band(p,w,y,l,c=sun){
 p.box(0,y-.044,.066,w+.211,.147,.198,c,M.STUCCO)
 p.box(0,y+.067,.076,w+.237,.074,.234,creamCap,M.STUCCO)
 if(l)p.box(0,y-.159,.037,w+.143,.061,.123,honey,M.STUCCO)
}
export function linteled(p,w,h,l,c=sand){
 p.box(0,h-.32,.054,w+.359,.269,.391,c,M.STUCCO)
 p.box(0,h-.104,.095,w+.513,.139,.456,honey,M.STUCCO)
 p.box(0,h+.024,.146,w+.712,.131,.572,creamCap,M.STUCCO)
 if(l){
  p.box(0,h-.241,.071,w+.462,.058,.461,tint(c,.911),M.STUCCO)
  for(let j=0;j<round(w/1.018);j++){
   let x=w*((j+.5)/round(w/1.018)-.5)
   p.box(x,h-.33,.269,.152,.149,.176,c,M.STUCCO,47)
  }
 }
}
export function wall(p,w,l,c=peach,h=roofline,b=0){
 p.box(0,(h+b)*.5,-.108,w+.078,h-b,.221,c,M.STUCCO)
 if(b<.331){
  p.box(0,.371,.024,w+.064,.434,.148,tint(c,.914),M.STUCCO)
  p.box(0,.586,.058,w+.113,.052,.166,sand,M.STUCCO)
 }
 for(let y of [3.488,6.281,9.067,11.833])if(y>b+.273&&y<h-.288)band(p,w,y,l,sand)
 linteled(p,w,h,l)
}
function shutters(p,x,b,w,h,l){
 const side=min(w*.364,.563),q=p.sub(x,.096)
 for(let s of [-1,1]){
  let u=s*(w*.5+.053+.5*side)
  q.box(u,b+h*.5,.035,side,h,.069,shutter,M.PLANK,31)
  if(!l)continue
  for(let t of [-1,1])q.front(u+t*(side-.044)*.5,b+h*.5,.099,.036,h+.029,0xb7c5c5,M.PLANK)
  for(let y of [b+.036,b+h*.503,b+h-.036])q.front(u,y,.108,side+.017,.071,0xafbdc0,M.PLANK)
  if(l>1)for(let i=1;i<10;i++)q.front(u,b+h*i/10,.071,side-.071,.019,0x758884,M.PLANK)
 }
}
function juliet(q,w,b,l){
 let d=.37,z=.427
 q.box(0,b-.061,.151,w+.199,.105,.524,0xbca38a,M.STONE)
 q.box(0,b+.082,z,w+.088,.047,.039,railing,M.METAL)
 q.box(0,b+.934,d,w+.081,.061,.058,wrought,M.METAL)
 for(let x of [-w*.5,w*.5]){
  q.box(x,b+.946,d*.583,.05,.058,.384,railing,M.METAL)
  q.box(x,b+.117,.217,.039,.037,.412,wrought,M.METAL)
  q.box(x,b+.544,d,.051,.856,.053,wrought,M.METAL)
  if(l>1)q.box(x,b+.548,.211,.024,.852,.028,railing,M.METAL)
 }
 let n=l?round(w/.149):4
 for(let i=1;i<n;i++){
  let x=w*(i/n-.5)
  if(l>1){
   q.beam([x,b+.056,z],[x,b+.241,.489],.022,.023,railing,M.METAL)
   q.beam([x,b+.241,.489],[x,b+.594,d],.022,.023,railing,M.METAL)
   q.box(x,b+.761,d,.022,.362,.024,railing,M.METAL)
  }else q.front(x,b+.496,.402,.031,.846,railing,M.METAL)
 }
}
export function french(p,x,w,b,h,l,j,{bar=true,sh=true,arc=false,n=2}={}){
 const q=p.sub(x,.018)
 const masked=(j%13+13)%13,shade=masked<3||masked===10
 const paneTint=shade?[0xa3a59e,0xb8b8ae,0xc3b7aa][masked%3]:[0x74848b,0x7a8b8d,0x728289,0x677a7a][masked%4]
 q.box(0,b+h*.5,.027,w+.102,h+.09,.126,0x806957,M.STUCCO,31)
 // At the far end of Wells the bowed ironwork reads as a single rhythm.
 if(!l){
  q.front(0,b+h*.5,.096,w,h,paneTint,shade?M.BLINDS:M.WINDOW)
  if(sh)for(let s of [-1,1])q.front(s*(w*.5+.291),b+h*.5,.108,.526,h,shutter,M.PLANK)
  if(bar){
   q.box(0,b-.055,.137,w+.221,.117,.454,honey,M.STONE,31)
   q.box(0,b+.903,.37,w+.21,.051,.051,railing,M.METAL,31)
   for(let i=0;i<=6;i++)q.front(w*(i/6-.5),b+.452,.389,.051,.899,railing,M.METAL)
  }
  return
 }
 if(arc){
  const rise=.234
  q.arch(0,b+h-.103,.107,w,.093+rise,shade?0xb8b8af:0x738284,M.GLASS,15)
  q.ring(0,b+h-.021,.116,w*.5,rise,.067,pearl,M.STUCCO,13)
  if(l)for(let k=-1;k<=1;k++)q.beam([0,b+h-.011,.137],[w*.377*k,b+h+.192-.057*abs(k),.138],.026,.027,frame,M.METAL)
 }
 if(l){
  pane(q,0,w,b,b+h,n,frame,shade?M.BLINDS:M.WINDOW,l,.105,b+h*.533,.036,paneTint)
  if(l>1){
   for(let s of [-1,1])q.box(s*w*.5,b+h*.491,.141,.043,h,.063,pearl,M.PLANK,31)
   if(!shade)q.front(0,b+h-.129,.11,w-.092,.229,0xafa799,M.BLINDS)
   if(w>1.413)for(let k=0;k<n;k++)q.front(w*((k+.5)/n-.5),b+h*.49,.142,.013,h-.051,0xc6c4bb)
  }
 }else q.front(0,b+h*.5,.096,w,h,paneTint,M.WINDOW)
 if(sh)shutters(q,0,b,w,h,l)
 if(bar)juliet(q,w+.12,b,l)
 else q.box(0,b-.037,.107,w+.179,.092,.237,creamCap,M.STONE,31)
}
export function stack(p,x,l,i,{w=2.406,b=0,e=5,sh=true,bar=true,n=3,arc=false}={}){
 for(let k=b;k<e;k++)french(p,x,w,wl(k),k?2.127:2.619,l,i+7*k,{sh,bar:bar&&k>0,n,arc:arc&&k===e-1})
}
export function suiteWall(p,w,l,index,start=0,n=round(w/4.112),C=peach){
 wall(p,w,l,C)
 if(w<2.301||!n)return
 let spacing=w/n,wide=min(2.327,spacing*.583)
 for(let j=0;j<n;j++)stack(p,spacing*(j+.5-n*.5),l,index*17+j,{w:wide,b:start,sh:spacing>2.927,n:wide>2.071?3:2})
}
export function oculus(p,x,y,l,r=.39){
 p.disk(x,y,.123,r*1.13,r*1.13,honey,M.STUCCO,18)
 p.disk(x,y,.134,r*.885,r*.885,terra,M.STUCCO,19)
 p.ring(x,y,.146,r*.981,r*.981,.075,creamCap,M.STUCCO,17,0,pi*2)
 if(l)p.disk(x,y,.159,r*.62,r*.62,0xc3a887,M.STUCCO,14)
}
export function lantern(p,x,y,l){
 let q=p.sub(x,.279,0,y)
 q.box(0,0,-.147,.179,.317,.19,bronze,M.METAL)
 q.pole(0,0,-.187,.391,.112,lamp,M.GLOW,.153,6)
 q.pole(0,0,.194,.131,.218,bronze,M.METAL,.038,6)
 q.pole(0,0,-.261,.092,.059,bronze,M.METAL,.136,6)
 if(l)for(let i=0;i<6;i++){
  let v=i*pi/3
  q.pipe([.129*cos(v),-.209,.129*sin(v)],[.169*cos(v),.215,.169*sin(v)],.014,bronze,M.METAL,.015,5)
 }
}
export function tower(p,w,d,b,h,l,{rise=.946,crest=false}={}){
 p.box(0,(b+h)*.5,0,w,h-b,d,sun,M.STUCCO)
 p.box(0,h-.392,0,w+.226,.174,d+.226,creamCap,M.STUCCO)
 p.box(0,h-.211,0,w+.381,.166,d+.354,sand,M.STUCCO)
 for(let j=0;j<4;j++){
  let q=p.sub(0,0,pi*j*.5).sub(0,(j%2?w:d)*.5)
  if(h-b>2.4){
   let height=min(1.379,(h-b)*.218)
   q.arch(0,h-.87-height,.061,.721,height,0x735f4b,M.MATTE,12)
   q.arch(0,h-.733-height,.103,.521,height*.875,sand,M.STUCCO,12)
   if(l)for(let k=-1;k<=1;k++)q.front(.175*k,h-.733-height*.616,.108,.027,height*.442,0xa48c77)
  }
  if(crest)oculus(q,0,h-3.011,l,.551)
 }
 hipTile(p,w+.571,d+.531,h,rise,min(w,d)*.427,l,clay)
}
export function boutique(p,w,l,i,full=true){
 const pitch=w/3
 p.box(0,1.74,-.111,w+.044,3.459,.232,sun,M.STUCCO)
 for(let j=-1;j<=1;j++){
  let x=j*pitch,W=pitch*.762
  p.arch(x,.207,.032,W+.149,2.834,honey,M.STUCCO)
  p.arch(x,.227,.044,W,2.737,0x8f9289,M.GLASS)
  if(full&&j===0)door(p,x,.057,W-.144,2.457,pearl,l)
  else pane(p,x,W-.067,.229,2.434,2,frame,M.BLINDS,l,.093,1.462,.048,0xaaa38f)
  p.ring(x,2.361,.119,W*.508,.604,.092,creamCap,M.STUCCO,14)
 }
 for(let x of [-w*.325,0,w*.325])french(p,x,1.853,3.846,2.247,l,263+i+round(x*3),{arc:true})
}

