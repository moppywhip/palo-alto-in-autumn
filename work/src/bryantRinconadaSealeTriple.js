// The west side of 310 Tennyson. In the close views facing Bryant the
// three doors appear almost square between narrow piers. A timber
// trellis joins the vine stems at the far end to a line of rafter tails.
import {M,sin,cos,tint,rng} from './palette.js'
import {E,W,both,rect,hipZ} from './bryantNeighborsRoof.js'
import {lights,garage,porchLight,drain} from './bryantNeighborsTrim.js'
import {strip,loam,row} from './bryantNeighborsYard.js'
import {drive,property} from './bryantRinconadaYard.js'
import {lily} from './bryantRinconadaLily.js'
import {cart} from './eastHomeParts.js'

export const pale=0xf0e5d5,trim=0xe1d6bb
export const finish={color:pale,roof:0x806f5e,trim,skirt:.247,foundation:0xc6b59d}
const driveZ=1853.21
function trellis(q,l){
 const timber=0x75604b,wood=0x684733
 q.box(0,2.784,.477,9.596,.088,.137,timber,M.PLANK)
 for(let j=0;j<23;j++)q.box((j-11)*.426,2.871,.349,.061,.116,.771,0x9f8465,M.PLANK)
 for(const s of [-4.302,-1.479,1.382,4.407]){
  q.box(s,2.677,.316,.099,.113,.658,timber,M.PLANK)
  q.beam([s,2.277,.032],[s,2.633,.464],.077,.091,timber,M.PLANK)
 }
 const limb=[[4.457,.147,.509],[4.477,.614,.457],[4.387,1.316,.476],[4.497,1.889,.451],
  [4.418,2.293,.487],[3.935,2.729,.555],[3.068,2.789,.53],[1.966,2.812,.569],[.534,2.899,.519],
  [-1.806,2.811,.514],[-4.279,2.914,.549]]
 for(let i=1;i<limb.length;i++){
  const r=.083-i*.005
  q.pipe(limb[i-1],limb[i],r,wood,M.BARK,r-.005,6,false)
 }
 if(!l)return
 const R=rng(3104)
 for(let i=0;i<25;i++){
  const x=4.564-i*.355
  const p=[x,2.816+R.b(-.097,.113),R.b(.443,.561)]
  const b=[x+R.b(-.548,.146),p[1]+R.b(-.323,.239),.704]
  q.pipe(p,b,.017,wood,M.BARK,.013,4,false)
  for(const j of both){
   const a=[b[0]+j*R.b(.105,.431),b[1]+R.b(-.061,.257),b[2]+R.b(-.148,.151)]
   if(l===2)q.pipe(b,a,.013,wood,M.BARK,.007,4,false)
   for(let k=0;k<3;k++){
    q.b.spray(q.p(a[0]+R.b(-.133,.139),a[1]+R.b(-.104,.073),a[2]+R.b(-.12,.014)),
     q.a+R.b(-.534,.536),R.b(-.657,.281),.489,.367,R.b(-.742,.711),tint(0x687132,R.b(.771,1.355)),
     M.SHRUB,[-.736,.659,.012],.783+.093*k,k%2)
   }
  }
 }
}

// Each rose rises through two short borders. A separate pair of tiny
// woody shoots extends above the clipped standards in the winter photo.
export function standards(f,l,points){
 const R=rng(3101)
 for(const [x,z]of points){
  const h=R.b(.873,1.087)
  const c=tint(0x596c32,R.b(.829,1.243))
  f.pole(x,z,.102,h,.022,0x685438,M.BARK,.014,5,false)
  if(l)f.pole(x+.039,z+.029,.102,h-.13,.011,0x51613b,M.PLANK,.012,5,false)
  const n=l===2?7:4
  for(let j=0;j<n;j++){
   const a=2.4*j+R(),u=cos(a),v=sin(a)
   const tip=[x+.147*u,h+.199+R.b(-.044,.077),z+.147*v]
   if(l)f.pipe([x,h-.048,z],tip,.009,0x81634a,M.BARK,.006,4,false)
   f.b.spray(tip,a,-.396,.264,.211,R.b(-.889,.848),tint(c,R.b(.824,1.221)),M.SHRUB,[.6*u,.8,.6*v],.896,j%2)
   if(l===2&&j%3===0)f.b.spray([tip[0],tip[1]+.056,tip[2]],a+.841,.004,.078,.056,-.121,
    j===0?0xd8c69b:0xd68b78,M.FLOWER,[.8*u,.6,.8*v],1,1)
  }
 }
}

// A row of low boxwood along the curb. Keeping the turned ends
// separate leaves the short flagstone crossing open to the footway.
export function border(q,l,length,c){
 q.box(0,.281,0,length,.313,.216,tint(c,.866),M.MOSS,31)
 if(!l)return
 const n=Math.ceil(length/(l===2?.242:.432)),R=rng(length*516)
 for(let j=0;j<n;j++){
  const u=length*((j+.5)/n-.5)
  q.b.spray(q.p(u,.438,0),q.a,-1.413,length/n*1.71,.304,R.b(-.22,.261),
   tint(c,R.b(.9,1.33)),M.SHRUB,[0,1,0],.881,j%2)
  for(const s of both)
   q.b.spray(q.p(u,.305,s*.117),q.a,R.b(-.292,.215),length/n*1.412,.368,R.b(-.144,.152),
    tint(c,R.b(.85,1.23)),M.SHRUB,[-s*q.v,0,s*q.u],.896,j%2)
 }
}
const posts=[[182.889,1857.471,.276],[184.168,1857.653,.097]]
const bins=[[175.784,1858.236],[175.779,1859.01],[175.793,1859.762]]
const grounds=[
 strip(179.042,1834.287,184.603,1848.989,0x6b853e,M.GRASS,.119),
 strip(176.383,1834.292,177.473,1848.578,0x66442e,M.SOIL,.122),
 strip(176.375,1857.858,177.482,1866.936,loam,M.SOIL,.126),
 strip(176.371,1867.116,177.469,1895.126,0x503a24,M.SOIL,.125),
 strip(179.063,1857.69,183.888,1895.04,0x58452b,M.SOIL,.129),
 drive(true,184.669,driveZ,8.387,0xcabcac)
]
const fences=[
 [179.735,1834.099,179.735,1848.497,1.416,'clipped',0x53662a,1.17],
 [179.692,1848.514,184.586,1848.514,1.397,'clipped',0x566a26,.863],
 [179.813,1858.539,179.813,1895.073,2.916,'clipped',0x385027,1.241],
 [179.733,1858.523,183.053,1858.523,2.645,'hedge',0x536925,.846],
 [183.394,1858.112,184.771,1858.112,2.111,M.STUCCO,pale,.192]
]
const roseBorders=[[1834.491,1848.378],[1857.991,1862.391],[1863.551,1866.922]]
const roses=[1835.518,1837.354,1839.108,1840.917,1842.706,1844.514,1846.232,1847.937,
 1858.362,1860.114,1861.865,1864.217,1865.876].map(z=>[176.933,z])
grounds.push(strip(176.342,1862.556,177.563,1863.401,0xae9d81,M.STONE,.137))
const beds=[
 ...row(180.861,1835.327,180.954,1846.237,9,.878,2.793,0x47592a),
 ...row(180.821,1859.873,180.784,1893.906,22,.957,3.491,0x425d2b)
]
export const threeBay=property({
 id:50395,plan:rect(184.673,1848.472,191.213,1857.991),top:3.178,siding:finish,
 extent:[176.294,1834.153,191.658,1895.109],grounds,fences,beds,
 barriers(g){
  for(const [z,Z]of roseBorders)g.wall(176.935,z+.387,176.935,Z-.387,.452)
 },
 posts:[...posts,...bins.map(([x,z])=>[x,z,.301])],
 build(f,l){
  hipZ(f,l,finish,184.27,1848.092,191.735,1858.424,3.062,4.631,3.762,3.559)
  const q=f.sub(184.669,driveZ,W)
  for(const [u,w]of [[-2.958,2.538],[-.112,2.601],[2.866,2.703]])
   garage(q.sub(u,0),l,w,2.239,0xf2eee4,0xe4dccb,0,true)
  q.box(0,2.926,.038,9.477,.215,.213,0xdbcbae,M.STUCCO)
  drain(q,l,4.568,2.997,0x8b7968)
  porchLight(q,l,-4.491,2.135,0x493d31)
  q.box(4.369,1.344,.11,.238,.142,.094,0x494239,M.IRON)
  trellis(q,l)
  for(const z of [1850.356,1853.402,1856.374])lights(f.sub(191.219,z,E),l,0,1.929,1.321,1.026,2,2,trim)
  cart(f.sub(182.889,1857.471,W-.213),l,0x49779c,.868)
  for(const [x,z]of bins)cart(f.sub(x,z,W,-.133),l,0x3b4d39,.941)
  for(const [z,Z]of roseBorders){
   for(const x of [176.555,177.335])border(f.sub(x,(z+Z)/2,W),l,Z-z,0x616c31)
   for(const v of [z,Z])border(f.sub(176.94,v),l,.568,0x5a632a)
  }
  standards(f,l,roses)
  const R=rng(4595)
  for(let i=0;i<49;i++)lily(f,l,176.912+R.b(-.106,.136),1867.921+i*.537,
   R.b(.434,.71),R.b(.594,.863),tint(0x4d672b,R.b(.798,1.18)),i%8===3)
 }
})
