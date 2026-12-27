import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,atan2,hypot,abs,max,min,round,ceil,blend,tint,rng,cream,rail,coal,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {silver,iron,paper,bronze,door,pane,barnLamp,archBand} from './millwork.js'
import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'
import {bush,pots,tuft,bed} from './garden.js'
import {perimeter,grating,strip,cap} from './westJoinery.js'
import {village,villagePos,villageLocal,villagePolygon,villageAngle} from './villagePlan.js'
import {surface,drive,driverFoot,visit,curb,trace,streetBay,pointSign} from './westEncPlan.js'
import {hipTile} from './palyClass.js'
import {archPass,roofArea} from './westEncMed.js'
import {sand,sun,terra,honey,peach,orchid,pink,creamCap,eaves,clay,pearl,plaster,shutter,frame,railing,windowShade,wrought,lamp,walnut,gold,wl,band,linteled,wall,french,stack,suiteWall,oculus,lantern,tower,boutique} from './westEncHotel.js'
import {parasol} from './laneTerraces.js'

// The fountain courts are on opposite sides of the bedroom spine.
// Courtyard paving and all the gates share their dimensions with the
// route test and the collision shapes.
const azul=0x1e4576,cobalt=0x203464,sea=0x548990,aqua=0x69a7af,bone=0xeee7d7
const copper=0x885a39,star=0xc3ae82,red=0xb07959,soil=0x624933,leaf=0x57713c
const merlot=0x812e33,sage=0x7e8f80,midnight=0x1f2d47,dove=0xf3eade
const pavement=.172
const gates=[
 // x,z,yaw,width,opening relative to center
 [23.559,20.854,0,14.34,-4.91],
 [60.934,20.782,0,13.432,-5.241],
 [96.648,21.369,0,10.574,-3.622],
 [40.842,-17.991,pi,14.177,-5.68],
 [80.124,-17.938,pi,11.648,4.383]
]
const walls=[[23.472,20.612,6.966,.466],[62.355,20.532,10.276,.481],[96.712,21.06,4.227,.475],[39.281,-17.772,10.849,.469],[81.637,-17.704,8.132,.495]]
const benches=[
 [35.812,-11.2],[46.412,-11.199],[76.159,-11.193],[86.123,-11.137],
 [55.932,13.496],[65.966,13.442],[96.137,13.815]
]
const loungeRows=[[19.916,8.372,-pi*.5,4,1.773],[28.686,9.022,pi*.5,4,1.713]]
const trees=[[17.158,6.583,1.2],[28.827,6.54,1.31],[17.082,13.132,1.129],[28.838,16.928,1.109],[29.11,19.146,1.196],[27.228,19.732,1.391],[63.933,18.266,1.13],[95.665,18.887,1.115],[99.544,9.485,1.052],[99.581,16.37,1.147],[47.737,-5.231,1.072],[33.133,-4.541,1.116],[87.169,-7.137,.933]]
const poolBox=[23.878,12.017,5.217,8.367]
const roundTables=[
 [35.988,-14.759,-.337,dove,24,29],[39.135,-14.138,.352,0],
 [43.386,-14.693,-.173,cobalt,31],[32.966,-8.947,.668,0],
 [77.893,-14.826,.102,0,27,30],[84.327,-13.971,1.026,0],
 [73.767,-7.311,.614,0,25],[61.403,14.818,.057,dove],
 [57.463,17.734,-.641,0,32,23],[69.09,10.484,.226,0],
 [94.358,8.537,1.174,0],[98.572,18.654,.184,merlot],
 [93.886,16.66,.37,0,22],[26.817,5.462,.773,0],
 [20.133,17.712,.29,0,33,24]
]
const plantWalls=[[101.317,12.597,.604,17.848],[60.282,20.227,4.75,.657],[27.137,20.226,5.795,.568]]
function chairs(q){
 return [q.sub(0,-.729),q.sub(0,.729,pi)]
}
export function courtGuests(f,dine,stand){
 for(let [x,z,a,,k,t]of roundTables){
  const v=chairs(f.sub(x,z,a,pavement))
  if(k)dine(v[0],k)
  if(t)dine(v[1],t)
 }
 for(let [x,z,a,k]of [[78.819,-10.019,.592,24],[43.512,-10.79,-1.36,21],[21.861,17.289,1.233,33],[82.718,-16.117,1.748,34],[66.324,16.284,-2.198,22]])stand(f.sub(x,z,a),k)
}
function gardenWalls(f,fn){
 for(let [x,z,w,d]of plantWalls.concat(walls))fn(f,x,z,w,d)
 for(let [x,z,a,w,c]of gates){
  let p=f.sub(x,z,a)
  for(let [e,b]of [[-w*.5,c-.851],[c+.851,w*.5]])fn(p,(e+b)*.5,0,b-e,.215)
 }
}
export function courtFoot(g,f){
 g.rect(f,...poolBox)
 g.rect(f,23.823,7.666,2.247,.593)
 g.rect(f,39.416,-16.968,11.427,1.75)
 g.rect(f,80.911,-11.529,1.746,1.826)
 g.rect(f,99.899,12.875,1.287,3.995)
 gardenWalls(f,(p,x,z,w,d)=>g.rect(p,x,z,w,d))
 for(let [x,z,r]of trees)g.post(f,x,z,.427*r)
 for(let [x,z]of benches)g.rect(f,x,z,3.441,3.161)
 for(let [x,z,a,n,d]of loungeRows)for(let j=0;j<n;j++)g.rect(f.sub(x,z+d*j,a),0,0,.818,2.02)
 for(let [x,z,a]of roundTables){
  let q=f.sub(x,z,a)
  g.post(q,0,0,.469)
  for(let v of chairs(q))g.rect(v,0,0,.459,.454)
 }
}
function basin(p,x,z,w,d,l){
 const q=p.sub(x,z)
 q.box(0,.19,0,w,.056,d,sea,M.TILE)
 q.box(0,.226,0,w-.193,.039,d-.217,0x689eaa,M.GLASS)
 for(let s of [-1,1]){
  q.box(s*(w-.181)*.5,.222,0,.181,.139,d+.035,creamCap,M.TRAVERTINE)
  q.box(0,.22,s*(d-.18)*.5,w-.357,.137,.181,creamCap,M.TRAVERTINE)
  q.box(s*(w-.408)*.5,.239,.011,.071,.044,d-.31,azul,M.TILE)
  q.box(0,.236,s*(d-.403)*.5,w-.343,.054,.07,azul,M.TILE)
 }
 if(l)for(let j=0;j<4;j++)q.box(.944,.231,-d*.5+.423+j*.23,1.861,.036,.152,0x92c2bd,M.STONE)
 for(let x of [-.38,.38]){
  let v=q.sub(x,-d*.5,-pi*.5)
  trace(v,[[-.46,.224,0],[-.46,.713,0],[-.395,.853,0],[-.259,.947,0],[.11,.941,0],[.223,.851,0],[.269,.685,0],[.269,.218,0]],.029,silver,M.CHROME,7)
  v.pole(-.46,0,.184,.093,.073,frame,M.CHROME)
 }
}
export function lounger(q,l,c=bone){
 q.box(0,.372,.143,.729,.067,1.296,c,M.FABRIC)
 q.beam([0,.388,-.437],[0,.918,-.986],.067,.728,c,M.FABRIC)
 for(let s of [-1,1]){
  q.box(s*.374,.386,.143,.037,.065,1.328,pearl,M.METAL)
  q.beam([s*.374,.383,-.457],[s*.374,.928,-.997],.074,.042,pearl,M.METAL)
  for(let z of [-.466,.61])q.beam([s*.359,.377,z],[s*.359,.01,z*1.153],.04,.05,pearl,M.METAL)
 }
 if(l){
  q.pipe([-.249,.481,.572],[.231,.481,.572],.078,dove,M.FABRIC,.075,9)
  q.box(-.002,.418,.04,.612,.044,.441,0xd5d4cb,M.FABRIC)
 }
}
function table(p,l,parasolColor){
 p.pole(0,0,.029,.066,.285,frame,M.METAL,.226,8)
 p.pole(0,0,.084,.607,.056,pearl,M.METAL)
 p.pole(0,0,.699,.054,.447,pearl,M.METAL,.446,16)
 p.pole(0,0,.758,.012,.418,0xc4ccc5,M.GLASS,.431,15)
 if(parasolColor)parasol(p,l,1.423,2.628,parasolColor)
 else if(l){
  p.pole(0,0,.764,.167,.081,azul,M.CHROME,.061)
  p.ball(0,.94,.002,.083,leaf,M.SHRUB,.088,.074,6)
 }
 for(let v of chairs(p)){
  v.box(0,.411,0,.443,.045,.438,pearl,M.METAL)
  v.box(0,.413,-.217,.449,.036,.041,pearl,M.METAL)
  v.box(0,.867,-.224,.441,.043,.038,pearl,M.METAL)
  for(let s of [-1,1]){
   v.pole(s*.196,-.215,.008,.872,.019,pearl,M.METAL)
   v.pole(s*.196,.176,.007,.633,.018,pearl,M.METAL)
   v.box(s*.194,.625,-.012,.038,.037,.394,pearl,M.METAL)
  }
  if(l>1)for(let j=0;j<2;j++)for(let s of [-1,1])v.ring(.084*s,.562+j*.169,-.216,.077,.071,.013,pearl,M.METAL,9,0,pi*2)
  if(l){
   v.pole(.194,.504,.771,.101,.036,pearl,M.STONE,.049,8)
   v.pole(.194,.504,.879,.008,.044,walnut,M.MATTE)
  }
 }
}
function tilePattern(v,l){
 v.pole(0,0,.176,.009,5.721,red,M.BRICKWALK,5.723,33)
 v.pole(0,0,.189,.008,4.663,creamCap,M.TRAVERTINE,4.667,35)
 v.pole(0,0,.202,.007,2.27,0xac7158,M.BRICKWALK,2.274,29)
 v.pole(0,0,.214,.012,1.576,bone,M.TRAVERTINE,1.579,23)
 v.box(0,.418,0,1.697,.344,1.708,honey,M.TRAVERTINE)
 v.box(0,.578,0,1.766,.118,1.781,creamCap,M.STONE)
 v.box(0,.641,0,1.522,.056,1.537,sea,M.GLASS)
 v.pole(0,0,.656,.224,.246,sage,M.STONE,.302,15)
 v.pole(0,0,.878,.423,.301,0x8dada1,M.STONE,.167,16)
 v.pole(0,0,1.282,.069,.19,sage,M.STONE,.191,15)
 if(l){
  for(let i=0;i<8;i++){
   let q=v.sub(0,0,i*pi*.25)
   q.pipe([.105,1.306,0],[.279,1.351,0],.016,0x9bc4c2,M.GLASS)
   q.pipe([.278,1.345,0],[.382,.667,0],.021,aqua,M.GLASS)
  }
 }
}
function vessels(f,l){
 const q=f.sub(39.374,-17.056)
 q.box(0,.367,0,11.376,.397,1.766,plaster,M.STUCCO)
 q.box(0,.61,0,11.381,.134,1.762,pearl,M.STONE)
 q.box(0,.714,0,11.103,.085,1.45,0x284d63,M.GLASS)
 q.box(0,.738,0,11.094,.049,1.571,0x384d50,M.PEBBLE)
 for(let i=-4;i<=4;i++){
  let p=q.sub(i*1.142,.017)
  p.pole(0,0,.751,.432,.138,cobalt,M.CHROME,.22,13)
  p.pole(0,0,1.183,.354,.221,azul,M.CHROME,.222,13)
  p.pole(0,0,1.534,.197,.223,cobalt,M.CHROME,.161,13)
  p.pole(0,0,1.719,.076,.163,0x172858,M.CHROME,.197,13)
  if(l){
   p.pole(0,0,1.788,.016,.143,0x6689a1,M.GLASS,.147,11)
   p.pipe([.02,1.821,.103],[.026,1.766,.222],.014,0x8bb3bb,M.GLASS)
   p.pipe([.021,1.765,.219],[.035,.757,.327],.015,aqua,M.GLASS)
   if(i<4){
    p.pole(.571,-.549,1.589,.217,.048,bronze,M.METAL)
    p.ball(.571,1.842,-.593,.168,dove,M.GLOW,.17,.167,7)
   }
  }
 }
}
function enclosure(f,l){
 const R=rng(908)
 for(let [x,z,w,d]of walls.concat(plantWalls)){
  const side=d>w
  let q=f.sub(x,z,side?pi*.5:0),W=max(w,d),D=min(w,d)
  q.box(0,.948,0,W,1.627,D,sand,M.STUCCO)
  q.box(0,1.739,0,W+.06,.161,D+.097,creamCap,M.STUCCO)
  if(l)for(let j=0;j<round(W/.71);j++)bush(q,W*((j+.5)/round(W/.71)-.5),1.799,.014,.461,R.b(.396,.771),R.pick([0x667828,0x6a8138,0x52752f]),R,l)
 }
 for(let [x,z,a,w,c]of gates){
  let p=f.sub(x,z,a)
  for(let [a,b]of [[-w*.5,c-.86],[c+.86,w*.5]]){
   let q=p.sub((a+b)*.5,.057),D=b-a
   for(let y of [.388,1.928])q.box(0,y,0,D,.061,.066,wrought,M.METAL)
   for(let j=0;j<=round(D/.173);j++)q.box(D*(j/round(D/.173)-.5),1.209,0,.035,1.751,.037,wrought,M.METAL,31)
   for(let u of [-D*.5,D*.5]){
    q.box(u,1.201,0,.232,2.08,.272,sun,M.STUCCO)
    q.box(u,2.27,0,.331,.126,.386,creamCap,M.STONE)
   }
  }
 }
}
export function courts(f,l){
 enclosure(f,l)
 vessels(f,l)
 basin(f,...poolBox,l)
 tilePattern(f.sub(80.874,-11.63),l)
 f.box(99.891,.421,12.892,1.386,.549,3.841,sun,M.STUCCO)
 f.box(99.897,.703,12.889,1.462,.083,3.977,creamCap,M.STONE)
 f.box(99.897,.778,12.889,1.394,.049,3.877,sea,M.GLASS)
 for(let z of [11.554,12.896,14.228]){
  f.pole(99.913,z,.802,.452,.118,copper,M.CHROME,.139,9)
  f.pole(99.913,z,1.253,.098,.214,copper,M.CHROME,.293,9)
 }
 for(let [x,z,a,n,d]of loungeRows)for(let i=0;i<n;i++)lounger(f.sub(x,z+d*i,a,pavement),l,i%3?dove:0xdedbce)
 for(let [x,z,a,c]of roundTables)table(f.sub(x,z,a,pavement),l,c)
 let R=rng(70705)
 for(let [x,z,r]of trees)pots(f,x,z,R,l,r,0xba8956,pavement)
 for(let [x,z]of benches){
  let q=f.sub(x,z)
  q.box(0,.572,0,3.162,.798,3.138,sand,M.STUCCO)
  q.box(0,1.016,0,3.281,.107,3.216,creamCap,M.STUCCO)
  q.box(0,1.078,0,3.061,.074,3.007,soil,M.SOIL)
  for(let s of [-1,1])for(let t of [-1,1])bush(q,s*.971,1.068,t*.967,.634,R.b(.551,.928),R.pick([0x7f9037,0x5a692c,0x63762e]),R,l)
  q.box(0,.469,1.557,2.486,.536,.371,honey,M.STUCCO)
  q.box(0,.725,1.592,2.494,.114,.445,azul,M.FABRIC)
 }
}

