// Bryant and Tennyson, southwest corner. A three-arched window above
// the terrace looks across the divided front steps. At the north
// corner the square lantern chimney stands clear of the high hip.
import {M,pi,sin,cos} from './palette.js'
import {E,N,S,W,both,rect,hipX,hipZ,shed} from './bryantNeighborsRoof.js'
import {lights,fan,number,porchLight,drain} from './bryantNeighborsTrim.js'
import {strip,slab,stoop,loam,row} from './bryantNeighborsYard.js'
import {property} from './bryantRinconadaYard.js'
import {rolls} from './bryantApproachTile.js'
import {cypress} from './eastHomePorches.js'
import {lily} from './bryantRinconadaLily.js'

const stucco=0xf2e6d3,stone=0xd6c3a1,brick=0xbe7254,iron=0x433b34,cedar=0x5d3d2a
const villa={color:stucco,trim:cedar,roof:brick,finish:M.TILE,skirt:.354,foundation:0xd2bc96}
const plan=[
 136.577,1838.543,136.577,1845.934,137.933,1845.934,137.933,1849.757,
 142.022,1849.757,142.022,1856.39,150.839,1856.39,150.839,1850.793,150.839,1845.318,152.931,1845.318,152.931,1839.473,
 150.844,1839.473,150.844,1838.798,149.674,1838.798,149.674,1839.473,
 142.313,1839.473,142.313,1838.543]
const top=[3.226,3.326,3.167,3.259,6.58,6.673,6.733,6.779,6.82,6.931,
 6.937,9.971,9.971,9.971,6.876,3.441,3.319]
const center=1848.065
function roofs(f,l){
 hipX(f,l,villa,141.81,1838.941,153.393,1845.849,6.774,8.317,3.489,2.943)
 hipZ(f,l,villa,145.068,1841.334,151.142,1854.917,6.692,8.119,1.072,1.634)
 hipX(f,l,villa,141.514,1850.279,151.817,1856.841,6.535,8.038,3.024,2.821)
 hipX(f,l,villa,136.087,1838.067,143.098,1846.034,3.093,4.822,3.495,.248)
 hipX(f,l,villa,137.367,1844.897,145.21,1850.282,3.107,4.023,1.278,1.284)
 hipZ(f,l,villa,142.916,1844.976,145.486,1852.093,3.673,4.796,1.445,1.191)
 f.box(143.976,4.958,1842.451,3.314,3.674,5.943,stucco,M.STUCCO,9)
 f.box(143.828,5.072,1850.047,3.602,3.141,.588,stucco,M.STUCCO,2)
 f.box(145.804,5.066,1847.867,1.027,3.431,5.806,stucco,M.STUCCO,8)
 // The open portico roof springs from the first-floor belt course.
 const e=f.sub(153.942,center,E)
 shed(e,l,villa,6.471,3.187,3.92,4.886)
 for(const [x,z,a,w,y,r]of [
  [153.39,1842.395,E,6.896,6.781,.508],[147.599,1838.941,N,11.541,6.775,.447],
  [151.142,1848.056,E,4.492,6.701,.442],[151.812,1853.572,E,6.539,6.531,.48],
  [146.668,1856.85,S,10.137,6.538,.464],[139.439,1838.067,N,6.542,3.099,.422],
  [153.942,center,E,6.437,3.92,.306]])rolls(f.sub(x,z,a),l,villa,w,y,r)
 f.box(150.259,8.226,1839.68,1.17,3.483,.416,stucco,M.STUCCO,13)
 for(const y of [9.023,9.087,9.838,9.961])
  f.box(150.259,y,1839.343,y<9.1?1.312:1.407,.094,1.26,0xe2cfaf,M.STUCCO,31)
 f.box(150.259,10.045,1839.344,1.474,.105,1.364,0xae8a61,M.STONE,31)
 for(const [x,z,a]of [[150.849,1839.343,E],[149.669,1839.343,W],[150.259,1838.792,N],[150.259,1839.897,S]]){
  const q=f.sub(x,z,a)
  for(const u of [-.194,.194]){
   q.front(u,9.403,.007,.174,.274,0x443c34,M.MATTE)
   if(l)q.disk(u,9.543,.009,.087,.103,0x443c34,M.MATTE,10)
  }
 }
}

// The dark oak garage door, front door and iron casements have
// different spring heights. Their heads follow shallow segmental arcs.
function arched(q,l,width,base,spring,rise,finish,panes=0,door=false){
 const r=width/2,n=l===2?19:10
 const ys=x=>spring+rise*(1-x*x/(r*r))
 const c=door?0x71452f:0x617380,m=door?M.PLANK:M.GLASS
 for(let j=0;j<n;j++){
  const u=-r+j*width/n,v=-r+(j+1)*width/n,h=ys(u),H=ys(v)
  q.b.quad(q.p(u,base,.079),q.p(v,base,.079),q.p(v,H,.079),q.p(u,h,.079),
   c,m,[-q.v,0,q.u],null,[.863,.863,1,1])
  q.beam([u,h,.096],[v,H,.096],.062,.074,finish,M.PLANK)
 }
 for(const s of both)q.box(s*r,(spring+base)/2,.085,.097,spring-base+.03,.091,finish,M.PLANK,13)
 q.box(0,base,.093,width+.151,.069,.146,finish,M.PLANK)
 for(let i=1;i<panes;i++){
  const u=r*(2*i/panes-1),y=ys(u)
  q.box(u,(y+base)/2,.108,.036,y-base,.039,finish,M.PLANK,15)
 }
 if(!door){
  if(l)for(const y of [spring-.093,base+(spring-base)*.432])
   q.box(0,y,.109,width,.031,.037,finish,M.PLANK)
  q.box(0,base-.062,.123,width+.232,.088,.214,0xc4b193,M.STONE)
  return
 }
 q.box(0,(spring+base)*.5,.115,.038,spring-base,.042,0x462d22,M.PLANK)
 if(!l)return
 const boards=width>2?27:10
 for(let j=1;j<boards;j++){
  const u=width*(j/boards-.5),h=ys(u)
  q.front(u,(base+h)/2,.087,.013,h-base-.02,0x412b22)
 }
 for(const s of both){
  q.box(.113*s,base+.972,.132,.047,.273,.043,0xa9884a,M.METAL)
  for(const y of [.289,1.595])q.box(.734*r*s,base+y,.114,r*.439,.055,.044,iron,M.IRON)
  if(width<2)for(const y of [base+.546,base+1.409]){
   q.front(r*s*.5,y,.097,r-.141,.653,0x57321f,M.PLANK)
   q.front(r*s*.5,y,.104,r-.222,.55,0x724532,M.PLANK)
  }
 }
}

function lantern(q,l,x,y){
 porchLight(q,l,x,y,iron)
 q.box(x,y+.275,.134,.042,.24,.045,iron,M.IRON)
 q.box(x,y-.254,.134,.04,.23,.044,iron,M.IRON)
 if(l){
  for(const i of both){
   q.beam([x+.094*i,y+.114,.171],[x,y+.212,.171],.027,.026,iron,M.IRON)
   q.beam([x+.094*i,y-.114,.171],[x,y-.196,.171],.027,.026,iron,M.IRON)
  }
 }
}

function details(f,l){
 // A projecting living room with a walk-out balcony over the arch.
 f.box(152.117,1.838,1853.719,2.584,3.554,5.076,stucco,M.STUCCO,15)
 f.box(152.112,3.582,1853.716,2.688,.152,5.207,0x99816b,M.STONE,31)
 const left=f.sub(153.411,1853.716,E)
 arched(left,l,2.036,.697,2.431,.345,iron,4)
 for(const s of both){
  lantern(left,l,s*1.319,2.133)
  const u=1.827*s
  left.box(u,4.021,-.094,1.406,.809,.227,stucco,M.STUCCO,15)
  left.box(u,4.437,-.093,1.474,.112,.299,0xd9c7aa,M.STONE)
  left.box(s*2.424,4.04,-1.311,.209,.853,2.372,stucco,M.STUCCO,15)
  left.box(s*2.422,4.454,-1.338,.268,.117,2.347,0xdac9b1,M.STONE,31)
 }
 for(const y of [3.739,4.425])left.box(0,y,-.124,2.274,.043,.055,iron,M.IRON)
 if(l)for(let i=-8;i<=8;i++)left.box(.126*i,4.079,-.121,.017,.674,.019,iron,M.IRON,15)
 const balcony=f.sub(150.843,1853.714,E)
 arched(balcony,l,1.877,3.662,5.943,.336,iron,4)
 lantern(balcony,l,-1.188,5.658)
 drain(left,l,2.447,3.536,0x544637)
 const right=f.sub(152.936,1842.445,E)
 arched(right,l,2.213,.893,2.513,.374,iron,4)
 for(const s of both){
  lights(right,l,s*1.591,5.363,1.013,1.366,2,2,iron)
  lantern(right,l,s*1.444,2.192)
  drain(right,l,s*2.792,6.566,iron)
 }
 // Eight spokes in the small relief between upper casements.
 const central=right.sub(0,.094)
 for(let j=0;j<(l?8:4);j++){
  const a=j*pi/4
  central.beam([.091*cos(a),3.816+.091*sin(a),0],[.272*cos(a),3.816+.272*sin(a),0],
   .054,.058,stone,M.STUCCO)
 }
 central.disk(0,3.816,.033,.098,.098,0xcab290,M.STONE,10)
 const q=f.sub(150.844,center,E)
 arched(q,l,1.242,1.048,2.864,.654,0x532d1c,0,true)
 for(const s of both){
  lights(q,l,s*1.49,2.157,.526,1.881,1,3,iron)
  lantern(q,l,s*2.419,2.677)
  drain(q,l,s*2.128,6.364,iron)
 }
 for(const u of [-1.321,0,1.321]){
  const a=q.sub(u,.008)
  lights(a,l,0,5.474,.936,.893,2,1,iron)
  fan(a,l,0,5.907,.932,.488,iron,1)
 }
 q.box(0,3.595,2.784,5.713,.225,.261,cedar,M.PLANK)
 for(const u of [-2.62,2.595]){
  q.box(u,3.648,1.424,.19,.178,2.933,cedar,M.PLANK)
  q.beam([u,3.209,.069],[u,3.66,1.338],.125,.17,cedar,M.PLANK)
  q.box(u,2.347,2.784,.161,2.306,.183,cedar,M.PLANK)
  q.box(u,1.167,2.782,.356,.819,.362,stucco,M.STUCCO)
 }
 const carriage=f.sub(139.361,1838.536,N)
 arched(carriage,l,4.713,.153,2.236,.276,0x543120,0,true)
 for(const u of [-2.736,2.632])drain(carriage,l,u,3.066,0x433b36)
 for(const x of [143.092,145.118,148.074,151.803]){
  const s=f.sub(x,1839.464,N)
  lights(s,l,0,2.163,.878,1.979,2,3,iron)
  if(x===143.092||x===151.803)lights(s,l,0,5.393,.919,1.419,2,2,iron)
 }
 lantern(f.sub(150.259,1838.795,N),l,0,3.293)
 for(const z of [1851.785,1854.91]){
  const t=f.sub(142.017,z,W)
  lights(t,l,0,5.243,1.288,1.346,2,2,iron)
  lights(t,l,0,1.962,1.491,1.76,2,3,iron)
 }
 for(const x of [143.393,146.765,149.287]){
  const s=f.sub(x,1856.395,S)
  lights(s,l,0,2.101,1.271,1.714,2,3,iron)
  lights(s,l,0,5.344,1.136,1.297,2,2,iron)
 }
}

// The gate leaves curve up at the center. Their meeting rail carries a
// pair of hammered pulls. A pressed cap follows the S of each wing wall.
const line=160.219
function portal(f,l){
 const q=f.sub(line,center,E),width=1.948
 const arc=x=>2.465-.387*x*x
 const n=l===2?12:6
 for(const s of both){
  q.box(s*1.211,1.159,0,.47,2.172,.447,stucco,M.STUCCO,15)
  q.box(s*1.211,2.258,0,.543,.094,.521,0xe0cbb1,M.STONE,31)
  q.box(s*1.211,2.336,0,.498,.071,.464,0xf2e4cd,M.STONE,31)
  lantern(q.sub(s*1.217,.221),l,0,1.773)
  for(const u of [.046,.956]){
   const top=arc(u)
   q.box(s*u,(top+.19)/2,0,.055,top-.19,.057,iron,M.IRON)
  }
  for(const y of [.269,.626,1.437])q.box(s*.504,y,0,.919,.043,.062,iron,M.IRON)
  for(let j=0;j<n;j++){
   const u=j*(width/2)/n,v=(j+1)*(width/2)/n
   q.beam([s*u,arc(u),0],[s*v,arc(v),0],.069,.061,iron,M.IRON)
  }
  q.box(s*.116,1.161,.046,.072,.347,.045,0x87694a,M.PATINA)
  if(l){
   q.box(s*.116,1.155,.101,.032,.223,.061,0x8d6043,M.IRON)
   for(let j=1;j<6;j++){
    const u=.038+j*.151,y=arc(u)-.039
    q.box(s*u,.5*(.28+y),-.003,.019,y-.28,.023,iron,M.IRON,15)
    for(const h of [.451,1.673]){
     const w=s*(u-.07)
     for(const d of both){
      q.beam([w,h-.143,.01],[w+d*.066,h,.01],.018,.022,iron,M.IRON)
      q.beam([w,h+.143,.01],[w+d*.066,h,.01],.018,.022,iron,M.IRON)
     }
    }
   }
  }else q.front(s*.494,1.133,.007,.919,1.864,iron,M.FENCE)
  const wall=(t,z=0,y=2.073-1.014*(1-cos(pi*t))*.5)=>q.p(s*(1.371+t*2.49),y,t*.821+z)
  const N=l===2?16:9
  for(let j=0;j<N;j++){
   const t=j/N,T=(j+1)/N
   for(const k of both){
    const a=wall(t,.138*k),b=wall(T,.138*k),c=wall(T,.138*k,.092),d=wall(t,.138*k,.092)
    q.b.quad(d,c,b,a,k>0?stucco:0xe0cfb9,M.STUCCO,[-q.v*k*.949,0,q.u*k*.949+k*s*.313])
   }
   q.b.quad(wall(t,.138),wall(T,.138),wall(T,-.138),wall(t,-.138),stone,M.STONE,[0,1,0])
   if(l){
    const cap=t=>[s*(1.371+t*2.49),2.084-1.014*(1-cos(pi*t))*.5,t*.821]
    q.beam(cap(t),cap(T),.084,.329,0xe3d3ba,M.STONE)
   }
  }
  q.box(s*3.917,.704,.831,.423,1.226,.441,stucco,M.STUCCO,15)
  q.box(s*3.917,1.326,.831,.516,.082,.491,0xe5d9c3,M.STONE,31)
 }
 number(q.sub(0,.226),l,1.194,1.049,'1818',iron)
}

// A small circular basin separates the two approaches to the upper
// flight. The walk curves around the fountain on each side.
const bowl=[156.71,1848.048]
function basin(f,l){
 const q=f.sub(...bowl)
 const n=l===2?25:13
 q.pole(0,0,.498,.151,.564,0xae9476,M.STONE,.612,n)
 q.pole(0,0,.649,.072,.654,0xdbcaab,M.STONE,.653,n)
 q.pole(0,0,.721,.01,.563,0x638c84,M.GLASS,.563,n)
 q.pole(0,0,.727,.261,.156,0xbfa77b,M.STONE,.068,9)
 q.pole(0,0,.974,.134,.071,stone,M.STONE,.247,11)
 q.pole(0,0,1.1,.024,.266,0xa58b69,M.STONE,.263,11)
 if(l)q.ball(0,1.14,0,.061,0xc3b591,M.STONE,.097,.06,7)
 for(const s of both){
  f.box(154.182,.719,center+s*1.974,1.975,1.066,.302,0xe4d4bc,M.STUCCO,15)
  f.box(154.18,1.261,center+s*1.974,2.009,.072,.347,stone,M.STONE,31)
  f.pole(155.027,center+s*1.976,1.297,.169,.134,0xb3936c,M.STONE,.204,9,true)
 }
}
const paving=0xcab99f
const grounds=[
 strip(131.062,1833.428,162.358,1860.159,0x768d48,M.GRASS,.116),
 strip(131.043,1833.413,136.594,1838.525,loam,M.SOIL,.123),
 strip(142.196,1833.43,161.933,1835.117,loam,M.SOIL,.126),
 strip(160.474,1835.117,162.382,1846.911,0x765335,M.SOIL,.123),
 strip(160.507,1849.066,162.386,1860.303,loam,M.SOIL,.123),
 strip(153.014,1840.316,156.606,1844.975,0x705236,M.SOIL,.126),
 strip(153.411,1851.432,156.897,1856.197,0x695335,M.SOIL,.125),
 strip(163.941,1834.613,165.006,1847.207,loam,M.SOIL,.124),
 strip(163.943,1848.892,165.007,1860.267,0x6a5037,M.SOIL,.122),
 strip(142.335,1830.774,159.187,1831.873,0x765b43,M.SOIL,.126),
 strip(136.678,1833.339,142.045,1838.548,0x9a795b,M.HERRINGBONE,.15),
 strip(163.811,1847.218,165.095,1848.927,0xb69b79,M.STONE,.145),
 strip(157.13,1847.104,162.464,1849.033,paving,M.TRAVERTINE,.149),
 slab([155.977,1844.727,158.183,1844.766,159.677,1846.458,160.109,1847.918,
  159.892,1849.458,158.716,1851.169,157.436,1851.821,156.395,1851.841,
  156.223,1850.521,157.153,1849.793,157.421,1847.731,156.686,1846.075],paving,M.TRAVERTINE,.151),
 ...stoop(153.092,center,E,6.291,3.73,.513,5.266,.296,paving,M.TRAVERTINE,.151),
 ...stoop(150.845,center,E,5.296,2.446,1.048,3.599,.321,0xe0cfb6,M.TRAVERTINE,.513)
]
const fences=[
 [142.344,1834.122,161.227,1834.122,1.357,'clipped',0x4e6125,1.224],
 [161.235,1834.127,161.235,1844.116,1.39,'clipped',0x58642c,1.342],
 [161.218,1851.935,161.218,1859.906,1.176,'clipped',0x526229,1.205],
 [153.614,1856.01,153.593,1860.157,1.883,'cedar',0x744a32,.157],
 [131.224,1845.5,131.224,1860.288,1.91,'cedar',0x826039,.123],
 [131.298,1834.069,136.486,1834.069,1.424,'clipped',0x556633,.85],
 [136.186,1834.116,136.186,1838.449,1.43,'clipped',0x697535,.633]
]
const beds=[
 ...row(155.055,1841.575,155.634,1844.336,4,.826,1.331,0x455c2d),
 ...row(154.112,1851.952,154.381,1855.754,6,.619,1.231,0x495626),
 ...row(161.103,1846.987,161.843,1844.424,5,.382,.434,0x61713b,0xe7dbb9),
 ...row(161.08,1849.241,161.83,1851.923,5,.384,.414,0x5a7836,0xe9e1cc),
 ...row(164.416,1836.991,164.422,1843.472,5,.295,.326,0x547932),
 ...row(164.419,1849.368,164.423,1858.842,7,.326,.356,0x5f743f),
 ...row(143.902,1831.422,157.128,1831.401,9,.303,.429,0x5c702c),
 [159.711,1856.904,.825,2.143,0x455426],[159.213,1857.481,.729,1.218,0x53642b],
 [158.241,1859.517,.691,.944,0x415429],[159.572,1858.947,.649,1.879,0x536335],
 [146.441,1838.367,.728,1.459,0x476633],[143.568,1838.329,.876,1.103,0x556528],
 [151.353,1838.382,.564,.619,0x56742c],[150.131,1838.173,.491,.704,0x435629],
 [135.561,1836.812,.597,1.908,0x50702b],[133.512,1835.956,.877,2.359,0x4e6928]
]

// The seven small crowns are individually visible in the aerial.
// Their tapered profile reads from Bryant across the next drive.
const trees=[
 [153.421,1860.021,8.73,.752],[151.864,1860.043,8.49,.785],
 [150.333,1860.018,8.11,.767],[148.701,1860.036,7.71,.837],
 [147.186,1860.061,7.42,.712],[145.666,1860.042,7.08,.784],[144.092,1860.011,7.14,.704]
]
export const villa1818=property({
 id:63881,plan,top,siding:villa,extent:[131.025,1830.752,165.107,1860.305],
 access:[[139.361,1830.707,N,5.364]],grounds,fences,beds,
 posts:[[...bowl,.636],...trees.map(([x,z])=>[x,z,.203])],
 barriers(g){
  g.wall(line,center-.955,line,center+.955,.083)
  g.poly(rect(150.836,1851.179,153.416,1856.259))
  for(const s of both){
   g.wall(line,center+.946*s,line,center+1.446*s,.243)
   g.wall(line,center+1.446*s,line+.837,center+3.926*s,.156)
   g.wall(153.176,center+s*1.971,155.154,center+s*1.971,.164)
   g.disc(153.632,center+s*2.611,.158)
  }
 },
 build(f,l){
  roofs(f,l)
  details(f,l)
  portal(f,l)
  basin(f,l)
  for(const [j,[x,z,h,r]]of trees.entries()){
   cypress(f.sub(x,z),j===0?l:Math.max(0,l-1),h,r,1818+j*13)
  }
  for(const z of [1837.815,1839.673,1842.241,1846.115,1850.343,1852.246,1855.011,1858.337])
   lily(f,l,164.478,z,.302,.437,0x677438)
  for(const x of [143.484,147.219,150.936,152.764,154.173,157.346])
   lily(f,l,x,1831.352,.318,.377,0x657331)
 }
})

// The small hexagon in the city source has level ground returns from
// side to side. Keep the side path open and follow the adjoining hedge.
export const westPath=property({
 id:63882,plan:rect(131.208,1834.453,131.333,1845.473),
 top:1.919,siding:{color:0x785436,material:M.PLANK},extent:[131.014,1834.363,136.574,1845.935],
 grounds:[strip(132.653,1838.567,136.574,1845.924,0xb2a28c,M.STONE,.147)],
 fences:[[131.933,1840.962,131.928,1845.307,2.021,'clipped',0x536531,1.106]],
 beds:[[133.183,1837.719,.747,1.921,0x42542b],[132.189,1839.338,.761,1.493,0x465e32]],
 build(f,l){
  f.box(131.269,1.923,1839.963,.161,.041,11.043,0x957045,M.PLANK)
  for(const z of [1834.501,1836.739,1838.912,1841.129,1843.241,1845.417])
   f.box(131.299,1.059,z,.186,1.893,.146,0x79573c,M.PLANK,31)
  if(l)for(let j=1;j<12;j++)f.flat(134.63,.15,1838.567+j*.603,3.868,.014,0x806853,M.STONE)
 }
})
