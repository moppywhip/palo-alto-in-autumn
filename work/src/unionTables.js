// One coordinate system for the chairs, occupants, settings and service.
import {Frame} from './mesh.js'
import {pi} from './palette.js'
export function tables(b,table,seat){
 const f=new Frame(b,134.93,-11.43,0,.162)
 for(let j=0;j<7;j++){
  const p=f.sub(-2.489,-2.316-2.186*j,-pi*.5)
  table?.(p,j)
  if(!seat)continue
  for(let d of [-1,1])for(let s of [-1,1])seat(p.sub(s*.592,d*.318,s*pi/2),j,s,d)
 }
}
export const available=(j,s,d)=>d>0&&(j===1||j===6||j===3&&s===-1)
export const unoccupied=(j,s,d)=>j===1||j===6||j===3&&s===-1||d<0&&j%3!==2
export function unionTables(b){
 const out=[]
 tables(b,null,(chair,j,s,d)=>{
  if(!available(j,s,d))return
  const plate=chair.sub(0,.388,pi,.7865)
  out.push({id:'271-'+(j+1)+(s===1?'a':'b'),chair,plate,top:.464,approach:[133.847,chair.z]})
 })
 return out
}


// Each bundle of filaments is a single diffuse emitter. The white
// skylight wells and the strip behind the bottles give cooler fill.
export const pendants271=[2.251,6.023,10.313,14.677]
export const lights271={x:134.93,z:-11.43,y:.162,depth:21.204,half:3.58,ceiling:5.94,lights:[]}
for(const d of pendants271){
 for(const x of [-2.7,-1.176])lights271.lights.push([134.93+x,2.711,-11.43-d,4.29,.723,0xffeac5])
 lights271.lights.push([136.63,3.321,-11.43-d,4.391,.621,0xffe1b4])
 lights271.lights.push([138,2.155,-11.43-d,2.954,.396,0xffdeb1])
}
for(const d of [1.818,9.782,17.47])
 lights271.lights.push([134.55,5.366,-11.43-d,7.663,3.043,0xeaf3ff])


for(const d of [2.16,5.23,8.754,12.03,15.112])
 lights271.lights.push([132.37,3.416,-11.43-d,3.497,.996,0xfff8e8])
lights271.lights.push([134.93,2.899,-28.136,3.526,.96,0xffe3b6],
 [134.851,1.969,-29.816,2.778,.69,0xffdfb3],
 [137.58,3.397,-13.119,3.225,1.09,0xffecb9],
 [134.93,3.95,-12.68,4.827,1.42,0xfff9e8])
