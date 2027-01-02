// @ts-check
/** @import {RoofFace,RoofFit} from '../types/homes.js' */
import {fitHips,traceEaves} from './roofJunctions.js'

// The broad arch above the balcony and two pairs of shallow eyebrows
// interrupt the same continuous line of slate. The survey merged them
// into a low straight gutter. Use the ridge and the ends of that gutter
// as controls. Values in this module are in the survey's millimetres.
export const heads=[
 [-7050,735,361,10],[-5180,746,317,10],[0,1894,1188,28],
 [5180,746,317,10],[7050,735,361,10]
]

/** @type {RoofFit} */
export function eyebrowRoof(row){
 const [x,z,old,faces,,drip]=row[10]
 const v=old.slice()
 const ridge=old[15],seam=old[3],height=5860,slope=(old[17]-height)/(seam-ridge)
 const fall=.302
 if(row[0]!==50951||old[6]!==seam||faces[0][2].join()!=='0,1,2,3,4,5,6')
  throw Error('Check the front eave on '+row[0])
 for(const i of [0,1,2,3,4,14,16,30,32,33,34]){
  const d=v[i*3]-seam
  v[i*3+2]=Math.round(height-d*(d>0?fall:slope))
 }
 /** @type {RoofFace[]} */
 const roof=faces.filter((_,i)=>![0,2,3,8,9,10].includes(i))
 for(const i of [2,3,8,10])roof.push(...fitHips(v,faces[i][2]))
 /** @param {number} a @param {number} b @param {number} h */
 function knot(a,b,h){
  const i=v.length/3
  v.push(Math.round(a),Math.round(b),Math.round(h))
  return i
 }
 const back=[0,1],lip=[33]
 let last=1
 for(const [center,riseRadius,rise,n] of heads){
  let prior=-1
  for(let j=0;j<=n;j++){
   const t=j*Math.PI/n
   const b=Math.round(1479-center+riseRadius*Math.cos(t))
   const lift=Math.round(rise*Math.sin(t))
   const u=Math.round(v[99]+(v[102]-v[99])*(b-v[100])/(v[103]-v[100]))
   const B=knot(seam-lift/slope,b,height+lift)
   const F=knot(u,b,height+lift-fall*(u-seam))
   const a=back.at(-1)??0,c=lip.at(-1)??0
   if(!j)roof.push([-302,0,[last,c,F,B]])
   else{
    // Join at the measured break in pitch, so the underside is continuous too.
    const mid=j===n?B:knot(seam,b,height+lift)
    const inner=[...new Set([a,prior,mid,B])]
    roof.push(...fitHips(v,inner),...fitHips(v,[prior,c,F,mid]))
    prior=mid
   }
   if(!j)prior=B
   back.push(B)
   lip.push(F)
   last=B
  }
 }
 roof.push([-302,0,[last,lip[lip.length-1],34,2]])
 roof.push([-Math.round(slope*1000),0,[...back,2,3,4,5,6]])
 const outline=drip.flatMap(i=>i===33?lip:[i])
 return [x,z,v,roof,traceEaves(row,v,roof),outline]
}
