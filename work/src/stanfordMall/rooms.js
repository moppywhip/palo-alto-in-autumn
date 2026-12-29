// Keep walk-ins appended, in the same order in the directory and rooms.
import {wRooms} from './buildingWPlan.js'
import {bloomRoom} from './bloomPlan.js'
import {aloInterior,railsInterior,vuoriInterior,trueInterior} from './gardenPlan.js'
import {porticoRooms} from './porticoPlan.js'
import {anthropologieRoom} from './ddPlan.js'
export const mallRooms=[...wRooms,bloomRoom,aloInterior,railsInterior,vuoriInterior,trueInterior,...porticoRooms,anthropologieRoom]
