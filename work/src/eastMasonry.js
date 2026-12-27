// Details shared by the adjoining University and Kipling building surveys.
// A local frame is set on the street wall. Negative z goes into the shop.
import {M,pi,TAU,sin,cos,rng,clamp,min,max,ceil,round,abs,tint,cream} from './palette.js'
import {Frame,unit,edge,scales} from './mesh.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,bronze,paper,silver,pane,reveal} from './millwork.js'
import {glazing,entry,room} from './display.js'
import {chair} from './props.js'
import {bush} from './garden.js'

export const plaster=0xeddcbf,espresso=0x3a2b24,lead=0x373934,ivory=0xf5efe1
export const sides=[-1,1]
export const side=(b,r,edgeIndex=r[5])=>{
 const e=edge(r[4],edgeIndex)
 const f=new Frame(b,e.x,e.z,e.a)
 f.len=e.w
 return f
}

export function wall(f,left,right,b,t,c,m=M.STUCCO,z=0){
 if(!(right>left&&t>b))return
 // Keep the plaster grain and the rise from sidewalk shade continuous
 // across lintels, jambs and successive storeys.
 let s=scales[m]||1,A=.78+.214*clamp(b/5.41),B=.78+.214*clamp(t/5.41)
 f.front((left+right)/2,(b+t)/2,z,right-left,t-b,c,m,[left/s,b/s,right/s,t/s],[A,A,B,B])
}

// Divide a street wall into actual reveals instead of attaching windows
// in front of a continuous plane. Returns are in aperture coordinates.
export function openings(f,w,b,t,c,m,cuts,depth=.168){
 let v=[],u=0
 for(const [left,right,sill=b,lintel=t,d=depth] of cuts){
  wall(f,u,left,b,t,c,m)
  wall(f,left,right,b,sill,c,m)
  wall(f,left,right,lintel,t,c,m)
  const q=reveal(f,(left+right)/2,right-left,sill,lintel,d,c,m)
  q.w=right-left
  q.s=sill
  q.h=lintel
  v.push(q)
  u=right
 }
 wall(f,u,w,b,t,c,m)
 return v
}

// A segmental or semicircular brick opening. Front spandrel, curved soffit,
// inside jambs, shaded sill and individually coloured edge stones.
export function vault(f,l,x,w,sill,spring,rise,top,d,color,m=M.STUCCO,trim=0,band=.124){
 const n=l===2?22:l?13:8,R=rng(x+w+rise)
 const q=f.sub(x,0)
 function p(i,rad,z){
  let a=pi*i/n
  return q.p((w*.5+rad)*cos(a),spring+(rise+rad)*sin(a),z)
 }
 for(let i=0;i<n;i++){
  let a=p(i,0,0),B=p(i+1,0,0),X=[a[0],top,a[2]],Y=[B[0],top,B[2]]
  const span=[w/2*(1+cos(pi*(i+1)/n)),w/2*(1+cos(pi*i/n))]
  f.b.quad(B,a,X,Y,color,m,[-q.v,0,q.u],[span[0]/2,(B[1]-spring)/2,span[1]/2,(top-spring)/2])
  const angle=(i+.5)*pi/n
  f.b.quad(a,B,p(i+1,0,-d),p(i,0,-d),tint(color,.816),m,unit(-q.u*cos(angle),-sin(angle),-q.v*cos(angle)),null,[.98,.98,.749,.76])
  if(trim){
   let t=l===2?.028:0
   q.b.quad(p(i+t,0,.029),p(i+t,band,.029),p(i+1-t,band,.029),p(i+1-t,0,.029),tint(trim,R.b(.93,1.088)),m)
  }
 }
 for(let s of sides)q.sub(s*w/2,-d/2,s*pi/2).front(0,(sill+spring)/2,0,d,spring-sill,color,m,null,[.65,.61,.82,.76])
 q.flat(0,sill,-d/2,w,d,tint(color,.87),M.CONCRETE)
 return q.sub(0,-d)
}

// Raised lettering casts a small back shadow where the cut metal letters
// stand out from the fascia. Keep the same printing in all detail levels.
export function letters(f,x,y,z,w,h,text,c,font='Sans',weight=684,space=4,lit=false){
 const args=[w,h,text]
 sign(f,x+.014,y-.023,z,...args,0x362e2b,font,weight,space,false,true)
 sign(f,x,y,z+.032,...args,c,font,weight,space,lit,true)
}

export function crown(f,w,y,color,projection=.128){
 for(let [dy,h,k,s] of [[-.18,.092,.62,.759],[-.07,.162,.85,1],[.038,.062,1.12,1.08]])
  f.box(w/2,y+dy,-.013,w+.008,h,k*projection*2,tint(color,s),M.STONE)
}

export function frameWindow(f,x,y,w,h,c,l,n=2,glass=0x999895,bar=0,z=0){
 const depth=l?.103:.01
 f.front(x,y,z+.007,w+.092,h+.082,tint(c,.46))
 const q=f.sub(x,z+.013)
 q.front(0,y,0,w,h,glass,M.WINDOW,[0,0,1,1])
 if(!l)return
 for(let i=0;i<=n;i++)q.box((i/n-.5)*w,y,.03,i===0||i===n?.075:.041,h,depth,c,M.METAL,29)
 for(let y0 of [y+h/2,y-h/2,bar])if(y0)q.box(0,y0,.034,w+.081,.081,depth+.014,c,M.METAL,29)
 q.box(0,y-h/2-.084,.027,w+.246,.107,.282,0xcebeaa,M.STONE)
}

export function grille(f,x,y,z,w,h,c,l){
 const q=f.sub(x,z)
 q.front(0,y,0,w,h,0x313435)
 if(!l)return
 const n=ceil(h/(l===2?.074:.149))
 for(let i=0;i<n;i++)q.box(0,y+((i+.5)/n-.5)*h,.019,w,h/n*.56,.055,i%2?tint(c,.95):c,M.METAL,17)
 for(let s of sides)q.box(s*w/2,y,.018,.041,h+.041,.067,c,M.METAL)
}

export function balcony(f,l,x,y,w,d,c=iron,h=.942,shelf=true){
 let q=f.sub(x,0)
 if(shelf)q.box(0,y-.039,d/2-.025,w+.17,.112,d+.112,0xd6c4ad,M.STONE)
 for(let i of [.104,h]){
  q.box(0,y+i,d,w+.048,.044,.048,c,M.METAL)
  for(let s of sides)q.box(s*w/2,y+i,d/2,.04,.041,d,c,M.METAL)
 }
 for(let i=0,n=l?ceil(w/.134):4;i<=n;i++){
  const u=w*(i/n-.5)
  q.box(u,y+h/2,d,i===0||i===n?.042:.025,h,.032,c,M.METAL,15)
  if(l===2&&i%2)q.box(u,y+.45*h,d,.046,.113,.052,tint(c,1.236),M.METAL)
 }
 if(!l)return
 for(let s of sides){
  const X=s*w/2
  for(let j=.112;j<d-.054;j+=.136)q.box(X,y+h/2,j,.022,h,.022,c,M.METAL,15)
  if(shelf)q.beam([X*.817,y-.43,0],[X*.817,y-.079,d*.77],.054,.046,c,M.METAL)
 }
}

export function ceilingLamp(f,x,t,z,dia=.363,len=.566,c=0xecd6ab){
 f.pole(x,z,t-len,len,.009,iron,M.METAL,.009,5)
 f.pole(x,z,t-len-.257,.26,dia/2,c,M.GLOW,dia*.32,10)
 for(let y of [t-len-.26,t-len-.027])f.pole(x,z,y,.034,dia*(y<t-len-.15?.51:.356),iron,M.METAL,dia*(y<t-len-.15?.51:.356),10)
}

export function twoTop(q,l,wood,table,food=true){
 if(!l)return
 q.pole(0,0,.003,.044,.211,iron,M.METAL,.18,9)
 q.pole(0,0,.01,.73,.037,iron,M.METAL,.036,7)
 q.pole(0,0,.729,.057,.345,table,M.STONE,.345,13)
 for(let s of sides){
  chair(q.sub(s*.56,.027,s*pi*.5),l,wood,iron)
  if(l===2&&food){
   let v=q.sub(s*.156,s*.067)
   v.pole(0,0,.79,.02,.117,ivory,M.STUCCO,.123,10)
   v.pole(0,0,.81,.071,.044,paper,M.STUCCO,.051,8)
   v.pole(0,0,.88,.005,.046,0x562a1c,M.STUCCO,.045,9)
   v.ball(s*.054,.85,0,.013,ivory,0,.024,.009,5)
   for(let k of [0,.023])v.box(-s*.047,.792,s*(.147+k),.155,.012,.011,0xab7c4a,M.PLANK)
  }
 }
}

export function planter(q,l,w,h=.645,d=.466,c=0x784f31,bloom=0){
 const R=rng(q.x+q.z)
 q.box(0,h/2,0,w,h,d,c,M.PLANK,31)
 q.box(0,h,.002,w-.042,.021,d-.042,0x3a2c25,M.SOIL)
 for(let y of [.08,h-.047])q.box(0,y,0,w+.043,.077,d+.043,tint(c,1.163),M.PLANK,31)
 if(l===2)for(let i=0,n=round(w/.113);i<n;i++){
  const x=w*((i+.5)/n-.5)
  q.box(x,h*.5,d*.5,w/n-.009,h-.044,.023,tint(c,R.b(.823,1.137)),M.PLANK,29)
 }
 if(l)for(let i=0,n=round(w/.358);i<n;i++){
  let x=w*((i+.5)/n-.5)
  bush(q,x,h-.05,0,d*R.b(.48,.69),R.b(.36,.72),R.pick([0x577438,0x71833e,0x475525,0x8c9a39]),R,l,bloom)
 }
}
