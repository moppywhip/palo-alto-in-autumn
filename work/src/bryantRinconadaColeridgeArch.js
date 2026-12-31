// The southwest side of the 1600 Bryant block. A flat, pale
// forecourt and a boxy garage wrap the foot of a much older hip.
import {M,rng,tint} from './palette.js'
import {E,N,S,W,both,rect,walls,hipZ,hipX} from './bryantNeighborsRoof.js'
import {lights,entry,garage,porchLight,drain,number} from './bryantNeighborsTrim.js'
import {row,loam,grass,strip,stoop} from './bryantNeighborsYard.js'
import {bunch} from './bryantNeighborsGrass.js'
import {property} from './bryantRinconadaYard.js'
import {drive,verge} from './bryantRinconadaColeridge.js'
import {post,sag,support} from './lineHardware.js'
import {cart} from './eastHomeParts.js'

const sand=0xd4c6a9,cap=0xe8dcc4,wall=0xc8b696,trim=0x777165
const slate=0x5e5549,paver=0xa77960,oak=0x603a24
const paint={color:sand,trim:wall,material:M.STUCCO,roof:slate,skirt:.273,foundation:0x96836c}
const parapet=(q,l,w,y)=>{
 q.box(0,y-.014,0,w,.179,.253,wall,M.STUCCO,15)
 q.box(0,y+.099,0,w+.046,.053,.277,cap,M.STUCCO,31)
 if(l===2)q.front(0,y+.061,.143,w+.019,.018,0x8e8068,M.METAL)
}
const court=rect(151.309,1630.291,158.577,1636.574)
export const sandGarage=property({
 id:50791,plan:court,top:3.192,siding:paint,extent:[148.47,1630.004,158.925,1636.874],
 build(f,l){
  const top=3.173,x=154.939,z=1633.426
  f.flat(x,3.187,z,7.219,6.217,0x938979,M.TIN)
  for(const [u,t,a,w] of [[158.567,z,E,6.288],[151.318,z,W,6.299],[x,1630.31,N,7.257],[x,1636.554,S,7.252]])
   parapet(f.sub(u,t,a),l,w,top+.089)
  const q=f.sub(158.582,z,E)
  garage(q,l,4.973,2.253,0x95775e,sand,0,true)
  for(const s of both){
   q.box(2.911*s,1.848,.04,.406,3.481,.219,sand,M.STUCCO,29)
   q.box(2.911*s,3.63,.042,.459,.127,.27,cap,M.STUCCO,31)
  }
  const side=f.sub(154.94,1636.58)
  for(const x of [-1.613,.084,1.781])
   lights(side,l,x,1.962,.849,1.219,2,2,trim)
  drain(side,l,-3.282,3.245,0xb29b81)
  entry(f.sub(151.304,1634.962,W),l,.144,0x936a44,wall,.938,2.06,0)
  // Narrow shallow shed along the protected side of the court.
  f.box(149.849,1.539,1633.157,2.89,2.809,3.46,wall,M.STUCCO,15)
  f.box(149.859,3.166,1633.153,2.953,.169,3.644,0x948674,M.TIN)
  f.box(149.845,2.99,1633.156,2.916,.221,3.499,sand,M.STUCCO,15)
 },
 barriers(g){g.poly(rect(148.408,1631.428,151.309,1634.899))}
})

const face=152.135,door=1650.262
const plan=[139.764,1647.387,139.764,1661.878,151.344,1661.878,151.344,1652.898,
 face,1652.898,face,1639.37,145.928,1639.37,145.928,1642.361,141.887,1642.361,141.887,1647.387]
const upper=rect(142.558,1644.319,150.739,1660.98)
const lower=rect(140.632,1653.648,144.032,1658.671)
function roofs(f,l){
 // The main ridge lies west of the parapet. The two chimneys rise
 // directly through the broad projecting eaves.
 const finish={...paint,color:wall,trim:0x70614e}
 walls(f,upper,5.969,finish,3.464)
 f.flat(148.914,3.886,1641.94,6.21,5.064,0x9e8e75,M.TIN)
 f.flat(150.617,3.749,1648.41,2.956,8.87,0xaf9e83,M.TIN)
 f.flat(146.71,3.716,1661.036,9.027,1.655,0xa69980,M.TIN)
 f.flat(141.29,3.517,1654.633,3.131,14.447,0xa99683,M.TIN)
 walls(f,lower,5.869,finish,3.458)
 hipZ(f,l,finish,141.143,1643.628,152.399,1662.21,5.804,7.38,4.445,5.043)
 hipX(f,l,finish,139.014,1652.62,145.718,1659.784,5.507,6.651,2.284,3.282)
 hipX(f,l,finish,141.784,1641.938,147.536,1646.415,5.822,6.64,1.993,1.928)
 walls(f,rect(142.993,1642.441,146.829,1644.526),5.947,finish,3.217)
 for(const [u,z,w,d,h]of [[150.179,1644.297,.85,1.122,7.175],[150.749,1660.464,.928,1.179,7.138]]){
  f.box(u,(h+.135)/2,z,w,h-.135,d,sand,M.STUCCO,31)
  if(l)f.box(u,h,z,w+.048,.054,d+.044,wall,M.STUCCO,31)
 }
 const q=f.sub(149.643,1655.709)
 q.box(0,6.827,0,1.238,.73,1.09,0x5e5041,M.PLANK,15)
 q.box(0,7.201,0,1.384,.091,1.271,slate,M.ROOF)
 for(const s of both)q.sub(0,s*.556,s>0?S:N).front(0,6.978,0,.991,.17,0x392c21)
 for(const side of [f.sub(150.745,1652.66,E),f.sub(142.553,1652.66,W)]){
  for(const [u,n,w]of [[-5.909,2,1.73],[-2.212,2,1.593],[.842,2,1.538],[4.698,2,1.852]]){
   lights(side,l,u,5.007,w,1.213,n,1,trim,0,0x696f65)
  }
 }
 for(const side of [f.sub(146.649,1644.31,N),f.sub(146.64,1660.99,S)]){
  for(const s of both)lights(side,l,s*1.934,4.872,1.649,1.424,2,2,trim)
 }
}

function entryWing(f,l){
 const south=f.sub(151.35,1657.363,E)
 parapet(south,l,9.11,3.744)
 lights(south,l,-.253,1.932,3.211,1.251,3,1,trim)
 lights(south,l,3.689,1.89,.822,1.222,1,1,trim)
 const southEnd=f.sub(145.54,1661.884)
 parapet(southEnd,l,11.621,3.664)
 for(const [u,w,n]of [[-4.15,1.221,1],[-.881,2.316,2],[3.157,1.643,2]])lights(southEnd,l,u,1.883,w,1.356,n,1,trim)
 const faceQ=f.sub(face+.006,door,E)
 entry(faceQ,l,.493,oak,0x967651,1.073,2.269,1)
 for(const s of both){
  lights(faceQ,l,s*1.141,1.674,.477,1.658,1,1,trim)
  if(l)porchLight(faceQ,l,1.572*s,2.387)
 }
 // A shallow pointed opening cuts through both the front fascia
 // and its return. Its jambs extend out of the stucco plane.
 const q=faceQ.sub(0,1.354)
 const r=1.843,d=1.391,y=2.515,Y=3.039,top=4.137
 for(const s of both){
  q.box((r+.149)*s,(top+.146)*.5,-d*.5,.298,top-.146,d,sand,M.STUCCO)
  q.box((r+.141)*s,top+.019,-d*.5,.337,.078,d+.046,cap,M.STUCCO,31)
 }
 for(let i=0;i<8;i++){
  const x=r*(i/4-1),X=x+r/4
  const peak=u=>Y-(Y-y)*Math.pow(Math.abs(u)/r,1.4)
  const v=peak(x),V=peak(X)
  q.b.quad(q.p(x,v,0),q.p(X,V,0),q.p(X,top,0),q.p(x,top,0),sand,M.STUCCO)
  q.b.quad(q.p(x,v,-d),q.p(X,V,-d),q.p(X,V,0),q.p(x,v,0),0xb9a98d,M.STUCCO)
  if(l)q.beam([x,v+.031,.005],[X,V+.031,.005],.052,.041,cap,M.STUCCO)
 }
 q.flat(0,top,-d/2,2*r,d,wall,M.STUCCO)
 parapet(q.sub(0,-.122),l,4.322,4.045)
 for(const [z,w,h]of [[1640.62,1.162,1.34],[1642.5,1.216,1.414],[1644.238,1.21,1.421],[1646.095,1.158,1.357],[1647.477,.437,1.247]])
  lights(faceQ,l,door-z,2.051,w,h,1,1,trim)
 number(faceQ,l,7.712,2.957,'1680',0x665241)
 parapet(faceQ.sub(6.289,-.08),l,9.246,3.905)
 parapet(f.sub(149.035,1639.38,N),l,6.267,3.912)
 for(const [X,z]of [[151.421,1660.354],[152.221,1639.573]]){
  const side=f.sub(X,z,E)
  for(let i=0;i<3;i++){
   const u=(i-1)*.143
   side.box(u,3.21,.108,.085,2.276,.262,sand,M.STUCCO,29)
   side.box(u,4.386,.102,.1,.073,.287,cap,M.STUCCO,29)
  }
  side.box(0,2.084,.092,.575,.089,.314,wall,M.STUCCO)
 }
 for(const [x,z,h]of [[151.352,1653.272,5.766],[152.149,1647.883,3.689]]){
  drain(f.sub(x,z,E),l,0,h,0xb2a685)
 }
 for(const [x,z]of [[139.758,1654.211],[141.881,1645.111],[145.921,1640.531]]){
  const rear=f.sub(x,z,W)
  lights(rear,l,0,1.923,1.935,1.412,2,2,trim)
  if(z>1652)for(const w of [-4.204,4.104])lights(rear,l,w,1.943,1.931,1.316,2,1,trim)
 }
}

const grounds=[
 strip(138.419,1630.043,162.466,1675.678,0x77523e,M.SOIL,.119),
 strip(152.078,1639.118,162.473,1672.348,0x819449,M.GRASS,.124),
 strip(139.452,1662.739,161.471,1671.298,0x78843c,M.GRASS,.125),
 strip(152.149,1640.226,154.122,1648.985,loam,M.SOIL,.13),
 strip(151.361,1651.272,153.249,1661.753,loam,M.SOIL,.13),
 strip(154.423,1648.327,157.39,1649.438,loam,M.SOIL,.132),
 strip(154.199,1651.127,157.048,1652.234,loam,M.SOIL,.133),
 drive(false,158.471,1634.415,7.134,paver,M.BRICKWALK),
 strip(151.183,1636.623,159.633,1639.369,0xa8785e,M.BRICKWALK,.149),
 strip(155.095,1638.934,156.364,1650.466,0xb6896d,M.BRICKWALK,.151),
 strip(154.411,1649.616,162.613,1650.908,0xb48162,M.BRICKWALK,.153),
 strip(151.408,1652.902,152.416,1663.441,0x9e725c,M.BRICKWALK,.14),
 ...stoop(face,door,E,3.631,1.519,.493,3.207,.342,0xc4b297,M.CONCRETE,.151),
 verge(false,1630.031,1630.531,grass,M.GRASS),verge(false,1638.306,1675.094,grass,M.GRASS),
 ...[1642.143,1650.979].map(z=>strip(164.085,z-.617,165.033,z+.617,loam,M.SOIL,.126)),
 strip(138.571,1678.271,160.992,1679.252,loam,M.SOIL,.12)
]
const fences=[
 [138.466,1630.169,138.466,1660.481,1.863,'cedar',0x875f4b,.106],
 [138.491,1630.171,151.368,1630.185,1.769,'cedar',0x8d6a57,.098],
 [138.548,1675.274,158.515,1675.289,2.986,'hedge',0x3a4b27,1.273],
 [158.492,1675.368,160.469,1668.892,2.477,'hedge',0x304124,1.21],
 [160.471,1668.893,160.587,1664.122,2.862,'hedge',0x364a29,1.27],
 [153.258,1640.623,153.292,1647.593,1.178,'clipped',0x304827,.922],
 [152.688,1653.163,152.64,1660.893,1.313,'clipped',0x354824,.847],
 [148.457,1636.634,148.467,1638.947,1.526,'rail',0x998671,.111]
]
const beds=[
 ...row(153.823,1640.861,153.914,1647.621,9,.465,.526,0x48632e),
 ...row(152.943,1653.521,152.893,1660.478,11,.326,.439,0x45582a),
 ...row(141.019,1665.229,141.996,1666.32,3,.969,1.295,0x3f5831),
 ...row(151.662,1663.749,157.616,1664.266,6,.54,.611,0x425936),
 ...row(139.184,1675.697,158.127,1675.81,22,.607,1.515,0x4b6231),
 ...row(146.727,1678.737,151.963,1678.723,5,.347,.431,0x48622c)
]
function young(f,l,x,z){
 // Two lightly staked street trees are much younger than the
 // mature sweetgums in the earlier inventory.
 for(const s of both){
  f.pole(x,z+s*.319,.101,2.163,.024,0x524f38,M.PLANK,.021,6,true)
  if(l)for(const y of [1.495,1.893])f.box(x,y,z+s*.176,.018,.039,.322,0x474536,M.MATTE)
 }
}

// The evergreen screen at the corner has an uneven top under
// the oaks. Several longer runners curl up into their canopies.
function evergreen(f,l){
 const R=rng(119)
 for(let i=0;i<27;i++){
  const x=138.884+i*.743,z=1675.271+R.b(-.119,.177)
  const h=R.b(2.991,3.618)+(i<7||i>20?.277:0)
  const c=tint(0x445a31,R.b(.716,1.183))
  f.ball(x,h-.581,z,R.b(.612,.845),c,M.MOSS,.742,.661,6)
  if(!l)continue
  const n=l===2?7:4
  for(let j=0;j<n;j++){
   const y=.374+(h-.398)*(j+.842)/n
   f.b.spray(f.p(x+R.b(-.134,.163),y,1676.01+R.b(-.038,.158)),R.b(-.23,.29),R.b(-.253,.306),
    R.b(.851,1.371),h/n*1.614,R.b(-1.375,1.427),tint(c,R.b(.923,1.376)),M.SHRUB,[0,.118,1],.829+.145*j/n,j%2)
  }
  f.b.spray(f.p(x,h+.058,z),0,-1.226,1.496,1.606,R.b(-.521,.582),tint(c,1.162),M.SHRUB,[0,1,0],1,i%2)
 }
}
function westLine(f,l){
 // Three support levels can be picked out in the laser returns.
 // A transverse arm carries this circuit beneath the north-south one.
 const x=132.108,z=1678.772,X=176.62,Z=1675.67
 post(f.b,[[x,z,14.007,3,12.13],0],l)
 support(f.sub(X,Z),13.687,l,false,0x664831)
 for(const a of [-1.117,-.214,1.128]){
  sag(f.b,[x,14.277,z+a],[X,13.951,Z+a],.013,.837,0x453831,l)
  if(l)sag(f.b,[x,12.398,z+a],[X-a,12.461,Z],.012,.95,0x3b342e,l)
 }
 for(const h of [8.985,7.097]){
  f.box(x,h,z,.135,.099,.473,0x41372c,M.METAL)
  sag(f.b,[x,h,z],[X,h+.364,Z],.026,1.299,0x393429,l)
 }
 if(l)sag(f.b,[x,7.062,z],[151.137,5.612,1661.174],.013,.725,0x312d29,l)
}

export const sandArch=property({
 id:50837,plan,extent:[138.358,1630.012,162.568,1675.693],siding:paint,grounds,fences,beds,
 top:[3.516,3.652,3.744,3.817,3.9,3.912,3.886,3.749,3.695,3.528],
 posts:[[132.108,1678.772,.218],[153.358,1648.278,.159],[153.35,1652.254,.159],[159.647,1630.42,.357],[165.761,1639.946,.369]],
 build(f,l){
  roofs(f,l)
  westLine(f,l)
  evergreen(f,l)
  entryWing(f,l)
  cart(f.sub(159.647,1630.42,E-.04),l,0x3a6284,.843)
  cart(f.sub(165.761,1639.946,E+.171,-.136),l,0x3f4934,.939)
  young(f,l,164.586,1650.983)
  young(f,l,164.557,1642.148)
  const R=rng(72871)
  for(const [x,z,x1,z1]of [[153.516,1648.889,155.185,1649.227],[156.826,1649.245,157.247,1648.852],
    [153.852,1651.996,156.863,1651.447],[152.684,1652.809,152.765,1658.474]]){
   for(let i=0;i<=7;i++){
    const w=R.b(.162,.265)
    bunch(f,l,x+(x1-x)*i/7+R.b(-.091,.093),z+(z1-z)*i/7,w,R.b(.34,.56),R.pick([0x708036,0x47632a,0x596d2a]))
   }
  }
 }
})
