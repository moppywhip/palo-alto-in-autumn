// Cambridge Avenue. Keep the west lots and the two-level parking
// at the Park Boulevard end separate when checking wheel contacts.
import {studios} from './calCambridgeStudios.js'
import {clinic} from './calCambridgeClinic.js'
import {press} from './calCambridgePressYard.js'
import {tutor} from './calCambridgeTutor.js'
import {plaza} from './calCambridgePlaza.js'
import {withCars} from './calCambridgeCurb.js'
import {presidio} from './calCambridgePresidio.js'
import {glazedOffice} from './calCambridgeGlass.js'
import {birchShops} from './calCambridgeBirch.js'
import {cambridgePostal} from './calPostal.js'
import {garage221,garage231} from './calCollegeGarages.js'
import {blueHouse} from './calCollegeBlue.js'
import {lemonHouse} from './calCollegeLemon.js'
import {collegeCorner} from './calCollegeCorner.js'
import {parkCarport} from './calParkCarport.js'
import {parkClinic} from './calParkClinic.js'
import {carryout} from './calCambridgePizza.js'
import {rollerOffice} from './calCambridgeRoller.js'
import {wheatley} from './calWheatley.js'
import {thompson} from './calThompson.js'
export const calCambridge=[studios,clinic,press,tutor,...plaza,presidio,glazedOffice].map(withCars)
export const cambridgeEast=[thompson,cambridgePostal,birchShops,rollerOffice,wheatley,carryout,parkClinic,parkCarport,collegeCorner,lemonHouse,blueHouse,garage221,garage231].map(withCars)
