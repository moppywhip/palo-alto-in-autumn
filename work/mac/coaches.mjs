// Export the same path used by live steering to the road profiler.
import {writeFileSync} from 'node:fs'
globalThis.stanfordDistrict=true
const {palmLine,platformSouth,campusOval}=await import('../src/marguerite.js')

function route(line,stops){
 const count=Math.ceil(line.length/.326)
 const xyz=new Int32Array(3*count)
 for(let i=0;i<count;i++){
  const s=i*line.length/count,{x,z,a}=line.pose(s)
  xyz[3*i]=Math.round(x*1000)
  xyz[3*i+1]=Math.round(z*1000)
  xyz[3*i+2]=Math.round(a*1e6)
 }
 return {length:line.length,stops,xyz:Array.from(xyz)}
}
writeFileSync(process.argv[2],JSON.stringify({P:route(palmLine,[platformSouth,campusOval])}))
