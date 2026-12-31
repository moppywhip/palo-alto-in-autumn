// Two small wings on Staunton Court. The central staircase is exposed
// to the street between a pair of timber screens and metal balconies.
import {pi,M,rng,tint} from './palette.js'
import {pane,service,downpipe} from './calAshMasonry.js'
import {ash,site,apron,wall} from './calAshPlan.js'
import {span,facet,skirt} from './willowApproachCraft.js'
import {bush,tuft} from './garden.js'
import {groveFrame,porcelain,bronze,base} from './calOxfordTerracePlan.js'
import {reveal,fullWall,sconce} from './calOxfordTerraceGlass.js'

const lot=groveFrame(ash(null)),p=apron()
const center=10.715,gap=.853,h=6.116
const footing=.153,top=3.102,run=4.789,start=.647,landing=start+run
const timber=0x4b4136,iron=0x393634,wood=0xb4804c,wallPaint=0xebded0
const floor=0xbcada1
const stair=f=>f.sub(0,center,pi/2)
const here=stair(lot)
p.put(lot,[-1.52,-.459,15.607,-.463,15.611,21.427,-1.873,21.438,-1.551,15.337],footing,floor,M.CONCRETE)
function grade(x,z){
 const dx=x-here.x,dz=z-here.z
 const u=dx*here.u+dz*here.v,d=dx*here.v-dz*here.u
 if(Math.abs(u)<gap&&d>start&&d<landing+1.658)
  return footing+Math.min(1,(d-start)/run)*(top-footing)
 return p.grade(x,z)
}
function steps(q,l,g){
 const w=gap*2,finish=landing+1.546
 if(g){
  for(let s of [-1,1])wall(g,q,s*gap,-start,s*gap,-finish,.06)
  wall(g,q,-gap,-finish,gap,-finish,.108)
  return
 }
 const n=18,step=(top-footing)/n,d=run/n
 for(let j=0;j<n;j++){
  const y=footing+(j+1)*step,z=-start-(j+.5)*d
  q.box(0,y-step/2,z,w,step,d,floor,M.CONCRETE,17)
  if(l)q.box(0,y-.015,z+d*.5,w-.061,.038,.034,0x968770,M.STONE,29)
 }
 q.box(0,top-.079,-landing-.795,w,.157,1.601,floor,M.CONCRETE,17)
 q.box(0,3.124,-finish-.086,w+.172,h,.147,0xc8b7a0,M.STUCCO,1)
 for(let s of [-1,1]){
  const x=gap*s
  q.box(x,3.146,-3.789,.106,5.96,6.452,0xe0ceb6,M.STUCCO,12)
  const t=q.sub(x,-landing-.785,s<0?-pi/2:pi/2,top-.088)
  service(t,l,0,.092,0x75614e,1.003,2.037)
  q.pipe([.754*s,footing+.919,-start],[.754*s,top+.919,-landing],.028,iron,M.METAL,.029,6)
  if(l)for(let a of [0,.313,.674,.978]){
   const r=q.sub(.756*s,-start-a*run,0,footing+a*(top-footing))
   r.pipe([0,.932,0],[s*.108,.811,0],.016,iron,M.METAL,.017,5,false)
  }
 }
 if(l)q.box(0,4.785,-finish+.063,.278,.311,.161,0xffe9c7,M.GLOW)
}
function fence(q,l,w,y=0,narrow=false){
 const t=q.sub(0,0,0,y),n=Math.max(3,Math.ceil(w/(l?.154:.521)))
 const high=narrow?.914:1.072
 t.box(0,high,0,w+.011,.041,.059,iron,M.METAL)
 t.box(0,.134,0,w,.037,.048,iron,M.METAL)
 for(let i=0;i<=n;i++){
  const edge=i===0||i===n,d=edge?.046:.023
  t.box(w*(i/n-.5),high*.496,0,d,high-.013,d,iron,M.METAL,15)
 }
}
function garden(q,l,seed,planter=true){
 const r=rng(seed)
 if(planter){
  q.pole(0,0,0,.369,.176,seed%3===2?0xa26846:base,M.GLAZE,.232,7)
  q.pole(0,0,.365,.053,.253,0x7f4e35,M.GLAZE,.258,8)
  q.pole(0,0,.419,.009,.214,0x6c4d36,M.SOIL,.22,7,'end')
 }
 const y=planter?.402:.024
 bush(q,0,y,0,.408,r.b(.669,1.118),r.pick([0x637f39,0x455d33,0x54722d]),r,l?1:0,seed%2?0:0xdab796)
 if(l===2){
  tuft(q,.071,y,.128,.312,.429,0x758133,r)
  if(seed%3===2){
   q.pole(.012,0,y,.747,.022,0x705436,M.PLANK,.014,5,false)
   for(let i=0;i<7;i++)q.ball(r.b(-.191,.25),y+r.b(.421,.811),.147,.043,0xe6b63d,M.VINYL,.056,.044,5)
  }
 }
}
function wing(q,l,s){
 const m=5.794*s,a=q.sub(m,-1.72),w=9.757
 a.box(0,h/2,-6.794,w,h,13.59,wallPaint,M.STUCCO,15)
 for(let y of [1.513,4.496]){
  const upper=y>2
  for(let x of [-.527,2.266]){
   pane(a,l,x*s,y,.038,upper?1.949:1.869,upper?1.728:1.419,
    timber,upper?0x647171:0x6c7464,1,2,x<0!==upper)
  }
  service(a.sub(0,0,0,upper?top-.113:.04),l,-3.543*s,.023,upper?bronze:0x766658,1.097)
  if(l)sconce(a,l,-2.734*s,y+.507)
 }
 const b=a.sub(0,.717)
 b.box(0,2.996,.044,w,.211,1.606,floor,M.CONCRETE)
 b.box(0,2.958,.861,w+.037,.311,.117,0x504945,M.METAL)
 fence(b.sub(0,.836),l,w-.146,top)
 for(let i of [-1,1]){
  fence(b.sub(i*(w/2-.061),.074,pi/2),l,1.522,top)
  b.box(i*w*.481,1.617,.748,.133,3.01,.169,timber,M.PLANK,15)
 }
 for(let j=-3;j<=3;j++){
  const x=j*1.293
  b.box(x,2.778,.013,.126,.147,1.966,timber,M.PLANK)
  if(l)b.box(x,2.686,.906,.146,.051,.168,timber,M.PLANK)
 }
 b.box(0,2.655,.744,w+.077,.168,.14,timber,M.PLANK)
 if(s<0){
  for(let i=0;i<3;i++)b.box(-1.445-i*1.763,.441,.661,1.741,.641,.639,0xb79c7e,M.CONCRETE,31)
  for(let i=0;i<6;i++)garden(b.sub(-1.042-i*.83,.699,0,.746),l,24+i,false)
 }else fence(b.sub(1.049,.758),l,6.979,footing,true)
 if(!l)return
 const deck=b.sub(0,.525,0,top)
 if(s<0){
  deck.box(-2.571,.44,-.114,2.961,.863,.498,0x396052,M.FABRIC)
  for(let x of [-.22,.671,1.489,2.341,3.572])garden(deck.sub(x,0),l,Math.round(x*13)+78)
 }else{
  for(let i=0;i<18;i++){
   const x=-3.771+i*.409
   deck.box(x,.578,.288,.12,.984,.041,tint(wood,i%3===1?1.12:.964),M.PLANK,15)
  }
  for(let x of [.715,3.788])garden(deck.sub(x,0),l,50+x*7)
 }
}
function hipped(q,l){
 const width=7.912,depth=11.13,slope=.218,y=6.224,t=q.sub(7.639,center)
 const shape=[-width,-depth,width,-depth,width,depth,-width,depth]
 skirt(t,shape,()=>y,.178,0xb2a590,M.METAL)
 t.box(0,y-.117,0,2*width,.161,2*depth,porcelain,M.STUCCO,32)
 for(let i=0;i<4;i++){
  const r=t.sub(0,0,i*pi/2)
  const a=i%2?depth:width,b=i%2?width:depth
  const half=a-width
  const face=half>0?[-a,b,a,b,half,0,-half,0]:[-a,b,a,b,0,b-width]
  facet(r,face,(x,z)=>y+(b-z)*slope,0x857663,M.METAL)
  if(l){
   r.beam([a,y+.012,b],[half,y+width*slope+.014,b-width],.057,.066,timber,M.METAL)
   const count=Math.ceil(a/.361)
   for(let j=1;j<count;j++){
    const x=(j/count-.5)*2*a,k=Math.min(width,a-Math.abs(x))
    r.beam([x,y+.014,b],[x,y+k*slope+.015,b-k],.025,.036,0x786958,M.METAL)
   }
  }
 }
 if(l)t.box(0,y+width*slope,0,.177,.123,2*(depth-width)+.144,0xa29079,M.METAL)
}
function exterior(q,l){
 for(let s of [-1,1]){
  const z=s>0?center*2:0
  const a=q.sub(8.474,z,s>0?0:pi)
  const r=a.sub(.488,0)
  for(let j=0;j<5;j++){
   const u=(j-2)*2.684
   reveal(r,l,u,1.673,.787,.916,1,1,porcelain,true)
   reveal(r,l,u,4.691,1.137,1.312,1,1,porcelain,j===4)
   if(s>0&&j!==4)r.box(u,.683,.212,.748,1.162,.419,0x999483,M.METAL,31)
  }
  if(l)downpipe(a,l,5.383*s,6.083,.152,0xa89681)
 }
 const a=span(q,15.332,2*center,15.332,0)
 fullWall(a,6.096,wallPaint,0)
 for(let x of [-8.389,-5.661,-2.941,2.941,5.667,8.381]){
  if(Math.abs(x)>3)reveal(a,l,x,1.653,1.288,1.392,2,1,porcelain)
  reveal(a,l,x,4.526,1.316,1.396,2,1,porcelain,Math.abs(x)<4)
 }
 a.box(0,3.131,.512,4.15,.233,1.112,base,M.METAL)
 fence(a.sub(0,1.053),l,4.12,3.241)
 for(let x of [-.728,.735])service(a,l,x,.034,bronze)
 if(l)sconce(a,l,.019,2.209)
}
function homes(f,l,g){
 const q=groveFrame(f),a=stair(q)
 steps(a,l,g)
 if(g){
  for(let s of [-1,1])g.rect(a,s*5.797,-7.827,9.737,14.986,.028)
  g.rect(a,0,-11.121,1.879,8.399,.024)
  for(let x of [-5.368,-2.684,0,2.684])g.rect(q,8.962+x,2*center+.206,.751,.387,.025)
  return
 }
 for(let s of [-1,1])wing(a,l,s)
 exterior(q,l)
 hipped(q,l)
}
export const rearHomes={...site(65508,homes,(f,g)=>homes(f,0,g),p),grade}
