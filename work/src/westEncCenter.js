import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,atan2,hypot,abs,max,min,round,ceil,blend,tint,rng,cream,rail,coal,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {silver,iron,paper,bronze,door,pane,barnLamp,archBand} from './millwork.js'
import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'
import {bush,pots,tuft,bed} from './garden.js'
import {perimeter,grating,strip,cap} from './westJoinery.js'
import {village,villagePos,villageLocal,villagePolygon,villageAngle} from './villagePlan.js'
import {surface,drive,driverFoot,visit,curb,trace,streetBay,pointSign} from './westEncPlan.js'
import {roadBike,cityBike,classic} from './roadbike.js'

// 33 Encina. The front red wall is skewed a little off the Village
// datum. Work from its corner. Positive z faces the Encina curb.
const X=16.033,Z=-83.29,A=-.02354
const origin=b=>village(b).sub(X,Z,A)
const local=pts=>{
 const out=[]
 for(let i=0;i<pts.length;i+=2)out.push(X+pts[i]*cos(A)-pts[i+1]*sin(A),Z+pts[i]*sin(A)+pts[i+1]*cos(A))
 return out
}
const red=0xb25241,orange=0xc76b55,rust=0x9e4838,umber=0x87382a
const bone=0xede6db,bright=0xf5f3e8,pearl=0xdad9d0,whisper=0xd7d9d5,gray=0xaaa9a0,steel=0xa3a7aa
const black=0x323537,maroon=0x773a31,teal=0x738778,sea=0x4e6d62,timber=0x7d6147,seafoam=0x9eae9d
const amber=0xf1af39,ruby=0xb94f3e,aqua=0x4da6af,blue=0x337398,lemon=0xffdb77
const street=.164,podium=4.169,step=2.758
const porch=surface(local([-1.589,-6.4,14.59,-6.413,19.36,-5.088,19.157,2.027,12.754,2.101,8.177,2.573,-2.132,2.535]),street,0xbdb4a5)
const gardenLoop=[17.191,-22.571,39.93,-22.691,38.19,-14.576,34.011,-12.211,33.499,-1.375,18.917,-.399,16.376,-2.299]
const garden=surface(local(gardenLoop),.195,0xd7c1a7)
const driveLoop=[33.341,-1.467,34.118,-12.511,32.764,-13.121,32.851,-15.753,39.542,-15.927,39.962,2.532,33.396,2.549]
const parking=surface(local(driveLoop),.166,0xa8a296)
export const centerGrade=(x,z)=>porch.at(x,z)??parking.at(x,z)??garden.at(x,z)
const racks=[[2.351,-3.691,.077],[2.38,-4.529,.164]]
const entrySeats=[[11.892,-.902,-pi/2],[5.955,-.822,pi/2]]
const posts=[[16.281,-.393,.595],[11.473,-3.884,.133]]
const oakWall=[18.597,-1.278,30.084,-1.373,33.391,-1.352,33.764,-10.035,33.595,-14.219]
const reserve=[0,-36.114,38.217,-36.114,38.768,-33.248,38.729,-26.896,36.437,-26.697,
 36.421,-24.117,42.438,-24.147,42.437,-17.693,39.449,-17.61,39.316,-15.588,33.267,-15.656,
 33.292,-12.19,33.391,-.931,18.597,-.982,17.393,-1.12,17.372,-4.048,11.354,-4.053,
 11.376,.087,6.249,.089,6.248,-5.375,.234,-5.375,.234,-10.517,-1.014,-11.611,-1.012,-16.038,
 .118,-17.625,1.692,-18.9,1.716,-27.127,0,-27.191]
export function centerFoot(g,r){
 if(r[0]!==59791)return false
 const f=origin(null)
 g.poly(villagePolygon(local(reserve)),.096)
 g.rect(f,.756,-.629,1.54,1.442,.04)
 g.rect(f,2.396,-4.141,1.969,1.724,.06)
 for(let [x,z,r]of posts)g.post(f,x,z,r)
 for(let [x,z,a]of entrySeats)g.rect(f.sub(x,z,a),0,0,1.313,.476)
 g.rect(f,18.831,-1.235,1.337,1.256)
 for(let x of [34.069,38.481])g.post(f,x,-14.063,.153)
 return true
}
export function centerGuests(dine,stand){
 const f=origin(null)
 stand(f.sub(9.471,.753,1.376),26)
 stand(f.sub(5.082,-4.154,-1.453),32)
 dine(f.sub(...entrySeats[0],street),22)
 stand(f.sub(15.038,-3.268,-2.129),20)
}
// The wall over each portal follows a shallow ellipse. Build front,
// back and soffit with the same divisions so there is no false door.
function portal(q,w,h,l){
 const R=w*.5,Y=1.016,H=h-Y,t=podium+.092,d=.377,n=l?31:14
 const at=i=>[R*cos(i*pi/n),Y+H*sin(i*pi/n)]
 for(let j=0;j<n;j++){
  let [a,b]=at(j),[x,y]=at(j+1)
  q.b.quad(q.p(x,y,0),q.p(a,b,0),q.p(a,t,0),q.p(x,t,0),red,M.STUCCO)
  q.b.quad(q.p(a,b,-d),q.p(x,y,-d),q.p(x,t,-d),q.p(a,t,-d),tint(red,.848),M.STUCCO)
  q.b.quad(q.p(x,y,-d),q.p(a,b,-d),q.p(a,b,0),q.p(x,y,0),tint(red,.863),M.STUCCO)
 }
}
function courtRack(f,l){
 for(let j=0;j<3;j++){
  let p=f.sub(2.182,-3.403-j*.732,0,street)
  for(let s of [-1,1])p.pole(s*.251,0,.001,.553,.023,steel,M.METAL,.023,6)
  p.ring(0,.551,0,.251,.194,.023,steel,M.METAL,9)
 }
 if(l)for(let k=0;k<2;k++){
  let p=f.sub(...racks[k],street)
  roadBike(p,l===2?1:0,k?classic:cityBike,k?4:1,k?0x874927:0x344858)
 }
}
function streetLobby(f,l){
 f.box(.759,2.171,-.161,1.53,4.198,.392,red,M.STUCCO)
 f.box(.196,2.171,-.756,.392,4.2,1.547,red,M.STUCCO)
 portal(f.sub(3.891,.032),4.774,3.547,l)
 portal(f.sub(0,-3.468,pi/2),3.968,3.523,l)
 f.box(8.799,2.166,-.154,5.131,4.213,.393,red,M.STUCCO)
 f.box(6.437,2.138,-2.752,.39,4.236,5.22,rust,M.STUCCO)
 f.box(3.129,2.179,-5.464,6.27,4.266,.274,red,M.STUCCO)
 f.box(11.163,2.128,-2.147,.396,4.134,3.968,red,M.STUCCO)
 f.box(8.839,2.288,-4.327,5.211,4.268,.675,red,M.STUCCO)
 f.box(6.042,4.086,-3.237,11.929,.258,6.438,tint(red,.724),M.STUCCO)
 f.box(8.85,.165,-.431,5.205,.028,.928,0xa7907c,M.TERRAZZO)
 if(l){
  // Wing-wall conduits, doorbell, resident entry and steel gate.
  let u=f.sub(3.313,-5.323)
  pane(u,0,5.584,.218,3.895,5,black,M.BLINDS,l,.044,2.547,.068,0x718582)
  door(u,1.281,.123,1.991,3.171,iron,l,'',true,M.WINDOW,false,.123)
  u.front(-.643,1.331,.167,.189,.348,steel)
  u.front(-.643,1.421,.17,.14,.104,0x27455d,M.GLOW)
  sign(u,1.244,2.774,.204,1.734,.197,'33  ENCINA AVENUE',bone,'Sans',534,4)
  u.box(-.161,3.722,2.49,.572,.119,.378,black,M.METAL)
  u.box(-.161,3.653,2.49,.486,.052,.324,0xffdfab,M.GLOW)
  for(let i=0;i<7;i++)f.flat(3.156,.17,-4.952+i*.75,6.318,.016,tint(gray,.876))
  f.box(11.377,.793,-2.919,.063,.705,.667,0x865038,M.METAL)
 }
 courtRack(f,l)
 // Public entrance in the elbow between the podium and the garden.
 let lobby=f.sub(14.402,-4.128)
 room(lobby,6.088,4.046,2.91,0xb29f7e,0x958875,whisper,street+.006,.127)
 lobby.box(-.101,3.601,-.039,6.306,.661,.284,gray,M.STUCCO)
 entry(lobby,.674,.031,1.916,3.394,steel,l,'',true,2.493,.179,true)
 glazing(lobby,-1.694,2.764,.237,3.396,3,steel,l,.05,2.494,.062)
 glazing(lobby,2.282,1.293,.246,3.395,1,steel,l,.051,2.493,.061)
 lobby.box(3.044,1.975,1.517,.174,3.972,3.157,red,M.STUCCO)
 lobby.box(1.432,3.905,1.807,8.958,.478,3.859,0xb0ac9e,M.CONCRETE)
 if(l){
  let t=lobby.sub(-.982,-1.66)
  counter(t,2.724,1.123,.742,0xac8057,bone,M.PLANK,street)
  tablet(t,.319,-.092,1.142,l)
  tracklights(lobby,0,-1.081,3.397,5.052,5,l)
  lobby.box(1.772,1.014,-2.589,2.074,1.762,.346,timber,M.PLANK)
  lobby.box(1.797,1.707,-2.347,1.928,1.237,.166,0x57665e,M.PLANK)
  for(let i=0;i<2;i++){
   let y=1.249+i*.547
   lobby.box(1.781,y,-2.237,2.029,.069,.214,bone,M.STONE)
   for(let j=0;j<8;j++)lobby.box(.919+j*.227,y+.193,-2.198,.183,.322-.071*(j%3),.147,[blue,bone,amber,teal][(i+j)%4],M.PLANK)
  }
  pots(lobby,-2.506,-.724,rng(3381),l,1.193,amber,.196)
  lobby.front(-1.717,1.774,.121,.336,.412,0xf0e2c6)
  lobby.front(-1.717,1.879,.126,.31,.043,blue)
  lobby.front(-2.522,1.578,.12,.246,.315,aqua)
  if(l===2)for(let j=0;j<5;j++)lobby.front(-1.706,1.787-j*.032,.127,.284-j%3*.029,.008,black)
  for(let i=0;i<4;i++){
   let x=-2.392+i*1.414
   lobby.pole(x,.504,3.398,.256,.021,black,M.METAL)
   lobby.pole(x,.504,3.303,.167,.107,0xffedc7,M.GLOW,.096,8)
  }
 }
 for(let [i,[x,z,r]]of posts.entries()){
  f.pole(x,z,.112,i===0?6.983:3.973,r,i===0?0xa8a6a0:gray,M.CONCRETE,r,l?22:12)
  if(!i&&l){
   for(let j=1;j<16;j++)f.pole(x,z,j*.389,.013,r+.006,tint(gray,.795),M.CONCRETE,r+.006,21)
   let v=f.sub(x,z,.142)
   flower(v.sub(0,r+.059),2.428,.491,amber,l)
   flower(v.sub(0,r+.061),.718,.231,ruby,l)
  }
 }
 for(let [x,z,a]of entrySeats){
  let p=f.sub(x,z,a)
  p.box(0,.404,0,1.354,.471,.489,gray,M.AGGREGATE)
  p.box(0,.641,0,1.362,.058,.498,0xd7cfc4,M.CONCRETE)
 }
 // Lettering sits below a separate shade. The lettering shadow is
 // printed on the red return. A freestanding street number is offset
 // from the arch in the more recent operator photo.
 f.box(10.149,4.143,.526,9.623,.221,1.299,0xc2bbb0,M.CONCRETE)
 sign(f,4.226,3.86,.078,.654,.268,'33',bone,'Sans',616,0)
 sign(f,9.108,3.661,.051,6.178,.401,'OPPORTUNITY CENTER',0x8a3a2b,'Sans',660,4)
 sign(f,9.144,3.917,1.196,6.171,.427,'OPPORTUNITY CENTER',bright,'Sans',680,4,false,true)
 if(l){
  f.box(9.161,4.042,1.141,6.081,.041,.048,gray,M.METAL)
  for(let i=0;i<5;i++)f.box(6.218+i*1.469,4.106,1.158,.032,.149,.044,gray,M.METAL)
 }
}
function flower(p,y,r,color,l){
 const count=l===2?10:8
 for(let j=0;j<count;j++){
  let u=(j+.261)*2*pi/count
  p.beam([r*.174*cos(u),y+r*.174*sin(u),0],[r*.853*cos(u),y+r*.853*sin(u),.018],r*.234,.034,j%2?color:tint(color,.88),M.MATTE)
 }
 p.disk(0,y,.042,r*.286,r*.282,blue,M.METAL,14)
 p.disk(0,y,.044,r*.132,r*.132,lemon,M.METAL,11)
 if(l===2){
  p.pipe([0,y-r*.23,.044],[-r*.214,y-r*1.11,.018],r*.031,sea,M.METAL)
  p.beam([-r*.144,y-r*.718,.041],[r*.341,y-r*.53,.03],r*.128,.029,0x759447,M.METAL)
 }
}

// Two projecting bays draw a line of deep white shadows on the red wing.
// The splayed edge makes a shallow curve on the parking-lot side only.
function northRooms(f,l){
 f.box(8.829,9.667,-7.966,17.594,11.163,15.008,red,M.STUCCO)
 f.box(2.703,10.176,-2.336,5.408,12.433,4.627,red,M.STUCCO)
 f.box(9.953,9.653,-1.762,2.927,11.15,2.914,red,M.STUCCO)
 f.box(7.611,9.606,-.752,3.921,11.004,1.284,umber,M.STUCCO)
 for(let j=0;j<4;j++){
  let y=podium+j*step
  let u=f.sub(7.484,-.075)
  pane(u,.165,2.022,y+.103,y+step-.111,2,iron,j===1?M.BLINDS:M.WINDOW,l,.056,y+.933,.061,0xe3ddd4)
  pane(u,-1.389,.752,y+.136,y+step-.125,1,iron,M.WINDOW,l,.056,y+.938,.049)
  let v=u.sub(1.872,-.548,-pi/2)
  pane(v,.027,.851,y+.096,y+step-.136,1,iron,M.WINDOW,l,.048,y+.914,.063)
  u.box(0,y+step+.018,.73,4.232,.342,1.723,0xc4c2b7,M.CONCRETE)
  u.box(0,y+step+.061,1.611,4.302,.283,.063,pearl,M.METAL)
  if(l)u.box(0,y+step-.121,1.38,4.118,.077,.068,black,M.METAL)
 }
 let s=f.sub(14.772,.214,-.094)
 s.box(0,10.235,-.771,6.726,7.196,1.813,orange,M.STUCCO)
 s.box(3.093,10.218,-3.646,.613,7.182,4.879,orange,M.STUCCO)
 for(let k=0;k<2;k++){
  const y=7.943+k*2.722
  pane(s,-1.463,1.464,y,y+1.882,2,iron,k?M.BLINDS:M.WINDOW,l,.168,y+.596,.048,0xe4e7e5)
  if(l){
   for(let t of [-1,1])s.box(-1.46+t*.773,y+.942,.165,.061,1.974,.25,rust,M.STUCCO)
   s.box(-1.47,y+1.904,.18,1.593,.087,.206,umber,M.STUCCO)
  }
 }
 pane(f,13.101,1.17,4.342,7.184,2,iron,M.WINDOW,l,-.424,5.024,.056)
 pane(f,11.041,.343,5.489,5.82,1,iron,M.GLASS,l,-.244,0,.047)
 let terrace=f.sub(15.242,.476,.004)
 terrace.box(0,4.148,.417,3.205,.257,1.373,gray,M.CONCRETE)
 terrace.box(0,4.739,1.089,3.168,.931,.047,pearl,M.METAL)
 terrace.box(-1.576,4.73,.329,.036,.924,1.585,bone,M.METAL)
 for(let y of [4.279,5.171,5.372]){
  terrace.box(0,y,1.119,3.213,.041,.049,gray,M.METAL)
  terrace.box(-1.582,y,.317,.047,.043,1.641,gray,M.METAL)
 }
 if(l)for(let k=-11;k<=11;k++)terrace.box(k*.141,4.836,1.121,.029,1.214,.055,steel,M.METAL)
 flower(terrace.sub(-.626,1.161),4.829,.261,pearl,l)
 flower(terrace.sub(.841,1.17),4.784,.279,ruby,l)
 let top=f.sub(14.636,-.041,.029)
 top.box(0,14.545,-.181,6.555,.117,.147,timber,M.PLANK)
 top.box(0,14.545,-3.38,6.555,.117,.147,timber,M.PLANK)
 for(let i=0;i<15;i++){
  const a=i/14
  top.beam([-3.213+a*5.333,14.677,-3.984],[-3.342+a*6.803,14.696,.34],.202,.125,0x98774d,M.PLANK)
 }
 for(let s of [-1,1])top.box(s*3.133,14.108,-.479,.127,1.122,.14,0x8b6951,M.PLANK)
 top.box(-1.419,14.199,-1.39,.857,.571,1.851,umber,M.STUCCO)
 if(l){
  for(let i of [-1,1])for(let y of [6.112,6.266])f.box(10.091+.126*i,y,-.235,.149,.126,.148,0xc36852,M.STUCCO)
  for(let x of [1.698,3.753])f.front(x,15.877,-.018,.007,.72,0xac4b3b)
  f.box(5.605,9.676,-.289,.197,11.064,.317,rust,M.STUCCO)
  s.box(0,13.858,.034,6.764,.085,.314,tint(orange,.84),M.STONE)
 }
}
function westRooms(f,l){
 const p=f.sub(0,0,pi/2)
 p.box(-4.568,9.661,-1.821,9.119,11.159,3.639,red,M.STUCCO)
 p.box(-7.956,2.168,-5.524,5.135,4.219,11.048,red,M.STUCCO)
 p.box(-12.371,2.184,-8.384,4.959,4.283,18.679,red,M.STUCCO)
 p.box(-11.29,10.846,-2.414,2.139,13.67,5.185,tint(red,1.034),M.STUCCO)
 p.box(-15.619,10.832,-1.931,1.767,13.641,4.464,red,M.STUCCO)
 p.box(-13.787,9.61,-3.16,7.347,11.264,5.943,red,M.STUCCO)
 p.box(-22.032,7.488,-10.031,13.272,14.904,16.449,teal,M.STUCCO)
 p.box(-21.966,9.619,-2.203,9.831,11.116,1.05,teal,M.STUCCO)
 p.box(-28.811,7.461,-4.017,6.144,14.902,4.185,seafoam,M.STUCCO)
 for(let i=0;i<4;i++){
  const y=podium+step*i
  for(let x of [-5.593,-4.317])pane(p,x,.944,y+.627,y+2.222,1,iron,M.BLINDS,l,.105,y+1.545,.039,0xdad0c7)
  p.box(-4.904,y+2.295,.455,2.49,.094,.815,bone,M.METAL)
  if(l)for(let x of [-5.812,-4.018])p.pipe([x,y+2.342,.778],[x,y+2.604,.06],.018,gray,M.METAL)
  for(let j=0;j<2;j++){
   let q=p.sub(j?-14.463:-9.766,.114,j?.126:-.116)
   q.box(0,y+1.334,-.741,2.358,2.723,1.419,rust,M.STUCCO)
   pane(q,0,2.151,y+.046,y+2.596,2,pearl,M.WINDOW,l,.047,y+1.066,.056)
  }
  let steps=l?7:3
  for(let j=0;j<steps;j++){
   let a=j/steps-.5
   let u=p.sub(-11.984+a*8.169+4.083/steps,.607-.923*a*a)
   u.box(0,y+2.701,0,8.211/steps,.281,1.523,whisper,M.CONCRETE)
  }
  for(let x of [-18.884,-26.302])pane(p,x,.391,y+1.229,y+1.732,1,pearl,M.GLASS,l,-1.581,0,.033)
  pane(p,-22.531,2.196,y+.449,y+2.403,2,bright,M.BLINDS,l,-1.625,0,.056,0xb9c5c5)
  for(let s of [-1,1])p.box(-22.574+s*1.174,y+1.365,-1.591,.099,2.773,.317,seafoam,M.STUCCO)
 }
 p.box(-22.545,15.059,-1.384,2.605,.227,1.229,seafoam,M.STUCCO)
 p.box(-12.551,3.946,-.549,9.597,.441,2.621,rust,M.STUCCO)
 p.box(-21.55,3.926,-1.359,8.435,.557,1.073,sea,M.STUCCO)
 for(let x of [-13.95,-19.43,-22.012])pane(p,x,1.684,1.617,3.007,2,steel,M.BLINDS,l,x<-18?-1.751:.953,2.747,.039)
}
function roof(f,l){
 f.box(9.746,15.032,-19.443,16.007,.346,12.817,0x9b9c94,M.GRAVEL)
 f.box(12.316,16.25,-13.864,6.298,2.482,6.25,bone,M.STUCCO)
 f.box(12.251,17.525,-13.861,6.445,.165,6.324,0xbfbbb3,M.METAL)
 f.box(3.42,16.136,-10.856,4.981,1.924,2.286,tint(red,.849),M.STUCCO)
 f.box(27.05,16.002,-19.559,8.637,2.384,5.881,bone,M.STUCCO)
 f.box(27.036,17.201,-19.596,8.81,.116,6.118,gray,M.METAL)
 f.box(26.15,17.85,-19.58,1.492,1.266,2.18,0x928c86,M.METAL)
 if(l)for(let j=0;j<9;j++)f.box(26.184,17.366+j*.103,-18.464,1.264,.049,.075,black,M.METAL)
 for(let [x,z,w]of [[9.37,-33.559,11.129],[9.343,-28.537,11.403],[9.406,-23.502,9.209],[27.648,-33.553,14.834],[27.75,-28.426,13.708]]){
  for(let k=-1;k<=1;k++){
   let y=15.58-.274*k,z0=z+k*1.306
   f.beam([x,y+.131,z0-.663],[x,y-.131,z0+.663],.095,w,0x35465a,M.METAL)
   if(l)for(let i=-4;i<=4;i++){
    let a=x+i*w/8
    f.beam([a,y+.201,z0-.666],[a,y-.062,z0+.666],.031,.026,silver,M.METAL)
   }
  }
  f.box(x,15.567,z-1.899,w-.433,.873,.113,gray,M.METAL)
  f.box(x,15.179,z+1.838,w-.677,.116,.094,gray,M.METAL)
 }
}


// Quiet rear elevation has four deeply inset stacks and tiny paired panes
// in between. In the courtyard a lower three-storey glass hall wraps an oak.
function backRooms(f,l){
 f.box(19.139,7.561,-31.254,38.239,15.067,9.681,bone,M.STUCCO)
 f.box(19.128,15.162,-35.958,38.283,.169,.399,pearl,M.METAL)
 let p=f.sub(19.139,-36.151,pi)
 for(let j=0;j<4;j++){
  const y=podium+j*step
  for(let i=0;i<4;i++){
   let a=12.206-i*8.603
   pane(p,a,1.717,y+.181,y+2.437,2,iron,M.BLINDS,l,.058,0,.045,0xbebdb9)
   if(l)for(let s of [-1,1])p.box(a+s*1.036,y+1.347,.221,.344,2.774,.561,bone,M.STUCCO)
   if(!j)p.box(a,3.746,.037,1.867,.741,.326,0xd5d1c8,M.CONCRETE)
   if(j===3)p.box(a,14.931,.231,2.265,.265,.607,bone,M.STUCCO)
   for(let s of [-1,1])pane(p,a+4.293+s*.492,.423,y+.994,y+2.219,1,bright,M.BLINDS,l,.078,0,.028)
  }
 }
 for(let a of [-15.554,-7.096,1.628,10.607])pane(p,a,2.559,1.007,3.351,3,bone,M.BLINDS,l,.077,2.844,.039)
 if(l)for(let a of [-9.568,-.849,16.862]){
  p.box(a,7.791,.087,.111,14.629,.155,pearl,M.METAL)
  barnLamp(p,a,2.534,.271,l)
 }
 let q=f.sub(.004,-31.371,pi/2)
 f.box(2.497,7.452,-26.934,4.864,14.792,4.685,bone,M.STUCCO)
 for(let i=0;i<4;i++){
  const y=podium+step*i
  pane(q,-1.833,.66,y+.761,y+1.594,1,bright,M.GLASS,l,.053)
  pane(q,4.286,2.813,y+.117,y+2.473,3,whisper,M.WINDOW,l,.131,y+1.022,.065)
  q.box(4.44,y+2.629,.274,3.44,.182,1.324,pearl,M.METAL)
 }
 pane(q,2.976,2.131,1.044,3.463,2,bone,M.BLINDS,l,.07,2.364)
 f.box(27.41,7.414,-24.417,17.942,14.791,5.358,pearl,M.STUCCO)
 f.box(30.49,7.491,-19.203,15.52,14.886,7.378,bone,M.STUCCO)
 f.box(39.382,7.451,-20.846,6.118,14.802,6.367,orange,M.STUCCO)
 f.box(38.317,7.451,-16.432,2.218,14.782,2.11,bone,M.STUCCO)
 f.box(18.459,7.493,-17.268,3.295,14.907,11.142,orange,M.STUCCO)
 f.box(18.538,7.387,-10.841,3.584,14.72,1.902,orange,M.STUCCO)
 f.box(8.684,2.051,-6.449,5.13,4.016,4.136,rust,M.STUCCO)
 f.box(14.312,2.045,-9.394,7.874,3.977,4.614,red,M.STUCCO)
 let v=f.sub(42.474,-20.74,-pi/2)
 for(let i=0;i<4;i++){
  let y=podium+i*step
  pane(v,-.337,1.28,y+.488,y+2.279,2,iron,M.WINDOW,l,.045,y+1.031,.052)
  const u=f.sub(38.268,-31.176,-pi/2)
  for(let x of [-3.011,2.403])pane(u,x,1.171,y+.486,y+1.985,1,pearl,M.BLINDS,l,.045)
  pane(f,18.823,1.356,y+.625,y+2.295,2,black,M.WINDOW,l,-9.812,y+1.291,.054)
  pane(f,31.091,.913,y+.443,y+2.032,1,steel,M.WINDOW,l,-15.491,y+1.534,.046)
  pane(f,34.67,1.578,y+.579,y+2.167,2,steel,M.WINDOW,l,-15.449,y+1.25,.044)
  pane(f,40.173,.964,y+.668,y+2.207,1,iron,M.WINDOW,l,-17.6,y+1.229,.047)
 }
 f.box(27.558,4.961,-13.237,9.892,9.71,5.374,bone,M.STUCCO)
 for(let i=0;i<3;i++){
  const y=[.311,4.299,7.121][i],h=[3.613,2.501,2.474][i]
  pane(f,27.816,6.739,y,y+h,6,whisper,M.WINDOW,l,-10.471,y+h*.281,.06)
  f.box(27.835,y+h,-10.094,7.248,.176,1.169,whisper,M.METAL)
 }
 for(let a of [22.529,24.126,31.564])f.box(a,4.919,-10.269,.361,9.819,2.413,bone,M.STUCCO)
 let d=f.sub(36.479,-15.432)
 d.box(0,1.98,-.351,6.283,3.969,.494,black,M.CONCRETE)
 if(l)for(let i=0;i<17;i++)d.box(0,.214+i*.197,.106,5.176,.071,.078,gray,M.METAL)
 for(let i of [-1,1]){
  d.box(i*2.73,1.911,.074,.313,3.835,.446,pearl,M.CONCRETE)
  d.pole(i*2.203,1.419,.153,1.041,.099,amber,M.METAL,.105)
 }
 d.box(0,3.821,.164,5.618,1.124,.617,pearl,M.CONCRETE)
}
function forecourt(f,l){
 let r=rng(9202)
 porch.draw(f.b)
 garden.draw(f.b)
 parking.draw(f.b)
 let landing=f.sub(23.922,-6.424)
 if(l){
  for(let x=-1;x<14;x++){
   f.flat(1.109+x*1.514,street+.005,1.279,.014,1.417,0x847e75,M.CONCRETE)
   if(x>=0&&x<7)landing.flat(1.426*x-4.814,.2,-.136,.017,7.811,0x9e8a7b)
  }
  for(let i=0;i<6;i++)landing.flat(-.706,.201,-4.197+i*1.473,8.949,.018,0x9e8a7b)
 }
 const v=village(f.b)
 for(let [x,X,c]of [[14.976,23.537,0xc84c3a],[23.537,34.991,0xe7b52e]])v.sub((x+X)*.5,-80.983-.016*(x-25),-.016).box(0,.088,0,X-x,.161,.173,c,M.CONCRETE)
 const ends=[17.41,-3.976,17.554,-1.365,18.542,-1.304]
 visit(f,ends,(p,d)=>p.box(0,2.153,0,d+.063,3.977,.269,red,M.STUCCO),true)
 visit(f,oakWall,(p,d)=>{
  p.box(0,.782,0,d+.172,1.532,.252,bone,M.STUCCO)
  p.box(0,1.534,0,d+.19,.073,.347,pearl,M.STONE)
 },true)
 f.flat(26.421,.159,-.525,13.187,1.228,0x867553,M.SOIL)
 f.box(26.424,.163,.093,13.201,.121,.119,0xad9f86,M.CONCRETE)
 for(let x of [18.743,19.311,19.957,20.313,21.193,23.296,25.156,25.619,26.493,28.337,29.396,31.728,32.695]){
  bush(f,x,.183,-.436,r.b(.397,.677),r.b(.434,.985),r.pick([0x588037,0x627f35,0x6c863e]),r,l)
  if(l===2)tuft(f,x-.291,.144,-.122,.592,.274,0x847e44,r)
 }
 for(let x of [20.897,22.297,28.761]){
  let q=f.sub(x,-6.533)
  q.pole(0,0,.191,2.13,.047,gray,M.METAL)
  q.pole(0,0,2.301,.273,.118,bone,M.GLOW,.238,9)
  q.pole(0,0,2.582,.035,.323,steel,M.METAL)
  q.pole(0,0,.183,.427,.157,gray,M.CONCRETE)
  if(l)for(let s of [-1,1])q.pipe([0,2.119,0],[s*.264,2.559,0],.014,steel,M.METAL)
 }
 for(let x of [19.264,20.922]){
  f.box(x,.424,-7.65,1.443,.398,.414,gray,M.CONCRETE)
  f.box(x,.618,-7.65,1.476,.118,.443,bone,M.CONCRETE)
 }
 f.box(19.056,4.151,-2.071,4.398,.326,3.545,gray,M.CONCRETE)
 f.box(19.972,4.818,-.384,2.433,1.051,.124,pearl,M.METAL)
 f.box(21.132,4.802,-1.748,.162,1.071,2.808,pearl,M.METAL)
 if(l){
  for(let i=0;i<14;i++)f.box(18.922+.151*i,4.845,-.309,.041,1.142,.044,gray,M.METAL)
  flower(f.sub(20.104,-.227),4.853,.339,ruby,l)
 }
 f.pole(20.164,-2.452,.117,3.921,.149,steel,M.CONCRETE)
 f.box(25.649,.478,-7.294,3.453,.604,2.531,ruby,M.STUCCO)
 bush(f,25.634,.826,-7.318,1.121,.921,0x687336,r,l,amber)
}
export const centerBlock={59791(b,r,l){
 const f=origin(b)
 streetLobby(f,l)
 northRooms(f,l)
 westRooms(f,l)
 backRooms(f,l)
 roof(f,l)
 forecourt(f,l)
}}
