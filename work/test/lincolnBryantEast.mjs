import assert from 'node:assert/strict'
import {lincolnPair} from '../src/lincolnBryantEast.js'
import {crossGables} from '../src/lincolnCrossGables.js'
import {pavilions} from '../src/lincolnPavilions.js'
import {wingHouse} from '../src/lincolnWing.js'
import {plant} from '../src/botany.js'
import {surface} from './surface.js'
import {checkPorches} from './streetside.js'

const approach=(...points)=>z=>{
 if(z<=points[0][1])return points[0][0]
 for(let i=1;i<points.length;i++)if(z<=points[i][1]){
  const [x,a]=points[i-1],[X,b]=points[i],t=(z-a)/(b-a)
  return x+(X-x)*(1-Math.cos(Math.PI*t))/2
 }
 return points.at(-1)[0]
}

const plan={
 50641:[-1.246,1.012,2.636,1.622],
 50644:[-2.148,.726,2.383,1.371],
 50706:[-5.245,.939,3.437,-.53],
 50696:[2.022,1.123,2.368,1.911],
 67235:[-2.394,.93,2.663,1.707],
 67379:[3.046,1.246,1.565,2.145,-1.993,.811],
 50646:[.372,.805,2.537,1.707,null,null,null,approach([.372,3.494],[2.836,10.71],[3.166,18.4])],
 64585:[4.318,1.168,2.603,2.115],
 50707:[-1.617,.941,1.927,1.617,null,null,null,approach([-1.617,1.546],[-.429,4.312],[-1.14,6.902],[-1.21,9.55])]
}
assert.deepEqual(Object.keys(plan),Object.keys({...lincolnPair,...crossGables,...wingHouse,...pavilions}))
const result=checkPorches(plan,({id,row,f,b,l,data})=>{
 if(id===64585){
  if(l===2)for(const [x,z] of [[276.5,858],[291.75,832.75],[297.5,833]]){
   const tree=data.t.find(t=>t[0]===x&&t[1]===z)
   assert.deepEqual(plant(tree,0).slice(2,4),[7,2])
  }
  // The centre of the bow stands well proud of its two ends.
  const depth=x=>surface(b,f,x,6.18,.1)
  const mid=depth(6.889)
  assert(mid>-1.69&&mid<-1.254,[l,mid].join(' '))
  for(const dx of [-2,2])assert(mid>depth(6.808+dx)+.331)
 }
 if(id===50644){
  for(const s of [-1,1]){
   const z=surface(b,f,1.884*s,5.142,0)
   assert(z>-1.147&&z<-.724,JSON.stringify({l,z}))
  }
  assert.equal(row[11][2][3][0],-6.931)
 }
},open=>{
 for(let x=183.51;x<336.62;x+=.081)
  for(let z of [835.33,835.67,836.01,850.937,851.31,851.715])open(x,z,.312)
})
console.log(result)
