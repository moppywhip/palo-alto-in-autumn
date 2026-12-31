// Use the same weights and extra deck links as the route planner.
// A zero-weight cell blocks the path, including a link with no neighbour.
import {streetSize} from '../src/walk.js'
export function streets(paths){
 paths.prepare()
 const {map,cells,links,layout}=paths
 const [w,h]=streetSize
 if(layout.count+cells.length!==map.length||map[0])throw Error('street map size')
 // PAW1 remains byte-for-byte unchanged on the original town. PAW2 adds
 // a count followed by (left column, width, row count) for each extension.
 const extra=layout.bands.slice(1)
 const header=[extra.length?0x32574150:0x31574150,w,h,map.length,cells.length,links.size]
 if(extra.length)header.push(extra.length,...extra.flatMap(b=>[b.left,b.width,b.rows]))
 const a=new Int32Array(header.length+cells.length+9*links.size)
 a.set(header)
 a.set(cells,header.length)
 let i=header.length+cells.length
 for(const [id,steps]of links){
  a[i++]=id
  a.set(steps,i)
  i+=8
 }
 return Buffer.concat([Buffer.from(a.buffer),Buffer.from(map)])
}
