// Features between the houses and the curb. Paving coordinates are the
// back of walk. Keep the privately planted beds behind that line.
import {Frame,unit} from './mesh.js'
import {pi,M,rng,tint,sin,cos,hypot,atan2} from './palette.js'
import {fence,tuft,pots,bush} from './garden.js'
import {pave,border,cart} from './eastHomeParts.js'
import {sign} from './atlas.js'
import {half} from './websterPorches.js'
const leaf=0x405e34,olive=0x657441,cream=0xe5d4b6,cedar=0xa57852
const stucco=[
 [728.816,152.61,737.197,152.61,1.242],
 [737.197,152.61,737.197,157.913,1.311],
 [728.194,155.601,728.194,157.866,1.064]]
const timber=[
 [55793,737.561,157.781,737.561,182.047,1.62,0x8c603e],
 [55793,730.191,182.047,737.561,182.047,1.635,0x8e7259],
 [55792,738.105,181.96,738.105,157.815,1.114,0x917560],
 [55792,743.824,185.07,751.923,185.07,1.515,0x866242],
 [55792,752.348,164.015,752.348,185.071,1.437,0xb38357],
 [55877,769.231,154.354,769.231,179.589,1.477,0x966648],
 [55791,770.433,151.971,774.804,151.971,.661,0xb2997e],
 [55791,776.597,151.971,782.152,151.971,.661,0xb2997e],
 [55791,770.428,151.971,770.428,177.638,1.086,0x937357],
 [55791,770.428,177.638,776.85,177.638,1.562,0x9a724e],
 [55791,785.737,163.874,785.737,182.372,1.611,0x846346]]
const hedge=[
 [55793,729.452,153.46,.654],[55793,735.17,154.112,.794],
 [55792,745.612,156.651,.593],[55792,747.269,156.947,.436],
 [55792,738.155,154.854,.642],[55792,738.362,156.776,.482],
 [55877,767.856,157.833,.263],[55791,782.001,158.127,.878],
 [55791,773.172,157.664,.863],[55791,772.557,158.131,.628]]
export function gardenWalls(nav,id){
 if(id===55793)for(const [x,z,X,Z]of stucco)nav.wall(x,z,X,Z,.117)
 for(let [k,x,z,X,Z]of timber)if(k===id)nav.wall(x,z,X,Z,.071)
 for(let [k,x,z,r] of hedge)if(k===id)nav.disc(x,z,r*.781)
 if(id===55791){
  nav.rect(new Frame(null),782.109,164.142,.682,.891)
  for(let x of [774.674,776.729])nav.disc(x,158.681,.077)
 }
 if(id===55792)nav.rect(new Frame(null),743.497,161.404,1.27,.609)
 if(id===55793)nav.rect(new Frame(null),727.123,164.101,.663,1.584)
}
// A fan of flax leaves. Fold each tapered blade around a lighter
// vein, with a handful of dried leaves drooping towards the soil.
function flax(q,x,z,h,l,R){
 const b=q.b,r=R()*pi
 for(let i=0;i<(l===2?24:13);i++){
  const t=R.b(0,1),u=cos(i*2.399+r),v=sin(i*2.399+r),w=R.b(.019,.054)*h
  const spread=h*(.171+t*.526),top=h*(.679+.584*R()-.54*t*t),dead=t>.911
  const A=R.b(.016,.127),c=tint(dead?0x876442:i%3?0x452c2d:0x64373a,R.b(.822,1.287))
  const p=(k,d,vein)=>q.p(x+u*(A+spread*k+vein)-v*d,.137+top*k+h*.64*t*k*(1-k),z+v*(A+spread*k+vein)+u*d)
  const a=p(0,0,0),k=p(.556,0,.019),tip=p(1,0,0)
  for(let s of [-1,1]){
   const v0=p(.49,s*w,0),n=unit(-u+v*s*.474,.481,-v-u*s*.474)
   const paint=tint(c,s>0?1.197:.959)
   b.tri(a,v0,k,paint,M.PLANK,n)
   b.tri(k,v0,tip,paint,M.PLANK,n)
  }
 }
}
function court620(q,l,R){
 pave(q.sub(726.284,151.468),2.732,21.543,.142,0xb4aa9b)
 pave(q.sub(727.432,173.026),5.31,2.721,.143,0xb5a898)
 pave(q.sub(727.838,154.553,-half),1.341,4.917,.148,0xbaa48a)
 pave(q.sub(731.973,155.249),1.535,1.333,.146,0xb7a284,M.STONE)
 pave(q.sub(728.168,151.473),1.091,3.821,.139,0xb6ac9a)
 for(let [x,z,X,Z,h] of stucco){
  const w=hypot(X-x,Z-z),p=q.sub((x+X)/2,(z+Z)/2,atan2(Z-z,X-x))
  p.box(0,.053+h*.5,0,w+.126,h,.219,cream,M.STUCCO)
  p.box(0,h+.084,0,w+.173,.065,.254,0xe6ddc7,M.STONE)
  if(l)p.box(0,h+.043,0,w+.144,.071,.249,tint(cream,.77),M.STUCCO)
 }
 q.box(728.803,.891,152.609,.331,1.62,.319,cream,M.STUCCO)
 q.box(728.803,1.723,152.609,.414,.11,.39,0xe4d7bd,M.STONE)
 if(l)sign(q.sub(729.329,152.489,pi),0,1.02,.017,.571,.195,'620',0x554234,'Serif',690,5)
 border(q.sub(735.345,155.238),l,2.589,1.26,.661,leaf)
 border(q.sub(729.821,156.745),l,2.501,1.449,.672,leaf,0xc27656)
 if(!l)return
 q.flat(733.041,.135,152.063,8.311,.928,0x634530,M.SOIL)
 for(let i=0;i<12;i++)flax(q,729.336+i*.647+R.b(-.066,.061),R.b(151.939,152.148),R.b(.589,1.175),l,R)
 for(let x of [729.145,730.392,733.723,736.677])bush(q,x,.155,153.418,.513,R.b(.817,1.329),leaf,R,l,0xd2beb7)
 for(let s of [-1,1])pots(q,731.959+s*1.271,156.377,R,l,1.177,s===1?0xf7d18c:0xcd6a4c)
 for(let j=0;j<2;j++)cart(q.sub(727.167,163.688+.833*j,half),l,j?0x314f66:0x395c45)
}
function path626(q,l,R){
 pave(q.sub(740.479,151.452),3.077,30.947,.141,0xb7b0a2)
 pave(q.sub(749.235,151.455),1.332,5.467,.139,0xa69883)
 pave(q.sub(742.009,160.58,-half),1.237,2.027,.147,0xb5ab9b)
 border(q.sub(738.268,154.459,half),l,5.148,1.1,1.207,leaf,0,91,true)
 border(q.sub(746.027,156.874),l,3.988,1.287,.821,leaf,0xd2885e)
 border(q.sub(751.265,154.87,half),l,5.953,1.363,.521,olive)
 border(q.sub(745.229,151.88),l,5.128,.653,.265,olive,0xebb27c)
 if(l){
  pots(q,750.443,157.161,R,l,1.268,0xc66c59)
  pots(q,748.089,157.134,R,l,.818,0xe1b7a3)
  for(let j=0;j<9;j++)tuft(q,742.553,.153,153.515+j*.686,.858,.518,olive,R)
  for(let i=0;i<2;i++)cart(q.sub(742.391,169.521+i*.781,half),l,i?0x385a49:0x304a5d)
 }
}
function drive636(q,l,R){
 q.flat(759.515,.137,151.736,13.198,.551,0xb4aa99,M.CONCRETE)
 pave(q.sub(767.292,151.487),1.402,9.685,.139,0xb7a791)
 border(q.sub(768.464,155.092,half),l,6.597,.655,.771,leaf,0xda7664)
 if(!l)return
 const post=q.sub(768.427,154.025,pi)
 post.box(0,.896,0,.457,1.611,.312,0x5d5952,M.METAL)
 for(let j=0;j<4;j++){
  post.box(0,.747+.218*j,.162,.425,.203,.089,0xa6a196,M.METAL)
  post.box(.041,.781+.218*j,.221,.232,.023,.031,0x393736,M.MATTE)
  post.ball(-.126,.714+.218*j,.221,.018,0x896c4e,M.METAL)
 }
 for(let z of [155.681,158.933,159.741])tuft(q,768.536,.14,z,.657,.791,leaf,R)
}
function lowFence644(q,l,R){
 pave(q.sub(775.698,151.485),1.239,6.75,.146,0xafa698,M.STONE,8)
 pave(q.sub(784.017,151.482),3.073,24.217,.141,0xbab4a3)
 pave(q.sub(781.154,172.639),5.644,3.187,.145,0xb9b1a2)
 border(q.sub(773.19,158.198),l,2.507,1.588,1.081,leaf)
 border(q.sub(779.344,158.259),l,4.473,1.748,.764,olive,0xffd6a6)
 border(q.sub(771.457,155.144,half),l,5.438,1.11,.562,leaf,0xe8715a)
 border(q.sub(781.55,155.164,half),l,5.373,1.045,.997,0x576c42,0xdd895e)
 if(l){
  for(let [x,z] of [[772.615,152.591],[773.817,153.842],[777.921,153.24],[778.812,152.868],[779.44,153.658]])bush(q,x,.13,z,.467,R.b(.4,.847),olive,R,l,0xe6bb75)
  pots(q,776.949,157.792,R,l,.861,0xf0c2a3)
  for(let x of [774.767,776.519])tuft(q,x,.128,155.432,.427,.351,leaf,R)
 }
}
export function frontYard(b,l,id){
 const q=new Frame(b),R=rng(id)
 for(let [k,x,z,X,Z,h,c] of timber)if(k===id){
  fence(q.sub((x+X)/2,(z+Z)/2,atan2(Z-z,X-x)),hypot(X-x,Z-z),false,c||cedar,R,l,h)
 }
 const garden={55793:court620,55792:path626,55877:drive636,55791:lowFence644}
 garden[id](q,l,R)
}
