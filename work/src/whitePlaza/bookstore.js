import {concourse} from './concourse.js'
import {upstairs} from './computers.js'
import {bookstoreCafe} from './bookCafe.js'
import {shoppers} from './shoppers.js'
import {firstFloor} from './firstFloor.js'
import {galleries} from '../stanfordMall/storeys.js'
import {diningSeat} from '../benches.js'
import {bookRoom,levels,flights,cafeFloor,bookName} from './bookPlan.js'
import {centerStair} from './centerStair.js'
import {bookshell} from './bookshell.js'
import {arcade} from './arcade.js'

export function bookstore(plan){
 const [,upper]=galleries(plan,bookRoom,levels,flights,cafeFloor)
 bookshell(plan)
 firstFloor(plan)
 upstairs(upper)
 concourse(plan,upper)
 bookstoreCafe(upper)
 shoppers(plan,upper)
 centerStair(plan,upper)
 arcade(plan,(p,v,s)=>p.nav.push(g=>diningSeat(g,v,bookName,-s,.45)))
}
