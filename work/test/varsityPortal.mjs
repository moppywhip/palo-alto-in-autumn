import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {g,d,w,walk,height,report,checkLabels,buildingCheck} from './eastWalks.js'
import {varsity} from '../src/varsityCourt.js'
import {basinX,basinZ,west,portalX,pierX,entryZ,stageZ,pitch} from '../src/varsityPlan.js'

const bx=d.b.find(q=>q[0]===1015)
assert.equal(bx[4][0],west)
assert.equal(bx[4][6],west)
assert([...w.blocks.values()].some(c=>c.list.some(([f])=>f===varsity)))
const dimensions=[]
for(let l of [0,1,2]){
 const b=new Batch()
 varsity(b,null,l)
 let hi=-1,tip=1000,rise=0,water=0,maxY=0
 for(let i=0;i<b.vi;i++){
  const [x,y,z,u,v]=b.v.subarray(i*5,i*5+5)
  const m=b.n[i*4+3]
  assert(Number.isFinite(x+y+z+u+v))
  hi=Math.max(hi,y)
  if(z<11.5&&y>3)tip=Math.min(tip,z)
  if(z<12.5)rise=Math.max(rise,y)
  if(m===48){
   water++
   assert(Math.abs(x-basinX)<.567&&Math.abs(z-basinZ)<1.263)
   maxY=Math.max(maxY,y)
  }
  const h=y-height(x,z)
  if(h>.19&&h<1.97)assert(g.inside(x,z)||g.occupied(x,z,.153),'unguarded '+[x,y,z])
 }
 assert(water>120&&maxY<1.247&&maxY>1.212)
 assert(hi>14.7&&hi<15.086)
 assert(tip>8.34&&tip<8.776)
 assert(rise>12.32&&rise<12.67)
 dimensions.push({triangles:b.ii/3,water})
}
checkLabels(['456','VARSITY','MOVING ACROSS THE STREET'])
buildingCheck(1017,7.883,10.347,[[435.85,30.8,37.79]])
for(let s of [-1,1]){
 const bay=portalX+s*pierX,under=portalX+s*3.501,inside=portalX+s*1.736
 for(let j=0;j<10;j++)assert(g.occupied(bay,entryZ+pitch*j,.067)||g.inside(bay,entryZ+pitch*j))
 for(let j=0;j<9;j++){
  const z=entryZ+pitch*(j+.5)
  walk([[inside,z],[under,z]],.071,j===3)
 }
 walk([[435.97,9.413],[435.983,16.252],[inside,19.811],
       [inside,31.125],[inside,36.626],[435.841,36.705]])
 walk([[under,18.465],[under,37.045]])
}
assert(g.inside(basinX,basinZ))
assert(g.inside(portalX,stageZ))
walk([[439.571,36.77],[438.271,37.082],[432.31,37.082]])
walk([[430.358,9.865],[435.913,9.77],[440.389,10.112]])
console.log(dimensions)
report()
