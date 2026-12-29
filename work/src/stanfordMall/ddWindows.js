// Hand-cut layers in Anthro’s display vitrines. Paper ginkgo leaves
// and spools of colored yarn hang at different depths above the rail.
import {M,pi,TAU,cos,sin,rng,tint} from '../palette.js'
import {form,handbag,shoe} from './merch.js'
import {leafPot} from './salon.js'
import {runway,casework} from './retail.js'
import {milk,brass} from './shopfront.js'
import {north,west} from './ddPlan.js'

const tea=[0xcdae61,0xd9893f,0x9f572b,0x974b30,0x9d653b,0xe4b355,0xe5a943,0xc9964b]
const denim=[0x45525b,0x994524,0x646e51,0xc9986f]
function sawtooth(q,l,at,L,h,k,c){
 const [x,z]=at
 const f=q.sub(x,z,.39*sin(x*8.3),L)
 if(l===2)f.pipe([0,0,0],[0,h-L,0],.003,0xb99769,M.METAL,.003,4,false)
 const n=l===2?12:7
 for(let i=0;i<n;i++){
  let a=i/n,b=(i+1)/n
  const v=(t,j)=>{
   let angle=(t-.5)*2.493,r=k*(j%2?.941:1.005)
   return f.p(sin(angle)*r,cos(angle)*r,(j%2?.117:-.136)*k)
  }
  f.b.tri(f.p(0,0,0),v(b,i+1),v(a,i),i%3?tint(c,.923):c,M.FABRIC)
  f.b.tri(f.p(0,0,0),v(a,i),v(b,i+1),tint(c,.73),M.FABRIC)
 }
 if(l===2)f.pipe([0,.081,0],[0,-k*.4,0],.009,0x8f7248,M.MATTE,.007,4)
}
export function globalArt(q,l,a,b,t){
 let w=b-a,p=q.sub((a+b)*.5,-.551),P=rng(b*.659),high=t?3.059:3.165
 p.box(0,.106,-.639,w,.212,1.571,0xcfb282,M.MAPLE,31)
 p.box(0,.251,-.756,w,.092,1.281,0xf1e2c9,M.MATTE)
 p.box(0,high-.044,-.711,w,.104,1.343,0xe3d4c4,M.MATTE)
 runway(p,l,-w*.457,-.37,w*.464,-.37,high-.097,6,brass)
 const H=high-.151
 for(let j=0;j<38;j++){
  const x=P.b(-w*.5+.183,w*.5-.181)
  const y=P.b(j%4?1.971:1.339,H-.226),s=P.b(.14,.351),z=P.b(-1.151,-.812)
  sawtooth(p,l,[x,z],y,H,s,P.pick(tea))
 }
 for(let i=0;i<3;i++){
  let x=w*(i-1)*.229
  const f=p.sub(x,-.513,P.b(-.44,.46),.31)
  f.pole(0,0,0,.151,.36,t?0x734d34:0xe4c098,M.PLANK,.364,14)
  form(f.sub(0,0,0,.151),l,denim[(i+t)%4],!!(i%2),.963,true)
 }
 leafPot(p.sub(w*.408,-.661,.48,.299),l,1.181,0x94634b)
 handbag(p.sub(-w*.421,-.769,.131,.302),0xac5e36,l,1.129,2)
 shoe(p.sub(-w*.391,-.342,.531,.299),0x5f4131,l,1.192,true)
}
export function windows(plan){
 const N=north(null),W=west(null)
 plan.nav.push(g=>{
  g.rect(N,18.014,-.989,9.433,1.576)
  g.rect(W,19.683,-.993,7.373,1.581)
 })
}
