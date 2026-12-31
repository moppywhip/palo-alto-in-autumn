// 1828 Bryant. A pair of parallel low ridges meet the taller
// north-south gable behind the projecting front porch. A covered
// service passage links the low detached wing along the drive.
import {M} from './palette.js'
import {S,N,W,E,both,rect,walls,gableX,gableZ,profileX,shed} from './bryantNeighborsRoof.js'
import {entry,garage,lights,number,drain,porchLight} from './bryantNeighborsTrim.js'
import {property,drive} from './bryantRinconadaYard.js'
import {strip,brick,loam,row,stoop} from './bryantNeighborsYard.js'
import {parked} from './bryantApproachTile.js'
import {lily} from './bryantRinconadaLily.js'

const color=0x7e765d,trim=0xe4e4d5,roof=0x655d51
const wood=0x674329,base=0x927254
const cladding={color,trim,roof,material:M.SHAKE,skirt:.684,foundation:base,stone:M.BRICK}
const plan=[133.114,1883.42,133.114,1893.616,143.537,1893.616,143.537,1894.596,
 153.629,1894.596,153.629,1882.899,143.322,1882.899,143.322,1883.42]
const detached=rect(120.646,1880.625,129.092,1888.471)
const top=[2.971,3.021,3.062,3.216,3.336,3.247,3.155,3.043]
const h=1888.842
function roofs(f,l){
 const tilt={...cladding,skirt:.251,trim:0xc2bbaa}
 gableZ(f,l,{...cladding,spring:3.183,inset:.389},142.967,1882.385,154.011,1895.047,
  3.195,4.664,1882.898,1894.598)
 // The timber roof projects 2.7 m from the front wall.
 gableX(f,l,{...cladding,spring:3.107,inset:.689},150.228,1884.825,156.287,1892.859,
  3.087,4.166,null,155.726)
 profileX(f,l,tilt,136.984,146.013,137.107,null,1883.423,1893.616,2.964,
  [[1882.749,3.061],[1885.793,4.004],[1888.338,3.464],[1890.708,4.083],[1894.049,3.062]])
 profileX(f,l,tilt,132.724,137.121,133.112,null,1883.423,1893.616,2.976,
  [[1882.729,3.431],[1883.389,3.581],[1885.758,2.984],[1887.686,3.016],[1890.949,3.978],[1894.039,3.13]])
 // A low, shallow awning extends above the north service path.
 shed(f.sub(146.539,1880.763,N),l,tilt,6.198,3.351,2.622,3.466)
 gableX(f,l,{...tilt,inset:.351,spring:2.315},120.205,1880.389,129.415,1888.147,2.279,3.107,120.646,129.096)
 gableZ(f,l,{...tilt,inset:.392,spring:2.311},120.501,1883.232,128.98,1888.882,2.304,3.041,null,1888.471)
 gableX(f,l,{...tilt,inset:.391,spring:2.248},128.913,1880.878,133.822,1885.886,2.263,2.939,null,null)
 walls(f,detached,2.339,tilt)
 f.box(144.195,3.899,1888.156,1.042,.411,1.668,0x95857b,M.METAL,15)
 f.box(144.195,4.163,1888.156,1.124,.137,1.721,0xafa389,M.GLASS,31)
}

// The open triangle at the peak has two short diagonal braces,
// a king post and a through beam with white return boards.
function porch(f,l){
 const q=f.sub(155.735,h,E)
 q.box(0,2.992,0,6.783,.291,.281,color,M.SHAKE,15)
 q.box(0,3.102,.363,6.968,.136,.172,0xb7b29f,M.PLANK)
 q.box(0,3.595,.406,.149,.919,.166,trim,M.PLANK)
 q.box(0,3.914,.447,.157,.183,.611,trim,M.PLANK)
 for(const s of both){
  q.beam([0,3.826,.359],[s*1.676,3.117,.359],.117,.128,trim,M.PLANK)
  q.box(2.668*s,3.29,.366,.127,.132,.627,trim,M.PLANK)
  q.box(3.182*s,1.915,0,.158,2.413,.184,trim,M.PLANK)
  q.box(3.182*s,1.268,0,.349,1.168,.411,base,M.BRICK,31)
  q.box(3.182*s,1.836,0,.419,.093,.463,0xc9b99c,M.CONCRETE)
  q.box(3.182*s,2.815,-.916,.158,.189,2.121,color,M.SHAKE)
  q.box(s*2.145,1.061,0,1.755,.65,.214,color,M.SHAKE,15)
  q.box(s*2.139,1.425,0,1.817,.099,.286,0xcdc8b2,M.PLANK)
  q.box(s*3.18,1.049,-1.219,.218,.648,2.165,color,M.SHAKE,15)
  q.box(s*3.18,1.419,-1.229,.303,.101,2.283,0xccc8b2,M.PLANK)
  q.box(s*1.224,1.024,0,.193,.787,.287,trim,M.PLANK)
  if(l)for(let i=0;i<6;i++)q.box(s*3.785,2.966,-1.969+i*.5,.587,.117,.071,trim,M.PLANK)
 }
 const p=f.sub(153.636,h,E)
 entry(p,l,.692,0x4c3a31,trim,1.074,2.117,3)
 porchLight(p,l,-.772,2.167,0x594d42)
 number(q,l,2.909,2.331,'1828',trim)
 for(const z of [1887.131,1890.641])lights(f.sub(153.636,z,E),l,0,2.016,1.597,1.54,2,2,trim)
 for(const z of [1884.226,1893.148]){
  const a=f.sub(153.636,z,E)
  lights(a,l,0,1.991,2.153,1.591,2,1,trim)
  a.box(0,2.875,.124,2.374,.119,.226,trim,M.PLANK)
  a.box(0,1.124,.13,2.339,.137,.181,trim,M.PLANK)
 }
 for(const x of [134.574,137.755,141.061,145.183,148.941,152.095]){
  lights(f.sub(x,x>143?1882.891:1883.413,N),l,0,1.871,1.248,1.191,2,2,trim)
  lights(f.sub(x,x>143?1894.601:1893.623,S),l,0,1.938,1.498,1.364,2,2,trim)
 }
 lights(f.sub(133.105,1891.84,W),l,0,1.748,1.986,1.417,3,2,trim)
 garage(f.sub(129.097,1883.222,E),l,3.413,1.896,0x685546,trim,0,true)
 lights(f.sub(124.052,1888.479,S),l,0,1.698,1.592,.946,2,2,trim)
 for(const z of [1882.99,1894.417])drain(f.sub(153.633,z,E),l,0,3.119,0xa9a995)
}
// Board ends round off under the post caps. The opening between the
// masonry piers is wide enough for the two shallow flights of brick.
const line=161.804
const spans=[[1882.947,1887.407],[1890.394,1894.544]]
function pickets(f,l){
 for(const [a,b]of spans){
  const q=f.sub(line,(a+b)/2,E),w=b-a
  for(const j of both){
   const u=j*w/2
   q.box(u,.594,0,.475,.994,.474,0xb7ab95,M.STUCCO,15)
   q.box(u,1.108,0,.552,.093,.526,0xe2ddcb,M.CONCRETE,31)
   q.box(u,1.162,0,.473,.043,.458,0xdad5c4,M.CONCRETE,31)
   q.box(0,.581+j*.239,-.038,w-.436,.073,.05,trim,M.PLANK)
  }
  q.box(0,.601,0,.113,.917,.113,trim,M.PLANK,31)
  q.box(0,1.073,0,.153,.052,.146,trim,M.PLANK,31)
  if(!l){
   q.front(0,.584,.009,w-.475,.798,trim,M.FENCE)
   continue
  }
  const n=Math.ceil((w/2-.309)/.148)
  for(const k of both)for(let i=0;i<n;i++){
   const u=k*(.056+(w/2-.296)*(i+.5)/n)
   q.box(u,.582,.027,.086,.806,.042,trim,M.PLANK,15)
   q.beam([u-.043,.982,.027],[u,1.025,.027],.048,.05,trim,M.PLANK)
   q.beam([u,.998,.027],[u+.043,.982,.027],.052,.05,trim,M.PLANK)
  }
 }
}
const driveZ=1881.426
const grounds=[
 strip(133.157,1879.962,162.385,1895.116,0x687941,M.GRASS,.117),
 strip(163.963,1883.21,165.019,1895.221,0x716448,M.SOIL,.125),
 strip(159.629,1882.926,162.391,1887.409,loam,M.SOIL,.12),
 strip(157.171,1890.743,162.393,1895.116,0x665038,M.SOIL,.126),
 strip(155.533,1884.781,157.018,1887.932,loam,M.SOIL,.126),
 strip(155.624,1890.288,157.523,1892.589,loam,M.SOIL,.127),
 drive(false,139.854,driveZ,2.739,0xafa494),
 strip(129.101,1881.894,133.106,1885.262,0x8f8373,M.AGGREGATE),
 strip(161.921,1887.691,162.453,1889.992,0x9d654e,M.BRICKWALK,.142),
 ...stoop(158.507,h,E,2.442,2.707,.431,2.314,.384,brick,M.BRICKWALK,.139),
 ...stoop(153.635,h,E,6.101,2.295,.692,1.958,.34,brick,M.BRICKWALK,.431),
 strip(155.716,1887.814,158.592,1889.883,0xba7052,M.BRICKWALK,.428),
 strip(153.641,1885.54,155.898,1892.164,0xac6f4c,M.BRICKWALK,.688)
]
const fences=[
 [139.851,1880.098,139.851,1883.337,1.793,'cedar',0x79513a,.129],
 [139.884,1880.035,157.919,1880.035,1.816,'cedar',0x975f3a,.087],
 [120.558,1889.042,120.556,1894.969,1.849,'cedar',0x825439,.106]
]
const beds=[
 ...row(162.226,1883.066,162.206,1887.055,6,.341,.632,0x47652a,0xa06c4e),
 ...row(162.204,1890.624,162.219,1894.602,5,.332,.418,0x566a35),
 ...row(156.409,1890.523,156.431,1892.632,3,.571,.898,0x53632f),
 ...row(156.393,1884.173,156.403,1887.119,4,.436,.651,0x494c24,0x9b5d4b),
 ...row(158.41,1890.921,158.473,1894.482,4,.644,.792,0x52602a),
 ...row(160.864,1883.076,160.918,1886.852,5,.511,.441,0x456432,0x925742),
 [154.913,1883.493,.443,.807],[155.746,1893.504,.603,.918],[153.752,1894.968,.371,.907]
]
const pearl=parked([154.366,driveZ,N-.009,2,0xe2dfdb,.146])
export const bungalow=property({
 id:50353,plan,top,siding:cladding,extent:[116.615,1879.904,165.067,1895.159],
 grounds,fences,beds,extra:pearl.extra,
 build(f,l){
  roofs(f,l)
  porch(f,l)
  pickets(f,l)
  f.box(157.151,.252,h,2.616,.34,2.062,base,M.BRICK,15)
  f.box(154.772,.386,1888.852,2.221,.588,6.624,base,M.BRICK,15)
  for(const z of [1883.97,1884.51,1886.012,1891.034,1892.514,1893.075])
   lily(f,l,164.406,z,.411,.454,0x45562a)
 },
 barriers(g){
  pearl.barriers(g)
  g.poly(detached)
  for(const [a,b]of spans)g.wall(line,a,line,b,.199)
  for(const side of both){
   g.wall(155.746,h+side*3.164,155.746,h+side*1.251,.122)
   g.wall(155.746,h+side*3.164,153.64,h+side*3.164,.121)
  }
 }
})
