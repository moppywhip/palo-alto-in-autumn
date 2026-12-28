import {printView} from './peninsulaPrints.js'
import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

// The Spanish roof at Alma is a shallow transverse gable. Behind it the
// 535 floor plate continues beneath skylights all the way to the alley.
const left=-161.476,cornerZ=133.295,westWidth=15.163,length=38.101,gable=6.779
const front=b=>new Frame(b,left,cornerZ-westWidth,pi/2)
const hamilton=b=>new Frame(b,left,cornerZ)
const sanCenter=-128.952
const restaurant=b=>new Frame(b,sanCenter,cornerZ)
const adobe=0xeee5cc,parge=0xe8dfc8,umber=0x4d382b,frame=0x524232,wood=0x70533b
const burnt=0xb46039,terra=0xbf724e,black=0x342e2a,shadeBrown=0x5f493b
function roof(b,l){
 const f=front(b),q=hamilton(b)
 for(let s of [-1,1]){
  let t=f.sub(westWidth/2,-2.961,s<0?pi:0)
  const d=s<0?3.821:3.907
  tiles(t,0,5.067,0,westWidth+.181,d,1.537,burnt,l)
  t.b.quad(t.p(-7.613,5.018,d),t.p(-7.613,6.536,0),t.p(7.613,6.536,0),t.p(7.613,5.018,d),0x7d5d46,M.PLANK)
  t.box(0,5.02,d-.03,westWidth+.185,.133,.129,wood,M.PLANK)
  if(l){
   for(let i=0;i<=24;i++){
    let x=westWidth*(i/24-.5)
    t.beam([x,5.445,d-1.467],[x,4.888,d-.032],.171,.129,0x694632,M.PLANK)
    t.box(x,4.939,d-.144,.144,.061,.263,0x563f2d,M.PLANK)
   }
   t.box(0,5.066,d-.344,westWidth,.052,.029,0xffd89c,M.GLOW)
  }
 }
 f.pipe([-.096,6.627,-2.938],[westWidth+.126,6.627,-2.938],.099,terra,M.STUCCO,.093,9)
 f.pole(6.155,-1.251,5.459,.81,.112,silver,M.METAL)
 f.pole(6.155,-1.251,6.206,.066,.14,iron,M.METAL)
 q.b.tri(q.p(-.041,5.356,.003),q.p(gable,5.053,.003),q.p(2.967,6.584,.003),parge,M.STUCCO)
 q.box(gable/2,4.813,-.187,gable,.572,.373,parge,M.STUCCO)
 q.box(2.087,5.188,-.217,4.202,.419,.377,parge,M.STUCCO)
 q.box(5.316,5.09,-.218,2.784,.317,.349,parge,M.STUCCO)
 for(let s of [-1,1])q.beam([2.971,6.613,.032],[2.965+s*(s<0?3.863:3.863),5.039,.032],.101,.109,0x7c4431,M.PLANK)
 // Three low terracotta vents immediately below the end ridge.
 for(let i=0;i<3;i++){
  let x=2.971+(i-1)*.192,y=5.773+(i===1?.154:0)
  q.pipe([x,y,-.04],[x,y,.106],.096,terra,M.STUCCO,.096,10)
  q.disk(x,y,.107,.064,.064,0x492e29,M.STONE,10)
 }
 // Removable downspout straps and curved corner braces.
 for(let x of [.713,14.407]){
  f.box(x,4.284,.023,.215,.239,.152,umber,M.PLANK)
  f.beam([x,4.288,.087],[x,5.082,.911],.13,.112,wood,M.PLANK)
  f.box(x,4.99,.474,.154,.111,.892,wood,M.PLANK)
  if(l)f.disk(x,4.381,.173,.041,.042,0x826347,M.METAL)
 }
}
function premier(q,w,l){
 // Narrow serif caps with the projecting paired P monogram.
 for(let [z,c,x]of [[.073,0x392f28,0]]){
  sign(q,.235+x,3.862-x,z,w-.42,.434,'PREMIER PROPERTIES',c,'Fraunces',659,2,false,true)
  sign(q,.161+x,3.538-x,z,w-.835,.21,'COMMERCIAL REAL ESTATE',c,'Fraunces',628,8,false,true)
  const u=-w/2+.193+x
  for(let i of [0,1]){
   q.ring(u+.139*i,3.862-x-i*.121,z,.123,.116,.044,c,M.METAL,12,-pi*.5,pi*.5)
   q.front(u-.022+.139*i,3.805-x-i*.116,z,.072,.436,c,M.METAL)
   q.front(u+.139*i,3.974-x-i*.126,z,.097,.055,c,M.METAL)
   q.front(u+.139*i,3.745-x-i*.126,z,.093,.043,c,M.METAL)
  }
 }
 if(l){
  for(let x of [-.168,.168]){
   q.pipe([x,3.157,.007],[x,3.157,.249],.026,black,M.METAL)
   q.pipe([x,3.157,.249],[x,3.271,.145],.053,iron,M.METAL)
   q.pipe([x,3.273,.144],[x,3.281,.134],.05,0xffedbf,M.GLOW)
  }
 }
}
function blank(q,x,w,h,c=adobe,z=-.163){
 q.box(x,h*.5,z,w,h+.034,.327,c,M.STUCCO)
 q.box(x,.219,.012,w,.197,.069,tint(c,.928),M.STUCCO)
}
function blinds(q,x,w,n,l,open=false){
 let t=2.933
 q.box(x,.423,-.199,w,.751,.369,adobe,M.STUCCO)
 q.box(x,.766,-.044,w+.027,.104,.124,wood,M.METAL)
 glazing(q,x,w,.769,t,n,frame,l,-.104,0,.059,.498)
 q.box(x,t-.028,-.142,w,.103,.214,0x725442,M.PLANK)
 if(!l){
  q.front(x,1.796,-.384,w,2.557,0xb7c5b6,M.FABRIC)
  return
 }
 for(let i=0;i<n;i++){
  const u=x+((i+.5)/n-.5)*w
  const b=open&&i===n-1?2.207:i===n-1?.904:.821
  const c=i>n*.61?0xd5d0be:i%2?0xabc0b6:0xb5c6bd
  q.front(u,(2.93+b)/2,-.231,w/n-.02,2.931-b,c,M.FABRIC)
  q.box(u,b,-.228,w/n-.03,.027,.022,tint(c,.79),M.METAL)
  if(l===2&&i%2===1){
   q.pole(u+w/n*.47,-.175,1.627,1.233,.006,0x998466,M.METAL)
   q.ball(u+w/n*.47,1.624,-.174,.022,0x8f8468,M.METAL)
  }
 }
}
function corridor(q,l,occupied){
 for(let d of [5.866,1.774]){
  q.box(d,1.923,-5.328,.103,3.852,10.626,0xd5d2bf,M.STUCCO)
  q.box(d,.239,-5.328,.176,.113,10.642,0x837461,M.PLANK)
 }
 q.box(3.835,.096,-5.343,4.126,.166,10.721,0xad9e83,M.CONCRETE)
 q.box(3.838,3.786,-5.343,4.138,.159,10.728,0xeaddce,M.STUCCO)
 q.box(3.834,1.846,-10.68,4.063,3.707,.138,0x7e7d68,M.STUCCO)
 if(!l)return
 for(let j=0;j<6;j++){
  let z=-1.096-j*1.442
  q.box(3.855,3.412,z,4.064,.204,.184,occupied?wood:0x4e5150,M.METAL)
  q.box(3.924,3.286,z,1.235,.049,.177,0xffeac4,occupied?M.GLOW:M.FABRIC)
 }
 if(occupied){
  counter(q.sub(3.117,-3.884),2.689,1.281,.618,0x764e33,0xdecfae)
  tablet(q,3.616,-3.849,1.293,l)
  pots(q,4.604,-2.476,rng(539),l,.734)
 }else{
  q.pipe([2.191,3.014,-9.934],[2.191,3.037,-.723],.147,0xadaeaa,M.METAL,.147,9)
  for(let j=0;j<5;j++)q.pipe([2.191,3.065,-1.293-j*1.719],[2.191,3.065,-1.348-j*1.719],.165,silver,M.METAL,.166,10)
 }
}
function officeFront(f,l,v){
 const w=v?7.528:7.635,u=.576,start=v?5.557:5.141
 blank(f,u/2,u,3.248)
 blank(f,w-.318,.636,3.248)
 f.box(w/2,4.145,-.149,w,2.094,.3,adobe,M.STUCCO)
 f.box(w/2,3.017,-.156,w,.169,.289,0xcebfa4,M.STUCCO)
 blinds(f,(start+u)/2,start-u,v?4:2,l,!v)
 const width=w-.63-start,px=start+width/2
 const depth=v?.602:.843
 // The door is behind a short angled return, unlike the fixed lights.
 for(let s of [-1,1]){
  f.box(px+s*width*.5,1.526,-depth/2-.054,.089,2.877,depth+.069,wood,M.PLANK)
  f.box(px+s*width*.498,1.526,-.091,.145,2.832,.147,frame,M.METAL)
 }
 f.box(px,.103,-depth/2,width,.133,depth+.196,0x968972,M.STONE)
 f.box(px,2.983,-depth/2,width,.112,depth+.12,wood,M.PLANK)
 const d=f.sub(px,-depth)
 entry(d,0,0,width-.084,2.937,frame,l,v?'539':'535',false,2.51,.172,true)
 if(v){
  premier(f.sub(3.033,0),4.962,l)
  d.front(0,1.321,-.056,width-.227,1.806,0xcecab3,M.FABRIC)
  d.front(0,1.864,.084,.341,.414,0xf4edce,M.METAL)
  sign(d,0,1.952,.092,.312,.068,'PREMIER',umber,'Fraunces',708,3)
  f.box(start-.394,.52,.021,.362,.101,.072,0x4a4335,M.METAL)
  f.box(start-.394,.55,.062,.359,.017,.011,bronze,M.METAL)
 }else if(l){
  d.box(0,.301,.117,width-.194,.298,.077,wood,M.METAL)
  f.pipe([3.271,3.153,0],[3.271,3.267,.412],.021,iron,M.METAL)
  f.pipe([3.271,3.27,.414],[3.271,3.309,.328],.077,iron,M.METAL)
 }
 // There is no current tenant board at number 535.
 if(l)f.box(px-width*.5+.083,1.341,-.044,.104,.218,.096,black,M.METAL)
 corridor(f.sub(px-4.773,-.109),l,v)
}
function endWall(f,l){
 blank(f,.356,.714,3.111)
 blank(f,6.517,.524,3.111)
 f.box(gable/2,3.831,-.162,gable,1.691,.337,parge,M.STUCCO)
 blinds(f,3.487,5.554,2,l)
 premier(f.sub(3.208,0),4.518,l)
 if(l){
  // Small office flyers hang inside the corner return.
  for(let j=0;j<2;j++){
   let q=f.sub(1.13,-.144,0,.883+j*.537)
   q.front(0,.236,0,.546,.468,paper,M.MATTE)
   q.front(0,.341,.003,.515,.198,j?0x345568:0x8b4635,M.FABRIC)
   q.front(0,.169,.003,.481,.07,0x99998b,M.MATTE)
   for(let i=0;i<2;i++)q.front(-.032,.079+i*.039,.003,.378,.013,0x545853,M.METAL)
  }
 }
}
function corner(b,r,l){
 let f=front(b),q=hamilton(b)
 f.box(westWidth/2,.061,-3.219,westWidth,.146,6.733,0xae9b83,M.CONCRETE)
 f.box(westWidth/2,4.248,-3.351,westWidth,.206,6.726,0x9f8469,M.PLANK)
 f.box(.084,2.519,-3.232,.162,5.088,6.629,adobe,M.STUCCO)
 // Infill along the west edge, contiguous with the bricked bay at 529.
 for(let i=0;i<10;i++){
  const x=(i+.5)*westWidth/10
  f.flat(x,.136,.783,westWidth/10,1.813,0x827c71,M.CONCRETE)
  f.flat(x,.137,.779,westWidth/10-.017,1.803,0xb3ad9f,M.CONCRETE)
 }
 officeFront(f,l,false)
 officeFront(f.sub(7.635,0),l,true)
 endWall(q,l)
 roof(b,l)
}


function backs(q,l){
 const end=-134.247-left,w=length-gable,x=gable+w/2
 q.box(x,.062,-7.577,w,.208,westWidth,0xb2a287,M.CONCRETE)
 q.box(x,4.287,-7.57,w,.369,westWidth,parge,M.STUCCO)
 q.box(x,2.252,-westWidth+.123,w,4.59,.242,adobe,M.STUCCO)
 q.box(length-.134,2.295,-7.491,.288,4.632,15.051,0xd5cbb5,M.STUCCO)
 q.box(x,4.014,-.157,w,1.304,.309,adobe,M.STUCCO)
 q.box(x,4.623,-.099,w+.034,.098,.251,0x8f694e,M.PLANK)
 // A shallow tiled brow covers the side office and restaurant.
 tiles(q,x,4.361,-.056,w+.056,.608,.319,0x9c5737,l)
 q.b.quad(q.p(x-w/2,4.288,.552),q.p(x-w/2,4.603,-.05),q.p(x+w/2,4.603,-.05),q.p(x+w/2,4.288,.552),0x6c482d,M.PLANK)
 if(l)for(let i=0;i<43;i++)q.box(gable+(i+.5)*w/43,4.274,.235,.103,.148,.565,0x66432c,M.PLANK)
 q.box((end+gable)/2,3.256,-.163,end-gable,.921,.313,adobe,M.STUCCO)
 blank(q,7.124,.692,3.346)
 blinds(q,13.09,11.294,6,l)
 blank(q,(end+18.732)/2,end-18.732,3.382)
 if(l){
  const d=q.sub(13.032,-4.775)
  d.box(0,1.967,0,12.616,4.218,.184,0x8c816e,M.STUCCO)
  for(let x of [-3.779,.027,3.963]){
   d.box(x,.927,3.471,2.18,.102,.976,0x9c724c,M.PLANK)
   d.box(x,1.293,3.457,.518,.415,.084,0x484f50,M.METAL)
  }
  q.box(end-.225,1.807,-.017,.205,3.573,.201,0xe3dab7,M.STUCCO)
 }
 // Divided skylights over the long north room and stepped utility curbs.
 for(let x of [8.677,14.189,33.112]){
  const qx=q.sub(x,-11.361)
  qx.box(0,4.59,0,2.403,.291,2.734,0xe7dec7,M.STUCCO)
  qx.flat(0,4.764,0,2.253,2.627,0xb5c4c2,M.GLASS)
  if(l){
   for(let i=-2;i<=2;i++)qx.box(i*.561,4.794,0,.057,.069,2.692,silver,M.METAL)
   for(let z of [-1.321,-.357,.354,1.321])qx.box(0,4.799,z,2.342,.073,.06,silver,M.METAL)
  }
 }
 if(l)for(let x of [27.329,29.114,31.604]){
  const u=q.sub(x,-6.882)
  u.box(0,4.975,0,1.399,1.061,1.422,0x999894,M.METAL)
  u.box(0,5.502,0,1.421,.071,1.452,0xbdbbb0,M.METAL)
  u.pole(0,0,5.513,.113,.483,0x4f5252,M.METAL)
  for(let i=-3;i<=3;i++)u.box(0,4.979+i*.107,.721,1.211,.051,.031,0x666863,M.METAL)
 }
}
// Hand-lettered version of the yellow/teal street sign. The small
// rectangular hanging sign repeats the same lockup as the fascia.
function wordmark(){
 return pic('w-san-agus',416,145,(c,w,h)=>{
  c.fillStyle='#222022'
  c.fillRect(0,0,w,h)
  c.lineJoin='round'
  c.lineCap='round'
  let g=c.createLinearGradient(0,15,0,104)
  g.addColorStop(0,'#99bf40')
  g.addColorStop(.37,'#e0d741')
  g.addColorStop(1,'#d9a537')
  const letters=[
   [[41,27],[28,18],[12,29],[10,45],[30,61],[34,77],[21,87],[7,79]],
   [[2,85],[18,32],[31,21],[42,86],[34,61],[13,61]],
   [[3,83],[6,20],[40,85],[43,18]],
   [[2,85],[18,32],[31,21],[42,86],[34,61],[13,61]],
   [[41,29],[26,18],[11,28],[4,52],[11,80],[29,87],[42,80],[42,58],[27,58]],
   [[4,19],[5,66],[14,83],[29,86],[41,74],[44,18]],
   [[41,26],[31,17],[12,26],[8,44],[31,64],[33,78],[16,89],[5,79]]
  ]
  for(let [line,color,dx,dy] of [[31,'#faf1d8',0,0],[28,'#15191c',1,1],[21,'#6b4327',0,3],[17,g,0,0]]){
   c.strokeStyle=color
   c.lineWidth=line
   for(let i=0;i<7;i++){
    c.save()
    c.translate([19,69,120,196,247,304,357][i]+dx,dy+2)
    c.rotate([.12,-.021,-.044,.013,.061,-.044,.071][i])
    c.beginPath()
    for(let j=0;j<letters[i].length;j++){
     const p=letters[i][j]
     if(!j)c.moveTo(...p)
     else c.lineTo(...p)
    }
    c.stroke()
    c.restore()
   }
  }
  textFit(c,'COCINA URBANA  &  COCKTAILS',w/2,126,w-17,15,'Sans',693,'#e4a979',12)
 })
}
function sign115(q,l){
 let uv=wordmark()
 q.box(0,3.827,.069,2.406,.782,.164,black,M.METAL)
 sign(q,0,3.83,.154,2.346,.776,uv,paper)
 if(!l)return
 const f=q.sub(4.245,.996,pi/2)
 f.box(0,2.59,0,1.427,.512,.093,0x252624,M.METAL)
 for(let s of [0,pi])sign(f.sub(0,0,s),0,2.597,.052,1.39,.501,uv,paper)
 q.box(4.245,2.971,.852,.058,.062,1.744,black,M.METAL)
 for(let x of [-.56,.56])f.pole(x,0,2.843,.156,.021,black,M.METAL)
}
function lantern(q,x,l){
 q.box(x,2.218,.001,.152,.402,.158,umber,M.METAL)
 q.box(x,2.307,.168,.043,.064,.306,black,M.METAL)
 q.pole(x,.321,1.927,.314,.087,0xffe8b3,M.GLOW,.135,6)
 q.pole(x,.321,2.218,.119,.162,0x76482b,M.METAL,.044,6)
 q.pole(x,.321,1.883,.067,.064,0x6d4731,M.METAL,.139,6)
 if(l)for(let k=0;k<6;k++){
  let t=k*pi/3
  q.pipe([x+.096*cos(t),1.923,.321+.096*sin(t)],[x+.137*cos(t),2.245,.321+.137*sin(t)],.011,0x483421,M.METAL,.011,6)
 }
}
function sidewalkDoor(q,l){
 const w=10.837
 q.box(0,3.138,-.163,w,.582,.319,adobe,M.STUCCO)
 blank(q,-4.978,.878,3.248)
 blank(q,.836,.369,3.248)
 blank(q,5.118,.603,3.319)
 q.box(-1.945,.393,-.169,5.219,.612,.356,adobe,M.STUCCO)
 q.box(-1.956,.694,-.037,5.276,.117,.248,wood,M.PLANK)
 glazing(q,-1.94,5.209,.751,2.874,5,black,l,-.117,2.421,.064,.305)
 for(let x of [-4.553,-3.511,-2.469,-1.427,-.385,.657])q.box(x,1.799,-.039,.103,2.187,.084,umber,M.PLANK)
 glazing(q,1.927,1.785,.22,2.885,2,black,l,-.113,2.414,.079,.33)
 const doorX=3.842
 q.box(doorX,.126,-.608,2.04,.123,1.384,0x986953,M.STONE)
 q.box(doorX,2.924,-.595,2.153,.168,1.37,0x65442f,M.PLANK)
 for(let s of [-1,1]){
  q.box(doorX+s*.976,1.557,-.683,.119,2.803,1.291,0x685042,M.PLANK)
  q.box(doorX+s*.982,1.524,-.066,.139,2.822,.176,black,M.METAL)
 }
 entry(q,doorX,-1.268,1.901,2.882,umber,l,'115',true,2.461,.182,true)
 q.box(doorX,2.473,-1.196,1.97,.104,.071,black,M.METAL)
 lantern(q,-4.681,l)
 lantern(q,4.928,l)
 // The cover peaks below the roof tiles and clears the projecting sign.
 for(let i=0;i<9;i++){
  const x=(i-4)*1.048+.22,w=1.0485
  const pts=[[x-w/2,2.815,1.775],[x+w/2,2.815,1.775],[x+w/2,3.477,.002],[x-w/2,3.477,.002]]
  q.b.quad(...pts.map(p=>q.p(...p)),tint(shadeBrown,i%2?1.025:.992),M.FABRIC)
  q.b.quad(...pts.reverse().map(([u,v,z])=>q.p(u,v-.016,z)),0xa08663,M.FABRIC)
  q.front(x,2.724,1.778,w,.183,shadeBrown,M.FABRIC)
  if(l){
   q.pipe(pts[0],[x-w/2,2.787,1.778],.019,black,M.METAL)
   q.box(x,2.655,1.768,w,.038,.057,black,M.METAL)
   if(i%2)q.ball(x,2.614,1.739,.045,0xffd39a,M.GLOW)
  }
 }
 for(let s of [-1,1]){
  const x=.219+s*4.711
  q.b.tri(q.p(x,2.803,1.77),q.p(x,3.471,0),q.p(x,2.796,0),0x49342a,M.FABRIC)
  if(l)q.pipe([x,2.786,.013],[x,2.786,1.746],.027,black,M.METAL)
 }
 sign115(q,l)
}


const radish=0xb3392f,indigo=0x363a47
function ceramic(){
 return pic('wAgusTalavera',448,88,(c,w,h)=>{
  c.fillStyle='#eee4cb'
  c.fillRect(0,0,w,h)
  c.strokeStyle='#30334a'
  c.fillStyle='#29354b'
  for(let j=-1;j<=2;j++)for(let i=0;i<=12;i++){
   c.save()
   c.translate(i*38,j*38)
   if((i+j)%2){
    c.lineWidth=2.4
    c.beginPath()
    c.arc(0,0,18,0,pi*2)
    c.stroke()
   }
   for(let s=0;s<4;s++){
    c.rotate(pi/2)
    c.beginPath()
    c.moveTo(0,1)
    c.quadraticCurveTo(-9,6,-2,13)
    c.quadraticCurveTo(6,8,0,1)
    c.fill()
    c.beginPath()
    c.arc(13,13,2.149,0,pi*2)
    c.fill()
    if((i+j)%2===0){
     c.beginPath()
     c.arc(11,12,7.94,pi*.56,1.894*pi)
     c.stroke()
    }
   }
   c.restore()
  }
  c.strokeStyle='#c6bda8'
  c.lineWidth=1
  for(let i=0;i<=12;i++)c.strokeRect(i*38,0,38,h)
  for(let j=1;j<3;j++)c.strokeRect(0,38*j,w,38)
 })
}
function bottle(q,x,y,z,R,l){
 const h=R.b(.214,.307),w=R.b(.032,.048),glass=R.pick([0x668e81,0xd59a41,0x9c593a,0xad9448,0x928e71,0xd8cfaa,0x6a5429,0x497749])
 q.pole(x,z,y,h*.683,w,glass,M.METAL,w*.99,6)
 q.pole(x,z,y+h*.654,h*.152,w,glass,M.METAL,.013,6,false)
 q.pole(x,z,y+h*.789,h*.243,.014,glass,M.METAL,.013,6,false)
 if(l===2){
  q.pole(x,z,y+h,h*.124,.017,R.pick([black,radish,umber,cream]),M.METAL,.017,6)
  q.front(x,y+h*.368,z+w,1.62*w,h*.291,R.pick([paper,0xe4c583,0xd6ceb6,0xd6a552]),M.FABRIC)
 }
}
function highChair(q,l){
 // Bent black frames and the saffron cushions along the tiled bar.
 q.box(0,.734,0,.427,.079,.409,0xd48428,M.FABRIC)
 q.box(0,.685,0,.431,.048,.41,black,M.METAL)
 q.box(0,.997,-.21,.452,.194,.074,indigo,M.METAL)
 for(let s of [-1,1]){
  q.pipe([s*.222,0,-.197],[s*.192,.917,-.223],.018,black,M.METAL)
  q.pipe([s*.217,0,.212],[s*.184,.697,.184],.019,black,M.METAL)
  q.pipe([s*.211,.271,-.19],[s*.211,.271,.213],.015,black,M.METAL)
 }
 if(l===2)q.box(0,.271,.202,.436,.029,.031,black,M.METAL)
}
function bar(q,l){
 let v=q.sub(-1.173,-4.235)
 counter(v,6.046,1.227,.794,0xd4caaf,0x76452d,M.STONE)
 v.front(0,.683,.402,5.967,.949,paper,M.SIGN,ceramic())
 v.box(0,1.189,0,6.131,.106,.864,0x684432,M.PLANK)
 v.pipe([-3.027,.384,.567],[3.019,.384,.567],.027,0x967852,M.CHROME)
 for(let x of [-2.836,-1.643,-.341,1.111,2.829])v.pipe([x,.382,.394],[x,.382,.575],.019,bronze,M.METAL)
 if(!l)return
 const R=rng(115)
 const back=v.sub(0,-1.936)
 back.box(0,1.843,0,6.424,3.511,.317,0xf1d6af,M.STUCCO)
 counter(back.sub(0,.353),6.304,1.103,.514,0x7a6651,silver,M.METAL)
 back.box(0,3.277,.561,6.82,.371,1.129,0x8c6244,M.PLANK)
 for(let y of [1.693,2.336]){
  back.box(0,y,.332,6.177,.056,.317,umber,M.PLANK)
  back.box(0,y+.045,.262,6.156,.031,.067,0xffda8d,M.GLOW)
  for(let i=0;i<(l===2?36:22);i++){
   const x=((i+.5)/(l===2?36:22)-.5)*6.115
   if(y>2&&abs(x)<.803)continue
   bottle(back,x,y+.029,.377,R,l)
  }
 }
 for(let i=-2;i<=2;i++){
  const x=i*1.525
  back.box(x,2.339,.241,.033,1.527,.155,0x524431,M.METAL)
 }
 back.box(0,2.55,.467,1.477,.838,.093,0x322c29,M.METAL)
 back.front(0,2.539,.519,1.381,.771,0xdddbe1,M.LIT,printView(4))
 for(let x of [-2.851,-2.041,-1.217,1.283,2.635]){
  back.pole(x,.713,3.057,.058,.079,0xffeba6,M.GLOW)
  bottle(back,x,1.121,.524,R,l)
 }
 for(let x of [-2.654,-1.815,-.971,-.16,.658,1.439,2.253])highChair(v.sub(x,.879,pi,.177),l)
 for(let x of [1.209,1.389]){
  back.pole(x,.744,1.092,.635,.031,silver,M.CHROME)
  back.pipe([x,1.723,.744],[x,1.723,.47],.028,silver,M.CHROME)
  back.pole(x,.541,1.69,.215,.019,x<1.3?umber:0x8d6732,M.PLANK)
 }
 tablet(back,-2.145,.611,1.113,l)
 for(let i=0;i<6;i++){
  const x=-.888+i*.163
  v.pole(x,.031,1.239,.178,.048,silver,M.CHROME,.068,8)
 }
 for(let x of [-2.73,-1.634,1.387,2.614])bottle(v,x,1.242,-.138,R,l)
}
function tacos(q,l,c){
 // Two folded tortillas, diced toppings and the wedge on the glass.
 q.pole(0,0,.766,.026,.148,0xe5ccb2,M.STONE,.16,12)
 for(let x of [-.06,.061]){
  q.pole(x,0,.792,.021,.078,0xf4c66e,M.FABRIC,.08,9)
  if(l===2){
   q.pole(x,0,.814,.015,.056,0xa55627,M.MATTE,.053,6)
   for(let i=-1;i<=1;i++)q.ball(x+i*.019,.832,i*.016,.016,i===0?0x67913e:0xc5cd69,M.MATTE,.013,.013,5)
  }
 }
 q.pole(.238,.043,.764,.114,.041,c,M.METAL,.055,8)
 q.pole(.238,.043,.866,.026,.056,0xeadcb0,M.METAL,.055,8)
 if(l===2)q.disk(.278,.901,.081,.03,.03,0xabc336,M.MATTE,8)
}
function diners(q,l,dine,patio,id){
 if(!dine){
  q.box(0,.729,0,.829,.081,.716,patio?0x846042:0x956846,M.PLANK)
  q.pole(0,0,.083,.658,.064,black,M.METAL)
  q.pole(0,0,.009,.082,.299,black,M.METAL,.243,9)
  if(l){
   q.pole(0,.204,.766,.201,.039,0xb44b30,M.METAL,.021)
   q.pole(0,.204,.941,.081,.018,radish,M.METAL)
   q.box(0,-.008+.853,-.197,.074,.141,.197,0xefdec4,M.MATTE)
  }
 }
 for(let s of [-1,1]){
  const t=q.sub(.629*s,0,s*pi/2)
  const guest=id===0||id===2||id===4||id===5&&s<0
  if(dine){
   if(guest)dine(t,[28,32,20,24,32,22][id]+(s>0?2:0))
   continue
  }
  t.box(0,.458,0,.422,.062,.423,patio?0x74513e:0xb56737,M.PLANK)
  t.box(0,.79,-.214,.445,.169,.057,patio?0x5a4338:0x3f3c36,M.PLANK)
  if(!l)continue
  for(let i of [-1,1]){
   t.box(i*.185,.413,-.184,.03,.813,.036,black,M.METAL)
   t.box(i*.183,.234,.169,.036,.442,.032,black,M.METAL)
  }
  if(guest)tacos(q.sub(.224*s,0,s*pi/2),l,s===1?0xec9b47:0xd3d988)
 }
}
function cantina(q,l,dine){
 if(dine){
  for(let [i,x]of [-3.55,-1.246,1.009].entries())diners(q.sub(x,-1.65,0,.176),l,dine,false,i)
  return
 }
 room(q,10.336,3.561,7.171,0xdaab74,0x9c7451,0x70533b,.175,.174)
 bar(q,l)
 if(!l)return
 // A regional skyline drawing occupies the mural wall. Decorative
 // silhouettes only, as the actual painting is not used as an asset.
 let wall=q.sub(-5.117,-3.492,-pi/2)
 wall.box(0,1.931,0,5.913,3.301,.084,0xbd7b49,M.STUCCO)
 wall.front(0,2.122,.048,5.84,2.165,0xe8dac4,M.SIGN,printView(2,'sky'))
 for(let i=-7;i<=7;i++){
  const x=i*.36,h=.418+.743*abs(sin(i*.719))
  wall.front(x,.932+h*.5,.058,.362,h,[0x96523c,0x354d52,0x698168][(i+9)%3],M.STUCCO)
  if(i%3===1)wall.disk(x,.932+h,.064,.161,.157,0xd9915f,M.STUCCO,11)
 }
 for(let [i,x]of [-3.55,-1.246,1.009].entries()){
  diners(q.sub(x,-1.65,0,.176),l,null,false,i)
  q.pole(x,-1.65,2.314,1.263,.014,iron,M.METAL)
  q.pole(x,-1.65,2.189,.281,.181,0xc56638,M.METAL,.079,11)
  q.ball(x,2.154,-1.65,.109,0xffdb93,M.GLOW,.118,.094)
 }
 for(let z of [-3.427,-5.97]){
  let u=q.sub(3.886,z,.03)
  u.pole(0,0,.16,1.141,.063,black,M.METAL)
  u.pole(0,0,1.251,.091,.445,0x754a37,M.PLANK,.448,13)
  for(let s of [-1,1])highChair(u.sub(.599*s,0,s*pi/2,.176),l)
 }
 tracklights(q,.082,-3.045,3.25,9.576,6,l)
}


const terrace=b=>new Frame(b,-128.564,137.566,.001,.158)
function shadeDeck(q,l,c,shut=false){
 const h=2.576,r=1.105,n=9
 q.pole(0,0,0,h+.129,.031,0x805c3f,M.PLANK,.027,7)
 q.pole(0,0,h,.124,.064,0x554033,M.METAL,.044,8)
 if(shut){
  q.pole(0,0,1.254,.98,.208,c,M.FABRIC,.104,9)
  q.pole(0,0,2.208,.319,.11,tint(c,.922),M.FABRIC,.05,9)
  q.pole(0,0,1.797,.065,.162,tint(c,.658),M.FABRIC,.159,9)
  return
 }
 const point=(i,t,y=0)=>q.p(cos(i*pi*2/n)*r*t,h-.262*t-.143*t*t+y,sin(i*pi*2/n)*r*t)
 for(let i=0;i<n;i++){
  let col=tint(c,.914+(i%4)*.039)
  for(let [y,invert]of [[0,false],[-.012,true]]){
   const a=invert?i:i+1,b=invert?i+1:i
   q.b.tri(point(i,0,y),point(a,.483,y),point(b,.483,y),col,M.FABRIC)
   q.b.quad(point(a,.483,y),point(a,1,y),point(b,1,y),point(b,.483,y),col,M.FABRIC)
  }
  q.b.quad(point(i,1),point(i,1,-.056),point(i+1,1,-.056),point(i+1,1),col,M.FABRIC)
  if(l){
   const p=q.sub(0,0,i*pi*2/n)
   p.pipe([0,h-.039,0],[r,h-.419,0],.016,wood,M.PLANK,.015,5)
   p.pipe([0,h-.582,0],[r*.512,h-.207,0],.014,wood,M.PLANK,.013,5)
  }
 }
}
function boards(q,w,l){
 const n=ceil(w/1.177)
 for(let j=0;j<=n;j++)q.box(w*(j/n-.5),.486,0,.076,1.043,.073,0x56402f,M.PLANK)
 for(let j=0;j<6;j++)q.box(0,.104+j*.148,.044,w,.131,.049,tint(0x986a48,1+.052*sin(j*11)),M.PLANK)
 q.box(0,.977,0,w+.052,.077,.143,0x6a4936,M.PLANK)
 if(l)for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  q.box(x,.851,-.197,.757,.301,.331,0x80523c,M.PLANK)
  bush(q,x,.938,-.203,.257,.34,i%2?0x677239:0x577446,rng(317+i),l,i%3?0:0xf2a040)
 }
}
function terraceFurniture(q,l,dine){
 if(!dine){
  q.box(0,-.081,0,9.276,.162,1.912,0x8b7661,M.PLANK)
  if(l)for(let j=-6;j<=6;j++)q.box(0,.002,j*.146,9.26,.011,.137,tint(0x907a63,.933+.079*cos(j)),M.PLANK)
  boards(q.sub(0,.931),9.273,l)
  for(let s of [-1,1])boards(q.sub(s*4.602,0,-s*pi/2),1.86,l)
 }
 for(let i=0;i<3;i++){
  let p=q.sub((i-1)*2.754,-.075,.017*sin(i),.008)
  diners(p,l,dine,true,i+3)
  if(!dine)shadeDeck(p,l,i===1?radish:indigo,i===0)
 }
}
function sidewalkPlanter(q,x,l){
 const p=q.sub(x,2.449)
 p.box(0,.433,0,.637,.584,.56,0x895036,M.PLANK)
 p.box(0,.731,0,.618,.024,.499,0x5a412d,M.SOIL)
 if(l){
  for(let j=0;j<5;j++)p.box(0,.231+j*.104,.292,.667,.098,.056,tint(0x986144,.875+.054*j),M.PLANK)
  p.box(0,.747,0,.682,.061,.609,0x6f4637,M.PLANK)
  p.box(0,.782,0,.57,.007,.518,0x563e2d,M.SOIL)
 }
 for(let i=-1;i<=1;i++)tuft(p,.181*i,.767,0,.34,.408,0x79904a,rng(332+i))
}
function east(b,r,l){
 const q=restaurant(b),h=hamilton(b)
 backs(h,l)
 sidewalkDoor(q,l)
 cantina(q,l)
 terraceFurniture(terrace(b),l)
 for(let x of [-6.021,3.998])sidewalkPlanter(q,x,l)
 if(l){
  pots(q,-4.786,.405,rng(28128),l,.949,0xd29444)
  pots(q,.765,.358,rng(2364),l,.811,0xb25234)
  // Black menu frame immediately to the left of the recessed entry.
  const menu=q.sub(2.879,.031)
  menu.box(0,1.735,0,.401,.632,.195,black,M.PLANK)
  menu.front(0,1.733,.101,.337,.547,paper,M.MATTE)
  sign(menu,0,1.944,.106,.283,.081,'SAN AGUS',black,'Narrow',832,2)
  for(let i=0;i<12;i++){
   menu.front(-.031,1.877-i*.032,.106,i%3?.181:.208,.009,i%4?umber:radish,M.METAL)
   if(i%4)menu.front(.114,1.877-i*.032,.106,.032,.012,black,M.METAL)
  }
 }
}
export function footprint115(g,r){
 let id=r[0]
 if(id===67640){
  const f=front(null)
  g.rect(f,westWidth/2,-3.753,westWidth,6.061)
  g.rect(f,2.589,-.297,5.204,.852)
  g.rect(f,10.061,-.301,6.331,.84)
  g.rect(f,14.842,-.329,.664,.837)
  return true
 }
 if(id!==59693)return false
 const h=hamilton(null),q=restaurant(null)
 g.rect(h,(length+gable)/2,-8.116,length-gable,14.164)
 g.rect(h,17.063,-.539,20.579,1.164)
 g.rect(q,-1.266,-.576,8.381,1.195)
 g.rect(q,5.092,-.596,.693,1.229)
 for(let x of [-6.021,3.998])g.rect(q,x,2.449,.656,.594)
 g.post(q,-4.786,.405,.28)
 g.post(q,.765,.358,.256)
 g.rect(terrace(null),0,0,9.286,1.948)
 return true
}
export function patrons115(dine,stand){
 cantina(restaurant(null),0,dine)
 terraceFurniture(terrace(null),0,dine)
 const q=restaurant(null)
 stand(q.sub(-2.94,-5.203,pi*.447),28)
 stand(q.sub(1.329,-4.938,pi*.704),23)
}
export const alongHamilton={67640:corner,59693:east}
