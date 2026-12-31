// California Avenue east of Birch, through Park to the station plaza.
import {games} from './calParkGames.js'
import {officeSites} from './calParkOffice.js'
import {courtSites} from './calParkCourt.js'
import {marketSites} from './calParkMarket.js'
import {birchSites} from './calParkBirch.js'
import {tradeSites} from './calParkTrade.js'
import {raraSites} from './calParkRara.js'
import {centralSites} from './calParkCentral.js'
import {parkSites} from './calParkPastry.js'
import {shermanSite} from './calParkSherman.js'
import {restaurantSites} from './calParkTreasure.js'
import {centralHomes} from './calParkCentralHomes.js'
import {terraceSites} from './calParkTerrace.js'

export const calPark=[
 ...games,...officeSites,...courtSites,...marketSites,
 ...birchSites,...tradeSites,...raraSites,...centralSites,...parkSites,shermanSite,...restaurantSites,...centralHomes,...terraceSites
]
