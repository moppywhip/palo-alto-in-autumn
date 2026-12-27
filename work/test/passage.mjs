import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {schoolPoint,onCampus,campus} from '../src/schoolFrame.js'
import {portables} from '../src/portable.js'
let d=JSON.parse(readFileSync("geo/world.json")),g=new World(d,null).nav
let bad=[]
let n=0
function test(q,u,v,U,V,{hi=.182,end=null}={}){
 let steps=Math.ceil(Math.hypot(u-U,v-V)/.061),last
 for(let j=0;j<=steps;j++){
  const [x,,z]=q.p(u+(U-u)*j/steps,0,v+(V-v)*j/steps)
  let h=g.floor({x,z})
  if(g.inside(x,z)||g.occupied(x,z,.297)||j&&Math.abs(last-h)>hi){
   let t=[(g.inside(x,z)?'inside':g.occupied(x,z,.297)?'blocked':'step'),onCampus(x,z).map(u=>+u.toFixed(2)),h,last]
   bad.push(t)
   break
  }
  last=h;n++
 }
 if(end!=null&&Math.abs(last-end)>.01)bad.push(['end',U,V,last])
}
const f=campus(null)
for(let z of [-30.241,-58.421])test(f,151.415,z,143.848,z,{end:.976})
test(f,143.848,-30.241,143.848,-58.421,{end:.976})
test(f,149.686,-66.677,150.166,-27.717)
for(let [x,z,w,d,a,k] of portables.values()){
 const q=f.sub(x,z,a),s=k%3===0&&w>8?-1:1
 test(q,-s*3.52,1.611,s*1.845,1.611,{hi:.093,end:.503})
}
test(f,96.064,-183.241,96.064,-193.081,{end:4.003})
test(f,52.414,-170.314,93.167,-170.165)
test(f,94.845,-172.984,52.017,-174.789)
console.log(n,'science arcade & classroom approach samples',bad.length)
if(bad.length)console.log(...bad.slice(0,12))
assert(!bad.length)

