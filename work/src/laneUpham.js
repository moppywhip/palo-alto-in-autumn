import {Frame} from './mesh.js'
import {pi,abs,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {iron,paper,pane,door} from './millwork.js'
import {pots} from './garden.js'
import {walls,sash,bracket,lantern,emblem} from './laneDetails.js'

import {display} from './laneGlass.js'

import {gable} from './lanePerry.js'

// The big office behind 431 Waverley ends at the 1897 Stroner house.
// Both entrances, the link roofs and the enclosed side court are on one
// parcel. The raised roof lantern is on the link, not on the house.
const stone=0xe3ddd3,stucco=0xcfc7ba,steel=0xa6a5a4,milk=0xeee9dc,
 zinc=0x817e77,blue=0x2255a8,shale=0x584e46,plank=0xb3aaa0,ash=0x665d57

function amexPlaque(q,x,y,z,l){
 const t=q.sub(x,z)
 t.box(0,y,0,.769,.792,.079,blue,M.METAL)
 let logo=emblem('amex',239,239,[
  ['AMERICAN',120,98,229,33,'Sans',865,-.76],['EXPRESS',119,134,212,35,'Sans',819,-1.45]
 ])
 t.front(0,y,.042,.725,.758,paper,M.SIGN,logo)
 if(l===2)for(let s of [-1,1])for(let d of [-1,1])t.disk(.339*s,y+.355*d,.046,.008,.008,steel,M.CHROME,7)
}
function desk(t,l,w,k){
 if(!l)return
 // Desks face the street below a grid of office lights.
 const white=0xe3ddd4
 for(let j=0;j<2;j++){
  let z=-1.267-j*2.163
  t.box(0,.923,z,w-.39,.061,.692,white,M.MATTE)
  t.box(0,2.782,z,w-.591,.059,.382,0xfff5db,M.GLOW)
  for(let s of [-1,1]){
   let x=s*(w*.272)
   t.box(x,.562,z,.339,.688,.613,0xe3ded6,M.METAL)
   t.box(x,1.165,z+.188,.121,.422,.044,0x676158,M.METAL)
   t.box(x,1.344,z+.181,.638,.379,.072,k?0x444449:zinc,M.METAL)
   t.box(x,.948,z-.61,.444,.774,.144,iron,M.MATTE)
  }
 }
}
function office(b,r,l){
 // Western half of the front sits forward. Four tightly-spaced casements
 // above the off-centre entrance, then two shaded windows farther apart.
 let a=new Frame(b,352.674,-79.849,pi/2)
 let b1=a.sub(8.234,-.438)
 const W=8.233,D=32.61
 let side=new Frame(b,368.969,-79.845,pi)
 side.front(0,3.208,0,D,6.424,stone,M.STUCCO)
 side.box(0,6.516,.008,D+.024,.272,.166,zinc,M.METAL)
 side.front(0,3.206,-14.733,D,6.437,stucco,M.STUCCO)
 new Frame(b,385.238,-72.486,-pi/2).front(0,3.269,0,14.741,6.541,stucco,M.STUCCO)
 b.poly([[352.682,-79.842,352.682,-71.615,353.119,-71.615,353.119,-65.115,385.239,-65.115,385.239,-79.846]],6.541,0xc1bdb2,M.GRAVEL)
 let z=a.sub(W,-.221,-pi/2)
 z.front(0,3.807,0,.449,7.569,stone,M.STUCCO)
 for(let [j,f] of [a,b1].entries()){
  let w=j?6.487:W,y=j?7.297:7.614
  let c=j?0xdcd7ce:stone,coat=0x9da3a5
  let up=(j?[1.923,4.906]:[.999,2.704,4.424,6.206]).map(x=>[x,j?1.426:1.482,4.379,5.752])
  walls(f,0,w,3.286,y,up,c)
  for(let [x,B,h,H] of up){
   let u=sash(f,l,x,B,h,H,c,j?steel:0xbab7b3,2,j?0:5.039,.186,.046,j?coat:0x908a81)
   if(l&&!j)u.box(0,5.086,.016,B,.021,.071,0x787776,M.METAL)
  }
  f.box(w*.5,y+.037,-.245,w,.111,.648,steel,M.METAL)
  f.box(w/2,y-.475,-.49,w,.941,.183,tint(c,.87),M.STUCCO)
  f.box(w/2,5.946,-.008,w,.018,.033,tint(c,.789),M.STUCCO)
  if(l===2){
   for(let x of j?[.417,w-.393]:[.236,3.56,6.951])f.box(x,5.073,.002,.012,1.639,.021,0xc2b9ae,M.CONCRETE)
  }
  let win=j?[2.813,4.631]:[2.168,3.718]
  walls(f,0,w,.025,3.286,j?[[...win,.216,2.851]]:[[...win,.226,2.851],[5.425,1.935,.156,2.867]],c)
  let q=display(f,l,...win,2.851,0,0,null,{sill:.216,spacing:1.276,trim:steel,cross:1.109,wall:0xdbd6cd,ceiling:milk,paving:0x93897a,d:5.332,coating:.591})
  q.box(0,2.026,.024,win[1],.039,.077,steel,M.METAL)
  desk(q,l,win[1],j)
  if(j){
   sign(f,w-.974,6.909,.091,1.021,.349,'431',iron,'Sans',764,3)
   continue
  }
  let d=display(f,l,5.425,1.934,2.869,0,1.383,'',{depth:.518,trim:steel,frame:stucco,cross:2.471,sill:.218,wall:0x998a7d,d:4.52})
  d.box(0,.19,.283,1.94,.089,.628,0xa19a8f,M.STONE)
  sign(q,1.283,2.557,.016,.732,.295,'431',milk,'Sans',452,3)
  if(l){
   d.box(0,1.117,-3.446,1.701,2.011,.537,0x9f7b55,M.PLANK)
   f.box(4.799,1.466,-.044,.107,.241,.103,iron,M.METAL)
   f.box(.227,3.117,.102,.144,.188,.146,0x943e2d,M.METAL)
  }
  amexPlaque(f,7.227,1.506,.083,l)
  let name='AMERICAN EXPRESS'
  sign(f,3.406,7.069,.041,6.07,.406,name,0x645c56,'Sans',711,4)
  sign(f,3.408,7.108,.087,6.072,.406,name,0xaeada9,'Sans',711,4)
 }
 if(!l)return
 for(let [x,z] of [[358.871,-77.193],[360.195,-68.338],[368.387,-70.154],[374.681,-75.546],[379.947,-68.734]]){
  let v=new Frame(b,x,z,0,6.55)
  v.box(0,.479,0,1.874,.953,2.331,0x979892,M.METAL)
  v.box(0,.958,0,1.909,.063,2.373,0xb1afa4,M.METAL)
  v.pole(.148,-.173,.994,.037,.491,iron,M.METAL,.491,11)
  for(let j=0;j<7;j++)v.front(0,.325+j*.062,1.173,1.671,.028,shale)
 }
}
function link(b,r,l){
 const q=new Frame(b,395.389,-73.653)
 q.box(0,2.794,0,7.962,5.621,13.464,stucco,M.STUCCO)
 q.box(0,5.651,0,8.174,.196,13.613,steel,M.METAL)
 // Broad raised monitor, almost flat roof. The return to the office
 // steps down in the centre of the parcel.
 gable(q.sub(-.263,2.086),l,3.497,5.001,5.779,.629,zinc,steel,steel,M.METAL)
 q.box(-6.998,1.754,-1.017,6.368,3.538,11.51,stone,M.STUCCO)
 q.box(-6.993,3.524,-1.015,6.457,.203,11.644,steel,M.METAL)
 q.box(-7.884,4.059,6.912,4.578,8.112,3.216,stone,M.STUCCO)
 q.box(-7.884,8.186,6.906,4.748,.241,3.38,zinc,M.METAL)
 q.box(4.888,1.783,-.997,2.031,3.356,10.99,stone,M.STUCCO)
 q.box(4.888,3.523,-.995,2.11,.14,11.106,steel,M.METAL)
 let n=q.sub(0,-6.779,pi)
 n.box(6.949,.943,-.04,6.046,1.87,.197,0x796d60,M.PLANK)
 n.box(7.293,1.916,.049,6.237,.123,.223,ash,M.PLANK)
 if(!l)return
 for(let x of [-2.32,.221,2.727]){
  pane(n,x,1.982,1.123,3.077,2,steel,23,l,.063,2.456)
  n.box(x,1.046,.045,2.148,.163,.266,steel,M.STONE)
 }
 for(let x of [-3.596,3.582])n.pole(x,.051,.151,5.511,.064,zinc,M.METAL)
 for(let i=0;i<38;i++)n.box(4.105+.152*i,1.003,.087,.021,1.755,.054,0x54483f,M.PLANK)
}

function casing(q,l,x,b,w,h,n=1,top=false){
 // Painted trim with an oversailing drip cap, bead and apron.
 let u=q.sub(x,0)
 let y=b+h/2
 u.box(0,y,.046,w+.237,h+.207,.124,milk,M.PLANK)
 u.box(0,b+h+.105,.116,w+.296,.099,.131,stone,M.PLANK)
 u.box(0,b-.075,.138,w+.347,.103,.208,milk,M.PLANK)
 pane(u,0,w,b,b+h,n,ash,23,l,.133,b+h*.508,.044,top?0x94908a:0x978977)
 if(l===2){
  if(!top)for(let j=0;j<n;j++){
   let x=(j+.5)*w/n-w/2
   u.box(x,b+h*.769,.162,.031,h*.458,.027,milk,M.PLANK)
  }
  for(let s of [-1,1])u.box(s*(w*.5-.063),b-.184,.105,.132,.168,.167,milk,M.PLANK)
 }
}
function stroner(b,r,l){
 let f=new Frame(b,414.714,-75.705,-pi/2)
 f.box(0,3.008,-6.787,7.406,5.923,13.639,plank,M.CLAP)
 f.box(0,.431,-6.794,7.537,.677,13.671,ash,M.BRICK)
 f.box(0,.795,-6.795,7.618,.082,13.712,milk,M.PLANK)
 gable(f.sub(0,.314),l,8.022,14.418,5.806,3.056,shale,plank,milk,M.CLAP)
 // Offset gable on the side overlooking the enclosed court.
 let dormer=f.sub(-4.038,-6.87,pi/2)
 dormer.box(0,4.699,-.376,3.297,2.23,.853,plank,M.CLAP)
 gable(dormer.sub(0,.076),l,3.831,2.684,5.773,1.882,shale,plank,milk,M.CLAP)
 casing(dormer,l,0,4.46,1.362,1.676,2,true)
 for(let s of [-1,1]){
  let q=f.sub(s*3.702,-6.701,-s*pi/2)
  q.box(0,5.627,.039,13.861,.249,.148,milk,M.PLANK)
  q.box(0,3.682,.024,13.645,.083,.08,milk,M.PLANK)
  for(let x of [-4.651,-.953,2.919,4.873]){
   if(s>0)casing(q,l,x,1.493,1.159,1.758)
   if(s<0&&abs(x)<2)continue
   casing(q,l,x,4.046,1.048,1.288,1,true)
  }
  for(let x of [-6.679,6.648])q.box(x,3.39,.061,.163,5.075,.141,milk,M.PLANK)
  if(l===2)bracket(q,l,13.821,5.756,.237,.596,stone,.089)
 }
 casing(f,l,-1.819,4.593,1.681,1.714,2,true)
 casing(f,l,1.288,4.593,1.664,1.714,2,true)
 f.box(0,7.479,.337,.649,.781,.078,milk,M.PLANK)
 f.front(0,7.482,.381,.554,.668,ash,M.PLANK)
 if(l)for(let j=0;j<8;j++)f.box(0,7.209+j*.077,.394,.518,.044,.061,plank,M.PLANK)
 // Projecting enclosed porch and the separate door at its right.
 let p=f.sub(-.814,1.123)
 p.box(0,2.033,-.541,5.685,3.892,1.183,plank,M.CLAP)
 p.box(0,.628,-.51,5.716,1.118,1.243,0x81766d,M.BRICK)
 p.box(0,1.191,-.528,5.768,.135,1.276,milk,M.PLANK)
 p.box(0,3.625,-.602,6.088,.302,1.524,stone,M.PLANK)
 casing(p.sub(0,.049),l,-1.298,1.436,2.463,1.836,2)
 casing(p.sub(0,.049),l,1.306,1.436,2.373,1.836,2)
 for(let s of [-1,1]){
  p.box(2.767*s,2.452,.07,.176,2.309,.155,milk,M.PLANK)
  if(l)casing(p.sub(2.849*s,-.557,-s*pi/2),l,0,1.49,.764,1.774)
 }
 gable(p.sub(-.857,.181),l,4.267,1.524,3.834,.911,shale,plank,milk,M.CLAP)
 p.box(2.334,3.817,-.564,2.175,.17,1.699,ash,M.PLANK)
 let e=f.sub(2.829,.12)
 e.box(0,1.979,.003,1.488,2.608,.202,milk,M.PLANK)
 e.box(0,1.982,.097,1.196,2.387,.152,0x594239,M.PLANK)
 e.front(0,2.213,.181,.963,1.639,0xb1a291,M.WINDOW)
 e.box(0,1.099,.189,.927,.391,.043,0x71594e,M.PLANK)
 e.box(-.457,1.817,.238,.048,.361,.074,0xb4a483,M.CHROME)
 sign(e,0,3.361,.13,.595,.227,'430',iron,'Fraunces')
 e.box(0,.476,.584,1.857,.712,1.194,0x88786c,M.BRICK)
 for(let j=0;j<4;j++){
  let h=.149+.171*(4-j)
  e.box(0,h*.5,1.343+j*.294,1.756,h,.301,0x827466,M.BRICK)
 }
 for(let y of [-1,1]){
  e.box(.821*y,2.158,1.09,.136,2.662,.146,milk,M.PLANK)
  if(l){
   e.pole(.823*y,2.361,.249,.958,.027,iron,M.METAL)
   e.pipe([.823*y,2.366,1.188],[.823*y,1.074,1.855],.032,iron,M.METAL)
  }
 }
 e.box(0,3.476,.619,2.047,.208,1.612,milk,M.PLANK)
 amexPlaque(f,2.171,2.146,1.242,l)
 // Four ceiling bays and a deep side gate below the south-facing dormer.
 let c=new Frame(b,414.133,-68.377,-pi/2)
 c.box(0,1.348,-.189,6.965,2.533,.384,ash,M.PLANK)
 c.box(0,2.586,.027,7.106,.103,.401,milk,M.PLANK)
 c.box(0,.257,.006,6.935,.319,.461,stone,M.STONE)
 for(let i=0;i<=4;i++)c.box(i*1.686-3.371,1.493,.069,.171,2.807,.234,milk,M.PLANK)
 c.box(-1.491,1.32,1.384,3.369,2.478,2.794,plank,M.CLAP)
 c.box(-1.493,2.598,1.406,3.622,.149,3.013,milk,M.PLANK)
 let a=c.sub(-1.403,2.797)
 a.box(0,1.291,.012,1.873,2.258,.128,shale,M.PLANK)
 a.box(0,1.32,.099,.073,2.244,.105,ash,M.PLANK)
 if(l){
  for(let j=0;j<10;j++)a.box((j-4.5)*.174,1.283,.086,.149,2.102,.042,0x736453,M.PLANK)
  for(let j=0;j<31;j++)c.box(1.818+j*.083,1.486,.057,.022,2.038,.105,plank,M.PLANK)
  c.box(-.073,2.913,-6.207,2.541,.606,12.286,ash,M.PLANK)
  for(let j=0;j<4;j++){
   let u=c.sub(.35,-.731-j*3.348)
   u.box(0,3.497,0,6.158,.167,.228,plank,M.PLANK)
   u.box(0,3.579,-1.324,1.292,.11,2.556,stone,M.FABRIC)
  }
  for(let [x,z] of [[-2.771,3.205],[2.801,1.024],[6.182,2.642]])pots(c,x,z,rng(x*137),l,1.122)
 }
}
export const amexBuilding={59409:office,59411:link,57617:stroner}
export function amexBarrier(g,r){
 switch(r[0]){
  case 59409:
   g.poly([352.682,-79.842,352.682,-71.615,353.119,-71.615,353.119,-65.115,385.239,-65.115,385.239,-79.846])
   break
  case 59411:
   g.poly([385.113,-80.437,385.113,-65.044,389.962,-65.044,389.962,-66.876,401.184,-66.876,401.184,-80.437])
   break
  case 57617:
   g.poly([400.955,-79.437,400.955,-65.051,417.104,-65.051,417.104,-69.969,414.263,-69.969,414.263,-71.961,415.966,-71.961,415.966,-77.529,417.234,-77.529,417.234,-79.437])
   g.disc(417.338,-65.606,.411)
   g.disc(415.157,-71.178,.414)
   g.disc(416.775,-74.559,.428)
   break
  default:return false
 }
 return true
}

