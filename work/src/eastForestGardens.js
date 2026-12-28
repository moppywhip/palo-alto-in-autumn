// The driveways bookend the Victorian and the brick duplex. The low
// outbuildings and parking cuts are kept with the lots they serve.
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {border,pave,cart,pair} from './eastHomeParts.js'
import {tuft,bush,pots} from './garden.js'
import {parkKip} from './eastHomeKipling.js'
import {surveyAprons} from './surveyAprons.js'

const h=pi/2,green=0x506334,wood=0x816246,clay=0x98513b
const board=0xe8e4d7,slab=0xbaad99,soot=0x39322d
const main=[
 405.358,252.522,405.358,251.189,402.649,251.189,402.649,258.077,
 402.438,258.077,402.438,264.519,406.559,264.519,
 407.565,265.132,409.476,265.132,410.482,264.519,410.684,264.519,
 410.684,252.522]
const garden=[
 401.389,242.027,404.659,242.027,404.659,237.264,409.398,237.264,
 409.398,245.604,404.659,245.604,404.659,245.397,401.389,245.397]
const rear=[
 412.547,230.872,423.093,230.872,423.093,235.833,421.681,235.833,
 421.681,241.431,412.547,241.431]
const shapes={
 51753:main,59646:garden,63906:[396.924,235.291,400.151,235.291,400.151,239.147,396.924,239.147],
 51732:[414.895,247.502,414.895,269.497,422.646,269.497,422.646,247.502],
 51733:rear
}
export const carsForest411=[
 [399.684,254.574,-h+.017,1,0xaaa8a2,.146],
 [414.519,221.772,h-.015,6,0x314351,.145],
 [421.913,221.811,-h-.012,0,0xe8e6df,.145]
]
export function surveyForest411(data){
 let found=false
 for(let r of data.b)if(Object.hasOwn(shapes,r[0])){
  r[4]=shapes[r[0]].slice()
  // Keep each curb clearance in the frame of the street-facing wall.
  if(r[0]===51753){
   r[5]=5
   r[6]=12.896
   r[7]=[5]
   if(r[11])r[11][2]=[8.172,-8.12,6.675,[-5.8795,25.321]]
  }
  if(r[0]===51732){
   r[6]=7.854
   if(r[11])r[11][2]=[3.148,-7.057,7.521,[5.9265,0]]
  }
  found=true
 }
 if(!found)return
 const lamps=data.features?.street_lamp
 if(lamps&&!lamps.some(([x,z])=>Math.hypot(406.518-x,276.47-z)<2.47))lamps.push([406.518,276.47])
 if(!data.k||!data.s)return
 surveyAprons(data,[[398.619,277.415,pi-.002439,1.817,1.447,.411]],51753)
 surveyAprons(data,[[424.697,277.351,pi-.002439,1.604,1.464,.428]],51732)
}
export function forestGrade(x,z){
 if(x<396.85||x>426.35||z<219||z>272.731)return null
 if(Math.abs(x-398.619)<1.799&&z>239.13)return .146
 if(x>423.29||x>413.006&&z<230.942)return .145
 if(Math.abs(x-405.689)>.862||z<264.42)return null
 if(z<265.119)return .678
 if(z<265.977)return .143+.535*(265.977-z)/.858
 return .143
}
const screens=[
 [396.473,253.279,h,36.562,1.93],
 [403.929,234.744,0,14.731,1.871],
 [411.362,250.741,h,32.011,1.847]
]
const carts=[[396.989,248.596],[396.989,247.844],[396.989,247.091],[396.989,246.338]]
const shrubs=[
 [394.643,248.881,h,25.928,2.326,1.604,0x546939],
 [395.71,266.895,h,9.965,1.267,1.837,0x476034],
 [403.529,265.214,0,2.119,1.326,.607,0x687342],
 [409.144,265.974,0,3.481,1.414,.636,0x465a2c],
 [411.476,267.009,h,9.601,1.137,1.699,0x46632d]
]
const eastFence=[426.375,222.795,h]
const westFence=[411.591,223.559,h]
const garageHedges=[
 [426.173,248.563,h,32.645,.678,2.197,0x546d32],
 [426.052,226.218,h,11.976,.73,1.936,0x425827],
 [422.659,270.942,h,2.666,1.141,1.128,0x455929],
 [414.991,270.991,h,2.578,1.102,1.212,0x546835],
 [419.122,218.691,0,13.072,.839,1.639,0x40502b]
]
function fence(q,l,w,H){
 const n=Math.round(w/2.131)
 q.box(0,.158+H*.5,0,w,H,.102,wood,M.PLANK,31)
 q.box(0,H+.15,0,w+.03,.064,.142,tint(wood,1.1),M.PLANK)
 if(!l)return
 for(let i=0;i<=n;i++){
  let x=w*(i/n-.5)
  q.box(x,.148+H*.5,0,.122,H+.114,.186,0x6c513e,M.PLANK,31)
 }
 for(let y of [.347,H+.036])q.box(0,y,-.075,w,.087,.042,0x715638,M.PLANK)
 if(l===2)for(let j=0;j<n*14;j++){
  q.front(w*((j+.5)/(n*14)-.5),H*.5+.144,.052,.007,H-.097,0x523d30)
 }
}
function planted(f,l,g,rows,seed){
 for(let [x,z,a,w,d,H,c] of rows){
  const q=f.sub(x,z,a)
  if(g)g.rect(q,0,0,w-.106,d*.693,.036)
  else border(q,l,w,d,H,c,0,seed++,true)
 }
}
function cabinet(t,l){
 const sage=0x5a6b53
 t.box(0,.189,0,1.915,.169,1.299,slab,M.CONCRETE,31)
 t.box(0,.937,0,1.695,1.359,1.203,sage,M.METAL)
 t.box(0,1.624,0,1.736,.079,1.271,tint(sage,1.104),M.METAL)
 if(!l)return
 for(let s of pair){
  t.box(.416*s,.924,.606,.805,1.227,.043,tint(sage,.954),M.METAL)
  for(let j=0;j<6;j++)t.box(.407*s,.428+j*.041,.636,.615,.024,.023,0x465742,M.METAL)
  for(let y of [.567,1.292])t.box(s*.808,y,.629,.053,.112,.037,0x40503b,M.METAL)
 }
 t.box(.071,.938,.654,.043,.214,.052,0x493f30,M.METAL)
 t.front(.511,1.331,.631,.329,.138,0xcfceb7)
 t.front(.481,1.374,.636,.272,.028,0x903723)
 if(l>1)for(let i=0;i<3;i++)t.front(.471,1.332-i*.023,.637,.218-i*.036,.011,soot)
}
export function yard411(f,l,g){
 planted(f,l,g,shrubs,411)
 for(let [x,z,a,w,H] of screens){
  const q=f.sub(x,z,a)
  if(g)g.rect(q,0,0,w,.124,.042)
  else fence(q,l,w,H)
 }
 if(g){
  parkKip(g,carsForest411[0])
  g.rect(f,393.962,271.341,1.877,1.232,.045)
  g.rect(f,396.991,247.443,.667,2.898,.074)
  for(let s of pair)g.rect(f,405.689+s*.953,265.269,.192,1.417,.035)
  return
 }
 const R=rng(41174)
 pave(f.sub(398.619,239.079),3.632,33.701,.146,0xa59a89,M.CONCRETE,15)
 pave(f.sub(405.689,265.715),1.262,7.04,.143,slab,M.AGGREGATE,6)
 pave(f.sub(400.158,248.732,-h),1.296,8.112,.156,0xb9ab95,M.STONE,7)
 f.flat(400.981,.138,259.32,1.046,25.288,0x877760,M.GRAVEL)
 f.flat(406.092,.117,268.341,9.671,8.662,0x788644,M.GRASS)
 // Two lines of brick along the aggregate walk.
 for(let s of pair){
  const q=f.sub(405.689+s*.651,266.008)
  q.flat(0,.149,3.289,.127,6.579,0x9a5843,M.BRICKWALK)
  for(let j=0;j<3;j++){
   let y=.341+.166*j
   q.box(.302*s,y*.5+.056,j*-.347-.139,.22,y-.11,.347,clay,M.BRICK,29)
  }
  q.box(.302*s,.437,-1.196,.218,.705,.731,clay,M.BRICK,29)
  q.pipe([.252*s,.413,-.108],[.252*s,1.118,-.108],.031,soot,M.METAL,.031,7)
  q.pipe([.252*s,.743,-1.073],[.252*s,1.614,-1.073],.031,soot,M.METAL,.031,7)
  q.pipe([.252*s,1.103,-.069],[.252*s,1.614,-1.073],.035,soot,M.METAL,.035,7)
  q.pipe([.252*s,1.614,-1.073],[.252*s,1.614,-1.476],.035,soot,M.METAL,.035,7)
  if(l===2)for(let j=1;j<=5;j++){
   let t=j/6
   q.pipe([.252*s,.38+t*.423,-.108-.965*t],[.252*s,1.118+t*.496,-.108-.965*t],.016,soot,M.METAL,.016,6)
  }
 }
 for(let j=0;j<4;j++){
  const z=264.781+.334*j,Y=.678-Math.max(0,j-1)*.178-(j===1?.005:0)
  f.box(405.689,.026+Y*.5,z,1.723,Y-.162,.334,clay,M.BRICK,29)
  f.box(405.689,Y-.031,z+.014,1.745,.061,.363,tint(clay,1.194),M.BRICKWALK,29)
 }
 cabinet(f.sub(393.962,271.341,.037),l)
 if(!l)return
 for(let i=0;i<carts.length;i++)cart(f.sub(...carts[i],-h),l,[0x354742,0x344a55,0x375169,0x487155][i])
 for(let j=0;j<12;j++)tuft(f,394.569+R.b(-1.553,1.236),.136,270.11+R.b(-1.411,1.191),R.b(.311,.619),R.b(.354,.632),tint(green,R.b(.643,1.357)),R)
 for(let i=0;i<8;i++){
  let x=i<3?402.87+.594*i:406.938+.679*(i-3)
  bush(f,x,.118,i<3?265.865:266.428,R.b(.371,.652),R.b(.424,.772),i%3?0x683b2e:0x607635,R,l,i%2?0xe7b3a5:0xdfd6bf)
 }
 for(let x of [404.467,406.981])pots(f,x,265.417,R,l,.887,0xf1c887)
 for(let s of pair){
  const v=f.sub(405.689+s*.953,265.443)
  v.box(0,.632,0,.221,.543,.267,clay,M.BRICK,31)
  v.box(0,.919,0,.253,.079,.285,0x985a45,M.BRICKWALK)
 }
}

function roadsideNumber(q,l){
 q.pole(0,0,.135,1.306,.033,soot,M.METAL,.032,7)
 q.box(0,1.149,0,.634,.644,.049,0x39443d,M.METAL)
 if(!l)return
 for(let s of pair)q.front(0,1.151+s*.227,.027,.606,.147,board)
 sign(q,0,1.38,.034,.456,.105,'421 – 423',soot,'Sans',747,7)
 sign(q,0,1.193,.035,.403,.108,'FOREST',board,'Sans',644,14)
 sign(q,0,1.07,.035,.349,.078,'AVENUE',board,'Sans',656,4)
 sign(q,0,.922,.034,.429,.109,'425 A / B',soot,'Sans',719,3)
}
export function drive421(f,l,g){
 planted(f,l,g,garageHedges.slice(0,1).concat(garageHedges.slice(2,4)),421)
 if(g){
  g.rect(f,417.498,271.044,.594,.113,.054)
  g.rect(f,426.263,268.774,.182,7.449,.051)
  return
 }
 pave(f.sub(424.68,241.929),3.093,30.809,.145,slab,M.CONCRETE,18)
 f.flat(419.014,.119,271.015,8.011,3.335,0x747a3f,M.GRASS)
 f.flat(418.741,.126,270.283,7.941,1.72,0x67533b,M.SOIL)
 pave(f.sub(413.821,247.102),1.078,25.672,.143,0xb8ad99,M.CONCRETE,21)
 roadsideNumber(f.sub(417.498,271.044,.105),l)
 fence(f.sub(426.263,268.774,h),l,7.449,1.483)
 if(!l)return
 const R=rng(42152)
 for(let j=0;j<8;j++){
  const x=415.131+.967*j
  bush(f,x,.117,269.991,R.b(.437,.751),R.b(.547,.933),j%2?0x546630:0x374e21,R,l,j%3?0:0xd3876d)
  tuft(f,x+.372,.12,270.612,R.b(.321,.684),R.b(.222,.521),tint(green,R.b(1.021,1.521)),R)
 }
 for(let t of [269.544,258.231,246.066]){
  let q=f.sub(424.707,t)
  q.flat(0,.15,0,2.816,.021,0x867a68,M.CONCRETE)
 }
}
export function parking425(f,l,g){
 planted(f,l,g,[garageHedges[1],garageHedges[4]],4251)
 if(g){
  parkKip(g,carsForest411[1])
  parkKip(g,carsForest411[2])
  g.rect(f,westFence[0],westFence[1],.148,17.881,.027)
  g.rect(f,eastFence[0],eastFence[1],.108,16.791,.044)
  g.rect(f,412.164,225.404,.673,2.319,.046)
  g.rect(f,419.015,214.625,14.759,.143,.079)
  return
 }
 fence(f.sub(419.015,214.625),l,14.759,1.783)
 fence(f.sub(...westFence),l,17.881,1.632)
 fence(f.sub(...eastFence),l,16.791,1.965)
 f.flat(419.061,.145,224.977,14.259,11.818,0x79746a,M.ROAD)
 f.flat(419.076,.137,216.799,13.614,4.325,0x72593b,M.SOIL)
 f.flat(424.742,.145,236.401,2.937,11.068,slab,M.CONCRETE)
 pave(f.sub(418.319,241.425),11.158,5.804,.147,0xc2b5a1,M.AGGREGATE,4)
 f.flat(417.625,.153,230.471,10.981,1.009,0x9e9684,M.CONCRETE)
 if(!l)return
 const R=rng(4257)
 for(let j=0;j<5;j++){
  const x=414.485+2.418*j
  f.box(x,.204,219.886,1.667,.124,.158,slab,M.CONCRETE,31)
  for(let s of pair)f.pole(x+s*.621,219.889,.251,.027,.022,soot,M.METAL)
 }
 for(let j=0;j<7;j++){
  let x=413.052+R.b(-.175,.244)+1.936*j
  bush(f,x,.126,R.b(215.422,217.171),R.b(.772,1.271),R.b(1.132,2.31),tint(green,R.b(.698,1.264)),R,l)
 }
 for(let j=0;j<3;j++)cart(f.sub(412.164,226.203-j*.799,-h),l,[0x435239,0x414f5c,0x365b64][j])
}
