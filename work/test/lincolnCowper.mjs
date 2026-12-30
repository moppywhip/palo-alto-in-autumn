import assert from 'node:assert/strict'
import {facing} from '../src/porchFrame.js'
import {surface} from './surface.js'
import {checkPorches} from './streetside.js'
import {easternLincoln} from '../src/lincolnWebster.js'
import {hodgesHouse} from '../src/lincoln536.js'
import {lowLincoln} from '../src/lincolnLow.js'
import {missionCorner} from '../src/cowper1055.js'

const plan={
 50974:[-.026,.811,.857,1.211],
 51059:[2.838,.493,.321,.793],
 51024:[-.406,.436,1.107,.793],
 51061:[0,.469,0,.689,null,null,[5.035,-1.412,-Math.PI/2,6.884,-1.418]],
 51036:[1.085,.749,.182,2.499],
 51042:[0,.537,0,.741,null,null,[-4.816,-1.577,Math.PI/2,-6.131,-1.648,1.373]]
}
assert.deepEqual(Object.keys(plan),Object.keys({...missionCorner,...lowLincoln,...hodgesHouse,...easternLincoln}))
const result=checkPorches(plan,({id,row,f,b,l})=>{
 if(id===50974){
  const peak=surface(b,f,5.978,5.326)
  const side=surface(b,f,7.954,5.326)
  assert(peak>0&&side<0,JSON.stringify({peak,side,l}))
 }
 if(id===51042){
  // Each upper window sits behind the break in the gable, above the
  // skylights. An overlong slope can swallow the inner one.
  const facade=facing(null,row)
  for(let x of [-3.793,-1.962]){
   const z=surface(b,facade,x,5.19)
   assert(z>-1.781&&z<-1.543,JSON.stringify({id,x,l,z}))
  }
 }
 if(id===51061){
  const facade=facing(null,row)
  const bay=surface(b,facade,-1.61,4.787,1.549)
  const slot=surface(b,facade,-.386,4.787,1.549)
  assert(bay>1.15&&slot<.42,JSON.stringify({id,l,bay,slot}))
 }
},open=>{
 for(let z=802;z<836;z+=.089)
  for(let x of [519.806,520.076,520.431])open(x,z,.308)
 for(let x=519.48;x<669.87;x+=.091)
  for(let z of [835.321,835.606,835.907,851.057,851.423,851.717])open(x,z,.307)
})
console.log(result)
