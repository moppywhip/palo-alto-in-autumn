import assert from 'node:assert/strict'
import {yaleWilliams} from '../src/calYaleWilliams.js'
import {lots} from './calYaleLots.js'

const {f,g,both,where,finish}=lots(yaleWilliams,[44346,44347,44348,44349],4,4)

// Both sides of the street, including the ramp by the hydrant and
// continuous access behind both rows of verge trees.
both([[-368.667,-9.139],[-384.368,-9.077],[-397.33,-9.285],[-402.517,-9.493],
 [-403.978,-10.463],[-404.783,-11.85],[-404.764,-43.804]])
both([[-419.906,-43.992],[-419.938,-12.035],[-420.693,-10.167],[-422.203,-9.406],[-428.104,-9.529]])
// Each garage approach. Keep the north side of the middle drive
// wide enough to pass the white hatchback on the return trip.
both([[-416.496,-38.482],[-423.755,-38.482]])
both([[-416.041,-21.38],[-423.754,-21.38]])
both([[-419.886,-29.91],[-425.473,-29.957]])
both([[-409.263,-32.317],[-400.295,-32.273],[-398.716,-33.075]])
both([[-404.748,-31.786],[-403.737,-31.701],[-403.732,-26.028],[-398.745,-25.718]])
both([[-374.991,-5.631],[-375.113,-33.921],[-378.952,-33.991]])
both([[-375.112,-33.921],[-375.116,-37.695],[-378.966,-37.695]])
// Front gate to the raised landing, including the outer frame.
both([[-380.044,-9.255],[-380.041,-12.615],[-380.014,-16.998]])
for(const [x,z,h] of [[-380.018,-16.941,.632],[-380.021,-16.365,.47],[-380.021,-16.025,.309]]){
 const q=f.sub(x,z)
 assert(Math.abs(g.height(q.x,q.z)-h)<.003,'Missing step at '+where(q))
}
for(const [x,z]of [[-406.169,-11.849],[-388.591,-7.87],[-406.258,-25.04],
 [-380.863,-10.731],[-379.214,-10.684],[-398.277,-14.454],[-425.29,-27.093]]){
 const q=f.sub(x,z)
 assert(g.inside(q.x,q.z)||g.occupied(q.x,q.z,.088),'Unblocked post or wall at '+where(q))
}
finish()
