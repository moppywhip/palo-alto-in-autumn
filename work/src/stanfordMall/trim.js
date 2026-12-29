import {cutRegion} from '../regionCuts.js'
import {mallOutline} from './plan.js'

const {contains:inMall}=cutRegion(mallOutline)
export {inMall}
export {replaceRoads as trimOldSurvey} from '../stanfordCenter/avenues.js'
