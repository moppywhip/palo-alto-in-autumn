// @ts-check
// The three frontages share the same civic outline. Model their setbacks,
// table aisles and service court independently of the roof polygon.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi} from './palette.js'
import {apron,ash,site} from './calAshPlan.js'
import {square} from './willowApproachCraft.js'
import {parkingSign} from './calParkCurb.js'
import {optometry,opticsWalls,join} from './calBirchOptometry.js'
import {naschmarkt,restaurantWalls,party} from './calNaschmarkt.js'
import {street,curb,start,end,level,parklet,patioWalls} from './calNaschPatio.js'
import {salon,salonWalls,alley} from './calJulianChase.js'
import {back,backWalls} from './calBirchShopsBack.js'

const paving=apron(),frame=ash(null)
paving.slab(122.067,124.493,-92.361,-85.39,0x995e46,M.BRICKWALK,.169)
paving.slab(122.077,123.88,-85.382,join-.003,0x92553e,M.BRICKWALK,.166)
paving.slab(124.501,129.657,-92.358,-90.269,0xb3a38f,M.CONCRETE,.154)
paving.slab(129.666,147.868,-92.361,-91.513,0xb7ad9c,M.CONCRETE,.156)
paving.slab(121.527,123.799,join,party-.003,0x974e36,M.BRICKWALK,.16)
paving.slab(121.562,122.834,party+.006,alley+.168,0xa45e40,M.BRICK,.158)
paving.slab(143.267,147.895,-77.697,-58.179,0xa19785,M.CONCRETE,.154)
paving.put(frame,square((street+curb)*.5,(start+end)*.5,curb-street,end-start),level,0x816856,M.STRIP_OAK,.003)

const binU=120.258,binV=-87.336,postU=120.094,postV=-67.17
/** @param {Frame} q @param {Detail} l */
function litter(q,l){
 q.pole(0,0,.138,.746,.304,0xb0a393,M.AGGREGATE,.318,17,'end')
 q.pole(0,0,.87,.084,.331,0xada599,M.STONE,.333,17)
 q.pole(0,0,.943,.136,.266,0x373530,M.MATTE,.249,13)
 q.pole(0,0,.941,.164,.274,0xe5e0d7,M.METAL,.242,16,'end')
 q.pole(0,0,1.097,.091,.243,0xece6dc,M.METAL,.166,16,'end')
 q.pole(0,0,1.187,.037,.168,0xece6dc,M.METAL,.046,14,'end')
 if(!l)return
 for(const a of [0,pi]){
  const s=q.sub(0,0,a)
  s.box(0,1.003,.254,.279,.098,.043,0x252625,M.MATTE,31)
  s.box(0,1.06,.252,.295,.023,.073,0xe4ddd2,M.METAL,31)
 }
}
/** @param {Frame} f @param {Detail} l */
function lane(f,l){
 // White entrance arrow, centre gutter and a group of inspection covers
 // beside the base of the metal stair.
 const q=f.sub(121.737,-55.234,-pi/2),paint=0xcdc9bd
 q.flat(0,.15,-.213,.187,.858,paint,M.WHITELINE)
 q.b.tri(q.p(-.522,.151,.183),q.p(0,.151,.943),q.p(.522,.151,.183),paint,M.WHITELINE)
 f.flat(136.19,.142,-55.183,26.473,1.236,0xb2a99c,M.CONCRETE)
 f.flat(150.235,.144,-54.001,1.39,2.499,0xb5ab99,M.CONCRETE)
 for(const z of [-54.868,-54.007,-53.187]){
  f.pole(150.211,z,.143,.007,.357,0x4d4842,M.METAL,.352,18,'end')
  f.pole(150.211,z,.15,.006,.312,0x69635a,M.METAL,.309,18,'end')
  if(l===2)for(let i=-3;i<=3;i++)f.flat(150.211,.159,z+i*.073,.569-.027*i*i,.022,0x3a3836,M.METAL)
 }
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 optometry(f,l)
 naschmarkt(f,l)
 parklet(f,l)
 salon(f,l)
 back(f,l)
 // The junction already supplies the stop and crossed street blades.
 parkingSign(f.sub(postU,postV,.387),l)
 litter(f.sub(binU,binV,.46),l)
 lane(f,l)
 // The wheel stop protects the south end of the dining deck.
 f.box(118.538,.056,-66.831,1.307,.112,.158,0x363536,M.MATTE,31)
 if(l){
  for(let x of [118.037,118.386,118.708,119.048])f.flat(x,.115,-66.829,.156,.138,0xe3dfd4,M.WHITELINE)
  for(let z of [-91.258,-90.561,-89.864,-89.167,-88.47])f.flat(119.674,.147,z,.126,.689,0xba3932,M.MATTE)
  for(let z of [-66.383,-59.777]){
   f.flat(117.427,.011,z,.724,.086,0xe5decd,M.WHITELINE)
   f.flat(117.432,.013,z+.353,.093,.714,0xe3ddce,M.WHITELINE)
  }
 }
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 opticsWalls(f,g)
 restaurantWalls(f,g)
 patioWalls(f,g)
 salonWalls(f,g)
 backWalls(f,g)
 g.post(f,postU,postV,.063)
 g.post(f,binU,binV,.331)
}
export const birchShops=site(44687,draw,walls,paving)
