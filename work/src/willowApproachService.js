// Low roof at the bend of the rear drive. The two shallow planes in the
// returns meet along a drain. The gates and finish below are inferred.
import {Frame} from './mesh.js'
import {M,pi} from './palette.js'
import {facet,planting} from './willowApproachCraft.js'

const at=b=>new Frame(b,439.34,-694.19,-.4541)
function draw(b,rec,l){
 const q=at(b),wood=0x7e654a,c=0xb0a38e,steel=0x545850
 q.box(0,1.616,0,4.324,3.16,6.255,0x968a74,M.GROUND_FACE,15)
 q.box(0,.149,0,4.405,.184,6.32,0x8f8170,M.CONCRETE,31)
 for(let s of [-1,1]){
  const p=q.sub(0,0,s===1?0:pi)
  const z=3.274,top=(x,z)=>3.149+z*.052
  facet(p,[-2.266,z,2.266,z,2.266,0,-2.266,0],top,c,M.TIN,.158,wood)
  p.front(0,3.155624,z,4.532,.327248,wood,M.PLANK)
  for(let a of [-1,1]){
   const x=a*2.266
   b.quad(p.p(x,2.992,z),p.p(x,2.992,0),p.p(x,3.149,0),p.p(x,top(0,z),z),wood,M.PLANK)
  }
  const gate=p.sub(0,3.128)
  for(let a of [-1,1]){
   const x=a*.927
   gate.box(x,1.439,.039,1.822,2.556,.091,0x6d7668,M.VERTICAL_SIDING,61)
   if(l){
    for(let y of [.347,2.543])gate.box(x,y,.094,1.807,.093,.068,steel,M.METAL,61)
    gate.box(a*.11,1.267,.126,.061,.352,.088,steel,M.METAL,61)
    gate.front(x,2.198,.094,1.104,.326,steel,M.FLUTED_METAL)
   }
  }
  if(l)for(let x of [-1.932,1.932])gate.box(x,1.479,.063,.092,2.697,.186,wood,M.PLANK,61)
 }
 planting(q,l,-2.629,-2.878,-2.697,2.321,6,.679,.746,0x516637,298)
}
export const willowService={id:2208999,draw,walls(g){g.rect(at(null),0,0,4.36,6.356)}}
