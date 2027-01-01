// Single roof falling towards the back fence with a parking aisle to
// the south. The larger building on the street hides it from Yale.
import {M,pi} from './palette.js'
import {apron,ash,site,wall} from './calAshPlan.js'
import {facet,skirt} from './willowApproachCraft.js'
import {row,lot,tarmac} from './calYaleLots.js'
import {downpipe} from './calAshMasonry.js'

const court=apron(),parked=lot(row(-362.431,-144.227,5.676,.036,pi/2,[[1,9],[3,1]]))
const roof=[-364.107,-147.692,-352.265,-147.677,-352.245,-140.877,-364.088,-140.894]
const grade=(_,v)=>3.059+(v+140.877)*.0563
const paint=0xb1ad93,pine=0x625746
court.put(ash(null),[-364.294,-147.512,-348.052,-147.413,-348.029,-135.331,
 -353.468,-135.305,-353.528,-134.611,-364.131,-134.675],tarmac,0x857e6d,M.ROAD)

function carport(f,l,g){
 const q=f.sub(-358.184,-141.433,.0015)
 if(g){
  wall(g,q,-5.675,-5.906,5.639,-5.906,.081)
  for(const s of [-1,1])wall(g,q,5.64*s,-5.878,5.64*s,-.022,.093)
  for(let x of [-2.819,0,2.819])g.rect(q,x,-.031,.147,.175,.021)
  parked.block(g)
  return
 }
 facet(f,roof,grade,0x716859,M.ROOF,.122,0xb2aa97)
 skirt(f,roof,grade,.204,0xcac3aa)
 q.box(0,1.376,-5.906,11.453,2.574,.133,paint,M.VERTICAL_SIDING,15)
 q.box(0,2.762,-.033,11.51,.26,.254,pine,M.PLANK,47)
 for(const x of [-5.641,-2.819,0,2.819,5.641]){
  q.box(x,1.385,-.052,.146,2.684,.184,paint,M.PLANK,15)
  q.box(x,.369,-.044,.202,.443,.219,0x988872,M.CONCRETE,31)
  if(!l)continue
  q.beam([x,2.768,.081],[x,2.429,-5.895],.168,.108,pine,M.PLANK)
  for(const s of [-1,1])if(Math.abs(x+s*.537)<5.635)
   q.beam([x+.054*s,2.195,-.058],[x+s*.537,2.669,-.058],.096,.105,paint,M.PLANK)
 }
 for(const s of [-1,1]){
  const a=q.sub(5.641*s,-2.982,-s*pi/2)
  a.box(0,1.372,0,5.85,2.426,.147,paint,M.VERTICAL_SIDING,15)
  const y=x=>2.747-s*x*.0563
  const p=(x,h)=>a.p(x,h,.078)
  a.b.quad(p(-2.923,2.462),p(2.923,2.462),p(2.923,y(2.923)),p(-2.923,y(-2.923)),paint,M.VERTICAL_SIDING)
  downpipe(q.sub(0,-5.991,pi),l,s*5.317,2.582,.137,0xa49983)
 }
 if(!l)return
 for(let i=-1.5;i<=1.5;i++){
  q.box(2.817*i,.232,-5.617,1.736,.167,.201,0xb6a893,M.CONCRETE,31)
  q.box(2.817*i,2.684,-1.846,.813,.077,.129,0xd5cbbc,M.METAL)
 }
}
export const oliveCourt={...site(44405,carport,(f,g)=>carport(f,0,g),court),extra:parked.add}
