// 1101 Emerson as seen from Lincoln and the Emerson crosswalk. The lower
// row of casements follows the porch and its clipped outside corner.
// Materials and trellis details refer to the alterations visible in 2010.
import {cart} from './eastHomeParts.js'
import {lincolnRoofs} from '../geo/lincoln.js'
import {Frame,unit} from './mesh.js'
import {M,pi,cos,sin,abs,hypot,min,max,round,atan2,rng,tint,blend} from './palette.js'
import {sash,spindles} from './carpentry.js'
import {transomDoor,sconce,stairRun,downspout,course} from './woodwork.js'
import {shell,barge,clipped,cedarFence} from './lincolnDetails.js'
import {strapLeaves} from './straps.js'
import {bush,tuft,pots,greens} from './garden.js'

const cocoa=0x644d3e,dark=0x372c24,grain=0x513b2c,roofCol=0x74685b,pine=0x46382c,plank=0x81604a
const shade=0x292621,sill=0x453626,clay=0x9c5440,patina=0x65635a,bronze=0x5f564b,oak=0x615748
export const southHomes={50538:rustic,50615:sideShed,50616:twoCar}
export function lincolnSouth(data){
 // Two spreading live oaks, the first with a pronounced fork toward
 // Lincoln. The one at the turn is just behind the stop sign pole.
 for(let t of data.t){
  if(t[0]===10&&t[1]===854)t.splice(0,9,9.641,849.798,3,17.456,8.768,1.113,0,0,[16,182,74,84,63,-81,17])
  if(t[0]===25.59&&t[1]===849.45)t.splice(0,9,19.884,849.652,3,14.614,7.551,.819,3,0,[16,284,64,137,76,45,-84])
  if(t[0]===35.8&&t[1]===849.7)t.splice(0,10,34.953,849.649,10,4.326,1.813,.132,0,0,[10,3,-24,73,11,19,33])
 }
 // Slender street sapling by the two carts, alongside the agapanthus.
 data.t.push([43.885,849.685,1,4.678,1.294,.092,0,0,[1,13,4,96,-79,-28,64]])
 if(!data.shrub)return
 const remains=[]
 for(let j=0;j<data.shrub.length;j+=3){
  let x=data.shrub[j]/8,z=data.shrub[j+1]/8
  if(x>8.957&&x<43.67&&z>852.206&&z<867.91)continue
  remains.push(data.shrub[j],data.shrub[j+1],data.shrub[j+2])
 }
 data.shrub=remains
}

// A single casement has two small top rows of leaded glass over the
// pale lower light. Vary how far the linen blind has been pulled down.
function light(q,x,y,w,h,n,l,blind=.659,trim=dark){
 const t=q.sub(x,.029,0,y),W=w/n,rx=w*.5,ry=h*.5
 t.box(0,0,0,w+.149,h+.131,.095,trim,M.PLANK)
 const r=rng(t.x*13+t.z*.2+h),shadeColor=0xc5c7bc
 for(let j=0;j<n;j++){
  let u=t.sub((j+.5)*W-rx,.054)
  u.front(0,0,.002,W-.081,h-.064,0x71848a,M.GLASS,[0,0,1,1])
  let e=min(h-.062,h*(blind+r.b(-.077,.059)))
  u.front(0,-ry+.039+e/2,.009,W-.096,e,tint(shadeColor,r.b(.878,1.069)),M.BLINDS,[0,0,1,1])
  if(!l)continue
  u.box(0,h*.113,.037,W,.056,.061,trim,M.PLANK)
  u.box(.004,h*.289,.036,.028,h*.386,.036,trim,M.PLANK)
  u.box(.001,h*.286,.033,W,.024,.033,trim,M.PLANK)
  if(l===2){
   for(let s of [-1,1]){
    u.box((W*.5-.034)*s,0,.026,.049,h,.055,tint(trim,1.157),M.PLANK)
    u.box(0,(ry-.029)*s,.024,W,.053,.054,trim,M.PLANK)
   }
   u.box(.047,h*.071,.062,.081,.024,.029,0xad9666,M.METAL)
   u.front(0,-ry+.047+e,.014,W-.087,.018,0xc0ae96)
  }
 }
 for(let j=1;j<n;j++)t.box(j*W-rx,.002,.061,.059,h,.073,trim,M.PLANK)
 if(!l)return
 for(let s of [-1,1])t.box((rx+.061)*s,0,.014,.13,h+.222,.138,trim,M.PLANK)
 t.box(0,.081+ry,.031,w+.371,.124,.144,tint(trim,1.19),M.PLANK)
 t.box(0,-.053-ry,.05,w+.344,.101,.181,tint(trim,1.093),M.PLANK)
 t.box(0,-.012-ry,.071,w+.422,.043,.228,tint(trim,1.246),M.PLANK)
}
function band(g,w,l){
 for(let y of [1.154,3.042,3.526])g.box(0,y,.027,w+.044,.064,.078,pine,M.PLANK)
 if(l!==2)return
 // Staggered edges and a wider reveal at every fourth shingle course.
 for(let j=0;j<22;j++){
  let h=.693+j*.194
  if(h>4.999)break
  g.front(0,h,.006,w-.042,.008,j%4===0?0x433329:0x553d2d)
 }
 for(let k of [-1,1])g.box(k*(w/2-.063),2.813,.041,.114,4.562,.103,pine,M.PLANK)
}
function rustic(b,row,l,nav){
 const f=new Frame(b)
 garden1101(f,l,nav)
 if(nav){
  for(let key of ['1101porch','1101south','1101back'])nav.poly(lincolnRoofs[key][0],.113)
  nav.rect(f,16.07,862.497,3.62,2.765,.073)
  nav.rect(f,13.595,862.812,1.956,1.893,.053)
  return
 }
 const walls=shell(b,50538,l,cocoa,grain,roofCol,.528)
 const porch=shell(b,'1101porch',l,0x71594b,pine,0x7c6750,.592)
 const deck=shell(b,'1101south',l,cocoa,grain,0x655449,.502)
 const back=shell(b,'1101back',l,0x654839,grain,roofCol,.373)
 const w=f.sub(17.494,858.955,pi/2)
 const casement=porch[0]
 light(casement,.002,2.046,3.589,1.453,5,l,.008)
 light(porch[1],-.023,2.046,1.314,1.453,2,l,.013)
 light(porch[2],0,2.046,1.358,1.453,2,l,.076)
 light(porch[4],0,2.046,2.431,1.451,4,l,.542)
 light(w,-1.697,4.754,1.196,1.176,2,l,.66)
 light(w,.874,4.822,1.273,1.271,2,l,.73)
 // Lincoln elevation, reading from the porch to the alley. The two
 // groups step forward slightly at the projecting gable.
 const north=f.sub(21.288,855.774,pi)
 light(north,1.931,2.158,2.744,1.378,4,l,.645)
 light(north,1.965,4.509,1.636,1.004,2,l,.638)
 const g=f.sub(26.489,855.281,pi)
 light(g,3.818,2.165,1.564,1.402,2,l,.694)
 light(g,.883,2.165,2.833,1.402,4,l,.706)
 light(g,-2.781,2.165,1.606,1.39,2,l,.701)
 light(g,2.115,4.571,1.497,.992,2,l,.546)
 light(g,-.469,4.813,2.072,1.334,3,l,.507)
 light(g,-3.017,4.515,1.361,1.129,2,l,.37)
 for(let [q,x,y,v,h,n]of [
  [walls[1],-1.217,4.514,1.417,1.093,2],[walls[1],1.456,4.514,1.452,1.093,2],
  [walls[3],.233,4.853,3.855,1.283,5],[walls[4],-1.203,4.26,1.91,1.422,3],
  [walls[4],2.031,4.26,1.485,1.423,2],[deck[1],-.121,1.987,4.577,1.163,6],
  [back[4],-.433,1.712,2.127,.907,3],[back[3],.063,1.881,.619,.737,1]
 ])sash(q,x,y,.016,v,h,n,pine,l,3)
 const chimney=f.sub(21.412,858.978)
 chimney.box(0,6.445,0,.863,1.392,1.163,clay,M.BRICK)
 chimney.box(0,7.107,0,.959,.141,1.251,tint(clay,1.14),M.BRICK)
 chimney.box(0,7.228,0,1.026,.101,1.302,0xa5785a,M.BRICK)
 for(let s of [-1,1]){
  chimney.box(.165*s,7.34,.058,.297,.161,.721,0x724830,M.BRICK)
  chimney.box(.165*s,7.397,.058,.375,.061,.792,0x544133,M.METAL)
 }
 threshold(f,l)
 if(!l)return
 band(north.sub(1.897,0),3.791,l)
 band(g,10.394,l)
 barge(f.sub(26.489,854.611,pi),11.551,5.204,1.843,grain,l)
 barge(f.sub(16.777,858.955,pi/2),8.011,5.216,1.251,grain,l)
 barge(f.sub(13.612,858.504,pi/2),6.793,3.18,.863,grain,l)
 let upper=f.sub(16.771,858.941,pi/2),lower=f.sub(13.619,858.523,pi/2)
 for(let [q,y,width,gap,rise]of [[upper,6.446,3.932,.795,.318],[lower,4.032,3.027,.743,.26]]){
  for(let x of [0,-width*.42,width*.42,-width*.835,width*.835]){
   let h=y-.261-abs(x)*rise
   q.box(x,h,-.328,.144,.192,gap+.217,pine,M.PLANK)
   q.box(x,h-.022,.151,.128,.158,.024,0xb59261,M.PLANK)
   q.beam([x,h-.124,-.106],[x,h-.614,-.699],.108,.101,grain,M.PLANK)
  }
 }
 const fret=f.sub(14.392,858.504,pi/2)
 for(let j=-3;j<=3;j++)fret.front(j*.233,3.296,.039,.098,.108,shade)
 for(let [q,width] of [[porch[0],4.35],[porch[1],1.735],[porch[2],1.858],[porch[4],3.114]]){
  for(let y of [.719,1.139,2.931])q.box(0,y,.015,width,.054,.07,pine,M.PLANK)
  course(q,0,.008,width,.546,1.188,cocoa,l,.124)
 }
 downspout(g,-4.969,.012,5.251,bronze,l,.643)
 downspout(north,3.563,0,5.124,bronze,l,.621)
 downspout(porch[4],1.343,.01,3.062,bronze,l,.681)
}


function threshold(f,l){
 const q=f.sub(14.474,862.759,pi/2)
 q.box(0,.501,-1.623,2.723,.831,3.272,grain,M.SHAKE)
 q.box(0,.956,-1.621,2.786,.117,3.311,plank,M.PLANK)
 q.box(.082,2.079,-2.81,2.116,2.299,.643,cocoa,M.SHAKE)
 transomDoor(q,-2.461,1.004,0x923f27,dark,l,3)
 stairRun(q.sub(0,.037),1.849,1.021,5,.342,0x994d34,pine,l)
 q.box(0,3.194,-1.577,2.888,.176,3.894,grain,M.PLANK)
 for(let side of [-1,1]){
  let x=1.163*side
  q.box(x,2.042,-.164,.157,2.257,.162,pine,M.PLANK)
  q.box(x,1.149,-.164,.198,.329,.197,dark,M.PLANK)
  q.box(x,2.897,-.164,.298,.273,.204,dark,M.PLANK)
  if(!l)continue
  q.box(x,2.713,-.163,.233,.103,.223,tint(grain,1.208),M.PLANK)
  q.beam([x,2.302,-.171],[x-.613*side,3.012,-.171],.093,.094,dark,M.PLANK)
  sconce(q,side*.742,2.287,-2.487,l)
  // Handrails end at square redwood newels with small pyramidal caps.
  q.beam([side*.933,1.901,-.047],[side*.933,.999,1.771],.061,.079,grain,M.PLANK)
  for(let i=0;i<14;i++){
   const t=i/13,z=1.694*t
   q.box(side*.934,1.361-.803*t,z,i%13?.042:.111,1.093,i%13?.042:.111,pine,M.PLANK)
  }
  q.box(side*.933,1.134,1.691,.168,.048,.169,cocoa,M.PLANK)
 }
 // The vine frame projects to the edge of the brick walk.
 if(!l)return
 const trellis=f.sub(13.053,863.565)
 for(let z of [-1,1]){
  trellis.box(0,2.734,z*.94,4.552,.184,.118,grain,M.PLANK)
  for(let x of [-1.81,1.77]){
   trellis.box(x,1.473,z*.94,.118,2.72,.124,grain,M.PLANK)
   trellis.box(x,.339,z*.94,.172,.401,.185,dark,M.PLANK)
   trellis.beam([x,2.128,.94*z],[x*.643,2.764,.94*z],.08,.096,pine,M.PLANK)
  }
 }
 let r=rng(1101)
 for(let i=0;i<14;i++){
  let x=(i-6.5)*.308
  trellis.box(x,2.872,0,.076,.134,2.664,plank,M.PLANK)
  for(let j=0;j<4;j++){
   let z=(j-1.53)*.61+r.b(-.164,.163)
   let c=r.pick([0x77522a,0x67682e,0x776130,0x597531,0xa3522c,0x7e7337])
   f.b.spray(trellis.p(x,3.007,z),r()*pi,r.b(.884,1.603),r.b(.86,1.219),r.b(.794,1.26),r()*pi,c,M.SHRUB,[0,1,0])
  }
  if(i<5||i>9){
   let z=i%2?-1.15:.97
   f.b.spray(trellis.p(x,2.73,z),r()*pi,.3,.822,.934,r.b(-.59,.592),0x8a6239,M.SHRUB,[0,.48,z])
  }
 }
}

function pickets(q,w,l,nav,c=0x554033,h=1.042){
 if(nav){nav.rect(q,0,0,w,.108,.043);return}
 const r=rng(w+q.z*.8),n=max(3,round(w/.144)),m=max(1,round(w/2.165))
 const cap=tint(c,1.321)
 if(!l){q.box(0,h*.498+.114,0,w,h,.078,c,M.PLANK);return}
 for(let y of [.268,h-.038])q.box(0,y,-.033,w+.112,.075,.071,tint(c,.796),M.PLANK)
 for(let j=0;j<=m;j++){
  let x=w*(j/m-.5)
  q.box(x,h*.5+.147,0,.121,h+.196,.139,c,M.PLANK)
  q.box(x,h+.252,0,.173,.055,.18,cap,M.PLANK)
  q.pole(x,0,h+.278,.079,.122,plank,M.PLANK,.008,4)
 }
 for(let j=0;j<n;j++){
  let x=w*((j+.5)/n-.5),y=h+r.b(-.016,.016)
  q.box(x,y*.5+.169,.025,.079,y-.058,.027,tint(c,r.b(.893,1.206)),M.PLANK)
  if(l<2)continue
  q.beam([x-.037,y+.148,.026],[x,y+.193,.026],.051,.024,c,M.PLANK)
  q.beam([x+.037,y+.148,.026],[x,y+.193,.026],.051,.024,c,M.PLANK)
  for(let yy of [.265,h-.013])q.front(x,yy,.042,.008,.012,0x997561)
 }
}
function lattice(f,w,l,nav){
 const H=1.816
 if(nav){nav.rect(f,0,0,w,.139,.063);return}
 let c=0x634232
 f.box(0,.872,0,w,1.47,.123,c,M.PLANK)
 f.box(0,1.649,0,w,.127,.163,grain,M.PLANK)
 f.box(0,2.059,0,w+.058,.142,.223,grain,M.PLANK)
 if(!l)return
 let N=round(w/2.131),r=rng(353)
 for(let j=0;j<=N;j++){
  let x=w*(j/N-.5)
  f.box(x,1.143,0,.148,2.091,.183,grain,M.PLANK)
  f.box(x,2.215,0,.183,.073,.217,tint(c,1.314),M.PLANK)
 }
 for(let x=-w*.5+.136;x<w*.5-.13;x+=.168){
  for(let s of [-1,1])f.beam([x-.113*s,1.719,.016*s],[x+.123*s,1.987,.016*s],.033,.026,s<0?plank:grain,M.PLANK)
  f.box(x,.871,.066,.151,1.407,.023,tint(c,r.b(.892,1.092)),M.PLANK)
 }
}


function garden1101(f,l,nav){
 const r=rng(3452)
 pickets(f.sub(9.369,857.418,pi/2),9.095,l,nav)
 pickets(f.sub(9.373,865.469,pi/2),3.276,l,nav)
 pickets(f.sub(11.831,852.873,pi),5.011,l,nav)
 pickets(f.sub(21.828,852.877,pi),14.994,l,nav,0x51382b,1.384)
 lattice(f.sub(36.176,852.964,pi),13.754,l,nav)
 lattice(f.sub(43.011,858.217,-pi/2),10.536,l,nav)
 cedarFence(f.sub(15.262,867.396),11.885,1.747,l,nav,0x89664a)
 if(nav){
  for(let x of [42.597,43.296])nav.rect(f,x,852.312,.591,.639,.016)
  nav.disc(10.959,864.788,.128)
  return
 }
 f.flat(11.346,.134,862.767,4.887,1.718,0x9b6652,M.BRICKWALK)
 f.flat(11.508,.118,857.46,4.187,8.019,0x836743,M.SOIL)
 f.flat(21.755,.119,854.113,24.497,2.037,0x654330,M.SOIL)
 f.flat(41.656,.124,852.045,2.717,1.219,0x918575,M.GRAVEL)
 cart(f.sub(42.61,852.316,3.032),l,0x284767)
 cart(f.sub(43.309,852.325,3.17),l,0x3e473b,1.042)
 // Hinged redwood gate on the Emerson walk.
 const gate=f.sub(9.42,861.995,.075)
 pickets(gate.sub(.86,0),1.722,l,null)
 if(!l)return
 gate.box(1.578,1.014,-.041,.181,.048,.077,bronze,M.METAL)
 for(let s of [-1,1])gate.box(0,.607+.317*s,-.041,.32,.038,.081,bronze,M.METAL)
 // Two narrow trained shrubs standing off the sliding gate.
 for(let X of [30.521,32.639]){
  let f0=f.sub(X,852.751,pi)
  for(let k of [-1,1]){
   let x=.202*k,z=r.b(-.069,.031)
   f0.pipe([0,.114,0],[x,1.117,z],.049,oak,M.BARK,.036,7)
   f0.pipe([x,1.094,z],[x*2.531,2.568,.018],.038,oak,M.BARK,.017,6)
   for(let y of [1.585,2.169,2.441]){
    let end=[x*r.b(.939,4.201),y+.363,.098]
    f0.pipe([x*(y-.119),y,0],end,.014,oak,M.BARK,.007,5)
    for(let s of [-1,1])
     f0.b.spray(f0.p(end[0]+s*.092,y+.498,.094),s*.687,.257,.721,.696,.185*s,r.pick([0x9a7336,0x6f833a,0x67772c]),M.SHRUB,[.18,.372,-.97])
   }
  }
 }
 for(let x=9.899;x<29;x+=r.b(.552,.964)){
  let rad=r.b(.392,.678)
  bush(f,x,.112,r.b(853.377,853.992),rad,r.b(.725,1.553),r.pick([0x405734,0x3f502f,0x615037,0x3e5946]),r,l)
 }
 for(let z=854.089;z<862;z+=r.b(.882,1.287)){
  bush(f,10.317,.112,z,.598,r.b(.698,1.186),r.pick(greens),r,l)
  bush(f,13.464,.112,z,.784,r.b(.823,1.318),r.pick(greens),r,l,r()<.316?0xca6259:0)
 }
 for(let [x,z,w,h] of [[11.421,865.791,.855,1.421],[11.746,857.083,.747,1.781],[13.056,865.866,1.218,1.494],[16.126,865.054,1.46,1.646],[17.159,865.755,1.467,1.941]])
  bush(f,x,.139,z,w,h,r.pick(greens),r,l)
 // Agapanthus around the two young trees. The gap at the base of
 // the crosswalk, the brick driveway and the two curb ramps stay clear.
 if(l===2){
  for(let i=0;i<48;i++){
   let x=r.b(21.001,44.611),z=r.b(849.353,850.106)
   if(x>27.53&&x<31.289||x<25.42&&r()<.53)continue
   strapLeaves(f,x,.134,z,r.b(.721,1.179),r.b(.461,.922),r.pick([0x2e552d,0x3b5e29,0x51702e,0x607830]),r)
  }
  for(let i=0;i<14;i++){
   let x=r.b(34.221,42.137)
   strapLeaves(f,x,.129,852.519,.766,r.b(.502,.694),r.pick(greens),r)
  }
 }
}
function sideShed(b,row,l,nav){
 if(nav)return
 const [s,p,e,n]=shell(b,50615,l,0x704934,grain,0x6a5946,.213)
 sash(p,0,1.41,.041,1.87,.822,3,dark,l,2)
 sash(s,.857,1.365,.011,1.57,.974,2,dark,l,3)
 n.box(.338,1.041,.026,.956,1.873,.109,grain,M.PLANK)
 barge(new Frame(b,42.92,857,-pi*.5),7.01,2.079,1.037,pine,l)
 barge(new Frame(b,38.65,857,pi*.5),7.01,2.079,1.037,pine,l)
}
function twoCar(b,row,l,nav){
 if(nav)return
 const straw=0xcaba98,wheat=0xab9c81,trim=0xeee4cb
 const [s,p,e,n]=shell(b,50616,l,straw,wheat,0x655c50,.202,M.CLAP)
 const f=new Frame(b,47.608,855.639,pi)
 f.flat(0,.133,2.166,5.786,5.828,0x987160,M.BRICKWALK)
 // The brick drive joins the sidewalk. The apron in front is cut
 // directly into the concrete curb, in aprons.js.
 for(let x of [-2.846,2.846])f.flat(x,.135,2.186,.097,5.839,0x81594e,M.BRICKWALK)
 barge(f.sub(-.052,.009),6.839,2.541,1.269,trim,l)
 // Smooth flush overhead door. Fine horizontal breaks catch the sun
 // under the lintel. The dark rubber shoe follows the brick paving.
 n.box(-.014,1.291,.049,4.993,2.309,.089,0x675e50,M.MATTE,31)
 n.box(-.014,1.289,.106,4.906,2.246,.047,0xbaaf96,M.METAL,31)
 n.box(-.014,.161,.131,4.922,.038,.024,0x514d40,M.MATTE,31)
 for(let k of [-1,1]){
  n.box(k*2.516-.014,1.323,.112,.137,2.402,.223,trim,M.PLANK,31)
  n.box(k*2.951,1.333,.079,.116,2.397,.161,0xcfc6ae,M.PLANK,31)
  if(!l)continue
  n.box(k*2.445-.014,1.306,.169,.026,2.284,.054,wheat,M.METAL,31)
  n.box(k*2.756,2.033,.075,.106,.225,.093,0x645747,M.METAL,31)
  n.box(k*2.756,2.043,.146,.093,.164,.081,0xcfc1a8,M.GLASS)
  n.box(k*2.756,2.139,.14,.141,.044,.139,0x514d43,M.METAL)
  n.box(k*2.756,1.946,.144,.118,.022,.104,0x787064,M.METAL)
 }
 n.box(-.014,2.497,.126,5.188,.119,.238,trim,M.PLANK)
 if(!l)return
 n.box(-.014,2.561,.13,5.266,.044,.268,0xf3e9d0,M.PLANK)
 for(let j=1;j<4;j++){
  let y=.166+.5615*j
  n.front(-.014,y,.131,4.885,.008,0x968a76,M.METAL)
  n.front(-.014,y+.007,.132,4.885,.005,0xd3c5a7,M.METAL)
 }
 for(let x of [-2.293,2.293]){
  n.box(x,2.367,.181,.048,.122,.056,0xc3af90,M.PLANK)
  n.beam([x,2.305,.166],[x,2.45,.242],.049,.063,0xc9b695,M.PLANK)
 }
 if(l===2){
  n.box(.019,.435,.164,.192,.026,.048,0x9f9482,M.METAL)
  for(let s of [-1,1])n.box(.019+s*.077,.431,.146,.028,.039,.043,0x7f7568,M.METAL)
  for(let k=0;k<7;k++)n.box(-2.77,1.289+.015*k,.05,.089,.01,.044,0x7d7466,M.METAL)
 }
 sash(s,0,1.618,.017,1.779,.843,2,wheat,l,3)
}

