// 567/569 Homer. The city ring still describes a single bungalow,
// garage and ADU. Both dwellings were replaced in 2022. Use the new
// parcel line and the separate footprints on the later orthophoto.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {hipped,downspout} from './woodwork.js'
import {profile} from './carpentry.js'
import {skin,pair,pave,border,cart} from './eastHomeParts.js'
import {slider,boxDoor,touchpad,cooler} from './eastHomeModern.js'
import {slats} from './eastHomeContemporary.js'
import {parkKip} from './eastHomeKipling.js'
import {bush,tuft,pots} from './garden.js'

const h=pi/2,porcelain=0xf8f4ea,alabaster=0xeae2d6,plaster=0xd3c7b8,clay=0xb6a595
const iron=0x35332f,ash=0x494640,gunmetal=0x2f3235,slate=0x535966,roof=0x535454
const cedar=0xaa704c,wheat=0xc38451,teak=0x906141,walnut=0x754a31,umber=0x694835
const aggregate=0xb8b0a3,granite=0x8e867e,glaze=0x879494,linen=0xefe8dd,oak=0xa87c51
const cypress=0x405936,bluegrass=0x87a08a,lime=0x869343,leaf=0x66823e,moss=0x737940
const olive=0x939656,reed=0x94a68d,bloom=0xdf7867,gravel=0x81796b
const driveCar=[629.921,383.828,-h-.011,2,0xd0d0cb,.146]
export const homerPairCars=[driveCar]
export function installHomerPair(data){
 let row=data.b.find(r=>r[0]===55822)
 if(!row||data.b.some(r=>r[0]===900569))return
 const front=[635.124,408.635,638.974,408.635,638.974,407.631,640.646,407.631,
  640.646,391.689,632.229,391.689,632.229,399.296,634.416,399.296,
  634.416,405.799,632.981,405.799,632.981,407.081,635.124,407.081]
 const rear=[633.354,387.252,640.571,387.252,640.571,371.96,629.427,371.96,
  629.427,378.523,633.354,378.523]
 row[2]=6.513
 row[3]=1.764
 row[4]=front
 row[5]=0
 row[6]=8.889
 row[7]=[0,2,3,4,5,7,10]
 row[9]=null
 row[10]=null
 row[11]=['modern',5,[6.502,-6.876,3.993,[-6.83,-15.742]]]
 data.b.push([900569,0,6.456,1.719,rear,0,30.272,[0,1,2,3,4,5],'',null,null,['modern',5,[6.033,-7.173,5.829,null]]])
 // The earlier crown at 631.57,376.28 is inside 569 today.
 let i=data.t.findIndex(t=>t[0]===631.57&&t[1]===376.28)
 if(i>=0)data.t.splice(i,1)
}
function ribbed(q,l,w,b,t,c,step=.234){
 q.box(0,(b+t)/2,.046,w,t-b,.098,c,M.PLANK,29)
 if(l<2)return
 let n=Math.round(w/step)
 for(let j=0;j<=n;j++)q.box(w*(j/n-.5),(b+t)/2,.121,.042,t-b,.049,tint(c,.967+(j*3%7)*.013),M.PLANK,17)
}
function board(q,l,w,b,t,c,step=.131,seed=13){
 q.box(0,(b+t)/2,.043,w,t-b,.111,tint(c,.772),M.PLANK,29)
 if(l<2)return
 let n=Math.round((t-b)/step),R=rng(seed)
 for(let j=0;j<n;j++)q.box(0,b+(j+.5)*(t-b)/n,.108,w,(t-b)/n-.011,.035,tint(c,R.b(.853,1.113)),M.PLANK,17)
}
function light(q,l,x,y,z,w,t,N,drop=0,divide=0){
 q.box(x,y,z+.056,w+.155,t+.147,.149,gunmetal,M.METAL,29)
 slider(q,l,x,y,z+.125,w,t,N,iron,drop,glaze)
 for(let k of pair){
  q.box(x+k*(w+.096)*.5,y,z+.191,.048,t+.139,.131,gunmetal,M.METAL)
  q.box(x,y+k*(t+.092)*.5,z+.191,w+.094,.046,.131,gunmetal,M.METAL)
 }
 if(divide)q.box(x,y+divide,z+.207,w,.067,.063,gunmetal,M.METAL,31)
 if(l===2){
  q.box(x,y-t/2-.097,z+.141,w+.206,.051,.311,tint(ash,.832),M.METAL)
  for(let k of pair)q.box(x+k*(w*.5-.331),y-t/2-.123,z+.176,.082,.023,.109,iron,M.METAL)
 }
}
function slab(q,l,x,z,w,d,t,c){
 q.box(x,t-.091,z,w,.147,d,cedar,M.PLANK,63)
 q.box(x,t+.015,z,w+.031,.172,d+.048,c,M.METAL)
 if(l)for(let i=0,n=Math.ceil(w/.479);i<n;i++){
  let u=x+w*((i+.5)/n-.5)
  q.box(u,t+.119,z,.033,.066,d-.026,iron,M.METAL,31)
 }
}
function cylinderLight(q,l,x,y,z){
 q.box(x,y,z,.117,.294,.077,iron,M.METAL,29)
 q.pole(x,z+.08,y-.19,.378,.087,gunmetal,M.METAL,.089,l===2?9:6)
 if(l)for(let k of pair)q.pole(x,z+.084,y+k*.15-.021,.041,.091,0xfef0cc,M.GLOW,.089,8)
}
function threshold(q,l,n){
 q.box(0,.195,.686,2.455,.229,1.41,clay,M.TRAVERTINE,31)
 q.box(0,.307,.728,2.511,.076,1.517,alabaster,M.TRAVERTINE,31)
 q.box(0,1.521,.058,1.763,2.509,.162,gunmetal,M.METAL,29)
 board(q.sub(-.289,.142),l,1.069,.331,2.684,wheat,.172,n)
 light(q,l,.577,1.54,.139,.422,2.343,1,-.271)
 q.box(-.687,1.511,.347,.039,1.419,.054,iron,M.METAL)
 for(let y of [1.088,1.911])q.box(-.684,y,.289,.047,.055,.128,iron,M.METAL)
 touchpad(q.sub(-1.011,.063),l)
 const plaque=n===567?q.sub(-1.21,1.712):q.sub(1.107,.023)
 plaque.box(0,2.231,.073,.325,.996,.099,porcelain,M.STUCCO,31)
 if(l)for(let i=0;i<3;i++)sign(plaque,0,2.526-.279*i,.136,.201,.237,String(n)[i],iron,'Sans',613,2)
 cylinderLight(plaque,l,0,1.537,.117)
 q.flat(0,.348,.592,.918,.556,umber,M.FABRIC)
 q.box(0,.141,1.671,2.279,.132,.451,aggregate,M.CONCRETE)
 if(l===2){
  q.box(-1.042,.197,1.461,.136,.04,.021,plaster,M.GLOW,31)
  q.box(1.048,.194,1.459,.131,.039,.022,plaster,M.GLOW,31)
 }
}
function sectional(q,l,w){
 q.box(0,1.371,.041,w+.266,2.592,.126,gunmetal,M.METAL,29)
 for(let j=0;j<5;j++){
  const v=.396+.477*j
  q.box(0,v,.121,w,.469,.065,j===4?glaze:tint(teak,1.014-j*.02),j===4?M.WINDOW:M.PLANK,29)
  if(j===4){
   for(let i=0;i<5;i++)q.box((i-2)*w*.24,v,.176,.049,.479,.042,iron,M.METAL)
  }else if(l===2)for(let i of pair)q.front(0,v+.061*i,.158,w-.025,.012,umber)
 }
 for(let k of pair)cylinderLight(q,l,k*(w*.5+.265),1.971,.127)
}
function solar(q,l,D,y,t,w,n,d){
 // y and t are the two heights of this plane, relative to the beam.
 if(!l)return
 const dz=(y-t)/D
 for(let i=0;i<n;i++){
  let x=w*((i+.5)/n-.5),a=w/n/2-.027
  let P=(u,v)=>q.p(x+u,y+dz*v+.121,v)
  q.b.quad(P(-a,-d),P(-a,0),P(a,0),P(a,-d),0x26323d,M.GLASS)
  q.beam([x-a,y+.111,0],[x-a,y-dz*d+.11,-d],.062,.041,slate,M.METAL)
  if(l===2)for(let j=1;j<4;j++){
   let v=-d*j/4
   q.box(x,y+dz*v+.128,v,2*a,.01,.015,slate,M.METAL)
  }
 }
 for(let z of [0,-d])q.box(0,y+dz*z+.122,z,w,.073,.046,slate,M.METAL)
}
function planting(q,l,w,d,seed,c){
 q.box(0,.175,0,w,.153,d,granite,M.TRAVERTINE)
 q.flat(0,.255,0,w-.105,d-.114,gravel,M.GRAVEL)
 if(!l)return
 const R=rng(seed)
 for(let i=0;i<7;i++){
  let x=(i/7-.44)*w
  tuft(q,x,.269,R.b(-.212,.288)*d,R.b(.259,.488),R.b(.377,.639),R.pick([reed,olive,bluegrass]),R)
 }
 if(l===2)for(let j=0;j<34;j++){
  let x=R.b(-.469,.457)*w,z=R.b(-.42,.435)*d
  let r=R.b(.035,.114)
  q.ball(x,.258,z,r,tint(clay,R.b(.755,1.148)),M.STONE,r*R.b(.366,.674),r*R.b(.64,1.326),5)
 }
 bush(q,w*.271,.258,-d*.117,d*.387,.766,c,R,l)
}
function house569(b,r,l,nav){
 const q=new Frame(b,0,0)
 if(nav){
  parkKip(nav,driveCar)
  nav.rect(q,635.068,387.991,2.421,1.648,.033)
  nav.rect(q,642.712,378.667,.143,20.558,.015)
  nav.rect(q,635.637,368.211,14.981,.133,.021)
  nav.rect(q,629.041,374.014,1.708,9.281)
  nav.rect(q,641.536,387.753,.927,2.391,.033)
  nav.rect(q,639.21,388.502,3.817,.968,.022)
  for(let x of [628.672,632.384])nav.post(q,x,383.609,.101)
  return
 }
 const g=q.sub(637.013,387.26)
 skin(g,-.038,-4.351,7.217,8.731,.068,6.542,porcelain,M.STUCCO)
 skin(q,635.003,375.245,11.143,6.576,.036,6.422,alabaster,M.STUCCO)
 skin(q,639.748,379.385,1.684,2.687,.097,6.464,alabaster,M.STUCCO)
 hipped(q.sub(635.054,375.188),11.719,7.096,6.432,8.104,roof,gunmetal,l)
 hipped(g.sub(-.074,-4.317),7.769,9.301,6.523,8.371,roof,gunmetal,l)
 solar(q.sub(632.713,378.324),l,3.096,6.642,8.104,3.455,3,2.613)
 // Shaded parking pad, rear service door and strips of gravel in
 // the short space between both new houses.
 slab(q,l,630.577,381.137,4.558,5.363,3.007,ash)
 for(let x of [628.672,632.384])q.box(x,1.584,383.609,.164,2.854,.177,iron,M.METAL)
 board(q.sub(630.978,378.561),l,3.117,.191,3.157,teak)
 boxDoor(q.sub(631.324,378.697,0,.187),l,teak,true)
 for(let x of [631.934,636.812]){
  ribbed(q.sub(x,378.58),l,3.033,3.325,6.242,alabaster)
  light(q,l,x,4.893,378.711,2.381,1.552,2,.535)
 }
 threshold(g.sub(-1.958,.041),l,569)
 board(g.sub(-1.977,.021),l,2.802,2.876,6.149,teak)
 light(g,l,-1.99,4.661,.167,1.825,2.167,2,-.257,.621)
 light(g,l,1.489,1.751,.053,3.104,2.318,3,.242)
 light(g,l,1.436,4.818,.05,3.156,1.715,3,-.471)
 slab(g,l,-1.963,.76,3.152,1.996,3.113,gunmetal)
 slab(g,l,1.538,.396,3.706,.931,3.289,iron)
 for(let k of pair){
  let f=g.sub(3.597*k,-4.319,-k*h)
  ribbed(f.sub(0,.048),l,8.481,3.327,6.272,porcelain)
  light(f,l,-2.276,4.748,.163,2.354,1.814,2,.489)
  light(f,l,1.981,4.777,.163,3.09,1.823,3,-.338)
  light(f,l,k<0?-2.391:1.842,1.813,.05,2.092,1.327,2,.741)
  downspout(f,4.131,.043,6.518,iron,l)
 }
 board(q.sub(633.328,380.726,h),l,3.527,.277,3.011,teak)
 for(let x of [631.197,635.05,638.927]){
  light(q.sub(x,371.958,pi),l,0,4.806,0,2.782,1.721,2,.634)
  light(q.sub(x,371.958,pi),l,0,1.819,0,2.667,1.94,3,.474)
 }
 q.flat(635.411,.114,378.835,14.726,20.54,moss,M.MOSS)
 q.flat(630.711,.143,383.987,5.141,10.946,aggregate,M.AGGREGATE)
 q.flat(636.006,.141,388.468,6.582,2.251,aggregate,M.AGGREGATE)
 slats(q.sub(642.718,378.615,h),l,20.372,1.792,walnut)
 slats(q.sub(635.427,368.232),l,14.94,1.873,walnut)
 border(q.sub(629.047,374.143,h),l,9.014,1.652,1.976,cypress,0,56941,true)
 border(q.sub(641.717,387.428,h),l,3.174,1.092,1.139,leaf,bloom,56942)
 planting(q.sub(639.203,388.514),l,3.823,.942,56943,cypress)
 if(l){
  cooler(q.sub(641.273,383.721),l,.831,.901,.843)
  cart(q.sub(641.287,385.086,-h),l,0x41604c)
  pots(g,-3.021,1.163,rng(5697),l,.936,bloom,.333)
 }
}


function raisedMetal(q,l,w,d,b,t,c){
 const x=w*.5
 profile(q,[[-x,b],[0,t],[x,b]],d,c,porcelain,gunmetal,l,M.STUCCO,M.METAL,.273)
 if(!l)return
 let n=Math.ceil(w/.781)
 for(let k of pair)for(let j=1;j<=n;j++){
  let u=x*j/n
  q.box(k*u,t+(b-t)*(u/x)+.018,-d/2,.026,.062,d+.535,tint(ash,1.037),M.METAL)
 }
}
function front567(b,r,l,nav){
 const q=new Frame(b,0,0)
 if(nav){
  nav.rect(q,634.022,407.923,2.386,1.787,.053)
  nav.rect(q,640.653,409.223,1.359,2.862)
  nav.rect(q,637.529,409.415,3.681,1.014)
  nav.rect(q,632.568,411.416,.815,2.432,.051)
  nav.rect(q,642.812,401.501,.116,24.239,.028)
  nav.rect(q,641.889,398.157,.934,17.784,.022)
  nav.rect(q,634.911,390.284,5.615,.642,.026)
  for(let z of [400.558,406.313])nav.post(q,631.373,z,.124)
  return
 }
 // Fitted to the front subdivision with a side-facing garage,
 // carport roof and the offset entrance under a long zinc canopy.
 skin(q,636.444,395.505,8.432,7.622,.019,3.419,porcelain,M.STUCCO)
 skin(q,637.519,403.375,6.231,8.521,.054,3.411,porcelain,M.STUCCO)
 skin(q,633.704,406.434,1.445,1.324,.041,3.436,alabaster,M.STUCCO)
 skin(q,637.038,407.779,3.871,1.711,.067,3.428,alabaster,M.STUCCO)
 skin(q,636.492,395.408,8.132,7.273,3.357,6.536,alabaster,M.STUCCO)
 skin(q,637.238,403.445,6.551,8.924,3.334,6.406,porcelain,M.STUCCO)
 skin(q,635.968,407.569,3.876,2.251,3.32,6.349,porcelain,M.STUCCO)
 skin(q,633.763,401.43,1.483,5.887,3.346,6.041,teak,M.PLANK)
 hipped(q.sub(636.443,395.421),8.757,7.933,6.524,8.32,roof,gunmetal,l)
 hipped(q.sub(637.211,402.936),7.156,10.419,6.447,8.133,roof,ash,l)
 hipped(q.sub(633.632,401.928),2.043,6.067,6.061,6.68,iron,gunmetal,l,.7,M.METAL)
 raisedMetal(q.sub(635.962,408.691),l,4.354,4.051,6.351,7.83,0x596064)
 solar(q.sub(632.677,395.651,h),l,3.877,6.779,8.22,3.204,3,2.505)
 // Modern corner lights under two roof pitches. The boards return
 // around the corner of the first-floor recess and the carport.
 let p=q.sub(636.994,408.636)
 board(p,l,3.971,.286,3.286,teak,.146,5678)
 light(p,l,.047,1.936,.126,3.196,2.138,3,-.237,.619)
 ribbed(p.sub(-1.042,.068),l,3.834,3.419,6.197,porcelain)
 light(p,l,-1.031,4.973,.215,2.488,2.15,2,-.452,.596)
 let g=q.sub(639.752,407.629)
 board(g.sub(-.52,.304),l,2.2,3.421,6.094,teak,.133,5679)
 light(g,l,-.528,4.89,.415,1.726,1.946,2,.238)
 light(g,l,.053,1.852,.031,1.146,1.96,1,.473)
 slab(p,l,.381,-.289,8.308,2.764,3.281,gunmetal)
 ribbed(q.sub(635.041,407.896,-h),l,1.587,.363,3.141,teak,.109)
 threshold(q.sub(634.029,407.105),l,567)
 q.box(632.816,1.711,407.844,.296,2.897,1.92,alabaster,M.STUCCO)
 for(let x of [634.222,636.134,638.733,640.086])q.pole(x,408.937,3.064,.064,.063,0xffe4ba,M.GLOW,.063,8)
 // The carport is slightly lower than the long porch.
 slab(q,l,632.847,402.754,3.449,7.825,3.051,iron)
 for(let z of [400.558,406.313]){
  q.box(631.373,1.548,z,.209,2.882,.212,iron,M.METAL)
  q.box(631.392,.26,z,.284,.297,.286,granite,M.CONCRETE)
 }
 q.box(631.383,2.841,403.011,.197,.242,6.959,iron,M.METAL)
 sectional(q.sub(632.224,396.394,h),l,2.964)
 boxDoor(q.sub(634.419,403.281,h,.191),l,umber,false)
 light(q.sub(634.414,400.676,h),l,0,1.951,0,1.397,1.013,1,.518)
 for(let j of [392.579,394.583,397.916])light(q.sub(632.419,j,h),l,0,5.044,.034,1.251,1.756,1,j<394?.428:0)
 let stair=q.sub(633.032,401.541,h)
 board(stair,l,5.276,3.468,5.974,teak)
 light(stair,l,0,4.744,.146,3.743,1.846,3,-.513)
 let side=q.sub(640.669,399.633,-h)
 for(let x of [-6.122,-2.815,1.456,5.893]){
  light(side,l,x,4.881,.013,x<1?2.083:3.075,1.582,2,-.549)
  light(side,l,x,1.752,.011,x<1?1.82:2.176,x>1?1.681:.973,2,.479)
 }
 for(let z of [392.178,401.231,407.16])downspout(q.sub(640.655,z,-h),0,.012,6.451,gunmetal,l)
 let rear=q.sub(636.663,391.689,pi)
 light(rear,l,-.118,1.818,.017,5.28,2.476,4,.281)
 light(rear,l,.711,4.894,.021,3.384,1.971,3,-.382)
 light(rear,l,-2.411,4.873,.018,1.367,1.841,1,.592)
 // Separate pours on the lane and the concrete pads at the front door.
 q.flat(635.473,.126,401.642,14.941,24.332,moss,M.MOSS)
 pave(q.sub(629.861,389.38),3.513,24.837,.146,0x9f998a,M.CONCRETE,9)
 q.flat(631.866,.137,395.966,1.119,7.211,granite,M.AGGREGATE)
 q.flat(632.977,.142,402.561,2.923,6.785,aggregate,M.AGGREGATE)
 q.flat(632.623,.141,406.194,.741,1.353,clay,M.CONCRETE)
 q.flat(634.234,.138,411.379,2.776,5.714,granite,M.GRAVEL)
 for(let i=0;i<6;i++)q.box(634.157,.142,409.336+i*.852,1.852,.058,.714,alabaster,M.TRAVERTINE,31)
 border(q.sub(641.983,398.307,h),l,17.402,1.022,1.744,cypress,0,5671,true)
 border(q.sub(640.697,409.168,h),l,2.612,1.39,1.292,leaf,bloom,5672)
 border(q.sub(634.822,390.317),l,5.606,.641,.918,cypress,0,5673,true)
 slats(q.sub(642.813,401.559,h),l,24.404,1.794,walnut,.172)
 planting(q.sub(632.566,411.433,h),l,2.585,.792,5674,cypress)
 planting(q.sub(637.522,409.733),l,3.685,.912,5675,leaf)
 if(!l)return
 let R=rng(5676)
 for(let i=0;i<9;i++)tuft(q,R.b(640.522,642.224),.138,R.b(410.572,412.921),R.b(.311,.587),R.b(.512,.731),R.pick([olive,bluegrass,lime]),R)
 pots(q,634.859,408.192,R,l,.843,0,.354)
 pots(q,639.426,408.705,R,l,1.376,bloom,.142)
 for(let z of [405.119,406.601])cart(q.sub(641.181,z,h),l,z>406?0x3d5041:0x38404c)
 if(l===2){
  for(let z of [410.562,412.916])for(let x of [633.13,635.211]){
   q.pole(x,z,.134,.247,.026,iron,M.METAL)
   q.pole(x,z,.378,.052,.084,0xffe6c8,M.GLOW,.08,8)
   q.pole(x,z,.425,.037,.102,gunmetal,M.METAL,.084,8)
  }
 }
}
export const homerPair={55822:front567,900569:house569}

