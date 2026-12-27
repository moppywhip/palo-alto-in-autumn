// Forest, Cowper, Homer and adjoining residential blocks. Building keys
// retain their parcel type so trees and paths can follow the same survey.
import {bungalow744,bungalow759} from './eastHomeBungalows.js'
import {flats725,court735,awnings745} from './eastHomeCourt.js'
import {medical720,flats724,flats734} from './eastHomeCowper.js'
import {inn705,inn711} from './eastHomeInn.js'
import {downing} from './eastHomeDowning.js'

export const eastHomes={
 55839:inn705,55862:inn711,
 51746:medical720,55861:flats724,55857:flats734,
 55834:flats725,55835:court735,55836:awnings745,
 55859:bungalow744,55830:bungalow759,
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
  [498.947,378.224,7,13.649,4.583,.887,3,0,[7,13,12,-13,-3,6,-11],'Phoenix canariensis'],
  [474.135,367.85,7,11.193,3.191,.654,3,0,[7,22,-12,-4,14,13,6],'Phoenix canariensis'],
  [522.018,350.296,7,14.314,4.482,1.048,3,0,[7,17,11,-11,-12,8,19],'Phoenix canariensis'],
  [524.343,327.694,7,14.751,4.643,1.033,3,0,[7,31,3,-15,-21,7,16],'Phoenix canariensis'])
 const drives={
  55862:null,51746:[15.611,18.019],55861:null,55857:[-6.925,24.65],
  55834:[-13.474,50.1],55835:[6.137,21.147],55836:null,55859:[-8.184,7.54],55830:[-5.215,13.866]
 }
 for(let r of data.b)if(Object.hasOwn(drives,r[0])&&r[11]?.[2])r[11][2][3]=drives[r[0]]
 // Tall walls of new growth are modeled explicitly at these porches.
 const planted=[[478.68,293.418,502.191,297.935],[495.216,296.774,502.331,311.017],
 [520.714,292.318,528.624,323.387],
 [480.168,315.719,504.197,368.883],
 [520.373,324.746,530.584,397.91],
 [486.813,367.19,503.527,382.912]]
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

