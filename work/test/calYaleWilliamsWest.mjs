import assert from 'node:assert/strict'
import {parkWilliams} from '../src/calYaleWilliamsWest.js'
import {lots} from './calYaleLots.js'
const {f,g,both,where,finish}=lots(parkWilliams,[44400,44416,44418,44419,44420,65961],2,12)

// Follow the sidewalk, turn in from the street on one side of the
// planted court and return beneath the covered parking on the other.
both([[-419.933,-44.236],[-419.681,-99.391],[-419.655,-111.551]])
both([[-414.2,-46.992],[-426.248,-47.176],[-433.584,-48.215],[-440.273,-48.21],[-444.136,-48.2],[-447.552,-49.072],[-450.919,-50.966],[-451.101,-96.647],[-447.537,-99.51],[-414.189,-99.413]])

// Cross at both garden walks and return behind the four doors.
both([[-419.81,-84.175],[-424.441,-84.248],[-424.296,-61.945],[-419.813,-61.927]])
both([[-419.828,-61.923],[-444.265,-61.911],[-444.258,-64.27],[-446.218,-64.313],[-446.243,-80.7],[-444.176,-81.736],[-444.154,-84.077],[-419.813,-84.112]])
both([[-451.137,-68.833],[-442.425,-68.868],[-442.281,-70.521]])

// Walk to each of the fourteen sills from an adjacent path.
for(let i=0;i<4;i++){
 const x=(i-1.5)
 const z=-73.296-4.411*x
 const u=-436.349-4.315*x,v=-435.981+4.377*x
 for(let [a,b,c,d]of [[-424.241,z,-426.908,z],[u,-61.816,u,-60.272],[v,-84.061,v,-86.209]]){
  both([[a,b],[c,d]])
  const q=f.sub(c,d)
  assert(Math.abs(g.height(q.x,q.z)-.194)<.005,'Doorstep missing at '+where(q))
 }
}
both([[-447.232,-65.862],[-447.23,-63.747]])
both([[-446.968,-81.576],[-446.982,-83.198]])
both([[-419.604,-105.619],[-424.62,-105.642],[-424.948,-104.714],[-425.913,-104.71]])
both([[-451.223,-99.541],[-450.497,-102.25],[-450.657,-110.723],[-451.933,-110.726]])
for(let [u,v]of [[-428.481,-70.481],[-434.36,-89.561],[-442.241,-72.709],
 [-429.983,-53.384],[-426.712,-107.268],[-454.362,-109.826]]){
 const q=f.sub(u,v)
 assert(g.inside(q.x,q.z)||g.occupied(q.x,q.z,.098),'Missing wall at '+where(q))
}
finish()
