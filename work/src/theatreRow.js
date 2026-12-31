import {showroom219} from './showroom219.js'
import {buildSteam} from './steam.js'
import {araki201} from './university201.js'
// Individual elevations of the first block east of Emerson. The 2018
// historic evaluation of 233/235 also documents the film archive at 227.
import {M} from './palette.js'
import {shell} from './millwork.js'
import {archive} from './uniTheatreWalkGallery.js'
import {mills} from './uniTheatreWalkCorner.js'

export const theatreRow={1001:araki201,1002:storefront219,1004:archive,1005:mills}
// The long frameless window at 219 and the much narrower restaurant at
// 209 share a single 75-foot parcel. 219 is between tenancies in this scene.
function storefront219(b,rec,l){
 shell(b,rec,l,0xdfd6c7,M.STUCCO,'N','E')
 showroom219(b,l)
 buildSteam(b,l)
}
