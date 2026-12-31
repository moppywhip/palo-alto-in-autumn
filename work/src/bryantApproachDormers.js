// South of the rebuilt flat-roof house. The three little dormers are
// all on the Bryant pitch. The lower side roofs run towards the rear.
import {M,tint} from './palette.js'
import {both,W,E,S,N,walls,rect,gableX,gableZ,hipZ,hipX,profileZ,profileX,chimney} from './bryantNeighborsRoof.js'
import {white,cream,dark,iron,entry,porchLight,number,lights,fan,column,reveal,drain,garage} from './bryantNeighborsTrim.js'
import {strip,stoop,ribbon,loam,row} from './bryantNeighborsYard.js'
import {solar} from './bryantNeighborsNorth.js'
import {drive,property} from './bryantApproachYard.js'

const shingle={color:0xe8e4d6,trim:0xf4efdf,gutter:0xaba598,roof:0x5d5045,material:M.CLAP,skirt:.349}
const ink=0x22322e,privet=0x4f6730
const driveGrey=0x817d74,concrete=0xc9bea8
function dormer(f,l,z){
 const x=152.117
 const g=f.sub(x,z,E)
 // Stop each cheek where it meets the steep shingle field.
 g.front(0,4.847,0,1.452,1.839,shingle.color,M.CLAP)
 for(const side of both){
  const u=side*.726
  const corners=[[u,4.42,0],[u,5.768,0],[u,5.768,-1.587]]
  if(side<0)corners.reverse()
  f.b.tri(...corners.map(v=>g.p(...v)),tint(shingle.color,.864),M.CLAP)
 }
 gableX(f,l,{...shingle,inset:.124,spring:5.687},149.852,z-.85,152.23,z+.85,5.717,6.504,null,x)
 lights(g,l,0,4.973,.813,1.331,1,1,white,0,0x53615e)
 if(l){
  for(const t of both)g.box(.628*t,5.011,.033,.125,1.492,.076,white,M.PLANK,29)
  g.box(0,4.231,.095,1.202,.091,.162,cream,M.PLANK)
 }
}

const cape=property({
 id:48193,extent:[115.742,2330.999,162.429,2353.859],
 plan:[
  130.442,2332.037,130.442,2337.871,132.894,2337.871,132.894,2339.138,
  141.272,2339.138,141.272,2345.723,144.514,2345.723,
  144.514,2347.356,152.348,2347.356,152.348,2335.37,
  151.036,2335.37,151.036,2332.037
 ],
 top:[3.287,3.462,3.661,3.49,3.291,3.158,6.095,3.689,3.752,3.797,3.366,3.374],siding:shingle,
 posts:[[154.027,2340.205,.139],[154.027,2342.411,.139]],
 grounds:[
  strip(152.346,2331.133,162.157,2347.795,0x80964e,M.GRASS,.112),
  strip(152.373,2331.144,154.383,2347.513,loam,M.SOIL,.117),
  strip(160.714,2331.367,161.528,2347.867,loam,M.SOIL,.116),
  strip(154.488,2340.456,162.365,2342.16,concrete,M.AGGREGATE,.151),
  ...stoop(152.348,2341.308,E,2.502,1.944,.531,1.978,.31,0xb8ab94),
  drive(false,134.134,2350.336,4.619,driveGrey,M.ROAD),
  strip(134.119,2344.841,141.877,2349.481,0x979086,M.GRAVEL,.14),
  strip(123.137,2339.408,141.4,2344.921,0xa69b82,M.STONE,.142)
 ],
 fences:[
  [115.829,2353.704,150.747,2353.704,1.747],[115.952,2331.151,150.63,2331.151,1.814],
  [154.213,2331.481,160.861,2331.481,.962,'rail',white,.109],
  [161.214,2331.572,161.214,2340.385,.729,'rail',white,.109],
  [161.214,2342.284,161.214,2347.835,.761,'rail',white,.109],
  [152.57,2347.605,160.923,2347.605,.839,'clipped',privet,.573],
  [158.241,2332.107,158.241,2340.329,.796,'clipped',privet,.514],
  [158.233,2342.342,158.233,2347.493,.828,'clipped',privet,.536],
  [153.517,2331.847,158.271,2331.847,1.049,'clipped',privet,.611],
  [147.317,2347.965,147.317,2352.785,1.505,'cedar',0x594434]
 ],
 beds:[
  ...row(153.106,2332.081,153.106,2339.624,5,.869,1.127,privet),
  ...row(153.085,2342.937,153.085,2347.12,3,.781,1.136,privet),
  [153.228,2339.387,.804,1.236,0x643933],[154.696,2339.768,.478,.953],
  [153.466,2346.95,.902,1.383,0x823c39],[154.578,2342.852,.592,.843],
  ...row(160.86,2332.041,160.86,2339.962,9,.561,.695,0x607336),
  ...row(160.86,2342.631,160.86,2347.687,7,.611,.691,0x5e7233),
  ...row(135.358,2353.377,150.447,2353.377,9,.724,1.477,0x4c622c),
  [152.237,2347.432,.798,1.631],[159.871,2336.23,.504,.746,0x556732,0xeee9d7]
 ],
 build(f,l){
  // Low front eaves on the one-and-a-half-storey end. Its west
  // slope turns up above the full-height return to the north.
  profileZ(f,l,shingle,2335.123,2347.619,2335.37,2347.356,144.514,152.348,3.684,
   [[143.979,5.949],[148.333,8.491],[150.731,6.106],[152.697,3.692]])
  walls(f,rect(144.484,2338.363,146.314,2345.775),6.128,shingle,3.082)
  profileX(f,l,shingle,134.434,148.482,134.786,null,2332.037,2339.138,3.324,
   [[2331.723,3.114],[2333.147,3.967],[2333.305,5.511],[2336.311,7.996],[2338.376,6.621],[2339.473,6.086],[2339.541,3.777],[2340.558,3.215]])
  walls(f,rect(134.811,2334.811,144.416,2339.144),6.214,shingle,3.44)
  for(const x of [135.736,142.305])lights(f.sub(x,2339.144,S),l,0,5.227,1.33,1.527,2,1,white)
  gableX(f,l,{...shingle,inset:.312,spring:3.273},129.941,2331.694,135.108,2340.318,3.166,4.776,130.442,null)
  hipZ(f,l,shingle,147.391,2331.666,151.37,2336.499,3.217,5.109)
  walls(f,rect(147.609,2333.217,149.27,2335.843),6.493,shingle,3.626)
  gableZ(f,l,{...shingle,inset:.177,spring:6.56},147.432,2333.118,149.447,2336.814,6.464,7.113,2333.217,null)
  lights(f.sub(148.439,2333.217,N),l,0,5.93,.703,1.083,1,1,white)
  lights(f.sub(148.508,2332.037,N),l,0,2.115,.851,1.144,1,1,white)
  fan(f.sub(148.508,2332.037,N),l,0,2.701,.852,.348,white,3)
  hipX(f,l,shingle,141.042,2338.017,144.67,2346.219,3.163,4.525,.94,.847)
  chimney(f,l,150.111,2347.489,.852,.45,8.664,0x9d5c46,M.BRICK)
  for(const z of [2337.573,2341.308,2345.043])dormer(f,l,z)
  const q=f.sub(152.348,2341.308,E)
  entry(q,l,.531,0x283631,cream,1.039,2.237)
  for(const t of both){
   lights(q,l,.786*t,1.686,.284,1.896,1,1,white)
   column(q,l,t*1.103,1.679,.531,3.032,.164,white)
   q.box(t*1.094,3.064,.933,.171,.132,2.131,white,M.PLANK)
   q.box(t*1.053,1.765,.083,.154,2.42,.182,white,M.PLANK,29)
  }
  number(q,l,-1.237,2.052,2160,dark)
  q.front(0,2.977,.046,1.807,.274,0x515e5b,M.GLASS)
  for(let i=-2;i<=2;i++)q.front(i*.326,2.977,.066,.043,.278,white)
  q.box(0,3.092,1.701,2.429,.207,.254,cream,M.PLANK)
  gableX(f,l,{...shingle,inset:.112,spring:3.107},151.471,2339.967,154.411,2342.649,3.123,3.746,null,154.244)
  for(const u of [-4.886,-2.738,2.738,4.886])lights(q,l,u,1.88,1.107,1.755,1,1,white,ink)
  const recess=f.sub(151.036,2333.556,E)
  lights(recess,l,0,1.747,1.284,1.47,1,1,white,ink)
  drain(q,l,-5.798,3.552,cream)
  for(const x of [132.305,135.103,137.52,139.937,142.354,144.771,146.841])
   lights(f.sub(x,2332.037,N),l,0,1.713,1.139,1.383,1,1,white)
  for(const x of [135.509,139.251])lights(f.sub(x,2339.138),l,0,1.781,1.592,1.318,2,1,white)
  for(const z of [2340.397,2343.981])lights(f.sub(141.272,z,W),l,0,1.801,2.021,1.489,2,1,white)
 }
})

const rear=property({
 id:48183,extent:[115.569,2339.411,134.94,2353.164],
 plan:[115.949,2339.866,115.949,2352.652,123.069,2352.652,123.069,2351.183,134.204,2351.183,
  134.204,2345.126,128.378,2345.126,128.378,2342.624,118.996,2342.624,118.996,2339.866],
 top:[2.442,2.617,2.673,4.632,2.629,2.683,2.873,3.088,2.408,2.53],siding:shingle,
 build(f,l){
  profileZ(f,l,shingle,2342.214,2352.842,2342.624,2352.652,120.435,128.378,2.711,
   [[119.913,2.775],[124.94,4.866],[128.609,2.877]])
  hipZ(f,l,shingle,115.658,2339.645,122.382,2352.999,2.352,3.372,1.37,1.996)
  profileX(f,l,shingle,124.533,134.49,null,134.204,2345.126,2351.183,2.605,
   [[2344.817,2.616],[2349.973,5.231],[2352.697,3.881]])
  for(const x of [129.171,132.231])gableZ(f,l,{...shingle,inset:.227,spring:3.856},x-1.294,2346.234,x+1.294,2349.583,3.911,5.079,2346.488,null)
  const q=f.sub(134.204,2348.092,E)
  garage(q,l,4.669,2.218,0xe0d9c8,white,6)
  lights(f.sub(120.018,2342.624,N),l,0,1.625,.988,1.028,1,1)
  lights(f.sub(125.067,2342.624,N),l,0,1.697,1.615,1.174,2,1)
  const panel=f.sub(119.001,2346.523,S)
  solar(panel.sub(0,0,W),l,-3.13,-.013,6.26,1.741,3.597,.317,4)
  solar(f,l,126.825,2349.996,6.453,2.161,5.309,.494,6)
 }
})


// A truncated hip behind two smaller hips adjoining the projecting
// bay. The circle lights the arch recess under the little centre roof.
const stucco={color:0xe3d7bd,trim:0xf5eedb,roof:0x574e46,skirt:.26,foundation:0xbaa589}
function highHip(f,l,s){
 const h=5.59,H=8.61
 const lower=[[132.285,2317.649],[132.285,2328.221],[146.474,2328.221],[146.474,2317.649]]
 const upper=[[135.749,2321.474],[135.749,2324.941],[143.264,2324.941],[143.264,2321.474]]
 f.flat(139.5065,H,2323.2075,7.515,3.467,s.roof,M.ROOF)
 for(let i=0;i<4;i++){
  const [x,z]=lower[i],[X,Z]=lower[(i+1)%4],[u,v]=upper[i],[U,V]=upper[(i+1)%4]
  f.b.quad(f.p(x,h,z),f.p(X,h,Z),f.p(U,H,V),f.p(u,H,v),s.roof,M.ROOF)
  f.b.quad(f.p(x,h-.104,z),f.p(u,H-.104,v),f.p(U,H-.104,V),f.p(X,h-.104,Z),s.trim,M.PLANK)
  f.beam([x,h,z],[u,H,v],.087,.165,tint(s.roof,1.122),M.ROOF)
  f.beam([x,h-.073,z],[X,h-.073,Z],.143,.128,s.trim,M.PLANK)
 }
 if(l)for(const [x,z] of [[141.445,2323.099],[139.201,2321.901]]){
  f.box(x,8.659,z,.852,.127,.825,0xbfb6a4,M.METAL,31)
  f.box(x,8.744,z,.649,.054,.621,0x647272,M.GLASS,31)
 }
}
function frenchBay(q,l){
 const trim=stucco.trim
 const p=[-1.105,0,-.709,.596,.709,.596,1.105,0]
 for(let j=0;j<3;j++){
  const [a,b,c,d]=p.slice(j*2,j*2+4)
  const u=q.sub((a+c)/2,(b+d)/2,Math.atan2(d-b,c-a)),w=Math.hypot(d-b,c-a)
  u.front(0,1.629,0,w,2.973,trim,M.PLANK)
  lights(u,l,0,1.791,w-.189,1.969,j===1?2:1,2,trim)
  u.box(0,.726,.029,w,.139,.143,trim,M.PLANK)
  u.box(0,2.899,.029,w,.138,.151,trim,M.PLANK)
  u.box(0,3.071,.033,w,.136,.162,trim,M.PLANK)
  const vec=(x,z)=>q.p(1.112*x,3.146,z*1.18)
  q.b.quad(vec(a,b),vec(c,d),q.p(c*.714,3.628,-.064),q.p(a*.714,3.628,-.064),stucco.roof,M.ROOF)
 }
 q.box(0,.333,.244,1.583,.438,.618,0xbcb39c,M.CONCRETE,31)
}
const french=property({
 id:48182,extent:[120.912,2315.768,162.377,2330.998],siding:stucco,
 plan:[131.114,2316.883,131.114,2321.094,132.728,2321.094,132.728,2324.394,134.229,2324.394,
  134.229,2327.236,142.235,2327.236,142.235,2326.471,145.731,2326.471,145.731,2327.632,
  150.551,2327.632,150.551,2324.314,151.073,2324.314,151.073,2324.138,149.824,2324.138,
  149.824,2322.488,151.073,2322.488,151.073,2322.163,152.694,2322.163,152.694,2317.241,
  142.94,2317.241,142.94,2315.921,137.899,2315.921,137.899,2317.241,135.059,2317.241,135.059,2316.883],
 top:[5.708,5.696,5.743,5.811,5.901,5.927,5.855,5.898,5.912,5.889,5.936,5.921,4.589,4.594,
 4.561,4.585,4.593,3.419,3.354,3.372,5.647,5.618,5.692,5.767,5.523,5.677],
 grounds:[
  strip(150.478,2315.768,162.321,2327.576,0x8a9952,M.GRASS,.115),
  strip(151.184,2316.008,156.324,2326.598,loam,M.SOIL,.119),
  ribbon(1.521,[152.278,2323.309,155.639,2323.309,157.242,2323.628,160.643,2324.388,162.327,2324.45],0xb28971,M.BRICKWALK),
  ...stoop(149.824,2323.313,E,1.637,1.892,.429,1.63,.342,0xab8b77,M.BRICKWALK),
  drive(false,127.689,2329.169,3.341,0xae9e8a),
  strip(127.734,2324.039,132.679,2328.334,0xafaa9e,M.AGGREGATE,.15)
 ],
 fences:[
  [120.947,2315.852,151.703,2315.852,1.745],
  [152.125,2316.312,161.335,2316.312,2.392,'clipped',0x354f29,.798],
  [131.314,2327.553,131.314,2330.762,1.732],
  [156.017,2317.14,156.017,2322.364,.498,'clipped',privet,.386],
  [152.235,2321.968,156.012,2321.968,.569,'clipped',privet,.423],
  [158.793,2317.373,158.793,2322.691,.459,'clipped',privet,.37],
  [153.242,2324.634,156.097,2324.634,.508,'clipped',privet,.447],
  [156.023,2324.772,156.023,2327.051,.571,'clipped',privet,.398]
 ],
 beds:[
  [153.362,2317.724,.753,1.624,0x3c5730],[153.709,2321.689,.614,1.278,0x406338],
  ...row(153.436,2318.415,153.436,2321.215,3,.613,.652,0x5d7735,0xedd9cc),
  ...row(152.407,2324.658,152.407,2327.371,3,.793,.748,0x465728),
  [151.255,2327.151,1.019,2.352,0x2b4a27],[153.061,2324.979,.484,.561,0x678136,0xe8988d],
  ...row(158.714,2325.366,161.455,2326.592,4,.597,.671,0x738739,0xd4a84e),
  ...row(154.561,2317.066,161.669,2317.066,6,.517,.748,0x556e35)
 ],
 build(f,l){
  highHip(f,l,stucco)
  hipX(f,l,stucco,130.802,2316.822,141.918,2322.383,5.402,6.982)
  hipX(f,l,stucco,137.581,2315.632,143.268,2322.952,5.356,7.098,.299,.796)
  walls(f,rect(135.179,2317.247,146.379,2325.816),5.793,stucco,3.226)
  hipX(f,l,stucco,136.029,2323.482,150.841,2328.04,5.841,7.991,1.912,2.303)
  hipX(f,l,stucco,142.428,2316.957,152.965,2322.429,3.136,5.389,2.106,1.001)
  walls(f,rect(151.506,2318.026,153.213,2321.235),3.491,stucco)
  gableX(f,l,{...stucco,inset:.187,spring:3.479},148.731,2317.839,153.497,2321.422,3.452,5.391,null,153.213)
  const casement=f.sub(153.213,2319.63,E)
  lights(casement,l,0,1.996,2.263,2.048,3,2,white)
  fan(casement,l,0,3.057,2.263,.199,white,4)
  chimney(f,l,146.176,2317.916,.815,.64,6.946,0xc6b49d,M.STUCCO,3.319)
  hipX(f,l,stucco,145.293,2320.987,151.49,2324.742,4.317,5.476,1.112,1.393)
  const q=f.sub(151.073,2323.313,E)
  entry(q.sub(0,-1.249),l,.429,0x593e2c,0xa5927d,1.056,2.164,2)
  reveal(q,l,1.65,2.374,4.471,1.248,tint(stucco.color,.91),.424,stucco.color)
  for(const j of both)q.box(.932*j,3.047,-.605,.244,2.904,1.198,stucco.color,M.STUCCO)
  q.disk(0,3.741,.031,.497,.497,white,M.STUCCO,24)
  q.disk(0,3.741,.039,.396,.396,0x475952,M.GLASS,24)
  q.front(0,3.741,.045,.792,.045,white)
  q.front(0,3.741,.046,.045,.792,white)
  q.box(0,4.487,.095,2.327,.193,.179,white,M.PLANK)
  number(q,l,-1.172,2.461,2150,iron)
  porchLight(f.sub(152.694,2321.686,E),l,0,2.323,iron)
  const tower=f.sub(150.551,2325.945,E)
  lights(tower,l,0,4.941,2.258,1.249,3,2,white)
  frenchBay(tower,l)
  tower.box(0,5.863,.129,3.582,.227,.289,white,M.PLANK)
  if(l===2)for(let j=-8;j<=8;j++)tower.box(j*.194,5.701,.104,.071,.108,.13,cream,M.PLANK)
  for(const x of [136.568,140.227,147.819])for(const y of [1.922,4.642]){
   lights(f.sub(x,x>146?2327.632:2327.236,S),l,0,y,1.35,1.429,2,2,white)
  }
  for(const z of [2318.796,2322.815,2325.723])for(const y of [1.941,4.713]){
   lights(f.sub(z<2321?131.114:z<2324?132.728:134.229,z,W),l,0,y,1.31,1.395,2,1,white)
  }
  for(const x of [139.244,141.708])for(const y of [1.936,4.741])lights(f.sub(x,2315.921,N),l,0,y,1.117,1.289,2,2,white)
  drain(f.sub(150.551,2327.456,E),l,0,5.814,cream)
 }
})
const frenchGarage=property({
 id:66460,extent:[120.969,2323.745,128.292,2331.112],siding:stucco,
 plan:rect(122.288,2324.212,127.768,2329.862),top:2.565,
 build(f,l){
  hipX(f,l,stucco,121.104,2324.241,128.173,2331.008,2.384,4.236,2.653,3.132)
  garage(f.sub(127.768,2327.037,E),l,4.701,2.128,0xd7d0be,white,6)
 }
})
export const dormers=[cape,rear,french,frenchGarage]
