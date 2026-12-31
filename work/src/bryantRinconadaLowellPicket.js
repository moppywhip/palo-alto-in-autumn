// The west corner of Bryant and Tennyson. The shingled roof has a
// peaked dormer toward Tennyson and two shallower hipped ones above
// Bryant and the garage court. The stair is offset to the west.
import {M,rng,tint,atan2,hypot} from './palette.js'
import {E,N,S,W,both,rect,walls,hipX,hipZ,gableZ,shed,chimney} from './bryantNeighborsRoof.js'
import {white,lights,entry,garage,balustrade,drain,porchLight,number,planks} from './bryantNeighborsTrim.js'
import {loam,grass,row,strip,slab,stoop} from './bryantNeighborsYard.js'
import {bunch,sedge} from './bryantNeighborsGrass.js'
import {hydrant} from './furnish.js'
import {property} from './bryantRinconadaYard.js'
import {verge,drive} from './bryantRinconadaLowell.js'

const ecru=0xe5ddc8,shade=0x768572,slate=0x685449
const paint={color:0xb7b298,trim:ecru,material:M.SHAKE,roof:slate,skirt:.51,foundation:0x968974}
const wing={...paint,color:0xc3bfae}
const south=1801.516,door=145.978,front=1804.345
const plan=[139.748,1784.135,139.748,1793.994,143.63,1793.994,
 143.63,1797.159,140.982,1797.159,140.982,south,157.901,south,
 157.901,1784.689,157.327,1784.689,157.327,1781.205,151.324,1781.205,
 151.324,1784.574,143.747,1784.574,143.747,1784.135]
const heights=[3.173,3.236,3.737,3.16,3.212,3.771,3.768,3.643,3.66,3.571,3.617,3.904,3.591,3.267]
const eastDormer=rect(152.561,1790.907,156.621,1795.154)
const southDormer=rect(148.719,1796.211,152.941,1800.297)
const northDormer=rect(148.722,1785.637,152.761,1790.191)
function shingleRoof(f,l){
 hipZ(f,l,paint,143.164,1783.607,158.397,1801.962,3.568,7.151,6.644,7.176)
 hipZ(f,l,wing,139.39,1783.739,146.915,1794.49,3.094,3.816,3.839,3.091)
 hipZ(f,l,wing,140.419,1796.918,147.813,1804.676,2.906,3.918,2.887,3.088)
 shed(f.sub(154.226,1780.817,N),l,paint,6.985,4.348,3.616,3.747)
 shed(f.sub(146.271,1804.691),l,paint,10.718,3.852,3.161,4.022)
 shed(f.sub(153.233,1804.812),l,{...paint,roof:0xccc9ba,finish:M.SLATE},7.811,3.281,3.247,3.859)
 walls(f,eastDormer,5.464,wing,4.039)
 hipX(f,l,wing,152.687,1790.528,156.924,1795.661,5.321,6.449,.27,2.226)
 walls(f,southDormer,6.122,wing,4.047)
 gableZ(f,l,wing,148.423,1794.665,153.237,1800.631,6.016,7.266,null,1800.297)
 walls(f,northDormer,5.488,wing,4.026)
 hipZ(f,l,wing,148.249,1785.309,153.232,1790.326,5.356,6.447,2.385,.531)
 lights(f.sub(156.626,1793.026,E),l,0,4.948,3.218,.733,3,1,ecru)
 lights(f.sub(150.725,1785.629,N),l,0,4.913,3.018,.727,3,1,ecru)
 const southFace=f.sub(150.831,1800.306)
 lights(southFace,l,0,5.562,2.054,1.402,2,3,ecru)
 planks(southFace,l,4.116,5.858,4.387,wing.color)
 for(const s of both)southFace.box(s*1.939,5.384,.042,.094,1.159,.084,ecru,M.PLANK,29)
 chimney(f,l,157.626,1798.133,.881,1.149,6.785,0xd2ceb7,M.STUCCO,3.534)
 for(const [x,z,y,h,r]of [[154.143,1787.485,5.322,1.683,.089],[145.853,1790.69,4.601,.778,.074],
  [147.618,1798.029,5.176,.761,.092]]){
  f.pole(x,z,y,h,r,0x6c685c,M.METAL,r,8,true)
  f.pole(x,z,y+h,.126,r*1.527,0x4b4942,M.METAL,r*1.417,8,true)
 }
}
const side=123.741
const back=rect(116.197,1770.497,side,1781.734)
export const picketCoach=property({
 id:50307,plan:back,top:5.141,siding:paint,extent:[115.734,1770.167,124.416,1782.656],
 grounds:[strip(116.338,1781.45,123.71,1782.759,0xb6ad97,M.CONCRETE,.14)],
 build(f,l){
  hipZ(f,l,paint,115.769,1770.115,124.203,1782.019,5.087,6.679,4.332,4.791)
  shed(f.sub(119.988,1782.719),l,paint,7.454,1.307,2.199,2.821)
  const q=f.sub(side+.006,1776.022,E)
  garage(q.sub(-2.964,0),l,3.847,2.162,0x958f7d,ecru,7)
  garage(q.sub(1.291,0),l,3.613,2.162,0x958f7d,ecru,6)
  entry(q.sub(4.197,0),l,.147,shade,ecru,.892,2.079,3)
  for(const x of [-3.336,.066,3.485]){
   lights(q,l,x,3.987,1.369,1.337,2,3,ecru)
   porchLight(q,l,x+1.537,2.417)
  }
  for(const [z,a]of [[1770.49,N],[1781.741,S]]){
   const end=f.sub(119.916,z,a)
   for(const u of [-2.165,2.165])lights(end,l,u,3.846,1.076,1.457,1,3,ecru)
  }
 }
})

function porch(f,l){
 const main=f.sub(door,south+.008)
 entry(main,l,.896,0x714536,ecru,1.163,2.076,2)
 number(main,l,.022,3.061,'299',0x755238)
 for(const s of both){
  lights(main,l,s*.947,1.928,.369,1.626,1,3,ecru)
  porchLight(main,l,s*1.342,2.419,0x4a453a)
 }
 const side=f.sub(157.908,1791.631,E)
 for(const [x,n,w]of [[-8.197,1,.986],[-4.318,1,1.073],[-1.263,3,3.068],[2.371,1,1.226],[4.739,1,.987]])
  lights(side,l,x,1.982,w,1.468,n,3,ecru)
 for(const x of [-9.621,6.682])drain(side,l,x,3.579,shade)
 lights(f.sub(154.247,1781.199,N),l,0,1.971,3.12,1.449,3,2,ecru)
 lights(f.sub(147.499,1784.568,N),l,0,2.022,2.001,1.389,2,3,ecru)
 lights(f.sub(143.087,1784.128,N),l,0,1.897,.981,1.216,1,2,ecru)
 for(const z of [1787.981,1790.683,1792.817])
  lights(f.sub(139.739,z,W),l,0,1.898,1.09,1.561,1,2,ecru)
 for(const [x,y,w,n]of [[142.834,1.969,2.317,2],[151.217,1.979,3.521,3],[155.421,1.977,1.853,2]])
  lights(main,l,x-door,y,w,1.655,n,3,ecru)
 const edge=front-.037
 for(const u of [141.33,144.644,147.309,152.52,156.633]){
  f.box(u,1.286,edge,.435,.816,.443,paint.color,M.SHAKE,15)
  f.box(u,1.715,edge,.487,.099,.498,ecru,M.PLANK)
  for(const s of both){
   f.box(u+s*.121,2.397,edge,.134,1.29,.176,ecru,M.PLANK,15)
   f.box(u+s*.121,3.014,edge,.198,.109,.249,ecru,M.PLANK)
   if(l){
    f.box(u+s*.121,1.828,edge,.156,.085,.206,white,M.PLANK,31)
    f.beam([u+s*.102,2.796,edge],[u+s*.413,3.037,edge],.065,.144,ecru,M.PLANK)
   }
  }
 }
 f.box(148.976,3.008,edge,15.978,.173,.316,ecru,M.PLANK,15)
 f.box(148.976,3.096,edge,16.032,.081,.357,0xd9cab4,M.PLANK)
 for(const [u,U]of [[141.48,144.541],[147.402,152.35],[152.678,156.526]]){
  const q=f.sub((u+U)/2,edge)
  q.box(0,1.253,0,U-u,.728,.179,shade,M.SHAKE,15)
  q.box(0,1.657,0,U-u,.114,.266,ecru,M.PLANK)
 }
 for(const x of [141.312,156.656]){
  balustrade(f.sub(x,1802.866,E),l,2.834,.896,1.712,ecru)
  if(l)for(const z of [1801.611,1802.763])f.box(x,1.301,z,.113,.827,.114,ecru,M.PLANK,15)
 }
 for(const s of both){
  const x=door+s*1.134,z=front+1.691
  f.box(x,.623,z,.127,.98,.121,ecru,M.PLANK,15)
  f.box(x,1.143,z,.166,.069,.174,white,M.PLANK)
  f.beam([x,1.744,edge],[x,1.096,z],.095,.142,white,M.PLANK)
  if(l)for(let j=1;j<10;j++){
   const t=j*.1,y=1.744-.647*t
   f.box(x,y-.43,edge+(z-edge)*t,.052,.851,.047,ecru,M.PLANK,15)
  }
 }
 if(l){
  for(let j=0;j<34;j++){
   const x=141.242+.479*j
   f.box(x,x<149.462?3.07:3.113,1804.414,.083,.119,.537,paint.trim,M.PLANK)
  }
  f.box(153.759,5.172,1787.598,.417,.454,.513,0x655843,M.METAL)
 }
}

const railRuns=[
 [146.936,1816.153,161.317,1816.153],
 [161.317,1816.104,161.317,1782.031],
 [161.317,1782.025,158.663,1782.025]
]
function pickets(f,l,x,z,X,Z){
 const w=hypot(X-x,Z-z),q=f.sub(.5*(x+X),.5*(z+Z),atan2(Z-z,X-x))
 for(const y of [.277,.891])q.box(0,y,0,w,.06,.069,ecru,M.PLANK,31)
 const count=Math.ceil(w/1.617),R=rng(x*1493)
 for(let i=0;i<=count;i++)q.box((w-.109)*(i/count-.5),.569,-.053,.099,1.037,.087,ecru,M.PLANK,31)
 if(!l){q.front(0,.596,.045,w,.88,0xd2c6ac,M.FENCE);return}
 const boards=Math.round(w/.144)
 for(let j=0;j<boards;j++){
  const u=w*((j+.5)/boards-.5),h=.971+R.b(-.036,.036)
  const c=tint(ecru,R.b(.8,1.02))
  q.box(u,(h+.166)/2,.047,.068,h-.166,.029,c,M.PLANK,l===2?15:3)
  q.b.tri(q.p(u-.034,h,.061),q.p(u+.034,h,.061),q.p(u,h+.116,.061),c,M.PLANK,[-q.v,0,q.u])
  if(l===2)q.b.tri(q.p(u+.034,h,.033),q.p(u-.034,h,.033),q.p(u,h+.116,.033),c,M.PLANK,[q.v,0,-q.u])
 }
}
const steps=stoop(door,front,S,2.182,.282,.796,2.187,.296,0xb57757,M.BRICKWALK,.144)
const grounds=[
 strip(134.26,1785.83,162.319,1816.783,loam,M.SOIL,.114),
 strip(138.74,1803.122,156.945,1814.218,grass,M.GRASS,.121),
 strip(157.261,1781.33,162.308,1798.47,0x705032,M.SOIL,.123),
 drive(false,138.173,1779.391,3.886,0xafa492),
 slab([side-.027,1771.111,130.488,1771.111,135.437,1773.332,138.232,1777.443,138.192,1781.344,side-.027,1781.181],
  0xb5a998,M.AGGREGATE,.149),
 strip(129.338,1770.519,161.593,1777.518,0x7f9844,M.GRASS,.121),
 strip(138.932,1776.913,162.322,1777.417,0x836042,M.SOIL,.123),
 strip(145.075,1805.998,146.885,1816.852,0xad6c4c,M.BRICKWALK,.144),
 strip(144.638,1818.202,147.436,1819.419,0xada090,M.CONCRETE,.141),
 ...steps,
 {...strip(141.058,south-.062,156.978,front,0xa99b7b,M.PLANK,.896),
  rise:[149.018,south,S,15.92,0,front-south]},
 verge(false,1770.527,1777.26),verge(false,1781.565,1815.497),
 strip(134.119,1818.331,144.542,1819.419,0x7a5938,M.SOIL,.122),
 strip(147.559,1818.35,161.729,1819.421,0x7a5938,M.SOIL,.122)
]
const fences=[
 [134.179,1816.013,144.691,1816.013,1.601,'clipped',0x4c5f33,.983],
 [134.125,1785.682,134.125,1815.947,1.721,'cedar',0x926b4c,.156],
 [134.123,1785.433,116.01,1785.433,1.779,'cedar',0x8c623e,.156],
 [116.033,1782.17,116.033,1785.479,1.877,'cedar',0x865c42,.176],
 [124.318,1770.301,161.261,1770.301,1.693,'cedar',0x8e633f,.173],
 [161.071,1770.384,161.071,1777.061,1.647,'hedge',0x5d7040,.766]
]
const beds=[
 ...row(147.102,1815.946,161.334,1815.926,16,.704,.92,0xa57935),
 ...row(147.455,1815.132,160.761,1815.21,12,.823,1.186,0x627632),
 ...row(158.27,1814.982,159.411,1782.64,22,1.09,2.266,0x435828),
 ...row(161.368,1815.685,161.273,1808.088,8,.675,.892,0x537039),
 ...row(161.232,1806.989,161.287,1799.44,7,.621,.697,0x94753f),
 ...row(162.062,1781.945,158.768,1781.937,5,.622,1.011,0x324820),
 ...row(134.862,1785.437,134.977,1815.635,18,1.051,2.29,0x4d652d),
 ...row(136.837,1771.541,160.277,1771.095,11,1.028,2.102,0x52682a),
 ...row(141.866,1776.917,160.815,1776.944,20,.497,.814,0x51632d),
 ...row(147.808,1805.172,156.177,1805.213,6,.894,1.013,0x697837),
 ...row(144.224,1807.355,144.674,1815.576,6,.756,.903,0x577138),
 ...row(147.423,1806.768,147.581,1814.683,7,.712,.991,0x476837),
 ...row(148.035,1818.892,156.28,1818.751,11,.501,.612,0xa6884b),
 ...row(157.769,1818.814,159.99,1818.908,4,.401,.577,0x6c812e),
 ...row(160.973,1818.777,161.682,1818.737,2,.417,.472,0x48692f)
]
const fire=[160.557,1818.974]
export const picketHouse=property({
 id:50309,plan,top:heights,siding:paint,
 extent:[115.75,1770.134,165.181,1819.544],grounds,fences,beds,posts:[[...fire,.222]],
 barriers(g){
  for(const [x,z,X,Z]of railRuns)g.wall(x,z,X,Z,.054)
  for(const [x,X]of [[141.056,144.586],[147.241,156.988]])g.wall(x,1804.314,X,1804.314,.127)
  for(const x of [141.318,156.673])g.wall(x,1801.461,x,1804.314,.091)
 },
 build(f,l){
  shingleRoof(f,l)
  porch(f,l)
  for(const r of railRuns)pickets(f,l,...r)
  hydrant(f.sub(fire[0],fire[1],S,.116),l,4)
  const clumps=rng(299)
  for(let z=1782.362;z<1815.006;z+=clumps.b(.711,1.181)){
   const x=164.399+.0022*(z-1782.3)+clumps.b(-.101,.128)
   if(z<1788.012||z>1803.87)bunch(f,l,x,z,clumps.b(.307,.461),clumps.b(.372,.658),tint(0x798341,clumps.b(.772,1.145)))
   else if(l)sedge(f,x,z,.687,.398,0x818b42,rng(z*1783))
  }
 }
})
