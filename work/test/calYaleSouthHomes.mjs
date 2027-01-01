import assert from 'node:assert/strict'
import {yaleSouthHomes} from '../src/calYaleSouthHomes.js'
import {lots} from './calYaleLots.js'

const {f,g,both,where,finish}=lots(yaleSouthHomes,[44353,44354,44355,44356,44357,44358,59066,66443,66444],5,5)
// Each way along the west walk, past the planting strips and
// service masts. Both the gravel lane and the inset entries connect.
both([[-325.459,-87.211],[-325.632,-43.965],[-325.791,-13.529],[-325.893,-9.533]])
both([[-323.291,-74.963],[-345.841,-74.806],[-345.738,-71.995],[-344.096,-69.827],[-344.166,-66.067],[-344.371,-66.07]])
both([[-325.861,-67.152],[-330.913,-67.152]])
both([[-325.935,-35.163],[-332.974,-35.163]])
both([[-325.577,-42.118],[-328.256,-42.118]])
both([[-323.85,-59.314],[-347.87,-59.217],[-355.315,-59.087],[-355.345,-57.711]])
both([[-326.671,-59.121],[-329.047,-57.612],[-331.899,-56.452]])
both([[-339.043,-59.344],[-344.477,-57.639],[-344.713,-54.988]])
both([[-335.847,-8.313],[-335.847,-13.76],[-337.461,-13.56]])
both([[-337.812,-8.958],[-351.112,-9.017],[-364.265,-9.192]])
both([[-350.391,-9.082],[-350.391,-17.527]])
both([[-345.277,-6.127],[-345.143,-11.102],[-344.987,-13.893],[-345.367,-30.173],
 [-345.899,-32.679],[-345.696,-38.031]])
both([[-343.699,-3.96],[-347.967,-4.101],[-358.65,-4.119]])
both([[-371.11,-5.991],[-371.094,-28.845]])
both([[-359.867,-8.891],[-359.849,-11.736],[-362.086,-12.219],[-362.087,-14.196]])
both([[-359.867,-9.224],[-359.849,-11.606],[-358.633,-13.547],[-358.57,-28.672]])
// Continuous public walk from the Cambridge approach to the far
// picket gate. Keep the walker behind the trunks on the new verge.
both([[-325.571,-77.283],[-325.86,-13.573],[-326.146,-10.195],[-327.531,-8.918],
 [-345.112,-9.106],[-358.343,-9.205],[-369.214,-9.253]])
for(let u=-328.31;u>-363.9;u-=.197){
 const q=f.sub(u,-9.105+(u+345.74)*.00719)
 assert.equal(g.skin(q.x,q.z),2,'Bare walk at '+where(q))
 assert(!g.occupied(q.x,q.z,.294),'Blocked walk at '+where(q))
}
// Test tread elevations directly so a flattened approach cannot pass
// simply by preserving the same route through the yard.
for(const [u,v,y] of [[-330.913,-67.152,.894],[-332.974,-35.163,.648],[-335.847,-13.76,.919],
 [-350.391,-17.527,.726],[-362.087,-14.196,.591]]){
 const q=f.sub(u,v)
 assert(Math.abs(g.height(q.x,q.z)-y)<.002,'Missing landing at '+where(q))
}
// The wire drop, lamp, gate leaves and gallery rail are collidable.
for(const [u,v] of [[-324.782,-46.318],[-356.754,-7.481],[-346.757,-11.586],[-344.257,-12.61],
 [-337.795,-12.697],[-334.423,-12.692],[-327.285,-39.323]]){
 const q=f.sub(u,v)
 assert(g.inside(q.x,q.z)||g.occupied(q.x,q.z,.044),'Missing barrier at '+where(q))
}
finish()
