import {cutRegion} from '../regionCuts.js'
import {mallOutline} from './plan.js'

import {orchardParcel} from '../stanfordCenter/avenues.js'
import {toWorld} from './axis.js'
const main=cutRegion(mallOutline),west=cutRegion(toWorld(orchardParcel))
export const inMall=(x,z)=>main.contains(x,z)||west.contains(x,z)
export {replaceRoads as trimOldSurvey} from '../stanfordCenter/avenues.js'
