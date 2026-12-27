// Bell's Books, 536 Emerson Street.
import {pi,M} from './palette.js'
import {shell} from './millwork.js'
import {shopFrame} from './bellsPlan.js'
import {bellGallery} from './bellsGallery.js'
import {bellWindows} from './bellsWindows.js'
import {bellStock} from './bellsStock.js'

export function bookshop(b,record,l){
 shell(b,record,l,0xa9a78c,M.STUCCO,'EN')
 const f=shopFrame(b)
 bellWindows(f,l)
 if(l){
  bellGallery(f,l)
  bellStock(f,l)
 }else{
  f.front(0,1.434,-1.681,6.615,2.903,0x553622,M.PLANK)
 }
 // Rear loading door toward the public lot.
 const q=f.sub(0,-30.756,pi)
 q.box(-.99,1.34,.043,1.182,2.483,.101,0x33453d,M.METAL)
 q.box(-.99,1.345,.104,1.023,2.347,.034,0x253832,M.PLANK)
 q.box(-.99,2.623,.219,1.45,.072,.46,0x24362f,M.METAL)
}

