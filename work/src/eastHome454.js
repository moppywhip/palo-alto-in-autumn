// Palo Alto Orthodontics at 454 Forest. The low roof extends along
// Downing Lane behind the street trees, beside the slanting parking spaces.
import {Frame} from './mesh.js'
import {M,pi,cos,sin,rng,tint} from './palette.js'
import {glazing,entry,counter,tablet} from './display.js'
import {sign} from './atlas.js'
import {letters} from './eastMasonry.js'
import {border,skin,pair} from './eastHomeParts.js'
import {cooler,slider} from './eastHomeModern.js'
import {bush,tuft} from './garden.js'
import {specs} from './motors.js'

const h=pi/2,teal=0x245f5c,iron=0x49433d,light=0xe6e6de,honey=0xc49a57
const brick=0x994e3e,terra=0x8a4538,tan=0xcbb18b,granite=0xbcb1a6
const blue=0x6c979f,frost=0x8fb3bf,ash=0xaaa094,white=0xf8edd9
const roof=0x666451,foam=0xd5cdbb,smoke=0x5e5750,black=0x352f2e
const x0=442.128,x1=451.489,z0=292.774,z1=332.681
export function install454(data){
 // A tall date palm in the next garden frames the end of the lot.
 const palm=data.t.find(t=>t[0]===456&&t[1]===339)
 if(palm){
  palm[2]=palm[8][0]=7
  palm[4]=4.412
  palm[5]=.898
  palm[9]='Phoenix canariensis'
 }
}
export const downingCars=[
 [439.323,296.917,-h+.017,0,0xbdbbb3,.151],
 [454.641,300.902,-.624,1,0x2b3340,.151],
 [454.713,304.486,pi-.615,0,0xecebe0,.151],
 [454.747,314.879,-.583,1,0xa8afb3,.151],
 [454.723,318.337,-.611,2,0x644334,.151],
 [454.803,321.742,-.628,6,0x303837,.151],
 [454.665,328.689,pi-.597,1,0xe4e1dc,.151],
 [466.359,294.609,.617,6,0xe8e6e0,.151],
 [466.373,298.416,.623,2,0x393334,.151],
 [466.177,302.159,pi+.599,0,0xd3d0cb,.151],
 [466.315,305.866,pi+.613,4,0x282927,.151],
 [465.734,318.388,h+.018,1,0x2c2624,.147],
 [468.471,318.433,h-.014,6,0xc0bbb4,.147],
 [471.242,318.294,h+.021,0,0x787773,.147],
 [474.053,318.248,-h-.012,2,0x434442,.147],
 [465.849,329.846,-h+.014,2,0x303b42,.147],
 [474.151,329.751,h+.023,1,0xf2efdc,.147],
 [476.943,329.824,h-.016,3,0x8b2532,.147]
]
export function downingLots(b,id,l,nav){
 const f=new Frame(b),west=id===51750,south=id===51746
 const fronts=[[454.7,300.923,-.622,3.472,9,-1],[466.262,294.624,.623,3.765,5,1],[465.742,318.31,h,2.783,5,-1],[465.813,329.838,h,2.776,5,1]]
 const bays=west?fronts.slice(0,1):south?fronts.slice(2):fronts.slice(1,2)
 if(nav){
  for(let [x,z,a,k] of downingCars){
   if(west!==(x<459)||(!west&&south!==(z>315)))continue
   let [L,W]=specs[k]
   nav.rect(f.sub(x,z,a),0,0,L-.124,W-.064,.093)
  }
  if(west)return
  if(!south)nav.rect(f,469.525,306.599,.192,18.041,.054)
  if(south)nav.rect(f,471.537,313.678,16.434,.177,.044)
  return
 }
 const road=0x746e68,mark=0xe8e4d5
 // The public lane meets both lots flush. Keep its middle clear.
 if(west){
  f.flat(454.391,.144,313.24,5.981,41.353,0x6a6761,M.ROAD)
  f.flat(452.226,.161,296.482,1.43,7.6,granite,M.CONCRETE)
  f.flat(459.642,.143,313.264,4.626,41.383,0x74706a,M.ROAD)
 }else if(!south){
  f.flat(465.956,.145,302.091,8.017,19.042,road,M.ROAD)
  f.flat(462.169,.144,312.833,4.367,7.001,road,M.ROAD)
 }else f.flat(470.551,.139,324.784,17.27,22.119,road,M.ROAD)
 if(west){
  f.flat(459.546,.147,290.917,5.267,3.749,0xb3ada2,M.CONCRETE)
  f.flat(459.784,.152,291.871,.014,1.869,smoke)
 }
 for(let [x,z,a,p,n,s] of bays){
  for(let i=0;i<=n;i++){
   const side=a===h,d=side?4.796:5.924
   const q=f.sub(side?x+(i-.5)*p:x,side?z:z+(i-.5)*p,a)
   q.flat(0,.165,0,d,.079,mark)
   if(!l||i===n)continue
   const g=f.sub(side?x+i*p:x,side?z:z+i*p,a)
   g.box(s*2.301,.23,0,.164,.137,1.484,0xb9ada0,M.CONCRETE,31)
   if(l===2)for(let t of pair)g.pole(s*2.31,t*.58,.298,.016,.022,iron,M.METAL)
  }
 }
 if(!west&&!south){
  f.box(469.525,.217,306.599,.164,.124,18.041,granite,M.CONCRETE,31)
  border(f.sub(470.677,303.777,h),l,17.731,1.201,1.152,0x496038,0,454,true)
  return
 }
 if(south){
  f.box(471.537,.198,313.678,16.434,.152,.167,granite,M.CONCRETE,31)
  f.box(471.68,.219,320.722,13.033,.175,.147,granite,M.CONCRETE,31)
  border(f.sub(471.488,314.58),l,15.944,1.306,.927,0x586d42,0xf4b38e,822)
  return
 }
 const q=f.sub(454.748,295.418,-.622)
 q.flat(.132,.167,0,5.352,.087,mark)
 for(let i=-3;i<=3;i++){
  const a=f.sub(454.574+.581*i,297.334-.428*i,.758)
  a.flat(0,.167,0,1.998,.087,mark)
 }
 // The reserved bay and side curb in the survey.
 f.flat(455.233,.162,294.518,.988,.989,0x315e8c)
 if(l){
  const R=rng(453.664)
  for(let j=0;j<6;j++)bush(f,454.299+.474*j,.133,292.696,.392,R.b(.38,.655),0x475a41,R,l)
  for(let j=0;j<5;j++)tuft(f,452.876,.134,293.047+.498*j,.663,.499,0x4e6433,R)
  f.pole(452.871,294.526,.157,1.638,.023,iron,M.METAL)
  f.box(452.872,1.657,294.526,.056,.487,.344,light,M.METAL)
  const g=f.sub(452.914,294.527,-h)
  g.front(0,1.672,.008,.289,.432,0x265482)
  g.disk(-.037,1.826,.016,.039,.039,light)
  g.ring(.009,1.675,.021,.064,.064,.019,light,M.PLA,9,.03,2*pi)
  g.box(-.011,1.734,.019,.021,.132,.017,light)
  sign(g,0,1.523,.029,.229,.066,'ONLY',white,'Narrow',720,1)
 }
}
// Warm white, light oak, two rounded seats, moss medallions and the
// parallel battens above the reception desk, after the practice gallery.
function reception(q,l){
 q.box(0,.126,-4.629,7.579,.093,9.32,0xd5bd9f,M.MAPLE,31)
 q.box(0,3.167,-4.637,7.622,.311,9.306,light,M.STUCCO)
 q.box(0,1.678,-8.171,7.61,3.073,.131,0xd1c6b6,M.STUCCO)
 q.box(3.372,1.671,-2.449,.134,3.049,4.907,light,M.STUCCO)
 q.box(-3.272,1.689,-4.628,.143,3.111,9.249,light,M.STUCCO)
 q.box(2.376,.451,-.148,2.363,.613,.119,frost,M.GLASS)
 q.box(-2.007,.437,-.138,3.336,.578,.157,frost,M.GLASS)
 entry(q,.519,-.037,1.224,2.939,light,l,454,false,2.332,.17)
 for(let [x,w,n] of [[-1.884,3.542,3],[2.369,2.457,2]]){
  glazing(q,x,w,.81,2.94,n,light,l,-.027,2.335,.062,.61)
  q.box(x,.782,-.031,w,.087,.093,light,M.METAL)
  q.front(x,2.489,-.211,w-.055,.976,0xc6c4b7,M.BLINDS)
 }
 const back=q.sub(.376,-8.08)
 back.box(.856,1.208,.063,1.419,2.147,.077,0xcda464,M.PLANK,31)
 letters(back,-.761,1.976,.113,1.524,.253,'palo alto',teal,'Fraunces',636,2)
 sign(back,-.693,1.746,.182,1.175,.108,'ORTHODONTICS',black,'Sans',592,5,true)
 q.box(3.298,.342,-2.27,.571,.359,4.331,0xbe9767,M.PLANK,31)
 q.box(3.264,.572,-2.26,.639,.168,4.315,0xd3cabc,M.FABRIC,31)
 q.box(3.349,.748,-2.291,.239,.418,4.303,0xc5bdae,M.FABRIC,31)
 const moss=q.sub(3.303,-2.661,h)
 for(let [u,r] of [[-1.095,.377],[0,.547],[1.022,.377]]){
  moss.disk(u,1.846,.038,r,r,0x345031,M.MOSS,19)
  if(l===2){
   const R=rng(456.66+u)
   for(let i=0;i<20;i++){
    let theta=2.391*i,d=r*R.b(.195,.832)
    moss.ball(u+cos(theta)*d,1.843+sin(theta)*d,.052,r*.183,R.pick([0x3c642c,0x6a8b39,0x27512f,0x809f5a]),M.MOSS,r*.163,.062,5)
   }
  }
 }
 if(l)sign(moss,0,1.83,.14,.854,.327,'Smile',light,'Script',519,1,true)
 for(let [x,z,r,c] of [[1.705,-2.697,.362,0x458c90],[1.288,-4.307,.507,0xb9aa93]]){
  q.pole(x,z,.174,.346,r*.934,c,M.FABRIC,r,l?18:9)
  q.pole(x,z,.52,.065,r,c,M.FABRIC,r*.885,l?18:9)
 }
 const desk=q.sub(-1.684,-3.335,-h)
 counter(desk,2.91,1.314,.779,white,light,M.STUCCO,.176)
 desk.box(0,1.197,.001,2.914,.388,.673,white,M.STUCCO)
 desk.box(.011,.754,.399,2.872,.387,.086,0xf6efe1,M.STUCCO)
 for(let y of [.516,.991])desk.box(0,y,.387,2.833,.052,.069,honey,M.PLANK)
 if(!l)return
 for(let x=0;x<19;x++){
  let z=-1.067-x*.25
  q.box(-1.826,2.945,z,3.218,.094,.127,0xc79e65,M.MAPLE,47)
  if(x%4===2)q.box(-1.868,2.894,z,2.776,.019,.039,0xffe3ac,M.GLOW)
 }
 for(let z of [-1.337,-2.65,-3.974,-5.193]){
  q.pole(2.235,z,2.869,.164,.068,black,M.METAL)
  q.pole(2.235,z,2.852,.015,.052,0xffeac9,M.GLOW)
 }
 for(let i=-2;i<=2;i++){
  let y=2.267+.136*cos(i*2.813),a=i*.458
  desk.pole(a,.115,y,2.917-y,.006,honey,M.METAL)
  desk.ball(a,y,.115,.093,0xffe6af,M.GLOW,.094,.091,8)
 }
 tablet(desk,.22,-.217,1.276,l)
 tablet(desk,-.596,-.217,1.271,l)
 for(let z of [-.501,-1.013])chair454(q.sub(2.754,z,-h))
}
function chair454(q){
 q.box(0,.529,0,.417,.044,.366,honey,M.MAPLE)
 q.box(0,.754,-.122,.425,.383,.064,honey,M.MAPLE)
 for(let s of pair)for(let t of pair)q.beam([s*.148,.512,t*.156],[s*.208,.171,t*.193],.026,.029,ash,M.METAL)
}


export function orthodontics(b,r,l,nav){
 const f=new Frame(b)
 downingLots(b,r[0],l,nav)
 if(nav)return
 const north=f.sub(446.814,z0,pi)
 const west=f.sub(x0,312.711,h)
 const v=(x,z,X,Z,t,c,m=M.STUCCO)=>skin(f,(x+X)*.5,(z+Z)*.5,X-x,Z-z,.014,t,c,m)
 v(442.195,300.101,451.248,z1,3.379,brick)
 v(x0,z0,442.388,z1,3.401,tan,M.SPLITFACE)
 v(442.321,z0,443.031,300.288,3.335,brick)
 v(446.387,z0,451.443,293.256,3.374,brick)
 v(451.302,293.148,451.486,293.479,3.347,terra)
 v(451.226,300.169,451.391,332.556,3.431,tan)
 v(443.018,z0,446.391,292.976,.438,terra)
 // Fascia, slim drip edges and low mechanical equipment.
 f.box(446.836,3.461,312.768,9.983,.331,40.438,roof,M.METAL)
 f.box(446.843,3.583,312.738,10.028,.192,40.499,0x496153,M.METAL,31)
 f.flat(446.843,3.694,312.734,9.772,40.227,light,M.AGGREGATE)
 f.box(446.854,3.212,312.772,9.653,.193,40.251,tan,M.PLANK)
 f.box(446.793,3.389,292.538,10.055,.109,.133,0x405850,M.METAL)
 for(let [x,z,t] of [[445.82,298.899,.41],[447.721,301.48,.815],[445.347,309.861,.821],[446.137,313.061,.611],[447.505,317.231,.844],[446.037,322.718,.642]])cooler(f.sub(x,z,0,3.704),l,1.829,1.136,t)
 for(let [x,z] of [[444.918,296.504],[445.818,308.771],[447.112,311.181],[445.715,316.656],[444.897,320.976],[447.392,323.654]]){
  f.pole(x,z,3.657,.461,.116,ash,M.METAL)
  f.pole(x,z,4.071,.041,.193,roof,M.METAL)
 }
 // Blanked west wall alongside 446. Narrow side strip in the shade.
 f.flat(441.549,.137,312.629,1.113,40.064,0xa39784,M.GRAVEL)
 if(l)for(let i=0;i<13;i++){
  const x=(i-6)*3.063
  west.box(x,1.637,.006,.032,3.063,.031,0x8e755b,M.CONCRETE)
  if(l===2)west.box(x+.026,1.637,.018,.015,3.042,.014,0xc5ab8a,M.CONCRETE)
 }
 glazing(north,2.109,3.396,.513,3.138,3,light,l,-.023,2.399,.073,.62)
 north.box(2.098,1.104,.015,3.418,.07,.126,light,M.METAL)
 north.box(2.112,.404,.028,3.479,.131,.139,terra,M.STUCCO)
 north.front(2.104,2.576,-.191,3.306,1.018,0xc8bfae,M.BLINDS)
 north.box(2.127,.119,-.901,3.303,.101,1.762,foam,M.PLANK)
 const q=f.sub(451.368,296.709,-h)
 reception(q,l)
 f.box(451.363,1.858,300.238,.198,2.768,.381,tan,M.PLANK)
 f.box(451.375,1.783,293.186,.195,2.802,.296,terra,M.STUCCO)
 // Large individual letters, as on the original brick panel.
 letters(north,-2.031,2.337,.019,2.932,.407,'palo alto',white,'Fraunces',626,2)
 letters(north,-2.011,1.934,.021,2.878,.243,'ORTHODONTICS',light,'Sans',551,7)
 letters(north,-3.567,.938,.043,.636,.253,'454',white,'Narrow',518,3)
 if(l){
  const ring=north.sub(-2.076,.032)
  for(let s of pair)ring.ring(.126*s,2.751,.047,.112,.099,.048,light,M.PLA,10,.061,pi-.061)
  ring.beam([-.287,2.758,.043],[0,2.571,.044],.044,.038,light)
  ring.beam([.287,2.758,.043],[0,2.571,.044],.044,.038,light)
  for(let x of [-4.42,-.316]){
   north.box(x,1.843,.066,.148,2.479,.102,tint(brick,1.023),M.STUCCO)
   north.box(x,2.782,.082,.175,.266,.136,iron,M.METAL)
   north.front(x,2.796,.163,.105,.159,0xf6d9a9,M.GLOW)
  }
 }
 // The narrow service and operatory openings run along the parking row.
 for(let j=0;j<8;j++){
  const z=302.497+j*3.788,g=f.sub(451.415,z,-h)
  let bottom=j===3||j===6?.895:1.491
  g.box(0,1.597,-.044,3.589,2.912,.159,j%3===2?terra:brick,M.STUCCO)
  slider(g,l,0,(bottom+2.966)*.5,.044,3.157,2.966-bottom,3,light,.392,0x77868a)
  g.box(0,2.49,.101,3.138,.07,.081,light,M.METAL)
  g.box(0,bottom-.066,.142,3.36,.072,.151,tan,M.CONCRETE)
  if(l){
   g.box(-1.819,1.746,.052,.174,2.983,.104,tan,M.PLANK)
   g.box(-1.799,2.008,.103,.19,.293,.142,iron,M.METAL)
   g.front(-1.79,2.01,.183,.129,.207,0xffeabc,M.GLOW)
  }
 }
 const door=f.sub(451.431,330.572,-h)
 door.box(0,1.21,0,1.168,2.033,.154,smoke,M.METAL,31)
 door.front(0,1.714,.083,.856,.784,0x6b776e,M.WINDOW)
 door.box(.41,1.079,.102,.091,.288,.112,ash,M.METAL)
 door.box(0,2.566,.48,1.611,.111,1.493,roof,M.METAL)
 door.flat(0,.14,.621,1.769,.997,granite,M.CONCRETE)
 for(let x of [444.134,447.271,449.727])slider(f,l,x,1.874,z1,1.696,1.877,2,white,.725)
 border(f.sub(447.611,334.09),l,9.612,.922,1.175,0x5c6d43,0,545,true)
}

