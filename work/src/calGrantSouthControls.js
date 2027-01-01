// Grant at Birch has two signs on the medians as well as the four at
// the curbs. The signs on the medians share the twin luminaires' masts.
import {M,pi,cos,sin,rng} from './palette.js'
import {sign} from './atlas.js'
import {stop} from './calBirchAshCorners.js'
import {bush} from './garden.js'
const steel=0x928c7d,silver=0xb5afa0,white=0xf3ecdc,green=0x345c46,blue=0x295084
const controls=[
 [100.271,208.491,pi/2+.026],[126.631,195.316,-pi/2+.007],
 [105.792,191.782,pi+.021],[123.154,212.281,.013]
]
const medians=[[114.469,192.21,pi+.016],[114.516,211.636,.025]]
function twin(q,l){
 const h=8.496
 q.pole(0,0,.087,h,.132,steel,M.METAL,.071,10)
 q.pole(0,0,.121,.632,.246,steel,M.METAL,.172,9)
 q.pole(0,0,.682,.117,.227,silver,M.METAL,.179,9)
 q.pole(0,0,h-.037,.214,.101,silver,M.METAL,.094,9)
 stop(q.sub(0,.122),l)
 for(let s of [-1,1]){
  const point=t=>[s*(3.352*t),h+1.237*sin(t*1.533),0]
  for(let j=0;j<7;j++)q.pipe(point(j/7),point((j+1)/7),.059,steel,M.METAL,.058,7,false)
  q.ball(s*3.571,h+1.228,0,.431,steel,M.METAL,.123,.226,l?13:7)
  q.ball(s*3.616,h+1.146,0,.31,0xffedc8,M.GLOW,.072,.174,8)
 }
}
function blueCard(q,l){
 q.pole(0,0,.098,2.819,.036,steel,M.METAL,.033,8)
 q.box(0,2.597,.031,.457,.683,.031,silver,M.METAL)
 q.front(0,2.597,.051,.451,.674,blue,M.METAL)
 sign(q,-.127,2.812,.058,.094,.121,'C',white,'Sans',690,2)
 sign(q,0,2.674,.058,.354,.076,'PERMIT',white,'Sans',600,2)
 sign(q,0,2.582,.058,.283,.069,'ONLY',white,'Sans',600,2)
 if(l){
  q.front(-.051,2.406,.061,.185,.022,white,M.METAL)
  q.b.tri(q.p(-.167,2.406,.062),q.p(-.081,2.346,.062),q.p(-.081,2.465,.062),white,M.METAL)
  q.front(.128,2.418,.061,.021,.131,white,M.METAL)
  q.b.tri(q.p(.128,2.311,.062),q.p(.179,2.383,.062),q.p(.077,2.383,.062),white,M.METAL)
 }
}
function timeCard(q,l){
 q.pole(0,0,.117,2.91,.036,steel,M.METAL,.032,8)
 q.box(0,2.682,.032,.336,.654,.027,steel,M.METAL)
 q.front(0,2.682,.049,.332,.649,green,M.METAL)
 q.front(0,2.682,.052,.311,.627,white,M.METAL)
 sign(q,0,2.838,.059,.263,.091,'2 HR',green,'Sans',700,2)
 sign(q,0,2.727,.059,.264,.065,'PARKING',green,'Sans',700,2)
 if(l)sign(q,0,2.633,.059,.275,.045,'8 AM – 6 PM',green,'Sans',620,2)
 sign(q,0,2.496,.059,.277,.061,'ZONE E',green,'Sans',690,2)
}
export function hydrant(q,l){
 const c=0xe6af3a,d=0xa47731
 q.pole(0,0,.074,.594,.124,c,M.METAL,.123,9)
 q.pole(0,0,.608,.066,.151,d,M.METAL,.154,9)
 q.pole(0,0,.669,.117,.131,c,M.METAL,.047,9)
 q.pole(0,0,.771,.059,.047,d,M.METAL,.046,7)
 for(let a of [0,pi/2,pi]){
  const p=q.sub(0,0,a)
  p.pipe([0,.488,.061],[0,.488,.204],.069,c,M.METAL,.072,8)
  p.pipe([0,.488,.19],[0,.488,.226],.095,d,M.METAL,.097,8)
  if(l)p.pipe([0,.488,.224],[0,.488,.263],.029,c,M.METAL,.029,6)
 }
}
export function corners(f,l,g){
 for(let [x,z,a]of controls){
  if(g)g.post(f,x,z,.063)
  else stop(f.sub(x,z,a),l)
 }
 for(let [x,z,a]of medians){
  if(g)g.post(f,x,z,.233)
  else{
   const q=f.sub(x,z,a),r=rng(801)
   twin(q,l)
   for(let i=0;i<7;i++)bush(q,.084,.139,i*.823+1.071,.441,r.b(.463,.781),r.pick([0x65672f,0x5e492e,0x843a33]),r,l?1:0)
  }
 }
 for(let [x,z,a,fn]of [
  [126.114,191.307,pi/2,hydrant],
  [123.113,191.204,pi/2,blueCard],
  [135.867,193.502,0,blueCard],
  [106.069,221.087,-pi/2+.039,timeCard]
 ]){
  if(g)g.post(f,x,z,fn===hydrant?.169:.068)
  else fn(f.sub(x,z,a),l)
 }
}
