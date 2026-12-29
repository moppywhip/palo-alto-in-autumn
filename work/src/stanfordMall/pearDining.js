// Narrow screen and green awnings for Tender Greens. Diners share one
// table model with the interior but carry market bowls instead of fries.
import {M,pi,rng,TAU,cos,sin} from '../palette.js'
import {cup} from './table.js'
import {milk,black,chrome} from './shopfront.js'
import {site} from './axis.js'
import {box} from './retail.js'
import {leafPot} from './salon.js'
export function salad(q,l,dining,full,R){
 if(l!==2)return
 let p=q.sub(0,0,0,.779)
 if(full){
  p.pole(0,0,0,.053,.092,milk,M.LIMESTONE,.153,14)
  p.pole(0,0,.052,.008,.135,0x8d9d41,M.MATTE,.131,14)
  for(let j=0;j<13;j++){
   let a=j*2.4,d=R.b(.021,.11)
   p.ball(d*cos(a),.062,d*sin(a),.023,R.pick([0x839531,0x517126,0xd5371b,0xe5ac58,0xa6b944]),M.MATTE,.021,.027,5)
  }
  cup(p,.203,.119,true)
  p.box(-.199,.013,0,.083,.019,.222,0x465634,M.FABRIC)
  p.box(-.191,.029,0,.017,.022,.198,chrome,M.CHROME)
 }
}
const ink=0x2c3636,maple=0x906739
function iron(p,l,w){
 p.box(0,.183,0,w,.248,.074,ink,M.METAL)
 p.box(0,.916,0,w,.059,.075,ink,M.METAL)
 p.box(0,.969,0,w+.012,.055,.129,maple,M.MAPLE)
 let n=Math.round(w/1.227)
 for(let i=0;i<=n;i++)p.box((i/n-.5)*w,.463,0,.063,.926,.082,ink,M.METAL)
 if(!l)return
 for(let j=0;j<9;j++)p.box(0,.33+j*.064,.006,w,.022,.045,ink,M.METAL)
 if(l===2)for(let s=1;s<n*5;s++)p.box((s/(n*5)-.5)*w,.596,-.024,.012,.641,.023,ink,M.METAL)
}
function sun(q,l){
 q.pole(0,0,0,2.558,.027,ink,M.METAL)
 q.pole(0,0,2.557,.089,.051,ink,M.METAL)
 let k=1.03
 for(let i=0;i<4;i++){
  let f=q.sub(0,0,pi*i/2),color=[0x72912c,0x91aa37,0x93aa42,0x809e29][i]
  let a=f.p(-k,2.191,k),b=f.p(k,2.191,k),c=f.p(0,2.565,0)
  f.b.tri(a,c,b,color,M.FABRIC)
  f.b.tri(a,b,c,0x718b30,M.FABRIC)
  if(l){
   f.pipe([k,2.191,k],[0,2.534,0],.016,ink,M.METAL,.019,5)
   f.box(0,2.172,k,2*k,.058,.022,color,M.FABRIC)
   f.pipe([0,1.968,0],[.694,2.269,.694],.014,ink,M.METAL,.013,5)
  }
 }
}
export function pearDining(plan){
 let q=site(null,.147)
 for(let [x,z,w,a]of [[-56.969,76.018,9.623,0],[-61.797,74.924,2.181,pi/2],[-52.138,74.923,2.172,pi/2],[-59.971,71.096,3.664,0],[-53.901,71.096,3.529,0]]){
  box(plan,q.sub(x,z,a),0,0,w,.089)
  plan.add(x,z,w/2+.214,(b,k,l)=>iron(site(b,.147).sub(x,z,a),l,w))
 }
 plan.add(-56.964,73.538,6.112,(b,k,l)=>{
  let f=site(b,.147)
  for(let x of [-60.733,-58.277,-55.694,-53.263])sun(f.sub(x,72.371),l)
  for(let x of [-59.642,-57.201,-54.552])sun(f.sub(x,74.768),l)
  if(l)for(let x of [-60.937,-58.121,-55.442,-53.187])leafPot(f.sub(x,75.925,0,.989),l,.431,milk,true)
 })
}
