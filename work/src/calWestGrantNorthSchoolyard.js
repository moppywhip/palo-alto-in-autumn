// The paved apron under the diagonal porch and the smaller return at
// the west wing both meet Sherman behind the old line of hedging.
import {M,pi,rng} from './palette.js'
import {yard} from './calGrantSouthPaving.js'
import {span} from './willowApproachCraft.js'
import {hedge} from './calYaleLots.js'
import {bush,tuft} from './garden.js'
import {guard} from './calBirchJoinery.js'
import {sign} from './atlas.js'
import {fireplug} from './calWestGrantParking.js'

const concrete=0xb3a18a,gravel=0x948470,base=.143,portal=.157,soil=.179
const fill=[
 [[-46.163,84.391,-37.102,84.608,-32.966,86.119,-16.456,78.956,-8.844,78.741,
  -8.877,95.319,-9.161,98.263,-10.337,99.417,-46.127,99.362],base,0x8e8173,M.ROAD],
 [[-43.625,84.318,-37.144,84.359,-37.098,86.291,-43.646,86.236],portal,concrete,M.CONCRETE],
 [[-29.717,92.921,-24.389,87.509,-22.889,89.016,-27.976,94.32,-29.131,94.296],portal,concrete,M.CONCRETE],
 [[-46.197,85.523,-44.161,85.583,-43.788,86.617,-43.76,91.771,-41.751,95.68,
  -41.845,98.959,-43.826,99.347,-46.153,99.297],soil,0x795f44,M.SOIL],
 [[-37.44,85.576,-36.691,85.3,-29.201,92.833,-28.021,94.298,-29.247,94.692,
  -31.072,94.059,-37.433,87.436],soil,0x6b573c,M.SOIL],
 [[-24.473,87.678,-16.582,79.286,-15.917,79.671,-16.747,81.147,-23.452,88.671],soil,0x72523c,M.SOIL],
 [[-16.051,79.357,-8.872,79.394,-8.892,94.431,-9.244,98.496,-10.232,99.421,
  -21.808,99.397,-21.669,97.194,-11.749,97.155,-11.56,86.818,-12.631,83.935,
  -14.317,82.411],soil,0x6d533b,M.SOIL],
 [[-38.874,97.169,-36.28,96.366,-34.613,97.413,-34.588,99.372,-38.892,99.331],soil,0x6e583a,M.SOIL],
 [[-28.076,98.136,-26.148,98.133,-25.566,99.37,-28.616,99.351],soil,0x6d5137,M.SOIL],
 [[-9.366,70.148,-8.858,70.148,-8.864,79.369,-9.364,79.369],.151,gravel,M.AGGREGATE]
]
function topiary(q,l,g,w,d,h,r){
 if(g)return g.rect(q,0,0,w*.918,d*.919,.042)
 q.box(0,.409+h*.42,0,w*.873,h*.81,d*.874,0x4c5a2c,M.SHRUB,31)
 const n=l?7:3
 for(let i=0;i<n;i++){
  const y=.426+(h-.631)*i/(n-1)
  q.ball(r.b(-.071,.075),y,r.b(-.072,.046),w*r.b(.502,.602),i%2?0x596932:0x52662d,M.SHRUB,h*.693/n+.121,d*r.b(.516,.577),l?7:5)
 }
}

function plantings(f,l,g){
 const r=rng(44749)
 for(let [x,z,X,Z,w,h]of [
  [-44.781,86.722,-44.511,93.718,1.107,1.472],[-44.672,94.053,-42.524,96.334,1.199,.978],
  [-38.316,98.364,-35.173,98.215,1.164,.922],[-35.752,87.604,-31.134,92.185,1.214,1.343],
  [-22.427,86.998,-16.994,81.421,.912,1.177],[-9.677,85.661,-9.706,93.074,1.491,1.159],
  [-9.853,94.157,-10.274,97.985,1.441,1.243],[-10.354,98.515,-21.058,98.102,1.271,1.117]
 ])hedge(f,g,l,x,z,X,Z,w,h,soil)
 for(let [x,z,a,w,d,h]of [
  [-36.716,86.691,.719,1.129,.961,4.815],[-30.225,93.401,.771,1.792,1.148,5.039],
  [-16.101,80.279,-.779,1.221,1.09,4.815]
 ])topiary(f.sub(x,z,a),l,g,w,d,h,r)
 if(g)return
 for(let [x,z]of [[-29.132,93.993],[-23.442,87.963],[-21.575,85.867],[-43.897,95.275],[-10.171,95.63]]){
  for(let i=0;i<(l?6:2);i++)tuft(f,x+r.b(-.429,.418),.148,z+r.b(-.316,.33),r.b(.142,.381),r.b(.344,.628),r.pick([0x85903c,0x878340,0x626e30]),r)
 }
 bush(f,-12.496,.16,82.721,.798,1.227,0x4d602c,r,l?1:0)
}

function rails(f,l,g,x,z,X,Z){
 if(g)return guard(g,f,x,z,X,Z,.041)
 const q=span(f,x,z,X,Z),d=q.len,c=0x494645
 for(let y of [.329,1.091])q.box(0,y,0,d,.031,.038,c,M.METAL)
 const n=Math.ceil(d/2.1)
 for(let i=0;i<=n;i++){
  const u=d*(i/n-.5)
  q.pole(u,0,.139,.991,.026,c,M.METAL,.026,5)
  q.box(u,.161,0,.109,.042,.548,c,M.METAL)
 }
 if(!l)return
 const bars=Math.ceil(d/.179)
 for(let i=0;i<bars;i++)q.box(d*((i+.5)/bars-.5),.721,0,.014,.771,.021,0x494945,M.IRON,15)
}

const hydrant=[-7.052,97.204],post=[-7.004,89.146]
function traffic(f,l,g){
 if(g){
  g.post(f,...hydrant,.21)
  g.post(f,...post,.051)
  return
 }
 const p=f.sub(...post,.034)
 fireplug(f.sub(...hydrant,-pi/2-.016,.139),l)
 p.pole(0,0,.121,3.113,.052,0x9b9686,M.METAL,.047,7)
 p.box(0,2.943,.049,.664,.658,.045,0xeeeadb,M.METAL)
 p.front(0,3.049,.076,.61,.399,0x156b50,M.METAL)
 sign(p,-.124,3.048,.081,.194,.31,'P',0xf2f1e9,'Sans',701)
 p.front(.134,3.003,.08,.044,.227,0xfaf5df,M.MATTE)
 p.b.tri(p.p(.045,3.078,.082),p.p(.223,3.078,.082),p.p(.134,3.192,.082),0xfaf5df,M.MATTE)
 if(l)sign(p,0,2.735,.076,.537,.097,'PARKING',0x174e3e,'Sans',650)
}

function features(f,l,g){
 traffic(f,l,g)
 plantings(f,l,g)
 rails(f,l,g,-44.025,94.96,-41.268,94.23)
 rails(f,l,g,-34.968,98.211,-28.622,98.476)
 rails(f,l,g,-28.177,98.241,-24.163,98.314)
 rails(f,l,g,-21.976,97.759,-20.457,97.813)
 rails(f,l,g,-13.034,83.161,-10.915,87.316)
 if(g)return
 const line=span(f,-29.52,92.93,-16.28,79.44)
 for(let u of [1.172,3.873,6.713])line.flat(u,base+.004,3.204,.066,4.012,0xaead9b,M.WHITELINE)
 for(let i=0;i<4;i++)line.sub(-1.675,2.336+i*.812,.563).flat(0,base+.007,0,2.152,.064,0xc3bcaa,M.WHITELINE)
 line.flat(-.303,base+.003,5.209,8.634,.058,0xc5bca9,M.WHITELINE)
 f.flat(-39.653,base+.005,94.377,.016,9.774,0x746655,M.CONCRETE)
}
export const forecourt=yard(fill,features)
