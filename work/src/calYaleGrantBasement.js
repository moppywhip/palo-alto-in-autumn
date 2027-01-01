// The old below-grade facility was kept when the offices were rebuilt.
// The approach has the same footprint as the two stacked inclines.
// Model the private gate and a limited view into the lower hall.
import {M,mix,pi} from './palette.js'
import {atAsh,wall} from './calAshPlan.js'
import {levels,split,bank,heel,crown} from './calYaleGrantPlan.js'
import {sign} from './atlas.js'

const gate=crown-6.827,low=-3.014,concrete=0x928d83,cream=0xc9c2b6
const metal=0x4a4f51,black=0x282d30
const drop=x=>mix(low,levels[0],(x-heel)/(crown-heel))
export function descent(x,z){
 const [u,v]=atAsh(x,z)
 if(u>=gate-.167&&u<=crown&&Math.abs(v-split)<bank)return drop(u)
}
export function privateDrive(f,l,g){
 if(g){
  wall(g,f,gate,split-bank,gate,split+bank,.124)
  return
 }
 const a=split-bank,b=split+bank
 const p=(x,z,y=0)=>f.p(x,drop(x)+y,z)
 f.b.quad(p(heel,b),p(crown,b),p(crown,a),p(heel,a),concrete,M.CONCRETE)
 const y=drop(gate),q=f.sub(gate,split,-pi/2,y)
 for(const s of [-1,1]){
  const z=split+s*bank
  f.box((heel+crown)/2,.18,z,crown-heel,6.529,.181,concrete,M.CONCRETE,3)
 }
 const width=2*bank-.338
 q.box(0,2.574,0,width,.271,.356,metal,M.METAL)
 q.box(0,2.729,.205,1.388,.252,.039,black,M.METAL)
 if(l)sign(q,0,2.724,.228,1.26,.179,'PRIVATE',cream,'Sans',666,3)
const bars=l?31:15
 for(let i=0;i<=bars;i++){
  const x=width*(i/bars-.5)
  q.box(x,1.227,.055,.048,2.412,.053,metal,M.METAL,15)
 }
 for(let h of [.103,.617,1.42,2.338])q.box(0,h,.035,width,.059,.044,metal,M.METAL)
 for(let x of [bank-.216,.002,-bank+.216]){
  q.box(x,1.423,-.008,.258,2.909,.371,concrete,M.CONCRETE,15)
  q.box(x,2.049,.194,.181,.349,.045,black,M.METAL)
  q.disk(x,2.115,.224,.052,.052,0xd34f38,M.GLOW,7)
  q.disk(x,1.986,.224,.052,.052,0x39563b,M.METAL,7)
 }
 f.beam([heel,low+.057,split],[crown,levels[0]+.057,split],.153,.193,0xcb9347,M.CONCRETE)
 f.box(heel,low+1.466,split,.214,3.25,2*bank,metal,M.CONCRETE,15)
 f.box(crown-1.919,levels[0]+.366,split,.123,1.197,.143,0xe0b04d,M.METAL)
 if(l){
  for(let z of [a+.265,b-.265])f.beam([gate,y+.013,z],[crown,levels[0]+.013,z],.013,.087,cream,M.WHITELINE)
  for(let x of [heel+2.297,gate-2.467]){
   const m=f.sub(x,split,0,drop(x))
   m.box(0,2.753,0,.271,.129,5.391,metal,M.METAL)
   for(let s of [-1,1])m.box(0,2.654,1.35*s,.125,.077,2.081,0xffe2a5,M.GLOW)
  }
 }
}
