// 576 Cambridge. The upper apartment landing has a continuous
// iron railing with a reversed scroll in each bay. The exterior
// stair behind the olives stays private along with the apartments.
import {M,pi,rng,cos,sin} from './palette.js'
import {sign} from './atlas.js'
import {site,apron,ash,solids,bollard} from './calAshPlan.js'
import {pane,downpipe,service} from './calAshMasonry.js'
import {chair} from './calAshPatios.js'
import {bush} from './garden.js'
import {timed} from './calOxfordNorthGardens.js'
import {fence,cart,meter,pavers,vehicles} from './calYaleEastBlockDetail.js'
import {officeWindow,lettering} from './calYaleEastBlockWindow.js'

const iron=0x32373c,black=0x212629,charcoal=0x43494c,granite=0x6b706e,
 cement=0xb4b0a8,clad=0xbabbb7,lettuce=0x708059,cream=0xe4ded0,door=0xc73d2e
const x=-307.231,X=-291.531,z=-120.154,Z=-111.818
const land=apron(),foot=ash(null)
land.slab(-307.334,-291.431,-112.104,-110.242,0xc3baab,M.CONCRETE,.204)
land.slab(-307.22,-301.744,-110.308,-108.578,0x785d45,M.SOIL,.159)
land.slab(-301.842,-291.167,-110.349,-108.539,0xb6ad9d,M.CONCRETE,.167)
land.slab(-307.817,-307.095,-119.668,-116.316,0x7b614a,M.SOIL,.164)
land.put(foot,[-310.423,-120.234,-307.222,-120.264,-307.217,-108.601,
 -309.641,-108.639,-310.338,-109.25],.156,0x765c43,M.SOIL)
land.slab(-310.464,-307.056,-117.866,-116.829,0xbeb6ab,M.CONCRETE,.168)
land.slab(-291.565,-291.249,-118.738,-112.43,0xaaa398,M.CONCRETE,.198)
land.put(foot,[-291.573,-120.314,-287.831,-120.22,-287.709,-108.512,
 -291.539,-108.544],.15,0x9a988f,M.CONCRETE)
const parking=vehicles([-302.255,-105.105,pi+.003,10,7],[-299.227,-94.831,.005,3,7])
const carts=[
 [-298.615,-105.541,0x393a38,-.306,.009,true],[-297.57,-105.666,0x566140,.042],
 [-296.578,-105.625,0x508ea7,.087],[-295.276,-105.632,0x559daf,.053],
 [-293.063,-105.711,0x3e3c37,-.173,.008,true]
]
const olives=[[-309.244,-119.354,3.524],[-309.232,-115.124,3.042],
 [-308.748,-111.683,2.863],[-307.37,-109.432,2.417]]
function olive(q,l,h,R){
 const cream=0x8f7b65
 q.pole(0,0,0,.471,.13,cream,M.BARK,.083,l?7:5,false)
 if(!l)return q.ball(0,h*.705,0,1.079,0x69704d,M.MOSS,h*.344,1.31,6)
 for(let j=0;j<5;j++){
  const t=j*pi*.4,d=R.b(.397,.978),x=d*cos(t),z=d*sin(t)
  const k=R.b(.465,.75)*h
  q.pipe([.062*cos(t),.023,.063*sin(t)],[x*.712,k*.624,z*.733],.073,cream,M.BARK,.049,7,false)
  q.pipe([x*.68,k*.59,z*.692],[x,k,z],.056,cream,M.BARK,.033,6,false)
  q.pipe([x*.802,k*.798,z*.81],[x+.162,k*.987,z-.188],.041,cream,M.BARK,.023,5,false)
  const c=R.pick([0x626b49,0x6d7555,lettuce,0x797e5e,0x777a4b])
  // Independent leaf sprays leave small gaps around the branches.
  bush(q,x,k-h*.212,z,.643,h*.523,c,R,1)
 }
 bush(q,.041,h*.597,0,.801,h*.453,0x676f4d,R,1)
}
function approach(f,l,g){
 timed(f,l,g,-292.336,-106.543,-.817)
 timed(f,l,g,-312.393,-115.694,pi/2-.041)
 for(let args of carts)cart(f,l,g,...args)
 for(let [x,z,h]of olives){
  if(g)bollard(g,f,x,z,.196)
  else olive(f.sub(x,z,0,.146),l,h,rng(Math.floor(-x*417)))
 }
 fence(f,l,g,-301.343,-108.919,-291.596,-108.927,.906,iron,.177,.046)
 fence(f,l,g,-301.352,-108.94,-301.366,-110.441,.906,iron,.172,.046)
 fence(f,l,g,-291.584,-108.953,-291.584,-110.479,.906,iron,.175,.046)
 if(g){
  g.rect(f,-304.659,-109.51,3.881,.921,.028)
  return parking.block(g)
 }
 pavers(f,l,-312.548,-115.709,.265,8.892,.004)
 f.flat(-312.768,.143,-112.732,.14,6.195,0xb75344,M.MATTE)
 f.sub(-312.811,-112.734,pi/2).front(0,.084,.011,6.193,.12,0xae4833,M.MATTE)
 const R=rng(576)
 for(let i=0;i<3;i++)bush(f,-306.193+i*1.527,.146,-109.45,.801,R.b(.883,1.167),R.pick([0x616f3e,0x435e30,0x3e522c]),R,1)
 if(l)for(let z of [-118.552,-115.191,-111.897])f.flat(-289.583,.153,z,3.631,.022,0x6b685e,M.MATTE)
}
function scroll(q,l,x){
 const c=0x6d716f
 for(let s of [-1,1]){
  let prev=[x,3.376,.031]
  const n=8
  for(let j=0;j<=n;j++){
   const t=2.77-j*4.881/n,r=.144-j*.011
   const a=[x+s*(.02+r*cos(t)),3.376+s*(.174+r*sin(t)),.031]
   q.pipe(prev,a,.013,c,M.METAL,.013,4,false)
   prev=a
  }
 }
}
function rail(q,l,w,n){
 for(let y of [2.958,3.781])q.box(0,y,0,w,.041,.057,granite,M.METAL)
 for(let i=0;i<=n;i++){
  const x=(i/n-.5)*(w-.092)
  q.box(x,3.327,.004,.041,.943,.039,granite,M.METAL,15)
  if(!l||i===n)continue
  for(let j=1;j<=4;j++){
   const u=x+(w-.092)/n*(j===3?.73:j===4?.867:j*.137)
   q.box(u,3.378,.011,.021,.795,.019,granite,M.METAL,15)
  }
  const v=x+(w-.092)/n*.5
  if(l===2)scroll(q,l,v)
  else q.box(v,3.375,.022,.023,.783,.021,granite,M.METAL,15)
 }
}
function staircase(f,l){
 // Short top landing connects a straight return flight to the
 // Cambridge balcony inside the olive trunks.
 const q=f.sub(-307.764,-116.643)
 q.box(0,2.734,5.314,1.146,.254,1.763,cement,M.CONCRETE)
 const run=.282,rise=.179
 for(let i=0;i<15;i++){
  const h=.173+(i+1)*rise,z=.298+i*run
  q.box(0,h-.077,z,1.094,.159,run+.003,cement,M.CONCRETE)
  if(l&&i%3===1)q.pole(-.491,z,h-.091,1.029,.023,iron,M.METAL,.023,6)
 }
 q.pipe([-.491,1.201,.192],[-.491,3.794,4.343],.033,granite,M.METAL,.034,6)
 for(let x of [-.484,.484])q.beam([x,.13,.219],[x,2.739,4.399],.192,.085,iron,M.METAL)
 rail(q.sub(-.484,5.312,pi/2),l,1.771,2)
}
const frontBays=[[2.381,2.048],[8.217,2.143],[13.126,2.105]]
const backBays=[[1.611,1.739],[6.493,2.044],[11.719,1.93]]
function elevation(q,l,bays,back){
 q.front(7.85,2.719,.003,15.7,.066,charcoal,M.STUCCO)
 q.front(7.85,.194,0,15.7,.42,granite,M.CONCRETE)
 q.front(7.85,2.417,0,15.7,.57,charcoal,M.STUCCO)
 let left=0
 for(let i=0;i<3;i++){
  const [x,w]=bays[i],start=x-w*.5
  q.front((left+start)/2,1.268,0,start-left,1.728,charcoal,M.STUCCO)
  officeWindow(q,l,x,w,i+(back?3:0))
  left=x+w*.5
 }
 q.front((left+15.7)/2,1.268,0,15.7-left,1.728,charcoal,M.STUCCO)
}
function north(f,l){
 const q=f.sub(X,z,pi)
 elevation(q,l,backBays,true)
 lettering(q,12.858,2.861,true)
 service(q,l,14.306,.027,iron,1.007,2.063)
 service(q,l,4.114,.027,iron,1.124,2.126)
 for(let i=0;i<3;i++){
  const x=[2.914,7.347,12.837][i]
  pane(q,l,x,4.218,.017,1.238,1.157,i<2?iron:clad,0x758183,1,2,i===2,.042)
  pane(q,l,x-1.429,4.186,.024,.661,.977,iron,0x6e715e,1,1,true)
 }
 meter(q,l,15.237,1.546,.089)
 q.box(9.371,1.422,.101,1.022,1.136,.252,0x727573,M.METAL)
 q.box(7.622,2.954,.386,.975,.799,.76,0xcacac2,M.METAL)
 if(!l)return
 q.disk(7.375,2.972,.771,.298,.298,0x676a67,M.METAL,9)
 for(let j=0;j<8;j++)q.front(7.375,2.737+j*.063,.776,.498,.022,0xb1b3a9,M.METAL)
 q.front(9.371,1.422,.236,.939,1.039,0x898981,M.METAL)
 for(let [x,y]of [[9.963,2.007],[8.788,1.916]])q.box(x,y,.123,.274,.371,.167,clad,M.METAL)
 q.pole(9.974,.061,1.991,3.027,.028,clad,M.METAL,.029,7)
 q.pipe([9.974,5.01,.061],[15.696,5.01,.061],.029,clad,M.METAL,.028,7)
 downpipe(q,l,5.475,5.389,.092,granite)
 downpipe(q,l,.169,5.393,.094,granite)
}
function lamp(q,x,y){
 q.box(x,y,.102,.119,.244,.177,black,M.METAL)
 q.front(x,y,.195,.087,.191,0xffe898,M.GLOW)
}
function south(f,l){
 const q=f.sub(x,Z)
 elevation(q,l,frontBays,false)
 q.box(5.686,1.275,.054,1.087,2.194,.148,black,M.PLANK,29)
 q.front(5.686,1.266,.133,.976,2.083,door,M.PLANK)
 service(q.sub(10.893,0,0,.077),l,0,.016,charcoal,.966,2.1)
 lamp(q,6.611,2.021)
 lamp(q,11.689,2.069)
 lettering(q,4.201,1.686,false)
 sign(q,6.613,1.771,.043,.484,.148,'576',cream,'Sans',554,7)
 q.box(9.761,1.318,.064,.308,.491,.138,clad,M.METAL)
 q.front(9.761,1.318,.142,.25,.429,black,M.MATTE)
 for(let i=0;i<3;i++){
  const [u,w]=frontBays[i],v=[.849,5.651,10.823][i]
  service(q.sub(v,0,0,2.767),l,0,.018,0x33353a,.958,2.024)
  pane(q,l,u,4.097,.04,w,1.692,black,0x60727a,1,3,i===2,.031)
  lamp(q,v+.681,4.778)
 }
 q.box(7.778,2.739,.686,16.02,.229,1.618,cement,M.CONCRETE)
 rail(q.sub(7.736,1.431),l,15.953,14)
 rail(q.sub(15.694,.667,-pi/2),l,1.392,1)
 for(let i of [0,4,9,14])q.pole(-.207+i*1.132,1.402,.177,5.259,.028,granite,M.METAL,.029,7)
 if(!l)return
 q.box(6.047,1.219,.176,.047,.247,.081,granite,M.METAL)
 q.pipe([6.056,1.193,.206],[5.924,1.193,.206],.019,clad,M.METAL,.019,6)
 q.front(9.758,1.454,.147,.143,.064,cream,M.MATTE)
 for(let j=0;j<4;j++)q.front(9.751,1.343-j*.047,.15,.162,.016,clad,M.MATTE)
 for(let [u,a]of [[1.968,-.373],[8.436,.221],[14.383,-.509]])
  chair(q.sub(u,.629,a,2.857),l,0x76524b,'rail',black)
 q.box(2.768,3.329,.612,.686,.064,.531,granite,M.PLANK)
 q.pole(2.768,.612,2.851,.47,.064,black,M.METAL,.061,7)
 q.pole(2.768,.612,3.348,.182,.072,0x914536,M.PLA,.112,7)
 q.ball(2.768,3.534,.612,.129,lettuce,M.MOSS,.202,.128,6)
 for(let u of [2.142,6.939,11.921]){
  q.box(u,2.581,.719,.612,.084,.146,iron,M.METAL)
  q.front(u,2.584,.796,.57,.049,0xf6ddba,M.GLOW)
 }
}
function draw(f,l){
 const w=X-x,d=Z-z
 f.box((x+X)/2,2.708,(z+Z)/2,w,5.407,d,charcoal,M.STUCCO,12)
 f.box((x+X)/2,4.077,(z+Z)/2,w,2.689,d,charcoal,M.STUCCO,3)
 f.box(-299.689,5.449,-115.532,17.278,.263,10.248,iron,M.STUCCO)
 f.box(-299.706,5.587,-115.541,17.348,.045,10.322,clad,M.METAL,31)
 f.flat(-299.716,5.619,-115.544,17.023,10.059,0x79756b,M.ROOF)
 const west=f.sub(x,-117.381,pi/2)
 service(west,l,0,.017,0x3d4246,.991,2.023)
 meter(west,l,-.88,1.692,.113)
 west.box(.862,3.988,.017,8.297,.047,.065,black,M.METAL,15)
 const east=f.sub(X,-115.241,-pi/2)
 for(let x of [-2.141,1.89,3.34])pane(east,l,x,4.19,.042,1.058,.868,granite,0x363e3d,1,2)
 if(l){
  downpipe(east,l,-3.097,5.375,.129,iron)
  for(let z of [-116.972,-118.384]){
   f.pole(-295.739,z,5.611,.433,.067,clad,M.METAL,.066,7)
   f.pole(-295.739,z,6.033,.091,.122,granite,M.METAL,.071,7)
  }
 }
 north(f,l)
 south(f,l)
 staircase(f,l)
 approach(f,l)
}
function blocks(f,g){
 solids(g,f,[[x,X,z,Z],[-308.295,x,-116.442,-110.372],[-301.377,-300.874,-120.562,-120.073]])
 g.rect(f,-300.832,-120.236,1.036,.352,.041)
 for(let i of [0,4,9,14])bollard(g,f,x-.207+i*1.132,Z+1.402,.048)
 approach(f,0,g)
}
export const agent576={...site(44648,draw,blocks,land),extra:parking.add}
