import {Frame,unit} from './mesh.js'
import {pi,TAU,cos,sin,abs,hypot,max,min,round,tint,rng,M} from './palette.js'
import {plaster,cream,wall,cap,pitched,slope} from './clay.js'
import {vault,archedMoulding,castStone,schoolPane,ironwork,crest,adobe,timber,darkWood,iron,stone} from './mission.js'
import {bellTower} from './campanile.js'
import {mainDoor,hallDoor,campus,doorsill} from './schoolFrame.js'
import {hallFront,hallBack,hallLeft,hallRight,studyHalf,studyX,frontGate,quadGate,backDoor,entryWidth,exitWidth} from './towerStudyPlan.js'
import {swingPair,swing} from './doors.js'
import {readingWing} from './towerLibrary.js'
import {towerHall} from './towerHall.js'
import {sign,pic,textFit} from './atlas.js'
const honey=0xd19e63,rust=0x9e613b

function entryDoors(f,l){
 f.box(0,2.418,-.028,2.508,3.014,.148,darkWood,M.PLANK)
 f.arch(0,3.846,.012,2.348,1.161,0x613c2c,M.PLANK)
 for(let side of [-1,1]){
  let x=side*.588
  f.box(x,2.38,.064,1.155,2.844,.109,0x473128,M.PLANK)
  f.front(x,2.484,.124,.931,2.32,0x414f50,M.GLASS,[0,0,1,1])
  f.box(x,2.091,.133,1.037,.13,.061,0x4e352c,M.PLANK)
  if(!l)continue
  let c=0xba9359
  f.box(x,1.056,.128,1.08,.154,.025,0x916e47,M.METAL)
  for(let h of [1.7,2.025])f.pipe([side*.206,h,.133],[side*.206,h,.216],.021,c,M.METAL)
  f.pipe([side*.206,1.669,.216],[side*.206,2.066,.216],.022,c,M.METAL)
  f.front(x,2.317,.129,.12,.123,0xd9c398)
  for(let h of [1.27,3.64])f.front(x,h,.127,1.053,.029,rust)
 }
}
function pediment(q,y,w,h,l,c,accent){
 let b=q.b
 const profile=t=>t<.146?1-t*1.24:t>.823?.312*(1-(t-.823)*5.65):.81-.50*(1-cos((t-.146)/.677*pi))*.5
 let n=l?16:7
 for(let s of [-1,1]){
  for(let j=0;j<n;j++){
   let z=j/n,v=(j+1)/n
   const a=[s*w*.5*z,y+profile(z)*h,.026],p=[s*w*.5*v,y+profile(v)*h,.026]
   b.quad(q.p(a[0],y-.155,0),q.p(p[0],y-.155,0),q.p(p[0],p[1],0),q.p(a[0],a[1],0),c,M.STUCCO,[-q.v,0,q.u])
   q.beam(a,p,.098,.261,accent,M.STUCCO)
   if(l)q.beam([a[0],a[1]-.113,.07],[p[0],p[1]-.113,.07],.061,.102,accent,M.STUCCO)
  }
  const x=s*(w*.5-.076)
  q.box(x,y+.122,0,.227,.404,.297,accent,M.STUCCO)
  q.box(x,y+.316,0,.257,.087,.31,accent,M.STUCCO)
 }
}
function plateresque(q,l){
 // Deep sandstone portal with an arched transom and moulded foot blocks.
 const door=frontGate(q.b)
 swingPair(door,l,null,entryWidth,2.868,0x552d1d,0xbc9553)
 door.box(0,2.937,0,2.437,.091,.235,darkWood,M.MAPLE)
 for(let s of [-1,1])door.box(1.209*s,1.472,-.037,.113,2.979,.275,darkWood,M.MAPLE)
 door.arch(0,2.939,.011,2.353,1.151,0x523a2e,M.MAPLE)
 if(l){
  for(let i=-3;i<=3;i++)door.beam([0,2.957,.073],[1.092*sin(.452*i),2.954+1.087*cos(.452*i),.073],.042,.068,0x96613b,M.MAPLE)
  for(let r of [.416,.528,1.074])door.ring(0,2.958,.111,r,r,.051,0xb8875a,M.MAPLE,28)
 }
 let a=q.sub(0,.61)
 const col=0xd3ab79
 for(let k of [-1,1]){
  let x=k*1.466
  a.box(x,2.264,-.304,.422,2.916,.609,honey,M.STONE)
  a.box(x,.968,-.289,.589,.483,.71,honey,M.STONE)
  a.box(x,3.654,-.242,.621,.244,.721,honey,M.STONE)
  for(let j=0;j<(l?8:2);j++){
   let y=1.168+2.414*j/(l?8:2),w=l?.289:1.183
   a.box(x,y+w*.5,.023,j%2?.486:.536,w,.142,tint(col,.883+.056*cos(j*3.36)),M.STUCCO)
   if(l===2)a.disk(x,y+w*.5,.101,.084,.084,honey,M.STUCCO,8)
  }
  if(l){
   castStone(a,k*1.273,.096,1.199,3.516,.071,col,l)
   castStone(a,k*1.695,.073,1.158,3.516,.086,col,l)
  }
  for(let i=0;i<4;i++)a.box(x,3.543+i*.064,.007,.54+.053*i,.052,.276+.018*i,i%2?col:honey,M.STUCCO)
 }
 vault(a,0,3.727,0,2.495,1.414,.548,honey,l?21:9,1.152)
 archedMoulding(a,0,3.727,.107,1.222,.152,.109,col,l)
 if(l)for(let j=0;j<31;j++){
  let t=(j+.5)*pi/31
  a.ring(0,3.727,.122,1.397,1.397,.119,j%2?honey:col,M.STUCCO,2,t-.036,t+.036)
  if(l===2)a.disk(1.556*cos(t),3.727+1.556*sin(t),.126,.038,.037,stone,M.STUCCO,7)
 }
 a.box(0,5.245,-.017,3.921,.154,.428,col,M.STUCCO)
 a.box(0,5.382,-.222,4.021,.138,.914,honey,M.STONE)
 a.box(0,5.469,-.172,4.127,.088,.963,col,M.STUCCO)
}
function mainEntrance(q,l){
 q.box(0,6.8715,-.4965,4.158,5.006,.993,plaster,M.STUCCO)
 for(let s of [-1,1]){
  q.box(1.8335*s,2.654,-.4965,.491,3.428,.993,plaster,M.STUCCO,31)
  q.box(1.376*s,2.669,-.146,.424,3.399,.292,plaster,M.STUCCO)
 }
 q.box(0,4.111,-.141,2.347,.515,.282,plaster,M.STUCCO)
 q.box(0,5.44,-.958,4.025,.199,2.241,0xe8d5b5,M.STUCCO,31)
 pediment(q,9.32,3.989,1.173,l,plaster,0xc5a176)
 crest(q,0,10.057,.064,.173,l)
 plateresque(q,l)
 for(let k of [-1,1]){
  const t=q.sub(.716*k,.039)
  t.arch(0,5.53,.001,1.251,2.934,0xbd996e,M.STUCCO)
  t.arch(0,5.531,.014,1.134,2.826,0xf6ddb5,M.STUCCO)
  schoolPane(t,0,6.664,1.062,2.044,l,0x593629,2)
  archedMoulding(t,0,7.732,.127,.623,.083,.135,cream,l)
  for(let i=0;i<6;i++)q.box(1.429*k,5.728+.358*i,.108,.217+(i%2)*.12,.318,.237,i%2?cream:plaster,M.STUCCO)
  q.box(1.496*k,7.688,.117,.385,.149,.309,cream,M.STUCCO)
  if(l)castStone(q,k*1.304,.13,5.674,7.589,.061,cream,l)
 }
 castStone(q,0,.164,5.612,7.638,.102,cream,l)
 if(l)for(let j=0;j<5;j++)q.box(0,5.893+j*.35,.165,.246,.137,.21,wall,M.STUCCO)
}


// The entry seen from the curved drive at the north end. Its frontispiece
// rises beyond the ridge of a separate, lower porch and ramp.
function northPorch(f,l){
 const q=f.sub(-32.771,hallDoor,pi/2)
 q.box(0,8.289,-.575,5.374,4.32,2.506,plaster,M.STUCCO)
 pediment(q.sub(0,.678),10.445,5.398,1.099,l,plaster,adobe)
 q.box(0,10.736,-.51,2.171,.721,2.371,plaster,M.STUCCO)
 for(let i of [0,-1,1]){
  let x=i*2.576,h=i?10.841:11.659
  q.box(x,h,.733,.204,.292,.216,stone,M.STUCCO)
  q.ball(x,h+.177,.733,.166,honey,M.STONE,.167,.166,10)
  if(i===0)q.pole(x,.733,h+.226,.28,.102,honey,M.STUCCO,.012,10)
 }
 crest(q,0,9.946,.719,.383,l)
 for(let x of [-.648,.648])schoolPane(q.sub(0,.681),x,7.336,1.126,2.237,l,timber,2)
 q.box(0,5.899,-.474,5.321,1.45,2.306,plaster,M.STUCCO)
 q.box(0,2.71,-.089,18.034,5.421,.178,wall,M.STUCCO)
 entryDoors(q.sub(0,.054),l)
 q.box(0,.481,1.812,18.073,.92,4.156,0xe8d6b6,M.CONCRETE)
 let t=q.sub(0,3.874)
 // Walk-through portico, inset slot windows, rusticated jambs.
 pitched(q.sub(0,2.137),6.816,3.467,4.295,5.957,l,0xb5663f,plaster,.103,.112)
 for(let s of [-1,1]){
  q.box(s*6.065,4.049,1.906,5.429,.401,3.883,plaster,M.STUCCO)
  const a=q.sub(0,0,pi/2)
  slope(a,3.912,-6.065*s-2.717,.015,-6.065*s-2.717,4.237,6.116,5.434,1,l,0xac5835)
  let g=t.sub(s*2.513,.009)
  g.box(0,2.157,-.179,2.064,4.288,.391,plaster,M.STUCCO,31)
  for(let x of [-.283,.283]){
   g.arch(x,1.565,.028,.443,1.568,0x785641,M.STUCCO)
   g.arch(x,1.608,.04,.402,1.454,0x432e21,M.PLANK)
   g.box(x,1.661,.069,.438,.027,.066,adobe)
   for(let y of [1.874,2.068,2.921])g.box(x,y,.073,.421,.036,.045,iron,M.METAL,31)
  }
  crest(g,s*.117,3.693,.034,.17,l)
  if(s===1){
   const h=t.sub(6.129,0),r=2.33
   vault(h,0,2.107,0,4.456,1.871,.388,plaster,17,1.788)
   for(let j of [-1,1])h.box(j*2.495,2.002,-.208,.55,3.933,.388,plaster,M.STUCCO)
   ironwork(h.sub(0,-.241,0,.97),4.779,1.101,l)
   h.box(0,.556,-.192,4.979,.832,.502,plaster,M.STUCCO)
   schoolPane(q,s*6.3,2.44,1.654,2.269,l)
  }else{
   const h=t.sub(-6.163,0)
   vault(h,0,2.191,0,4.499,1.822,.382,plaster,17,1.727)
   for(let j of [-1,1])h.box(j*2.47,1.988,-.208,.54,3.962,.399,plaster,M.STUCCO)
   schoolPane(q,s*6.14,2.44,1.742,2.185,l)
   ironwork(h.sub(0,-.219,0,.972),4.842,1.01,l)
  }
  let a1=s*1.391
  t.box(a1,1.724,-.223,.299,3.372,.482,adobe,M.STUCCO)
  for(let i=0;i<7;i++)t.box(a1,1.183+.344*i,.01,.338,.323,.142,tint(honey,i%2?.93:1),M.STONE)
  castStone(t,s*1.213,.088,.977,3.301,.092,stone,l)
  t.box(s*1.344,3.212,.072,.541,.188,.29,stone,M.STONE)
 }
 vault(t,0,3.159,0,3.022,1.169,.426,plaster,l?23:11,1.167)
 archedMoulding(t,0,3.19,.104,1.243,.137,.189,honey,l)
 archedMoulding(t,0,3.19,.179,1.513,.132,.185,stone,l)
 if(l)for(let j=0;j<38;j++){
  const a=j*pi/38
  t.ring(0,3.19,.148,1.342,1.342,.175,j%2?honey:adobe,M.STUCCO,3,a+.011,a+.069)
 }
 for(let j=0;j<5;j++){
  let h=.285+j*.146
  t.box(0,(h+.129)*.5,1.997-j*.353,5.149,h-.129,.355,0xe4d4b6,M.CONCRETE)
 }
 t.box(0,.511,.195,5.149,.853,.482,0xe1cfb1,M.CONCRETE)
 for(let s of [-1,1]){
  let x=s*1.236
  t.pipe([x,1.897,-.09],[x,1.132,2.083],.022,iron,M.METAL)
  t.pipe([x,.236,2.083],[x,1.132,2.083],.022,iron,M.METAL)
  t.pipe([x,.942,-.09],[x,1.897,-.09],.022,iron,M.METAL)
 }
}
function endWing(q,l){
 q.box(0,4.242,0,7.592,8.48,14.937,plaster,M.STUCCO,31)
 pitched(q,7.592,14.937,8.438,11.552,l,0x9f593f,plaster,.269,.15)
 let t=q.sub(0,7.483)
 crest(t,0,7.483,.041,.427,l,0x9d7252)
 for(let s of [1,-1]){
  let a=s*.47
  t.arch(a,1.65,0,.528,1.841,0x553421,M.PLANK,13)
  t.arch(a,1.804,.029,.412,1.628,0x404344,M.GLASS)
  t.front(a,2.567,.038,.032,1.652,0x372820)
  t.front(a,2.503,.045,.492,.048,0x372820)
  t.box(a,1.595,.074,.644,.071,.173,cream,M.STONE)
  let g=q.sub(s*3.796,0,s<0?pi/2:-pi/2)
  t.box(s*2.87,4.485,.086,.343,7.973,.213,cream,M.STUCCO)
  g.box(0,8.286,.058,14.915,.233,.253,cream,M.STUCCO)
  for(let k of (s<0?[.143,1.528,2.913,4.298,5.683]:[-6,-4.54,-3.08,-1.62,-.16,1.3,2.76,4.22,5.68])){
   schoolPane(g,k,6.426,1.163,2.337,l)
   schoolPane(g,k,2.794,1.113,2.191,l)
  }
  if(l){
   t.pipe([s*2.795,.349,.212],[s*2.795,8.353,.212],.047,0xb39671,M.METAL)
   t.pipe([s*2.795,.349,.212],[s*2.795,.323,.427],.05,0xb39671,M.METAL)
  }
 }
 if(l)archedMoulding(t,0,5.515,.174,2.727,.281,.169,cream,l)
}
function southWindows(q,l){
 // Elevation from the central quad, facing the long stair. The two
 // projecting gables have different widths, vents and window rhythms.
 let f=q.sub(0,-12.99,pi)
 const row=(x,n,pitch,upper=true,lower=true,width=1.151)=>{
  for(let i=0;i<n;i++){
   if(upper)schoolPane(f,x+pitch*i,6.462,width,2.358,l)
   if(lower)schoolPane(f,x+pitch*i,2.835,width,2.294,l)
  }
 }
 row(-31.104,5,1.439)
 row(-18.361,4,1.483,true,false)
 row(-17.974,2,1.621,false,true)
 row(-11.481,4,1.624,true,false)
 row(-11.571,5,1.325,false,true,.998)
 row(-3.993,4,1.473,true,false)
 row(-.563,3,1.038,false,true,.832)
 row(12.61,4,1.448)
 const s=quadGate(f.b)
 swing(s,l,null,exitWidth,2.436,0x284033,0xb79761,-1)
 for(let k of [-1,1])s.box(.735*k,1.711,-.168,.232,3.454,.223,plaster,M.STUCCO)
 s.box(0,2.952,-.167,1.246,.932,.221,plaster,M.STUCCO)
 s.box(0,2.729,0,1.309,.507,.136,0x523426,M.MAPLE)
 s.front(0,2.738,.075,1.173,.354,0x404843,M.GLASS)
 for(let x of [-.372,-.176,0,.176,.372])s.box(x,2.737,.079,.024,.354,.036,0x53392f,M.MAPLE)
 for(let x of [-12.375,-5.391,2.167]){
  f.pipe([x,.676,.146],[x,8.432,.146],.056,0xdfc8a5,M.METAL)
 }
 for(let [x,w,z,h] of [[-21.745,4.473,1.534,11.728],[7.036,9.261,1.287,11.475]]){
  let a=f.sub(x,z),r=a.sub(0,-3.935)
  a.box(0,4.283,-z*.5,w,8.544,z+.001,plaster,M.STUCCO,31)
  pitched(r,w,7.871,8.419,h,l,0xac5834,plaster,.149,.177)
  if(x<0){
   for(let v of [-.794,0,.794]){
    a.arch(v,8.475,0,.573,1.795,0x533f2f,M.STUCCO)
    if(l){
     for(let j=0;j<10;j++)a.front(v,8.561+j*.155,.03,.577,.039,honey)
     for(let j=-1;j<2;j++)a.front(v+j*.157,9.257,.031,.027,1.57,honey)
    }
   }
   schoolPane(a,0,5.667,1.887,2.321,l,timber,3,4)
   a.arch(0,6.854,.011,1.977,1.017,0x4e3829,M.PLANK)
   a.arch(0,6.882,.027,1.804,.898,0x475862,M.GLASS)
   for(let k=-3;k<4;k++)a.beam([0,6.909,.067],[.91*sin(.461*k),6.914+.91*cos(.461*k),.067],.037,.058,darkWood,M.PLANK)
   schoolPane(a,0,2.297,.916,1.264,l)
  }else{
   for(let i=-1.5;i<2;i++)schoolPane(a,i*1.751,6.501,1.302,2.182,l)
   for(let i=-2;i<=2;i++)schoolPane(a,i*1.349,2.786,1.008,2.232,l)
   crest(a,0,9.238,.023,.414,l)
  }
 }
}


export function tower(b,l){
 const f=campus(b)
 const lintel=4.368
 // Leave the ground floor routes open across the full width of each jamb.
 const block=(u,v,U,V,col=plaster,y=0,h=lintel)=>f.box((u+U)/2,(y+h)/2,(v+V)/2,U-u,h-y,V-v,col,M.STUCCO,31)
 f.box(.046,6.4375,-6.815,65.638,4.139,12.35,plaster,M.STUCCO)
 block(-32.773,hallBack,hallLeft,hallFront)
 block(hallRight,hallBack,32.865,hallFront)
 block(-32.773,-12.99,backDoor-.851,hallBack)
 block(backDoor+.851,-12.99,32.865,hallBack)
 block(-32.773,hallFront,studyX-studyHalf,-.64)
 block(studyX+studyHalf,hallFront,mainDoor-1.588,-.64)
 block(mainDoor+1.588,hallFront,32.865,-.64)
 pitched(f.sub(3.103,-6.815,pi/2),12.35,59.546,8.462,12.923,l,0xae5d41,plaster,.491,.172)
 // Cross hip and separate 12/8 wing rising over the entrance at the north.
 block(-32.781,-12.983,-19.655,6.97,plaster,lintel,8.68)
 block(-32.781,-12.983,-19.655,hallBack)
 block(-32.781,hallFront,-19.655,6.97)
 pitched(f.sub(-26.218,-3.01),13.126,19.96,8.686,13.774,l,0xaa5334,plaster,.315,.079)
 let left=f.sub(-26.218,6.97)
 for(let x of [-4.629,-3.113,-1.599,1.599,3.113,4.629])for(let y of [2.826,6.568])schoolPane(left,x,y,1.192,2.202,l)
 for(let v of [1.13,2.981,4.859])for(let h of [2.894,6.416])schoolPane(f.sub(-19.655,v,-pi/2),0,h,1.09,2.175,l)
 block(-19.862,-20.013,-18.967,6.921,wall,lintel,7.459)
 block(-19.862,-20.013,-18.967,hallBack,wall)
 block(-19.862,hallFront,-18.967,6.921,wall)
 // Continuous roof above the old assembly wing. It extends down to the
 // first storey at the front, where it meets the bell tower.
 readingWing(f,l)
 towerHall(f.sub(0,0,0,doorsill),l)
 endWing(f.sub(29.115,1.257),l)
 bellTower(f,l)
 const main=f.sub(0,-.638)
 main.box(5.133,8.171,.093,40.35,.204,.287,cream,M.STUCCO)
 main.box(5.133,8.307,.223,40.36,.077,.334,0xc79a69,M.STONE)
 for(let x of [-1.438,10.134,16.113,22.042]){
  schoolPane(main,x,6.473,1.543,2.27,l,timber)
  schoolPane(main,x,2.827,1.522,2.216,l,timber)
 }
 mainEntrance(f.sub(mainDoor,.353),l)
 northPorch(f,l)
 southWindows(f,l)
}
