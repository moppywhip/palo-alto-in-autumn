// @ts-check
// Southgate weekday parking sign, as seen from each direction along
// Castilleja. The plate is parallel to the sidewalk's short axis.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi} from './palette.js'
import {pic,textFit} from './atlas.js'

const green='#157044',white='#f7f6e9',aluminum=0xaaa9a1
/** @param {CanvasRenderingContext2D} c @param {number} w @param {number} h */
function parkingFace(c,w,h){
 c.fillStyle=white
 c.fillRect(0,0,w,h)
 c.strokeStyle=green
 c.lineWidth=3
 c.strokeRect(5,5,w-10,h-10)
 textFit(c,'2',45,49,51,62,'Sans',785,green)
 textFit(c,'HOUR',122,34,85,23,'Narrow',701,green,2)
 textFit(c,'PARKING',122,66,87,21,'Narrow',680,green)
 textFit(c,'8 AM – 5 PM',w/2,107,146,24,'Narrow',680,green)
 textFit(c,'MON – FRI',w/2,141,131,22,'Narrow',711,green,2)
 c.fillStyle=green
 c.fillRect(12,163,w-24,47)
 textFit(c,'EXCEPT BY PERMIT',w/2,186,141,17,'Narrow',654,white)
 textFit(c,'SOUTHGATE',w/2,228,144,17,'Narrow',750,green,3)
}

/** @param {Frame} q @param {Detail} l */
export function southgatePost(q,l){
 const y=2.437
 q.pole(0,0,.098,y+.181,.036,aluminum,M.METAL,.032,l?8:5)
 q.box(0,y,0,.392,.526,.071,aluminum,M.METAL)
 const uv=pic('Southgate parking',184,248,parkingFace)
 for(const a of [0,pi]){
  const f=q.sub(0,0,a)
  f.front(0,y,.039,.389,.523,0xffffff,M.SIGN,uv)
  if(l===2)for(const s of [-1,1])f.disk(0,y+.237*s,.044,.007,.007,0x85877d,M.IRON,6)
 }
 if(l)q.pole(0,0,.1,.049,.079,0x888984,M.METAL,.071,8)
}
