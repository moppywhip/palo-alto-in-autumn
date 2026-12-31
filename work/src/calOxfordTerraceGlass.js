// The office sash plane sits in shadow behind a light reveal. At
// sidewalk level the glass has separate, visible rooms behind it.
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {glazing} from './display.js'
import {bush,tuft} from './garden.js'
import {black,bronze,gray,base,stone,white,steel,trim,nickel} from './calOxfordTerracePlan.js'

const glass=0x536067,back=0x756352
export function reveal(q,l,x,y,w,h,n=1,rows=1,c=stone,blind=false){
 const r=q.sub(x,0,0,y),b=.068
 r.front(0,0,.013,w+.124,h+.143,tint(c,.712),M.STUCCO)
 r.front(0,0,.021,w+.044,h+.044,trim,M.METAL)
 const u=w/n,v=h/rows
 for(let i=0;i<n;i++)for(let j=0;j<rows;j++)
  r.front(u*(i-(n-1)*.5),v*(j-(rows-1)*.5),.033,u-b,v-b,glass,blind?M.BLINDS:M.WINDOW)
 if(!l)return
 for(let a of [-1,1])r.box(a*(w*.5+.062),-.009,.064,.09,h+.222,.147,c,M.STUCCO,29)
 r.box(0,h*.5+.049,.061,w+.16,.089,.149,tint(c,.93),M.STUCCO,45)
 r.box(0,-h*.5-.063,.085,w+.201,.083,.226,tint(c,1.156),M.CONCRETE,29)
 if(l===2){
  for(let i=1;i<n;i++)r.box(w*(i/n-.5),0,.052,.048,h,.041,bronze,M.METAL,13)
  for(let j=1;j<rows;j++)r.box(0,h*(j/rows-.5),.051,w-.072,.036,.043,bronze,M.METAL,17)
 }
}
export function fullWall(q,h,c,plinth=1.107,w=q.len,d=.248,foot=.026){
 q.box(0,(foot+h)/2,-d*.5,w,h-foot,d,c,M.STUCCO,15)
 if(plinth)q.box(0,(plinth+foot)/2,-d*.468,w+.014,plinth-foot,d+.039,base,M.CONCRETE,31)
 if(h-foot>1.127)q.box(0,h-.034,-d*.469,w+.037,.069,d+.069,tint(c,1.063),M.METAL,31)
}
export function pot(q,l,large=false){
 const a=large?.368:.292,h=large?.806:.628
 const c=large?0x73583e:0x506b5d
 q.pole(0,0,.127,h,a*.68,c,M.GLAZE,a,l?12:7)
 if(!l)return
 q.pole(0,0,h+.084,.057,a+.015,tint(c,.861),M.GLAZE,a+.021,12)
 q.pole(0,0,h+.139,.012,a-.019,0x6f4b32,M.SOIL,a-.016,10,'end')
 const r=rng(1467)
 bush(q,0,h+.111,0,a*1.16,.271,0x4a5c32,r,1)
 if(l===2)for(let j=0;j<4;j++)tuft(q,r.b(-.133,.133),h+.149,r.b(-.138,.122),a*.95,large?.721:.382,0x658149,r)
}
export function sconce(q,l,x,y=2.406){
 const a=q.sub(x,.051,0,y)
 a.box(0,0,0,.241,.631,.091,bronze,M.METAL)
 if(l){
  a.box(0,0,.085,.193,.576,.091,gray,M.METAL,15)
  for(let s of [-1,1])a.box(0,s*.19,.129,.148,.138,.025,0xf4dca4,M.GLOW)
 }
}
export function run(q,l,pairs,height,c){
 let a=-q.len*.5
 for(let [left,right]of pairs){
  if(left-a>.02){
   const w=left-a
   q.box((left+a)*.5,height*.5,-.139,w,height,.278,c,M.STUCCO,15)
   q.box((left+a)*.5,.542,-.12,w+.03,1.084,.319,base,M.CONCRETE,31)
   if(w>.507)sconce(q,l,left-.324)
  }
  a=right
 }
 const w=q.len*.5-a
 if(w>.001){
  q.box((q.len*.5+a)*.5,height*.5,-.139,w,height,.278,c,M.STUCCO,15)
  q.box((q.len*.5+a)*.5,.542,-.12,w+.027,1.084,.319,base,M.CONCRETE,31)
  if(w>.491)sconce(q,l,a+.267)
 }
}
export function lobby(q,l,w,h=3.424,n=2,name='',door=true){
 glazing(q,0,w,.152,h,n,black,l,-.189,2.468,.057,.696)
 q.box(0,.203,-.142,w+.039,.109,.294,steel,M.METAL,31)
 if(!l)return
 for(let s of [-1,1]){
  const x=n%2===0?s*.109:s*(w/n*.5-.085)
  if(door&&n>1&&(s===1||n%2===0)){
   q.box(x,1.341,-.092,.044,.644,.039,nickel,M.CHROME,29)
   for(let y of [1.076,1.627])q.box(x,y,-.137,.033,.051,.091,bronze,M.METAL)
  }
  q.box(w*.249*s,.393,-.155,w*.49,.267,.052,trim,M.METAL,31)
 }
 if(name)sign(q,0,1.913,-.141,.948,.119,name,white,'Serif',647)
 q.box(0,1.222,-.245,w-.058,.045,.041,nickel,M.METAL,31)
 q.box(0,2.497,-.099,w+.036,.062,.185,black,M.METAL)
}
export function salon(q,l,w,h,d,c=back){
 q.front(0,(h+.157)/2,-d,w+.031,h-.157,c,M.STUCCO)
 q.flat(0,.158,-d/2-.039,w,d,0xb4a392,M.TERRAZZO)
 q.box(0,h,-d*.5,w,.058,d,0xc8bdac,M.STUCCO,32)
 for(let s of [-1,1])q.box(s*w*.5,h/2,-d*.501,.023,h,d,0xb4a99b,M.STUCCO,12)
 if(l===2){
  const n=Math.ceil(w/1.973)
  for(let i=0;i<n;i++)q.box((i+.5)*w/n-w/2,h-.084,-d*.383,.391,.08,.283,0xffe0af,M.GLOW)
 }
}
export function letterbox(q,l,x,y,w,h,name,c=black,serif=true){
 const a=q.sub(x,0,0,y)
 a.box(0,0,.057,w,h,.116,c,M.METAL,29)
 if(!l)return
 sign(a,0,0,.121,w-.062,h-.091,name,white,serif?'Serif':'Sans',666,1,false,true)
}
