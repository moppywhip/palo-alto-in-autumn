import assert from 'node:assert/strict'
import {lots} from './calYaleLots.js'
import {wellesleyCourt as sites} from '../src/calYaleWellesley.js'
const {f,g,both,travel,where,finish}=lots(sites,[44363,44398,44399,44417],2,11)

// Continue west along California without stepping in either sunken drive.
// Return past each Wellesley entrance as far as the park walk.
both([[-439.11,-9.408],[-454.298,-9.481],[-469.721,-9.547],[-494.88,-9.663]])
both([[-499.45,-14.427],[-499.304,-32.093],[-499.068,-58.378],[-499.031,-60.588]])
for(let [v,x] of [[-22.324,-494.487],[-33.854,-494.652],[-41.008,-494.531],[-50.593,-494.757]])
 both([[-499.248,v],[x,v]])

// Enter both lots through the actual calibrated driveway flares.
both([[-477.15,-5.027],[-477.15,-16.226],[-477.451,-41.288],[-478.016,-55.979],[-484.416,-57.38]])
both([[-452.08,-5.019],[-452.08,-18.477],[-452.976,-25.391],[-452.811,-43.247]])
both([[-477.451,-46.641],[-484.212,-46.764]])
both([[-452.814,-28.377],[-447.118,-28.366]])

// Approach each flight from its garden or adjacent drive. Check the
// finished landing heights in addition to checking every tread.
function up(y,points){
 both(points)
 const p=travel(points)
 assert(Math.abs(g.floor(p)-y)<.003,'Landing at '+where(p))
}
up(2.927,[[-477.15,-18.251],[-481.083,-18.259],[-490.471,-18.274]])
up(2.829,[[-452.326,-18.943],[-458.932,-18.949],[-466.928,-19.061]])
up(2.771,[[-439.185,-16.414],[-439.269,-17.511],[-447.893,-17.643]])

finish()
