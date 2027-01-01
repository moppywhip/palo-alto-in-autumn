// Three different surfaces in the shared court. The picnic tables sit
// on compacted fines inside a pale concrete loop, with a narrower seam
// along the trees between the bicycle racks and the notice cases.
import {pi,M,tint,rng,cos,sin} from './palette.js'
import {ash,bollard} from './calAshPlan.js'
import {sign} from './atlas.js'
import {square} from './willowApproachCraft.js'
import {tuft} from './garden.js'
import {walk} from './calMayfieldPlan.js'

const granite=0xb29e80,iron=0x45463a,soil=0x75583b
const wells=[
 [-294.328,286.545,.841],[-290.794,292.872,1.069],[-286.857,287.208,.856],
 [-277.262,286.554,.689],[-271.739,286.543,.697],[-263.726,286.752,.738],
 [-255.713,286.962,.782],[-256.2,292.44,.904],[-249.227,293.06,.851],[-248.696,287.083,.766],
 [-247.445,301.249,.824],[-242.287,299.7,.651],[-269.901,299.757,.809],
 [-255.867,299.999,.684],[-261.932,300.465,.643],[-295.024,300.036,.656]
]
const bins=[[-280.143,297.642,.18],[-259.207,285.837,-.331]]
export function courtPaving(p,f){
 p.put(f,square(-287.652,290.87,14.68,16.347),walk+.009,granite,M.GRAVEL)
 p.put(f,square(-269.123,285.934,20.925,4.65),walk+.009,0xab936d,M.GRAVEL)
 p.put(f,square(-250.453,289.647,13.687,13.27),walk+.009,0xb4a184,M.GRAVEL)
 p.put(f,square(-250.947,299.807,11.731,1.659),walk+.009,0x98834f,M.GRAVEL)
}
function well(b,[u,v,r],l){
 const f=ash(b).sub(u,v)
 const ring=(k,t,y)=>f.p(r*t*cos(k*pi/10),y,r*t*sin(k*pi/10))
 for(let k=0;k<20;k++){
  const A=ring(k,1,.196),B=ring(k+1,1,.196)
  const C=ring(k+1,.935,.196),D=ring(k,.935,.196)
  b.quad(B,A,D,C,0x655846,M.METAL)
  b.quad(ring(k+1,1,.144),ring(k,1,.144),A,B,iron,M.METAL)
  b.tri(f.p(0,.218,0),C,D,tint(soil,.942+.047*sin(k*11.93)),M.SOIL)
 }
 if(!l)return
 const seed=rng(Math.round(u*2399+v*183))
 for(let j=0;j<6;j++){
  const a=j*pi/3+seed.b(-.18,.19)
  const d=r*seed.b(.51,.715)
  if(r>.735&&j%3!==2)tuft(f,d*cos(a),.191,d*sin(a),seed.b(.19,.349),seed.b(.17,.315),
   seed.pick([0x828844,0xa4a049,0x978043,0x798c49]),seed)
  if(l===2)for(let i=0;i<4;i++){
   const s=seed.b(.024,.079)
   f.sub(d*cos(a)+seed.b(-.049,.044),d*sin(a)+seed.b(-.111,.107),seed.b(-2.3,2.4))
    .box(0,.201+i*.004+seed.b(0,.002),0,s,.024,.029,seed.pick([0x604027,0x966138,0x9e7048]),M.BARK,31)
  }
 }
}
function recycle(b,site,l){
 const f=ash(b).sub(...site,walk)
 for(const j of [-1,1]){
  const q=f.sub(j*.398,0),c=j>0?0x336483:0x314e43
  q.pole(0,0,-.011,.094,.304,iron,M.METAL,.316,12,'end')
  q.pole(0,0,.081,.741,.301,c,M.METAL,.328,16)
  q.pole(0,0,.81,.062,.341,iron,M.METAL,.332,16)
  q.pole(0,0,.87,.189,.324,c,M.METAL,.25,16,'end')
  q.pole(0,0,1.06,.011,.179,0x242920,M.MATTE,.18,14,'end')
  if(!l)continue
  for(const s of [-1,1]){
   const p=q.sub(0,0,s>0?0:pi)
   p.box(0,.587,.322,.253,.161,.023,0xe4e5db,M.METAL)
   sign(p,0,.588,.337,.218,.05,j>0?'RECYCLE':'LANDFILL',0x273435,'Helvetica',650)
  }
  for(let k=0;k<14;k++){
   const p=q.sub(0,0,k*pi/7)
   p.beam([0,.113,.304],[0,.79,.327],.019,.017,tint(c,.741),M.METAL)
  }
 }
}
export function courtWalls(g,f){
 for(const p of bins)for(const j of [-1,1])bollard(g,f.sub(...p),j*.398,0,.337)
}
export function addCourt(insert){
 const f=ash(null)
 for(const group of [wells,bins])for(const p of group){
  const q=f.sub(p[0],p[1])
  insert(q.x,q.z,group===wells?well:recycle,p,1.148)
 }
}
