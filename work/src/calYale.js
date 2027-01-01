import {wellesleyCourt} from './calYaleWellesley.js'
import {parkWilliams} from './calYaleWilliamsWest.js'
import {williamsNorth} from './calYaleWilliamsNorth.js'
import {yaleWilliams} from './calYaleWilliams.js'
import {yaleSouthHomes} from './calYaleSouthHomes.js'
import {credit} from './calYaleCredit.js'
import {wells} from './calYaleWells.js'
import {office550} from './calYaleOffice.js'
import {yale2345} from './calYaleClinic.js'
import {yale2305} from './calYaleHome.js'
import {panda} from './calYalePanda.js'
import {mayfield} from './calYaleMayfield.js'
import {fambrini} from './calYaleTerrace.js'
import {cafeGuests} from './calAshPatios.js'
import {cambridge} from './calYaleGarage.js'
import {grantOffice} from './calYaleGrantOffice.js'
import {grantGarage} from './calYaleGrantGarage.js'
import {calYaleEast} from './calYaleEast.js'

export const calYale=[credit,wells,office550,yale2345,yale2305,panda,mayfield,cambridge,grantGarage,grantOffice,...calYaleEast,...yaleSouthHomes,...yaleWilliams,...williamsNorth,...parkWilliams,...wellesleyCourt]
export function calYaleGuests(at,data){
 if(!data?.oldPaloAlto||!data.b?.some(r=>r[0]===mayfield.id))return
 cafeGuests(at,[fambrini])
}
