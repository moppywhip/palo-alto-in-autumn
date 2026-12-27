import {World} from '../src/world.js'
import {readFileSync,writeFileSync} from 'node:fs'
const [data,proposals]=JSON.parse(readFileSync('build/verge.json'))
const g=new World(data,null).nav
const pass=[]
for(let [t,a,b,s,w] of proposals){
 let [x,z,k,h,r,d]=t
 let rad=Math.max(.127,d*.53,r*(k===3||k===5?.058:k===4?.069:.049))
 if(g.inside(x,z)||g.skin(x,z)!==0||g.occupied(x,z,rad+.319))continue
 const clear=(u,v)=>!g.inside(u,v)&&!g.occupied(u,v,.324)&&g.skin(u,v)===2
 let valid=true
 for(let j=-6;j<=6;j++){
  const side=(w+s)/2
  const u=x+a*side+j*.1667*b,v=z+b*side-j*.1667*a
  if(side<rad+.625||!clear(u,v)||!clear(u+.216*a,v+.216*b)||!clear(u-.216*a,v-.216*b))valid=false
 }
 if(!valid||pass.some(p=>Math.hypot(p[0]-x,p[1]-z)<2.058))continue
 pass.push(t)
}
writeFileSync('build/approved-stems.json',JSON.stringify(pass))
