// 1090 Emerson. The porch is set into the eastern hip. Two sets
// of solar modules sit on the rear slopes around the skylights.
import {Frame} from './mesh.js'
import {M,pi,cos,sin,max,rng,tint} from './palette.js'
import {sash,spindles} from './carpentry.js'
import {hipped,sconce,course,downspout,transomDoor,stairRun} from './woodwork.js'
import {shell,barge,cedarFence,clipped} from './lincolnDetails.js'
import {strapLeaves} from './straps.js'
import {bush,pots,greens,gardenTree} from './garden.js'
import {sign} from './atlas.js'

const pearl=0xf5efdc,cream=0xe3dbbb,plinth=0x988576,lap=0xd2c391,fascia=0x756659,roof=0x897566
const pecan=0x915539,soot=0x372f2c,walnut=0x603624,oxide=0x904e35
const slate=0x495a56,bottle=0x42503d,tin=0x95928c,lead=0x444345
export const hipHomes={67225:house,67222:carriage}

// Pitched glazing. In these frames local +z points toward the
// eave and y is the height on the fitted plane under the centre.
function panel(f,l,y,s,sky=false){
 let w=sky?.455:.48,d=sky?.596:.795,h=sky?.171:.119
 let p=(x,z,u=0)=>f.p(x,y+h+u-s*z,z)
 let A=p(-w,d),B=p(w,d),C=p(w,-d),D=p(-w,-d)
 f.b.quad(A,B,C,D,sky?0xb4beb8:0x303343,sky?M.GLASS:M.METAL)
 if(!l)return
 const v=sky?.058:.021,rail=sky?tin:0x504f50
 for(let sign of [-1,1]){
  let x=w*sign,z=d*sign
  f.beam([-w,y+h-s*z,z],[w,y+h-s*z,z],v,v,rail,M.METAL)
  f.beam([x,y+h+s*d,-d],[x,y+h-s*d,d],v,v,rail,M.METAL)
  if(sky){
   f.b.quad(p(-w,z,-h-.024),p(w,z,-h-.024),p(w,z),p(-w,z),fascia,M.METAL)
   f.b.quad(p(x,d,-h-.024),p(x,-d,-h-.024),p(x,-d),p(x,d),fascia,M.METAL)
  }else if(l===2){
   f.pole(.319*sign,.315*sign,y-s*.315*sign-.054,.163,.026,lead,M.METAL,.019,5)
  }
 }
 if(l!==2||sky)return
 // Two halves of each module, with a barely visible collector grid.
 for(let i=-2;i<3;i++){
  let x=.163*i
  f.b.quad(p(x-.003,d,.004),p(x+.003,d,.004),p(x+.003,-d,.004),p(x-.003,-d,.004),0x595967,M.METAL)
 }
 for(let i=-4;i<5;i++){
  let z=.162*i
  f.b.quad(p(-w,z+.003,.004),p(w,z+.003,.004),p(w,z-.003,.004),p(-w,z-.003,.004),i?0x5a5966:0x85858d,M.METAL)
 }
}
function systems(f,l){
 // The rear row skips the slim shaft of both roof lights, then
 // steps down by one panel on either side toward the ridge.
 for(let [x,rows] of [[-32.199,[-4,-3,-2,-1,1,2,3,4]],[-30.485,[-2,-1,1,2]]]){
  // Row coordinates are widths across the end hip. Keep the
  // portrait axis pointing downhill from the apex near -26.66.
  for(let j of rows){
   const z=810.795+j*1.006
   panel(f.sub(x+.507,z,pi*.5),l,8.877+.562*(x+.507+23)+.003*(z-811),.562)
  }
  panel(f.sub(x+.507,810.795,pi*.5),l,8.877+.562*(x+.507+23),.562,true)
 }
 for(let [z,n] of [[816.151,8],[814.446,6],[812.734,2]]){
  for(let j=0;j<n;j++){
   let x=-26.664+(j-n/2+.5)*1.02
   panel(f.sub(x,z),l,6.679-.571*(z-811)-.003*(x+23),.571)
  }
 }
 if(!l)return
 for(let [x,z] of [[-20.131,812.661],[-21.649,812.661],[-17.887,812.64]])
  panel(f.sub(x,z),l,5.371-.558*(z-811),.558,true)
 for(let [x,z,y] of [[-20.2,806.323,4.337],[-16.163,806.061,4.167],[-25.081,807.199,4.819],[-28.546,809.27,5.69]]){
  f.pole(x,z,y-.181,.517,.075,tin,M.METAL,.075,9)
  f.pole(x,z,y+.265,.072,.148,lead,M.METAL,.067,9)
  f.pole(x,z,y+.348,.043,.13,tin,M.METAL,.043,10)
 }
}

function porch(q,l){
 const deck=.733
 q.box(0,.38,.885,3.597,.698,1.835,cream,M.CLAP)
 q.box(0,deck-.043,.89,3.675,.083,1.882,0xa28369,M.PLANK)
 q.box(0,2.994,.94,3.566,.103,1.876,tint(pearl,.838),M.PLANK)
 q.box(0,3.212,.862,3.552,.394,1.735,cream,M.CLAP)
 q.box(0,3.052,1.798,3.544,.065,.212,pearl,M.PLANK)
 q.box(0,2.93,1.743,3.559,.214,.221,pearl,M.PLANK)
 q.box(-1.635,2.91,.889,.202,.211,1.775,pearl,M.PLANK)
 const door=q.sub(.195,.022)
 transomDoor(door,0,deck,walnut,pearl,l,4)
 for(let x of [-.703,.703])sash(door,x,1.942,.043,.241,1.441,1,pearl,l,-2)
 const stairs=door.sub(0,1.799)
 stairRun(stairs,1.749,.726,4,.286,0x94604a,pearl,l,false,false)
 for(let x of [-1.648,-.858,1.249]){
  q.box(x,1.787,1.739,.169,2.13,.174,pearl,M.PLANK)
  if(l){
   q.box(x,2.784,1.739,.291,.116,.294,pearl,M.PLANK)
   q.box(x,1.137,1.739,.284,.869,.269,cream,M.CLAP)
   q.box(x,1.61,1.739,.342,.093,.331,pearl,M.PLANK)
   q.box(x,.792,1.739,.306,.133,.303,pearl,M.PLANK)
  }
 }
 if(!l)return
 spindles(q,-1.261,1.741,deck,.674,.923,pearl,l,false)
 spindles(q.sub(-1.641,.838,pi*.5),0,0,deck,1.609,.923,pearl,l,false)
 for(let k of [-1,1]){
  let x=k*.976
  stairs.box(x,.556,.992,.121,.979,.116,pearl,M.PLANK)
  stairs.box(x,1.063,.992,.176,.047,.173,pearl,M.PLANK)
  stairs.beam([x,1.058,.979],[x,1.564,-.045],.073,.102,pearl,M.PLANK)
  stairs.beam([x,.313,1.024],[x,.824,-.05],.088,.066,pearl,M.PLANK)
  for(let j=0;j<6;j++)stairs.box(x,1.136-j*.086,.087+j*.163,.042,.684,.041,pearl,M.PLANK)
 }
 q.box(-1.191,1.723,.128,.359,.273,.175,slate,M.METAL)
 q.box(-1.191,1.87,.132,.391,.054,.213,tint(slate,.93),M.METAL)
 sconce(q,-1.198,2.301,.054,l)
 q.box(.17,2.903,1.866,.588,.163,.031,bottle,M.PLANK)
 sign(q,.17,2.903,1.885,.51,.134,'1090',pearl,'Serif',560,6)
 for(let i=0;i<10;i++)q.box(0,.732,.094+i*.181,3.533,.008,.177,tint(pecan,.94+i%3*.085),M.PLANK)
 pots(q,-1.195,1.139,rng(10901),l,.825,0xe4a137,.733)
}

function house(b,row,l,nav){
 const f=new Frame(b)
 grounds(f,l,nav)
 if(nav){
  nav.rect(f,-14.694,812.444,1.812,3.553,.03)
  nav.rect(f,-13.242,812.199,1.175,2.074,.02)
  nav.rect(f,-33.114,814.029,1.624,5.006,.051)
  return
 }
 const [back,garden,west,wing,front,cheek,main,north]=shell(b,67225,l,lap,pearl,roof,.617,M.CLAP,M.ROOF,plinth)
 porch(front,l)
 sash(main,0,1.946,.012,2.697,1.58,3,pearl,l,3,0x8e9582)
 for(let x of [-1.936,1.936])sash(main,x,1.993,.012,.693,1.487,1,pearl,l,3,0x8e9582)
 sash(wing,.231,1.954,.013,2.198,1.464,3,pearl,l,3)
 sash(west,-.267,2.232,.013,.975,.816,1,pearl,l,1)
 for(let x of [-3.156,1.648,4.333])sash(garden,x,1.958,.013,x>4?.864:1.719,1.446,x>4?1:2,pearl,l,3)
 for(let x of [-6.697,-3.626,.628,4.224,7.267])sash(north,x,2.046,.013,x< -5?.799:1.476,1.191,x< -5?1:2,pearl,l,1)
 sash(back,-3.517,1.918,.016,1.81,1.625,2,pearl,l,3)
 sash(back,2.519,1.915,.016,3.397,2.171,4,pearl,l,-3,0x9aa39c,false)
 if(l){
  for(let [q,w] of [[back,11.545],[garden,11.31],[wing,5.453],[main,5.614],[north,18.584]]){
   for(let k of [-1,1])q.box((w/2-.061)*k,1.921,.05,.146,2.627,.105,pearl,M.PLANK)
   q.box(0,2.972,.076,w+.026,.143,.151,pearl,M.PLANK)
   course(q,0,.001,w,.696,2.886,lap,l)
  }
  downspout(main,2.653,.115,3.193,cream,l,.637)
  downspout(back,-5.236,.133,3.198,cream,l,.583)
  downspout(wing,-2.583,.123,3.204,cream,l,.506)
  for(let x of [-2.146,2.152])main.front(x,.387,.014,.721,.213,0x544337,M.MATTE)
  back.box(2.464,.478,.718,4.876,.621,1.588,pecan,M.PLANK)
  back.box(2.464,.802,.748,4.944,.075,1.612,0xb2825c,M.PLANK)
  spindles(back,1.512,1.448,.846,2.914,.958,pearl,l,false)
  spindles(back.sub(.137,.718,-pi*.5),0,0,.836,1.389,.964,pearl,l,false)
  stairRun(back.sub(3.967,1.548),1.547,.829,4,.29,0xa76642,pearl,l,false,false)
 }
 // A low hipped dormer interrupts the middle of the east slope.
 const eye=f.sub(-14.219,809.478,-pi*.5)
 eye.box(0,4.171,-1.235,2.134,1.236,2.47,lap,M.CLAP)
 hipped(eye.sub(0,-1.908),2.736,4.927,4.842,5.517,roof,pearl,l,.462)
 sash(eye,0,4.314,.012,1.611,.52,3,pearl,l,0)
 systems(f,l)
}


function carriage(b,row,l,nav){
 if(nav)return
 const [front,yard,side,north]=shell(b,67222,l,cream,pearl,0x655b57,.252,M.CLAP)
 let q=front
 for(let k of [-1,1]){
  q.box(k*1.136,1.194,.042,2.257,2.163,.129,cream,M.PLANK)
  q.box(k*2.319,1.283,.095,.127,2.37,.157,pearl,M.PLANK)
  if(!l)continue
  for(let j=0;j<4;j++){
   let x=k*(.283+j*.565)
   q.front(x,1.945,.117,.493,.406,0x586362,M.WINDOW)
   for(let n=0;n<3;n++){
    let y=.444+n*.494
    q.front(x,y,.116,.449,.372,0xcdbfad,M.PLANK)
    q.box(x,y-.202,.118,.474,.036,.047,pearl,M.PLANK)
   }
   if(j||k===1)q.box(j?x-k*.269:0,1.209,.121,.045,2.022,.042,pearl,M.PLANK)
  }
  q.box(k*1.134,1.709,.134,2.226,.073,.047,pearl,M.PLANK)
  q.box(k*.148,1.114,.16,.052,.294,.082,lead,M.METAL)
 }
 q.box(0,2.343,.09,4.841,.171,.182,pearl,M.PLANK)
 barge(q.sub(0,.373),5.917,2.469,1.274,cream,l)
 sash(yard,-.697,1.686,.014,1.272,.823,2,pearl,l,2)
 side.box(1.219,1.225,.021,.915,2.091,.126,0x9e917f,M.PLANK)
 side.front(1.219,1.761,.094,.706,.693,0x737970,M.WINDOW)
 q.flat(0,.122,1.282,4.778,2.549,0xafa292,M.CONCRETE)
 if(l){
  for(let s of [-1,1])sconce(q,2.489*s,2.049,.059,l)
  for(let i=0;i<9;i++)q.front((i-4)*.084,2.931,.012,.053,.334,soot)
  downspout(yard,2.445,.024,2.478,fascia,l,.354)
 }
}

// Seen through the slim pickets at the back of the lot.
function ring(f,l){
 const count=l===2?48:24,side=0x1c4a8b,iron=0x343740,cord=0x282a32
 const at=(a,h,r=1.96)=>[r*cos(a),h,r*sin(a)]
 for(let i=0;i<count;i++){
  const a=2*pi*i/count,t=2*pi*(i+1)/count
  f.b.tri(f.p(0,.829,0),f.p(...at(t,.859)),f.p(...at(a,.859)),0x353239,M.FABRIC,[0,1,0])
  f.pipe(at(a,.851),at(t,.851),.101,side,M.FABRIC,.101,6)
  if(!l)continue
  f.pipe(at(a,2.657),at(t,2.657),.017,cord,M.FABRIC,.017,4)
  if(i%(count/8)===0){
   f.pipe(at(a,.169),at(a+.011,2.655),.028,iron,M.METAL,.02,6)
   f.pipe(at(a,.84),at(a,2.411),.042,tint(side,.821),M.FABRIC,.04,6)
   f.pipe(at(a,.156),at(a+.36,.156),.026,tin,M.METAL,.026,5)
   f.pipe(at(a+.36,.156),at(a+.36,.843),.026,tin,M.METAL,.026,5)
  }
  if(l===2){
   // Represent the reinforced seams. The fine netting itself is
   // smaller than a pixel from the lane and aliases under motion.
   if(i%6===3){
    f.pipe(at(a,.901,1.88),at(t,1.616,1.936),.009,cord,M.FABRIC,.01,4,false)
    f.pipe(at(t,1.616,1.936),at(a,2.657),.009,cord,M.FABRIC,.01,4,false)
   }
   for(let y of [1.614,2.491])f.pipe(at(a,y),at(t,y),.005,cord,M.FABRIC,.005,3,false)
  }
 }
}

function grounds(f,l,nav){
 cedarFence(f.sub(-21.454,804.258),23.85,1.692,l,nav,0x97735a,.088)
 cedarFence(f.sub(-11.699,814.781,-pi*.5),3.734,1.839,l,nav,0x927257,.167)
 cedarFence(f.sub(-12.501,816.651),1.68,1.749,l,nav,0x917356,.163)
 cedarFence(f.sub(-16.884,816.633),2.674,1.711,l,nav,0x8f6f50,.115)
 cedarFence(f.sub(-33.781,804.216),1.926,1.716,l,nav,0x926d56,.138)
 clipped(f,l,nav,[[-33.21,818.061,-22.68,818.319,2.416,1.214,0x65773c],[-20.529,817.985,-15.752,818.424,2.661,1.313,0x5b713d]])
 if(nav){
  nav.disc(-37.713,813.913,2.054)
  nav.disc(-10.464,807.129,.133)
  nav.rect(f,-40.583,814.964,.11,8.942,.046)
  nav.rect(f,-10.376,805.292,1.151,1.052,.043)
  return
 }
 ring(f.sub(-37.713,813.913),l)
 const r=rng(67225)
 let gate=f.sub(-40.583,814.964,pi*.5)
 for(let y of [.341,.784])gate.box(0,y,0,8.971,.083,.094,pearl,M.PLANK)
 for(let i=0;i<57;i++){
  let x=(i-28)*.157
  gate.box(x,.578,.064,.09,.936,.061,pearl,M.PLANK)
  if(l)gate.pole(x,.064,1.038,.073,.051,pearl,M.PLANK,.008,4)
 }
 for(let i=0;i<5;i++){
  let x=(i-2)*2.212
  gate.box(x,.663,-.041,.132,1.157,.129,pearl,M.PLANK)
  gate.box(x,1.251,-.041,.179,.053,.174,pearl,M.PLANK)
 }
 // A short path runs to the indented porch. Lower planting wraps
 // around the edge of the two trees, leaving the steps open.
 f.flat(-10.391,.119,812.24,3.694,1.646,0xb18c76,M.BRICKWALK)
 f.flat(-10.969,.1185,807.906,4.91,6.667,0x8d6b4a,M.SOIL)
 f.flat(-12.024,.1181,815.229,6.314,3.412,0x805c44,M.SOIL)
 gardenTree(f,-10.464,807.129,3.987,1.769,0x5c7038,1090.1,l)
 if(!l)return
 for(let j=0;j<12;j++){
  let x=-9.324-j*.293
  bush(f,x,.116,805.218+r.b(-.457,.415),r.b(.433,.656),r.b(.753,1.561),r.pick(greens),r,l,j%4?0:0xecdfa4)
 }
 for(let x of [-12.931,-12.098,-11.196])bush(f,x,.112,810.462,.573,.834,0x496036,r,l)
 for(let j=0;j<9;j++){
  let x=-9.061-.544*j,z=813.559+max(0,2-j)*.406
  bush(f,x,.113,z,r.b(.473,.773),r.b(.56,1.415),r.pick(greens),r,l,j%3?0:0xcca48d)
 }
 for(let j=0;j<10;j++){
  const x=-8.717-j*.365
  f.box(x,.143,813.081,.362,.044,.115,oxide,M.BRICK)
  f.box(x,.143,811.397,.362,.044,.115,oxide,M.BRICK)
 }
 for(let j=0;j<12;j++){
  let x=-9.316+r.b(-.273,.119),z=806.038+j*.414
  bush(f,x,.116,z,r.b(.282,.49),r.b(.314,.787),r.pick(greens),r,l,j%5?0:0xe3c895)
 }
 if(l!==2)return
 for(let j=0;j<46;j++){
  let x=r.b(-13.189,-9.314),z=r.b(806.348,811.038)
  strapLeaves(f,x,.117,z,r.b(.264,.536),r.b(.48,.919),r.pick(greens),r)
 }
}

