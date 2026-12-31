// Park Boulevard, the lower C building with the bakery and the taller
// red-awning B building. Their addresses sit either side of a tiled gate.
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {door} from './millwork.js'
import {site,solid,glass,west,east,plant,local,extent} from './calParkFrame.js'
import {stucco,white,shaded,lead,ink,stone,tile,eaves,blue,wine,awning,darkWindow,drain,chimney,gardenGate} from './calParkSpans.js'

const paper=0xefe8d4,frame=0x594736

function jars(f,l){
 const c=[0xc77e56,0x976047,0x987c52,0xbf8982]
 // Rows of jar cakes inside the glass, with small paper lid labels.
 for(let j=0;j<2;j++){
  f.front(0,.698+.285*j,.098,1.576,.045,0xb19b85,M.PLANK)
  if(l!==2)continue
  for(let i=-4;i<=4;i++){
   const x=i*.166,y=.733+.284*j
   f.pole(x,.144,y,.16,.057,c[(4+i+j)%4],M.GLAZE,.059,8)
   f.pole(x,.144,y+.154,.026,.061,paper,M.METAL,.061,8)
   f.front(x,y+.087,.207,.082,.079,paper,M.FABRIC)
   f.front(x,y+.089,.213,.046,.019,frame)
  }
 }
}
function pastry(f,l){
 const q=f.sub(257.012,54.542,west)
 // The outer rectangular portal and a recessed double door in a
 // cream reveal occupy the north half. The poster case is on the south.
 glass(q,l,-2.025,1.517,.013,3.873,2.624,3,ink,0x797777,M.GLASS,.053,2.421)
 door(q,-1.327,.169,1.982,2.787,ink,l,'2417',true,M.GLASS,false,.095)
 jars(q.sub(-3.151,.018),l)
 const banner=q.sub(-2.088,2.137)
 banner.box(0,3.043,.055,2.597,.476,.048,paper,M.FABRIC)
 sign(banner,0,3.041,.087,1.841,.282,'GK PASTRY',0x3d3f4a,'Serif',680,1,false,true)
 for(let s of [-1,1])banner.pipe([1.281*s,3.281,0],[1.699*s,3.443,.048],.009,lead,M.METAL,.009,4)
 darkWindow(q,l,2.618,1.961,1.974,1.983,1)
 const menu=q.sub(2.618,.128)
 menu.front(0,1.922,.013,1.681,1.634,0xc5c6b3,M.FABRIC)
 sign(menu,-.079,2.537,.03,1.366,.199,'GK PASTRY',ink,'Serif',680)
 if(l){
  for(let [x,y,c]of[[-.365,2.107,0xc89662],[.302,2.083,0x885946],[-.367,1.573,0xce9484],[.331,1.499,0xba8e64]]){
   menu.disk(x,y,.028,.221,.212,paper,M.FABRIC,12)
   menu.disk(x,y,.043,.178,.155,c,M.FABRIC,12)
   menu.disk(x+.038,y+.019,.054,.071,.067,0xf0d7a3,M.FABRIC,10)
   menu.front(x,y-.238,.039,.299,.022,lead)
  }
 }
 q.box(-2.12,3.138,1.101,4.834,.223,2.153,shaded,M.STUCCO)
 q.box(.001,3.986,2.027,9.71,1.282,.301,stucco,M.STUCCO)
 q.box(.001,4.643,2.036,9.757,.099,.38,white,M.CONCRETE)
 for(let x of [.472,4.387])q.box(x,3.377,.211,.108,.279,.146,stone,M.STONE)
 sign(q,.309,2.963,2.246,.271,.223,'C',ink,'Sans',660)
 q.box(.309,2.367,2.249,.224,.387,.179,stone,M.METAL)
 q.front(.309,2.367,2.343,.199,.313,0xffe4ae,M.GLOW)
 drain(q,.629,3.36)
 for(let x of [-2.776,2.598]){
  darkWindow(q,l,x,5.4,1.955,1.473)
  darkWindow(q,l,x,8.018,1.902,1.314)
 }
 awning(q,l,2.611,3.298,5.897,blue,.864,.963)
}

function office(f,l){
 const q=f.sub(254.771,45.088,west)
 darkWindow(q,l,-2.499,1.776,1.812,1.956,1)
 awning(q,l,-2.497,2.346,2.773,blue,1.143,.991)
 darkWindow(q,l,1.817,1.55,4.046,2.617,3)
 door(q,3.085,.169,1.332,2.729,ink,l,'2409',false,M.GLASS,false,.171)
 awning(q,l,1.841,4.958,2.783,blue,1.093,1.173)
 sign(q,1.133,1.899,.205,1.694,.161,'FOCUS PARTNERS',paper,'Sans',550,1)
 if(l){
  q.front(.432,.729,.087,.919,.679,0x52433c,M.PLANK)
  q.front(.432,1.008,.097,.952,.041,stone,M.METAL)
  q.box(2.572,.539,.873,.394,.838,.077,0x695e4d,M.PLANK)
  q.beam([2.572,.161,.656],[2.572,.944,.879],.039,.338,stone,M.METAL)
  q.front(2.572,.639,.924,.317,.417,paper,M.FABRIC)
  q.front(2.572,.621,.936,.213,.282,0xa77969,M.FABRIC)
 }
 for(let y of [5.294,8.162]){
  darkWindow(q,l,-2.454,y,2.243,1.421)
  darkWindow(q,l,2.691,y,2.209,1.429)
 }
 awning(q,l,.145,8.619,9.077,blue,.914,1.049)
 drain(q,-4.41,9.547)
}

function pastryWing(f,l,g){
 solid(f,g,254.788,40.338,267.559,49.788,9.345,stucco)
 solid(f,g,257.029,49.799,269.126,59.602,9.337,stucco)
 solid(f,g,254.832,49.802,257.031,50.138,4.634,stucco)
 solid(f,g,254.832,54.699,257.021,55.172,4.632,stucco)
 solid(f,g,254.832,58.897,257.061,59.392,4.645,stucco)
 solid(f,g,267.571,40.341,274.117,42.436,12.687,white)
 solid(f,g,267.568,42.437,271.86,49.794,3.851,stucco)
 solid(f,g,269.13,49.803,271.86,59.588,3.869,stucco)
 gardenGate(f.sub(257.199,61.317,west),l,g,3.417,'2425 PARK BLVD',1.062)
 if(g){
  g.rect(f,253.943,47.675,.416,.456,.039)
  return
 }
 // The brick returns continue all the way under the upper storeys.
 f.flat(255.572,.151,54.721,3.205,9.841,0xaf795d,M.BRICKWALK)
 f.flat(256.488,.151,61.337,5.034,3.391,0xac7152,M.BRICKWALK)
 f.flat(255.293,.157,53.237,1.503,2.243,0x4a433e,M.FABRIC)
 office(f,l)
 pastry(f,l)
 // The pale curb rises above a lower gravel roof behind each parapet.
 for(let [x,z,w,d,h]of [[261.164,45.063,12.883,9.528,10.018],[263.104,54.683,12.238,9.85,9.975]]){
  f.flat(x,9.356,z,w-.229,d-.244,0xb9af9f,M.GRAVEL)
  for(let s of [-1,1]){
   f.box(x+s*(w-.182)/2,(9.32+h)/2,z,.182,h-9.32,d,stucco,M.STUCCO)
   f.box(x,(9.34+h)/2,z+s*(d-.286)/2,w-.367,h-9.34,.193,stucco,M.STUCCO)
  }
 }
 for(let [x,z,w,d,h]of [[259.646,44.323,1.224,1.988,.857],[260.678,54.745,1.326,1.983,1.037],
  [260.22,40.994,1.418,.939,1.393],[262.811,43.512,1.263,1.769,.859],[265.68,58.221,1.122,.93,.853]]){
  plant(f,l,x,z,9.354,w,d,h)
 }
 const side=f.sub(262.656,59.606)
 for(let y of [4.886,7.876])for(let x of [-3.875,.485,4.148])darkWindow(side,l,x,y,2.023,1.491)
 const wall=f.sub(271.862,51.616,east)
 for(let i=-3;i<=3;i++)darkWindow(wall,l,2.238*i,1.845,1.922,1.827)
 for(let x of [-6.534,4.37])door(wall,x,.114,1.291,2.625,lead,l,'',false,M.GLASS)
}

function mansard(f,l){
 // A ring of pitched clay tile rises to a rectangular, sunken plant
 // enclosure, with the two long eaves about 13 m above the walk.
 const pts=(x,z,X,Z,y)=>[[x,z],[x,Z],[X,Z],[X,z]].map(([u,v])=>f.p(u,y,v))
 const outer=pts(256.574,63.024,269.239,82.946,13.079)
 const inner=pts(260.484,66.849,265.473,79.139,16.689)
 const base=pts(260.484,66.849,265.473,79.139,13.052)
 for(let i=0;i<4;i++){
  const j=(i+1)%4
  f.b.quad(outer[i],outer[j],inner[j],inner[i],tile,M.FRENCH_TILE)
  f.b.quad(base[j],base[i],inner[i],inner[j],stone,M.STUCCO)
  f.b.tube(outer[i],outer[j],.137,.137,eaves,M.PLANK,7,false)
  f.b.tube(inner[i],inner[j],.143,.143,tile,M.FRENCH_TILE,7,false)
  f.b.tube(outer[i],inner[i],.116,.116,tile,M.FRENCH_TILE,6,false)
 }
 // The two pairs of flues stand on the inside lip of the west hip.
 for(let z of [67.733,78.168]){
  f.box(260.987,15.066,z,1.467,4.144,2.133,stucco,M.STUCCO,31)
  f.box(260.985,17.153,z,1.563,.102,2.225,white,M.CONCRETE)
  for(let s of [-1,1]){
   f.pole(261.019,z+s*.521,17.177,.227,.279,ink,M.METAL,.274,8)
   f.pole(261.019,z+s*.521,17.362,.106,.344,lead,M.METAL,.33,8)
  }
 }
 for(let z of [68.619,72.349,76.152])plant(f,l,263.651,z,13.078,1.036,1.417,.181)
 // The flat roof over the mail gate has a raised mechanical enclosure.
 f.box(260.952,11.009,84.002,3.267,1.498,2.44,stucco,M.STUCCO,31)
 f.box(260.932,11.776,84.003,3.329,.093,2.518,white,M.CONCRETE)
 f.pole(260.974,84.172,11.809,1.384,.491,shaded,M.METAL,.471,10)
 f.pole(260.974,84.172,13.152,.184,.619,stone,M.METAL,.531,10)
}
function redWing(f,l,g){
 solid(f,g,254.662,63.047,256.832,72.823,3.352,stucco)
 solid(f,g,254.662,77.412,256.832,82.668,3.356,stucco)
 solid(f,g,256.699,63.038,269.21,82.648,13.071,stucco)
 solid(f,g,269.22,63.065,271.858,82.619,7.474,stucco)
 solid(f,g,254.626,82.659,262.878,85.465,10.421,stucco,M.STUCCO,3.369,63)
 solid(f,g,258.495,82.679,262.877,85.56,3.397,shaded)
 solid(f,g,262.881,82.65,271.842,86.879,7.427,white)
 if(g)return
 f.flat(255.472,.151,75.123,3.001,4.598,0xac7055,M.BRICKWALK)
 f.flat(256.04,.156,74.764,1.173,2.329,0x534e44,M.FABRIC)
 const q=f.sub(254.649,72.838,west)
 q.box(0,5.111,-1.089,19.641,3.509,2.149,stucco,M.STUCCO)
 q.box(.008,7.161,-1.091,19.651,.678,2.164,stucco,M.STUCCO)
 q.box(0,7.561,-.167,19.632,.118,.361,white,M.STUCCO)
 q.box(-7.516,7.885,-.189,4.519,.601,.357,stucco,M.STUCCO)
 q.box(7.424,7.887,-.189,4.701,.606,.357,stucco,M.STUCCO)
 q.box(.263,7.708,-.17,10.929,.761,.376,stucco,M.STUCCO)
 for(let s of [-1,1])q.box(.177+4.882*s,8.896,-.189,.338,2.526,.398,stucco,M.STUCCO)
 q.box(.183,10.144,-1.095,10.042,.251,2.307,stucco,M.STUCCO)
 q.box(.17,10.301,.024,10.179,.098,.171,eaves,M.PLANK)
 for(let [x,w]of[[-7.591,2.167],[-2.477,2.174],[1.589,2.121],[6.507,1.921]]){
  darkWindow(q,l,x,5.59,w,1.798,1)
  darkWindow(q.sub(0,-2.044),l,x,11.715,w,1.272,2)
 }
 for(let x of [-7.579,-2.468])awning(q,l,x,2.594,6.497,wine,.781,.871)
 awning(q,l,-4.732,8.504,2.814,wine,1.127,1.176)
 darkWindow(q,l,-7.442,1.563,2.158,2.117,1)
 darkWindow(q,l,-2.442,1.561,2.491,2.349,2)
 darkWindow(q,l,6.783,1.563,1.944,2.089,1)
 door(q,-2.014,.157,1.103,2.574,ink,l,'2421',false,M.GLASS)
 door(q,1.874,-2.008,2.13,2.717,ink,l,'2431',true,M.GLASS)
 sign(q,2.996,2.966,-1.992,1.876,.204,'PRO BEAUTY',ink,'Sans',570,2)
 q.box(2.136,3.315,-1.017,4.659,.157,2.188,shaded,M.STUCCO)
 for(let x of [-3.638,0,3.616])darkWindow(q.sub(0,-2.033),l,x,9.006,2.934,1.877,3)
 drain(q,-9.255,7.808)
 drain(q,-.419,7.114)
 drain(q,9.138,7.817)
 const s=f.sub(263.161,63.026,pi)
 const t=f.sub(269.227,72.711,east)
 for(let y of [4.97,8.639,11.726]){
  for(let x of [-4.196,.256,4.427])darkWindow(s,l,x,y,2.194,1.333,2)
  if(y>6)for(let x of [-7.051,-2.675,2.128,6.911])darkWindow(t,l,x,y,2.126,1.267)
 }
 for(let x of [-7.046,-2.443,2.35,7.269]){
  const p=t.sub(x,2.659)
  darkWindow(p,l,0,1.824,3.142,1.819,3)
  darkWindow(p,l,0,5.192,2.473,1.534,2)
 }
 const walkEnd=f.sub(254.619,84.052,west)
 darkWindow(walkEnd,l,0,5.481,1.893,1.437,1)
 mansard(f,l)
}

export const parkSites=[
 site(65538,10.009,pastryWing,{
  extent:extent(253.9,49.71,259.04,63.06),
  grade(x,z){
   const [u,v]=local(x,z)
   return u>=253.97&&v>=49.8&&(u<257.174||v>=59.548)?.151:null
  }
 }),
 site(65539,16.689,redWing,{
  extent:extent(253.91,72.78,257.01,77.465),
  grade(x,z){
   const [u,v]=local(x,z)
   return u>253.971&&u<256.972&&v>72.824&&v<77.422?.151:null
  }
 })
]
