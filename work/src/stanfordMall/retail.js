// Common fabrication methods for the walk-in units. Layouts, entrances,
// finish specifications and window displays live with each tenant.
import {Frame} from '../mesh.js'
import {M,pi,rng,tint,abs,max,min,hypot,ceil,round,sin,cos} from '../palette.js'
import {tablet,tracklights,glazing,glass} from '../display.js'
import {sign} from '../atlas.js'
import {point,local,range} from './axis.js'
import {span,rail,wall,soffitLamp,milk,chrome,brass,glow,black} from './shopfront.js'
import {handbag,stack,silk,shoe} from './merch.js'

export const mist=0xf4efe5,putty=0xc8baa4,reed=0xd1ac7f,ivory=0xf3e2ca,ink=0x202021
export const fill=(plan,q,p,c,m=M.TERRAZZO,scale=0)=>plan.surface(p.map(([x,z])=>local(...point(q,x,z))),q.y,m,c,2,scale)
export const lamp=(plan,q,x,z,r=3.17,k=.78)=>plan.light(...local(...point(q,x,z)),r,k)
export const box=(plan,q,x,z,w,d,r=.06)=>plan.nav.push(g=>g.rect(q,x,z,w,d,r))
export const stand=(plan,q,x,z,a,k,c)=>plan.stand(q.sub(x,z,a),k,c)
export const rackway=(plan,f,items)=>{for(let [x,z,w,d,a]of items)box(plan,f.sub(x,z,a),0,0,w,d)}
export const worker=(plan,q,w,d,run,p,x=w/2,z=-d/2)=>{
 const [a,b]=local(...point(q,x,z))
 plan.add(a,b,hypot(w,d)*.5+1.58,(batch,k,l)=>run(new Frame(batch,q.x,q.z,q.a,q.y),l,k),p)
}
export function partitions(q,w,d,y,c=mist,m=M.STUCCO,flags=15){
 if(flags&1)q.box(.06,y*.5,-d*.5,.12,y,d-.042,c,m,15)
 if(flags&2)q.box(w-.06,y*.5,-d*.5,.12,y,d-.042,c,m,15)
 if(flags&4)q.box(w*.5,y*.5,.061-d,w-.211,y,.122,c,m,15)
 if(flags&8)q.box(w*.5,y+.055,-d*.5,w-.083,.11,d-.102,0xf7f1e7,M.MATTE,32)
}
export function division(g,q,w,d,entry,width,sides=7){
 span(g,q,0,entry-width*.5)
 span(g,q,entry+width*.5,w)
 if(sides&1)g.rect(q,.064,-d*.5,.128,d)
 if(sides&2)g.rect(q,w-.064,-d*.5,.128,d)
 if(sides&4)g.rect(q,w*.5,.063-d,w,.126)
}
export function casework(q,w,h,d,c=ivory,m=M.MAPLE,trim=c,base=0x716656){
 q.box(0,.071,0,w-.128,.136,d-.093,base,M.MATTE,31)
 q.box(0,h*.5+.035,0,w,h-.141,d,c,m,15)
 q.box(0,h-.038,0,w+.029,.076,d+.033,trim,m===M.MAPLE?M.PLANK:M.LIMESTONE,31)
}
export function desk(q,l,w,d,c,m,trim=mist,brand='',ink=black){
 casework(q,w,.941,d,c,m,trim)
 if(!l)return
 tablet(q,w*.171,0,.944,l)
 if(brand)sign(q,0,.527,d*.5+.013,w*.472,.166,brand,ink,'Sans',595,6)
 q.box(-w*.337,1.067,d*.17,.193,.249,.045,mist,M.MATTE)
 q.box(-w*.337,.974,d*.17,.193,.048,.121,brass,M.METAL)
 q.box(-w*.337,1.073,d*.17+.027,.142,.038,.01,ink,M.MATTE)
 if(l===2){
  let t=q.sub(-w*.171,0,.073,.941)
  t.box(0,.103,0,.283,.206,.144,0xe8ddce,M.FABRIC)
  t.box(0,.213,0,.25,.017,.118,0x837464,M.MATTE)
  for(let s of [-1,1]){
   t.pipe([s*.083,.213,.043],[s*.078,.324,.035],.009,black,M.MATTE,.009,5)
  }
  t.box(0,.332,.035,.171,.018,.018,black,M.MATTE)
  if(brand)sign(t,0,.109,.077,.221,.061,brand,ink,'Sans',594,5)
 }
}
export function globe(q,x,y,z,r,c,ceil,l){
 q.pole(x,z,y,ceil-y,.011,c,M.METAL,.011,5)
 q.pole(x,z,y+.619*r,r*.75,.141*r,c,M.METAL,.141*r,6)
 q.ball(x,y,z,r,glow,M.GLOW,r,r,l===2?9:6)
}
export function runway(q,l,u,v,x,X,h,n=5,c=ink){
 const f=q.sub((u+x)*.5,(v+X)*.5,Math.atan2(X-v,x-u))
 tracklights(f,0,0,h,hypot(X-v,x-u),n,l,c)
}
// A superellipse-like outline, formed of several overlapping rounded
// blocks. Plinths meet the signs and stock without coplanar top faces.
export function rounded(f,y,h,w,d,r,c,m=M.STONE,n=9){
 r=min(r,d*.483,w*.49)
 f.box(0,y+h*.5,0,w-r*2,h,d,c,m,51)
 f.box(0,y+h*.499,0,w,h-.009,d-r*2,c,m,60)
 for(let s of [-1,1])for(let t of [-1,1])f.pole(s*(w*.5-r),t*(d*.5-r),y,h-.003,r,c,m,r,n*2)
}
export function lampwell(q,x,y,z,w,h,depth,c,l){
 // A lit half round arch with its own jambs and reveal. Local z points
 // toward the observer. The backing remains at z=0.
 q=q.sub(x,z,0,y)
 const r=w/2
 q.arch(0,0,.006,w,h,c,M.MATTE,18)
 const p=(u,z)=>[cos(u)*r,h-r+sin(u)*r,z]
 for(let s of [-1,1]){
  q.box(r*s,(h-r)*.5,depth*.5,.063,h-r,depth,c,M.STUCCO,15)
  q.box(r*.988*s,(h-r)*.5,depth-.035,.021,h-r,.021,glow,M.GLOW,15)
 }
 for(let j=1;j<=18;j++){
  const a=(j-1)*pi/18,b=j*pi/18
  q.beam(p(a,depth*.5),p(b,depth*.5),.072,depth,c,M.STUCCO)
  if(l===2)q.beam(p(a,depth-.029),p(b,depth-.029),.035,.032,glow,M.GLOW)
 }
}
function knit(q,y,h,c,l,shape,kind){
 const w=.164+shape*.047
 let C=tint(c,.873),k=kind===1,skirt=kind===2
 let d=skirt?.11:.131
 q.box(0,y-h*.529,0,w*2,h*.899,d,c,M.FABRIC,31)
 q.box(0,y-h*.093,0,.226,.142,d,c,M.FABRIC)
 if(l===2){
  for(const s of [-1,1]){
   q.beam([.085*s,y-.047,0],[(w+.055)*s,y-.16,.003],.106,d,c,M.FABRIC)
   q.beam([(w+.058)*s,y-.144,-.002],[(w+.103)*s,y-(k?.337:h*.737),-.024],.12,d-.01,c,M.FABRIC)
  }
  if(skirt)q.box(0,y-h*.82,0,.575,.39,.165,C,M.FABRIC)
  else{
   q.box(0,y-h+.046,0,w*1.968,.069,d+.011,C,M.FABRIC,15)
   q.box(.019,y-h*.515,d*.528,.017,h*.748,.012,C,M.PLANK,15)
  }
 }
}
// Reflected shoulder rails have hangers at an irregular pitch. A short
// back wall benefits from varying garment lengths, spacing and hue.
export function rack(q,w,l,fabric=silk,kind=0,c=brass,h=1.77,back=false){
 const P=rng(q.x*.817+q.z*.419)
 q.box(0,h,0,w+.04,.036,.04,c,M.METAL)
 for(let s of [-1,1]){
  if(back)q.box(w*s*.451,h,-.144,.038,.039,.328,c,M.METAL)
  else{
   q.box(w*s*.485,h*.5,0,.038,h,.039,c,M.METAL,15)
   q.box(w*s*.485,.04,0,.066,.08,.52,c,M.METAL,31)
  }
 }
 if(!l)return
 const n=max(2,round(w/.209))
 for(let i=0;i<n;i++){
  const x=(i+.5)*w/n-w*.5
  let t=kind===3?P.pick([0,1,1,0,2]):kind
  const b=q.sub(x,P.b(-.028,.028),pi*.5+P.b(-.18,.32))
  const H=t===2?P.b(.939,1.177):t===1?P.b(.468,.728):P.b(.658,.834)
  const C=tint(fabric[Math.floor((i+.5)*fabric.length/n)],P.b(.86,1.082))
  b.box(0,h-.085,0,.014,.18,.021,oak,M.METAL,15)
  if(l===2)for(let s of [-1,1])b.beam([0,h-.117,0],[.203*s,h-.219,0],.032,.044,reed,M.MAPLE)
  knit(b,h-.143,H,C,l===2&&i%3!==1?l:1,P(),t===2&&H<.9?1:t)
 }
}
const oak=0xaf8a53
export function display(q,w,d,h,c,l,palette=silk,showcase=0,heavy=false){
 const f=q.sub(0,0,0,h)
 q.box(0,h-.041,0,w,.082,d,c,M.MAPLE)
 if(heavy)q.box(0,h*.441,0,w-.173,h*.882,d-.135,tint(c,.88),M.MAPLE)
 else{
  for(let s of [-1,1])for(let t of [-1,1])q.box(s*(w*.5-.078),h*.45,t*(d*.5-.062),.057,h*.89,.057,tint(c,.831),M.METAL,15)
  q.box(0,.134,0,w-.041,.049,d-.043,c,M.MAPLE,31)
 }
 if(!l)return
 let P=rng(q.x*.177+q.z),n=max(1,Math.floor(w/.494))
 for(let j=0;j<n;j++){
  let x=(j+.5)*w/n-w*.5,front=showcase&&j%3===1
  let p=f.sub(x,d*.197,P.b(-.044,.034))
  if(front)handbag(p,P.pick(palette),l,.988,j%2)
  else stack(p,P.pick(palette),l,P,l===2?2+j%4:1)
  const v=f.sub(x,-d*.249,P.b(-.112,.123))
  if(front||j===2)shoe(v,P.pick(palette),l,1,!front)
  else if(d>.722)stack(v,P.pick(palette),1,P,2)
 }
}
