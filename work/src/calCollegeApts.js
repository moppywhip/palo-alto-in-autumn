// @ts-check
// 245 College. Lower clapboards recessed beneath pairs of projecting
// joists, vertical battens upstairs and a sliding light around the corner.
/** @import {Batch,Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng} from './palette.js'
import {site,ash,apron,wall,solids} from './calAshPlan.js'
import {slider,paneling,rooflines,courtyard,stucco,boards,sand,bronze,courtWalls} from './calCollegeCourt.js'
import {square} from './willowApproachCraft.js'
import {course} from './woodwork.js'
import {bush,tuft} from './garden.js'
import {sign} from './atlas.js'

const iron=0x352f2a,door=0x453125,lamps=0xffde98
const walk=.16,porch=.617,face=-.759,address=-.618
/** @template {Batch|null} B @param {Frame<B>} f */
const frame=f=>f.sub(268.327,-178.11,pi+.0067)
const grade=apron(),q=frame(ash(null))
grade.put(q,[-5.868,-.811,5.607,-.897,5.445,4.491,-5.778,4.529],.13,0x65723c,M.GRASS)
grade.put(q,[-1.361,.143,.146,.125,.166,4.673,-1.216,4.682],walk,0xb7aa9c,M.CONCRETE)
grade.put(q,square(address,-.143,2.011,1.296),porch,sand,M.CONCRETE)
for(let j=0;j<2;j++)
 grade.put(q,square(address,.672+j*.334,1.841,.334),porch-(j+1)*(porch-walk)/3,0xb5a38a,M.CONCRETE,.061,2)
grade.put(ash(null),[259.67,-182.735,263.134,-182.735,262.759,-178.628,262.816,-177.099,
 262.865,-169.109,265.855,-169.132,265.775,-156.821,261.587,-156.623,260.464,-156.775,
 260.323,-166.521,260.275,-175.045],.162,0xb8aa98,M.AGGREGATE)
grade.put(q,[-5.759,-.981,-1.617,-.948,-1.596,1.219,-2.456,1.602,-4.844,1.251,-5.74,.969],.147,0x71573f,M.SOIL)
grade.put(q,[.462,-.804,5.548,-.817,5.393,.817,4.727,1.161,2.971,.754,1.463,1.495,.637,1.636],
 .151,0x75583c,M.SOIL)

/** @param {Frame} p @param {Detail} l @param {number} y @param {number} size @param {boolean} lit */
function lantern(p,l,y,size,lit){
 const f=p.sub(0,0,0,y),r=size*.37,light=lit?lamps:0xb1a994
 f.pole(0,0,-.134*size,.316*size,r*.657,light,lit?M.GLOW:M.GLASS,r,6)
 f.pole(0,0,.159*size,.157*size,r*1.16,iron,M.IRON,.043*size,6)
 f.pole(0,0,-size*.231,size*.11,r*.217,iron,M.IRON,r*.791,6)
 if(!l)return
 f.pole(0,0,.312*size,.099*size,.037*size,iron,M.METAL,.021*size,6)
 for(let i=0;i<6;i++){
  const a=i*pi/3,u=Math.cos(a)*r,v=Math.sin(a)*r
  f.pipe([u*.659,-.134*size,v*.659],[u,.171*size,v],.011,iron,M.METAL,.012,5)
 }
}
/** @param {Frame} q @param {Detail} l */
function porchDetail(q,l){
 const p=q.sub(address,face)
 p.box(0,1.697,.043,1.414,2.296,.122,sand,M.PLANK,29)
 p.box(0,1.664,.106,1.189,2.167,.137,door,M.PLANK,29)
 p.box(0,.641,.176,1.292,.049,.179,bronze,M.METAL,31)
 if(l){
  for(let s of [-1,1]){
   p.front(.279*s,1.144,.189,.471,.749,0x60412f,M.PLANK)
   p.front(.279*s,1.132,.202,.424,.716,0x4c3427,M.PLANK)
  }
  p.front(0,2.121,.204,.985,.903,0x544038,M.WINDOW)
  p.box(0,2.126,.222,.028,.916,.033,bronze,M.PLANK)
  p.box(0,2.128,.226,.985,.034,.035,bronze,M.PLANK)
  p.box(.484,1.538,.187,.099,.224,.086,0xa68347,M.METAL)
  p.ball(.489,1.558,.298,.051,0xb39450,M.METAL)
 }
 for(const s of [-1,1]){
  const x=s*1.017
  p.box(x,2.348,.061,.16,.42,.133,iron,M.IRON)
  p.pipe([x,2.264,.018],[x,2.264,.279],.023,iron,M.METAL)
  lantern(p.sub(x,.281),l,2.399,.424,true)
  p.box(x,1.587,.142,.527,.322,.194,iron,M.IRON)
  p.box(x,1.742,.139,.556,.04,.242,0x514237,M.METAL)
  if(l)p.front(x,1.647,.247,.129,.036,0xcba56e,M.METAL)
  const t=p.sub(.886*s,1.109)
  t.pipe([0,1.431,-.73],[0,1.431,.176],.023,iron,M.METAL)
  t.pipe([0,1.431,.162],[0,1.009,.842],.025,iron,M.METAL)
  t.pole(0,.847,.141,.875,.029,iron,M.METAL)
  t.pole(0,-.62,.604,.837,.024,iron,M.METAL)
  if(l)for(let j=0;j<8;j++){
   const z=-.504+j*.157,h=1.439-Math.max(0,z-.161)*.615
   t.box(0,(h+.573)/2,z,.018,h-.572,.025,iron,M.METAL,15)
  }
 }
 for(const x of [-4.141,3.13]){
  const t=q.sub(x,2.756)
  t.pole(0,0,.119,1.598,.039,iron,M.METAL,.026,7)
  t.pole(0,0,.12,.229,.087,iron,M.METAL,.053,8)
  lantern(t,l,1.768,.497,false)
 }
}
/** @param {Frame} q @param {Detail} l */
function exterior(q,l){
 const upper=q.sub(5.875,0,-pi/2),west=q.sub(5.516,0,-pi/2),lower=q.sub(0,face)
 q.box(.017,1.565,-4.762,10.998,3.251,8.006,stucco,M.CLAP,15)
 q.box(.064,4.442,-4.359,11.622,2.792,8.718,boards,M.PLANK,47)
 q.box(-1.563,1.502,-15.223,8.362,3.127,13.112,stucco,M.CLAP,12)
 q.box(-1.563,4.465,-15.034,8.362,2.799,12.798,boards,M.PLANK,12)
 q.box(.484,1.495,-26.5965,12.306,3.112,9.681,stucco,M.CLAP,15)
 q.box(.665,4.461,-26.428,12.724,2.82,10.018,boards,M.PLANK,47)
 // The front corner has glass almost to the edge of the building
 // on both elevations. The next window along the drive is narrower.
 paneling(q,l,-5.747,5.875,.325)
 paneling(upper,l,.019,8.705,.301)
 slider(q,l,-4.163,4.664,2.574,1.283)
 slider(q,l,4.532,4.607,2.23,1.32)
 slider(upper,l,1.684,4.596,2.704,1.259)
 slider(upper,l,6.937,4.599,2.269,1.061,true)
 slider(lower,l,4.035,1.85,2.168,1.284,true)
 slider(lower,l,1.498,2.103,.92,.999)
 slider(lower,l,-3.729,1.904,2.71,1.298)
 slider(west,l,6.75,1.875,2.177,1.251,true)
 for(const x of [-4.749,-2.508,-.253,2.018,4.376]){
  q.box(x,3.004,-.397,.147,.286,1.092,sand,M.PLANK,31)
  if(l)q.box(x,3.041,.135,.186,.226,.064,boards,M.PLANK,31)
 }
 porchDetail(q,l)
 if(!l)return
 course(lower,0,0,10.936,.139,2.91,0xc5b89c,l,.154,.009)
 course(west,4.728,0,7.889,.139,2.91,0xc0b397,l,.154,.009)
 sign(q,4.914,3.437,.043,.665,.22,'245',0x372923,'Serif',740,3)
 q.box(5.779,4.521,.012,.107,2.721,.077,trimColor,M.PLANK)
 // Water comes down from the eave, offsets at the upper floor
 // and turns back to the lower wall on the driveway side.
 const x=4.674
 for(const [a,b,z]of [[.309,3.008,-.294],[2.972,5.508,.097]])
  upper.pipe([x,a,z],[x,b,z],.039,bronze,M.METAL,.038,7)
 upper.pipe([x,2.994,-.298],[x,2.994,.099],.038,bronze,M.METAL)
 upper.pipe([x,5.496,.084],[x,5.496,.517],.036,bronze,M.METAL)
 upper.pipe([x,5.496,.506],[x,5.759,.506],.037,bronze,M.METAL)
 upper.pipe([x,.309,-.292],[x,.17,-.164],.036,bronze,M.METAL)
}
const trimColor=0xeee3d0
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 const q=frame(f)
 exterior(q,l)
 courtyard(q,l)
 rooflines(q,l)
 const r=rng(22453)
 for(const [x,z]of [[-2.153,.066],[.911,.221],[-4.962,.361],[4.776,.116]]){
  bush(q,x,.137,z,.643,r.b(.716,1.021),0x4d6430,r,l)
 }
 if(!l)return
 for(const x of [-1.801,.612]){
  q.pole(x,.012,.132,1.261,.028,0x705032,M.BARK)
  bush(q,x,1.213,.007,.391,.532,0x435229,r,l)
 }
 for(let i=0;i<21;i++)tuft(q,i<10?r.b(1.491,4.751):r.b(-5.032,-2.279),
  .148,r.b(.297,1.022),.427,r.b(.208,.609),r.pick([0x79773c,0x576031,0x9b8f49]),r)
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 const p=frame(f)
 solids(g,p,[[-5.482,5.516,face,-8.765],[-5.744,2.618,-8.667,-21.779],
  [-5.669,6.637,-21.756,-31.437]])
 for(const s of [-1,1])wall(g,p,address+.886*s,-.293,address+.886*s,1.197,.037)
 wall(g,p,-4.873,.345,-1.973,.126,.457)
 wall(g,p,.921,.226,4.61,.084,.436)
 for(const x of [-4.141,3.13])g.post(p,x,2.756,.077)
 courtWalls(p,g)
}
export const collegeCourt=site(44716,draw,walls,grade)
