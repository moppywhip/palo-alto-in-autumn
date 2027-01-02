// @ts-check
// Planting strips between the driveway cuts on College. The ground
// survey already models the sidewalk, curved returns and ramp flares.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,rng,tint} from './palette.js'
import {tuft} from './garden.js'

const bark=0x957253,chips=0xb48c63,grit=0xb8946f,earth=0x806049
const stone=0xb6a592
// Each bed is in the same frame as its house. End the soil before
// the concrete aprons, the private stepping paths and the corner ramp.
const beds=new Map([
 [325,[[136.921,145.951,chips],[151.077,152.577,earth]]],
 [335,[[123.418,130.642,grit],[131.917,136.914,grit]]],
 [315,[[156.512,161.353,earth],[162.655,167.445,bark]]],
 [305,[[171.363,176.45,chips],[177.466,183.025,grit]]],
 [301,[[184.028,190.357,grit],[191.643,195.747,chips]]],
 [285,[[203.967,206.939,earth],[208.092,212.401,bark]]],
 [277,[[216.554,219.122,bark],[220.473,226.827,earth]]],
 [261,[[239.379,242.407,bark],[243.966,247.895,bark]]],
 [255,[[251.408,255.381,bark],[257.239,259.307,bark]]]
])
/** @param {Frame} f @param {Detail} l @param {number} address */
export function verge(f,l,address){
 const r=rng(528*address)
 for(const [a,b,c]of beds.get(address)??[]){
  const x=(a+b)/2,z=-183.449+.00147*(x-155),d=b-a
  const q=f.sub(x,z,.00147)
  q.flat(0,.144,0,d,1.319,c,M.SOIL)
  if(!l)continue
  for(const s of [-1,1]){
   q.flat(0,.146,s*.669,d,.022,stone,M.CONCRETE)
   q.flat(s*(d*.5-.009),.146,0,.022,1.283,0xb5a08b,M.CONCRETE)
  }
  for(let i=0;i<d;i++){
   const u=r.b(-.417,.417)*d
   tuft(q,u,.14,r.b(-.512,.542),r.b(.067,.187),r.b(.072,.162),r.pick([0x857039,0xa08043,0x7c7237]),r)
  }
  if(l!==2)continue
  for(let i=0;i<d*6;i++){
   const stick=q.sub(r.b(-.47,.47)*d,r.b(-.573,.573),r.b(-2,2))
   stick.flat(0,.149+i*.00024,0,r.b(.013,.037),r.b(.052,.145),tint(c,r.b(.645,1.231)),M.BARK)
  }
 }
 if(address===325){
  // Timber supports flank the new planting at the west side of the cut.
  const s=f.sub(144.534,-183.173,-.139)
  if(l)for(const y of [.957,1.637])s.box(0,y,.021,.676,.044,.017,0x434938,M.MATTE)
  for(const sign of [-1,1]){
   s.pole(.319*sign,0,.14,1.927,.035,0x8a6847,M.PLANK,.032,7)
   if(l)s.pole(.319*sign,0,2.059,.018,.035,0xb79c76,M.PLANK,.031,7)
  }
 }
 if(address===305){
  const q=f.sub(180.923,-183.247,-.023)
  q.box(0,.464,0,.308,.637,.224,0xc1bcab,M.METAL,31)
  q.box(0,.796,0,.355,.048,.279,0x8b8d82,M.METAL,31)
  if(l){
   q.box(0,.482,-.117,.253,.514,.024,0xaaa99b,M.METAL,31)
   q.box(0,.676,-.14,.069,.021,.045,0x43483f,M.IRON)
  }
 }
 // Uneven sandstone steps between the rain strip and a parked car.
 if(address===301&&l){
  const flags=[[185.197,.599,-.13],[186.286,.717,.066],[186.989,.328,-.427],[188.117,.761,.133],
   [188.948,.449,-.079],[189.798,.34,.217],[192.166,.524,-.115],[194.454,.531,-.071]]
  for(const [x,w,angle]of flags){
   const p=f.sub(x,r.b(-183.608,-183.194),angle)
   p.box(0,.147,0,w,r.b(.026,.045),r.b(.373,.611),tint(stone,r.b(.947,1.195)),M.STONE,31)
  }
 }
}
