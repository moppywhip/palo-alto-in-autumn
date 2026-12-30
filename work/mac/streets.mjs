// The same weights and extra deck links used by the browser pathfinder.
// A zero-weight cell blocks the path, including a link with no neighbour.
import {streetSize} from '../src/walk.js'
export function streets(paths){
 paths.prepare()
 const {map,cells,links}=paths
 const [w,h]=streetSize
 if(w*h+cells.length!==map.length||map[0])throw Error('street map size')
 const a=new Int32Array(6+cells.length+9*links.size)
 a.set([0x31574150,w,h,map.length,cells.length,links.size])
 a.set(cells,6)
 let i=6+cells.length
 for(const [id,steps]of links){
  a[i++]=id
  a.set(steps,i)
  i+=8
 }
 return Buffer.concat([Buffer.from(a.buffer),Buffer.from(map)])
}
