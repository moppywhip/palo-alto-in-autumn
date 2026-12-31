// Two 1920s cross-gable houses. The first has a broad clipped hip and
// a narrow raised entrance. Next door the gable extends over the drive.
import {M,rng,tint} from './palette.js'
import {E,W,N,S,both,rect,walls,gableX,gableZ,hipX,hipZ,shed,chimney,profileX} from './bryantNeighborsRoof.js'
import {lights,entry,garage,porchLight,number,balustrade,cream,white,fan,reveal,drain,vent} from './bryantNeighborsTrim.js'
import {strip,ribbon,slab,row,stoop,brick,loam,grass} from './bryantNeighborsYard.js'
import {bunch} from './bryantNeighborsGrass.js'
import {drive,property} from './bryantRinconadaYard.js'
import {parked} from './bryantApproachTile.js'
import {jerkinhead} from './bryantRinconadaRoof.js'

const pearl=0xe4ded0,brown=0x655048,sage=0x728041,edge=0x415b2c
const roof={color:pearl,roof:0x756b60,trim:0xe4dbca,material:M.STUCCO,skirt:.518,foundation:0xb4a08b}

function dormers(f,l){
 const main=f.sub(0,2181.774,E)
 jerkinhead(main,l,roof,5.229,135.694,152.147,3.038,7.172,5.6,1.991,3.209,
  [{wall:136.143,w:4.914},{wall:151.715,w:4.824,clip:true}])
 jerkinhead(f.sub(144.932,0),l,roof,4.848,2176.416,2181.957,3.024,7.079,5.614,2.038,3.217,
  [{wall:2176.88,w:4.257,clip:true},null])
 // The broad rear dormer steps down to a lean-to below the windows.
 const back=f.sub(141.341,2186.353,S)
 shed(back,l,roof,10.778,4.7,5.705,7.097)
 const r=back.sub(0,-.341)
 r.front(0,4.405,0,10.142,2.467,pearl,M.STUCCO)
 for(const s of both){
  const side=back.sub(s*5.071,-.341,s*E)
  side.b.tri(side.p(0,3.219,0),side.p(0,5.661,0),side.p(4.177*s,6.87,0),
   pearl,M.STUCCO,[-side.v,0,side.u])
 }
 for(const x of [-3.713,-1.223,1.412,3.703])lights(r,l,x,4.597,1.357,1.179,2,2,cream)
 shed(f.sub(141.67,2187.472,S),l,roof,11.527,1.729,3.022,3.618)
 // The eighth metre of the main ridge meets a high pair of side
 // casements set below the north-facing half hip.
 const side=f.sub(144.932,2176.88,N)
 for(const s of both)lights(side,l,1.028*s,4.569,1.287,1.341,2,2,cream)
 shed(f.sub(137.474,2177.126,N),l,roof,3.261,4.674,5.684,7.11)
 const nook=f.sub(137.498,2177.493,N)
 nook.box(0,4.392,-1.274,2.786,2.424,2.553,pearl,M.STUCCO,15)
 lights(nook,l,0,4.475,1.668,1.297,2,2,cream)
 hipZ(f,l,roof,146.817,2181.881,153.091,2188.744,3.146,5.543,2.319,.975)
 const bay=f.sub(152.597,2185.727,E)
 shed(bay.sub(0,1.072),l,roof,5.106,1.671,2.907,3.52)
 // A gabled shelter turns up above the front steps immediately
 // alongside the low porch roof.
 gableX(f,l,{...roof,inset:.34,spring:3.089},151.196,2178.751,154.623,2183.118,3.017,3.939,null,154.147)
 for(const u of [-1.164,0,1.164])
  lights(main.sub(0,151.715),l,u,4.659,.859,1.363,1,2,cream)
}

function bungalow(f,l){
 dormers(f,l)
 chimney(f,l,143.184,2185.817,.657,.82,7.379,0xd8c9af,M.STUCCO,3.864)
 const porch=f.sub(154.147,2180.935,E)
 lights(porch,l,0,1.973,2.112,1.731,3,2,cream)
 porch.box(0,.933,.173,2.599,.217,.431,0xa99476,M.STONE)
 const step=f.sub(152.597,2183.653,E)
 entry(step,l,.684,0x638485,cream,1.321,2.167,2)
 fan(step,l,0,2.832,1.28,.246,cream,3)
 porchLight(step,l,.953,2.043)
 number(step,l,.975,1.655,2060)
 lights(step,l,-2.641,1.841,1.913,1.382,2,2,cream)
 if(l)for(const s of both){
  const u=1.184*s
  step.box(u,1.415,1.904,.038,1.461,.036,brown,M.IRON)
  step.box(u,.791,3.178,.043,1.219,.037,brown,M.IRON)
  step.beam([u,2.117,1.906],[u,1.337,3.207],.057,.057,brown,M.IRON)
 }
 for(const z of [2178.264,2181.63,2184.624])lights(f.sub(136.143,z,W),l,0,2.041,1.441,1.428,2,2,white)
 for(const x of [138.382,142.04,145.123])lights(f.sub(x,2186.727,S),l,0,1.982,1.291,1.148,2,2,cream)
 for(const x of [137.47,140.264,144.936,148.864])
  lights(f.sub(x,2176.88,N),l,0,2.006,1.51,1.306,2,2,cream)
 for(const s of both)drain(porch,l,s*1.703,3.008,0x958377)
 // Ground shots show an uninterrupted brick rectangle in the tree
 // strip and a narrower path across the planted bed.
 const pavers=0xa7664e
 f.b.poly([[163.717,2180.67,163.717,2185.867,164.927,2185.867,164.919,2180.67]],
  .128,pavers,M.BRICKWALK)
 if(l){
  for(const z of [2180.683,2185.851])f.flat(164.31,.131,z,1.138,.103,0x844635,M.HERRINGBONE)
  for(let j=0;j<11;j++){
   const y=2180.712+j*.504
   const x=163.783+(y-2180)*.0015
   f.flat(x,.131,y,.087,.438,0xb67451,M.HERRINGBONE)
  }
 }
 const R=rng(4386)
 for(let j=0;j<(l?22:11);j++){
  const x=R.b(158.863,161.911),z=R.b(2177.796,2181.322)
  bunch(f,l,x,z,R.b(.402,.684),R.b(.328,.696),tint(0x7a8e43,R.b(.723,1.177)))
 }
}

export const pearlHouse=property({
 id:47858,extent:[124.243,2175.526,162.22,2190.872],siding:roof,
 plan:[136.143,2176.88,136.143,2186.727,146.879,2186.727,146.879,2188.006,
  152.597,2188.006,152.597,2182.625,154.147,2182.625,154.147,2179.103,
  151.715,2179.103,151.715,2176.88],
 top:[3.209,3.237,3.257,3.29,3.398,3.148,3.089,3.127,3.269,3.217],
 grounds:[
  strip(124.241,2175.546,162.182,2190.861,loam,M.SOIL,.113),
  strip(125.143,2176.095,135.363,2186.48,grass,M.GRASS,.119),
  drive(false,124.089,2189.328,2.735,0x928678,M.AGGREGATE),
  slab([124.056,2184.414,124.056,2188.023,135.414,2188.023,133.104,2187.799,
   129.991,2185.544,127.663,2184.414],0xaa9c8a,M.AGGREGATE,.145),
  slab([155.643,2182.552,156.797,2182.552,158.062,2181.981,160.293,2182.159,162.326,2181.503,
   162.326,2184.97,160.297,2184.449,157.947,2184.597,156.998,2184.857,155.643,2184.857],brick,M.BRICKWALK,.149),
  ...stoop(152.597,2183.653,E,2.016,1.809,.684,2.271,.329,brick,M.BRICKWALK,.149)
 ],
 fences:[
  [124.234,2175.699,152.161,2175.699,1.524,'cedar',0x987051],
  [149.972,2190.796,162.017,2190.796,.718,'clipped',0x40742c,.546],
  [153.982,2175.833,158.231,2175.784,1.367,'hedge',0x526330,.889]
 ],
 beds:[
  ...row(126.38,2176.508,135.556,2176.525,6,.941,1.529),
  ...row(135.381,2177.603,135.127,2185.682,6,.776,1.353),
  ...row(152.662,2176.35,152.593,2178.772,3,.871,1.783),
  ...row(154.974,2179.111,155.062,2182.166,4,.887,1.364,edge),
  ...row(153.639,2185.406,153.62,2187.62,4,.665,1.617,0x466339),
  ...row(156.002,2185.229,159.142,2185.151,3,.661,.556,0x707936),
  ...row(156.879,2177.51,158.015,2181.854,6,1.128,.994,0x54713b),
  [155.198,2178.083,1.132,1.643],[158.358,2176.568,1.226,1.853,0x39503e],
  [157.928,2186.433,1.047,1.487,0x344437],[161.432,2176.342,1.008,1.283]
 ],
 ...parked([157.263,2189.214,N,8,0x303633,.146]),
 build:bungalow
})

// The rear garage is beneath the canopy. Unclassified points on the
// low slope preserve a fall toward the south and the open overhang.
export const pearlGarage=property({
 id:47803,extent:[112.876,2182.869,124.238,2190.779],
 siding:{color:0xc6bda9},
 plan:[114.581,2187.401,114.581,2190.171,124.082,2190.171,124.082,2183.848,
  118.075,2183.848,118.075,2187.401],
 top:[2.362,2.357,[2.357,2.597],2.597,2.569,2.411],
 grounds:[strip(114.483,2183.272,124.218,2190.843,loam,M.SOIL,.113)],
 fences:[[115.155,2183.621,115.149,2187.413,1.778,'cedar',0x996742]],
 build(f,l){
  shed(f.sub(119.924,2190.524),l,{...roof,roof:0x898279},9.452,7.071,2.499,2.751)
  f.pole(115.324,2183.716,.107,2.677,.075,0x9b8266,M.PLANK,.076,5)
  garage(f.sub(124.082,2187.083,E),l,4.796,2.124,0xb6a58b,cream,5)
  lights(f.sub(114.581,2188.703,W),l,0,1.549,1.376,.791,2,2,cream)
 }
})

const coal=0x3c382e,plaster=0xe8dfce
const marl={color:plaster,trim:coal,roof:0x574f48,skirt:.381,foundation:0xb09e7f}
function doubleRoof(f,l){
 // Two ridges sit only 4.2 metres apart, falling into a shallow
 // central valley. The east-facing pair is much steeper.
 gableX(f,l,{...marl,spring:5.243},140.067,2161.271,147.971,2167.547,5.045,6.918,140.452,null)
 gableX(f,l,{...marl,spring:5.426},136.743,2165.854,147.641,2171.382,5.344,6.884,137.135,null)
 gableZ(f,l,{...marl,inset:.232,spring:3.179},142.956,2163.216,151.742,2172.916,2.956,6.944,null,2172.638)
 const h=x=>2.956+.908*(151.742-x)+.083
 const p=(x,t)=>f.p(x,h(x),2169.474+t*1.035)
 f.b.quad(p(150.536,1),p(150.536,-1),p(149.768,-1),p(149.768,1),0x55606b,M.GLASS)
 for(const s of both){
  f.beam([150.536,h(150.536),2169.474+1.035*s],[149.768,h(149.768),2169.474+1.035*s],
   .124,.057,0x7f7b6d,M.METAL)
  const x=s<0?150.536:149.768
  f.box(x,h(x)-.038,2169.474,.065,.127,2.137,0x888176,M.METAL)
 }
 const sw=f.sub(143.411,2172.699,S)
 shed(sw,l,marl,7.918,4.213,5.521,6.948)
 sw.front(0,4.356,-.347,7.383,2.351,plaster,M.STUCCO)
 for(let i=-1;i<=1;i++)lights(sw.sub(0,-.347),l,i*2.553,4.46,1.227,1.146,2,2,cream)
 const wing=f.sub(138.682,2161.32,N)
 shed(wing,l,marl,3.731,4.821,3.274,3.412)
 shed(f.sub(138.686,2161.308,N),l,{...marl,finish:M.METAL},3.689,.937,2.984,3.39)
 // The white front wing carries the black boardwork at its peak.
 gableX(f,l,{...marl,inset:.275,spring:4.029},145.841,2161.349,153.981,2166.096,4.002,7.087,null,153.588)
 gableX(f,l,{...marl,inset:.267,spring:4.681},146.988,2164.498,152.933,2167.825,4.555,6.636,null,152.622)
 const q=f.sub(153.588,2163.721,E)
 for(const u of [-.55,0,.55]){
  const y=6.872-Math.abs(u)*1.268
  q.box(u,(4.452+y)/2,.045,.063,y-4.452,.063,coal,M.PLANK)
 }
 if(l)for(const s of both)q.beam([s*.53,6.117,.047],[s*.773,6.314,.049],.049,.091,coal,M.PLANK)
 // The chimney breaks the line on the south side of the shake roof.
 chimney(f,l,150.419,2171.991,.816,.796,6.412,plaster,M.STUCCO,.129)
 if(l){
  const pipe=f.sub(141.435,2166.592)
  pipe.pole(0,0,5.591,1.074,.078,0x89796a,M.METAL,.069,7)
  pipe.pole(0,0,6.607,.068,.127,coal,M.METAL,.126,7)
 }
}

function storybook(f,l){
 doubleRoof(f,l)
 const q=f.sub(153.588,2163.721,E)
 garage(q,l,2.604,2.031,0xe4dfd0,coal,0,true)
 q.box(0,2.525,.033,4.041,.067,.087,coal,M.PLANK)
 lights(q,l,0,3.771,1.228,1.362,2,2,coal,0x2f3629)
 q.box(0,2.939,.147,1.724,.218,.301,0x454332,M.PLANK,31)
 for(const s of both)q.beam([s*.525,2.691,.022],[s*.525,2.862,.257],.058,.061,coal,M.PLANK)
 const r=f.sub(152.622,2166.16,E)
 lights(r,l,0,3.976,.742,1.406,1,2,coal)
 // A recessed landing spans the passage beneath the smaller gable.
 const p=f.sub(151.471,2166.201,E)
 p.box(0,2.906,.594,2.021,.279,1.223,0xa18e72,M.PLANK,47)
 entry(p,l,.452,0x81503c,coal,.957,2.027,2)
 number(p,l,.856,1.66,2046,coal)
 porchLight(p,l,.866,2.091)
 for(const t of both){
  p.box(t*.913,1.659,1.031,.228,2.455,.281,plaster,M.STUCCO)
  p.box(t*.913,2.604,1.031,.291,.119,.341,cream,M.STUCCO)
 }
 reveal(r.sub(0,.014),l,1.574,2.274,3.053,.237,plaster,.676)
 if(l){
  for(const t of both){
   const p0=[t*.721,2.439,.107],p1=[t*.351,2.924,.121]
   r.pipe(p0,p1,.029,0x654d34,M.BARK,.019,5,false)
   r.pipe(p1,[0,2.958,.12],.022,0x654d34,M.BARK,.016,5,false)
  }
  for(let j=0;j<34;j++){
   const a=j*Math.PI/33
   const x=.816*Math.cos(a),h=2.408+.592*Math.sin(a)
   r.b.spray(r.p(x,h,.141),E,-.443,.318,.284,.195*Math.cos(5*j),
    tint(0x647832,.94+.18*Math.sin(13*j)),M.SHRUB,[1,0,0],1,j%2)
  }
 }
 const front=f.sub(151.471,2169.31,E)
 lights(front,l,0,1.765,2.758,1.389,4,2,coal)
 front.box(0,.938,.073,2.997,.144,.201,0xb19070,M.STONE)
 const side=f.sub(151.469,2172.08,E)
 lights(side,l,0,1.807,.658,1.347,1,2,coal)
 for(const x of [141.379,144.601,148.209]){
  lights(f.sub(x,2172.638,S),l,0,1.834,1.382,1.425,2,2,cream)
  lights(f.sub(x,2161.534,N),l,0,1.753,1.373,1.268,2,2,cream)
  lights(f.sub(x,2161.534,N),l,0,4.027,1.176,1.283,2,2,cream)
 }
 for(const z of [2162.841,2165.334,2168.774])lights(f.sub(137.135,z,W),l,0,1.673,1.381,1.376,2,2,cream)

 drain(front,l,-3.074,3.041,0x635344)
 // Cypress hedge and clustered green lily crowns in the parkway.
 for(const z of [2166.741,2167.366,2168.281,2168.844,2169.194,2171.693,2172.206,2172.899,2173.433,2174.267,2175.427,2176.349]){
  const t=Math.cos(z*13.147)
  bunch(f,l,164.323+.133*t,z,.529,.619+.114*t,tint(0x516b36,1+.186*t))
 }
 if(!l)return
 const R=rng(1498)
 for(let k=0;k<23;k++){
  const c=R.b(.791,1.119)
  q.b.spray(q.p(R.b(-.761,.761),3.101,.267),E,-.278,.255,.293,R.b(-1.662,1.882),tint(0x669336,c),
   M.SHRUB,[1,0,0],1,k%2)
 }
}

export const tudor=property({
 id:47859,extent:[100.628,2160.271,162.208,2175.511],siding:marl,
 plan:[137.135,2161.534,137.135,2171.316,139.697,2171.316,139.697,2172.638,
  151.471,2172.638,151.471,2165.158,153.588,2165.158,153.588,2161.534,140.451,2161.534],
 top:[3.221,5.406,5.432,3.179,3.184,4.096,4.029,4.137,3.182],
 grounds:[
  strip(127.251,2160.403,162.177,2175.513,grass,M.GRASS,.114),
  strip(152.134,2172.618,162.172,2175.493,loam,M.SOIL,.12),
  strip(151.473,2167.857,153.86,2172.607,loam,M.SOIL,.119),
  drive(false,153.472,2163.781,3.244,0xaa8a64,M.HERRINGBONE),
  ribbon(1.501,[151.394,2166.201,157.214,2166.201,158.277,2166.145,159.245,2165.736,160.088,2164.925],
   0xb0946e,M.HERRINGBONE,.147),
  ...stoop(151.471,2166.201,E,1.993,1.372,.452,1.729,.321,0x967358,M.BRICKWALK,.147)
 ],
 fences:[
  [100.611,2160.466,156.187,2160.466,1.686,'cedar',0x896043],
  [100.669,2160.481,100.669,2175.574,1.661,'cedar',0x78503f],
  [100.666,2175.674,124.213,2175.674,1.628,'cedar',0x976657],
  [154.023,2160.787,161.455,2160.787,1.848,'hedge',0x385322,1.379]
 ],
 beds:[
  ...row(152.61,2167.789,152.71,2172.602,5,1.071,1.322,0x35572b),
  ...row(154.547,2161.634,161.489,2161.657,6,.544,.624,0x44642e),
  ...row(153.363,2174.108,161.611,2174.736,6,1.096,1.551,0x3d512f),
  ...row(119.881,2161.747,136.651,2161.879,7,1.496,2.195),
  ...row(138.686,2174.438,151.643,2174.723,9,.844,1.086),
  ...row(136.235,2161.524,135.507,2172.138,8,.997,1.577),
  [153.592,2165.796,.472,.746],[155.534,2174.132,1.415,2.288,edge],
  [160.997,2159.965,1.264,2.274,edge],[161.079,2160.91,.795,2.619,0x55652e]
 ],
 posts:[[152.491,2167.114,.123],[152.491,2165.288,.123]],
 ...parked([157.591,2163.722,N,3,0x2d3137,.146]),
 build(f,l){
  storybook(f,l)
  // The floor over the passage starts at the underside of the header.
  walls(f,[152.583,2165.836,153.588,2165.836,153.588,2165.142,152.583,2165.142],
   [4.267,4.044,4.043,4.073],marl,2.886)
  f.flat(153.084,2.898,2165.491,.996,.682,0xa2907b,M.PLANK)
  walls(f,[151.398,2165.078,151.398,2167.314,152.622,2167.314,152.622,2165.077],
   [4.683,5.017,4.681,4.702],marl,2.926)
  walls(f,rect(137.135,2165.977,140.452,2171.267),5.432,marl,3.194)
  walls(f,rect(140.452,2161.522,147.738,2166.473),5.243,marl,4.082)
 }
})
