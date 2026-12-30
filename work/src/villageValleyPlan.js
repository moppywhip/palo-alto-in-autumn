// Building 2, from the end of the apparel arcade around to Valley Way.
// Measured along the wall in walking order. At Kara's the right window
// turns down the side of the building. All three rooms have one floor.
import {edge} from './mesh.js'
import {pi} from './palette.js'
import {village,villageWalls,arcadeGrade,valleySide} from './villagePlan.js'

export const valleyTurn=edge(villageWalls[2],8)
const split=10.287
export const counter50=7.371
export const lulus={
 name:'LuLu’s',building:2,wall:8,lo:0,hi:split,depth:6.947,
 offset:-.781,opening:1.098,recess:.085,hinge:-1,
 extraDoors:[{offset:3.141,opening:1.098,recess:.085,hinge:1}],
 pieces:[
  ['cooler',-4.039,-1.147,2.239,2.283],
  ['drinks',-2.554,-1.777,.908,1.852],
  ['counter',-1.55,-4.578,7.233,4.768],
  ['collection',3.574,-4.382,3.167,5.183],
  ['utensils',1.991,-1.464,.519,.74]
 ]
}
export const karas={
 footrest:{reach:.141,top:.222},
 name:'Kara’s Cupcakes',building:2,wall:8,lo:split,hi:valleyTurn.w,depth:7.209,
 corner:1,returnLength:7.209,offset:2.109,opening:1.109,recess:.089,hinge:1,
 pieces:[
  ['bakery',-2.218,-3.617,5.462,7.26],
  ['counter',.906,-4.126,1.087,6.174],
  ['turn',1.53,-4.349,.32,3.787],
  ['box',.348,-.616,.629,1.238],
  ['ledge',4.283,-2.764,1.341,5.228],
  ['posters',3.299,-6.781,3.289,.911]
 ]
}
export const howie={
 footrest:{reach:.201,top:.2265},
 name:'Howie’s Artisan Pizza',building:2,wall:0,lo:counter50+19.206,hi:34.46,depth:14.223,
 offset:-.272,opening:1.195,recess:.069,hinge:-1,
 pieces:[
  ['host',2.678,-.803,2.407,1.347],
  ['bar',2.754,-5.324,2.479,7.743],
  ['stools',1.247,-5.133,.822,6.419],
  ['screen',.863,-7.916,.088,2.827],
  ['service',2.306,-9.582,3.203,1.493],
  ['pass',3.534,-12.175,.857,4.141],
  ['rear seats',-.313,-13.771,7.187,.896],
  ['shelves',-3.53,-9.567,.88,.867]
 ]
}
export const valleySuites=[lulus,karas,howie]
export const ledge50=[-.879,-1.741,-2.802,-3.756,-4.733]
export const tables60=[],stools60=[],party60=[
 [2.811,-1.846,1.842,2,45,.987,0x272422,true],
 [2.869,-4.418,2.992,0,44,1.012,0x882d22,true],
 [1.318,-9.769,1.769,0,51,.967,0x2d2723,true]
]
// Keep positions, served places, seat heights and blockages together.
// A 2-seat ends row faces front to back. Beside the back banquette it
// faces the opposite way so a chair can pull out along the cross aisle.
const styles=[35,25,27,23,33,21,20,26,28,22,29,34,24]
export const portion60=n=>n%5===3?'salad':n%4===1?'empty':'pizza'
function place(x,z,wide,party,last=false){
 const seats=[],id=tables60.length
 const dx=wide?1.331:.768,dz=.812
 for(let k of [-1,1])for(let j=0;j<(wide?2:1);j++){
  const u=x+(wide?.318*(j?1:-1):0),v=z+k*(last&&k<0?.631:.691)
  const occupied=!!(party&(1<<seats.length))
  const a=k<0?pi/2:-pi/2
  const plate={x:u+(wide?0:.157),z:z+k*.272,top:.746,number:7*id+seats.length}
  if(occupied){
   const i=party60.length,food=portion60(plate.number)
   // Cutlery belongs only at a served place. At the narrow two-tops
   // the shared dish moves the plate to the side, out of fork range.
   const eating=wide&&food!=='empty'&&(i+id)%3!==1
   if(eating){
    const greens=food==='salad',reach=Math.abs(v-plate.z)
    const course={reach,side:.01,top:plate.top,height:greens?.116:.037,
     blade:greens?.105:.033,offset:.037,knife:reach-.025}
    party60.push([u,v,a,10,102+(5*i)%12,1,0,true,0,course])
   }else party60.push([u,v,a,3,styles[i%styles.length],.969+(i%5)*.013,0,true])
  }
  seats.push({x:u,z:v,a,occupied,bench:last&&k<0,plate})
 }
 tables60.push({x,z,dx,dz,seats})
 howie.pieces.push(['table',x,z,dx+.039,1.93])
}
const left=[7,0,11,6],inner=[3,0,2]
for(let i=0;i<4;i++)place(-3.003,-1.428-i*2.127,true,left[i])
for(let i=0;i<3;i++)place(-.506,-3.41-i*2.168,false,inner[i])
for(let i=0;i<3;i++)place(-2.929+i*2.39,-12.938,true,[3,12,9][i],true)
for(let i=0;i<8;i++){
 const x=1.182,z=-2.289-i*.817,used=i===2||i===3||i===6
 stools60.push({x,z,used})
 if(used){
  const scale=i===3?.976:1.017
  party60.push([x,z,.017,3,styles[i],scale,0,true,.724-.445*scale])
 }
}

export const star49=[[-1.327,-1.26],[-.768,-1.227],[-.423,-1.592],[2.746,-1.24],[3.217,-1.147]]
export const globes60=[[-2.536,-1.587],[-2.536,-4.709],[-2.536,-7.731],[.036,-3.202],[.036,-6.671],
 [2.119,-2.82],[2.119,-5.79],[2.119,-8.683],[-2.274,-11.841],[.918,-11.841]]
export const track50=[[-.62,-1.116],[-.004,-2.526],[1.109,-3.78],[1.075,-5.41],[2.687,-6.39],[3.63,-1.732],[3.63,-4.473]]
function fixtures(s,lights){
 const e=s===howie?valleySide:valleyTurn
 const q=village(null,arcadeGrade+.012).sub(e.x,e.z,e.a).sub((s.lo+s.hi)/2,0)
 return {name:s.name,x:q.x,z:q.z,y:q.y,a:q.a,half:(s.hi-s.lo)/2-.006,depth:s.depth,ceiling:q.y+2.756,
  lights:lights.map(([x,z,y,r,k,c])=>[...q.p(x,y,z),r,k,c])}
}
export const valleyLights=[
 fixtures(lulus,[
  ...star49.map(([x,z])=>[x,z,2.244,1.937,.203,0xffc579]),
  [-2.255,-2.323,2.236,3.042,.601,0xffe4ba],[.707,-2.84,2.215,3.624,.618,0xffebc4],
  [3.75,-2.49,2.286,2.902,.539,0xffdab1],[-1.71,-5.272,2.4,3.852,.767,0xfffaee]
 ]),
 fixtures(karas,track50.map(([x,z])=>[x,z,2.416,3.131,.637,0xffe9da])),
 fixtures(howie,[
  ...globes60.map(([x,z])=>[x,z,2.202,3.823,.697,0xffe5ba]),
  [-3.81,-3.25,2.104,1.795,.26,0xffca83],[-3.81,-6.818,2.104,1.795,.26,0xffd69b],
  [3.793,-4.813,2.104,2.11,.283,0xffd6a1],[-.629,-13.73,2.177,2.287,.361,0xffbf86]
 ])
]
