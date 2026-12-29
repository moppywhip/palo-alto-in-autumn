// Building N. Shared corners on the west side of Clarion Court, traced
// from the lease lines and registered to roof and canopy returns. The
// window side of each suite is the first edge, with its own local axes.
import {site,along,room,footprint,point} from '../stanfordMall/axis.js'
import {pi} from '../palette.js'
export const northPlaza=[
 [-265.11,62.843],
 [-280.463,63.025],
 [-288.073,70.823],
 [-295.06,77.984],
 [-294.937,88.312],
 [-308.434,102.379],
 [-317.861,111.946],
 [-310.462,119.229],
 [-306.637,118.839],
 [-301.164,118.776],
 [-279.66,118.521],
 [-273.702,118.449],
 [-264.452,118.341],
 [-264.719,95.803],
 [-269.321,95.857],
 [-269.49,81.559],
 [-264.889,81.504],
 [-272.243,86.293],
 [-269.434,86.26],
 [-279.843,103.108],
 [-279.806,106.21],
 [-301.276,109.373],
 [-298.289,87.523],
 [-298.42,76.472],
 [-281.96,59.551],
 [-271.349,59.425],
 [-271.307,62.916],
 [-296.133,89.68],
 [-270.41,106.099],
 [-270.396,107.26],
 [-273.103,107.292],
 [-273.082,109.043],
 [-273.813,109.052],
 [-301.314,122.463],
 [-281.892,122.232],
 [-281.936,118.548]
]
export const plotN=ids=>ids.map(k=>northPlaza[k])
export const outerN=plotN([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,18,15,16])
export const eavesN=plotN([27,22,23,24,25,26,1,2,3,4])
export function boutique(name,number,path,door,w,reach,entry=-1.65){
 const [a,b]=path
 const frame=(batch,y=.162)=>{
  const p=along(site(batch,y),a,b)
  return p.sub(-p.len/2,0)
 }
 let q=frame(null),x=q.x,z=q.z
 const p=footprint(site(null),path)
 const points=[]
 for(let j=0;j<p.length;j+=2)
  points.push([(p[j]-x)*q.u+(p[j+1]-z)*q.v,(p[j+1]-z)*q.u-(p[j]-x)*q.v])
 const r=room(name,p,point(q,door,entry),q.y)
 r.address=number+' Stanford Shopping Center'
 r.arrival=[...point(q,door,reach),q.a-pi/2]
 return {name,number,q,frame,r,path,p:points,w:points[1][0],entry:door,width:w}
}
export const cartier=boutique('Cartier','305A',plotN([0,1,2,17,18,15,16]),9.119,2.474,5.248)
export const chanel=boutique('Chanel','313',plotN([2,3,4,19,20,28,29,30,31,32,11,12,13,14,18,17]),7.563,2.426,5.264)
export const hermes=boutique('Hermès','317B',plotN([4,5,21,9,10,19]),9.74,2.633,5.426)
export const shreve=boutique('Rolex Boutique Shreve & Co.','329',plotN([5,6,7,8,9,21]),5.267,2.416,5.116)
export const nShops=[cartier,chanel,hermes,shreve]

export const wellH=[[6.047,-10.366],[13.621,-10.366],[13.621,-15.744],[6.047,-15.744]]
