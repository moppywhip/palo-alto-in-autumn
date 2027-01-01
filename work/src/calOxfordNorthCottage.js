// The driveway beyond the apartments runs straight to the detached
// garage. A small lean-to stays under its own, lower roof beside it.
import {M,pi,rng} from './palette.js'
import {sign} from './atlas.js'
import {ash,apron,solids,site} from './calAshPlan.js'
import {facet} from './willowApproachCraft.js'
import {downpipe} from './calAshMasonry.js'
import {bush,tuft} from './garden.js'
import {lot,row,hedge,tarmac} from './calYaleLots.js'
import {cottageDoor,postLight,sash,gable,hip,stovepipe,stoop} from './calOxfordNorthJoinery.js'
import {woodFence} from './calOxfordNorthGardens.js'

const oak=0x7b5b42,roof=0x77716c,beech=0xad8e66,metal=0x56564f,
 trim=0xf5ede0,paint=0xd7c8ab,pale=0xf2e9d6,green=0x617153
const yard=ash(null),home=f=>f.sub(-68.13,-326.898,.00523)
const rear=f=>f.sub(-75.101,-341.096,.00664)
const car=lot(row(-75.311,-324.475,0,0,-pi/2,[[2,18]],4.876,false))

function shed(f,l){
 const a=f.sub(-70.713,-339.174,-.0096)
 a.box(0,1.148,0,3.814,2.209,2.033,oak,M.VERTICAL_SIDING,15)
 const h=(x,z)=>2.333-.085*z,p=[-2.147,1.219,2.147,1.219,2.147,-1.221,-2.147,-1.221]
 facet(a,p,h,0x686353,M.ROOF,.099,beech)
 for(let s of [-1,1])a.box(0,h(0,1.191*s)-.081,1.183*s,4.314,.154,.081,beech,M.PLANK,15)
 a.front(0,1.148,1.026,1.541,1.923,0x896341,M.PLANK)
 if(!l)return
 for(let x of [-.803,0,.803])a.box(x,1.147,1.047,.074,1.941,.054,beech,M.PLANK,13)
 for(let s of [-1,1])a.beam([s*.777,1.912,1.068],[0,.35,1.068],.087,.048,beech,M.PLANK)
}
export function outbuildings(f,l,g){
 const q=rear(f)
 if(g){
  solids(g,q,[[-1.955,1.955,-5.761,-.153]])
  solids(g,f,[[-72.651,-68.791,-340.199,-338.133]])
  return
 }
 q.box(0,1.178,-2.955,3.927,2.309,5.608,pale,M.CLAP,15)
 gable(q.sub(0,-.152),l,3.928,5.61,2.33,3.285,{base:2.321,over:.287,rake:.188,c:roof,side:pale,trim})
 q.front(0,1.194,-.148,3.237,2.084,metal,M.METAL)
 q.front(0,1.161,-.139,3.112,1.98,paint,M.PLANK)
 if(l){
  for(let y of [.656,1.147,1.641])q.box(0,y,-.129,3.138,.029,.031,0x968469,M.METAL,61)
  for(let x of [-1.277,-.426,.426,1.277])q.front(x,1.879,-.109,.635,.312,0x454d46,M.WINDOW)
  q.box(0,1.037,-.069,.254,.057,.116,metal,M.METAL)
 }
 shed(f,l)
}
function crossPorch(p,l,g){
 // The left side of the hipped roof spans a recessed porch.
 // The post is tapered above a deep, square dado.
 const q=p.sub(-2.275,7.432)
 stoop(q,l,g,1.844,.809,4,1.692,.503)
 if(g){g.rect(q,0,-.784,5.173,1.673,.015);return}
 q.box(0,.403,-.754,5.153,.759,1.586,0xb8a487,M.STUCCO,29)
 q.box(0,.784,-.741,5.289,.069,1.666,0xc8b692,M.STONE,29)
 const a=q.sub(0,-1.499)
 sash(a,l,-1.164,2.186,1.864,1.525,2,.411,trim)
 cottageDoor(a,l,1.177,.82,0x79533e,1.034,trim)
 postLight(a,l,.282,2.744)
 q.box(0,3.535,-.156,5.326,.404,.427,trim,M.PLANK,15)
 for(let x of [-2.422,.636]){
  const c=q.sub(x,-.049)
  c.box(0,1.079,0,.435,.623,.456,pale,M.STUCCO,15)
  c.box(0,1.384,0,.491,.106,.514,trim,M.PLANK)
  c.box(0,3.218,0,.384,.149,.418,trim,M.PLANK)
  c.box(0,3.309,0,.487,.074,.454,trim,M.PLANK)
  for(let j=0;j<4;j++){
   const r=c.sub(0,0,j*pi/2)
   r.b.quad(r.p(-.19,1.433,.19),r.p(.19,1.433,.19),r.p(.14,3.166,.14),r.p(-.14,3.166,.14),pale,M.PLANK)
  }
 }
 q.box(-.846,1.161,-.041,3.053,.688,.179,pale,M.STUCCO,15)
 q.box(-.86,1.494,-.041,3.078,.118,.235,trim,M.PLANK,31)
 if(!l)return
 for(let [i,v]of [...'454'].entries())sign(q,.638,2.697-i*.21,.195,.163,.185,v,0x433e32,'Serif',700)
 q.box(1.303,1.816,-1.271,.469,.285,.224,0x534a40,M.METAL)
 q.box(1.304,1.955,-1.26,.493,.044,.264,0x6f543d,M.METAL)
}
function cottage(p,l){
 p.box(0,2.024,-.895,9.751,3.921,13.682,pale,M.CLAP,15)
 p.box(2.642,2.047,6.831,4.478,3.869,1.786,pale,M.CLAP,13)
 p.box(0,.495,-.904,9.859,.67,13.769,paint,M.STUCCO,15)
 p.box(2.651,.442,6.833,4.54,.691,1.832,paint,M.STUCCO,13)
 p.box(2.954,1.634,-9.267,3.124,3.192,2.997,pale,M.CLAP,14)
 hip(p.sub(0,.008),l,10.669,16.151,3.911,6.526,roof,trim,2.868)
 hip(p.sub(2.948,-8.603),l,3.823,5.133,3.18,4.654,roof,trim,.491)
 const front=p.sub(0,7.736)
 sash(front,l,2.636,2.286,1.948,1.722,2,.779,trim,3)
 if(l){
  front.box(2.644,3.247,.121,2.185,.113,.278,trim,M.PLANK,61)
  front.box(2.641,1.37,.163,2.069,.117,.348,trim,M.PLANK,61)
 }
 for(let s of [-1,1]){
  const a=p.sub(s*4.875,0,-s*pi/2)
  for(let z of [-5.757,-3.796,-.497,2.934,5.104]){
   const u=s<0?z:-z
   sash(a,l,u,2.264,z===-.497?1.964:1.216,1.459,2,.427-s*.157,trim,2)
  }
  downpipe(a,l,7.321*s,3.872,.151,metal)
 }
 const back=p.sub(0,-7.731,pi)
 sash(back,l,2.995,2.14,2.466,1.328,3,.644)
 cottageDoor(back,l,.381,.675,green,.921)
 stoop(back,l,null,.381,.67,3,1.663,.644,[1])
 sash(p.sub(2.948,-10.768,pi),l,0,1.737,1.324,.896,2,.47)
 const chimney=p.sub(1.923,-2.426)
 chimney.box(0,7.102,0,.677,2.993,.743,0x9d553e,M.BRICK,15)
 chimney.box(0,8.606,0,.831,.177,.876,0xb6886b,M.STONE)
 chimney.box(0,8.736,0,.414,.131,.617,0x654334,M.BRICK,31)
 if(l){
  for(let x of [-2.145,-1.309])stovepipe(p,l,x,-5.774,5.144,.393,metal,true)
  chimney.box(0,8.806,0,.329,.016,.517,0x362e28,M.MATTE,16)
 }
}
function yardPath(){
 const p=apron()
 for(let x of [-76.014,-74.445])p.slab(x-.384,x+.384,-341.275,-311.363,0xc1b6a1,M.CONCRETE,tarmac)
 p.slab(-77.081,-73.187,-341.078,-337.849,0xbab19e,M.CONCRETE,.152)
 p.slab(-68.831,-67.493,-319.676,-311.394,0xc8bfae,M.CONCRETE,.151)
 p.slab(-73.34,-69.872,-318.488,-317.844,0x6d512f,M.SOIL,.166)
 p.slab(-67.326,-63.357,-318.955,-317.871,0x8f7557,M.SOIL,.169)
 p.slab(-70.866,-67.232,-337.763,-334.049,0xb1a487,M.CONCRETE,.152)
 return p
}
function garden(f,l,g){
 hedge(f,g,l,-70.971,-312.298,-70.768,-316.159,1.081,1.261,.134)
 hedge(f,g,l,-67.069,-318.592,-64.15,-318.532,.871,.731,.166,0xf6debc)
 hedge(f,g,l,-72.368,-318.757,-70.841,-318.706,1.671,2.667,.154)
 woodFence(f,l,g,[-77.229,-311.861],[-77.193,-341.436],1.494,oak,pale)
 woodFence(f,l,g,[-73.036,-341.972],[-62.767,-341.947],1.563,oak,beech)
 if(g)return
 if(!l)return
 const r=rng(454)
 for(let x of [-72.81,-70.562,-65.924,-64.174])
  tuft(f,x,.164,-317.767,.427,.468,0xb88344,r)
 for(let z of [-313.194,-314.764,-316.788,-319.422])
  bush(f,-76.989,.14,z,r.b(.287,.506),r.b(.56,.956),green,r,1)
 if(l===2){
  for(let x of [-76.014,-74.445])
   for(let j=0;j<17;j++)f.flat(x,.149,-311.743-j*1.45,.743,.012,0x8e7c63,M.MATTE)
  for(let j=0;j<5;j++)f.flat(-68.158,.153,-311.708-j*1.48,1.312,.013,0x9a8569,M.MATTE)
 }
}
function whiteHouse(f,l,g){
 const q=home(f)
 crossPorch(q,l,g)
 garden(f,l,g)
 if(g){
  car.block(g)
  solids(g,q,[[-4.869,4.897,-7.787,5.967],[.383,4.927,5.972,7.747],
    [1.413,4.518,-10.784,-7.737],[-1.194,.473,-9.051,-7.697]])
  return
 }
 cottage(q,l)
}
export const cottageHome={...site(44523,whiteHouse,(f,g)=>whiteHouse(f,2,g),yardPath()),extra:car.add}
export const backGarage=site(44547,outbuildings,(f,g)=>outbuildings(f,2,g))
