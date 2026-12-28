// The platforms sit on the street side of the gutter. The continuous
// pedestrian strip between their plant pots and the two dining rooms
// runs right past the entrances on the original sidewalk.
import {villageLocal} from './villagePlan.js'
import {Frame} from './mesh.js'
import {pi,rng} from './palette.js'
export const decks=[
 {n:420,start:-88.681,end:-102.948,west:-6.144,east:-3.896,level:.168,bays:4},
 {n:412,start:-103.307,end:-113.44,west:-6.146,east:-3.895,level:.17,bays:3}
]
// A 75 cm routing cell can land entirely within the line of chair backs
// or planters. Return through the nearest gap in the row by the trees.
export function deckExit(x,z){
 // Wildseed's two lines of chairs leave a continuous aisle under the
 // oak. Rejoin the larger grid at its gate by the corner of the arcade.
 if(x>-356.875&&x< -341.75&&z>729.25&&z<743.125){
  const [u,v]=villageLocal(x,z)
  if(u>170.31&&u<181.42&&v>83.266&&v<89.313)
   return {name:'wildseed-garden',grid:[-356.875,729.25,121,111,31*121+26]}
 }
 if(x< -6.803||x> -3.91||z> -88.686||z< -113.44)return null
 if(z< -103.303)return {name:'412deck',grid:[-8.735,-114.12,43,96,46*43+7]}
 if(z> -102.96)return {name:'420deck',grid:[-8.735,-103.52,43,126,59*43+6]}
 return null
}
export function onDeck(x,z){
 if(x> -3.895||x< -6.176||z< -113.44||z> -88.681)return null
 for(let p of decks)if(z<p.start&&z>p.end)return p.level
 return null
}
export function deckFrame(b,s){
 const k=decks[s]
 return new Frame(b,k.west,k.start,-pi/2,k.level)
}
// Small round and square olive pots on either side of the row of trees.
// The thin white ones are on Evvia's deck. Black boxes are at Rudy's.
export const tubs=[
 [-6.411,-89.134,.276,0],[-6.324,-90.882,.235,1],[-6.274,-93.426,.27,2],
 [-6.315,-95.481,.264,0],[-6.339,-97.101,.312,1],[-6.403,-99.716,.245,0],
 [-6.448,-102.454,.313,2],[-9.416,-88.641,.251,3],[-9.197,-91.493,.201,3],
 [-9.351,-96.857,.238,3],[-9.138,-99.886,.239,3],
 [-6.473,-103.947,.274,4],[-6.427,-105.833,.285,4],[-6.48,-107.63,.274,4],
 [-6.458,-109.837,.282,4],[-6.474,-112.309,.271,4]
]
export const heat=[[-6.236,-91.976],[-6.261,-94.821],[-6.301,-99.032]]
export const windowTables=[[-9.264,-89.964],[-9.207,-92.937],[-9.163,-95.339],[-9.102,-98.552]]
export function twoChairs(q,d){
 const s=rng(q.x*125.3+q.z*7.86+d)
 return q.sub(d*.636,s.b(-.045,.05),d*pi/2+s.b(-.106,.109))
}
export function sidewalkDining(b,table,seat){
 for(let [i,p]of windowTables.entries()){
  const q=new Frame(b,...p,-pi/2,.15)
  table?.(q,'window',i)
  for(let s of [-1,1])seat?.(twoChairs(q,s),0,'window',i)
 }
 for(let [s,parties]of [
  [[0,0],[30,22],[-32,-28],[0,0],[33,24],[21,35]],
  [[23,26],[35,0],[0,0],[31,27],[22,34]]
 ].entries()){
  const f=deckFrame(b,s)
  for(let [i,pair]of parties.entries()){
   const type=s?'patio':'evvia'
   const q=f.sub(s?1.053+i*2.016:1.479+i*2.228,1.584)
   table?.(q,type,i)
   for(let j=0;j<2;j++)seat?.(q.sub((j-.5)*1.28,.021*sinSeed(i,j),j?pi/2:-pi/2),pair[j],type,i)
  }
 }
}
const sinSeed=(i,j)=>Math.sin(i*1.44+j*8.629)
export function deckGuests(at){
 sidewalkDining(null,null,(q,k,type)=>{
  if(k)at(q,0,0,pi/2,type==='evvia'&&k>0?15:0,Math.abs(k),.979)
 })
}
export function deckWalls(g){
 for(let k of decks){
  const {west,east,start,end,bays}=k
  g.wall(east-.055,start-.066,east-.055,end+.069,.091)
  for(let z of [start-.066,end+.069])g.wall(east-.056,z,west+.024,z,.107)
  for(let i=0;i<=bays;i++)g.disc(west+.016,start-.066+(end-start+.132)*i/bays,.095)
 }
 for(let [x,z,r,k]of tubs){
  if(k===4)g.rect(new Frame(null,x,z),0,0,2*r,.775,.057)
  else g.disc(x,z,r)
 }
 for(let [x,z]of heat)g.disc(x,z,.241)
 sidewalkDining(null,(q,k)=>g.rect(q,0,0,1.753,k==='patio'?.657:.847,.044))
}
