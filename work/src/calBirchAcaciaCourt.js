// Slatted seats, gray pavers, a pair of illuminated planting edges and
// the palm at the southwest corner of Grant and Birch.
import {pi,M,tint,rng} from './palette.js'
import {inside} from './mesh.js'
import {ring} from './willowApproachCraft.js'
import {seatRow} from './benches.js'
import {bush,tuft} from './garden.js'
import {curb,flax} from './calBirchGardens.js'
import {trees,plaza} from './calBirchAcaciaPlan.js'

const timber=0xa57147,iron=0x473b33
function seat(q,l,g,w=2.481){
 if(g){
  g.rect(q,0,0,w,.766,.026)
  seatRow(g,q,'Acacia at 231 Grant',2,.963,.478)
  return
 }
 q.box(0,.188,-.016,w-.111,.441,.56,0x96633d,M.PLANK,15)
 const n=l?Math.floor(w/.137):9,step=w/n
 for(let j=0;j<n;j++){
  const x=(j+.5)*step-w*.5,c=tint(timber,.951+(j*17%7)*.013)
  q.box(x,.432,0,step-.009,.092,.751,c,M.PLANK,63)
  q.box(x,.194,.347,step-.008,.403,.05,tint(c,.911),M.PLANK,13)
  if(l)q.front(x,.119,.378,step-.029,.012,0x6b4934,M.MATTE)
 }
 q.box(0,.08,-.352,w,.078,.075,0xffdd9d,M.GLOW,61)
}
const beds=[
 [126.754,213.436,128.177,212.131,130.528,212.079,130.619,213.578,128.886,214.124,126.754,214.095],
 [133.685,213.026,139.128,212.933,139.538,214.326,138.464,216.191,133.742,216.198],
 [172.641,210.131,177.495,210.144,179.538,211.382,178.724,211.998,172.658,211.886],
 [177.616,213.283,179.127,213.562,179.225,214.113,178.735,215.03,178.638,217.033,179.254,218.638,178.618,219.529,177.58,219.554],
 [185.864,213.429,187.108,212.866,191.923,212.967,191.907,214.294,187.107,214.369,186.853,218.777,186.105,218.873,185.947,217.212],
 [185.671,210.103,189.163,210.121,189.157,212.106,187.029,212.126,185.489,211.357],
 [220.574,214.531,227.194,214.493,227.449,215.906,227.244,216.286,220.745,216.201],
 [229.293,213.093,233.537,212.882,234.172,214.807,232.936,215.53,229.297,215.446]
]
function bed(f,l,g,r,p,high=false){
 curb(f,g,p,plaza,true)
 if(g)return
 const q=f.sub(0,0,0,plaza+.022),x=p.filter((a,i)=>i%2===0),z=p.filter((a,i)=>i%2)
 for(let a=Math.min(...x)+.237;a<Math.max(...x);a+=1.031)for(let b=Math.min(...z)+.289;b<Math.max(...z);b+=.814){
  const u=a+r.b(-.162,.133),v=b+r.b(-.137,.126)
  if(!inside(u,v,p))continue
  const c=r.pick([0x6e6c3b,0x69622e,0x897842,0x957353,0x73783a])
  tuft(q,u,0,v,.577,r.b(.386,.584),c,r)
  if(high&&r()>.616)bush(q,u,.013,v,.624,r.b(.378,.682),0x50622d,r,l,0xe9ae6c)
  if(l&&r()>.612)flax(q,l,r,u,v,r.b(.479,.733),false)
 }
}
function support(f,l,x,z){
 const p=f.sub(x,z,0,plaza),c=0xb78452
 for(let s of [-1,1])p.pole(s*.455,0,.012,1.536,.037,c,M.PLANK,.033,7)
 p.box(0,1.416,.054,1.1,.096,.082,c,M.PLANK,63)
 if(l)for(let x of [-.111,.111])p.box(x,1.414,.072,.03,.109,.133,iron,M.METAL,63)
}
function retaining(f,g,l,x,z,w){
 if(g)return g.rect(f,x,z,w,.293)
 f.box(x,.53,z,w,.808,.284,0xa99578,M.AGGREGATE,31)
 if(l)for(let j=0;j<4;j++)f.front(x,.274+j*.19,z+.145,w-.03,.016,0x897766,M.METAL)
}
function yard(f,g,l,w,x,z){
 const q=f.sub(x,z)
 if(g){g.rect(q,0,0,w-.227,.183);return}
 for(let i=0;i<=8;i++)q.box((i/8-.5)*w,1.103,0,.104,2.017,.121,iron,M.METAL,31)
 for(let j=0;j<=9;j++)q.box(0,.332+j*.184,.024,w+.093,.115,.099,timber,M.PLANK,61)
}
export function garden(f,l,g){
 const r=rng(23125)
 for(let [i,p]of beds.entries())bed(f,l,g,r,p,i>1)
 for(let [x,z]of trees){
  const v=Math.max(210.088,z-.536),w=x===191.1?1.081:1.863
  bed(f,l,g,r,[x-w,v,x+w,v,x+w,z+.492,x-w,z+.492])
  if(!g)support(f,l,x,z)
 }
 for(let [x,z,w]of [[132.179,216.428,2.493],[137.885,216.631,2.985],[146.227,211.75,2.172],
  [153.755,211.799,2.111],[160.717,211.969,2.117],[167.843,211.867,2.386],[226.221,216.751,2.954]])retaining(f,g,l,x,z,w)
 for(let [x,z,a,w]of [[179.317,216.127,-pi/2,2.375],[185.416,215.849,pi/2,2.345],[222.517,213.954,pi,2.633]])seat(f.sub(x,z,a,plaza),l,g,w)
 for(let [w,x,z]of [[9.836,154.288,248.521],[5.298,183.681,247.522],[5.326,211.001,248.353]])yard(f,g,l,w,x,z)
 if(g)return
 for(let i=0;i<9;i++)for(let j=0;j<5;j++){
  const x=178.661+j*1.77,z=210.689+1.191*i
  if(j===0||j===4||i===3||i===8)continue
  f.flat(x,plaza+.004,z,1.762,1.18,(i+j)%2?0xb7b0a2:0xbcb39e,M.STONE)
 }
 f.flat(182.239,plaza+.005,220.353,2.579,1.533,0x61574c,M.MATTE)
}
