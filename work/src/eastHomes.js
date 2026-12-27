// Forest, Cowper, Homer and adjoining residential blocks. Building keys
// retain their parcel type so trees and paths can follow the same survey.
import {inn705,inn711} from './eastHomeInn.js'
import {downing} from './eastHomeDowning.js'

export const eastHomes={
 55839:inn705,55862:inn711,
 51745:downing
}
export function eastGardens(data){
 if(data.eastGardens)return
 data.eastGardens=true
 // A single crown in the 3DEP extraction straddles both tall redwoods
 // beside the Inn. A lower date palm stands in front of 725 Cowper.
 const redwood=data.t.find(t=>t[0]===524.25&&t[1]===313.25)
 if(redwood){
  redwood[2]=redwood[8][0]=4
  redwood[9]='Sequoia sempervirens'
 }
 data.t.push(
  [524.053,319.44,4,33.24,6.264,.874,3,0,[4,28,-82,-31,-21,75,18],'Sequoia sempervirens'],
  [524.343,327.694,7,14.751,4.643,1.033,3,0,[7,31,3,-15,-21,7,16],'Phoenix canariensis'])
 for(let r of data.b)if(r[0]===55862&&r[11]?.[2])r[11][2][3]=null
 // Tall walls of new growth are modeled explicitly at these porches.
 const planted=[[478.68,293.418,502.191,297.935],[495.216,296.774,502.331,311.017],
 [520.714,292.318,528.624,323.387]]
 if(data.shrub){
  const rows=data.shrub
  let keep=0
  for(let i=0;i<rows.length;i+=3){
   const x=rows[i]/8,z=rows[i+1]/8
   if(planted.some(([x0,z0,x1,z1])=>x>=x0&&x<=x1&&z>=z0&&z<=z1))continue
   rows[keep++]=rows[i]
   rows[keep++]=rows[i+1]
   rows[keep++]=rows[i+2]
  }
  rows.length=keep
 }
}

