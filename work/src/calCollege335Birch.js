// @ts-check
// Looking south on Birch in the summer street sequence, the first
// little red car is just beyond a narrow table with a timber lattice.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi,rng} from './palette.js'
import {tuft} from './garden.js'

/** @param {Frame} f @param {Detail} l */
export function parkingTable(f,l){
 const stone=0x897869,white=0xe3dcc9,wood=0x956549,iron=0x867669
 const q=f.sub(119.863,-178.621,pi/2+.025)
 q.box(0,.957,.016,1.591,.108,.529,white,M.PLANK)
 for(let s of [-1,1]){
  q.box(s*.767,.679,-.276,.065,1.144,.069,wood,M.PLANK)
  for(let t of [-1,1])q.box(s*.741,.51,t*.215,.041,.803,.045,0xc7c5b9,M.METAL,31)
 }
 q.box(0,.769,-.263,1.544,.123,.072,wood,M.PLANK)
 for(let i=-3;i<=3;i++)q.box(i*.186,1.022,-.283,.028,.492,.043,wood,M.PLANK)
 for(let i=0;i<3;i++)q.box(0,.892+.151*i,-.247,1.55,.032,.041,wood,M.PLANK)
 if(!l)return
 q.box(-.392,.944,.295,.658,.069,.024,0xc7c3ae,M.PLANK)
 q.box(.373,.944,.296,.681,.069,.025,0xc7c3ae,M.PLANK)
 for(let u of [-.393,.361])q.box(u,.944,.316,.086,.014,.032,iron,M.IRON)
 // Birch has a brown, narrow planting strip that ends at the apron.
 const r=rng(633564)
 for(const [z,Z]of [[-180.116,-170.303],[-169.117,-157.763],[-156.562,-144.771]]){
  const p=f.sub(119.815,(z+Z)*.5,pi/2+.003)
  p.flat(0,.144,0,Z-z,1.148,0x97724a,M.SOIL)
  for(const s of [-1,1])p.flat(0,.146,s*.58,Z-z,.022,stone,M.CONCRETE)
  if(l===2)for(let i=0;i<14;i++){
   tuft(p,(Z-z)*r.b(-.459,.471),.143,r.b(-.456,.451),r.b(.086,.176),r.b(.072,.133),r.pick([0x657539,0x977643]),r)
  }
 }
 for(const z of [-177.461,-170.479,-163.412,-157.013,-150.697,-144.609]){
  f.flat(116.984,.024,z,.104,1.167,white,M.WHITELINE)
  f.flat(117.387,.025,z,.726,.088,white,M.WHITELINE)
 }
}
