// West side of Ramona, between Addison and Lincoln. The service doors
// face Lane D West. Keep the garages and the lane's own planting separate.
import {clearUnderstory} from './sitePlants.js'
import {twenty} from './ramonaAddison1020.js'
import {twentyFour} from './ramonaAddison1024.js'
import {thirty} from './ramonaAddison1030.js'
import {forty} from './ramonaAddison1040.js'

const lots=[twenty,twentyFour,thirty,forty]
const parcels=Object.fromEntries(lots.map(home=>[home.id,home]))
export const ramonaAddisonHomes=Object.fromEntries(lots.map(home=>[home.id,home.house]))

export function ramonaAddisonYards(data){
 for(const row of data.b)parcels[row[0]]?.prepare(row)
 clearUnderstory(data,(x,z)=>x>=54&&x<77.756&&z>735.25&&z<795.81)
}

export function ramonaAddisonGrade(x,z){
 if(x<54||x>80.973||z<=734||z>=796)return null
 const home=z<749.8?twenty:z<766.45?twentyFour:z<779.35?thirty:forty
 return home.yard.grade(x,z)
}
