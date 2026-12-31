// College Terrace Centre spans the two public approaches to 2100.
// The covered passage off College meets the surface lot behind the
// offices. The recessed driveway on El Camino descends beneath them.
import {M} from './palette.js'
import {ash,site,outline,apron} from './calAshPlan.js'
import {terraceFrame} from './calOxfordTerracePlan.js'
import {clock,clockPlaza} from './calOxfordTerraceClock.js'
import {collegeEntry} from './calOxfordTerraceCollege.js'
import {lights,addLights,wells} from './calOxfordTerraceLight.js'
import {storefronts} from './calOxfordTerraceFront.js'
import {garageLane,driveGrade} from './calOxfordTerraceDrive.js'
import {roofs} from './calOxfordTerraceRoof.js'
import {rearYard,paving,addCars} from './calOxfordTerraceLot.js'
import {marketFrame,coldWall,oxSide,counterWall,marketFloor} from './calOxfordMarketPlan.js'
import {storefront} from './calOxfordMarketFront.js'
import {marketOxford} from './calOxfordMarketOxford.js'
import {marketHall} from './calOxfordMarketHall.js'
import {marketPatio} from './calOxfordMarketPatio.js'

const p=apron(),lot=ash(null),base=terraceFrame(lot)
const concrete=0xc6b9a7
function forecourt(f,q){
 paving(p,f)
 // Stop the extension of the forecourt at the two lowered corners.
 p.put(q,[.543,-4.973,1.113,1.716,2.173,4.711,3.442,6.733,5.573,7.64,
  43.026,7.892,46.927,7.705,48.399,7.642,48.427,-16.864,46.067,-17.166,
  45.647,-.025,11.104,.022,10.934,-1.446,4.478,-1.712,4.465,-5.421],
  .148,concrete,M.CONCRETE)
 // Narrow return on either side of the ramp. Clear the top slab
 // of the garage and continue around the opening to Staunton.
 p.put(q,[48.422,-16.813,48.423,-26.57,55.618,-26.576,55.619,7.998,
  96.139,7.989,96.746,2.819,96.613,-1.736,92.854,-2.197,
  92.802,1.898,63.961,1.878,63.883,-28.959,63.404,-31.831,
  57.129,-30.635,44.753,-26.851,41.452,-24.721,41.376,-17.323],
  .147,concrete,M.CONCRETE)
 // The sidewalk ends short of the curb at the VTA stop. Leave
 // cutouts for the lowered driveway and the Oxford crossing.
 for(const a of [
  [40.512,8.613,47.608,8.651,47.546,10.068,40.522,10.004],
  [56.414,8.794,95.303,8.983,94.777,10.359,93.513,10.513,56.431,10.151]])
  p.put(q,a,.143,0xc4b4a2,M.CONCRETE)
 p.put(f,[-221.737,-303.141,-221.436,-303.704,-163.543,-303.645,
  -161.567,-299.177,-165.81,-296.371,-203.682,-298.632,-222.711,-301.931],
  .149,concrete,M.CONCRETE)
 p.put(f,[-207.433,-301.264,-202.073,-301.387,-201.072,-268.906,
  -205.899,-270.442,-207.291,-279.565],.144,0x948578,M.CONCRETE)
 const m=marketFrame(f)
 p.put(m,[-15.346,-.026,15.336,-.01,15.311,3.654,-15.332,3.668],.151,0xb4a695,M.CONCRETE)
 p.put(m,[coldWall,.054,13.893,.054,oxSide(counterWall),-counterWall,coldWall,-counterWall],
  marketFloor,0xc9bba7,M.TERRAZZO)
}
forecourt(lot,base)
function officeWalls(f,q,g){
 outline(g,f,[-213.931,-210.563,-195.845,-210.485,-195.639,-217.087,
  -191.929,-215.63,-198.645,-237.678,-213.925,-237.704])
 outline(g,q,[.618,-.684,4.763,-.689,4.764,-1.048,10.466,-1.061,
  10.476,4.587,18.941,4.872,18.727,6.821,46.598,7.074,47.014,-16.696,
  26.359,-15.08,1.493,-7.83,.642,-4.802])
 outline(g,q,[57.182,-3.349,63.401,-3.244,63.356,-17.056,57.147,-17.048])
}
function terrace(f,l,g){
 const q=terraceFrame(f)
 if(g)officeWalls(f,q,g)
 else clock(q,l)
 clockPlaza(q,l,g)
 storefronts(q,l,g)
 lights(q,l,g)
 wells(f,q,l,g)
 collegeEntry(f,l,g)
 garageLane(q,l,g)
 roofs(q,l,g)
 rearYard(f,l,g)
 storefront(f,l,g)
 marketOxford(f,l,g)
 marketPatio(f,l,g)
 marketHall(f,l,g)
}
export const clockAndMarket={
 ...site(65624,terrace,(f,g)=>terrace(f,0,g),p),
 grade:(x,z)=>driveGrade(base,x,z)??p.grade(x,z),
 extra(w){
  addLights(w,lot)
  addCars(w,lot)
 }
}
