// Parallel spaces on Cambridge. Keep each row with the closest building
// so a player approaching on foot does not see distant cars load as a group.
import {pi} from './palette.js'
import {paint} from './motors.js'
import {fleet} from './calWestGrantParking.js'

const cambridge=[
 // The College bays follow the straight stretches of high curb. Keep
 // both sides of the shared drives and all three garage doors clear.
 [44709,[
  [118.149,-174.341,pi/2+.011,11,17],
  [118.106,-166.777,pi/2-.012,2,2],
  [118.147,-160.185,pi/2+.018,0,1],
  [118.154,-153.815,pi/2-.006,3,12],
  [118.096,-147.598,pi/2+.007,6,2]
 ],[[129.582,-185.425,.004,8,5]]],
 [44710,[],[[138.138,-185.41,-.01,9,1]]],
 [44711,[],[[159.17,-185.409,.005,10,6]]],
 [44712,[],[[173.829,-185.328,.003,3,0]]],
 // The short space between College and the bicycle opening on Birch.
 [44718,[],[[197.893,-202.328,-pi/2+.008,3,2]]],
 [44713,[],[[207.466,-185.32,-.009,0,5]]],
 [44714,[],[[219.334,-185.315,.005,8,2],[224.491,-185.326,-.018,1,15]]],
 [44715,[],[[254.201,-185.229,.024,11,10]]],
 [44731,[],[[243.57,-185.251,.018,4,14]]],
 [44716,[],[[266.955,-185.088,-.009,11,3]]],
 // Angled view from Cambridge. The north end has a short red curb
 // before the first tee and the end near College serves a driveway.
 [44720,[[109.04,-117.823,-pi/2+.011,7,15],[109.073,-130.83,-pi/2-.009,1,0]]],
 [44719,[[118.156,-116.712,pi/2-.008,2,7],[118.124,-129.812,pi/2+.013,4,12],[118.173,-136.112,pi/2-.006,0,1]]],
 // One parallel space between the parklet and New Mayfield Lane.
 [44687,[[118.479,-63.263,pi/2+.011,8,1]]],
 [59593,[
  [131.847,-105.874,.012,4,1],
  [156.841,-105.813,-.017,0,11],
  [179.769,-105.788,-.004,11,12],
  [185.482,-105.795,.005,2,1],
  [221.164,-105.827,.012,11,0],
  [240.202,-105.846,-.01,6,4]
 ],[
  [129.148,-95.78,.002,1,17],
  [148.713,-95.795,-.014,0,0],
  [163.617,-95.817,.006,10,3],
  [176.383,-95.773,.008,3,8],
  [195.801,-95.736,-.013,1,12],
  [208.501,-95.787,.008,2,1],
  [223.011,-95.816,.012,6,7]
 ]],
 [44737,[
  [-64.212,-105.888,.006,0,9],
  [-35.373,-105.864,-.007,1,0],
  [-29.102,-105.896,.004,11,14],
  [-20.437,-105.843,-.016,3,2],
  [-14.764,-105.878,.003,10,10]
 ],[
  [-69.717,-95.78,.007,10,17],
  [-48.317,-95.747,.014,8,6],
  [-41.546,-95.761,-.016,0,12],
  [-35.689,-95.798,-.009,4,0],
  [-28.773,-95.721,.002,1,4],
  [-15.477,-95.817,.011,2,9]
 ]],
 // The frontage of 388 has an uninterrupted loading space before the
 // recessed main doors. The four driveways opposite are one-way.
 [59743,[
  [11.791,-105.861,.002,1,4],
  [31.707,-105.839,-.013,8,0],
  [38.129,-105.855,-.012,4,19],
  [50.733,-105.793,.004,0,10]
 ],[
  [-3.247,-95.784,.002,6,2],
  [14.706,-95.764,-.008,3,15],
  [29.783,-95.806,.007,5,11],
  [44.924,-95.775,.003,11,7],
  [61.738,-95.802,-.012,0,10]
 ]],
 [44688,[
  [87.955,-105.796,.009,2,3],
  [94.742,-105.791,-.004,1,5]
 ],[
  // Leave room to pass the end of the car at the Caminar door.
  [70.721,-95.752,.002,1,1],
  [89.243,-95.814,.007,4,7],
  [95.69,-95.766,-.012,11,4]
 ]]
]

export function withCars(site){
 const lot=cambridge.find(([id])=>id===site.id)
 if(!lot)return site
 const parking=fleet(lot.slice(1).flatMap((positions,i)=>positions.map(([x,z,a,k,c])=>
  [x,z,(i?0:pi)+a,k,paint[c],.003])))
 return {...site,walls(g){site.walls(g);parking.occupy(g)},extra(w,insert){site.extra?.(w,insert);parking.park(w)}}
}
