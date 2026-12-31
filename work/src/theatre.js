// 221 University Ave. The old shop at 227 shares the lobby and is
// rendered as a separate parcel in theatreRow.js.
import {playhouse} from './uniTheatreWalkPlan.js'
import {facade} from './uniTheatreWalkFacade.js'
import {marquee} from './uniTheatreWalkMarquee.js'
import {ticketCourt} from './uniTheatreWalkBooth.js'
import {lobby} from './uniTheatreWalkLobby.js'

export function theatre(b,level){
 const f=playhouse(b)
 facade(f,level)
 marquee(f,level)
 ticketCourt(f,level)
 lobby(f,level)
}
