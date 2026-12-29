import {M,rng} from '../palette.js'
import {along,footprint} from '../stanfordMall/axis.js'
import {install} from './structures.js'
import {appleFrame} from './leases.js'
const granite=0x575553,basalt=0x353737,steel=0xa1988b,water=0x3a4947
const h=.522,y=.146,ap=appleFrame(null,y)
const run=.487,flight=Math.sqrt(2*(h-.116)/9.81)
const pools=[
 // A standing stone coping at the oblique ends. Water runs over the
 // two sides parallel to the storefronts into a narrow return channel.
 [[[28.594,3.866],[35.665,3.866],[35.665,14.689],[33.717,15.518]],[[34.162,5.997],[34.289,12.171]],[0,1]],
 [[[39.23,3.883],[45.637,3.883],[39.23,10.733]],[[40.929,5.773]],[0,2]]
]
function reveal(f,w,spill,l){
 f.box(0,h*.495,-.057,w,h*.993,.106,basalt,M.STONE)
 if(!spill){
  f.box(0,h-.018,-.039,w+.084,.137,.129,granite,M.BLACK_TERRAZZO)
  f.box(0,.063,.024,w,.109,.136,granite,M.STONE)
  return
 }
 f.box(0,.064,.268,w,.108,.544,basalt,M.STONE)
 f.flat(0,.128,.244,w,.459,0x344348,M.MILLPOND,[32,.459,32+w,0])
 f.box(0,.047,.521,w,.094,.128,granite,M.STONE)
 f.box(0,.094,.513,w,.023,.081,steel,M.METAL)
 // One continuous sheet. At the crest there is horizontal velocity
 // and no vertical velocity. Equal time samples accelerate downwards.
 const t=flight
 const pos=(a,c)=>f.p(a*w*.5,h-4.905*c*c,c*run-.002)
 const N=l?15:8
 for(let j=0;j<N;j++){
  const b=t*j/N,d=t*(j+1)/N
  f.b.quad(pos(-1,d),pos(1,d),pos(1,b),pos(-1,b),0x74959c,M.SPILLWAY,null,[0,d,w,b])
 }
 if(l){
  const m=Math.floor(w/.173)
  for(let j=0;j<m;j++)f.box(((j+.5)/m-.5)*w,.107,.513,.026,.008,.073,0x454441,M.METAL)
 }
}
function corner(c,s,l){
 // Fan out the sheet at the shared lip. The crest is a point, then
 // the radius increases at the same rate as the two straight curtains.
 const n=l?15:8,m=l?9:4
 const point=(i,j)=>{
  const t=flight*j/n,r=Math.max(.0002,run*t-.002),a=i*Math.PI*.5/m
  return c.p(s*r*Math.sin(a),h-4.905*t*t,-r*Math.cos(a))
 }
 for(let i=0;i<m;i++)for(let j=0;j<n;j++){
  const k=s>0?i+1:i,L=s>0?i:i+1
  c.b.quad(point(k,j+1),point(L,j+1),point(L,j),point(k,j),
   0x74959c,M.SPILLWAY,null,[.187*k/m,flight*(j+1)/n,.187*L/m,flight*j/n])
 }
}
function planter(f,l){
 const w=1.574
 f.box(0,h+.024,0,w,.127,w,basalt,M.BLACK_TERRAZZO)
 f.flat(0,h+.097,0,w-.121,w-.121,granite,M.GRAVEL)
 for(let s of [-1,1]){
  f.box(w*.49*s,h+.072,0,.056,.086,w,steel,M.STONE)
  f.box(0,h+.072,w*.49*s,w,.086,.056,steel,M.STONE)
 }
 if(!l)return
 const R=rng(f.x+163)
 for(let i=0;i<79;i++){
  const x=R.b(-.689,.689),z=R.b(-.689,.689),r=R.b(.043,.107)
  f.ball(x,h+.109,z,r,R.pick([0x807774,0x514c49,0x767b74,0x413f3f]),M.MATTE,r*.392,r*.68,5)
 }
}
export function cascade(plan){
 for(let [outline,trees,spill] of pools){
  const x=outline[0][0]+2.336,z=7.829
  const mask=footprint(ap,outline)
  plan.nav.push(g=>g.poly(mask,.097))
  install(plan,ap.sub(x,z),(p,_,l)=>{
   const f=p.sub(-x,-z)
   f.b.poly([mask],h+f.y,water,M.MILLPOND)
   for(let i=0;i<outline.length;i++){
    let a=along(f,outline[(i+1)%outline.length],outline[i])
    reveal(a,a.len,spill.includes(i),l)
   }
   for(let t of trees)planter(f.sub(...t),l)
   // The two stone channels meet under the corner jet.
   const c=f.sub(...outline[spill[1]===1?1:0])
   const s=spill[1]===1?1:-1
   corner(c,s,l)
   c.box(s*.27,.064,-.273,.54,.108,.55,basalt,M.STONE)
   c.flat(s*.242,.128,-.242,.484,.484,0x344348,M.MILLPOND,[32,.484,32.484,0])
   c.box(s*.256,.063,-.52,.512,.098,.104,steel,M.METAL)
   c.box(s*.516,.065,-.241,.091,.093,.474,steel,M.METAL)
  },null,10.398)
  plan.nav.push(g=>{
   for(let i of spill){
    const p=along(ap,outline[(i+1)%outline.length],outline[i])
    g.rect(p,0,.237,p.len,.475,.041)
   }
  })
 }
}
