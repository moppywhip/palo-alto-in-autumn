// 2600 El Camino Real. The bronze mullions and paired vertical shades
// are in front of the glass. Most conspicuous from the approach at Grant
// are the slices of daylight between the blades of the horizontal shades.
import {M,pi,rng,mix} from './palette.js'
import {span,ring,perimeter} from './willowApproachCraft.js'
import {glass} from './display.js'

export const snow=0xe9e9e4,limestone=0xe4d3be,bronze=0x333037,brass=0x8e5b37
export const pale=0xd9d8d0,teak=0x895233,champagne=0xb5ad9d,daylight=0xffedc4
export const level=4.054,third=7.639,terrace=11.382,roof=15.139
export const facade=(f,u,z,Z)=>span(f,u,Z,u,z)
export const rear=(f,u,z,Z)=>span(f,u,z,u,Z)
export const northFace=(f,z,u,U)=>span(f,U,z,u,z)
export const southFace=(f,z,u,U)=>span(f,u,z,U,z)

// White folded metal cassette faces. Dimensions given to the edge of
// the lip. The wood lining is visible even when looking up from below.
export function seams(q,l,b,t,w=q.len,z=.004,n=Math.max(1,Math.round(w/1.586))){
 if(!l)return
 for(let i=1;i<n;i++)q.front(w*(i/n-.5),(b+t)/2,z,.014,t-b,0x797572,M.MATTE)
 const ny=Math.max(1,Math.round((t-b)/.783))
 for(let i=1;i<ny;i++)q.front(0,mix(b,t,i/ny),z+.003,w,.012,0x77716d,M.MATTE)
}
export function cap(f,l,plan,b,t,face=snow,under=teak,top=0xb6afa2){
 const p=ring(f,plan)
 f.b.poly([p],t,top,M.AGGREGATE)
 // A reversed face carries the soffit material and casts an independent
 // shadow. Use the exterior orientation for walls around a concave plan.
 const pairs=[]
 for(let i=0;i<plan.length;i+=2)pairs.push([plan[i],plan[i+1]])
 const A=pairs.reduce((r,[u,v],j)=>{
  const [x,z]=pairs[(j+1)%pairs.length]
  return r+u*z-x*v
 },0)
 perimeter(f,A>0?pairs.reverse().flat():plan,q=>{
  q.front(0,(t+b)*.5,0,q.len,t-b,face,face===limestone?M.TRAVERTINE:M.METAL)
  if(face===snow)seams(q,l,b,t)
 })
 const n=f.b.ii,k=f.b.vi
 f.b.poly([p],b,under,under===teak?M.PLANK:M.METAL)
 for(let i=n;i<f.b.ii;i+=3){
  const a=f.b.i[i];f.b.i[i]=f.b.i[i+2];f.b.i[i+2]=a
 }
 for(let i=k;i<f.b.vi;i++)f.b.n[i*4+1]=-126
}
export function strip(q,l,x,y,z,d,bright=daylight){
 if(!l)return
 q.box(x,y-.012,z,.126,.044,d+.073,champagne,M.METAL,47)
 q.box(x,y-.034,z,.094,.016,d,bright,M.GLOW,47)
}
export function trim(q,l,b,t,d=.529,c=snow){
 q.box(0,(b+t)/2,-d/2,q.len,t-b,d,c,c===limestone?M.TRAVERTINE:M.METAL)
 if(c===snow)seams(q,l,b,t)
}
export function shade(q,l,y,n){
 const w=q.len
 q.box(0,y,.173,w,.318,.413,bronze,M.METAL,51)
 if(!l)return
 for(let j=0;j<4;j++)q.box(0,y-.228+j*.146,.476,w+.036,.031,.536,bronze,M.METAL,61)
 for(let j=0;j<=n;j++){
  const x=w*(j/n-.5)
  q.box(x,y,.315,.057,.501,.789,0x2b2b2e,M.METAL)
 }
}
export function fins(q,l,b,t,n,ends=false){
 for(let j=ends?0:1;j<(ends?n+1:n);j++){
  const x=(q.len-.087)*(j/n-.5)
  q.box(x,(b+t)/2,.259,.116,t-b,.589,bronze,M.METAL,61)
  if(l)for(let s of [-1,1]){
   q.box(x+s*.061,(b+t)/2,.486,.017,t-b-.015,.376,0x29262a,M.METAL)
   q.front(x+s*.06,(b+t)/2,.679,.017,t-b-.018,0x766753,M.METAL)
  }
 }
}
export function curtain(q,l,b,t,n,plain=false){
 const lip=.008*q.u+.004*q.v
 b+=lip;t+=lip
 const w=q.len,h=t-b,y=(t+b)/2,r=rng(Math.round(q.x*108+q.z*811))
 if(l){
  glass(q,0,w,b,t,0,plain?.407:.532)
  q.front(0,y,-1.715,w,h+.185,0x6d6966,M.STUCCO)
  for(let s of [-1,1])q.sub(w*s/2,-.875,s*pi/2).front(0,y,0,1.752,h+.134,0x605955,M.MATTE)
  q.box(0,b+.055,-.865,w-.062,.117,1.701,0xb4aa95,M.FABRIC,16)
  q.box(0,t-.039,-.868,w-.065,.081,1.705,0xd2cbbc,M.STUCCO,32)
  for(let j=0;j<n;j++){
   const pane=w/n,x=pane*(j+.5)-w/2
   const blind=r()<.67
   if(blind){
    const d=h*(.21+.723*r())
    q.front(x,t-d/2,-.211,pane-.033,d,r.pick([0x89979a,0xa6b1ae,0x90999d]),M.FABRIC)
    q.front(x,t-d,-.197,pane-.039,.029,bronze,M.METAL)
   }else{
    q.box(x,t-.124,-.839,pane*.647,.068,.232,0xffedca,M.GLOW,47)
    if(l===2)q.front(x,b+.627,-1.091,pane*.886,1.154,0x766c60,M.PLANK)
   }
   if(j%3===0)q.box(x+pane/2,y,-.927,.047,h,1.526,0x81766a,M.MATTE,15)
  }
 }else q.front(0,y,0,w,h,0x697d83,M.GLASS)
 q.front(0,b+.387,.008,w-.019,.756,plain?0x5d7075:0x78909a,M.GLASS)
 for(let i=0;i<=n;i++){
  const x=(i/n-.5)*w
  q.box(x,y,.016,.051,h-.013,.107,bronze,M.METAL,15)
 }
 q.box(0,b+.771,.034,w-.052,.067,.111,bronze,M.METAL,51)
 q.box(0,t-.062,.036,w-.072,.131,.12,bronze,M.METAL,51)
}
export function glassRail(q,l,y){
 const w=q.len,n=Math.round(w/1.406)
 if(l)glass(q,0,w,y,y+1.034,0,.635)
 else q.front(0,y+.52,0,w,1.04,0x88a7ac,M.GLASS)
 q.box(0,y+1.059,0,w+.021,.048,.074,pale,M.METAL)
 q.box(0,y+.058,0,w+.035,.13,.133,bronze,M.METAL)
 if(l)for(let j=1;j<n;j++)q.front(w*(j/n-.5),y+.555,.009,.015,.956,0x989e9c,M.MATTE)
}
