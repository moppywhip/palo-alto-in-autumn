import {M,pi,TAU,rng,sin,cos,tint} from '../palette.js'
import {rounded,lamp} from '../stanfordMall/retail.js'
import {arcPillow,cushion} from './upholstery.js'
import {ceramic} from './homeDecor.js'
import {sides} from './promenade.js'
import {install} from './structures.js'

const brass=0xa8824d,clay=0xb38b65,walnut=0x653e2d,oak=0xb99972,ivory=0xf3e7d7
export function cove(q,l,w,d,c){
 // Bowed fronts with the arms swept into the back. Separate sections
 // preserve the seam between the welt and the upholstered plinth.
 const r=1.842,a=1.257,f=q.sub(0,r-.191)
 arcPillow(f.sub(0,0,0,.132),l,a*.947,.204,r,.77,tint(c,.81),M.MAPLE)
 arcPillow(f.sub(0,0,0,.316),l,a,.295,r,.906,c)
 arcPillow(f.sub(0,0,0,.481),l,a*.921,.677,r+.341,.253,tint(c,1.047))
 const t=q.sub(-1.211,.324,-.17,.253)
 cushion(t,l,.789,.422,.883,c,0,.05,tint(c,.944))
}
function reeded(q,w,d,y,h,c,l){
 const r=d*.328
 rounded(q,y,h,w,d,r,tint(c,.773),M.MAPLE,9)
 if(!l)return
 const width=w-2*r,side=d-2*r
 const reed=(x,z)=>q.pole(x,z,y+.008,h-.016,.0167,c,M.MAPLE,.0167,6)
 for(let s of sides){
  const n=Math.round(width/.035),m=Math.round(side/.035),k=Math.round(r*pi/.071)
  for(let i=0;i<n;i++)reed(((i+.5)/n-.5)*width,d*.5*s)
  for(let i=0;i<m;i++)reed(w*.5*s,((i+.5)/m-.5)*side)
  for(let t of sides)for(let i=0;i<k;i++){
   const a=(i+.5)*pi*.5/k
   reed(s*(width*.5+r*sin(a)),t*(side*.5+r*cos(a)))
  }
 }
}
export function consoleTable(q,l,w,d,c){
 rounded(q,.031,.122,w-.107,d-.107,.129,walnut,M.MAPLE,5)
 reeded(q,w-.038,d-.038,.136,.733,c,l)
 rounded(q,.865,.057,w+.016,d+.028,.134,c,M.MAPLE,6)
 q.box(0,.528,d*.5,.018,.719,.013,walnut,M.MAPLE)
 for(let s of sides){
  q.box(.044*s,.598,d*.5,.015,.247,.031,brass,M.CHROME)
  const h=s===1?1.454:1.271,r=s===1?.198:.154
  const p=q.sub(w*.319*s,0)
  p.pole(0,0,.922,h-.921,r*.438,walnut,M.MAPLE,r*.427,10)
  p.pole(0,0,h,.129,.014,brass,M.CHROME)
  p.pole(0,0,h+.11,.166,r,ivory,M.FABRIC,.041,15)
  p.pole(0,0,h+.101,.021,r*.955,0xffdfa3,M.GLOW,r*.922,16)
 }
 ceramic(q.sub(-.093,.016,0,.924),l,.213,.121,0x584330,0)
}
export function armoire(q,l,w,d,c){
 reeded(q,w-.048,d-.044,.119,2.348,c,l)
 for(let y of [.054,2.466])rounded(q,y,.067,w,d,d*.321,c,M.MAPLE,11)
 q.box(0,1.306,d*.5,.009,2.363,.018,walnut,M.MAPLE)
 q.box(.019,1.282,d*.5,.015,.37,.034,brass,M.CHROME)
 ceramic(q.sub(0,0,0,2.534),l,.302,.154,ivory,1)
}
export function lowTable(q,l,w,d,c=clay){
 rounded(q,.02,.074,w-.137,d-.129,.16,walnut,M.MAPLE)
 reeded(q,w-.049,d-.051,.091,.238,c,l)
 rounded(q,.324,.032,w,d,d*.343,oak,M.MAPLE,11)
 for(let s of sides)ceramic(q.sub(s*.142,-s*.033,0,.358),l,s>0?.218:.182,.128,s>0?walnut:0x794738,0)
}
export function pebble(q,l){
 q.pole(0,0,.031,.297,.244,oak,M.LIMESTONE,.113,18)
 q.pole(0,0,.334,.065,.425,ivory,M.LIMESTONE,.457,26)
 const f=q.sub(0,0,.43,.531)
 for(let i=0;i<15;i++){
  const a=i/15*TAU
  f.ball(.068*cos(a),.084*sin(a),.029*cos(a*3),.061,tint(walnut,.706+.011*i),M.STONE,.078,.058,7)
 }
}
export function pair(q,l,w,d,c){
 const r=.26
 q.pole(0,0,.031,.422,r*.814,c,M.MAPLE,r*.967,17)
 q.pole(0,0,.455,.048,r,ivory,M.LIMESTONE,r,16)
 q.pole(0,0,.506,.027,.119,brass,M.CHROME,.126,12)
 q.pole(0,0,.534,.922,.018,brass,M.METAL,.019,8)
 q.pole(0,0,1.425,.302,r,ivory,M.FABRIC,r*.917,16)
 q.pole(0,0,1.42,.009,r*.978,0xffe9c7,M.GLOW,r*.955,16)
}
// Bronze-edged square prints flank the two tall reeded cupboards.
export function wallSet(q,_,l){
 for(let i=0;i<3;i++){
  const y=1.093+i*.837
  q.box(0,y,0,.793,.817,.041,brass,M.METAL)
  q.box(0,y,.021,.742,.777,.019,ivory,M.MATTE)
  q.box(0,y,.038,.191,.188,.022,[walnut,clay,oak][i],M.MAPLE)
 }
 q.box(0,3.249,.014,.239,.226,.052,brass,M.CHROME)
 q.box(0,3.284,.133,.059,.053,.257,brass,M.METAL)
 q.box(0,3.18,.214,.771,.062,.127,brass,M.METAL)
 q.box(0,3.144,.212,.723,.023,.114,0xffd893,M.GLOW)
}
function drops(q,[r,h],l){
 const R=rng(q.z*6.17)
 q.pole(0,0,4.642,.061,r*.681,brass,M.CHROME,r*.673,15)
 for(let i=0;i<37;i++){
  const t=Math.sqrt(i/37),x=r*t*sin(i*2.4),z=r*t*cos(i*2.4)
  const y=h+t*.378+R.b(-.433,.368)
  if(!l&&i%2)continue
  q.pipe([x*.638,4.653,z*.638],[x,y+.039,z],.006,brass,M.METAL,.006,5,false)
  q.pole(x,z,y,.127,.032,brass,M.CHROME,.019,6)
  q.pole(x,z,y-.09,.094,.069,0xd7c6ac,M.CHROME,.033,8)
  q.pole(x,z,y-.186,.101,.042,0xffdeae,M.GLOW,.069,9)
  q.pole(x,z,y-.21,.031,.011,0xb4986d,M.CHROME,.047,7)
 }
}
export function cascade(plan,q,r,h=2.904){
 install(plan,q,drops,[r,h],r+.114)
 lamp(plan,q,0,0,4.121,1.274)
}
