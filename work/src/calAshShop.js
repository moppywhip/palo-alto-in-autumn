// Street-side sign cabinets, awning shops and the narrow view from a
// display window into a furnished shop. Each address sets its own bays.
import {M,pi,TAU,sin,cos,rng,tint,abs} from './palette.js'
import {sign,textFit,pic} from './atlas.js'
import {sash,ink,aluminum,cedar,enamel} from './calAshMasonry.js'
import {glass,glazing,entry,room} from './display.js'

// Use separate jambs and head flashings at the setback. By convention
// z = 0 is the outer face of the pilasters and +z points to the viewer.
export function bay(q,l,w,top,d,c,trim,sill,doorWidth,side=1,n=2,transom=2.489,address='',mat=M.STUCCO){
 const a=q.sub(0,-d),h=top-.149
 for(let s of [-1,1])q.box(s*(w/2-.029),.148+h/2,-d/2,.058,h,d,c,mat,s===1?9:5)
 q.box(0,top+.037,-d/2,w,.077,d,c,mat,33)
 q.box(0,.112,-d/2,w,.092,d+.008,0xb9a994,M.CONCRETE,17)
 if(!l){
  a.front(0,top/2+.08,.01,w,top-.16,0x526267,M.GLASS)
  return a
 }
 const u=w-doorWidth-.133,wd=doorWidth
 const shop=(x,v,k)=>{
  if(v<.116)return
  if(sill>.188)a.box(x,sill*.5,.02,v,sill,.19,c,mat,29)
  glazing(a,x,v,sill,top,k,trim,l,0,transom,.048,.435)
  if(sill>.188)a.box(x,sill-.031,.083,v+.04,.074,.186,tint(c,.934),M.STONE,29)
 }
 if(!side){
  for(let s of [-1,1])shop(s*(wd/2+u/4+.029),u/2-.015,n)
 }else shop(-wd*.5*side,u-.019,n)
 if(wd)entry(a,side*u*.5,0,wd-.038,top,trim,l,address,wd>1.673,transom,.157)
 return a
}
export function curveHood(q,l,x,y,w,z,d,h,c,label='',font='Sans',color=enamel){
 const f=q.sub(x,z),n=l===2?8:4
 let front=y-h
 const pt=(u,j)=>f.p(u,y-h*(1-cos(j*pi/(2*n))),d*sin(j*pi/(2*n)))
 for(let i=0;i<n;i++){
  f.b.quad(pt(-w/2,i+1),pt(w/2,i+1),pt(w/2,i),pt(-w/2,i),tint(c,1-i*.008),M.MATTE)
  for(let s of [-1,1]){
   const x=s*w/2,y=front-.203
   f.b.tri(f.p(x,front,0),pt(x,i),pt(x,i+1),tint(c,.763),M.FABRIC)
   if(!i){
    const a=f.sub(x,d/2,-s*pi/2)
    a.front(0,y+.102,0,d,.206,c,M.FABRIC)
   }
  }
 }
 f.front(0,front-.109,d,w,.218,c,M.FABRIC)
 f.box(0,front-.21,d,w+.019,.027,.039,ink,M.METAL,47)
 if(l&&label){
  if(label.length>12){
   const art=pic('Cal valance '+label,536,42,(g,W,H)=>textFit(g,label,W/2,H/2,W*.968,H*.924,font,600,'#fff',1))
   f.front(0,front+.037,d+.025,w*.873,.379,color,M.SIGN,art)
  }else sign(f,0,front-.009,d+.024,Math.min(w*.873,label.length*.301),.269,label,color,font,660,2,false,true)
 }
}
export function edgeLights(q,l,x,z,y,w,n,c=0xffefd1){
 if(!l)return
 q.box(x,y,z,w,.039,.055,ink,M.METAL,47)
 for(let i=0;i<n;i++){
  const u=x+w*((i+.5)/n-.5)
  q.box(u,y-.097,z,.093,.139,.106,sash,M.METAL,47)
  q.box(u,y-.18,z+.016,.082,.035,.074,c,M.GLOW,47)
 }
}
// A set of small painted labels indicates actual bottles or books at
// the back of the shop. Keep text for full-sized signs on the street.
export function shelves(q,l,w,h,rows,mode='book',seed=0){
 const paper=mode==='book',m=mode==='wine',depth=paper?.328:.432
 const c=m?0x574434:paper?0x94714d:0xc6bba4
 const step=h/rows
 q.box(0,.15+h/2,0,w-.026,h,.124,tint(c,.537),M.PLANK,29)
 for(let i=0;i<=rows;i++)q.box(0,.168+i*step,.157,w,.048,depth,c,m||paper?M.PLANK:M.METAL,31)
 if(l<2)return
 const r=rng(seed),n=Math.floor(w/(m?.19:paper?.089:.151)),a=w/n
 const colors=m?[0x352923,0x593a34,0x394333,0x4f4923]:[0xa64a3e,0x8d8e5e,0xe1ab4f,0x647995,0x85523b,0x6d5549,0x384e63,0x767f7d,0xebd9c0]
 for(let k=0;k<rows;k++)for(let i=0;i<n;i++){
  const x=(i+.5)*a-w/2,y=.192+k*step,b=r.b(.577,.879)*step,c=r.pick(colors),z=.045+depth*.591
  if(m){
   q.box(x,y+b*.333,z,.089,b*.669,.084,c,M.GLASS,29)
   q.box(x,y+b*.831,z,.042,b*.333,.04,c,M.GLASS,29)
   q.front(x,y+b*.333,z+.046,.081,.096,r.pick([enamel,0xb8a378,0x763b35]),M.MATTE)
  }else{
   q.box(x,y+b*.5,z,a*.867,b,.136,c,M.MATTE,17)
   q.front(x,y+b*.643,z+.069,a*.631,.027,enamel)
  }
 }
}
export function pendant(q,x,z,ceiling,base,c,shade=.183){
 q.pole(x,z,base+.136,ceiling-base-.137,.011,sash,M.METAL,.011,5,false)
 q.pole(x,z,base,.224,shade,c,M.METAL,shade*.417,7,'end')
 q.pole(x,z,base-.023,.034,shade*.893,0xffdb9d,M.GLOW,shade*.885,7)
}
export function counterSign(q,l,x,y,z,w,h,words,bg,fg=enamel,font='Sans',weight=620,tracking=2){
 q.box(x,y,z,w,h,.093,bg,M.METAL,29)
 if(!l)return
 sign(q,x,y,z+.052,w*.938,h*.72,words,fg,font,weight,tracking,false,true)
}
export function chalk(f,l,label,lines,c=cedar){
 const w=.583
 for(let side of [0,pi]){
  const q=f.sub(0,0,side)
  q.beam([0,.147,.249],[0,1.117,.018],.067,w,c,M.PLANK)
  q.beam([0,.229,.266],[0,1.076,.064],.01,w-.085,0x293431,M.MATTE)
  for(let s of [-1,1])q.beam([s*w/2,.001,.277],[s*w/2,1.12,.043],.061,.068,c,M.PLANK)
  if(l===2){
   const uv=pic('cal chalk '+label,128,224,(g,w,h)=>{
    textFit(g,label,w/2,h*.177,114,31,'Script',500,'#f2d897')
    g.fillStyle='#deddb8'
    g.fillRect(15,h*.307,w-30,1.5)
    for(let [i,t]of lines.entries())textFit(g,t,w/2,h*(.421+i*.167),112,27,'Serif',500,'#ededda')
   })
   q.b.quad(q.p(-.227,.236,.279),q.p(.227,.236,.279),q.p(.227,1.066,.081),q.p(-.227,1.066,.081),enamel,M.SIGN,null,uv)
  }
 }
}
// Flat canvas rather than the quarter-round awnings over the offices.
// Lift the letters a few millimetres off the inclined front panel.
export function slope(q,l,w,h,d,r,c,label='',color=enamel,font='Sans',height=.268,valance=.171){
 const a=w*.5,b=h-r
 q.b.quad(q.p(-a,b,d),q.p(a,b,d),q.p(a,h,0),q.p(-a,h,0),c,M.MATTE)
 q.front(0,b-valance/2,d,w,valance,tint(c,.887),M.FABRIC)
 for(let s of [-1,1]){
  const x=s*a
  q.b.tri(q.p(x,h,0),q.p(x,b,d),q.p(x,b,0),tint(c,.834),M.FABRIC)
  q.sub(x,d/2,s*pi/2).front(0,b-valance/2,0,d,valance,tint(c,.671),M.FABRIC)
 }
 if(!l)return
 q.pipe([-a,b-valance,d],[a,b-valance,d],.013,ink,M.METAL,.013,6,false)
 for(let s of [-1,1])q.pipe([s*a,b-.033,0],[s*a,b-.033,d],.014,sash,M.METAL,.014,6,false)
 if(!label)return
 const text=pic('Cal awning '+label,398,Array.isArray(label)?101:59,(g,w,h)=>{
  if(Array.isArray(label)){
   textFit(g,label[0],w*.412,h*.212,w*.443,h*.311,font,700,'#fff',4)
   textFit(g,label[1],w*.486,h*.671,w*.862,h*.501,font,800,'#fff',4)
  }else textFit(g,label,w/2,h/2,w*.981,h*.938,font,750,'#fff',2)
 })
 const l0=.589-height*.52/Math.hypot(r,d),l1=1.178-l0
 const p=(s,t)=>q.p(s*a*.873,h-r*t+.009,t*d+.013)
 q.b.quad(p(-1,l1),p(1,l1),p(1,l0),p(-1,l0),color,M.SIGN,null,text)
}
