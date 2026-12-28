// Upper floors of the Kipling corner. The terrace follows two different
// outlines. From the sidewalk the fourth floor and its rooftop equipment
// should be well back from both the shopfront and its projecting slab.
import {M,pi,ceil,round} from './palette.js'
import {wall,openings,grille} from './eastMasonry.js'
import {glass} from './display.js'
import {alloy,smoke,fins} from './kiplingGlass.js'
import {W,D,core,floors} from './university429Plan.js'

const [,,Y,T,P]=floors
const cream=0xeee6db,sand=0xddc7ab,silver=0xbcc0be,zinc=0x8e968f
function railing(f,l,w,y){
 if(!l)return
 const v=f.sub(0,0,0,y),n=ceil(w/1.768)
 v.box(w*.5,.069,0,w,.132,.085,alloy,M.METAL)
 v.box(w*.5,1.068,0,w,.038,.044,alloy,M.METAL)
 for(let i=0;i<n;i++){
  const x=i*w/n
  glass(v,x+w/n*.5,w/n-.021,.078,1.062,0,.683)
  v.front(x+.017,.593,.001,.016,.947,0x64847d,M.GLASS)
  if(l===2){
   v.box(x+.011,.59,-.024,.024,.956,.043,alloy,M.METAL,13)
   for(let y of [.193,.974])v.disk(x+.057,y,.005,.017,.017,silver,M.METAL,6)
  }
 }
}
function lights(f,l,y){
 if(!l)return
 f.pole(0,0,y-.084,.093,.117,smoke,M.METAL,.119,9)
 f.pole(0,0,y-.092,.011,.091,0xffe6cb,M.GLOW,.096,9)
}
function row(q,l,w,b,t,color,bays){
 const cuts=bays.map(([a,e,n,offset=0])=>[a,e,b+.109+offset,t-.566,.142])
 for(let [i,v]of openings(q,w,b,t,color,M.STUCCO,cuts).entries()){
  const [,,n,offset]=bays[i]
  fins(v,l,n,false,offset?0:t-1.125,0x66757d)
  if(l&&n>=3){
   const x=v.w/n-v.w/2+.089
   v.pole(x,.091,b+.858,.487,.011,alloy,M.CHROME,.012,6)
   if(l===2)for(let y of [b+.902,b+1.301])v.pipe([x,y,.037],[x,y,.097],.011,alloy,M.CHROME,.011,5)
  }
 }
}
function pots(q,l,w){
 if(!l)return
 const h=.305
 q.box(0,h/2,0,w,h,.303,zinc,M.METAL,15)
 q.flat(0,h-.009,0,w-.031,.274,0x584e3b,M.SOIL)
 q.box(0,h,.14,w+.017,.024,.04,0xacafa5,M.METAL)
 q.pipe([-w/2,.332,-.086],[w/2,.332,-.086],.009,smoke,M.METAL,.009,4)
}
function slab(q,w,d,y,h,col=cream,mask=63){
 q.box(w/2,y-h/2,-d/2,w,h,d,col,M.LIMESTONE,mask)
}
function mechanical(f,l){
 const cap=f.sub(3.473,-20.225,0,P)
 cap.box(4.174,.876,-4.303,8.348,1.771,8.606,0x9c9b91,M.METAL,31)
 if(!l)return
 const screens=[
  [0,0,0,8.348],[8.348,0,-pi/2,8.606],[8.348,-8.606,pi,8.348],[0,-8.606,pi/2,8.606]
 ]
 for(let [x,z,a,w]of screens){
  const q=cap.sub(x,z,a)
  grille(q,w/2,.879,.018,w-.118,1.617,0x838580,l)
  for(let i=1;i<6;i++)q.box(w*i/6,.885,.048,.048,1.695,.079,alloy,M.METAL)
  q.box(w/2,1.765,.043,w-.121,.063,.201,silver,M.METAL)
 }
 for(let i=0;i<3;i++)for(let j=0;j<4;j++){
  const q=cap.sub(.953+i*2.707,-.973-j*1.957)
  q.box(0,1.801,0,1.459,.22,1.341,0x999c94,M.METAL)
  q.pole(0,0,1.889,.053,.53,smoke,M.METAL,.519,9)
  q.pole(0,0,1.922,.04,.118,silver,M.METAL,.117,8)
 }
}
function rearWing(f,l){
 // North bar with the two stacks of bedrooms, and recessed access to
 // a quieter south-facing roof terrace between the private rooms.
 const front=16.587,west=.392,east=18.872,d=28.563
 const z=P-.138
 row(f.sub(west,-front),l,east-west,T,z,silver,
  [[1.388,3.668,2],[6.471,7.079,1,.73],[10.729,13.06,2],[14.399,17.813,3]])
 row(f.sub(east,-front,-pi/2),l,d-front,T,z,silver,
  [[1.104,4.526,3],[6.064,8.831,3],[9.886,11.409,1,.38]])
 row(f.sub(east,-d,pi),l,east-west,T,z,silver,
  [[.84,2.731,2],[3.548,6.097,2],[7.052,9.958,2],[12.226,14.271,2],[15.039,17.96,3]])
 wall(f.sub(west,-d,pi/2),0,d-front,T,z,silver,M.STUCCO)
 slab(f.sub(.281,-15.972),19.189,13.487,P,.167)
 f.flat(9.836,P+.018,-22.658,18.876,13.104,0xdedbd4,M.GRAVEL)
 f.flat(12.135,T+.008,-16.335,23.203,31.414,0xc2bfb7,M.GRAVEL)
 f.flat(25.128,T+.007,-17.187,2.412,28.186,0xc2bfb7,M.GRAVEL)
 const tower=f.sub(22.661,-23.11)
 tower.box(1.683,12.096,-1.833,3.366,7.789,3.666,0xb5aea6,M.STUCCO,31)
 tower.box(1.68,15.962,-1.834,3.491,.128,3.801,cream,M.LIMESTONE)
 if(l){
  for(let y of [9.041,10.281,11.521,12.761,14.001,15.241]){
   tower.front(1.686,y,.004,3.371,.013,0xa39f99)
   tower.sub(3.37,0,-pi/2).front(1.833,y,0,3.659,.014,0x9e968f)
  }
  for(let i=0;i<4;i++)tower.box(-1.677,14.822,-i*1.164,3.527,.163,.123,silver,M.METAL)
  for(let i of [1.469,2.788])pots(tower.sub(i,.32,0,T),l,.914)
 }
 mechanical(f,l)
}
export function terraces(f,l){
 const a=2.723,j=22.953,b=25.372,v=4.233,d=30.507
 // Close the old party line only above Taste. The existing back wall
 // begins where the two attached roofs diverge on Lane 30.
 const west=f.sub(.36,-27.42,Math.atan2(27.42,-.36))
 wall(west,0,Math.hypot(.36,27.42),7.541,Y,0xc7b7a2,M.CONCRETE)
 const sideY=Y+.064
 slab(f.sub(.307,.017),core-.307,D+.036,sideY,.179,sand)
 slab(f.sub(core+.001,0),W-core+.008,D-.969,sideY-.001,.176,sand,55)
 // West of the tower the second office level supports a single L-shaped
 // perimeter walk. At the corner a short dogleg interrupts the glazing.
 railing(f.sub(.499,-.078),l,W-.645,sideY)
 railing(f.sub(W-.133,-.087,-pi/2),l,D-1.029,sideY)
 railing(f.sub(W-.148,-D+1.082,pi),l,W-core-.138,sideY)
 railing(f.sub(core-.074,-D+.089,pi),l,core-.631,sideY)
 const u=T-.207
 row(f.sub(.369,-a),l,j-.369,sideY,u,cream,
  [[.659,3.481,3],[4.033,6.422,2],[10.112,12.532,2],[13.187,16.649,3],[18.223,21.807,3]])
 row(f.sub(j,-a,-pi/2),l,v-a,sideY,u,cream,[[.211,1.241,1]])
 row(f.sub(j,-v),l,b-j,sideY,u,cream,[[.225,2.12,2]])
 row(f.sub(b,-v,-pi/2),l,d-v,sideY,u,cream,
  [[.654,3.279,2],[4.839,7.613,2],[9.948,12.974,3],[15.249,18.436,3],[23.044,25.526,2]])
 row(f.sub(b,-d,pi),l,b-.369,sideY,u,cream,
  [[.629,3.483,3],[4.513,7.282,3],[8.331,10.589,2],[11.776,14.831,3],[16.743,22.264,4]])
 wall(f.sub(.369,-d,pi/2),0,d-a,sideY,u,sand,M.STUCCO)
 slab(f.sub(.328,-.366),23.593,D-.833,T,.271)
 slab(f.sub(23.918,-2.937),2.607,D-3.992,T-.006,.263,cream,55)
 railing(f.sub(.469,-.479),l,23.344,T)
 railing(f.sub(23.812,-.49,-pi/2),l,2.591,T)
 railing(f.sub(23.827,-3.081),l,2.562,T)
 railing(f.sub(26.393,-3.082,-pi/2),l,D-4.302,T-.006)
 railing(f.sub(26.374,-D+1.219,pi),l,2.599,T-.006)
 railing(f.sub(23.795,-D+.602,pi),l,23.209,T)
 if(l){
  for(let u of [1.62,7.363,12.133,17.592,22.047])lights(f.sub(u,-1.543),l,T-.261)
  for(let u of [6.531,12.843,19.38,27.763])lights(f.sub(25.928,-u),l,T-.261)
  for(let [x,z,a]of [[8.441,-1.901,0],[21.636,-2.199,0],[25.947,-14.112,-pi/2]])pots(f.sub(x,z,a,sideY),l,.914)
  const end=f.sub(.369,-d,pi/2)
  for(let y of [8.844,9.951,11.058])end.front(11.483,y,.007,22.957,.069,alloy,M.METAL)
  for(let i=0,n=round((d-a)/2.18);i<=n;i++){
   const x=(d-a)*i/n
   end.beam([x,sideY,.014],[x+.216,u,.017],.033,.028,alloy,M.METAL)
  }
 }
 rearWing(f,l)
}
