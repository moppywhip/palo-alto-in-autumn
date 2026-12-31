// The sanctuary, classrooms and fellowship hall enclose three sides of
// a paved court. Its open side and both exposed porticoes stay walkable.
import {M,tint,pi,sin,cos} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {Frame} from './mesh.js'
import {specs} from './motors.js'
import {both,W,E,N,S,gableX,gableZ,shed} from './bryantNeighborsRoof.js'
import {entry,column,porchLight,drain} from './bryantNeighborsTrim.js'
import {brick,loam,strip,slab,ribbon,stoop,row} from './bryantNeighborsYard.js'
import {property} from './bryantApproachYard.js'

const cream=0xf3eee1,plaster=0xece8da,shade=0xaca898,wood=0x836748
const stone=0xbcb098,bronze=0x4d4135,copper=0x648877,sash=0xebe6d9
const chapel={color:plaster,roof:0xa86141,trim:cream,finish:M.TILE,skirt:.322,foundation:0xc3b8a4}
const slate={...chapel,roof:0x817467,finish:M.ROOF}

function roundLight(q,l,y,r){
 q.disk(0,y,.024,r+.082,r+.082,cream,M.PLANK,24)
 q.disk(0,y,.036,r,r,0x47575c,M.GLASS,24)
 if(!l)return
 for(const d of [0,pi/2]){
  const a=cos(d),b=sin(d),p=(i,j)=>[a*i-b*j,y+a*j+b*i,.054+d*.004]
  for(const t of [-.66,0,.66]){
   const h=Math.sqrt(1-t*t)*r
   q.beam(p(-h,t*r),p(h,t*r),.032,.029,sash,M.PLANK)
  }
 }
 if(l===2)for(let i=0;i<20;i++){
  const point=j=>[cos(j*pi/10)*(r+.026),y+sin(j*pi/10)*(r+.026),.069]
  q.beam(point(i),point(i+1),.044,.051,cream,M.PLANK)
 }
}
function panes(q,l,y,w,h,n,k){
 q.front(0,y,.008,w+.144,h+.169,shade,M.PLANK)
 q.front(0,y,.016,w+.115,h+.138,cream,M.PLANK)
 q.front(0,y,.026,w,h,0x526570,M.GLASS)
 if(!l)return
 for(const t of both){
  q.box(t*(w+.057)/2,y,.053,.057,h+.119,.091,sash,M.PLANK,29)
  q.box(0,y+t*(h+.047)/2,.061,w+.126,.047,.098,sash,M.PLANK,29)
 }
 q.box(0,y-h/2-.085,.086,w+.211,.071,.174,cream,M.PLANK)
 for(let j=1;j<n;j++)q.front(w*(j/n-.5),y,.046,.034,h,sash,M.PLANK)
 for(let j=1;j<k;j++)q.front(0,y+h*(j/k-.5),.052,w,j===k/2?.057:.033,sash,M.PLANK)
}
function tower(f,l){
 const q=f.sub(206.585,2419.761)
 // Square belfry ledges at 12.26, 14.83 and 17.69 m carry the
 // octagonal copper needle. The laser swaths reach its last 0.5 m.
 const profile=[
  [5.721,12.192,4.213,plaster],[12.19,12.28,4.824,shade],[12.28,12.413,4.911,cream],
  [12.41,12.619,4.546,cream],[12.61,13.081,4.251,plaster],[13.08,13.19,4.491,cream],
  [13.18,14.719,3.785,plaster],[14.711,14.853,4.071,cream],[14.85,14.944,4.182,shade],
  [14.939,17.484,2.724,cream],[17.48,17.545,2.97,shade],[17.54,17.674,3.206,cream],
  [17.67,17.765,3.284,shade]
 ]
 for(const [lo,hi,w,c]of profile)q.box(0,(hi+lo)*.5,0,w,hi-lo,w,c,M.STUCCO,31)
 for(let a of [S,E,N,W]){
  const r=q.sub(0,0,a)
  roundLight(r.sub(0,2.1065),l,10.624,.541)
  const face=r.sub(0,1.362)
  face.arch(0,15.103,.016,1.346,2.173,shade,M.PLANK,12)
  face.arch(0,15.173,.034,1.206,2.029,0x595953,M.METAL,12)
  if(!l)continue
  for(let t of both){
   r.box(t*1.822,10.119,2.13,.231,4.084,.139,cream,M.STUCCO,29)
   face.box(t*1.097,16.213,.048,.217,2.584,.108,cream,M.PLANK,29)
   face.box(t*1.097,17.387,.072,.296,.171,.159,cream,M.PLANK,29)
  }
  for(let j=0;j<18;j++){
   const y=15.234+j*.111
   const span=2*Math.sqrt(.604**2-Math.max(0,y-16.599)**2)
   face.box(0,y,.068,span,.071,.079,0xcac6b8,M.PLANK,29)
  }
 }
 const p=(i,y,r)=>[r*sin((i+.5)*pi/4),y,r*cos((i+.5)*pi/4)]
 for(const [y,Y,b,t,c]of [[17.765,18.103,1.322,1.18,cream],[18.103,18.47,1.164,1.008,0x62826d],[18.47,24.217,1.008,.034,copper]]){
  for(let i=0;i<8;i++){
   const A=p(i,y,b),B=p(i+1,y,b),C=p(i+1,Y,t),D=p(i,Y,t)
   q.b.quad(q.p(...A),q.p(...B),q.p(...C),q.p(...D),tint(c,1.024-.052*(i%3)),y<18?M.PLANK:M.PATINA)
   if(l&&y>=18)q.pipe(A,D,.026,0x9db6a2,M.METAL,.018,5,false)
  }
 }
 q.pole(0,0,24.205,.238,.043,0xc1b592,M.METAL,.016,6)
}

const seat=.578,centre=199.378
const columns=[195.301,198.014,200.742,203.455],rails=[197.541,201.215]
function entrance(q,l,h,w=1.837,head=2.287){
 const y=h+head/2
 q.box(0,y,.05,w+.119,head+.091,.094,shade,M.PLANK,29)
 for(const side of both){
  const u=side*w/4
  q.box(u,y,.085,w/2-.026,head-.021,.047,0xefeadf,M.PLANK,29)
  q.box(side*(w/2+.081),y+.225,.09,.139,head+.588,.181,cream,M.PLANK,29)
  if(!l)continue
  for(const [v,t]of [[-.639,.541],[.284,1.036]]){
   for(const j of both){
    const x=u+j*w*.105
    q.front(x,y+v,.114,w*.172,t,0xc2bcb1,M.PLANK)
    q.front(x,y+v,.118,w*.172-.033,t-.034,cream,M.PLANK)
    q.front(x,y+v-.004,.122,w*.172-.097,t-.103,plaster,M.PLANK)
   }
  }
  q.box(side*.095,y-.069,.147,.078,.294,.044,bronze,M.METAL)
  q.pipe([side*.095,y-.162,.19],[side*.095,y+.021,.19],.019,wood,M.METAL,.019,6)
 }
 panes(q.sub(0,.042),l,h+head+.296,w,.387,5,1)
 q.box(0,h+head+.621,.119,w+.432,.176,.222,cream,M.PLANK)
 q.box(0,h+.033,.121,w+.171,.066,.252,stone,M.STONE)
}
function portico(f,l){
 const q=f.sub(centre,2423.419)
 entrance(q,l,seat)
 for(const t of both){
  panes(q.sub(t*2.683,0),l,2.628,.974,1.593,2,3)
  q.box(t*4.106,3.596,.16,.383,6.121,.37,cream,M.STUCCO,29)
 }
 for(const x of columns){
  column(f,l,x,2425.631,seat,6.748,.341,cream)
  if(!l)continue
  for(const y of [.894,6.49])f.box(x,y,2425.631,.41,.094,.41,cream,M.PLANK)
  for(const offset of [-.077,0,.077])f.front(x+offset,3.676,2425.807,.017,5.42,0xd4cfc0,M.PLANK)
 }
 q.box(0,6.92,1.331,8.914,.459,2.66,cream,M.PLANK)
 q.box(0,7.171,1.483,9.383,.104,2.961,0xdfd7c6,M.PLANK)
 q.box(0,6.731,1.341,9.046,.061,2.701,0xc8c0b1,M.PLANK)
 // The high serif inscription is fitted to the depth of the architrave.
 const letters=pic('GRACE PRESBYTERIAN CHURCH/portico',464,21,(c,w,h)=>{
  textFit(c,'GRACE PRESBYTERIAN CHURCH',w*.5,h*.5,w*.965,h*.846,'Serif',600,'#fff',7)
 })
 sign(q,0,6.947,2.677,7.684,.365,letters,0x4a423c)
 const top={...chapel,inset:.209,spring:7.127}
 gableZ(f,l,top,194.575,2421.825,204.181,2426.502,7.243,8.625,null,2426.273)
 if(l){
  for(const s of both)q.beam([s*4.422,7.328,2.941],[0,8.56,2.941],.095,.117,cream,M.PLANK)
  q.box(0,7.228,2.906,9.257,.102,.103,cream,M.PLANK)
  q.pole(0,1.092,4.119,2.619,.018,bronze,M.IRON,.018,5)
  q.box(0,3.951,1.092,.236,.49,.236,0xf4d6a1,M.GLOW)
  for(const s of both){
   q.box(0,3.951+s*.269,1.092,.309,.057,.309,bronze,M.IRON)
   for(const t of both)q.box(.118*s,3.949,1.092+t*.118,.025,.496,.025,bronze,M.IRON)
  }
 }
 for(const x of rails){
  const q=f.sub(x,2425.684)
  const a=[0,1.426,0],b=[0,.944,1.244]
  q.pipe(a,b,.026,bronze,M.METAL,.026,7)
  q.pipe([0,.51,0],a,.022,bronze,M.METAL,.022,7,false)
  q.pipe([0,.117,1.244],b,.022,bronze,M.METAL,.022,7,false)
  if(l)for(const t of [0,1])q.pipe([0,.915-.461*t,1.244*t],[0,1.403-.462*t,1.244*t-.139],.022,bronze,M.METAL,.022,6)
 }
}
function nave(f,l){
 gableZ(f,l,{...chapel,inset:.457,spring:6.734},192.055,2387.726,207.989,2423.787,6.744,9.596,2388.29,2423.419)
 gableX(f,l,{...chapel,spring:5.851,inset:.409},190.662,2390.095,195.884,2398.911,5.809,7.217,191.485,null)
 gableX(f,l,{...chapel,spring:6.261,inset:.36},190.077,2414.801,195.275,2423.816,6.253,7.862,190.888,null)
 const wing=f.sub(190.888,2419.308,W)
 roundLight(wing,l,5.187,.528)
 entrance(wing,l,.469,1.621,2.084)
 for(const t of both)porchLight(wing,l,t*1.197,2.474,bronze)
 const room=f.sub(191.485,2394.503,W)
 panes(room,l,4.926,2.021,1.418,4,1)
 for(let i=-1;i<=1;i++)panes(room.sub(i*1.525,0),l,1.962,i?1.35:1.571,1.841,i?2:3,2)
 const porch=f.sub(192.599,2399.43,W)
 entry(porch,l,.152,0xe8e2cf,cream,1.29,2.082,3)
 shed(f.sub(190.562,2399.418,W),l,slate,2.353,2.144,3.159,3.303)
 for(const z of [2402.481,2406.086,2409.691,2413.296]){
  const q=f.sub(192.599,z,W)
  panes(q,l,3.744,1.191,4.237,3,9)
  if(l)q.box(0,1.47,.138,1.59,.124,.289,stone,M.STONE)
 }
 for(const z of [2403.79,2407.404,2411.018,2414.632]){
  const q=f.sub(207.468,z,E)
  panes(q,l,3.771,1.179,4.189,3,9)
 }
 entrance(f.sub(208.6915,2419.761,E),l,.445,1.923)
 for(const x of [194.388,197.071,199.754,202.437,205.12])
  for(const y of [2.104,5.023])panes(f.sub(x,2388.29,N),l,y,1.521,1.412,3,2)
 for(const z of [2400.746,2414.973])drain(f.sub(192.599,z,W),l,0,6.708,cream)
}
function hall(f,l){
 // The east hall and transverse gable sit below the classroom ridge.
 gableX(f,l,{...chapel,spring:6.055,inset:.467},201.27,2387.857,235.49,2402.351,6.107,8.811,null,235.117)
 gableX(f,l,{...chapel,spring:6.021,inset:.399},231.771,2387.888,243.271,2397.334,6.171,7.921,null,242.661)
 gableZ(f,l,{...chapel,spring:4.626,inset:.511},232.614,2393.867,244.757,2420.787,4.653,6.954,null,2420.023)
 gableX(f,l,{...chapel,spring:3.731,inset:.473},227.826,2405.126,239.076,2418.397,3.74,6.252,228.598,null)
 shed(f.sub(230.804,2405.926),l,slate,5.876,4.924,3.594,3.519)
 const front=f.sub(238.681,2420.023)
 entrance(front,l,.461,1.718,2.067)
 for(const t of both)porchLight(front,l,t*1.327,2.446)
 for(const [x,n]of [[210.701,4],[215.351,4],[220.042,4],[224.555,4],[227.774,2]]){
  const q=f.sub(x,2401.777)
  for(const y of [1.928,4.974])panes(q,l,y,.689*n,1.573,n,1)
 }
 for(const x of [209.334,212.945,216.556,220.167,223.778,227.389,231,234.611,238.222,241.022]){
  const q=f.sub(x,2388.419,N)
  for(const y of [1.947,4.985])panes(q,l,y,1.941,1.531,3,1)
 }
 for(const z of [2407.52,2410.873,2414.226])panes(f.sub(228.598,z,W),l,2.783,1.835,1.049,3,1)
 for(const z of [2399.74,2403.471,2407.202,2410.933,2414.664,2417.876])panes(f.sub(244.138,z,E),l,2.762,1.701,1.129,3,1)
 entry(f.sub(229.558,2402.735,W),l,.147,wood,cream,1.152,2.041,2)
 for(const x of [209.1,217.68,226.967])drain(f.sub(x,2401.777),l,0,6.078,cream)
 if(!l)return
 for(const x of [213.075,220.551,228.919,241.558]){
  f.pole(x,2390.793,7.018,.863,.089,0x83796b,M.METAL,.089,6)
  f.pole(x,2390.793,7.878,.07,.131,0x605a52,M.METAL,.136,6)
 }
}

const wells=[[211.996,2406.414],[212.232,2413.623],[222.579,2406.394],[222.846,2413.606]]
function garden(f,l){
 // Perforated brick screen between the court and the front green.
 const q=f.sub(218.405,2418.291)
 q.box(0,.237,0,11.926,.235,.238,0x975039,M.BRICK)
 q.box(0,1.891,0,11.906,.126,.22,0xa96346,M.BRICK)
 for(let i=-2;i<=2;i++)q.box(i*2.883,1.019,0,.329,1.832,.319,0xa96349,M.BRICK)
 for(const i of [-1.5,-.5,.5,1.5]){
  const u=i*2.883
  if(!l){q.front(u,1.078,0,2.564,1.464,0x9f6148,M.FENCE);continue}
  for(let j=0;j<7;j++){
   const h=.391+j*.213
   q.box(u,h,0,2.59,.082,.168,brick,M.BRICK,51)
   const n=l===2?8:6
   for(let k=j%2;k<n;k++){
    const x=u+2.554*((k+(j%2?0:.5))/n-.5)
    q.box(x,h+.105,0,.113,.143,.153,tint(brick,1-.019*((k+j)%5)),M.BRICK,15)
   }
  }
 }
 for(const [x,z]of wells){
  const q=f.sub(x,z)
  q.pole(0,0,.141,.046,1.085,0x624730,M.SOIL,1.089,12)
  for(let j=0;j<12;j++){
   const a=j*pi/6
   q.sub(1.099*sin(a),1.099*cos(a),-a).box(0,.204,0,.583,.101,.136,brick,M.BRICK,31)
  }
 }
 if(!l)return
 for(let x=210.13;x<228.1;x+=3.445)f.flat(x,.149,2409.944,.014,16.269,0x877159,M.CONCRETE)
 for(let z=2403.559;z<2418;z+=2.843)f.flat(218.234,.1496,z,20.733,.014,0x857361,M.CONCRETE)
 // Low white planter returns beside the first landing.
 for(const t of both){
  const x=centre+t*5.659
  f.box(x,.316,2423.974,2.253,.422,1.349,cream,M.STUCCO)
  f.flat(x,.535,2423.974,1.979,1.109,0x695038,M.SOIL)
  f.box(x,.512,2424.651,2.302,.068,.126,0xb96a47,M.BRICK)
 }
}
// Three parked cars visible in the 2025 county orthophoto. A few
// centimetres of deviation keep them within the oblique bay lines.
const pitch=3.536,axis=.655
const vehicles=[
 [247.426,2400.812,axis-pi+.057,0,0xebebe3,.14],
 [247.446,2415.054,axis-pi-.027,4,0xe2e2dc,.14],
 [247.092,2418.651,axis-pi+.018,1,0xbac2bf,.14]
]
function parking(f,l){
 // Narrow strip of parking along the hall's east wall. The apron
 // touches North California without raising the through sidewalk.
 for(let j=0;j<=9;j++){
  const z=2388.434+j*pitch
  f.sub(244.641,z,axis).flat(3.208,.149,0,6.417,.086,0xddd9c4,M.WHITELINE)
  if(j===9)break
  const q=f.sub(244.641,z+pitch/2,axis)
  q.box(1.523,.211,0,.164,.142,1.843,0xbcb19e,M.CONCRETE,31)
 }
 if(!l)return
 f.box(244.401,1.274,2397.707,.277,1.538,.913,0xada996,M.METAL,31)
 f.box(244.618,1.781,2397.707,.179,.493,.415,0x8e8f83,M.METAL)
 for(const x of [244.552,244.751])f.pole(x,2397.531,.116,1.361,.044,0xa9a89b,M.METAL,.039,6)
}

const footprint=[
 // Each vertex also gives the height of the wall that follows it.
 [192.599,2388.29,6.808],[192.599,2390.504,5.852],[191.485,2390.504,5.844],
 [191.485,2398.502,5.861],[192.599,2398.502,6.808],[192.599,2415.161,6.309],
 [190.888,2415.161,6.299],[190.888,2423.456,6.348],[194.751,2423.456,6.804],
 [194.751,2423.419,6.839],[204.479,2423.419,6.897],[204.479,2421.868,7.447],
 [208.6915,2421.868,7.427],[208.6915,2417.655,7.418],[207.468,2417.655,6.867],
 [207.468,2401.777,6.153],[229.558,2401.777,3.457],[229.558,2405.599,3.751],
 [228.598,2405.599,3.779],[228.598,2418.051,3.938],[233.119,2418.051,4.781],
 [233.119,2420.023,4.712],[244.138,2420.023,4.783],[244.138,2395.314,4.981],
 [242.661,2395.314,6.127],[242.661,2388.419,6.138],[207.468,2388.419,6.837],[207.468,2388.29,6.819]
]
const hallDoors=[
 [190.888,2419.308,W,2.493,1.378,.469],
 [208.6915,2419.761,E,2.602,.887,.445],
 [238.681,2420.023,S,3.972,1.421,.461]
]

export const grace=property({
 id:48186,extent:[176.063,2384.934,255.082,2435.537],
 plan:footprint.flatMap(([x,z])=>[x,z]),top:footprint.map(p=>p[2]),siding:chapel,
 posts:columns.map(x=>[x,2425.631,.206]),
 extra(world){world.lotCars.push(...vehicles)},
 barriers(g){
  for(const [x,z,a,k]of vehicles){
   const [L,B]=specs[k]
   g.rect(new Frame(null,x,z,a),0,0,L-.115,B-.064,.055)
  }
  for(const x of rails)g.wall(x,2425.684,x,2426.928,.042)
  for(const x of [193.719,205.037])g.wall(x-1.108,2423.974,x+1.108,2423.974,.656)
  for(const [x,z]of wells)g.disc(x,z,1.126)
  g.wall(212.531,2418.291,224.268,2418.291,.15)
 },
 access:[[250.957,2431.967,-.08432,6.677]],
 grounds:[
  // Paved court and the diagonal route toward the tower.
  strip(207.393,2401.723,230.109,2418.548,0xb8ab98,M.AGGREGATE),
  ribbon(1.824,[222.228,2401.812,209.026,2421.572],0xe2d9bc,M.CONCRETE,.151),
  strip(208.027,2418.529,212.224,2423.912,0xb96948,M.BRICKWALK,.148),
  strip(204.316,2422.114,209.278,2425.127,0xad6345,M.BRICKWALK,.158),
  strip(204.109,2424.888,207.429,2426.884,0xb36c4d,M.BRICKWALK,.155),
  ...stoop(centre,2423.419,S,9.224,2.365,seat,9.607,.337,0xba6a48,M.BRICKWALK),
  slab([194.38,2426.787,194.38,2434.128,204.398,2433.274,204.398,2426.787],0xb66948,M.BRICKWALK,.148),
  // The narrower north path also reaches the Bryant sidewalk.
  strip(178.653,2398.531,192.618,2400.286,0xc7bca8,M.AGGREGATE),
  strip(178.651,2418.317,189.111,2420.299,0xb46a48,M.BRICKWALK,.149),
  strip(190.167,2422.888,194.861,2424.571,brick,M.BRICKWALK,.151),
  strip(177.018,2398.364,177.3,2400.211,0xb8af9e,M.AGGREGATE,.141),
  strip(177.022,2418.476,177.303,2420.136,brick,M.BRICKWALK,.141),
  ...hallDoors.flatMap(([x,z,a,w,d,h])=>stoop(x,z,a,w,d,h,w,.327,brick,M.BRICKWALK)),
  strip(225.867,2413.518,227.902,2431.486,0xd1c7b4,M.AGGREGATE,.153),
  strip(227.876,2423.249,237.246,2424.874,0xc8bba7,M.AGGREGATE,.149),
  strip(236.108,2422.072,245.987,2426.081,brick,M.BRICKWALK,.147),
  slab([244.104,2388.085,244.104,2426.09,247.596,2426.09,247.596,2429.604,254.229,2429.057,
   254.229,2388.085],0x777268,M.ROAD,.14),
  strip(179.21,2385.106,254.805,2387.362,loam,M.SOIL,.113),
  strip(189.922,2390.641,191.493,2398.397,loam,M.SOIL,.114),
  strip(190.981,2400.603,192.61,2415.251,loam,M.SOIL,.114),
  strip(211.84,2417.548,224.671,2419.798,loam,M.SOIL,.116),
  strip(228.414,2418.063,236.231,2421.269,loam,M.SOIL,.114)
 ],
 fences:[
  [190.011,2385.206,255.026,2385.206,1.786,'cedar',0x725a41],
  [255.003,2385.301,255.003,2426.823,1.829,'cedar',0x83705b],
  [180.548,2385.771,190.01,2385.771,1.801,'cedar',0x957051],
  [180.603,2386.545,190.621,2386.545,1.826,'hedge',0x4f672d,1.072]
 ],
 beds:[
  [190.518,2389.473,1.449,1.701,0x456529],[189.983,2393.138,.843,1.052],[189.984,2397.263,.591,.702],
  ...row(189.675,2390.514,189.675,2397.875,8,-.583,.402,0x657730),
  ...row(191.648,2400.712,191.648,2415.147,10,.71,.749,0x50702e),
  ...row(190.936,2400.654,190.936,2413.384,18,-.628,.524,0x71833d),
  [189.956,2416.491,.681,.792,0x646e3c,0xd2a595],[189.857,2421.543,.904,.899,0x5e652d,0xe9a089],
  [192.223,2425.699,1.837,2.566,0x4f6832],
  ...row(192.497,2424.011,194.64,2424.011,4,-.646,1.147,0x526331),
  ...row(203.893,2424.151,206.163,2424.151,5,-.641,1.139,0x69733d),
  [212.874,2419.173,1.266,3.263,0x405422],[214.446,2419.039,.791,1.024],[218.947,2419.153,.616,1.156],
  [222.862,2418.933,1.178,3.159],[224.23,2418.979,.793,1.693],
  ...row(229.127,2419.568,235.954,2420.764,4,1.143,1.341,0x4f682e),
  [242.501,2421.193,1.471,1.544],[243.536,2421.843,1.08,1.57],
  ...row(202.772,2386.219,241.943,2386.219,21,1.26,1.676,0x48612e)
 ],
 build(f,l){nave(f,l);hall(f,l);tower(f,l);portico(f,l);garden(f,l);parking(f,l)}
})
