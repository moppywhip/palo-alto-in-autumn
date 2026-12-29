// Metered bays and curved display fittings for the private promenades.
// Nothing here decides where a shop goes. Every tenant uses the same
// corners for the walkable polygon, the floor finish and the light bake.
import {M,ceil,hypot,tint,sin,cos,min,max} from '../palette.js'
import {point,along,site,local,footprint} from '../stanfordMall/axis.js'
import {soffitLamp,span,slab,wall,glow} from '../stanfordMall/shopfront.js'
import {lamp,fill,rounded,box} from '../stanfordMall/retail.js'
import {edge} from './leases.js'
import {entryPair} from '../stanfordMall/lease.js'
import {install,block} from './structures.js'
import {handbag,shoe,bottle,necklace,folded} from '../stanfordMall/merch.js'

export const paper=0xf5f2e9,bone=0xefe2ce,dust=0xbda68f,chalk=0xf1e9de
export const bronze=0x654b38,walnut=0x804626,nougat=0xc88b55,steel=0x454446
export const gold=0xcdac68,marble=0xe4d8c6
export const sides=[-1,1]
export const here=(f,x,z=0)=>local(...point(f,x,z))

export function pane(q,a,b,h,c=paper,z=0,y=0,d=.286,m=M.LIMESTONE){
 wall(q,a,b,y,h-y,c,m,d,z)
}
export function dado(f,a,b,maxH,c,l,step=1.529,foot=0,base=0,mat=M.TRAVERTINE){
 const n=ceil((b-a)/step),w=(b-a)/n
 pane(f,a,b,maxH,l?tint(c,.531):c,base-.018,foot,.215,mat)
 if(!l)return
 for(let j=0;j<n;j++){
  const x=a+(j+.5)*w
  f.box(x,(maxH+foot)*.5,base-.019,w-.009,maxH-foot,.039,c,mat,15)
  if(l>1)f.box(x+w*.5-.009,(maxH+foot)*.5,base-.004,.006,maxH-foot,.012,tint(c,.831),M.METAL,1)
 }
}
export function shopDoor(f,u,l,h=3.327,c=steel,z=-.166,s=gold,split=2.489){
 entryPair(f,l,u,h,c,z,s,true,split)
}
export function openRoof(frame,b,p,well,y,h,c,mat){
 const rings=[p,well].map(r=>footprint(frame,r))
 b.poly(rings,y+h+frame.y,c,mat)
 const k=b.vi,j=b.ii
 b.poly(rings,y+frame.y,c,mat)
 for(let i=4*k;i<b.vi*4;i+=4)b.n[i+1]=-126
 for(let i=j;i<b.ii;i+=3){
  const a=b.i[i];b.i[i]=b.i[i+2];b.i[i+2]=a
 }
}
export function shell(plan,u,{front=1,skip=[],height=4.595,well=null,ceiling=chalk,paving=M.TERRAZZO,finish=0xe1d2bc,scale=4.42,wallColor=paper,wallMat=M.STUCCO,rear,door=0,more={}}={}){
 const {q,p,path,entry,width}=u
 fill(plan,q,p,finish,paving,scale)
 plan.nav.push(g=>{
  for(let k=0;k<p.length;k++){
   const openings=k===u.main?[[entry,width,door]]:[]
   if(more[k])openings.push(...(Array.isArray(more[k][0])?more[k]:[more[k]]))
   if(!openings.length){
    g.wall(...point(q,...p[k]),...point(q,...p[(k+1)%p.length]),.124)
    continue
   }
   const e=edge(q,p,k)
   // The same facade can have a main door and several open garage bays.
   let start=0,recess=0
   for(let [x,d,z=0]of openings.sort((a,b)=>a[0]-b[0])){
    if(x-d/2>start)span(g,e,start,x-d/2,z,.17)
    start=max(start,x+d/2)
    recess=z
   }
   if(start<e.len)span(g,e,start,e.len,recess,.17)
  }
 })
 if(height){
  const xs=p.map(v=>v[0]),zs=p.map(v=>v[1])
  const x=(min(...xs)+max(...xs))/2,z=(min(...zs)+max(...zs))/2
  install(plan,q.sub(x,z),(f,t,l)=>{
   if(well)openRoof(q,f.b,p,well,height,.116,ceiling,M.MATTE)
   else slab(f,p.map(a=>[a[0]-x,a[1]-z]),height,.116,ceiling,M.MATTE)
  },null,max(...p.map(a=>hypot(a[0]-x,a[1]-z)))+.191)
 }
 for(let j=front;j<p.length;j++){
  if(skip.includes(j))continue
  const a=path[j],b=path[(j+1)%p.length],edge=along(site(null,.162),b,a)
  const w=edge.len
  install(plan,edge,(f,_,l)=>{
   if(rear&&rear(f,l,j,w))return
   f.box(0,(height+.132)/2,.096,w+.022,height+.133,.157,wallColor,wallMat)
   if(l)f.box(0,.066,.186,w,.133,.038,tint(wallColor,.647),M.MAPLE)
  },null,w/2+.491)
 }
}
export function furnishing(plan,u,x,z,a,w,d,fn,style,mask=true){
 const f=u.q.sub(x,z,a)
 if(mask){
  block(plan,f,w,d,.02)
  ;(plan.fittings??=[]).push({u,x,z,a,w,d})
 }
 const p={w,d,style}
 install(plan,f,(q,t,l)=>fn(q,l,t.w,t.d,t.style),p,hypot(w,d)*.5+.627)
 return f
}
export function lamps(plan,u,rows,h,r=.077,tone=0xb8ab96){
 for(let [x,z,X,Z,n]of rows){
  const e=along(u.q,[x,z],[X,Z])
  install(plan,e,(q,t,l)=>{
   for(let i=0;i<n;i++)soffitLamp(q,n===1?0:(i/(n-1)-.5)*e.len,h,0,l,tone,r)
  },null,e.len/2+.329)
  for(let j=0;j<n;j+=2)lamp(plan,e,n===1?0:(j/(n-1)-.5)*e.len,0,3.873,.868)
 }
}
export function visit(plan,u,people){
 for(let [x,z,a,k,c] of people)plan.stand(u.q.sub(x,z,a),k,c)
}
export function rug(f,w,d,base,rim=0xd8cbb8,k=0){
 f.flat(0,.004,0,w,d,rim,M.FABRIC)
 f.flat(0,.007,0,w-.155,d-.155,base,M.FABRIC)
 if(k===1)f.flat(0,.009,0,w-.279,d-.279,tint(base,1.088),M.FABRIC)
 if(k===2){
  for(let s of sides){
   for(let i=0;i<2;i++){
    f.flat(w*.5*s-s*(.268+i*.087),.011,0,.025,d-.543,rim,M.FABRIC)
    f.flat(0,.012,d*.5*s-s*(.268+i*.087),w-.543,.027,rim,M.FABRIC)
   }
  }
 }
}
export function sofa(p,l,w,d,[upholstery,leg,back=1,cushion=upholstery]){
 const h=back===2?1.372:1.038
 rounded(p,.032,.179,w-.188,d-.109,.136,leg,M.MAPLE,5)
 rounded(p,.179,.159,w-.057,d-.021,.121,tint(upholstery,.82),M.FABRIC,5)
 const n=ceil((w-.11)/1.16),pw=(w-.111)/n
 if(back)rounded(p.sub(0,.127-d*.5),.231,h-.293,w,.234,.114,upholstery,M.FABRIC,5)
 for(let j=0;j<n;j++){
  const t=p.sub((j+.5-n*.5)*pw,.051)
  rounded(t,.294,.184,pw-.016,d-.157,.115,cushion,M.FABRIC,5)
  if(l&&back)rounded(t.sub(0,.204-d*.5),.452,.444,pw-.042,.171,.07,tint(upholstery,1.029),M.FABRIC,5)
 }
 if(!l)return
 for(let s of sides)if(back)rounded(p.sub(s*(w*.5-.066),-.019),.295,.312,.148,d-.081,.07,upholstery,M.FABRIC,4)
}
export function stool(p,l,w,d,[cover,ring=bronze]){
 const r=w*.5
 p.pole(0,0,.003,.048,r*.879,ring,M.METAL,r*.912,14)
 p.pole(0,0,.043,.313,r*.826,tint(cover,.72),M.FABRIC,r*.913,13)
 p.pole(0,0,.354,.056,r*.943,ring,M.METAL,r*.938,17)
 p.pole(0,0,.397,.106,r,cover,M.FABRIC,r*.986,17)
}
export function sideTable(p,l,w,d,[c,leg=gold]){
 p.pole(0,0,.006,.044,w*.269,leg,M.METAL,w*.241,15)
 p.pole(0,0,.048,.461,.041,leg,M.METAL,.049,9)
 p.pole(0,0,.507,.051,w*.5,c,M.TRAVERTINE,w*.493,17)
 if(l===2){
  p.pole(0,0,.556,.108,.069,0xc1a78d,M.GLAZE,.042,8)
  for(let i=0;i<7;i++){
   let a=i*.91
   p.pipe([0,.625,0],[sin(a)*.069,.796,cos(a)*.069],.005,0x697543,M.PLA,.004,3)
   p.ball(sin(a)*.069,.794+sin(a*6.32)*.031,cos(a)*.069,.044,i%3?paper:0xffc1a1,M.PLA,.051,.044,5)
  }
 }
}
// The case backs, stone cheeks and narrow pool of light cast by the
// top rail sit at different depths. Merchandise faces out of the room.
export function cabinet(q,l,w,d,[wood,trim,tones,kind='bags',n=3,h=2.77,back=bone]){
 const v=d*.5
 q.box(0,h*.5,.023-v,w,h,.053,back,M.MAPLE)
 for(let s of sides)q.box((w*.5-.036)*s,h*.5,0,.072,h,d,wood,M.MAPLE)
 q.box(0,.196,0,w-.108,.392,d-.027,wood,M.MAPLE)
 q.box(0,h-.086,0,w-.109,.172,d,wood,M.MAPLE)
 let count=max(1,Math.floor((w-.118)/(kind==='bags'?.63:.521)))
 for(let j=0;j<n;j++){
  let y=.419+(h-.578)*j/n
  q.box(0,y,.003,w-.127,.043,d-.022,wood,M.LIMESTONE)
  if(l)q.box(0,y,v-.006,w-.154,.026,.019,trim,M.METAL)
  if(l)q.box(0,y+(h-.578)/n-.039,.051,w-.196,.019,.087,glow,M.GLOW)
  if(!l&&j>1)continue
  for(let a=0;a<count;a++){
   const x=(a-(count-1)*.5)*(w-.119)/count
   const k=(a*7+j*3+1)%tones.length
   const t=q.sub(x,.021,.088*sin(a*2.83+j),y+.022),c=tones[k]
   if(kind==='shoes')shoe(t.sub(0,.019,-.921),c,l,1.064,j%2)
   else if(kind==='jewel')necklace(t,c,l,.851)
   else if(kind==='perfume')for(let v of [-1,0,1])bottle(t.sub(v*.129,0),tones[(k+v+tones.length)%tones.length],l,.828,1)
   else if(kind==='folded')for(let i=0;i<3;i++)folded(t.sub(0,0,0,i*.084),0,0,c,l)
   else handbag(t,c,l,1.101,(j+a)%3)
  }
 }
}
