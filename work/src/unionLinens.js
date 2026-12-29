// Rolled napkins at the curb and folded stripes over the side plates.
// All dimensions here are in metres. Keep them in the same frames as
// the place settings so small details stay put when the tables rotate.
import {cos,sin,TAU,pi,M,tint} from './palette.js'
import {surface,atTable,cutlery,lathe} from './tableware.js'
import {tumbler} from './waterGlass.js'
import {glassWall} from './stemware.js'

const paper=0xf3ede0,rim=0xb8ab97,ink=0x70302e
function roll(t,l,dark){
 const n=l===2?23:10
 const a=dark?0x393638:paper
 const dye=dark?0x736d69:0x86463c
 // Open spiral at each end. The seam curls in toward the table.
 const point=(u,w,dr=0)=>{
  const t=TAU*(u*1.24-.235)
  const r=.0217+.00127*sin(w*10+u)+.00067*sin(2*t-w*6)+dr-.0042*u
  const x=w*.213-.106+.002*sin(t*2+w)+.004*(u-.5)
  return [x,.0195+sin(t)*r*.866+.0007*sin(t*4),cos(t)*r*1.116]
 }
 surface(t,n,l===2?12:4,(u,v)=>[...point(u,v),a],M.FABRIC,false)
 for(const s of [0,1]){
  const d=1-2*s
  for(const [v,w]of [[.071,.028],[.112,.009]]){
   surface(t,n,1,(u,k)=>[...point(u,s+d*(v+k*w),.00051),dye],M.FABRIC,false)
  }
  surface(t,n,l===2?7:2,(u,v)=>{
   const [x,y,z]=point(u,s)
   const k=.238+v*.762
   return [x+.005*d*(1-k),.0195+(y-.0195)*k,z*k,tint(a,.47+.447*v)]
  },M.FABRIC,false,s===0)
  if(l===2){
   // Follow the fabric into the end of the roll.
   surface(t,30,1,(u,v)=>{
    const w=1.19*u*TAU+.61,r=.004+.0117*u+.0014*v
    return [s*.213-.106+d*(.0022-.002*u),.019+.868*r*sin(w),r*cos(w),tint(a,v?.85:.573)]
   },M.FABRIC,false,s===0)
  }
 }
}
export function patioLinen(t,l){
 roll(t.sub(.005,.002,-.038),l,false)
 tumbler(t.sub(.144,-.084),l,false,.001,false)
}
function sidePlate(t,l,dark){
 const cream=0xefe6d6
 lathe(t,[[.001,.003],[.052,.001],[.058,.001],[.063,.003],[.084,.009],[.096,.014],
  [.101,.017,rim],[.1012,.018],[.1002,.019],[.096,.019],[.084,.014],[.064,.007],[.001,.007]],
  dark?0xddd3c0:cream,M.GLAZE,l===2?34:16)
 if(l===2)lathe(t,[[.0973,.01891],[.0959,.01885]],rim,M.MATTE,34)
}
export function linenPlace(f,l,dark=true){
 sidePlate(f,l,dark)
 const t=f.sub(-.011,.004,-1.352,.0115)
 const glass=f.sub(.131,-.128)
 tumbler(glass,l,false,.001,false)
 if(dark){
  roll(t,l,true)
  t.pipe([-.025,.019,0],[.019,.019,0],.0248,0x544235,M.MATTE,.0245,16)
  if(l===2){
   t.pipe([-.021,.019,0],[-.019,.019,0],.0253,0x292325,M.MATTE,.0253,16)
   const w=t.sub(-.012,0,-pi/2,.01)
   atTable(w,p=>cutlery(p,false,false,1))
  }
  return
 }
 // The glazes turn up at the edge so the folded fabric rises with it.
 const pt=(u,v,dy=0)=>{
  const a=v*10.91+u*3.651,x=(u-.5)*.198+.0028*cos(a*.61),z=(v-.5)*.091+.005*sin(x*20+.54)
  const d=(x*x+z*z)*90
  const y=.0034+.0143*d*d+.0019*sin(a+v)+.001*cos(2.18*a-.2)+dy
  return [x,y,z]
 }
 for(let i=0;i<(l===2?3:1);i++){
  surface(t,l===2?14:6,l===2?9:3,(u,v)=>{
   const [x,y,z]=pt(u,v,.00178*i)
   return [x+.00164*i,y,z+.0013*i,tint(paper,.917+.039*i)]
  },M.FABRIC,false)
 }
 for(let s of [0,1])for(let [x,w]of [[.093,.026],[.141,.009]]){
  surface(t,1,10,(u,v)=>{
   const [X,y,z]=pt(s+(1-2*s)*(x+w*u),v,l===2?.00452:.00074)
   return [X+.0028,y,z+.0024,ink]
  },M.FABRIC,false,s===1)
 }
 if(l===2){
  // Show the knife tip and the prongs at the far hem.
  for(let i=0;i<4;i++)t.pipe([.078,.016,-.024+.0044*i],[.128,.02,-.024+.0044*i],.00158,0xb5afa4,M.CHROME,.00076,5)
  t.pipe([-.12,.018,.019],[-.085,.011,.019],.0046,0xb8b6aa,M.CHROME,.004,7)
 }
}

const silver=0xc7bab0,flame=-107
export function votive(t,l){
 const n=l===2?26:11
 // Thick, open glass with a small pool of warm wax just below the lip.
 lathe(t,[[.019,.001],[.029,.001],[.031,.002],[.033,.006],[.0338,.011]],glassWall(6.3),78,n)
 lathe(t,[[.031,.002],[.03255,.0032]],silver,M.CHROME,n)
 lathe(t,[[.0338,.011],[.0356,.053],[.0352,.0554],[.0342,.0567],[.032,.0564],[.031,.0554]],glassWall(3.55),78,n)
 lathe(t,[[.0354,.0546],[.0349,.0559],[.0338,.0569],[.0326,.0568]],silver,M.CHROME,n)
 lathe(t,[[.031,.005],[.0317,.018],[.0322,.035],[.032,.041],[.031,.044],[.028,.0425],
  [.023,.0422],[.016,.041,0xffcc70],[.012,.0401,0xf4a344],[.001,.0397,0xb9520e]],0xffe4ad,M.GLAZE,n)
 lathe(t,[[.004,.0399],[.015,.04124],[.018,.04157]],0xfbc874,M.GLAZE,n)
 t.pipe([0,.04,0],[.0016,.047,-.0008],.0011,0x441f0b,M.MATTE,.00083,6)
 // The vertex shader follows the curved tip of the flame. Keep the
 // root fixed at the wick and store height above it in the second UV.
 const b=t.b,first=b.vi
 const profile=[[.0014,0,0x856aaf],[.0032,.0032,0xd57621],[.00485,.0084,0xffc357],
  [.0038,.013,0xffedaf],[.0018,.0199,0xffd573],[.00021,.0253,0xff9c39]]
 surface(t,l===2?11:7,profile.length-1,(u,v,j)=>{
  const [r,h,c]=profile[j]
  return [.0017+r*cos(u*TAU)+.0023*v*v,.045+h,r*sin(u*TAU)-.0008,c]
 },flame)
 for(let j=first;j<b.vi;j++){
  const k=j*5
  b.v[k+3]=10*sin(t.x*35+t.z*29)
  b.v[k+4]=(b.v[k+1]-t.y-.045)/.0253
 }
}
