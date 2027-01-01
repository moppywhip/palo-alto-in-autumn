// The small garage at the end of the drive has two gables at right
// angles to each other. They turn into a hip above the fenced boundary.
import {M,pi} from './palette.js'
import {site,apron,ash} from './calAshPlan.js'
import {facet} from './willowApproachCraft.js'
import {boards,trim,shell,shingles,brown,entry} from './calWellesleyGablesPlan.js'

const center=f=>f.sub(-463.126,-129.734,.004)
const eave=3.602,wall=3.171,ridge=3.541,slope=.278
const north=(_,z)=>ridge+z*slope,south=(_,z)=>ridge-z*slope,
 west=x=>ridge+slope*x,east=x=>ridge-slope*x
const drive=apron(),T=eave,t=wall
// Keep a continuous sand-coloured surface behind the car for the walk
// down the south elevation. The track widens for the garage thresholds.
drive.put(ash(null),[-474.116,-125.643,-465.469,-125.761,-465.37,-133.032,
 -467.108,-133.039,-469.003,-132.776,-471.308,-131.693,
 -472.269,-129.223,-473.969,-128.664],.149,0xb3a386,M.CONCRETE,.041)

function cover(f,l){
 function roof(plane,...p){
  facet(f,p,plane,shingles,M.ROOF,.094,0xc8bfaa)

 }
 roof(north,-T,-T,-T,0,0,0)
 roof(west,-T,-T,0,0,0,-T)
 roof(east,0,-T,0,0,T,T,T,-T)
 roof(south,-T,0,0,0,T,T,-T,T)
 for(let p of [[0,0,-T],[-T,0,0]])
  f.pipe([0,ridge+.01,0],[p[0],ridge+(p[2]?.01:.018),p[2]],.056,shingles,M.ROOF,.056,6)
 f.pipe([0,ridge+.01,0],[T,ridge+.01-slope*T,T],.054,shingles,M.ROOF,.054,6)
 for(let [a,b,c,d,H] of [
  [-T,-T,-T,0,north],[-T,0,-T,T,south],
  [-T,-T,0,-T,west],[0,-T,T,-T,east],[-T,T,T,T,south],[T,-T,T,T,east]
 ]){
  f.beam([a,H(a,b)-.097,b],[c,H(c,d)-.097,d],a===c?.185:.169,a===c?(b===0?.122:.111):(a===0?.117:.103),trim,M.PLANK)
 }
}
function opening(q,l){
 const y=.149
 q.box(0,1.196,.037,5.612,2.172,.076,0xb3a993,M.PLANK,13)
 q.front(0,1.197,.085,5.337,2.138,0xd3d1c7,M.METAL)
 for(let s of [-1,1])q.box(s*2.748,1.191,.069,.161,2.231,.152,trim,M.PLANK,29)
 q.box(0,2.347,.067,5.686,.153,.176,trim,M.PLANK,61)
 for(let j=0;j<8;j++){
  const x=(j-3.5)*.647
  q.front(x,1.918,.103,.594,.354,0x332925,M.MATTE)
  q.front(x,1.92,.111,.537,.297,0x435154,M.WINDOW)
  if(l)q.front(x,1.92,.116,.032,.303,trim,M.PLANK)
 }
 if(!l)return
 for(let i=0;i<3;i++)for(let j=0;j<4;j++){
  const x=(j-1.5)*1.303,H=y+.274+i*.513
  q.front(x,H,.102,1.207,.395,0xb6ac9c,M.METAL)
  q.front(x,H,.112,1.159,.342,0xd7d4cf,M.METAL)
 }
 for(let s of [-1,1])q.box(.054*s,1.006,.131,.042,.182,.072,brown,M.METAL,61)
}
function garage(f,l,g){
 const q=center(f)
 if(g)return g.rect(q,0,0,t*2,t*2,.026)
 const e=ridge-slope*t
 q.box(0,e*.499,0,t*2,e,t*2,shell,M.CLAP,15)
 for(let a of [pi/2,pi]){
  const r=q.sub(-Math.sin(a)*t,Math.cos(a)*t,a)
  boards(r,r.p(-t,e-.014,.007),r.p(t,e-.014,.007),r.p(0,ridge-.042,.007))
  if(l)for(let y of [2.949,3.041,3.132])r.box(0,y,.035,.381,.071,.089,trim,M.PLANK)
 }
 cover(q,l)
 opening(entry(q,-t,0),l)
 for(let x of [-t,t])for(let z of [-t,t])
  q.box(x,1.324,z,.112,2.519,.122,trim,M.PLANK,15)
}
export const wellesleyGarage=site(44424,garage,(f,g)=>garage(f,0,g),drive)
