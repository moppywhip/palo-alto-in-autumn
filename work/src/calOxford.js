import {collegeNorth,collegeWest} from './calCollegeWest.js'
import {northApartments} from './calOxfordNorth.js'
import {teaShops} from './calOxfordCambridgeFront.js'
import {backLot,wesleyStore} from './calOxfordCambridgeYard.js'
import {teaGuests} from './calOxfordCambridgeSeats.js'
import {clockAndMarket} from './calOxfordTerrace.js'
import {rearHomes} from './calOxfordTerraceCourt.js'
import {marketGuests} from './calOxfordMarketHall.js'
import {rowShops} from './calOxfordShops.js'
import {odoriGuests} from './calOxfordOdoriTables.js'
import {wesley} from './calOxfordWesley.js'
import {school} from './calOxfordAnandaSchool.js'
import {annex} from './calOxfordAnandaStore.js'
import {anandaChurch} from './calOxfordAnanda.js'
import {collegeOffices} from './calOxfordCollegeParking.js'
import {cambridgeHomes} from './calOxfordCambridge.js'
import {shell} from './calOxfordShell.js'
import {shellCanopy} from './calOxfordShellCanopy.js'
import {jackStorage} from './calOxfordJackLot.js'
import {jack} from './calOxfordJack.js'
import {jackGuests} from './calOxfordJackSeats.js'

export const calOxford=[jack,jackStorage,shell,shellCanopy,cambridgeHomes,collegeOffices,anandaChurch,annex,school,wesley,rowShops,rearHomes,clockAndMarket,teaShops,backLot,wesleyStore,...northApartments,...collegeWest,...collegeNorth]
export function calOxfordGuests(at,data){
 if(data?.oldPaloAlto&&data.b.some(r=>r[0]===jack.id))jackGuests(at)
 if(data?.oldPaloAlto&&data.b.some(r=>r[0]===rowShops.id))odoriGuests(at)
 if(data?.oldPaloAlto&&data.b.some(r=>r[0]===clockAndMarket.id))marketGuests(at)
 if(data?.oldPaloAlto&&data.b.some(r=>r[0]===teaShops.id))teaGuests(at)
}
