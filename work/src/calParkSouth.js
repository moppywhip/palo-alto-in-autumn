// South end of Palo Alto Central and Park Boulevard toward Grant.
import {southHomes} from './calParkSouthHomes.js'
import {shermanEnd} from './calParkSouthSherman.js'
import {southHall} from './calParkSouthHall.js'
import {parkCorner} from './calParkSouthCorner.js'
import {grantSites} from './calParkSouthGrant.js'
import {southOffice,southAnnex} from './calParkSouthOffice.js'

export const calParkSouth=[shermanEnd,...southHomes,southHall,...parkCorner,southOffice,southAnnex,...grantSites]
