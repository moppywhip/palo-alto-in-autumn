import {bowdenPark} from './bowden.js'
import {cast} from './calUnderDetail.js'
import {tunnelSite} from './calUnderTunnel.js'
import {stationSite} from './calUnderStation.js'

// All walkable patches are already installed by Grounds, so both
// uncompiled and precompiled data get the same ground and collision.
export function calUnder(world,insert){
 if(!world.data?.oldPaloAlto)return
 const concrete=cast(insert)
 tunnelSite(concrete)
 stationSite(concrete)
 bowdenPark(world,insert)
}
