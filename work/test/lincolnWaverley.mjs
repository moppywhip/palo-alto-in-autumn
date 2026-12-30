import assert from 'node:assert/strict'
import {surface} from './surface.js'
import {checkPorches} from './streetside.js'
import {lincolnArcade} from '../src/lincolnArcade.js'
import {lincolnCourt} from '../src/lincolnCourt.js'
import {waverleyStucco} from '../src/lincolnStucco.js'

const approach=points=>z=>{
 for(let i=1;i<points.length;i++)if(z<=points[i][1]){
  const [a,b]=points[i-1],[c,d]=points[i],t=(z-b)/(d-b)
  return a+(c-a)*t*t*(3-2*t)
 }
 return points.at(-1)[0]
}
const plan={
 50987:[1.635,.497,1.483,.745,null,null,null,
  approach([[1.635,.604],[1.572,1.793],[-1.232,6.584],[-2.481,12.795],[-2.481,16.084]])],
 64590:[-.519,.265,.146,.452,null,null,null,
  approach([[-.519,.319],[-.519,1.319],[-3.912,4.914],[-3.912,8.371]])],
 50714:[.941,1.037,0,1.632],
 50774:[-2.212,.778,1.396,1.303],
 51006:[.061,.728,.202,2.537],
 50761:[0,.717,0,1.182,null,null,[-4.245,-9.255,.85653,-5.364,-7.126]],
 50979:[-.589,.574,.934,1.53,null,null,null,
  approach([[-.589,1.341],[-1.35,2.894],[-4.346,6.719],[-4.969,12.306],[-4.969,17.369]])],
 51039:[.066,.511,.582,1.812]
}
assert.deepEqual(Object.keys(plan),Object.keys({...waverleyStucco,...lincolnCourt,...lincolnArcade}))
const result=checkPorches(plan,({id,row,f,b,l})=>{
 if(id===50714){
  // The step on the left of the upper landing must be separated from
  // the lower doorway, with a full flight down to the garden on the right.
  assert(row[11][2][3][0]>9)
  const low=surface(b,f,4.137,.5,6)
  const high=surface(b,f,4.137,2.707,6)
  assert(low>4.85&&high>1.5&&high<2.644,JSON.stringify({low,high,l}))
 }
 if(id===50774){
  const arch=surface(b,f,-3.856,2.062)
  const pier=surface(b,f,-3.097,2.062)
  assert(arch<-1.081&&pier>.048,JSON.stringify({arch,pier,l}))
 }
},open=>{
 // Follow the other bend to the Waverley entrance, under the trellis.
 const side=approach([[0,.303],[-3.913,3.937],[-3.913,5.883]])
 for(let d=.31;d<5.89;d+=.083)
  for(let x of [-.189,0,.189])open(354.944-d,820.351+side(d)+x)
 for(let z=804.2;z<835.8;z+=.092)
  for(let x of [349.475,349.781,350.029])open(x,z,.313)
 for(let x=354.6;x<502.6;x+=.089)
  for(let z of [835.3,835.61,836,850.931,851.31,851.704])open(x,z,.313)
})
console.log(result)
