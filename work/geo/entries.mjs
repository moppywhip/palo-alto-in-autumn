// Use the runtime's exact porch and door positions so paths meet the steps.
import {readFileSync} from 'node:fs'
import {entry,finishes} from '../src/houseform.js'
const entries={}
for(let b of JSON.parse(readFileSync(process.argv[2]==='-'?0:'geo/world.json')).b){
 if(!b[11]?.[2])continue
 const {f,w,dx,px,cover,width,d,depth,ds,door,drive,top}=entry(null,b,finishes(b))
 if(!door)continue
 entries[b[0]]=[f.x,f.z,f.a,w,dx,px,cover?width:0,d,depth,ds,drive,top]
}
console.log(JSON.stringify(entries))
