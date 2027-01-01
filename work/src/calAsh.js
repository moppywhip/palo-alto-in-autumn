import {naschTables} from './calNaschPatio.js'
import {cafeGuests} from './calAshPatios.js'
import {threeFans,mexican} from './calAsh406.js'
import {formerBank,civic414} from './calAsh414.js'
import {country,picnic} from './calAsh440.js'
import {closedBrew,yard} from './calAsh444.js'
import {tileRestaurants,terrazza} from './calAshTerun.js'
import {optical,care,civic456} from './calAshOffices.js'
import {office490} from './calAsh490.js'
import {citi} from './calAshCiti.js'
import {brooklyn,bagels} from './calAsh477.js'
import {bodega,corral} from './calAsh463.js'
import {readingRoom} from './calAsh461.js'
import {kali,greek} from './calAsh451.js'
import {ramenRow,noodles} from './calAsh447.js'
import {leafPetal,tasting} from './calAsh439.js'
import {fineArts,finePatios} from './calAsh429.js'
import {ashCorner} from './calAsh405.js'
import {breakfast} from './calAsh405Patios.js'
import {catVisitors} from './calAshCatSeats.js'

export const calAsh=[threeFans,formerBank,country,closedBrew,...yard,tileRestaurants,optical,care,office490,
 citi,brooklyn,bodega,readingRoom,kali,ramenRow,leafPetal,fineArts,ashCorner]
export function calAshGuests(at,data){
 if(!data?.oldPaloAlto)return
 catVisitors(at)
 cafeGuests(at,[...mexican,...civic414,...picnic,...terrazza,...civic456,...bagels,...corral,...greek,...noodles,...tasting,...finePatios,...breakfast,...naschTables])
}
