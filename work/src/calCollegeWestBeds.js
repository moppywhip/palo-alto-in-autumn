// Oxford's narrow parkway continues behind the garage flare. Keep
// the silver pole, hydrant, trees and mailboxes off the walking strip.
import {pi,M,rng} from './palette.js'
import {ash,apron,bollard,wall} from './calAshPlan.js'
import {lot,row,hedge,tarmac} from './calYaleLots.js'
import {blockBlades} from './localSigns.js'
import {hydrant} from './hydrant.js'
import {bush,tuft} from './garden.js'
import {span,square} from './willowApproachCraft.js'
import {paint,specs} from './motors.js'

export const homeFrame=f=>f.sub(-254.532,-296.896,pi)
const f=ash(null),q=homeFrame(f),p=apron(),soil=0x755641,stone=0xc7beae
p.put(f,[-257.573,-301.796,-251.573,-301.743,-251.151,-296.426,-257.909,-296.496],tarmac,0x73716d,M.ROAD)
for(let s of [-1,1]){
 const x=s*5.228
 p.put(q,square(x,2.418,1.424,4.984),.164,stone,M.CONCRETE)
 p.put(q,square(x,1.146,1.617,.293),.246,0xaba399,M.STONE)
 p.put(q,square(x,.485,1.79,1.014),.338,0x8a8375,M.STONE)
}
p.slab(-250.641,-250.051,-301.716,-296.121,soil,M.SOIL,.178)
p.slab(-259.014,-258.263,-301.751,-296.262,soil,M.SOIL,.18)
p.put(f,[-248.485,-301.697,-241.782,-301.646,-240.11,-301.319,
 -238.718,-300.381,-238.155,-299.163,-238.198,-285.411,-241.98,-285.513,
 -242.015,-296.117,-248.525,-296.212],.154,soil,M.SOIL)
p.slab(-265.817,-260.784,-301.842,-296.077,0x715542,M.SOIL,.155)
p.put(f,[-251.003,-304.338,-239.006,-304.236,-239.026,-303.196,-250.996,-303.253],.131,0x6c5540,M.SOIL)
p.put(f,[-265.439,-304.452,-258.221,-304.382,-258.212,-303.308,-265.448,-303.345],.133,0x74604a,M.SOIL)
p.put(f,[-269.088,-301.858,-265.704,-301.828,-265.618,-285.247,-268.92,-285.296],tarmac,0xada190,M.AGGREGATE)
export const oxfordWalk=p

const privateCars=lot(row(-256.21,-299.33,3.255,.004,pi/2+.009,[[6,17],[2,5]],4.971,false),
 row(-267.054,-298.425,0,0,-pi/2+.026,[[10,6]],5.014,false))
const roadCars=[
 [-247.619,-305.54,.006,10,15],
 [-234.786,-293.377,pi/2+.015,3,6],
 [-234.724,-287.118,pi/2-.011,6,15],
 [-234.637,-280.747,pi/2-.019,7,4]
]
export function cornerCars(w){
 privateCars.add(w)
 for(let [u,v,a,k,c]of roadCars){
  const q=f.sub(u,v,a)
  w.lotCars.push([q.x,q.z,q.a,k,paint[c],0])
 }
}
function curb(f,l,g){
 const a=f.sub(-238.761,-303.722,.008,.131),b=f.sub(-239.822,-303.786,pi+.024,.126)
 if(g){
  bollard(g,a,0,0,.043)
  bollard(g,b,0,0,.229)
  privateCars.block(g)
  for(let [x,z,d,k]of roadCars){
   const [w,h]=specs[k]
   g.rect(f.sub(x,z,d),0,0,w-.091,h-.128,.069)
  }
  return
 }
 hydrant(b,l,0)
 a.pole(0,0,-.021,2.477,.035,0x8b8983,M.METAL,.032,7)
 if(l)blockBlades(a,2.481,'OXFORD','500','2100','STAUNTON')
}
function ironRail(f,l,g,x,z,X,Z){
 const q=span(f,x,z,X,Z)
 if(g){wall(g,f,x,z,X,Z,.041);return}
 const n=Math.ceil(q.len/(l?.167:.622)),d=q.len/n
 for(let y of [.344,1.243])q.box(0,y,0,q.len,.048,.052,0x3e403d,M.METAL)
 for(let i=0;i<=n;i++){
  const w=i%9===0?.054:.023
  q.box(i*d-q.len/2,.786,.004,w,i%9===0?1.342:1.011,w,0x2f3130,M.METAL,31)
 }
}
function lattice(f,l,g){
 const q=span(f,-239.898,-296.017,-239.965,-285.368)
 if(g){g.rect(q,0,0,q.len,.18,.052);return}
 q.box(0,.81,0,q.len,1.454,.103,0x82553d,M.VERTICAL_SIDING,15)
 for(let y of [.268,1.524,1.948])q.box(0,y,.023,q.len+.136,.083,.151,0xaa7450,M.PLANK,31)
 if(l)for(let x=.216;x<q.len-.194;x+=.244)for(let i of [-1,1])
  q.beam([x-q.len/2-.176*i,1.519,.048*i],[x-q.len/2+.176*i,1.947,.048*i],.049,.063,0x945e40,M.PLANK)
 for(let i=0;i<=6;i++)q.box((i/6-.5)*q.len,1.088,-.007,.125,1.814,.152,0x81563d,M.PLANK,31)
}
export function planting(f,l,g){
 curb(f,l,g)
 lattice(f,l,g)
 hedge(f,g,l,-268.343,-285.556,-265.226,-285.609,1.203,1.719,.146)
 for(let [u,U]of [[-265.236,-261.036],[-248.169,-243.142]]){
  ironRail(f,l,g,u,-298.536,U,-298.556)
  for(let v of [u,U])ironRail(f,l,g,v,-298.472,v,-297.627)
  hedge(f,g,l,u+.433,-300.121,U-.469,-300.111,1.441,.689,.166,0xd6d1c4)
 }
 for(let x of [-258.674,-250.252])hedge(f,g,l,x,-300.851,x,-297.838,.532,.319,.171)
 hedge(f,g,l,-239.204,-296.429,-239.178,-287.084,1.418,1.721,.176)
 hedge(f,g,l,-240.186,-299.957,-239.274,-297.981,1.175,.71,.156,0xccbecc)
 if(g||!l)return
 const r=rng(65722)
 for(let i=0;i<9;i++){
  const x=-241.101-i*.877
  if(x< -248.358)break
  tuft(f,x,.155,-300.858,.875,.421,0x698057,r)
  if(i%2===0)bush(f,x,.154,-301.139,.312,.321,0x61764e,r,1,0xa496ae)
 }
 for(let i=0;i<11;i++){
  const v=-286.433-i*.985
  if(i%3===1)tuft(f,-238.609,.164,v,.723,.551,0x687254,r)
 }
}
