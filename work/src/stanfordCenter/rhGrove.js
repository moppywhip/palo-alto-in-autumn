// The old olives have a low split and long bare scaffolds carrying
// tight sprays of small leaves. Keep branch positions common to the
// close and far meshes, including the four pruned trees on the roof.
import {pi,M,TAU,cos,sin,rng,tint} from '../palette.js'
import {unit} from '../mesh.js'
import {seatRow} from '../benches.js'
import {sides} from './promenade.js'
import {install,block} from './structures.js'
import {cushion,throwPillow} from './upholstery.js'

const limestone=0xc1ae94,flax=0xeee3ce,wood=0x816044,bronze=0x6e563e,sun=0xffd89c,stone=0xb9aa93
const balm=[0x526039,0x576442,0x6a7353,0x7a825b,0x888a65,0x686f4a,0x59603e]
export function olive(f,[seed,h,d],l){
 const g=rng(seed),bark=0x705039
 const x=g.b(-.182,.146),z=g.b(-.118,.137)
 let a=[0,0,0]
 const trunk=[[x*.614,h*.113,z],[x,h*.24,z+.046],[x*.869,h*.287,z-.041]]
 for(let i=0;i<3;i++){
  const b=trunk[i],r=i===0?.263:i===1?.194:.178
  f.pipe(a,b,r,bark,M.BARK,r-.031,l?11:7)
  if(l)for(let k=0;k<10;k++){
   const t=k*.6283-.263*i,s=t-.263
   f.pipe([a[0]+.88*r*cos(t),a[1],a[2]+.91*r*sin(t)],[b[0]+(r-.051)*cos(s),b[1],b[2]+(r-.051)*sin(s)],.057,tint(bark,.834+.065*(k%4)),M.BARK,.039,5,false)
  }
  a=b
 }
 for(let j=0;j<6;j++){
  const k=j*TAU/6,turn=k+g.b(-.53,.462)
  const t=[x+cos(k)*d*g.b(.257,.372),h*g.b(.42,.51),z+sin(k)*d*g.b(.272,.41)]
  const p=trunk[1+(j%2)]
  const b=[cos(turn)*d*.606,h*g.b(.567,.724),sin(turn)*d*.583]
  f.pipe(p,t,j%3?.084:.109,bark,M.BARK,.067,l?8:6)
  f.pipe(t,b,.068,tint(bark,1.067),M.BARK,.041,7)
  for(let k=0;k<4;k++){
   const v=turn+g.b(-.673,.691)
   const r=d*g.b(.34,1.035)
   const end=[r*cos(v),h*g.b(.687,.926)+.175*(d-r),r*sin(v)]
   if(l||k%2===0)f.pipe(k%2?t:b,end,.03,0x684b33,M.BARK,.011,l?6:4,false)
   const m=rng(seed+47*k+213*j)
   for(let i=0;i<11;i++){
    const a=m()*TAU,u=m.b(.093,.386)*d
    const p=[end[0]+u*cos(a),end[1]+m.b(-.438,.562),end[2]+u*sin(a)]
    const c=m.pick(balm),w=m.b(.526,.908)*d*.542
    if(i>(l===2?10:l?6:3))continue
    if(l===2&&i%2)f.pipe(end,p,.012,bark,M.BARK,.005,4,false)
    const n=unit(cos(a+f.a),.481+1.421*(p[1]-end[1]),sin(a+f.a))
    const p0=f.p(...p)
    const size=w*(l===2?.918:l?1.192:1.512)
    for(let a0 of [a,a+1.374,a+2.891])
     f.b.spray(p0,a0,sin(a0+j)*.933,size,.869*size,sin(i+a0),c,M.SHRUB,n,.968,i%2)
   }
  }
 }
}
export function oliveBed(plan,q,seed,h=5.634,d=1.978,ring=1.621,raised=.052){
 block(plan,q,ring-.14,ring-.14)
 install(plan,q,(f,_,l)=>{
  f.box(0,raised*.5,0,ring,raised,ring,limestone,M.TRAVERTINE)
  f.flat(0,raised+.009,0,ring-.147,ring-.147,0x524139,M.SOIL)
  for(let s of sides)for(let t of sides){
   const x=s*(ring*.5-.202),z=t*(ring*.5-.202)
   f.pole(x,z,raised+.011,.019,.085,bronze,M.METAL,.083,9)
   f.pole(x,z,raised+.031,.005,.059,sun,M.GLOW,.063,9)
  }
  olive(f.sub(0,0,0,raised),[seed,h,d],l)
 },null,d*1.684)
}
function clipped(f,[w,d,h],l){
 const R=rng(f.x+f.z)
 f.box(0,h*.49,0,w,h*.982,d,0x586033,M.MOSS)
 const n=Math.ceil(w/.368)
 for(let i=0;i<n;i++){
  const x=(i/n-.5+.5/n)*w
  for(let s of sides){
   const p=f.sub(0,0,s===1?0:pi)
   p.front(x,.451*h,.509*d,w/n+.064,h*1.228,R.pick(balm),M.SHRUB,[0,0,1,1])
   if(l)p.flat(x,h+.016,s*d*.226,w/n+.09,d*.737,R.pick(balm),M.SHRUB,[0,0,1,1])
  }
 }
}
export function boxwood(plan,q,w,d=.535,h=.594){
 block(plan,q,w,d)
 install(plan,q,clipped,[w,d,h],w/2+d)
}
export function pot(f,_,l){
 const r=rng(f.x+f.z)
 f.pole(0,0,.013,.634,.241,stone,M.TRAVERTINE,.348,16)
 f.pole(0,0,.626,.069,.361,flax,M.LIMESTONE,.37,16)
 f.pole(0,0,.688,.025,.35,0x423424,M.SOIL,.352,14)
 f.ball(0,.927,0,.353,0x424e28,M.MOSS,.347,.358,l?11:6)
 for(let i=0;i<(l?35:16);i++){
  const a=i*2.39,t=r.b(-.7,1.48),d=.352*cos(t)
  f.b.spray(f.p(d*cos(a),.918+.352*sin(t),d*sin(a)),a+f.a-pi/2,-t,.32,.33,r(),r.pick(balm),M.SHRUB,
    unit(cos(a+f.a),sin(t)+.272,sin(a+f.a)),.899,i%2)
 }
}
export function gardenSeat(plan,q,n=3,c=flax,chairs=true){
 const w=.824*n+.09
 block(plan,q,w,.915)
 install(plan,q,(p,_,l)=>{
  p.box(0,.159,0,w,.164,.883,wood,M.MAPLE)
  p.box(0,.271,.014,w-.079,.167,.863,c,M.FABRIC)
  p.box(0,.47,-.394,w,.51,.11,wood,M.MAPLE)
  for(let s of sides){
   p.box(s*(w*.5-.045),.395,-.012,.075,.552,.823,wood,M.MAPLE)
   p.box(s*(w*.5-.052),.675,-.009,.094,.067,.84,tint(wood,1.094),M.MAPLE)
  }
  for(let j=0;j<n;j++){
   const a=p.sub(.824*(j-(n-1)*.5),.066)
   cushion(a.sub(0,.033,0,.361),l,.821,.218,.767,c)
   cushion(a.sub(0,-.353,0,.609),l,.81,.242,.552,c,1.358)
  }
  if(l&&n>1)for(let s of sides)throwPillow(p.sub(s*(w*.5-.344),-.098,.29*s,.611),l,.388,0xc2b197,1.153)
 },null,w*.5+.621)
 if(chairs)plan.nav.push(g=>seatRow(g,q,'RH Palo Alto',n,.824,.461))
}
export function basin(plan,q,w=1.881,d=.971,c=stone){
 block(plan,q,w,d)
 install(plan,q,(f,_,l)=>{
  f.box(0,.122,0,w*.847,.212,d*.801,bronze,M.METAL)
  f.box(0,.287,0,w,.193,d,c,M.TRAVERTINE)
  f.pole(0,0,.387,.026,.233,wood,M.MAPLE,.246,l?18:9)
  f.pole(0,0,.409,.068,.241,c,M.LIMESTONE,.309,l?21:11)
  f.pole(0,0,.47,.018,.288,tint(c,.635),M.LIMESTONE,.284,l?17:9)
 },null,1.384)
}
