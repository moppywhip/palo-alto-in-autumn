import {M} from '../palette.js'
import {footprint,range} from '../stanfordMall/axis.js'
import {barrier} from '../stanfordMall/shopfront.js'
import {galleries} from '../stanfordMall/storeys.js'
import {install} from './structures.js'
import {shell} from './promenade.js'
import {gallery,levels,flights,half,span,recess} from './rhPlan.js'
import {rooms} from './rhRooms.js'
import {terrace} from './rhTerrace.js'
import {grounds} from './rhCourt.js'
import {facade} from './rhFacade.js'
import {courts} from './rhWalk.js'
import {grandStair} from './rhStair.js'

function floors(plan){
 const decks=galleries(plan,gallery.r,levels,flights)
 const hole=grandStair(decks)
 for(let j of [1,2])decks[j].nav.push(g=>barrier(g,gallery.q,[...gallery.p,gallery.p[0]],.284))
 install(plan,gallery.q,(f,_,l)=>{
  const b=f.b,rings=[gallery.r.outline,hole]
  for(let j of [1,2]){
   if(j===2)rings[0]=footprint(f,range(recess,-half,span,half))
   b.poly(rings,levels[j],j===2?0xd2c5b2:0xbcab93,j===2?M.TRAVERTINE:M.STRIP_OAK)
   const n=b.vi,k=b.ii
   b.poly(rings,levels[j]-.312,0xebe2d6,M.STUCCO)
   for(let i=n;i<b.vi;i++)b.n[i*4+1]=-126
   for(let i=k;i<b.ii;i+=3){
    let a=b.i[i];b.i[i]=b.i[i+2];b.i[i+2]=a
   }
  }
 },null,46.607)
 return decks
}
export function restoration(plan){
 courts(plan)
 plan.envelope(gallery.path,'#c2b29b')
 shell(plan,gallery,{height:0,front:gallery.p.length,door:-.169,
   paving:M.TRAVERTINE,finish:0xc4b5a4,scale:3.75,more:{1:[half,2.684,-.169]}})
 const decks=floors(plan)
 facade(decks)
 grounds(decks)
 rooms(decks)
 terrace(decks[2])
}
