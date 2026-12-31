// The two parapets facing Bryant are different heights. The upper
// storey extends over the single garage. Its south corner is clipped
// along both the side wall and the rear section.
import {M,tint,pi,sin,cos} from './palette.js'
import {E,N,S,W,both} from './bryantNeighborsRoof.js'
import {entry,garage,lights,number,drain,porchLight} from './bryantNeighborsTrim.js'
import {strip,stone,loam,row,ribbon,stoop} from './bryantNeighborsYard.js'
import {drive,property} from './bryantRinconadaYard.js'
import {cart} from './eastHomeParts.js'
import {parked} from './bryantApproachTile.js'
import {lily} from './bryantRinconadaLily.js'

const color=0xeeeae3,trim=0xacaeaa,roof=0xb1aba2,dark=0x413b36
const siding={color,roof,trim,skirt:.236,foundation:0xc1bab1}
const plan=[144.321,1916.937,144.321,1926.854,146.284,1926.854,146.284,1926.334,
 147.253,1926.334,147.253,1926.912,151.663,1926.912,151.663,1926.817,
 155.436,1926.817,155.436,1925.736,155.436,1922.386,151.537,1922.386,150.991,1921.84,
 150.991,1918.928,152.225,1917.694,154.057,1917.694,155.436,1916.315,
 155.436,1912.147,152.274,1912.147,152.274,1912.684,145.179,1912.684,145.179,1916.079]
const top=[5.626,4.991,5.019,5.041,4.991,5.074,5.026,4.905,[4.876,5.629],5.728,5.734,
 5.74,5.682,5.658,4.268,4.267,4.287,4.254,4.247,5.68,5.711,5.726]
function cover(f,l){
 function deck(p,h,c){
  f.b.poly([p],h,c,M.ROOF)
  for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
   const a=[p[j],h+.023,p[j+1]],b=[p[i],h+.023,p[i+1]]
   f.beam(a,b,.105,.113,trim,M.METAL)
   if(l)f.beam([a[0],a[1]+.044,a[2]],[b[0],b[1]+.044,b[2]],.037,.152,tint(trim,1.17),M.METAL)
  }
 }
 deck([152.222,1917.696,154.062,1917.696,155.45,1916.316,155.45,1912.107,152.213,1912.107],4.202,0xb3aca2)
 deck([144.274,1916.982,144.274,1925.738,155.451,1925.738,155.451,1922.377,151.539,1922.377,
  151.002,1921.831,151.002,1918.932,152.294,1917.64,152.294,1912.612,145.159,1912.612,145.159,1916.091],5.613,roof)
 deck([144.263,1921.343,144.263,1925.65,151.674,1925.65,151.674,1923.53,
  149.445,1923.53,148.103,1921.343],6.253,0xb7ae9b)
 const t=[144.288,1925.636,144.285,1921.354,148.103,1921.354,149.445,1923.53,151.674,1923.53,151.674,1925.667]
 for(let i=0;i<t.length-2;i+=2){
  const [x,z,X,Z]=t.slice(i,i+4)
  f.beam([x,5.929,z],[X,5.929,Z],.647,.124,color,M.STUCCO)
 }
 // A narrow sloping return catches the afternoon sun over the garage.
 for(const [a,b,h,Z,v]of [[144.268,151.691,6.257,1926.922,5.103],[151.695,155.452,5.629,1926.838,4.879]]){
  const z=a<149?1925.632:1925.732
  f.b.quad(f.p(a,h,z),f.p(a,v,Z),f.p(b,v,Z),f.p(b,h,z),color,M.STUCCO)
  f.beam([a,v,Z],[b,v,Z],.104,.123,trim,M.METAL)
  for(const x of [a,b]){
   f.beam([x,h,z],[x,v,Z],.091,.122,trim,M.METAL)
   const pts=[f.p(x,4.691,z),f.p(x,4.691,Z),f.p(x,v,Z),f.p(x,h,z)]
   if(x<155)f.b.quad(...(x===a?pts.reverse():pts),color,M.STUCCO)
  }
 }
 f.box(152.252,4.829,1915.176,.128,1.601,5.161,color,M.STUCCO,15)
 f.box(155.161,2.332,1914.267,1.437,4.425,1.601,color,M.STUCCO,15)
 f.box(155.161,4.551,1914.267,1.52,.109,1.722,trim,M.METAL,31)
 for(const [x,z]of [[155.293,1913.92],[155.293,1914.511]]){
  f.pole(x,z,4.586,.266,.158,0x706b5f,M.METAL,.162,8)
  f.pole(x,z,4.827,.084,.21,0x887e73,M.METAL,.214,8)
 }
}

// Separate half-circle lights above the rectangular living-room glass.
// The second follows the chamfer at 45 degrees.
function fanlight(q,l,w,r){
 const z=.03,y=2.449,n=l===2?26:13
 lights(q,l,0,1.387,w,1.388,2,1,0xd7d1c2,0,0xa8a693)
 q.box(0,y,.046,w+.064,.06,.091,0x9d9386,M.METAL,29)
 const pt=t=>[cos(t)*w/2,y+r*sin(t),z]
 for(let i=0;i<n;i++){
  const a=pt(i*pi/n),b=pt((i+1)*pi/n)
  q.b.tri(q.p(0,y,z),q.p(...a),q.p(...b),0x354345,M.GLASS,[-q.v,0,q.u])
  q.beam(a,b,.061,.071,0xc3bcae,M.METAL)
 }
 if(l)for(const t of [-1,1]){
  const s=t*w*.209
  q.box(s,y+.39*r,z+.015,.022,r*.755,.018,0x393c36,M.IRON,29)
 }
}
function facades(f,l){
 const q=f.sub(155.444,1924.187,E)
 garage(q,l,2.9,2.178,0xc3c2b6,trim,0,false)
 q.box(0,2.415,.073,3.193,.155,.147,0x919085,M.STUCCO,29)
 porchLight(q,l,-1.74,2.071,dark)
 number(q,l,-1.714,2.325,'1850',dark)
 fanlight(f.sub(155.441,1915.722,E),l,1.114,.687)
 fanlight(f.sub(154.752,1917.012,E+pi/4),l,1.431,.731)
 fanlight(f.sub(155.439,1912.775,E),l,1.092,.643)
 const p=f.sub(150.998,1920.498,E)
 entry(p,l,.397,0x874031,dark,1.037,2.099,1)
 lights(p,l,1.069,1.463,.546,1.938,1,1,0x746c61)
 lights(p,l,.171,4.033,2.071,1.296,2,1,trim)
 porchLight(p,l,-.858,2.166,dark)
 const a=f.sub(152.485,1922.379,N)
 lights(a,l,-.849,4.136,2.128,1.29,2,1,trim)
 const b=f.sub(147.803,1912.679,N)
 for(const y of [1.489,4.037]){
  lights(b,l,0,y,2.061,1.207,2,1,trim)
  lights(f.sub(144.31,1919.355,W),l,0,y,2.318,1.375,2,1,trim)
  lights(f.sub(145.172,1914.516,W),l,0,y,1.318,1.04,2,1,trim)
  lights(f.sub(149.412,1926.918,S),l,0,y,2.063,1.284,2,1,trim)
 }
 drain(f.sub(155.451,1912.32,E),l,0,4.167,0xbeb7a2)
 drain(q,l,1.736,5.572,0xc4beaf)
}
const bins=[[164.451,1927.607,0x273530,.932],[164.39,1928.581,0x346291,1.083]]
const grounds=[
 strip(138.873,1910.458,162.395,1928.676,0x759345,M.GRASS,.115),
 strip(151.171,1918.401,156.132,1922.323,loam,M.SOIL,.12),
 strip(164.028,1911.638,164.991,1922.236,loam,M.SOIL,.122),
 drive(false,155.397,1924.346,3.841,0x9b9487),
 strip(155.397,1925.981,161.511,1927.118,0x958e80,M.AGGREGATE,.15),
 ribbon(1.228,[161.196,1923.063,160.266,1922.503,157.469,1921.143,155.954,1920.498,
  154.236,1920.498,151.024,1920.498],0xaa7c5d,M.BRICKWALK,.156),
 ...stoop(151.001,1920.498,E,1.667,1.166,.397,1.571,.352,stone,M.STONE,.156)
]
const beds=[
 ...row(156.315,1911.689,156.812,1915.288,4,.478,.767,0x537637,0xc58888),
 [156.753,1921.981,.423,.621,0x729454],[155.983,1921.842,.416,.778,0x577338],
 [156.521,1926.955,.804,1.342,0x47592e],[156.74,1927.969,.721,1.694,0x45582f],
 [153.216,1918.217,.457,.668,0x496327],[153.823,1918.781,.442,.709,0x586c2d],
 [157.284,1912.233,.528,.711,0x576f39],[158.1,1911.68,.613,.815,0x677d39],
 ...row(158.44,1922.191,161.965,1922.359,6,.248,.432,0x597137),
 ...row(156.43,1912.297,156.321,1917.048,5,.375,.698,0x475f26)
]
const fences=[
 [156.149,1917.184,156.114,1918.863,1.114,'clipped',0x52672b,.422],
 [156.046,1918.853,153.835,1918.872,1.173,'clipped',0x4c6826,.432],
 [155.897,1917.307,158.539,1917.296,1.216,'clipped',0x59752e,.477],
 [159.565,1912.052,159.584,1921.044,.507,'clipped',0x567637,.335],
 [138.807,1910.748,138.806,1928.426,1.835,'cedar',0x74563c],
 [139.458,1928.375,156.018,1928.388,2.047,'cedar',0x67462f]
]
export const fanlights=property({
 id:50356,extent:[138.593,1910.426,165.028,1929.026],siding,plan,top,
 grounds,beds,fences,posts:bins.map(([x,z])=>[x,z,.331]),
 ...parked([158.647,1924.637,N,2,0x29292a,.146]),
 build(f,l){
  cover(f,l)
  facades(f,l)
  for(const [x,z,c,h]of bins)cart(f.sub(x,z,E,-.018),l,c,h)
  for(const z of [1911.91,1912.391,1913.323,1919.86,1920.411,1921.619,1922.274,1927.085])
   lily(f,l,164.447,z,.417,.542,0x496631,true)
 }
})
