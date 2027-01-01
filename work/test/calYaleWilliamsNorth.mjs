import assert from 'node:assert/strict'
import {williamsNorth} from '../src/calYaleWilliamsNorth.js'
import {lots} from './calYaleLots.js'

const {f,g,both,where,finish}=lots(williamsNorth,[44350,44351,44352,44362,44382,44383,44409,44410,59796,66445,66446,66447],3,3)

// Walk behind the verge trees from the hydrant to the far side of Cambridge.
both([[-404.741,-42.423],[-404.608,-71.379],[-404.442,-102.912],[-404.39,-110.182]])
both([[-409.428,-50.572],[-397.786,-50.547]])
both([[-403.244,-51.11],[-403.421,-53.832],[-399.955,-53.749],[-399.862,-55.201],[-397.803,-55.299]])
// Go up the porch steps and back down, then down the side drive.
both([[-404.618,-68.516],[-400.82,-68.504],[-399.07,-67.591],[-395.088,-67.601]])
both([[-409.711,-72.4],[-401.024,-72.421],[-379.483,-72.995],[-376.361,-72.735],[-375.176,-69.636],[-373.244,-68.027]])
both([[-404.558,-79.73],[-397.559,-79.397]])
both([[-404.538,-87.112],[-397.462,-87.108]])
// Check the far end of the lane in Yale’s own survey too. The two
// gravel surfaces meet on the diagonal between the garages.
both([[-409.493,-100.605],[-398.098,-101.126],[-382.978,-101.942],[-366.097,-102.591],[-356.74,-103.038],[-341.043,-102.98],[-325.982,-102.682]])
both([[-369.163,-102.277],[-369.256,-94.401]])
both([[-404.421,-105.227],[-397.485,-105.512]])
both([[-404.421,-96.049],[-397.689,-96.133]])
both([[-375.483,-102.732],[-375.371,-105.062]])
both([[-366.116,-102.635],[-366.635,-110.082],[-368.312,-110.083]])

// The reconstructed 44409 straddles a demolished shed, with one
// garden and gate where the second shed stood. Its former rear fence
// must leave room for the crossing to the garage.
both([[-376.111,-101.592],[-376.056,-98.437],[-367.118,-98.422],[-366.982,-94.241]])
for(const [x,z]of [[-397.174,-68.463],[-386.631,-95.132],[-381.473,-94.619],
 [-403.391,-84.818],[-378.205,-110.151],[-375.427,-94.675],[-379.257,-88.439]]){
 const q=f.sub(x,z)
 assert(g.inside(q.x,q.z)||g.occupied(q.x,q.z,.118),'Missing wall at '+where(q))
}
for(const [x,z,y]of [[-397.803,-55.299,.703],[-395.088,-67.601,.613],[-397.559,-79.397,.294],
 [-397.462,-87.108,.426],[-397.689,-96.133,.263],[-397.485,-105.512,.284]]){
 const q=f.sub(x,z)
 assert(Math.abs(g.height(q.x,q.z)-y)<.004,'Missing landing at '+where(q))
}
finish()
