import {cutRegion} from '../regionCuts.js'
import {mallOutline} from './plan.js'

const streets=new Set(['Sand Hill Road','Quarry Road','Arboretum Road','El Camino Real'])
const {contains:inMall,trimOldSurvey}=cutRegion(mallOutline,streets)
export {inMall,trimOldSurvey}
