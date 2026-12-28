// East side of Webster between the University block and First Methodist.
// The legacy split down the middle of the brick building is a unit line.
// Keep both records in the lot index, with one exterior and two addresses.
import {hamiltonHomes,hamiltonSite,hamiltonWalls} from './hamiltonSite.js'
import {blockSite,blockHouses,blockWalls} from './websterBlock.js'
import {Frame} from './mesh.js'
import {pi} from './palette.js'
import {surveyAprons} from './surveyAprons.js'
import {brickHomes} from './webster515.js'
import {whiteHouse,carriageHouse} from './webster523.js'

const rect=(x,z,X,Z)=>[x,z,x,Z,X,Z,X,z]
const flat=rect(696.631,44.42,721.869,54.966)
const front=[697.91,60.061,697.91,62.93,698.57,62.93,698.57,65.921,697.954,65.921,697.954,66.854,
 699.25,66.854,699.25,67.574,698.36,68.119,698.36,70.421,699.25,70.941,699.25,71.57,714.986,71.57,714.986,60.061]
const garage=rect(718.178,57.493,726.421,63.355)
const footprints={65422:flat,57877:front,57926:garage}
export const websterHomes={...hamiltonHomes,...blockHouses,65422:brickHomes,65423:()=>{},57877:whiteHouse,57926:carriageHouse}

export function websterSite(data){
 if(data.websterHomes||!data.b.some(r=>r[0]===65422))return
 data.websterHomes=true
 hamiltonSite(data)
 blockSite(data)
 for(const r of data.b){
  if(!websterHomes[r[0]])continue
  if(footprints[r[0]])r[4]=footprints[r[0]].slice()
  if(r[11])r[11]=null
 }
 surveyAprons(data,[[688.43,52.859,-pi/2,2.119,1.431,.473]],65422)
 surveyAprons(data,[[688.42,58.62,-pi/2,1.876,1.432,.441]],57877)
 data.s.push(
  [3,rect(691.869,42.461,725.982,57.202)],
  [5,rect(691.862,51.205,696.665,54.513)],
  [5,rect(691.869,57.231,718.366,60.033)],
  [5,rect(714.964,60.033,718.357,63.359)],
  [7,rect(691.882,60.095,726.221,72.35)],
  [3,rect(691.891,72.451,726.168,74.309)])
 const s=data.shrub
 if(!s)return
 let j=0
 for(let i=0;i<s.length;i+=3){
  const x=s[i]/8,z=s[i+1]/8
  if(x>691.867&&x<726.382&&z>42.49&&z<72.356)continue
  if(x>691.865&&x<(z<182.166?725.482:737.566)&&z>151.744&&z<243.143)continue
  s[j++]=s[i];s[j++]=s[i+1];s[j++]=s[i+2]
 }
 s.length=j
}
export function websterWalls(g,id){
 if(hamiltonHomes[id])return hamiltonWalls(g,id)
 if(blockHouses[id])return blockWalls(g,id)
 const f=new Frame(null)
 if(footprints[id])g.poly(footprints[id])
 if(id===65422){
  g.wall(692.088,42.59,725.621,42.59,.079)
  g.wall(692.191,42.59,692.191,51.131,.053)
  g.wall(692.193,51.131,695.245,51.131,.052)
  g.wall(695.245,51.131,695.245,50.239,.064)
  g.wall(695.245,50.239,696.634,50.239,.069)
  g.wall(696.617,42.624,696.617,44.527,.083)
  g.wall(696.627,54.966,696.627,56.978,.077)
  g.wall(696.627,56.975,725.88,56.975,.077)
  g.rect(f,694.42,56.227,4.372,1.244,.078)
  g.disc(693.056,46.304,.175)
 }
 if(id===57877){
  g.rect(f,697.248,64.423,2.577,3.257)
  g.rect(f,694.477,60.704,4.974,1.311)
  g.wall(699.354,57.285,699.354,60.055,.067)
  g.wall(715.528,63.497,726.03,63.492,.092)
  g.wall(695.805,72.177,726.167,72.177,.076)
  for(let z of [67.628,68.912,70.379])g.disc(697.274,z,.621)
 }
}
