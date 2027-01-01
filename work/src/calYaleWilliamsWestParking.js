// The unusual diagonal stalls at the west end are covered. The 2026
// orthophoto and the 2020 laser returns show the fourteen roof teeth.
import {M,pi} from './palette.js'
import {apron,site,ash,wall} from './calAshPlan.js'
import {lot,row,tarmac} from './calYaleLots.js'
import {facet,skirt} from './willowApproachCraft.js'
import {fence,cart} from './calYaleEastBlockDetail.js'
import {atCurb,westLine} from './calYaleWilliamsWestStreet.js'
const land=apron(),F=ash(null),pitch=3.543,paint=0x696049,steel=0x83735a,edge=0x746755,asphalt=0x645f57
const stalls=row(-456.287,-50.358,.036,-pitch,-.75*pi,
 [[2,10],null,[1,4],[11,1,1],[0,9],null,[6,0],[3,6],null,[11,18],[2,4],[1,11],null,[6,13]],5.026,false)
const bays=lot(stalls)
land.put(F,[-420.594,-45.561,-426.638,-45.693,-433.189,-47.026,-448.553,-47.899,
 -451.539,-46.119,-459.431,-46.204,-458.442,-101.611,-420.447,-101.323,
 -420.437,-97.462,-439.768,-97.228,-444.691,-96.721,-448.871,-95.061,
 -449.498,-89.657,-449.552,-53.92,-447.394,-51.622,-442.143,-50.235,-420.563,-48.422],tarmac,asphalt,M.ROAD)
land.put(F,[-420.591,-45.569,-424.612,-45.732,-424.432,-48.775,-420.568,-48.407],.151,0xafa394,M.CONCRETE)
land.put(F,[-420.453,-101.296,-424.155,-101.357,-424.337,-97.386,-420.439,-97.466],.152,0xb8b0a3,M.CONCRETE)
const canopy=[-459.378,-46.639,-458.41,-97.833,-455.635,-97.776,-453.794,-95.895,
 -455.385,-94.332,-453.496,-92.403,-455.268,-90.673,-453.495,-88.849,-455.32,-87.067,
 -453.643,-85.363,-455.524,-83.521,-453.658,-81.605,-455.333,-79.971,-453.776,-78.376,
 -455.705,-76.487,-453.732,-74.468,-455.445,-72.792,-453.717,-71.012,-455.478,-69.289,
 -453.866,-67.636,-455.562,-65.979,-453.754,-64.135,-455.569,-62.36,-453.767,-60.505,
 -455.571,-58.745,-453.892,-57.027,-455.664,-55.297,-453.915,-53.508,-455.768,-51.693,
 -453.77,-49.646,-456.886,-46.587]
const top=(x,z)=>2.51+.00225*(z+48)+.006*(x+455)
function aisle(f,l,g){
 westLine(f,l,g)
 if(g){
  bays.block(g)
  wall(g,f,-459.219,-46.649,-458.334,-97.774,.096)
 }else{
  bays.mark(f,l)
  facet(f,canopy,top,0xd3d1c1,M.CONCRETE,.18,0xa29984)
  skirt(f,canopy,top,.179,edge)
  const q=f.sub(-458.781,-72.22,pi/2+.01727)
  q.box(0,1.173,0,51.112,2.248,.132,0xa79678,M.STUCCO,15)
 }
 for(let i=0;i<=14;i++){
  const p=f.sub(stalls.x+(i-.5)*stalls.dx,stalls.z-(i-.5)*pitch,stalls.a)
  if(g)g.rect(p,-1.216,0,.138,.128,.025)
  else{
   p.box(-1.216,1.194,0,.137,2.13,.129,paint,M.METAL,15)
   if(!l)continue
   p.box(.444,2.212,0,4.534,.126,.123,steel,M.METAL,47)
   p.box(-1.216,.267,0,.193,.262,.183,0xbdb398,M.CONCRETE,31)
   p.beam([-1.219,1.745,.007],[-.683,2.197,.007],.071,.068,paint,M.METAL)
   if(l===2&&i%3===2)p.box(-.131,2.139,0,.734,.057,.127,0xe0d9b1,M.GLOW)
  }
 }
 fence(f,l,g,-427.786,-101.479,-445.792,-101.594,1.628,0x925638,.129,.012)
 fence(f,l,g,-424.677,-45.238,-438.578,-45.906,1.633,0x7e583e,.143,.017)
 cart(f,l,g,-441.41,-49.288,0x353d48,.104,.146)
 cart(f,l,g,-440.674,-49.2,0x244a76,.096,.146)
 cart(f,l,g,-439.898,-49.095,0x42533b,-.037,.146)
}
export const parkBays={...site(44416,aisle,(f,g)=>aisle(f,0,g),land),extra(w){bays.add(w);atCurb.add(w)}}
