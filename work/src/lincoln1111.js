// 1111 Emerson. The gambrel shows end-on between the two houses.
// The street sees the steep roof, its two dormers and the low entry.
import {lincolnRoofs} from '../geo/lincoln.js'
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {lathe,sash,spindles,stairs} from './carpentry.js'
import {transomDoor,sconce,downspout} from './woodwork.js'
import {roof} from './roof.js'
import {shell,cedarFence,clipped} from './lincolnDetails.js'
import {coursing} from './lincolnPair.js'
import {bush,greens,tuft} from './garden.js'
import {strapLeaves} from './straps.js'
import {sign} from './atlas.js'

const cedar=0x89604a,umber=0x684b3a,stone=0x958777,trim=0xe8dfc8,eaves=0xcfc3a8
const bottle=0x45493a,slate=0x7e6957,glass=0x93a299,oxide=0x7f5d45
export const laumeisterHomes={50613:laumeister,50614:garage}
export function laumeisterGarden(data){
 // The automatic crown centre is over the driveway. Keep the trunk
 // beside the fence and leave room between its buttress and the concrete.
 for(let t of data.t)if(t[0]===27.5&&t[1]===869)t[1]=867.208
 if(!data.shrub)return
 const out=[]
 for(let j=0;j<data.shrub.length;j+=3){
  const x=data.shrub[j]/8,z=data.shrub[j+1]/8
  if(x>8.86&&x<41.008&&z>867.904&&z<883.5)continue
  out.push(...data.shrub.slice(j,j+3))
 }
 data.shrub=out
}

function jambs(q,x,w,base,head,l){
 for(let s of [-1,1]){
  q.box(x+s*(w*.5+.086),(base+head)/2,.062,.126,head-base,.142,trim,M.PLANK)
  if(l===2)q.box(x+s*(w*.5+.096),(base+head)/2,.131,.067,head-base-.013,.029,eaves,M.PLANK)
 }
 q.box(x,head+.043,.092,w+.32,.095,.182,trim,M.PLANK)
 if(l)q.box(x,head+.102,.118,w+.398,.039,.237,trim,M.PLANK)
}

function porch(f,l){
 const q=f.sub(17.862,874.823,pi/2),level=.653
 // A low cast porch under its own short hip. The turn of the steps
 // sits below the edge of the landing, not in front of the columns.
 const [,survey]=lincolnRoofs['1111entry']
 roof(f.b,{9:[0],10:survey},l,{color:cedar,trim,shingles:slate,finish:M.ROOF,side:M.SHAKE})
 q.box(0,.354,.737,2.896,.548,1.581,stone,M.STONE)
 q.box(0,.599,.755,2.962,.108,1.627,0xb7a48e,M.CONCRETE)
 stairs(q.sub(0,1.54),1.782,level,l,trim,true,.32,0xa79784)
 q.box(0,2.83,1.304,2.93,.233,.287,trim,M.PLANK)
 q.box(0,2.959,.684,2.872,.067,1.472,eaves,M.PLANK)
 q.box(0,3.016,1.308,2.969,.184,.219,eaves,M.PLANK)
 q.box(0,2.972,1.478,3.029,.074,.132,trim,M.PLANK)
 for(let s of [-1,1]){
  lathe(q,1.286*s,1.307,level,2.104,.144,trim,l)
  q.box(1.302*s,2.803,.661,.266,.228,1.266,trim,M.PLANK)
  q.box(1.395*s,2.928,.647,.189,.055,1.281,eaves,M.PLANK)
  spindles(q.sub(s*1.299,.656,pi/2),0,0,level,1.299,.793,trim,l,false)
  sash(q,s*.794,1.805,.014,.289,1.814,1,trim,l,2,glass)
 }
 transomDoor(q,.028,level,0x854029,trim,l,3)
 if(!l)return
 for(let s of [-1,1])sconce(q,s*1.147,2.216,.059,l)
 sign(q,0,2.831,1.453,.443,.141,'1111',0x3c3024,'Fraunces',620,6)
 for(let u=-1.112;u<1.205;u+=.111)q.box(u,2.919,.606,.008,.017,1.201,0xa3957e,M.PLANK)
 q.box(.974,1.379,.159,.32,.236,.159,bottle,M.METAL)
 q.box(.974,1.502,.173,.362,.046,.193,oxide,M.METAL)
}

function street(f,q,l){
 const left=874.817,right=879.434
 porch(f,l)
 coursing(q,9.488,.527,3.08,umber,l)
 for(let [j,z] of [left,right].entries()){
  const [top]=shell(f.b,'1111d'+j,l,cedar,eaves,slate,3.733,M.SHAKE,M.ROOF,null)
  sash(top,0,5.198,.031,1.706,1.439,2,trim,l,3,glass)
  jambs(top,0,1.715,4.356,5.939,l)
  top.box(0,4.343,.081,2.168,.136,.17,eaves,M.PLANK)
  if(l){
   top.box(0,4.262,.068,2.048,.047,.146,trim,M.PLANK)
   for(let side of [-1,1])top.box(side*1.011,5.104,.03,.089,2.037,.159,eaves,M.PLANK)
  }
 }
 // Larger paired lower sash, with a single narrow opening by the entrance.
 const r=f.sub(17.862,right,pi/2)
 sash(r,0,1.93,.041,2.672,1.806,3,trim,l,3,glass)
 jambs(r,0,2.679,.962,2.879,l)
 sash(q,-.397,2.134,.028,.605,1.237,1,trim,l,2,glass)
 if(!l)return
 q.box(0,2.96,.504,10.438,.146,.243,trim,M.PLANK)
 q.box(0,3.041,.703,10.501,.089,.127,eaves,M.PLANK)
 for(let x of [-4.598,4.592]){
  q.box(x,1.746,.035,.161,2.407,.137,trim,M.PLANK)
  downspout(q,x,.083,3.043,oxide,l,.653)
 }
 // The copper half-round gutter stops where the porch cuts through.
 for(let [x,w]of [[-4.739,1.018],[2.253,5.924]])q.pipe([x-w*.5,3.062,.761],[x+w*.5,3.062,.761],.061,oxide,M.METAL,.061,9)
 if(l===2)for(let i=0;i<21;i++){
  const x=-4.916+i*.493
  if(x> -4.198&&x< -.721)continue
  q.box(x,2.881,.317,.094,.129,.621,eaves,M.PLANK)
  q.box(x,2.831,.154,.097,.127,.266,trim,M.PLANK)
 }
}

function end(f,z,s,l){
 // Coordinate zero on the ridge. The outer edge of the rake has a
 // third, much shorter run where the front roof kicks out.
 const q=f.sub(22.435,z,s>0?0:pi)
 const x=[-5.272,-4.616,-4.083,0,4.099,5.107]
 const y=[3.133,4.395,6.414,9.064,6.404,3.421]
 for(let i=1;i<x.length;i++){
  const a=x[i-1]*s,b=x[i]*s
  q.beam([a,y[i-1]-.134,0],[b,y[i]-.134,0],.192,.112,trim,M.PLANK)
  if(l)q.beam([a,y[i-1]-.043,.046],[b,y[i]-.043,.046],.061,.087,eaves,M.PLANK)
 }
 const g=q.sub(0,s>0?-.464:-.481)
 for(let u of [-2.621,.008,2.627]){
  const first=u<0&&s>0
  sash(g,u,first?2.144:1.946,.019,first?.865:1.466,first?1.088:1.626,first?1:2,trim,l,3,glass)
 }
 for(let u of [-1.881,1.842])sash(g,u,5.147,.026,1.626,1.555,2,trim,l,3,glass)
 sash(g,0,7.249,.028,1.037,.957,2,trim,l,2,glass)
 if(!l)return
 g.box(0,3.365,.012,9.161,.131,.097,umber,M.PLANK)
 g.box(0,3.456,.049,9.334,.063,.149,eaves,M.PLANK)
 g.box(0,6.313,.021,8.189,.082,.056,umber,M.PLANK)
 coursing(g,8.266,3.562,8.919,umber,l,.652)
 for(let k of [-1,1]){
  g.box(k*4.473,2.028,.013,.148,3.137,.113,trim,M.PLANK)
  q.box(k*3.86,6.086,-.21,.147,.204,.653,trim,M.PLANK)
  q.box(k*1.837,7.555,-.207,.135,.174,.668,trim,M.PLANK)
 }
}

function laumeister(b,row,l,nav){
 const f=new Frame(b)
 garden(f,l,nav)
 if(nav){
  nav.poly(lincolnRoofs['1111rear'][0],.116)
  nav.rect(f,17.072,874.823,1.577,2.996,.021)
  nav.rect(f,15.821,874.823,.955,2.099,.034)
  return
 }
 const [front]=shell(b,50613,l,cedar,trim,slate,.515)
 const [,south,rear,,bay]=shell(b,'1111rear',l,0x805845,eaves,0x857361,.475)
 street(f,front,l)
 end(f,872.062,-1,l)
 end(f,882.519,1,l)
 for(let x of [-1.746,.89])sash(rear,x,1.962,.015,1.683,1.315,2,trim,l,2,glass)
 sash(bay,0,1.788,.013,1.415,1.399,2,trim,l,2,glass)
 sash(south,0,1.946,.021,1.531,1.384,2,trim,l,2,glass)
 f.box(22.208,9.091,878.657,.534,1.712,.767,0x914e38,M.BRICK)
 f.box(22.202,9.928,878.654,.645,.196,.892,0x9f583e,M.BRICK)
 f.box(22.209,10.04,878.659,.692,.067,.918,0xa48668,M.CONCRETE)
 if(l)f.box(22.206,10.082,878.665,.366,.036,.642,0x533c33,M.IRON)
}


function garage(b,row,l,nav){
 if(nav)return
 const [front,south,back]=shell(b,50614,l,0x815d47,eaves,0x837463,.218)
 front.box(0,1.209,.032,3.129,2.141,.112,umber,M.PLANK)
 front.box(0,1.184,.102,2.843,2.047,.073,0xa58e70,M.PLANK)
 sash(south,-.69,1.536,.021,1.836,.809,2,eaves,l,2,glass)
 sash(back,0,1.699,.024,1.117,.715,2,eaves,l,2,glass)
 if(!l)return
 for(let s of [-1,1]){
  front.box(1.503*s,1.191,.139,.151,2.093,.168,eaves,M.PLANK)
  front.box(s*.037,1.176,.167,.075,2.004,.074,eaves,M.PLANK)
  front.box(s*.712,.249,.164,1.416,.156,.065,eaves,M.PLANK)
  front.box(s*.712,1.524,.164,1.416,.102,.065,eaves,M.PLANK)
  front.box(s*.712,2.137,.164,1.416,.098,.065,eaves,M.PLANK)
  front.beam([s*.076,.336,.165],[s*1.384,1.469,.165],.106,.074,eaves,M.PLANK)
  for(let j=0;j<3;j++)front.front(s*(.274+j*.437),1.826,.154,.372,.423,glass,M.WINDOW)
  for(let y of [.546,1.315])front.box(s*1.207,y,.213,.51,.038,.037,0x493e34,M.IRON)
 }
 front.box(0,2.194,.142,3.158,.098,.107,trim,M.PLANK)
}

function garden(f,l,nav){
 clipped(f,l,nav,[
  [9.254,868.197,12.308,868.25,2.733,1.176,0x536132],
  [12.185,868.249,17.91,868.06,2.981,.947,0x475c31],
  [17.877,868.059,22.18,868.082,2.498,1.013,0x506133],
  [9.463,882.315,16.534,882.51,2.717,1.465,0x484f2d],
  [16.492,882.511,17.85,882.616,2.334,.88,0x4f6938],
  [29.613,883.389,40.72,883.389,2.568,1.15,0x546834]
 ])
 cedarFence(f.sub(41.216,875.722,pi/2),15.088,1.738,l,nav)
 cedarFence(f.sub(31.476,867.835),19.455,1.809,l,nav,0x86654d)
 cedarFence(f.sub(12.866,879.316),7.71,1.134,l,nav,0x78583f,.255)
 cedarFence(f.sub(17.324,880.569,pi/2),2.697,1.476,l,nav)
 if(nav){
  nav.disc(10.627,875.974,.459)
  nav.disc(15.504,877.74,.362)
  return
 }
 // A broad apron at the detached garage necks down beside the hedge.
 const r=rng(47721)
 f.flat(21.219,.121,870.4,24.717,2.847,0x9e907d,M.CONCRETE)
 for(let j=0;j<10;j++){
  const x=8.939+2.445*(j+.5)
  f.flat(x,.127,870.395,2.424,2.809,tint(0xae9f8b,r.b(.924,1.059)),M.CONCRETE)
 }
 f.flat(12.245,.123,874.729,6.758,1.217,0x87614b,M.BRICKWALK)
 for(let j=0;j<8;j++)
  f.flat(9.317+j*.823,.128,874.724,.795,1.052,tint(0xc7ad94,r.b(.955,1.045)),M.SLATE)
 f.flat(12.287,.119,872.905,1.069,2.269,0x916c56,M.BRICKWALK)
 f.flat(31.859,.122,873.349,1.022,3.382,0xa19076,M.CONCRETE)
 f.flat(31.227,.122,875.546,1.544,1.045,0xa99782,M.SLATE)
 const orchard=0x526d39
 for(let [x,z,w,h,c]of [[10.627,875.974,.819,2.09,0x774128],[15.504,877.74,.669,1.23,0x5a652b],
  [13.979,878.717,1.227,1.406,0x756534],[16.973,878.275,.846,1.121,orchard],
  [10.315,881.483,1.24,2.773,0x535a2e],[14.963,883.142,1.412,2.891,0x505d36],
  [21.324,868.872,1.063,2.554,orchard],[17.317,872.494,.601,1.056,0x654129],
  [13.949,876.341,.545,.731,0x4c6539],[30.598,878.458,.969,1.905,orchard],
  [33.658,874.196,.91,1.443,orchard],[39.223,875.344,1.426,1.82,0x5d642a]
 ])bush(f,x,.111,z,w,h,c,r,l)
 if(l!==2)return
 for(let i=0;i<26;i++){
  let x=r.b(9.416,14.901),z=i%2?875.461:873.975
  if(z<874&&x>11.519&&x<13.035)continue
  if(r()<.619)strapLeaves(f,x,.12,z,r.b(.249,.48),r.b(.182,.497),r.pick(greens),r)
  else tuft(f,x,.113,z,.212,r.b(.181,.387),r.pick(greens),r)
 }
}
