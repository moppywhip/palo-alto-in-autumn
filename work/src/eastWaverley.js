// University Avenue, Waverley to Kipling. The north side is one city
// footprint with five distinct building faces. All dimensions in metres.
import {M,pi,TAU} from './palette.js'
import {Frame} from './mesh.js'
import {mealWalls} from './university403Plan.js'
import {venetia} from './venetiaRooms.js'
import {northShell} from './plymire.js'
import {venetiaSeats,venetiaWalls} from './venetiaPlan.js'
import {canopy} from './props.js'
import {sides,twoTop,planter} from './eastMasonry.js'
import {yayoi403} from './yayoiDining.js'
import {pho405,sideTable} from './pho405.js'
import {tasteDining} from './tasteDining.js'
import {tasteService} from './tasteService.js'
import {tasteFront} from './tasteFront.js'
import {tasteWalls} from './university423Plan.js'
import {opticianWalls} from './university415Plan.js'
import {opticalFront} from './university415Front.js'
import {opticalRoom} from './university415Room.js'

export function spectacles(q,x,y,z,c){
 for(let s of sides){
  const u=x+s*.04
  q.ring(u,y,z,.031,.021,.006,c,M.METAL,8,0,TAU)
  q.box(u+s*.034,y+.009,z-.053,.007,.007,.109,c,M.METAL,7)
 }
 q.box(x,y+.008,z,.019,.006,.008,c,M.METAL,17)
}

const seating=[[362.334,0,0xce5964],[366.999,0,0,'pho'],[382.235,0,0]]
const boxes=[[363.802,.747],[369.852,.862]]
export function northOutdoor(b,l,g=null){
 if(!l&&!g)return
 const f=new Frame(b,0,-8.484,0,.154)
 for(let [x,s,c,name] of seating){
  const q=f.sub(x,0)
  if(g){g.rect(f,x,0,1.657,.847,.071);continue}
  if(name==='pho')sideTable(q,l)
  else twoTop(q,l,0x973725,0x986143)
  if(s)canopy(q,s,s>1?2.948:2.705,c,l,false)
 }
 for(let [x,w] of boxes){
  if(g){g.rect(f,x,-.063,w,.49,.047);continue}
  planter(f.sub(x,-.063),l,w,.651,.45,0xa98258,0)
 }
 if(g){mealWalls(g);opticianWalls(g);venetiaWalls(g);tasteWalls(g)}
}

export function northWaverley(b,r,l){
 northShell(b,r,l)
 yayoi403(b,l)
 pho405(b,l)
 opticalFront(b,l)
 opticalRoom(b,l)
 venetia(b,l)
 tasteFront(b,l)
 tasteDining(b,l)
 tasteService(b,l)
 northOutdoor(b,l)
}

export function northGuests(dine){
 venetiaSeats(null,null,(q,type,k)=>{if(type==='curb'&&k)dine(q,k)})
 function occupy(q,a,b){
  if(a)dine(q.sub(-.56,.027,-pi*.5),a)
  if(b)dine(q.sub(.56,.027,pi*.5),b)
 }
 const patio=new Frame(null,0,-8.484,0,.154)
 const groups=[[24,29],[0,0],[23,28]]
 for(let i=0;i<seating.length;i++)occupy(patio.sub(seating[i][0],0),...groups[i])
}
