// The roof on the lot behind 501 Forest. A central alley separates
// this structure from the tower. The second, narrower drive reaches
// the row of outdoor spaces at the property line.
import {Frame} from './mesh.js'
import {M,pi,cos,sin} from './palette.js'
import {specs} from './motors.js'
import {sign} from './atlas.js'
import {grille} from './eastMasonry.js'
import {border,curbGate,pair} from './eastHomeParts.js'
import {touchpad,drive} from './eastHomeModern.js'

const h=pi*.5,iron=0x494941,cap=0xc4b69d,cast=0xbcb29c
const ash=0x909287,chalk=0xe5dfcd,yellow=0xd9ab49
const parking=[569.55,265.214,583.678,265.131,583.987,242.124,583.98,212.402,569.633,212.414]
const pitch=2.718,x0=592.314,z0=204.368
// The placement and approximate colors use the county orthophoto.
// Keep this list and the parking boxes and stops in agreement.
export const forestCars=[
 [0,0,0xb3342b,.086],[5,8,0xaab3b8,-.037],[10,9,0xe5e8df,.113],
 [12,6,0xdbded8,.116,true],[13,0,0xe8ede6,.012],[14,3,0x444947,.035],
 [15,1,0xcaccce,-.092,true],[17,8,0xe7e7df,-.193]
].map(([j,k,c,x,s])=>[x0+x,z0+pitch*j+.066*sin(j),.016*cos(j)+(s?pi:0),k,c,.144])
export function installForestGarage(data){
 if(data.b.some(r=>r[0]===900533))return
 const p=parking.slice()
 // Use the existing city mesh route for the missing outline. The
 // project has no public storefront between the alley and this drive.
 data.b.push([900533,0,4.027,4.149,p,0,8.732,[0],'',null,null,['modern',4,[.614,.033,7.021,null]]])
}
function entrance(q,l,w,person){
 for(let s of pair){
  let x=s*(w*.5+.23)
  q.box(x,1.661,0,.451,3.108,.465,cast,M.STUCCO)
  q.box(x,3.257,0,.497,.108,.508,cap,M.CONCRETE)
  q.box(x,.359,0,.531,.492,.551,cap,M.AGGREGATE)
  q.front(x,2.307,.248,.229,.181,iron)
  if(l)q.box(x,2.329,.322,.188,.117,.161,0xffe3a6,M.GLOW,31)
 }
 q.box(0,2.957,0,w+.408,.571,.39,cast,M.CONCRETE)
 q.box(0,2.682,.132,w,.072,.078,0x7a7465,M.METAL)
 if(person){
  q.box(0,1.441,.037,w,2.494,.175,iron,M.METAL)
  q.front(0,1.577,.134,w-.261,1.627,0x59615f,M.WINDOW)
  grille(q,0,.408,.132,w-.287,.265,ash,l)
  q.box(.389,1.176,.168,.042,.418,.102,cap,M.METAL)
 }else{
  q.front(0,1.404,-.199,w,2.612,0x484640)
  curbGate(q.sub(0,-.117),l,w,2.421,0x50524a,.109)
  for(let x of [-.111,.111])q.box(x,1.4,-.028,.062,2.452,.071,iron,M.METAL)
  if(l)for(let j=0;j<8;j++)q.box(0,.369+j*.274,-.132,w,.029,.059,ash,M.METAL,17)
 }
 const gate=q.sub(-w*.5-.206,.243)
 touchpad(gate,l)
 if(!person&&l){
  q.box(0,2.939,.203,1.173,.249,.04,0xe5dbca,M.METAL)
  sign(q,0,2.94,.227,1.109,.184,'RESIDENTS ONLY',0x714a3b,'Narrow',621,1.3)
 }
}
function shade(q,l,w,d){
 // Solid top and a shallow painted valance, just 2.3 m above
 // the roof surface, interrupted where the redwood comes through.
 const c=0xc3b594
 q.box(0,5.571,0,w,.142,d,c,M.METAL)
 for(let s of pair){
  q.box(s*(w*.5-.133),5.452,0,.119,.156,d+.021,iron,M.PLANK)
  for(let t of pair){
   q.box(s*(w*.5-.131),4.446,t*(d*.5-.138),.1,2.206,.099,iron,M.METAL,31)
  }
  q.box(0,5.483,s*(d*.5-.114),w,.129,.14,iron,M.PLANK)
 }
 if(l)for(let i=-3;i<=3;i++){
  q.box(0,5.478,d*i/8,w-.079,.117,.087,iron,M.METAL)
 }
}
function roof(f,l){
 const w=14.334,d=52.781
 f.box(576.788,1.646,238.844,w,3.191,d,cast,M.AGGREGATE,31)
 f.box(576.783,3.31,238.827,w+.228,.213,d+.241,0xb9aea0,M.CONCRETE,31)
 f.flat(576.88,3.419,238.937,13.526,52.053,0x948d79,M.GRAVEL)
 for(let [x,z,a,L] of [[569.602,238.833,h,52.824],[583.976,238.833,-h,52.837],[576.759,265.215,0,14.38],[576.821,212.429,pi,14.415]]){
  const q=f.sub(x,z,a)
  q.box(0,3.684,0,L,.668,.248,cast,M.STUCCO)
  q.box(0,4.056,.014,L+.062,.091,.338,cap,M.CONCRETE,31)
  q.box(0,3.138,.138,L,.079,.125,0x8f856f,M.CONCRETE,17)
 }
 for(let s of pair){
  let q=f.sub(s<0?569.635:583.957,238.876,s<0?h:-h)
  for(let j=0;j<9;j++){
   let u=(j-4)*5.845
   if(s<0&&(j===1||j===7)){
    entrance(q.sub(u,.029),l,5.109,false)
    continue
   }
   if(s===1&&j===1){
    entrance(q.sub(u,.019),l,1.148,true)
    continue
   }
   q.box(u+2.874,1.598,.023,.183,2.883,.22,cap,M.STUCCO,29)
   grille(q,u,2.17,.041,4.984,.973,0x6d6e62,l===2?1:0)
   q.box(u,1.666,.12,5.117,.081,.244,cap,M.CONCRETE,23)
   q.box(u,2.708,.122,5.101,.081,.245,cap,M.CONCRETE,23)
   for(let s of pair)q.box(u+s*1.269,2.173,.117,.077,1.034,.119,cast,M.METAL,21)
  }
 }
 for(let [x,z,r] of [[572.25,257.25,1.923],[581.25,227.75,1.593]]){
  f.pole(x,z,3.391,.641,r,0xc4b7a6,M.CONCRETE,r+.031,14)
  f.pole(x,z,4.032,.014,r-.101,0x73543b,M.SOIL,r-.101,14)
 }
 shade(f.sub(581.149,218.529),l,5.051,4.756)
 shade(f.sub(581.126,236.026),l,4.998,10.101)
 f.flat(574.668,3.427,239.093,6.738,20.418,0x7a8843,M.GRASS)
 f.box(576.863,3.47,243.166,3.773,.095,3.221,cap,M.CONCRETE)
 if(l){
  for(let [x,z,a,w,d] of [[576.794,214.244,0,11.629,.955],[572.257,247.103,h,8.542,1.422],[580.768,249.445,0,4.933,2.144]]){
   border(f.sub(x,z,a,3.301),l,w,d,1.178,0x4f6736,0,533*x)
  }
 }
}
function alongForest(f,l){
 const gate=f.sub(566.343,265.801)
 entrance(gate,l,5.107,false)
 f.box(562.317,1.673,265.787,2.111,3.08,.386,cast,M.STUCCO)
 f.box(569.436,1.663,265.809,.511,3.021,.413,cast,M.STUCCO)
 f.box(565.266,3.279,265.733,8.94,.149,.64,cap,M.CONCRETE)
 f.flat(566.088,.152,271.384,5.739,10.874,0xafa795,M.CONCRETE)
 for(let x of [563.308,568.907]){
  f.pole(x,266.379,.128,.872,.083,yellow,M.METAL,.084,7)
  f.pole(x,266.379,.739,.078,.086,0xd0d2c5,M.METAL,.086,7)
 }
 const q=f.sub(576.597,265.211)
 for(let s of pair){
  q.box(s*5.072,2.211,.097,4.166,.987,.226,0x7f755c,M.PEBBLE)
  q.box(s*5.07,2.764,.139,4.283,.129,.285,cap,M.CONCRETE)
 }
 grille(q,0,2.408,.104,5.051,.789,iron,l)
 q.box(0,.461,.176,14.342,.653,.308,0xab9b83,M.CONCRETE)
 f.box(581.746,1.013,269.072,.203,1.779,7.572,cast,M.STUCCO)
 f.box(581.749,1.948,269.072,.252,.104,7.638,cap,M.CONCRETE)
 f.box(574.822,.764,272.759,13.927,1.354,.213,cast,M.STUCCO)
 f.box(574.822,1.475,272.766,13.992,.106,.281,cap,M.CONCRETE)
 border(f.sub(575.019,271.455),l,13.118,1.922,1.923,0x425d35,0,53346,true)
 border(f.sub(575.725,267.649),l,11.378,1.524,1.191,0x586930,0xab8856,53353)
 border(f.sub(590.793,266.776),l,10.669,1.357,1.462,0x4a662e,0,53354)
 border(f.sub(586.492,270.095,h),l,6.335,1.247,1.678,0x53663e,0xcc7874,53355)
 drive(f.sub(583.91,264.073),3.827,12.027,0xb9b09f)
 if(l){
  f.pole(585.678,267.792,.157,1.853,.041,iron,M.METAL,.042,8)
  f.box(585.678,1.776,267.794,.406,.574,.049,cap,M.METAL)
  f.front(585.678,1.779,267.821,.389,.545,0xeadcc7)
  f.front(585.678,1.963,267.826,.353,.095,0x924031)
  sign(f,585.678,1.965,267.83,.318,.077,'PRIVATE',0xf2eada,'Narrow',680,1.4)
  sign(f,585.678,1.811,267.829,.348,.089,'PARKING',0x3e3c36,'Narrow',661,1.6)
  sign(f,585.678,1.714,267.829,.298,.072,'ONLY',0x3e3c36,'Narrow',652,1.8)
 }
}
function surface(f,l){
 f.b.poly([[584.003,199.227,595.733,199.354,595.944,265.723,585.823,265.916,585.709,269.123,582.044,269.034,582.02,265.345,584.018,265.254]],.134,0x847f73,M.CONCRETE)
 const q=f.sub(x0,z0)
 for(let j=0;j<=22;j++){
  q.flat(0,.144,(j-.5)*pitch,5.704,.064,chalk)
  if(l&&j<22){
   q.box(1.953,.2,j*pitch,.168,.112,1.613,cap,M.CONCRETE,31)
   for(let s of pair)q.box(1.868,.218,j*pitch+s*.582,.013,.041,.177,0xe0c560)
  }
 }
 f.box(595.678,.237,232.104,.222,.222,66.221,cap,M.CONCRETE)
 const screen=f.sub(596.648,232.213,h)
 screen.box(0,1.094,0,66.716,1.949,.131,0x6c5843,M.PLANK,31)
 screen.box(0,2.093,.017,66.831,.084,.197,0x855e39,M.PLANK,31)
 for(let i=0;i<25;i++)screen.box(-33.173+i*2.764,1.139,.108,.129,2.023,.13,0x8d704e,M.PLANK,31)
 if(l){
  for(let x of [585.334,588.169])f.flat(x,.141,231.711,.034,63.214,0x6e6b60)
  for(let j=0;j<11;j++)f.flat(588.022,.142,202.318+j*5.431,7.762,.021,0x676258)
 }
}
export function forestGarage(b,r,l,nav){
 const f=new Frame(b)
 if(nav){
  for(let [x,z,a,k] of forestCars){
   const [d,w]=specs[k]
   nav.rect(f.sub(x,z,a),0,0,d-.118,w-.036,.076)
  }
  nav.rect(f,596.624,232.181,.216,66.68,.032)
  nav.rect(f,565.213,265.765,8.913,.513,.026)
  nav.rect(f,575.544,269.01,12.492,7.64,.046)
  nav.rect(f,590.827,266.643,10.873,1.486,.034)
  nav.rect(f,586.408,270.096,1.221,6.485,.008)
  for(let [x,z] of [[563.308,266.379],[568.907,266.379],[585.678,267.792]])nav.disc(x,z,.083)
  return
 }
 roof(f,l)
 alongForest(f,l)
 surface(f,l)
}
