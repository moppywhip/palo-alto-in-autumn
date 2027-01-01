// Cambridge Avenue from Peral Lane to Park Boulevard.
import {studios} from './calCambridgeStudios.js'
import {clinic} from './calCambridgeClinic.js'
import {press} from './calCambridgePressYard.js'
import {tutor} from './calCambridgeTutor.js'
import {plaza} from './calCambridgePlaza.js'
import {withCars} from './calCambridgeCurb.js'
import {presidio} from './calCambridgePresidio.js'
import {glazedOffice} from './calCambridgeGlass.js'
export const calCambridge=[studios,clinic,press,tutor,...plaza,presidio,glazedOffice].map(withCars)
