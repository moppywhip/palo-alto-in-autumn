// Building FF. The public floor is below the staff mezzanine along
// El Camino. Two entrances line up with the walkways to the west and
// the marked loading/accessible bays on the north.
import {pi} from '../palette.js'
import {point,local,site} from '../stanfordMall/axis.js'
import {boutique} from './leases.js'
const origin=site(null,.162).sub(45.342,-120.737,-.0073)
export const width=68.814,depth=31.906
export const portal=16.132,north=36.708,high=4.267
const path=[[0,0],[width,0],[width,-depth],[0,-depth]].map(p=>local(...point(origin,...p)))
export const wilkes=boutique('Wilkes Bashford','FF',path,portal,2.226,2.874,-1.803,3)
wilkes.r.address='180 El Camino Real, Building FF'
export const wbDoor=f=>f.sub(0,-depth,pi/2)
export const wbNorth=f=>f.sub(width,-depth,pi)
