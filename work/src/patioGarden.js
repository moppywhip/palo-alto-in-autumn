import {M} from './palette.js'
import {patioFrame} from './patioPlan.js'
import {service412} from './patioService.js'
import {screens} from './patioTelevision.js'
import {courts} from './patioCourts.js'
import {yardPlants} from './patioPalms.js'
import {cover} from './patioCover.js'
export function patioGarden(b,r,l){
 const f=patioFrame(b)
 cover(f,l)
 yardPlants(f,l)
 courts(f,l)
 service412(b,l,true)
 screens(f,l,true)
 const paver=(u,d,U,D,c)=>f.box((u+U)/2,-.068,-(d+D)/2,U-u,.135,D-d,c,M.STONE)
 paver(-6.468,22.766,-.261,31.198,0x947c64)
 paver(-5.477,22.421,-5.44,22.766,0x947c64)
 paver(-19.458,23.092,-6.468,31.127,0x977966)
 paver(-.261,27.132,5.517,37.921,0x746964)
}
