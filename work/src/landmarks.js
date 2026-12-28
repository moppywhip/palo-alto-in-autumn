import {Frame} from './mesh.js'
import {pi} from './palette.js'
import {lytton} from './lytton.js'
import {varsity} from './varsityCourt.js'
import {portalX,portalWalls} from './varsityPlan.js'

export function landmarks(world,insert){
 const g=world.nav,l=world.light
 insert(portalX,23.423,varsity,null,18)
 lytton(world,insert)
 portalWalls(g)
 for(let dz of [-1,0])g.rect(new Frame(null,35.08,26.68+dz*4.43,pi/2),0,.318,4.064,.477)
 for(let j=0;j<4;j++)g.disc(34.867,26.68+(j-1.5)*4.43,.309)
 for(let [x,z,r] of [[51,-11.57,7.4],[portalX,10,7.2],[portalX,24,11.21]])l.add(x,z,r,1.137)
}
