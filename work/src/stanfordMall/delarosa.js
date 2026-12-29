// The return toward Azmoor, the private room glazing, end of the
// cooking counter and umbrellas are keyed to the 136B review drawings.
// No customer corridor passes through the service kitchen.
import {M,cos,sin,pi,TAU,tint,rng} from '../palette.js'
import {sign} from '../atlas.js'
import {glazing} from '../display.js'
import {site,range,local,point} from './axis.js'
import {delarosa as restaurant,T,side,C,D,Q} from './courtPlan.js'
import {slab,openPair,canopy,milk,chrome,brass,black,glow,letters,rail,wall} from './shopfront.js'
import {panel,sconce,doors} from './fabric.js'
import {casement,entryPair,address,fitOut} from './lease.js'
import {globe,casework,lamp,desk,box,fill} from './retail.js'
import {drifts} from './flowers.js'
import {leafPot} from './salon.js'
import {takeout,menu,espresso,cold} from './counter.js'
import {tables,bench,bistro,terrace} from './table.js'
import {bottle} from './merch.js'
const P=pi/2,iron=0x262524,light=0xf0ece2,pale=0xd9c6ad,copper=0x9e6a46,clay=0x9d4926,orange=0xe57231
const walnut=0x7f5031,chestnut=0x6e4833,stem=0xb0ae9e,brandy=0xac5029,coal=0x2b2827,white=0xf9f7e8
const H=4.113,rise=3.517,w=C,depth=Q-side[4],stub=Q-D
const patio=[
 [6.041,1.917,P,1.422,[21,28,0,33]],
 [9.109,1.907,P,1.453,[23,30,34,0]],
 [12.181,1.944,P,1.455,[0,0,0,0]],
 [15.235,1.951,P,1.446,[31,22,0,29]]
]
const inside=[

 [4.263,-4.747,P,1.337,[30,0,23,27]],
 [4.269,-6.793,P,1.124,[]],
 [6.533,-1.089,0,1.311,[20,0,26,0]],
 [8.331,-1.112,0,1.407,[23,21,31,29]],
 [7.309,-3.825,P,1.214,[27,0,32,0]],
 [9.594,-3.826,P,1.223,[22,0,33,0]],
 [11.888,-3.827,P,1.222,[20,21,0,0]],
 [7.407,-6.462,P,1.264,[0,0,0,0]],
 [9.486,-6.456,P,1.27,[23,0,31,0]],
 [11.746,-6.513,P,1.257,[29,27,20,23]],
 [14.837,-6.462,P,.881,[23,29]],
 [16.688,-1.957,0,1.298,[22,21,32,24]],
 [16.673,-4.379,0,1.298,[0,0,0,0]],
 [16.666,-6.562,0,1.298,[29,20,33,0]],
 [16.717,-9.296,0,1.298,[25,0,34,23]]
]
function plates(q,l,k,guest,R){
 if(l!==2)return
 let p=q.sub(0,0,0,.776)
 p.pole(0,0,.003,.017,.105,white,M.METAL,.153,15)
 p.pole(0,0,.016,.011,.149,white,M.METAL,.142,15)
 p.box(.173,.014,0,.036,.019,.161,orange,M.FABRIC)
 p.box(.176,.031,0,.008,.009,.149,stem,M.CHROME)
 if(!guest)return
 p.pole(0,0,.031,.022,.121,0xc58a4c,M.MATTE,.116,11)
 p.pole(0,0,.051,.011,.104,0xb94723,M.MATTE,.109,12)
 for(let j=0;j<9;j++){
  const a=R()*TAU,r=R.b(.012,.09)
  p.ball(r*sin(a),.062,r*cos(a),.024,R.pick([0xf1cd82,0x6c9137,0xefdfa3,0xb43a20,0xb4522d]),M.MATTE,.008,.019,6)
 }
 p.pole(-.167,.11,0,.008,.034,chrome,M.CHROME,.029,7)
 p.pole(-.167,.11,.004,.084,.004,chrome,M.CHROME,.004,5)
 p.ball(-.167,.108,.11,.039,R()<.63?0x792c19:0xb89546,M.CHROME,.046,.038,8)
 p.pole(-.167,.11,.112,.039,.041,0xc9bdaa,M.GLASS,.036,8,false)
}
const chairs=rows=>rows.map(t=>[...t,0,undefined,false,plates])
const setTables=chairs(inside),outside=chairs(patio)
function shading(q,l){
 q.pole(0,0,.012,2.875,.027,stem,M.METAL,.028,8)
 q.pole(0,0,2.867,.089,.053,coal,M.METAL,.039,8)
 const W=1.366
 const ring=[[-W,-W],[0,-W],[W,-W],[W,0],[W,W],[0,W],[-W,W],[-W,0]]
 for(let i=0;i<8;i++){
  const h=2.493,a=ring[i],b=ring[(i+1)%8],U=q.p(a[0],h,a[1]),V=q.p(b[0],h,b[1])
  q.b.tri(V,U,q.p(0,2.868,0),i%2?0xeeeade:white,M.FABRIC)
  q.b.tri(U,V,q.p(0,2.858,0),i%2?light:0xe1dac8,M.FABRIC)
  q.beam([a[0],h,a[1]],[b[0],h,b[1]],.043,.039,light,M.FABRIC)
  if(l){
   q.pipe([0,2.845,0],[a[0],h-.019,a[1]],.013,stem,M.METAL,.011,5)
   q.pipe([0,h-.243,0],[a[0]*.4,h+.179,a[1]*.4],.012,stem,M.METAL,.012,5)
  }
 }
}
const boxes=[[4.449,2.247,.429,2.914],[16.797,2.274,.429,2.913],[5.395,3.483,1.543,.45],[8.999,3.485,1.932,.441],[12.2,3.488,2.057,.438],[15.594,3.489,2.032,.44]]
function planters(q,l){
 for(let [x,z,a,b]of boxes){
  q.box(x,.106,z,a-.075,.191,b-.037,iron,M.METAL)
  q.box(x,.536,z,a,.763,b,orange,M.METAL)
  q.flat(x,.918,z,a-.071,b-.071,0x513a2a,M.SOIL)
  drifts(q,x,.921,z,a-.121,b-.13,l,3,x*5,.437)
 }
 for(let x of [7.21,10.512,13.842]){
  q.box(x,.822,3.538,2.251,.054,.051,iron,M.METAL)
  q.box(x,.243,3.539,2.261,.052,.049,iron,M.METAL)
  if(l)for(let i=-5;i<=5;i++)q.box(x+.169*i,.51,3.537,.038,.558,.038,iron,M.METAL)
 }
}


function corner(q,l){
 const t=q.sub(0,-stub,P)
 panel(t,l,0,stub,0,T,light,M.STUCCO,1.955)
 for(let j=0;j<7;j++)sconce(t,l,.639+j*1.701,3.521,.067,.416,iron)
 doors(t,2.317,l,2,0xc1b499)
 panel(t,l,stub-4.077,stub,3.415,T,clay,M.METAL,1.828,.136,.111)
 panel(t,l,stub-3.711,stub-.321,0,3.404,light,M.STUCCO)
 casement(t,l,stub-2.41,stub-.69,.368,3.326,1,iron,.29,.117,2.418)
 canopy(t,stub-4.231,stub,1.377,3.791,orange,walnut,l,{n:3,slats:true,h:.256})
 for(let x of [stub-3.94,stub-.633])t.pipe([x,3.819,1.301],[x,5.298,.188],.018,iron,M.METAL)
 letters(t,stub-1.967,5.157,.236,2.49,.556,'delarosa',milk,'Sans',491,-.5,true,.055)
 panel(q,l,0,w,rise,T,light,M.CUT_STONE,2.495)
 panel(q,l,0,5.933,3.481,T,clay,M.METAL,2.997,.157,.108)
 panel(q,l,.011,.821,0,rise,light,M.STUCCO)
 panel(q,l,3.08,4.811,0,rise,light,M.STUCCO)
 panel(q,l,w-.347,w,0,rise,light,M.STUCCO)
 entryPair(q,l,restaurant,3.556,iron,-.069,walnut,true,2.554)
 rail(q,.687,3.228,3.403,.198,.295,iron)
 for(let x of [.829,3.046])q.box(x,1.731,-.09,.147,3.451,.202,walnut,M.MAPLE)
 for(let x of [.427,3.57]){
  q.disk(x,2.089,.077,.233,.232,orange,M.METAL,16)
  q.pole(x,.211,1.94,.276,.095,glow,M.GLOW,.089,9)
  q.box(x,2.209,.132,.239,.076,.315,iron,M.METAL)
 }
 letters(q,2.926,5.126,.244,3.503,.693,'delarosa',milk,'Sans',449,-1.5,true,.067)
 address(q,l,1.937,2.838,.027,.73,restaurant.number,milk)
 canopy(q,-1.393,6.114,1.621,3.774,orange,walnut,l,{h:.248,slats:true,n:4})
 for(let x of [.611,4.936,5.853])q.pipe([x,3.804,1.537],[x,5.429,.217],.021,iron,M.METAL)
 for(let [a,A]of [[4.83,10.946],[10.946,w-.387]]){
  casement(q,l,a,A,.228,3.519,5,iron,-.116,.12,2.681)
  panel(q,l,a,A,0,.231,clay,M.TILE)
  rail(q,a,A,3.424,.778,.238,iron,.339)
  if(l)for(let i=0;i<8;i++)q.box(a+(i+.5)*(A-a)/8,3.318,.35,.047,.105,.662,walnut,M.PLANK)
 }
 for(let x of [7.12,11.044,14.352,16.922])q.pipe([x,3.441,.677],[x,4.364,.069],.017,iron,M.METAL)
 const a=q.sub(w,0,-P)
 panel(a,l,0,depth,3.457,T,light,M.STUCCO,2.414)
 casement(a,l,.011,7.554,.216,3.471,5,iron,-.14,.164,2.679)
 panel(a,l,.011,7.553,0,.216,clay,M.TILE)
 panel(a,l,7.543,depth,0,3.468,light,M.CUT_STONE,2.182)
 canopy(a,0,8.013,.786,3.471,iron,pale,l,{n:6})
 for(let x of [2.122,5.567,10.426,13.138])sconce(a,l,x,3.903,.169,.463,iron)
 doors(a,12.487,l,1)
 for(let [x,z,c]of [[.261,.516,clay],[3.49,.493,0xa96941],[3.63,1.027,0xa85729],[-.731,-1.986,clay]])leafPot(q.sub(x,z),l,x<1?.91:.822,c,true)
 planters(q,l)
 for(let [x,z]of patio)shading(q.sub(x,z),l)
}
function kitchen(q,l){
 const f=q.sub(11.929,-11.337,.169)
 f.box(0,.586,0,2.147,1.15,1.318,0x6c5a4c,M.TILE)
 f.ball(0,1.177,0,1.136,light,M.TILE,.926,.988,l===2?18:12)
 f.pole(0,-.198,1.959,H-1.96,.342,stem,M.CHROME,.385,11)
 f.box(0,1.177,.895,1.745,.204,.729,pale,M.TRAVERTINE)
 f.disk(0,1.487,.954,.624,.351,0x5f3520,M.BRICK,17)
 f.disk(0,1.464,.971,.503,.301,0x211612,M.MATTE,17)
 for(let j=-2;j<3;j++){
  f.pole(j*.144,1.012,1.293,j%2?.176:.259,.088,0xf69930,M.GLOW,.014,6)
  f.pole(j*.14,1.043,1.294,j%2?.131:.162,.047,0xffbc3c,M.GLOW,.008,6)
 }
 const g=q.sub(8.549,-11.924)
 g.box(0,.453,0,5.099,.889,1.028,0x8b8985,M.METAL)
 g.box(0,.905,0,5.249,.07,1.175,0xc8c1b1,M.METAL)
 g.box(0,3.372,0,5.269,1.518,1.383,0x97948a,M.METAL)
 if(!l)return
 for(let i=0;i<7;i++){
  const x=(i-3)*.705
  g.box(x,.439,.507,.691,.778,.088,0xa4a098,M.CHROME)
  g.box(x,.727,.568,.427,.031,.073,stem,M.CHROME)
  g.pole(x,0,.959,.171,.168,stem,M.CHROME,.172,9)
  g.box(x,1.121,0,.557,.053,.043,iron,M.METAL)
  g.pole(x,0,1.131,.028,.184,chrome,M.CHROME,.104,11)
  g.pole(x,0,1.151,.053,.044,iron,M.METAL,.041,7)
 }
 for(let x of [7.739,9.887,11.981])q.box(x,2.189,-9.622,.439,.197,.418,orange,M.METAL)
}
function host(q,l){
 const R=rng(1947)
 const f=q.sub(.718,-6.213,-P),w=6.213
 f.box(0,1.381,0,w,2.755,.696,clay,M.TILE)
 for(let i=0;i<4;i++){
  let y=1.141+i*.433
  f.box(0,y,.433,w,.051,.477,walnut,M.PLANK)
  f.box(0,y-.033,.599,w-.167,.021,.021,glow,M.GLOW)
  if(l)for(let j=0;j<27;j++){
   if((j===5||j===16)&&i===0)continue
   let p=f.sub((j-13)*.202,.533,R.b(-.13,.157),y+.03)
   bottle(p,R.pick([0x65402b,0x545e4d,0xa7783f,0x754d31]),l,R.b(1.122,1.77),2,black)
  }
 }
 const bar=q.sub(2.433,-6.131,-P)
 casework(bar,6.787,1.087,.734,walnut,M.MAPLE,pale)
 bar.box(2.991,.58,-.711,.722,1.169,1.592,walnut,M.MAPLE)
 q.box(3.003,1.102,-1.78,.945,.658,.459,black,M.METAL)
 q.box(3.014,.727,-1.866,.966,.872,.661,walnut,M.MAPLE)
 q.box(3.008,1.195,-1.859,1.013,.076,.719,pale,M.TRAVERTINE)
 if(l){
  sign(q,3.011,.831,-1.51,.793,.168,'delarosa',light,'Sans',457,1)
  for(let i=0;i<8;i++){
   let x=(i-3.5)*.697
   if(i===5)espresso(bar.sub(x,0,0,1.091),l)
   else takeout(bar.sub(x,.16,.083,1.092),l,milk,iron,.966,false)
  }
 }
}
function dinner(q,l,u){
 corner(q,l)
 tables(q,l,null,outside,terrace)
 if(!l)return
 tables(q,l,null,setTables,bistro)
 q.box(w*.5,H+.061,-depth*.5,w,.129,depth,pale,M.STUCCO,32)
 q.box(w*.5,H*.5,-depth+.069,w,H,.139,light,M.TILE,31)
 panel(q,l,13.535,w,-.054,H,pale,M.STUCCO,2.41,-10.758,.312)
 panel(q,l,.018,4.366,.023,H,copper,M.PLANK,1.334,-10.388,.236)
 const wt=q.sub(.073,-stub,-P)
 panel(wt,l,0,2.779,.003,H,pale,M.STUCCO)
 const ra=q.sub(13.473,-10.749,-P)
 panel(ra,l,.002,3.513,0,H,light,M.TILE)
 doors(q.sub(0,-10.386),3.342,l)
 doors(q.sub(0,-10.754),14.984,l)
 doors(q.sub(0,-10.761),17.222,l)
 for(let x of [14.986,17.222])sign(q,x,1.582,-10.592,.652,.15,'WC',iron,'Sans',600,1)
 host(q,l)
 kitchen(q,l)
 q.box(13.331,1.541,-9.675,.148,3.084,2.111,0xcbad8e,M.MAPLE)
 const chef=q.sub(8.966,-8.787)
 casework(chef,8.642,1.067,.756,walnut,M.MAPLE,pale)
 for(let x of [-2.255,2.248])chef.box(x,1.321,.106,3.898,.528,.076,0xc9c6b4,M.GLASS)
 for(let i=-4;i<=4;i++){
  const t=chef.sub(i*.947,.037,.202,1.072)
  for(let j=0;j<4;j++)t.pole(0,0,.017*j,.019,.112,milk,M.METAL,.143,9)
  if(i%2===0)for(let k=0;k<3;k++)bottle(t.sub(.243,-.201+k*.118),[0x87662b,0xcc9351,0x536d46][k],l,1.394,2)
 }
 for(let [x,z,w]of [[14.762,-2.623,3.251],[14.767,-.424,1.124],[11.337,-1.542,2.673]]){
  let g=q.sub(x,z,x===14.762?P:0)
  bench(g,w,l,clay,iron)
 }
 for(let x of [2.177,5.318,8.468,11.687,14.779,17.063])for(let j=0;j<3;j++){
  const z=-1.944-j*3.258
  const p=q.sub(x,z)
  const h=j===2?2.454:2.693
  globe(q,x,h,z,.149,coal,H,l)
  p.pole(0,0,h+.016,.317,.322,j===2?brandy:orange,M.METAL,.063,12,false)
 }
 for(let x=.279;x<w-.139;x+=.614)q.box(x,H-.083,-depth*.5,.15,.169,depth,chestnut,M.PLANK)
 for(let p of [[17.721,-3.178],[15.732,-8.048],[12.727,-.574]])leafPot(q.sub(...p),l,.813,clay)
}
const pieces=[
 [w*.5,-12.926,w,3.256,0],[.711,-6.224,.683,6.124,0],[2.438,-6.112,.744,6.734,0],
 [1.438,-3.137,1.594,.722,0],[3.013,-1.828,.956,.717,0],[8.941,-8.865,8.757,.804,0],
 [13.331,-9.675,.17,2.111,0],[8.725,-11.859,4.829,1.063,0],[11.924,-11.29,2.194,1.831,0],
 [15.711,-10.765,5.235,.287,0],[2.265,-10.43,4.291,.261,0],
 [14.762,-2.623,3.251,.555,P],[14.767,-.424,1.124,.589,0],[11.337,-1.542,2.673,.571,0],
 [17.721,-3.178,.491,.491,0],[15.732,-8.048,.491,.491,0],[12.727,-.574,.478,.474,0],
 [.261,.516,.56,.57,0],[3.49,.652,.676,1.349,0],[-.731,-1.986,.592,.602,0],
 [10.724,3.497,10.929,.09,0],...boxes.map(v=>v.concat(0))]
export function delarosa(plan){
 const q=restaurant.q
 const people=[[1.567,-4.651,-1.447,22,0x24211e],[1.572,-7.612,-1.54,27,0x262622],
 [6.636,-9.817,-.077,31,0xeeeeea],[9.841,-9.726,.139,22,0xf1ede7],[11.637,-9.692,.367,30,0xece9e3],
 [3.694,-.887,1.531,27,0x383531],[3.183,1.972,-.492,31],[2.756,2.514,2.816,35],[3.561,-8.541,.117,25]]
 const lamps=[]
 for(let z of [-2.138,-5.831,-9.168])for(let x of [2.37,6.246,10.74,15.117])lamps.push([x,z,3.942,.993])
 lamps.push([1.848,1.647,3.189,.49],[10.134,1.72,3.676,.347])
 fitOut(plan,restaurant,dinner,pieces,people,lamps,M.STRIP_OAK,0x99653e,{flags:1})
 tables(q,0,plan,setTables,bistro)
 tables(q,0,plan,outside,terrace)
 box(plan,q,w-.064,-depth*.5,.122,depth)
 box(plan,q,5.218,-16.879,10.778,5.387)
 fill(plan,q.sub(0,0,0,.004),range(.183,-10.182,4.715,-1.087),0xc88f5d,M.FRENCH_TILE)
}
