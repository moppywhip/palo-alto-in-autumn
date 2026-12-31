// Sarah Wallis Park, at the corner of Ash and Grant. The footpath makes
// a loop around a maple before curving out to the redwood by Grant.
// A second, short walk from Ash reaches the small art garden.
import {M,pi,rng,tint,cos,sin} from './palette.js'
import {bounds,inside} from './mesh.js'
import {ring,span} from './willowApproachCraft.js'
import {seatRow} from './benches.js'
import {bush,tuft} from './garden.js'
import {cal,local} from './calBirchPlan.js'
import {flax} from './calBirchGardens.js'
import {sign} from './atlas.js'

const soil=0x775b42,lawn=0x909256,stone=0xc3b7a4,iron=0x423d32
const base=.143,walk=.154
const turf=[5.905,152.834,35.723,152.834,35.723,193.049,5.79,193.049]
const route=[5.877,155.593,10.631,155.592,12.412,156.006,14.168,157.157,16.884,158.755,
 17.528,157.742,20.119,159.297,19.564,160.353,20.384,161.444,21.325,162.056,22.784,162.413,
 24.29,162.618,25.302,162.74,25.849,161.606,28.533,162.792,27.965,163.874,
 28.769,164.765,29.188,166.498,30.291,166.899,29.122,169.887,27.82,169.412,
 26.392,170.501,25.542,171.474,25.072,172.458,25.09,174.313,25.647,175.609,
 26.921,176.604,28.359,176.907,29.961,176.808,32.012,176.228,32.443,178.117,
 30.194,178.561,29.239,179.269,28.716,180.791,28.751,185.431,28.382,187.402,
 27.804,189.552,27.748,191.487,28.068,193.071,25.992,193.071,25.95,190.362,
 26.119,188.936,26.72,186.649,26.873,181.483,26.694,179.663,25.716,178.31,
 24.463,177.116,23.529,175.567,23.104,173.486,22.519,171.94,21.662,170.495,
 20.27,169.231,19.423,168.197,18.951,166.868,18.339,164.381,17.714,162.592,
 16.916,161.211,15.689,160.063,12.067,157.941,10.513,157.516,5.864,157.518]
const island=[20.754,163.451,21.023,164.793,21.737,166.956,22.596,168.134,23.579,168.699,
 24.738,168.541,26.237,167.677,26.729,166.458,26.467,165.287,25.673,164.536,23.549,164.108,22.049,163.928]
const spur=[5.786,179.638,7.41,179.636,8.344,179.238,9.195,178.587,10.362,176.792,
 11.141,176.069,12.299,175.607,13.824,175.561,15.162,176.096,15.988,177.181,
 16.285,178.539,15.956,180.041,15.025,181.183,13.708,181.779,12.198,181.794,
 10.808,181.363,9.861,181.284,8.763,181.949,7.757,183.501,6.793,183.832,5.788,183.832]
const benches=[[18.641,158.989,.532],[26.972,162.815,.442],[29.119,168.007,1.948],[11.624,181.321,-2.849]]
const beds=[
 [1,[6.011,153.434,15.315,153.162,20.828,153.135,27.633,153.034,32.111,154.304,28.962,155.279,
  18.418,155.146,14.509,156.317,11.813,155.018,6.078,154.935]],
 [2,[6.221,158.731,10.571,158.207,11.937,159.418,11.351,161.881,10.685,165.422,10.118,171.891,9.365,176.152,8.342,177.629,6.163,178.678]],
 [3,[6.107,184.579,8.348,183.529,10.441,182.23,15.609,183.291,19.954,185.465,22.522,190.602,19.943,192.379,6.091,192.603]],
 [1,[28.868,193.063,29.908,180.181,33.25,179.137,35.583,181.36,35.715,192.914]],
 [1,[30.939,170.116,31.173,166.059,33.181,162.546,35.67,162.677,35.608,175.687,32.411,174.679]]
]
const corners=ring(cal(null),turf)
export const parkExtent=bounds(corners)
export function parkGrade(x,z){
 if(!inside(x,z,corners))return null
 const [u,v]=local(x,z)
 return (inside(u,v,route)&&!inside(u,v,island))||inside(u,v,spur)?walk:base
}
function parkSeat(f,l,g){
 if(g){
  g.rect(f,0,0,2.071,.548,.027)
  seatRow(g,f,'Sarah Wallis Park',2,.918,.474)
  return
 }
 const slat=0xa27149
 for(let i=0;i<5;i++)f.box(0,.442,(i-2)*.106,2.051,.064,.094,tint(slat,1.031-.024*i),M.PLANK,63)
 for(let i=0;i<4;i++)f.box(0,.571+i*.115,-.256-i*.029,2.038,.101,.058,tint(slat,.929+.033*i),M.PLANK)
 for(let x of [-.761,.761]){
  f.box(x,.051,.022,.127,.078,.414,iron,M.METAL,31)
  f.box(x,.237,.023,.089,.381,.117,iron,M.METAL,13)
  f.box(x,.391,0,.098,.061,.511,iron,M.METAL,63)
  f.beam([x,.371,-.224],[x,.97,-.4],.066,.066,iron,M.METAL)
  if(l)for(let j=0;j<4;j++)f.disk(x,.574+j*.115,-.222-j*.029,.009,.009,0x504536,M.METAL,6)
 }
}
function placard(f,g,l){
 if(g)return g.rect(f,0,0,3.894,.37)
 const cedar=0x976343
 for(let x of [-1.779,1.779])f.box(x,.551,0,.326,1.132,.362,cedar,M.PLANK,31)
 f.box(0,.8,0,3.951,.724,.228,cedar,M.PLANK,63)
 f.box(0,.803,.122,3.472,.57,.033,0x344335,M.METAL,29)
 sign(f,-.212,.798,.151,2.869,.271,'SARAH WALLIS PARK',0xf2e6cd,'Serif',620,1)
 if(!l)return
 f.disk(1.456,.812,.148,.161,.226,0xecd9ac,M.MATTE,15)
 f.disk(1.456,.811,.151,.133,.193,0x415f46,M.MATTE,15)
 f.front(1.456,.761,.154,.036,.218,0xecd9ac,M.MATTE)
 for(let s of [-1,1])f.beam([1.458,.763,.156],[1.456+s*.086,.884,.157],.017,.017,0xecd9ac,M.MATTE)
}
function bin(q,g,l){
 if(g)return g.post(q,0,0,.357)
 q.pole(0,0,-.025,.911,.331,iron,M.METAL,.314,12)
 const n=l?19:10
 for(let i=0;i<n;i++)q.sub(0,0,i*2*pi/n).box(0,.496,.318,1.597/n,.763,.041,0xaf8654,M.PLANK,31)
 q.pole(0,0,.871,.088,.345,0x38587b,M.METAL,.344,14)
 q.pole(0,0,.952,.027,.189,0x242b2d,M.METAL,.199,13)
}
function detail(f,l,g){
 for(let [x,z,a]of benches)parkSeat(f.sub(x,z,a,walk),l,g)
 placard(f.sub(8.874,169.177,pi/2,base),g,l)
 for(const [x,z]of [[28.581,192.509],[6.517,158.201],[6.417,183.399]])bin(f.sub(x,z,0,base),g,l)
 for(let [x,z,a]of [[28.798,193.327,0],[7.698,158.345,.011]]){
  const q=f.sub(x,z,a,base),r=0x3e5545
  if(g){g.rect(q,0,0,1.647,.197);continue}
  for(let i of [-1,1])q.pole(.769*i,0,-.024,.78,.047,r,M.METAL,.047,8)
  for(let h of [.091,.785])q.box(0,h,0,1.566,.072,.088,r,M.METAL)
  if(l)for(let j=-5;j<=5;j++)q.box(j*.131,.424,0,.028,.694,.053,r,M.METAL,15)
 }
 // A small original group of folded steel leaves, made for this park.
 const p=f.sub(13.102,178.733,.553,walk)
 if(g)return g.post(p,0,0,1.142)
 p.pole(0,0,-.028,.191,1.525,0xb9ac99,M.AGGREGATE,1.493,22)
 p.pole(0,0,.161,.203,.679,0x9b8e77,M.STONE,.579,12)
 for(let i=0;i<6;i++){
  const q=p.sub(0,0,i*2.399)
  const h=2.067+i*.381,x=.571+i*.085
  const c=tint(0x873c21,.761+.07*i)
  q.beam([.138,.301,0],[x*.697,h*.718,.229],.078,.107,c,M.METAL)
  q.beam([x*.697,h*.702,.229],[x,h,0],.089,.118,0x995539,M.METAL)
  q.beam([x,h,0],[x*.423,h*.761,-.329],.066,.127,c,M.METAL)
 }
}
function garden(f,l){
 const b=f.b,r=rng(32515),q=f.sub(0,0,0,base)
 const green=[0x4f622f,0x6a743b,0x68713d,0x788343,0x61713b,0x4f6837]
 for(const [style,w]of beds){
  b.poly([ring(f,w)],base+.003,style===3?lawn:soil,style===3?M.GRASS:M.SOIL)
  const xs=w.filter((_,i)=>!(i%2)),zs=w.filter((_,i)=>i%2)
  const X=Math.max(...xs),Z=Math.max(...zs),d=style===3?1.083:1.327
  for(let x=Math.min(...xs)+.391;x<X;x+=d)for(let z=Math.min(...zs)+.234;z<Z;z+=d){
   const u=x+r.b(-.211,.21),v=z+r.b(-.233,.22)
   if(!inside(u,v,w)||Math.abs(v-169.148)<1.597&&u<9.624)continue
   if(style!==3)bush(q,u,.009,v,r.b(.707,.913),r.b(.392,.713),r.pick(green),r,l,r()>.719?0xd79565:0)
   if(style===3||l)tuft(q,u+r.b(-.439,.439),.013,v,.818,r.b(.488,.876),r.pick(green),r)
   if(l===2&&r()>.652)flax(q,l,r,u-.289,v+.143,.817,r()>.771)
  }
 }
 for(let [x,z,w]of [[17.917,180.694,1.917],[33.277,164.089,1.334],[24.834,191.446,1.358],[20.993,166.944,.735]]){
  q.pole(x,z,-.013,.021,w,soil,M.SOIL,w,15)
  if(!l)continue
  for(let j=0;j<24;j++){
   const u=x+cos(j*2.399)*r.b(.523,w),v=z+sin(j*2.399)*r.b(.535,w)
   q.sub(u,v,r()*pi).flat(0,.0117+j*.00021,0,.097,.046,r.pick([0xbd773d,0xc79039,0x7c4829]),M.MATTE)
  }
 }
 if(l!==2)return
 for(let i=0;i<223;i++){
  const x=r.b(8.022,33.881),z=r.b(155.671,192.931)
  const y=(inside(x,z,route)&&!inside(x,z,island))||inside(x,z,spur)?walk:base
  f.sub(x,z,r()*pi).flat(0,y+.0051+i*.000011,0,r.b(.093,.168),.061,r.pick([0xce893c,0xb45429,0x9d562e,0xd49d41]),M.MATTE)
 }
}
export function wallis(f,l,g){
 detail(f,l,g)
 if(g)return
 f.b.poly([corners],base,lawn,M.GRASS)
 f.b.poly([ring(f,route),ring(f,island)],walk,stone,M.CONCRETE)
 f.b.poly([ring(f,spur)],walk,0xc5ac91,M.AGGREGATE)
 garden(f,l)
}
