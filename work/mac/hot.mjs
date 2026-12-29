// The first three vectors are rest-space landmarks for the two hand
// models and the shuttle. The remaining records are in world metres.
import {onHotSurface} from '../src/kettle.js'
import {shoulders} from '../src/person.js'
import {rim} from '../src/takeaway.js'
import {spout170} from '../src/coffee.js'
export function hotSurfaces(){
 const points=new Map()
 onHotSurface((x,y,z,k)=>{
  const key=[x,y,z].map(v=>v.toFixed(3)).join('/')
  points.set(key,[x,y,z,k])
 })
 return ()=>{
  onHotSurface(null)
  const cup=id=>[rim[0],.843+rim[1]-.003,.194*shoulders(id)+rim[2],.57]
  return new Float32Array([cup(38),cup(39),[...spout170,.85],...points.values()].flat())
 }
}
