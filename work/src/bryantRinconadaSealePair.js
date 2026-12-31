// The 1946 pair on the east side has one paved lane between the
// adjoining gardens. The hip over their detached garage straddles the
// parcel line. Neither front facade is a garage.
import {M} from './palette.js'
import {W,N,S,E,both,rect,ridge,hipX,hipZ,shed,chimney} from './bryantNeighborsRoof.js'
import {drain,entry,lights,number,porchLight,garage} from './bryantNeighborsTrim.js'
import {property,drive} from './bryantRinconadaYard.js'
import {strip,slab,loam,grass,brick,row,stoop,ribbon} from './bryantNeighborsYard.js'
import {lily} from './bryantRinconadaLily.js'
const roof=0x6c6153,trim=0xe6e2d7
const plaster={color:0xeee9d8,roof,trim:0xb2a899,gutter:0x8e806f,skirt:.341,foundation:0xbbac94}
const garden={color:0xc8bd9c,roof:0x625447,trim,gutter:0xf3e6d4,skirt:.386,foundation:0xb79772}
const plan1851=[184.206,1912.922,184.206,1920.341,190.013,1920.341,190.013,1920.924,
 191.744,1920.924,191.744,1924.231,203.863,1924.231,203.863,1918.069,196.537,1918.069,
 196.537,1912.922]
const plan1837=[186.838,1900.332,186.838,1907.894,198.911,1907.894,198.911,1905.074,
 201.938,1905.074,204.632,1902.368,204.632,1897.097,192.983,1897.097,192.983,1900.332]
function roofs1851(f,l){
 hipX(f,l,plaster,183.486,1911.808,197.265,1921.503,2.614,4.223,4.544,4.152)
 hipX(f,l,plaster,183.587,1912.352,188.915,1920.847,2.846,3.938,4.135,1.05)
 ridge(f.sub(0,1921.2035,E),l,plaster,3.5265,189.138,204.712,2.597,3.956,null,203.864,4.99)
 hipZ(f,l,plaster,191.129,1913.719,196.557,1924.709,2.663,3.635,2.782,3.073)
 shed(f.sub(189.91,1923.293,S),l,plaster,2.821,3.397,2.438,3.056)
}
function roofs1837(f,l){
 hipX(f,l,garden,185.928,1899.731,199.727,1908.536,2.632,4.167,4.47,4.329)
 hipX(f,l,garden,192.348,1896.131,205.597,1905.171,2.588,4.146,4.745,4.765)
 hipZ(f,l,garden,186.298,1899.733,191.516,1908.551,2.697,3.434,2.586,2.608)
 shed(f.sub(185.047,1902.034,W),l,garden,5.174,3.891,2.579,3.297)
}

// The frontage light is a wide centre pane, two fixed side panes
// and a separate band of transoms immediately under the eave.
const frame=0x493f31
function front1851(f,l){
 const q=f.sub(184.201,1916.548,W)
 q.front(0,1.632,.019,2.837,1.605,0xbebfac,M.GLASS)
 q.box(0,.786,.074,2.983,.112,.156,0xe8decf,M.STUCCO,31)
 for(const x of [-1.42,-.596,.596,1.42])
  q.box(x,1.637,.05,.051,1.651,.077,frame,M.METAL,29)
 for(const y of [.83,1.983,2.438])q.box(0,y,.055,2.894,.047,.08,frame,M.METAL,29)
 if(l){
  for(let j=0;j<14;j++)q.front(0,.9+.076*j,.025,2.79,.013,0xddd5c3,M.BLINDS)
  for(let j=0;j<16;j++)q.box((j-7.5)*.485,2.535,.344,.067,.091,.637,0xe3decf,M.PLANK)
 }
 for(const x of [186.023,189.168,194.124])lights(f.sub(x,1912.918,N),l,0,1.606,1.411,1.271,2,2,frame)
 for(const x of [194.043,197.475,201.582])lights(f.sub(x,1924.238,S),l,0,1.611,1.482,1.209,2,2,frame)
 lights(f.sub(203.868,1920.837,E),l,0,1.647,1.826,1.297,3,2,frame)
 lights(f.sub(188.209,1920.347,S),l,0,1.626,1.493,1.316,2,2,frame)
 chimney(f,l,190.931,1912.573,1.287,.961,4.829,plaster.color,M.STUCCO)
 const porch=f.sub(191.738,1922.541,W)
 entry(porch,l,.421,0x63412e,plaster.trim,.919,1.995,1)
 number(porch,l,.824,1.795,'1851',frame)
 porchLight(porch,l,-.706,2.152,frame)
 porch.box(.84,1.382,1.711,.113,2.504,.121,0xf2eadc,M.PLANK,15)
 for(const s of both)drain(q,l,s*3.578,2.606,plaster.trim)
 for(const [x,z]of [[189.224,1923.471],[189.783,1923.303]]){
  f.pole(x,z,.121,.393,.122,0xb96649,M.STUCCO,.228,11)
  f.pole(x,z,.484,.074,.244,0xa9603f,M.STUCCO,.243,11)
 }
}
const lane=1909.798,slate=0x928675
const plasterGround=[
 strip(178.974,1911.383,192.385,1925.522,grass,M.GRASS,.119),
 strip(176.359,1911.99,177.423,1925.487,0x738442,M.GRASS,.122),
 strip(181.459,1912.866,184.249,1920.861,loam,M.SOIL,.125),
 strip(178.897,1922.001,191.732,1923.082,0xc4b69d),
 ...stoop(191.741,1922.541,W,1.622,1.253,.421,1.295,.28,0xc5bcae,M.CONCRETE,.146),
 drive(true,203.561,lane,3.146,slate),
 slab([197.676,1908.225,199.331,1906.464,203.561,1906.464,203.561,1908.225],slate),
 slab([196.662,1911.371,203.561,1911.371,203.561,1914.242,199.329,1914.242],slate),
 strip(181.273,1911.578,196.592,1912.919,0x573e28,M.SOIL,.123)
]
const hedges=[
 [181.217,1912.518,181.217,1921.614,.444,'clipped',0x527429,.374],
 [181.369,1921.668,188.153,1921.668,.515,'clipped',0x537531,.366],
 [181.391,1912.522,184.149,1912.522,.434,'clipped',0x557629,.364],
 [196.722,1914.583,203.466,1914.829,1.641,'cedar',0x845535,.113],
 [204.187,1925.26,209.882,1925.26,1.869,'cedar',0x845538,.12]
]
const plasterBeds=[
 ...row(183.996,1913.197,183.996,1920.347,8,.444,.937,0x466636,0xc98269),
 ...row(183.499,1921.018,189.964,1921.018,7,.581,.905,0x657538),
 ...row(184.526,1912.173,196.357,1912.173,10,.484,1.111,0x426036),
 [182.779,1913.944,.471,.373],[182.61,1919.747,.469,.53],[189.218,1923.478,.254,.903,0x596a31,0xeba85b]
]
export const prunus1851=property({
 id:50374,extent:[176.217,1906.451,210.177,1925.416],plan:plan1851,siding:plaster,top:2.828,
 grounds:plasterGround,fences:hedges,beds:plasterBeds,
 build(f,l){roofs1851(f,l);front1851(f,l)}
})

// A small timber swing stands on the lawn, open between inclined
// legs. The chain is doubled at the seat and runs over steel eyes.
const pivot=[182.954,1903.417]
const legs=both.flatMap(j=>both.map(s=>[pivot[0]+.881*j,pivot[1]+1.223*s,.072]))
function swing(f,l){
 const q=f.sub(...pivot,W)
 const cedar=0xa55d3d,iron=0x4c5247
 q.box(0,2.476,0,2.731,.162,.149,cedar,M.PLANK)
 for(const j of both){
  const x=j*1.176
  for(const s of both){
   q.beam([j*1.223,.102,s*.881],[x,2.513,s*.036],.086,.1,cedar,M.PLANK)
   if(l)q.box(x,2.285,s*.129,.161,.278,.045,0x43654a,M.IRON)
   q.pipe([j*.341,2.361,0],[j*.292,.579,s*.102],.01,iron,M.IRON,.009,5,false)
  }
  q.box(j*1.201,1.56,0,.073,.077,.767,cedar,M.PLANK)
  q.box(j*.341,2.341,0,.055,.118,.056,iron,M.IRON)
  if(l===2){
   for(let k=0;k<18;k++){
    const t=k/18,u=j*(.341-.049*t)
    q.box(u,2.286-t*1.776,.102*t,.016,.024,.028,0xbdb7ab,M.METAL)
   }
  }
 }
 q.box(0,.567,0,.645,.036,.253,0x3b5b44,M.METAL)
}
const oak=0x514436
function porch1837(f,l){
 const porch=f.sub(186.831,1901.039,W)
 entry(porch,l,.435,0x6a4530,trim,.937,1.962,1)
 number(porch,l,-.594,1.687,'1837',0xf4dfc8)
 porchLight(porch,l,.785,2.125,oak)
 for(const z of [1899.731,1904.331]){
  f.box(185.157,1.374,z,.132,2.442,.139,trim,M.PLANK,15)
  f.box(185.157,.449,z,.241,.651,.246,0x8d7258,M.BRICK,31)
 }
 for(const [z,w,n]of [[1903.327,2.168,3],[1906.372,1.788,2]])
  lights(f.sub(186.831,z,W),l,0,1.564,w,1.454,n,2,oak)
 for(const [x,z]of [[188.679,1907.899],[191.25,1907.899],[196.212,1907.899],[199.994,1905.079]])
  lights(f.sub(x,z,S),l,0,1.649,1.449,1.149,2,2,oak)
 chimney(f,l,193.263,1908.194,1.024,.843,4.748,0xe4dccc,M.STUCCO)
 chimney(f,l,193.527,1898.743,.872,.739,4.65,0xe4dccc,M.STUCCO,.596)
 lights(f.sub(204.637,1899.366,E),l,0,1.613,2.134,1.403,3,2,oak)
 for(const x of [195.82,199.067,202.314])lights(f.sub(x,1897.091,N),l,0,1.611,1.522,1.049,2,2,oak)
 for(const z of [1900.761,1907.68])drain(f.sub(186.829,z,W),l,0,2.558,trim)
 for(let j=0;j<3;j++)lily(f,l,179.482+.573*j,1898.704,.396,.599,0x4a6026,j===1)
 swing(f,l)
}
const swingGround=[
 strip(178.971,1895.194,193.021,1908.161,grass,M.GRASS,.118),
 strip(176.362,1895.434,177.437,1907.643,0x61503c,M.SOIL,.124),
 strip(179.021,1895.282,192.978,1898.944,0x684730,M.SOIL,.123),
 strip(182.083,1906.086,186.874,1908.12,0x655038,M.SOIL,.125),
 strip(185.737,1902.442,186.947,1906.25,loam,M.SOIL,.126),
 strip(176.337,1899.104,177.493,1900.093,brick,M.BRICKWALK,.147),
 ribbon(1.082,[178.934,1899.602,180.643,1899.609,182.077,1899.863,183.512,1900.684,184.621,1901.039,186.829,1901.039],
  brick,M.BRICKWALK,.147),
 ...stoop(186.835,1901.039,W,2.403,1.77,.435,1.449,.314,brick,M.BRICKWALK,.147)
]
const swingBeds=[
 ...row(179.33,1897.642,183.27,1898.331,6,.618,.98,0x48642d),
 ...row(182.62,1906.215,186.114,1906.284,8,.521,.273,0x365533),
 ...row(182.411,1907.353,186.076,1907.421,8,.566,.316,0x416332),
 ...row(186.156,1902.57,186.167,1906.364,5,.492,.938,0x4f662e),
 [184.647,1899.813,.573,1.298],[185.157,1898.929,.861,1.934,0x34482b],
 [181.484,1898.694,.497,.841,0x4b6524,0xbb534a]
]
const partition=[
 [179.341,1895.961,192.745,1895.961,2.573,'hedge',0x506a2e,1.261],
 [179.38,1896.451,179.38,1897.486,2.275,'hedge',0x49672b,.694],
 [192.749,1895.418,209.926,1895.418,1.855,'cedar',0x896749,.129],
 [204.941,1903.296,209.941,1903.296,1.723,'cedar',0x996d47,.131]
]
export const swing1837=property({
 id:50375,extent:[176.249,1895.36,210.136,1909.207],plan:plan1837,siding:garden,top:2.779,
 grounds:swingGround,fences:partition,beds:swingBeds,posts:[...legs,[185.157,1899.731,.125],[185.157,1904.331,.125]],
 barriers(g){g.wall(pivot[0],pivot[1]-.323,pivot[0],pivot[1]+.323,.146)},
 build(f,l){roofs1837(f,l);porch1837(f,l)}
})
export const pairedGarage=property({
 id:50376,extent:[202.996,1905.866,210.249,1915.481],plan:rect(203.562,1906.217,210.018,1914.431),top:2.521,
 siding:plaster,build(f,l){
  hipZ(f,l,plaster,203.107,1905.891,210.261,1914.983,2.405,3.557,3.551,3.408)
  for(const z of [1908.458,1912.202])garage(f.sub(203.554,z,W),l,3.031,2.036,0xc6c4b6,0x9f957e,0,true)
 }
})
