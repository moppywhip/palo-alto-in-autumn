// @ts-check
// Birch ends twice on College. The mouth at the east end admits bikes
// through two short openings. The stop faces the other leg beside 335.
/** @import {Frame,Batch} from './mesh.js' */
/** @import {Detail,PlanPoint} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,sin,cos,rng} from './palette.js'
import {ash} from './calAshPlan.js'
import {sign} from './atlas.js'
import {ring} from './willowApproachCraft.js'
import {hydrant} from './hydrant.js'
import {gardenTree,tuft} from './garden.js'

/** @param {Array<[string,number,...unknown[]]>} arms */
export function collegeAtBirch(arms){
 const branch=arms.find(([street])=>street==='Birch Street')
 if(!branch||!arms.some(([street])=>street==='College Avenue'))return 0
 return sin(branch[1])>0?1:-1
}
const lead=0x838684,iron=0x615a4c,red=0xb92718,cream=0xeeeae1,amber=0xe9b713
/** @type {PlanPoint[]} */
const timber=[[191.13,-208.568],[195.824,-208.615]]
/** @type {PlanPoint} */
const stem=[193.442,-208.551]
const tree=/** @type {PlanPoint} */([189.603,-208.745])
// On the level strip on Birch, clear of the sloping corner into College.
const water=/** @type {PlanPoint} */([199.814,-201.112])
const lower=/** @type {PlanPoint} */([119.811,-180.862])
const soil=[
 [188.248,-204.95,188.499,-205.542,188.836,-206.197,189.144,-206.668,
  189.593,-207.097,190.109,-207.438,191.311,-208.519,191.302,-208.657,
  189.238,-210.381,188.79,-210.791,188.434,-211.217,188.277,-211.455],
 [199.004,-204.68,198.799,-205.045,198.518,-205.711,198.137,-206.246,
  197.726,-206.784,197.211,-207.257,196.579,-207.65,195.596,-208.438,
  195.566,-208.655,197.276,-209.875,197.832,-210.353,198.399,-210.893,
  198.804,-211.539,198.964,-211.904]
]
/** @param {Obstacles} g @param {number} leg */
export function birchPosts(g,leg){
 const f=ash(null)
 if(leg>0){
  g.post(f,...lower,.068)
  return
 }
 g.post(f,...stem,.092)
 for(const p of timber)g.post(f,...p,.167)
 g.post(f,...water,.23)
 g.post(f,...tree,.207)
 g.post(f,186.513,-200.044,.187)
}
/** @param {Frame} q @param {Detail} l */
function reflectors(q,l){
 q.box(0,.655,0,.189,1.068,.184,0x75553d,M.PLANK,31)
 q.box(0,1.195,0,.183,.027,.181,0xa47b52,M.PLANK,31)
 for(const a of [0,pi]){
  const p=q.sub(0,0,a)
  // Both directions have the same grid of raised amber reflectors.
  for(const [d,v,c]of [[.389,.107,lead],[.369,.116,amber]]){
   const edge=/** @param {number} i */ i=>p.p(d*cos(i*pi/2),.883+d*sin(i*pi/2),v)
   for(let i=0;i<4;i++)p.b.tri(p.p(0,.883,v),edge(i),edge(i+1),c,M.METAL)
  }
  if(!l)continue
  for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){
   const x=u*.11,y=.883+h*.11
   p.disk(x,y,.123,.041,.041,0xc9940c,M.METAL,8)
   p.disk(x,y,.129,.034,.034,0xffda2b,M.CHROME,8)
  }
  for(const y of [.599,1.165])p.disk(0,y,.124,.011,.011,lead,M.CHROME,6)
 }
}
/** @param {Frame} f @param {Detail} l */
function islands(f,l){
 for(const plot of soil)f.b.poly([ring(f,plot)],.146,0x91694b,M.SOIL)
 for(const [i,p]of timber.entries())reflectors(f.sub(...p,i?-.087:.034),l)
 const k=f.sub(...stem,.059)
 k.pole(0,0,.005,.067,.126,iron,M.METAL,.103,8)
 k.pole(0,0,.066,.843,.064,0xd05728,M.METAL,.058,8)
 k.pole(0,0,.904,.488,.06,cream,M.METAL,.059,8)
 k.pole(0,0,1.388,.038,.061,0x8c7460,M.METAL,.062,8)
 if(l)for(const y of [1.015,1.123,1.231])k.pole(0,0,y,.027,.064,0xceccbf,M.METAL,.064,8)
 const w=f.sub(...water,pi*.722,.137)
 hydrant(w,l,2)
 const stand=f.sub(186.513,-200.044,-1.19,.138)
 stand.pole(0,0,0,.456,.087,red,M.METAL,.081,9)
 stand.pipe([-.187,.419,0],[.187,.419,0],.079,red,M.METAL,.077,9)
 for(let s of [-1,1]){
  stand.pipe([s*.144,.429,0],[s*.144,.505,.109],.063,0xb94d31,M.METAL,.078,8)
  stand.disk(s*.144,.506,.121,.062,.064,0xc69962,M.CHROME,9)
 }
 const r=rng(206931)
 gardenTree(f,...tree,9.662,3.269,0xa8863c,206904,l,0,true)
 if(!l)return
 for(let i=0;i<32;i++){
  const d=r.b(.721,2.296),side=i%2?1:-1
  const t=r.b(-.61,.618)*d
  tuft(f,(side<0?191.42:195.446)+side*d,.145,-208.54+t,r.b(.107,.304),r.b(.146,.451),
   r.pick([0xaf8546,0x907e34,0x838443,0x927344]),r)
 }
 for(const z of [-208.624,-207.741,-204.361,-200.424]){
  const a=f.sub(193.448,z,r.b(-.029,.029))
  a.flat(0,.015,0,z< -207?3.656:10.661,r.b(.023,.063),0x474341,M.ROAD)
 }
}
/** @param {Frame} q @param {Detail} l */
function collegeStop(q,l){
 q.box(0,1.536,0,.065,3.079,.051,lead,M.METAL,31)
 q.box(0,1.913,.036,.657,.281,.038,amber,M.METAL)
 q.box(0,2.97,.024,.975,.182,.054,cream,M.METAL)
 q.box(0,3.159,0,.044,.176,.81,cream,M.METAL)
 q.box(0,3.062,0,.04,.242,.049,lead,M.METAL)
 for(const [r,t,c]of [[.423,.035,lead],[.419,.046,red],[.402,.051,cream],[.377,.057,red]]){
  const face=/** @param {number} i */ i=>q.p(cos((2*i+1)*pi/8)*r,2.455+sin((2*i+1)*pi/8)*r,t)
  for(let i=0;i<8;i++)q.b.tri(q.p(0,2.455,t),face(i),face(i+1),c,M.METAL)
 }
 if(!l)return
 sign(q,0,2.463,.069,.612,.237,'STOP',cream,'Narrow',670,3)
 sign(q,0,1.968,.064,.597,.089,'CROSS TRAFFIC',0x32281c,'Narrow',690,1)
 sign(q,0,1.86,.064,.576,.088,'DOES NOT STOP',0x32281c,'Narrow',690,1)
 for(const a of [0,pi]){
  const p=q.sub(0,.024,a)
  sign(p,0,2.967,.038,.867,.119,'COLLEGE AVE',0x243728,'Narrow',720,1)
  sign(q.sub(0,0,a+pi/2),0,3.157,.038,.726,.116,'BIRCH ST',0x243728,'Narrow',720,1)
 }
 for(let i=0;i<14;i++)q.disk(0,.19+i*.097,.029,.009,.01,iron,M.IRON,5)
}
/** @param {Batch} batch @param {number} leg @param {Detail} l */
export function birchControls(batch,leg,l){
 const f=ash(batch)
 if(leg<0)islands(f,l)
 else collegeStop(f.sub(...lower,.014,.139),l)
}
