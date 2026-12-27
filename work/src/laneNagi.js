import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,atan2,hypot,min,max,abs,round,ceil,floor,tint,blend,rng,M,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,bronze,paper,silver,shell,course,reveal,pane,door,barnLamp,tiles,shade,blade,smallPrint} from './millwork.js'
import {glass,glazing,entry,room,tracklights,counter,tablet,displayCase} from './display.js'
import {chair,hoop} from './props.js'
import {pots,bush,tuft} from './garden.js'
import {arcade} from './ramona.js'
import {lime,wash,oak,aged,gild,panel,walls,sash,bracket,redTile,balcony,lantern,emblem,menu,cups,pendants,bottle,bottleRack} from './laneDetails.js'

import {display,rake,suspended,ribbon} from './laneGlass.js'

import {bryantPatio,patioLimits} from './laneDining.js'
const terra=0xc35a43,cream=0xdecfb6,tea=0x73645a,plum=0x68243b,raspberry=0xba4970,rose=0xdf729d
function peng(f,l){
 // In the former Son & Garden, the narrow red-brass framed swing doors
 // are set well back. A notice avoids inventing an opening date.
 let a=f.sub(-3.084,0),b=f.sub(3.087,0)
 for(let q of [a,b])suspended(q.sub(0,.09),l,5.909,3.147,1.246,iron,3,.132,1.045)
 let q=display(a,l,0,5.56,3.244,.066,1.915,535,{sill:.55,trim:iron,depth:.887,frame:cream,wall:0x6d5b52,paving:0x856953})
 q.front(0,1.562,-1.773,5.521,2.851,0x534640,M.FABRIC)
 for(let x of [-1.86,1.86]){
  q.front(x,1.251,-.063,1.696,1.47,0xb69f90,M.MATTE)
  if(l===2)for(let j=0;j<5;j++)q.front(x-.844+j*.422,1.256,-.042,.013,1.462,0xc9b7a5)
 }
 if(l){
  q.front(.478,1.533,.019,.631,.463,0xf1dabb)
  sign(q,.455,1.58,.026,.468,.128,'Peng’s Kitchen',0x81352a,'Fraunces',620)
  sign(q,.455,1.433,.026,.427,.069,'COMING SOON',0x503323,'Sans',540,6)
  sign(a,2.855,1.909,.226,.191,.558,emblem("535",54,137,[['5',26,23,44,34],['3',26,70,44,34],['5',26,114,44,34]]),paper)
 }
 let v=display(b,l,0,5.587,3.244,0,0,0,{sill:.871,lower:0x746a5f,trim:iron,depth:.134,spacing:1.49,frame:cream,wall:0x776554})
 v.front(0,1.609,-.11,5.56,1.473,0xb2a99d,M.FABRIC)
 v.front(0,2.083,-.692,5.56,2.311,0x49403d,M.BLINDS)
 for(let j=0;j<5;j++)v.front((j-2)*1.08,1.608,-.082,.073,1.377,0x918779)
 if(l){
  v.front(-.669,1.649,.025,1.053,.931,paper)
  v.front(-.669,1.946,.027,1.005,.282,0x92412e)
  sign(v,-.669,1.932,.033,.903,.156,'Peng’s Kitchen',paper,'Fraunces',620)
  sign(v,-.669,1.636,.033,.847,.125,'COMING SOON',0x803623,'Sans',540,7)
  for(let i=0;i<4;i++)v.front(-.667,1.294+i*.052,.033,.744,.018,0x816153)
 }
 for(let i=0;i<18;i++){
  let x=-5.84+i*.687
  if(abs(x+3.084)<1.269)continue
  f.box(x,.483,.049,.673,.564,.149,[0xa18669,0x887864,0x5d5a51,0xae9679][i%4],M.SLATE)
 }
}
function chocolates(q,l){
 const filling=[0x221310,0x8b4638,0xd9ab85,0x533322,0x2b1916,0x844238]
 let r=rng(539)
 counter(q.sub(.271,-1.927),3.582,1.116,.911,0x723827,0xa88160)
 displayCase(q,.383,-1.829,2.746,.613,.582,1.132,l,gild)
 tablet(q,-1.212,-1.745,1.127,l)
 if(l){
  for(let i=0;i<2;i++)for(let j=0;j<5;j++){
   let u=j*.518-.679,y=1.162+i*.269
   q.box(u,y,-1.813,.453,.021,.448,0x72524a,M.PLANK)
   if(l<2)continue
   for(let k=-2;k<=2;k++)for(let m=-1;m<=1;m++){
    let x=u+k*.078,z=-1.789+m*.119
    let t=r.pick(filling)
    q.pole(x,z,y+.016,.047,.036,t,M.MATTE,.033,6)
    if(m===1)q.front(x,y+.038,z+.033,.041,.012,r.pick([0xcd8350,0xaf765e,0xf4d5be]))
   }
   q.front(u,y+.066,-1.577,.147,.066,paper)
  }
  for(let y of [.623,1.026,1.429,1.832,2.235]){
   q.box(0,y,-4.842,4.112,.042,.393,oak,M.PLANK)
   for(let i=0;i<9;i++){
    let x=(i-4)*.399,col=r.pick([0xd37391,0xb3405e,0x5c382d,0x876856,0xd6a07a])
    q.box(x,y+.142,-4.842,.338,.243,.118,col,M.MATTE)
    q.front(x,y+.128,-4.773,.236,.108,0xf1c9b7)
    if(l===2)q.front(x,y+.138,-4.766,.029,.235,0xa54b44)
   }
  }
 }
 pendants(q,l,-.064,-1.041,2.466,3.04,3.455,4,0xb58456)
 tracklights(q,0,-3.35,3.078,3.571,5,l)
}
function truffle(f,l){
 let q=display(f,l,0,4.837,3.184,0,1.945,539,{sill:.443,lower:plum,trim:plum,depth:.374,frame:cream,wall:0xb5947e,paving:0x775e50})
 chocolates(q,l)
 suspended(f,l,5.094,3.242,1.289,raspberry,3,.134,.948)
 f.box(0,3.192,1.284,5.126,.176,.078,rose,M.METAL)
 sign(f,0,3.193,1.326,4.372,.167,'TIMOTHY ADAMS CHOCOLATES',paper,'Sans',590,8)
 for(let s of [-1,1]){
  f.box(1.804*s,1.598,-.185,.846,2.844,.195,0xe2e1d8,M.METAL)
  for(let x of [1.275,2.333])f.box(s*x,1.635,-.142,.192,2.935,.321,0x92394f,M.METAL)
  if(l)for(let k=0;k<12;k++)f.box(s*(1.424+k*.069),1.588,-.076,.035,2.846,.085,0xc3c3b7,M.METAL)
 }
 let swirl=pic('539 spiral',156,148,(g,w,h)=>{
  for(let i=0;i<4;i++){
   g.save();g.translate(76,72);g.rotate(i*pi/2+.61)
   g.beginPath();g.moveTo(-17,-59);g.bezierCurveTo(-32,-89,57,-67,44,-20)
   g.bezierCurveTo(44,9,20,36,-4,21);g.bezierCurveTo(-27,13,-6,-23,1,-7)
   g.bezierCurveTo(-23,6,23,15,21,-17);g.bezierCurveTo(15,-42,-6,-22,-17,-59)
   g.fillStyle='#f279a8';g.fill();g.strokeStyle='#973954';g.lineWidth=4;g.stroke();g.restore()
  }
 })
 f.disk(0,4.085,.091,.51,.472,0x923354,M.METAL,18)
 sign(f,0,4.098,.112,1.131,1.119,swirl)
 sign(q,0,1.873,.086,1.755,.461,emblem('truffle label',357,86,[['Timothy Adams',178,29,347,48,'Fraunces',590],['C H O C O L A T E S',178,69,327,19,'Sans',530,9]]),0xffe6c2)
}
function breakfast(b,r,l){
 let f=new Frame(b,182.036,81.543,pi/2),w=18.241,c=0xd7c6aa
 shell(b,[r[0],2,4.924,0,r[4]],l,c,M.STUCCO,['W'])
 let holes=[[-5.879,5.56,.161,3.244],[.292,5.587,.161,3.244],[6.118,4.837,.161,3.184]]
 walls(f,-w/2,w/2,0,4.974,holes,c,M.STUCCO)
 for(let x of [-8.857,-2.792,3.372,8.838]){
  f.box(x,2.302,.046,.412,4.648,.114,c,M.STUCCO)
  if(l)for(let k=0;k<9;k++)f.box(x,k*.476+.431,.106,.452,.019,.044,tint(c,.783),M.STONE)
 }
 course(f,0,4.882,0,w,c,[[-.536,.086,.116,.885],[-.492,.069,.148],[0,.12,.209],[.091,.077,.25,.908]])
 peng(f.sub(-2.795,0),l)
 truffle(f.sub(6.118,0),l)
 bryantPatio(b,l,0)
}
const red=0xb73323,black=0x262321
function nagiBadge(){
 return pic('Nagi circle',144,144,(g,w,h)=>{
  g.strokeStyle='#ff4d35';g.lineWidth=9
  g.beginPath();g.arc(72,72,64,0,TAU);g.stroke()
  for(let points of [[[30,111],[38,88],[40,35],[99,35],[101,101],[111,108],[115,90]],[[58,65],[58,91]],[[72,48],[72,92]],[[46,95],[91,95]],[[75,68],[90,68]]]){
   g.beginPath();for(let a of points)g.lineTo(...a);g.stroke()
  }
 })
}
function noodle(f,l){
 let q=display(f,l,0,5.142,3.223,-1.836,1.231,541,{sill:.512,lower:black,frame:0x813829,trim:0x72523c,depth:.369,wall:0x634230,paving:0x655443})
 counter(q.sub(.199,-2.171),4.519,1.156,.751,0x866545,0xb68853)
 pendants(q,l,.131,-1.751,2.211,3.204,3.93,5,black)
 for(let i=0;i<4;i++){
  let x=i*.941-.967
  q.pole(x,-1.276,.154,.589,.039,iron,M.METAL)
  q.pole(x,-1.276,.736,.106,.196,0x953c2d,M.MATTE,.193,11)
  q.pole(x,-1.993,1.16,.097,.074,0xebdec2,M.STONE,.117,9)
  if(l===2){
   q.pole(x,-1.993,1.251,.013,.109,0xc07537,M.MATTE,.112,9)
   q.pipe([x-.185,1.25,-1.874],[x+.051,1.259,-1.942],.008,0xe7c88f,M.PLANK)
   bottle(q,l,x+.29,1.163,-1.983,red,.038,.168)
  }
 }
 for(let j=0;j<6;j++){
  let x=(j-2.5)*.809
  q.front(x,2.367,-3.69,.78,.948,j%2?0x953527:0xab3729,M.FABRIC)
  q.box(x,2.854,-3.69,.828,.048,.043,black)
  if(l)sign(q,x,2.408,-3.671,.489,.489,nagiBadge(),paper,'Sans',560,0,true)
 }
 // Backlit white letters, warm red circle in the plate glass and a line
 // of stools behind the window at the low left wing of the 1947 parcel.
 let title=emblem('Nagi 541',407,70,[['RAMEN NAGI',221,23,329,38,'Sans',810,10],['ORIGINAL WORLD RAMEN',219,56,312,15,'Sans',590,12]])
 sign(q,.48,2.497,.095,2.859,.567,title,0xfff2e6,'Sans',620,2,true)
 sign(q,-.918,2.537,.099,.403,.403,nagiBadge(),paper,'Sans',620,2,true)
 sign(q,1.65,1.834,.072,.622,.622,nagiBadge(),paper,'Sans',610,1,true)
 menu(q,-1.847,1.561,.076,.392,.586,'NAGI',l,oak)
 for(let j=0;j<9;j++)f.box(-2.579+.645*j,3.228,.198,.63,.565,.401,black,M.PLANK)
 if(l)for(let j=0;j<28;j++)f.box(-2.586+.193*j,3.225,.404,.045,.548,.048,tint(black,1.263),M.PLANK)
}
function reformer(q,l){
 let chestnut=0xaf7c4f,leather=0x5a504c
 for(let s of [-1,1]){
  q.box(.361*s,.472,0,.086,.149,2.181,chestnut,M.PLANK)
  for(let z of [-.917,.917])q.box(.354*s,.313,z,.089,.323,.13,chestnut,M.PLANK)
  q.pole(.31*s,-.982,.517,.349,.023,silver,M.CHROME)
  q.pipe([.31*s,.852,-.982],[.232*s,.639,-.511],.009,iron,M.MATTE,.009,5)
  q.box(.194*s,.702,-.539,.099,.187,.199,leather,M.FABRIC)
  q.beam([s*.346,.464,.89],[s*.349,.884,.716],.052,.054,iron,M.METAL)
 }
 for(let z of [-1,1])q.box(0,.472,z,.732,.148,.087,chestnut,M.PLANK)
 q.box(0,.577,-.156,.649,.118,1.102,leather,M.FABRIC)
 q.box(0,.627,-.66,.313,.079,.285,leather,M.FABRIC)
 q.box(0,.913,.726,.786,.081,.084,leather,M.FABRIC)
}
function studio(f,l,x,W,dx){
 let q=display(f,l,x,W,2.989,dx,1.061,547,{sill:.287,lower:0xd7d2c8,frame:0xece9df,trim:black,depth:.258,paving:0xd4bc97,d:5.555})
 tracklights(q,0,-1.306,2.899,W-.15,3,l,paper)
 if(l)for(let j=0;j<2;j++)reformer(q.sub((j-.5)*1.253,-2.521,.208),l)
 q.front(0,1.464,-5.425,W-.229,2.332,0xb1babb,M.GLASS)
 if(dx<0){
  q.front(-dx*.41,1.796,.109,1.921,.378,0xe6e4d8,M.STUCCO)
  sign(q,-dx*.41,1.797,.118,1.74,.286,'PAICE PILATES',0x342b26,'Sans',480,13)
 }else{
  q.ring(-.454,1.706,.085,.354,.354,.012,paper,M.MATTE,24,0,TAU)
  sign(q,-.455,1.705,.091,.433,.459,'P',paper,'Fraunces',520,-3)
 }
 // Frosted lower panes and a skylight-height strip under the canopy.
 for(let x of [-1,1]){
  let k=x*(W/2-.421)
  q.front(k,.711,-.019,.818,.809,0xd6d7d0,M.FABRIC)
 }
}
function nagi(b,r,l){
 let f=new Frame(b,181.953,99.804,pi/2),w=18.306
 // The cadastral outline cuts through the front of the restaurant.
 // Preserve the small, tree-filled court along the access to 543/545.
 let p=[181.927,108.955,219.513,108.955,219.513,90.654,181.927,90.654,181.927,96.54,195.413,96.54,195.413,100.639,181.927,100.639]
 b.poly([p],4.142,0x9a9690,M.GRAVEL)
 let a=f.sub(-6.212,0),d=f.sub(4.998,0)
 walls(a,-2.969,2.958,0,4.142,[[0,5.142,.161,3.223]],red)
 walls(d,-4.184,4.186,0,4.142,[[-2.159,3.425,.161,2.989],[2.237,3.512,.161,2.989]],0xece9de)
 for(let v of [a,d])v.box(0,4.134,.047,v===a?5.932:8.393,.096,.11,black,M.METAL)
 noodle(a,l)
 if(l){
  for(let x of [-1.647,.027,1.697]){
   a.pole(x,1.963,.167,.059,.173,black,M.METAL,.132,9)
   a.pole(x,1.963,.199,.857,.024,black,M.METAL,.026,8)
   a.pole(x,1.963,1.019,.143,.042,black,M.METAL,.042,6)
  }
  a.box(.016,1.092,1.964,3.36,.081,.024,red,M.FABRIC)
 }
 studio(d,l,-2.159,3.425,-1.098)
 studio(d,l,2.237,3.512,1.161)
 d.box(.085,2.024,.015,.414,4.118,.193,0x443a30,M.PLANK)
 d.box(2.19,3.177,.029,3.921,.298,.216,0x564034,M.PLANK)
 suspended(f.sub(0,.065),l,w,3.573,1.402,0xc1bcb3,6,.139,.581)
 let place=f.sub(-1.217,-13.517)
 // Door at the end of the passage and boarded returns.
 let floorLen=13.554
 f.flat(-1.217,.157,-6.697,4.158,floorLen,0x958679,M.BRICKWALK)
 for(let s of [-1,1]){
  let v=f.sub(-1.218+s*2.051,-6.722,s*pi/2)
  v.front(0,2.11,0,floorLen,4.212,0x5f4939,M.PLANK)
  for(let u of [-4.377,-1.144,2.15,5.401]){
   pane(v,u,2.453,.532,2.811,3,black,23,l,.033,0,.035)
   if(l&&abs(u)<3)lantern(v,u-1.466,2.203,.267,l)
  }
  if(l)for(let k=0;k<29;k++)v.box(k*.457-6.531,3.496,.013,.108,1.172,.072,0x7a5b43,M.PLANK)
 }
 place.front(0,2.113,-.056,4.18,4.22,0x49352b,M.PLANK)
 door(place,0,.02,1.891,2.823,black,l,0,true)
 sign(place,0,3.383,.136,2.106,.335,'543   545',paper,'Sans',580,7)
 place.box(0,3.052,.764,4.213,.137,1.618,tint(black,1.11),M.METAL)
 for(let [X,Z,A,W] of [[200.687,108.949,0,37.634],[200.687,90.651,pi,37.634],[219.512,99.789,-pi/2,18.345]])new Frame(b,X,Z,A).front(0,2.066,0,W,4.178,0xb8ac99,M.STUCCO)
 f.box(0,5.643,-27.481,18.279,3.073,20.31,0xe2d9c9,M.STUCCO)
 f.box(0,7.205,-27.481,18.364,.183,20.521,0x847c73,M.METAL)
 for(let i=0;i<8;i++)pane(f.sub(0,-17.239),-7.499+i*2.119,1.881,4.594,6.611,2,iron,23,l)
 f.box(-5.031,7.884,-34.275,7.484,1.736,5.811,0x948679,M.METAL)
 let v=f.sub(-1.553,-2.844)
 v.box(0,.341,0,1.394,.358,1.677,0x77715f,M.STONE)
 v.flat(0,.524,0,1.22,1.531,0x514032,M.SOIL)
 if(l){
  let R=rng(541)
  for(let x of [-.411,.445])for(let z of [-.605,.518])bush(v,x,.515,z,.344,.396,R.pick([0x476638,0x78913e]),R,l)
  for(let j=0;j<12;j++){
   let x=.416+j*.303,h=R.b(.159,.359)
   d.ball(x,3.582,1.509,.266,R.pick([0x8c7597,0xb792ba,0x745d7f]),M.FLOWER,h,.183,6)
  }
 }
}
export const bryantEast={59381:breakfast,59382:nagi}


export function noodleWalls(g,r){
 if(r[0]===59381){
  g.poly(r[4],.134)
  patioLimits(g,0)
  return true
 }
 if(r[0]!==59382)return false
 g.poly([181.927,108.955,219.513,108.955,219.513,90.654,181.927,90.654,181.927,96.54,195.413,96.54,195.413,100.639,181.927,100.639],.139)
 g.rect(new Frame(null,184.797,98.251,pi/2),0,0,1.394,1.677,.074)
 g.wall(179.989,91.965,179.989,95.289,.079)
 return true
}

