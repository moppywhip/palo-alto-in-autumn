import {gateClosed} from '../src/track.js'
import {churchillClosed} from '../src/caltrainChurchill.js'

// For route tests without a renderer. The player and the drivers normally
// tick in separate calls. If only the player ticks, a car that has priority
// at the first crossing can occupy that crossing for the entire test.
// Use StreetLife.frame instead for tests that also draw or check crowds.
export function stepInTraffic(w,dt,x,z,jog,pace=1,photo=false){
 w.stepFrame(dt,x,z,jog,pace,photo)
 const {world,p,t,trail,guiding}=w
 const path=guiding?trail:null
 // Same signal phase as the native trips. Keep one clock across map jumps.
 const time=81+t
 world.life.time=time
 const railTime=time+(world.life.railOffset||0)
 world.nav.gatesDown=gateClosed(railTime)
 if(world.data?.oldPaloAlto)world.nav.churchillDown=churchillClosed(railTime)
 world.life.move(dt,time,p.x,p.z,!!p.cut&&w.height< -1,path?.crossing||0,path)
}
