// Existing-conditions inventory on TM-2 (July 2024), registered to the
// corners of the low roof. Heights from the 3DEP canopy, spread estimated
// from neighbouring crowns. References and uncertain matches in the notes.
import {Frame,inside,bounds} from './mesh.js'
import {rng} from './palette.js'

const frame=new Frame(null,470,-754,-.2583)
// Family, crown mesh, registered u,v, height, radius, diameter in metres.
// Last entries identify earlier single canopy peaks by their map coordinates.
const grove=[
 [4,12,-58.59,-15.64,20.43,8.84,.99,408.36,-751.19],
 [2,13,-34.01,-1.27,12.1,2.79,.25],
 [2,13,-35.13,-1.74,12.6,2.565,.28,435.75,-746.25],
 [2,13,-34.28,-2.92,12.16,2.706,.23],
 [2,13,-32.86,-7.83,13.19,2.844,.18],
 [2,13,-32.09,-10.3,14.24,3.131,.28],
 [3,3,-31.17,-17.48,14.97,8.78,.89,434.75,-761.75],
 [1,10,-28.14,-22.91,9.671,3.228,.30],
 [5,5,-30.95,-28.18,6.973,2.637,.15],
 [5,5,-28.69,-28.68,7.413,2.439,.13,434.25,-774.25],
 [6,6,-17.32,-24.4,6.91,4.56,.76,446.75,-774.25],
 [5,5,-25.9,-32.38,6.33,3.673,.41],
 [1,10,-11.79,-28.81,6.5,2.689,.30],
 [1,10,-14.86,-30.92,8.38,2.607,.20],
 [1,10,-10.49,-32.01,8.77,2.68,.23],
 [1,1,-15.92,-35.82,15.61,5.33,.43],
 [5,5,-12.77,-37.24,15.743,6.791,.91,448.2,-783.86],
 [1,1,3.71,-37.57,15.939,5.934,.58,462.25,-789.75],
 [1,1,12.55,-36.79,17.699,6.173,.53,472.25,-791.75],
 [6,14,6.86,-47.84,4.298,2.135,.46],
 [6,6,15.1,-48.39,6.77,3.55,.23,471.39,-803.97],
 [1,10,20.51,-30.26,5.773,2.299,.23],
 [1,10,28.30,-26.32,5.552,2.129,.20],
 [1,10,22.21,-29.37,5.989,2.357,.20,484.25,-787.25],
 [6,14,31.22,-23.54,4.162,2.086,.38],
 [1,10,26.55,-25.91,5.733,2.164,.23],
 [1,10,27.34,-23.43,5.617,2.194,.23],
 [3,3,37.59,-30.04,11.263,5.773,.38,497.25,-792.25],
 [2,13,25.14,-5.64,13.412,3.325,.43,493.25,-769.25],
 [2,13,25.15,-3.17,11.443,2.976,.25],
 [2,13,27.5,-3.94,10.8,2.743,.28],
 [3,3,-32.53,44.82,10.491,6.753,.61,447.75,-702.75],
 [3,3,-26.51,20.942,16.29,8.237,.76,449.25,-726.25],
 [3,3,-27.34,31.09,15.493,7.873,.99,448.75,-717.25],
 [3,3,-21.84,34.5,14.008,7.611,1.12,460.25,-716.25],
 [3,3,-17.66,39.42,11.942,5.617,.38],
 [4,4,-7.74,39.63,31.1,6.981,1.22],
 [4,4,-3.79,39.9,31.7,7.576,1.22,476.25,-714.75],
 [1,1,7.98,34.62,6.019,2.767,.28,486.67,-721.92],
 [4,4,47.32,-14.96,16.889,4.343,.36,511.25,-779.75],
 [3,3,48.97,-11.19,10.579,3.711,.3],
 [3,3,49.26,-10.2,10.971,3.034,.2],
 [3,3,48.64,-8.4,11.949,5.242,.56]
]
export function willowGrove(data){
 const r=rng(3729)
 for(let [family,mesh,u,v,h,width,dia,x,z]of grove){
  const t=x===undefined?null:data.t.find(t=>t[0]===x&&t[1]===z)
  const [X,,Z]=frame.p(u,0,v)
  const sway=()=>Math.round(r.b(-64,64))
  const shape=[mesh,sway(),sway(),sway(),sway(),sway(),sway()]
  const tree=[+X.toFixed(3),+Z.toFixed(3),family,h,width,dia,3,0,shape]
  if(t)t.splice(0,t.length,...tree)
  else data.t.push(tree)
 }
}

// LiDAR sometimes classified a parked car or the eaves as understory.
// Keep the planting beds. Only clear shrub cores on the corrected paths,
// parking rows and walls. The creek's own bank vegetation is untouched.
export function clearPlanted(data,paths){
 const a=data.shrub
 if(!a)return
 const [x0,z0,x1,z1]=bounds(paths.flat())
 let i=0
 for(let j=0;j<a.length;j+=3){
  const x=a[j]/8,z=a[j+1]/8
  if(x>=x0&&z>=z0&&x<=x1&&z<=z1&&paths.some(p=>inside(x,z,p)))continue
  a[i++]=a[j];a[i++]=a[j+1];a[i++]=a[j+2]
 }
 a.length=i
}
