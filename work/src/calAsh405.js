// Survey parcel 44753 contains five distinct retail façades and
// three separate roof heights on the corner of Ash and Jacaranda.
import {M,pi,tint} from './palette.js'
import {site,solids,apron} from './calAshPlan.js'
import {service,shutter,units,downpipe} from './calAshMasonry.js'
import {breakfastFloor,courtyard} from './calAsh405Patios.js'
import {parkingFloor,parking,customerCars} from './calAsh405Lot.js'
import {backStair,stairFloor,stairRails} from './calAsh405Stair.js'
import {tea} from './calAsh421.js'
import {sekoya} from './calAsh417.js'
import {bistro} from './calAsh415.js'
import {chic} from './calAsh409.js'
import {joanie} from './calAshJoanie.js'

const p=apron(),steps=apron()
p.slab(-46.423,-38.837,13.037,14.816,0xbb956c,M.STONE,.159)
p.slab(-38.837,-31.208,13.043,13.804,0xb3a28d,M.CONCRETE,.165)
p.slab(-31.185,-23.511,13.05,14.926,0xaf7453,M.STONE,.171)
p.slab(-23.501,-18.317,13.049,14.134,0xbeb5a9,M.CONCRETE,.159)
p.slab(-18.244,-8.272,12.839,13.727,0xb4a288,M.CONCRETE,.156)
p.slab(-8.601,-8.033,13.174,38.561,0xc6b8a3,M.CONCRETE,.155)
p.slab(-46.422,-38.837,32.437,37.663,0xaf9c81,M.CONCRETE,.151)
breakfastFloor(p)
parkingFloor(p)
stairFloor(steps)

function annex(f,l){
 const c=0xbfa98b,old=0xa48e72
 f.box(-42.617,1.919,41.337,7.561,3.849,8.069,c,M.STUCCO,31)
 const lean=f.sub(-46.404,34.947,pi/2)
 lean.box(0,1.336,-1.446,4.68,2.688,2.913,old,M.PLANK,29)
 lean.box(0,2.74,-1.477,4.801,.133,3.07,0x92816d,M.TIN,31)
 const q=f.sub(-38.518,45.404),w=15.804,d=3.087,n=10
 const a=-w/2,b=w/2,roof=0x626169,trim=0xaca798
 q.b.quad(q.p(a,3.138,d),q.p(b,3.138,d),q.p(b,3.617,0),q.p(a,3.617,0),roof,M.TIN)
 q.box(0,3.062,d-.022,w,.16,.135,trim,M.METAL,63)
 q.box(0,3.578,.029,w,.13,.122,trim,M.METAL,63)
 for(let x of [-7.579,-2.495,2.479,7.502])q.box(x,1.584,d-.287,.129,3.111,.123,old,M.METAL,15)
 if(!l)return
 for(let i=0;i<=n;i++){
  const x=a+w*i/n
  q.beam([x,3.588,-.011],[x,3.124,d+.027],.089,.088,trim,M.METAL)
  if(i===n)continue
  const m=x+.087,r=x+w/n-.087
  q.b.quad(q.p(m,3.161,d-.056),q.p(r,3.161,d-.056),q.p(r,3.621,.061),q.p(m,3.621,.061),tint(roof,1+.12*(i%2)),M.METAL)
 }
 service(q,l,-5.537,.031,0x705f4b,1.728)
 shutter(q,l,-2.941,2.377,.061,1.728,.793,0x695b4a)
 downpipe(q,l,-7.546,3.779)
 shutter(lean,l,-.528,1.817,.044,1.243,.698,0x93816d)
 units(f,l,3.848,[[-43.723,40.38,1.407,1.527,1.084],[-43.837,43.4,1.308,1.077,.372],[-41.133,41.787,1.361,2.104,.458]])
}
function walls(f,g){
 solids(g,f,[[-46.409,-44.843,13.212,32.653],[-44.841,-40.423,14.313,32.651],[-40.424,-38.837,13.212,32.653],
  [-46.396,-43.492,32.649,37.421],[-46.397,-38.836,37.307,45.384],
  [-38.837,-31.189,13.312,40.071],[-38.837,-32.351,40.053,45.381],
  [-31.189,-30.053,13.348,40.083],[-30.057,-28.071,14.731,40.091],[-28.093,-23.566,13.441,40.083],
  [-23.566,-20.173,13.374,40.081],[-20.173,-18.312,13.374,38.414],[-18.312,-8.281,13.151,38.394]])
 for(let x of [-7.579,-2.495,2.479,7.502])g.post(f,-38.518+x,48.204,.093)
 tea(f,0,g)
 parking(f,0,g)
 courtyard(f,0,g)
 stairRails(f,g)
}
function build(f,l){
 tea(f,l)
 sekoya(f,l)
 bistro(f,l)
 chic(f,l)
 joanie(f,l)
 courtyard(f,l)
 annex(f,l)
 parking(f,l)
 backStair(f,l)
}
export const ashCorner=site(44753,build,walls,p)
ashCorner.grade=(x,z)=>steps.grade(x,z)??p.grade(x,z)
ashCorner.extra=customerCars
