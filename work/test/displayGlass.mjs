// A shop seen from both sides of its entrance. Exercise the glass,
// kick plate, landing and skirting at full world coordinates with
// different thresholds, doors and open side walls.
import {Frame} from '../src/mesh.js'
import {entry,room} from '../src/display.js'
import {checkSiteFaces} from './planeFaces.js'

const samples=[[-762,2198,-1.41,.153,0],[-302,45,.571,.16,1],[318,-201,-.071,.147,-1]]
const sites=samples.map(([x,z,a,y,open],id)=>({
 id,draw(b,r,l){
  const q=new Frame(b,x,z,a)
  room(q,7.231,3.264,4.438,0xd3cdc3,0x947759,0xe6d2c5,y,0,open)
  entry(q,.683,0,open?1.123:2.072,3.248,0x3d3732,l,'2098',!open,2.414,y,!!open)
 }
}))
const data={localSites:sites.map(s=>s.id),b:sites.map(s=>[s.id])}
const total=checkSiteFaces(sites,data,sites)
console.log(total,'triangles on single and double shop doors, sills and rooms')
