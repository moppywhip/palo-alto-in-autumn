// @ts-check
// 2290 Birch. The parapet turns twice towards College. The windows
// stop above a high sill, with a clear strip over each privacy shade.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,tint} from './palette.js'
import {sign} from './atlas.js'
import {entry} from './display.js'
import {site,outline} from './calAshPlan.js'
import {service,shutter,units} from './calAshMasonry.js'
import {ring,perimeter} from './willowApproachCraft.js'
import {court,dentalGarden,dentalWalls} from './calBirchDentalWalk.js'

const gray=0x909296,shade=0x6d6e71,aluminum=0xd3d3c9,pale=0xe2ded2
const iron=0x454449,reveal=0x464549,top=2.968,head=2.692
const overhang=[0,0,8.33,0,8.33,-1.79,20.29,-1.79,20.29,-2.41,30.39,-2.41,
 30.39,-13.73,18.78,-13.73,18.78,-12.21,3.9,-12.21,3.9,-14.12,0,-14.12]
const shell=[0,0,.238,0,.238,-.271,6.355,-.271,6.355,-.003,6.533,-.003,
 6.533,-2.986,8.386,-2.986,8.386,-1.923,20.125,-1.923,20.125,-2.568,
 28.066,-2.568,28.066,-2.939,30.39,-2.939,...overhang.slice(12)]

/** @param {Frame} q @param {Detail} l @param {number} a @param {number} b @param {number} n
 * @param {number} y @param {number} h @param {number} seed
 */
function ribbon(q,l,a,b,n,y,h,seed){
 const step=(b-a)/n,w=step-.078,W=w/2
 q.box((a+b)/2,y,.014,b-a+.052,h+.079,.062,reveal,M.METAL,29)
 q.box((a+b)/2,y-h/2-.027,.051,b-a+.088,.058,.197,shade,M.METAL,29)
 for(let i=0;i<n;i++){
  const x=a+step*(i+.5),v=q.sub(x,.044),r=(seed+i*3)%7
  v.box(0,y,.016,w,h,.058,aluminum,M.METAL,29)
  for(const s of [-1,1]){
   const u=s*(W-.01)*.5,t=y+h/2-.029,b=y-h/2+.032
   v.front(u,y,.053,W-.047,h-.052,r<3?0x485e61:0x445859,M.WINDOW)
   const edge=t-h*(.24+.05*((r+(s===1?1:0))%3))
   v.front(u,(b+edge)/2,.059,W-.051,edge-b,r===1?0x9ca9a4:0x83928e,M.BLINDS)
   if(l===2){
    v.front(u,edge,.063,W-.054,.016,0xddd7cb,M.METAL)
    v.front(u,edge+.024,.064,W-.056,.018,iron,M.METAL)
   }
  }
  if(l)v.box(.004,y,.048,.025,h-.018,.056,aluminum,M.METAL,29)
 }
 if(l)for(const x of [a+.446,b-.421])shutter(q,l,x,.303,.008,.298,.118,shade)
}

/** @param {Frame} f @param {Detail} l */
function back(f,l){
 const q=f.sub(90.4,-109.92)
 ribbon(q,l,4.196,9.934,3,2.125,.945,3)
 ribbon(q,l,11.031,12.302,1,2.099,.972,4)
 service(q,l,.914,0,pale,.945,2.072)
 if(l)for(let i=0;i<4;i++){
  const x=2.721+i*.071,y=2.906-i*.069
  q.pipe([.026,y,.057],[x,y,.057],.026,shade,M.METAL,.024,6)
  q.pole(x,.057,.157,y-.155,.025,shade,M.METAL,.024,6,false)
  q.pipe([1.48+i*.068,1.911,.045],[1.48+i*.068,y,.055],.024,0xb2aca2,M.METAL,.023,6)
  for(const u of [.507,1.673,2.327])q.box(x,u,.05,.066,.032,.089,aluminum,M.METAL,29)
 }
 const side=f.sub(92.31,-128.7,pi/2)
 service(side,l,2.891,0,0x999692,1.026)
 ribbon(side,l,5.327,11.926,4,2.067,.924,2)
}

/** @param {Frame} q @param {Detail} l */
function doors(q,l){
 const vestibule=q.sub(7.452,-2.901)
 entry(vestibule,0,0,1.312,2.563,aluminum,l,'2290',false,2.254,.169)
 vestibule.front(0,1.351,-.077,1.642,2.396,0x41545a,M.WINDOW)
 vestibule.box(0,2.664,.948,.625,.057,.218,0xdfdac0,M.GLOW)
 const last=q.sub(29.059,-2.847)
 entry(last,0,0,1.024,2.481,pale,l,'C',false,2.184,.173)
 last.front(0,1.313,-.081,1.164,2.396,0x4e5d62,M.WINDOW)
 if(!l)return
 for(const [i,s]of [...'2290'].entries())sign(q,.118,2.614-i*.247,.016,.169,.241,s,iron,'Sans',793,0)
 for(let i=0;i<4;i++){
  const u=9.042+(i%2)*.732,y=1.229+.693*Math.floor(i/2)
  q.box(u,y,-1.897,.275,.303,.106,tint(shade,i%2?.938:1),M.METAL,29)
  q.front(u,y+.061,-1.838,.223,.031,iron)
  if(i>0)sign(q,u,y-.045,-1.834,.137,.099,'CBA'[i-1],pale,'Sans',524,0)
 }
}

/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 const q=f.sub(104.52,-109.92,-pi/2)
 perimeter(q,shell,(v,i)=>v.front(0,(head-.032)/2,0,v.len,head+.032,i===6?shade:gray,M.STUCCO))
 perimeter(q,overhang,(v,i)=>{
  v.front(0,(top+head)/2,0,v.len,top-head,gray,M.STUCCO)
  // Let the flashing on the returns cap the cut ends of the long runs.
  v.box(0,top,.001,v.len+(i%2?.081:-.086),.058,.083,shade,M.METAL,17)
 })
 f.b.poly([ring(q,overhang)],top,0xb3aba1,M.AGGREGATE)
 // Keep the roof return over the door, including its underside.
 for(const [a,b,z,d]of [[0,8.33,0,3.327],[8.33,20.29,-1.79,1.45],[20.29,30.39,-2.41,1.025]]){
  q.box((a+b)/2,head+.046,z-d/2,b-a,.092,d,0xaaa89e,M.STUCCO,32)
 }
 ribbon(q.sub(0,-.271),l,.347,6.246,4,2.012,1.178,2)
 ribbon(q.sub(0,-1.923),l,11.117,19.815,5,2.063,1.125,4)
 ribbon(q.sub(0,-2.568),l,20.321,27.878,4,2.069,1.106,1)
 doors(q,l)
 back(f,l)
 units(f,l,top,[[96.946,-134.389,1.935,1.332,.757],[93.557,-137.062,1.174,1.277,.478],
  [96.587,-126.044,1.113,1.09,.341],[97.916,-116.401,1.102,1.247,.366]])
 if(l)for(const [x,z]of [[96.177,-124.274],[99.914,-118.177],[94.432,-118.14],[94.646,-132.074],[101.045,-131.385]]){
  f.box(x,3.029,z,.869,.192,.852,aluminum,M.METAL,31)
  f.box(x,3.131,z,.695,.067,.688,0xd3ccbc,M.COATED_GLASS,31)
 }
 dentalGarden(f,l)
}
/** @param {Frame<null>} f @param {Obstacles} g */
function walls(f,g){
 outline(g,f.sub(104.52,-109.92,-pi/2),shell)
 dentalWalls(f,g)
}
export const dental=site(44720,draw,walls,court)
