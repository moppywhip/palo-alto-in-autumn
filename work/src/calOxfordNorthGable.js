// New two-storey house next to the old stone office. The low front
// canopy and long single-storey ridge in the older scan have gone.
import {M,pi,tint} from './palette.js'
import {downpipe} from './calAshMasonry.js'
import {solids} from './calAshPlan.js'
import {facet} from './willowApproachCraft.js'
import {gable,hip,sash,postLight,stovepipe,stoop} from './calOxfordNorthJoinery.js'

const ivory=0xf2ede2,casing=0xe6e1d5,warm=0xd2c9b6,dark=0x303338,roof=0x494442,
 plank=0x565150,door=0x433634,silver=0xb6ad9e
export const gableFrame=f=>f.sub(-213.966,-327.734,.00601)
function upperOpening(q,l,x,y,w,h,blind,n=3){
 const p=q.sub(x,.022,0,y)
 p.box(0,0,0,w+.124,h+.152,.092,casing,M.PLANK,29)
 p.box(0,0,.059,w,h,.084,dark,M.METAL,29)
 const W=(w-.096)/n,H=h-.082
 for(let i=0;i<n;i++){
  const u=(i+.5-n/2)*W,d=blind*(i===1?.818:1)
  p.front(u,-d*H/2,.104,W-.042,(1-d)*H,0x414756,M.WINDOW)
  p.front(u,(1-d)*H/2,.106,W-.042,d*H,0x817a73,M.BLINDS)
  if(!l)continue
  for(let j=1;j<4;j++)p.box(u,H*(j/4-.5),.119,W-.037,.024,.035,plank,M.METAL,61)
  if(i)p.box(u-W/2,0,.124,.057,H,.073,dark,M.METAL,13)
  if(l===2)p.box(u,0,.117,.017,H,.031,dark,M.METAL,13)
 }
 p.box(0,-h*.5-.064,.089,w+.114,.048,.152,casing,M.PLANK,61)
}
function garage(q,l){
 // Recess the overhead door into a lined reveal below the gable.
 q.box(2.228,1.437,.022,3.959,2.702,.157,warm,M.PLANK,29)
 q.box(2.228,1.371,.102,3.648,2.526,.128,0x635b52,M.METAL,29)
 q.front(2.228,1.354,.17,3.564,2.422,0xddd9ce,M.PLANK)
 for(let j=0;j<4;j++){
  const x=.893+j*.894
  q.front(x,2.241,.174,.749,.408,dark,M.METAL)
  q.front(x,2.244,.176,.673,.321,0x68737a,M.WINDOW)
  if(!l)continue
  for(let i=0;i<3;i++){
   const y=.51+i*.546
   q.front(x,y,.175,.793,.451,0xbdb6ac,M.PLANK)
   q.front(x,y,.178,.727,.396,casing,M.PLANK)
   q.box(x,y-.253,.183,.886,.016,.019,0xbcb7ad,M.METAL,29)
  }
  if(l===2)q.box(x,2.241,.193,.019,.33,.026,dark,M.METAL,13)
 }
 if(l)for(let s of [-1,1]){
  q.box(2.228+1.923*s,1.433,.132,.148,2.576,.172,ivory,M.PLANK,29)
  q.box(2.228+1.927*s,.402,.132,.236,.556,.281,0x958574,M.STONE,29)
 }
 q.box(2.228,2.716,.139,4.073,.176,.217,casing,M.PLANK,61)
}
function lanterns(q,l){
 const f=q.sub(-1.267,-1.549),r=f.sub(0,.034)
 r.box(0,1.781,.032,1.727,2.349,.124,casing,M.PLANK,29)
 r.front(0,1.737,.106,1.502,2.218,dark,M.PLANK)
 r.front(0,1.721,.112,1.052,2.193,door,M.PLANK)
 for(let s of [-1,1]){
  r.front(s*.636,1.926,.117,.143,1.618,0x76736c,M.WINDOW)
  r.front(s*.221,1.387,.12,.359,1.228,tint(door,.756),M.PLANK)
  r.front(s*.221,1.387,.122,.278,1.109,tint(door,1.161),M.PLANK)
  if(l){
   r.box(s*.562,1.756,.124,.052,2.243,.038,plank,M.PLANK,13)
   r.box(s*.382,2.475,.122,.034,.539,.046,plank,M.PLANK,13)
  }
 }
 r.front(0,2.464,.125,.721,.505,0x58626a,M.WINDOW)
 if(l){
  r.box(0,2.461,.138,.713,.033,.028,dark,M.PLANK,61)
  r.box(0,2.462,.142,.027,.513,.039,dark,M.PLANK,13)
  r.box(.414,1.654,.161,.058,.274,.082,silver,M.CHROME,29)
  for(let j=0;j<2;j++)r.box(.417,1.617-.169*j,.214,.032,.152,.037,dark,M.METAL,29)
  r.box(0,.628,.121,1.672,.056,.273,silver,M.METAL,29)
 }
 postLight(q.sub(0,.154),l,.125,2.353)
 postLight(q.sub(0,-1.547),l,-2.305,2.471)
}
function column(q,l,x){
 const p=q.sub(x,-.143)
 p.box(0,.934,0,.434,.718,.434,0x8e8072,M.CUT_STONE,15)
 p.box(0,1.314,0,.517,.136,.517,0xc6b6a4,M.STONE)
 p.box(0,2.101,0,.318,1.527,.318,casing,M.PLANK,15)
 p.box(0,2.883,0,.447,.177,.456,ivory,M.PLANK)
 if(l)for(let side of [-1,1])p.box(0,2.117,.157*side,.271,1.316,.039,ivory,M.PLANK,29)
}
function porch(q,l){
 q.box(-2.428,.317,-.871,4.947,.639,1.66,0x978b7e,M.CUT_STONE,29)
 q.box(-2.428,.629,-.853,4.979,.078,1.712,0xc7bcab,M.STONE,29)
 q.box(-2.413,2.991,-.803,5.284,.229,1.975,ivory,M.PLANK,47)
 for(let x of [-4.577,-2.421,-.166])column(q,l,x)
 upperOpening(q.sub(0,-1.549),l,-3.563,1.939,1.502,1.246,.149,2)
 lanterns(q,l)
 // Open slats on the west half of the porch. The stairs are on
 // the right and share a low cap with its two flank columns.
 const p=q.sub(-3.504,-.137)
 for(let h of [.866,1.476])p.box(0,h,0,1.818,.083,.077,dark,M.METAL,61)
 for(let i=-7;i<=7;i++)p.box(i*.112,1.169,0,.023,.627,.026,dark,M.METAL,15)
}
function walls(q,l){
 // Offset the garage by the depth of the shaded front porch.
 q.box(-.329,3.262,-9.281,9.216,6.427,15.464,ivory,M.CLAP,15)
 q.box(-2.422,4.661,-1.116,5.043,3.417,.884,ivory,M.CLAP,45)
 q.box(2.212,3.232,-.815,4.272,6.45,1.63,ivory,M.CLAP,5)
 q.sub(.076,0,pi/2).front(-.824,3.274,.001,1.648,6.485,ivory,M.CLAP)
 q.box(2.184,3.242,.051,4.553,.117,.151,casing,M.PLANK,61)
 q.box(-.322,.442,-9.349,9.298,.592,15.492,0xb1a18d,M.STUCCO,14)
 for(let [x,z] of [[-.012,-.083],[-4.882,-.641],[4.311,.008]])
  q.box(x,4.804,z,.149,3.182,.191,casing,M.PLANK,29)
 upperOpening(q,l,2.177,4.782,2.791,1.929,.188)
 upperOpening(q.sub(0,-.672),l,-2.524,4.773,2.991,1.933,.241)
 for(let side of [-1,1]){
  const r=q.sub(side<0?-4.936:4.279,0,-side*pi/2)
  for(let z of [3.192,7.342,10.997,13.221,15.767]){
   sash(r,l,side*z,4.771,z<10?1.623:1.291,1.518,2,.238+(z%1)*.362,casing,2)
   if(z>4)sash(r,l,side*z,1.759,1.418,1.364,2,.417,casing,2)
  }
  downpipe(r,l,16.891*side,6.47,.109,dark)
 }
 const back=q.sub(0,-17.013,pi)
 for(let x of [2.856,-.338,-2.718])for(let h of [1.631,4.854])
  sash(back,l,x,h,1.73,1.505,2,.495,ivory,2)
 garage(q,l)
 porch(q,l)
}
function roofwork(q,l){
 hip(q.sub(-.334,-8.524),l,10.021,17.879,6.484,8.139,roof,dark,4.343)
 gable(q.sub(2.212,0),l,4.272,5.782,6.381,7.423,
  {base:6.457,c:roof,trim:dark,side:ivory})
 gable(q.sub(-1.265,.193),l,2.497,1.431,3.097,3.703,
  {base:3.064,c:roof,trim:dark,side:ivory,back:false})
 facet(q,[-5.211,.179,-2.178,.179,-2.178,-.903,-5.211,-.903],
  (x,z)=>3.17-.296*z,roof,M.SHAKE,.115,ivory)
 q.box(-3.668,3.114,.184,3.13,.111,.092,dark,M.PLANK,61)
 q.beam([-5.202,3.065,.185],[-5.202,3.367,-.903],.121,.089,dark,M.PLANK)
 if(l){
  // Two dark roof arrays and a pair of square lights show on
  // opposing slopes, just inside the edges of the main hip.
  for(let [a,b,z,n] of [[2.199,4.189,-3.653,4],[-2.019,-.551,-7.143,5]]){
   const h=x=>8.197-Math.sign(a)*(x+.334)*1.655/5.0105
   facet(q,[a,z,b,z,b,z-n*1.032,a,z-n*1.032],h,0x222d39,M.WINDOW,.081,plank)
   if(l===2)for(let i=0;i<=n;i++){
    const v=z-i*1.032
    q.beam([a,h(a)+.008,v],[b,h(b)+.008,v],.022,.031,silver,M.METAL)
   }
  }
  for(let [x,z] of [[2.471,-14.589],[1.394,-15.789]]){
   const k=x>2?(x=>8.298-1.655*(x+.334)/5.0105):((x,z)=>8.298+1.655*(z+12.867)/4.5965)
   facet(q,[x-.499,z+.557,x+.499,z+.557,x+.499,z-.557,x-.499,z-.557],
    k,0x596675,M.WINDOW,.232,silver)
  }
  stovepipe(q,l,-2.553,-6.138,7.357,.517,0x898883,true)
  stovepipe(q,l,.562,-9.963,7.798,.526,0x918f84,true)
 }
}
export function houseByStone(f,l,g){
 const q=gableFrame(f)
 stoop(q.sub(-1.267,-.016),l,g,0,.667,3,1.759,.234)
 if(g){
  solids(g,q,[[-4.937,4.281,-17.013,-1.548],[-4.931,4.34,-1.568,-.023]])
  return
 }
 walls(q,l)
 roofwork(q,l)
}
