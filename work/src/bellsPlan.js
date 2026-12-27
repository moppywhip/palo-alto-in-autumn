// The bookshop faces Emerson. Dimensions are metres. Shop x increases
// toward Mac's and d is positive toward the High Street parking lot.
import {Frame} from './mesh.js'
import {pi,abs,clamp} from './palette.js'
export const shopFrame=(b,h=0)=>new Frame(b,-9.505,83.32,-pi*.5,h)
export const low=.162,high=3.218,balcony=10.299
export const foot=10.96,head=15.488,nTreads=16
export const bookGrid=[-40.5,79.375,265,64,261,32]
export function inBell(x,z){return x< -9.498&&x> -40.24&&z>79.864&&z<86.776}
export function bellHeight(x,z){
 if(!inBell(x,z))return null
 const d=-9.505-x
 // Both balconies look out over the ground floor. Glass book cabinets
 // fill the bays immediately below the rail, so that each accessible
 // position has only one walking surface, including at the landings.
 if(d>=balcony&&abs(83.32-z)>.846)return high
 return low+(high-low)*clamp((d-foot)/(head-foot))
}
export const ladders=[[-1,7.926],[1,3.583]]
export const frontTables=[
 ['desk',-1.296,4.967,1.666,3.011],
 ['new',1.447,5.175,.853,1.913],
 ['cards',.973,8.224,.861,1.23],
 ['folio',-1.118,8.22,.849,1.426]
]
export const highTables=[
 ...[17.73,19.623,21.516,23.409].map((d,i)=>['west'+i,-1.726,d,2.396,.651]),
 ...[18.293,20.589,22.885].map((d,i)=>['east'+i,1.757,d,2.351,.729]),
 ['map',.144,25.881,1.238,1.803],
 ['window',-1.773,28.104,1.796,.678]
]
export function bellGuests(at){
 const ground=shopFrame(null,low),gallery=shopFrame(null,high)
 at(ground,-1.285,-5.334,.076,2,37,.982)
 at(ground,2.487,-7.032,-.117,0,34,.919)
 at(ground,-2.49,-9.011,pi+.111,1,29,1.025)
 at(gallery,-1.918,-10.971,1.38,1,23,.955)
 at(gallery,1.411,-21.453,pi*.5+.138,0,28,.986)
 at(gallery,-2.417,-25.322,pi-.137,0,20,1.018)
}
export function bellWalls(g){
 const q=shopFrame(null)
 for(let s of [-1,1]){
  // Outer walls, full-height stacks and the two recessed display windows.
  g.rect(q,s*3.218,-15.354,.492,30.731,.05)
  g.rect(q,s*2.097,-.754,2.591,1.703,.043)
  // Tall cabinets below the balcony, balustrade above.
  g.rect(q,s*2.015,-10.195,2.373,.689,.046)
  g.rect(q,s*1.051,-12.774,.572,5.689,.051)
 }
 for(let [s,d]of ladders)g.rect(q,s*2.681,-d,.637,.563,.038)
 for(let [,x,d,w,l]of [...frontTables,...highTables])g.rect(q,x,-d,w,l,.038)
 g.rect(q,0,-29.887,6.533,1.696,.043)
 bellGuests((q,x,z)=>g.post(q,x,z,.223))
}

