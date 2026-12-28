// Check the covered terrace, its offset inner doors and all three
// crossing routes between the two long dining aisles.
import assert from 'node:assert/strict'
import {walk,report,g} from './eastWalks.js'
import {checkShop,checkGuests,checkExits} from './eastInteriors.js'
import {at423,taste,doorway,entryW,tasteGuests,tasteTables} from '../src/university423Plan.js'

const hinges=[-1,1].map(s=>doorway(at423()).sub(s*entryW/2,0))
const labels=['TASTE','423','鄉味居','家鄉味道','423 clover','423 wicker','423 hanging','423 board','423 lit','423 recipes']
for(let i=0;i<4;i++)labels.push('423 dish '+i,'423 terrace '+i)
const triangles=checkShop(51737,[381.116,-31.115,388.863,-9.474],hinges,labels)
const people=checkGuests(tasteGuests,seat=>tasteTables(null,null,seat))
assert.deepEqual(people,[45,68,41])
let sets=0,meals=0,served=0
tasteTables(null,(f,n,kind,key,party)=>{
 sets++
 if(party.some(k=>k>0)){
  assert(n>=2)
  meals++
 }
},(p,k)=>{
 if(k<=0)return
 const q=p.sub(0,.424)
 assert(g.inside(q.x,q.z),'rice bowl in aisle')
 served++
})
assert.deepEqual([sets,meals,served],[17,7,26])
assert.equal(taste.lights.length,30)
const start=[[1.447,-1.693],[1.447,5.363]]
const paths=[
 [...start,[1.531,14.259],[1.139,14.951],[-1.468,14.959],[-1.498,11.135]],
 [...start,[1.569,9.477],[1.115,10.114],[-1.5,10.141],[-1.512,6.717]],
 [...start,[.336,5.372],[-1.522,5.412],[-1.521,12.458]]
].map(path=>path.map(([x,d])=>[taste.x+x,taste.z-d]))
const routes=checkExits(taste,paths,1721)
walk([[379.928,-9.707],[390.704,-9.717]])
console.log({triangles,people,sets,meals,served,...routes})
report()
