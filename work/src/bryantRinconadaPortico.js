// 1975 Bryant. The curved edge of the small classical portico echoes
// the widening brick walk. A separate asphalt drive reaches a rear hip.
import {M,tint,sin,cos} from './palette.js'
import {W,E,N,S,both,rect,hipZ,hipX,chimney} from './bryantNeighborsRoof.js'
import {lights,entry,porchLight,column,number,garage,drain,white,cream,iron} from './bryantNeighborsTrim.js'
import {strip,slab,row,brick,grass,loam,stoop} from './bryantNeighborsYard.js'
import {drive,property} from './bryantRinconadaYard.js'
import {bunch} from './bryantNeighborsGrass.js'

const plaster=0xc7b99e,graphite=0x534e49
const coat={color:plaster,roof:0x70665b,trim:0xebe4cb,skirt:.38,foundation:0xa69680}
const house=[191.801,2068.293,191.801,2082.642,205.026,2082.642,205.026,2080.401,205.674,2080.401,
 205.674,2078.503,205.133,2078.503,205.133,2076.179,205.751,2076.179,205.751,2070.721,202.334,2070.721,202.334,2068.293]

function cover(f,l){
 hipZ(f,l,coat,191.331,2067.958,200.736,2082.987,5.498,7.211,4.673,4.566)
 hipX(f,l,coat,191.492,2067.974,202.783,2076.761,5.485,7.007,4.291,4.282)
 hipX(f,l,coat,196.78,2070.26,206.131,2076.453,5.336,6.401,2.322,2.9)
 const flat={...coat,roof:0x625b4e}
 hipZ(f,l,flat,198.051,2074.242,205.609,2082.958,5.377,5.732,1.398,1.315)
 chimney(f,l,194.547,2077.288,.8,.71,7.972,0xa88962,M.BRICK,5.841)
 chimney(f,l,201.612,2075.361,.76,.983,6.871,plaster,M.STUCCO,5.673)
 if(l){
  f.box(197.028,6.326,2080.638,1.04,.123,1.817,0xb3afa3,M.METAL)
  f.box(197.028,6.413,2080.638,.887,.059,1.669,0x384954,M.GLASS)
 }
}

const step=0x9f5b42
function bow(q,l){
 // Each moulding follows the same shallow elliptical arc. The two
 // outer pilasters return to the wall behind the round front pair.
 const n=l===2?24:l?15:9
 for(const [y,d,w,v,shade]of [[3.003,.111,1.633,1.426,cream],[3.128,.113,1.717,1.497,white],
  [3.217,.123,1.685,1.456,cream],[3.289,.054,1.733,1.522,white],[3.356,.077,1.784,1.564,0xd8d6c9]]){
  const edge=(t,h)=>q.p(w*cos(t*Math.PI/n),h,.122+v*sin(t*Math.PI/n))
  for(let i=0;i<n;i++){
   const a=edge(i,y),b=edge(i+1,y),A=edge(i,y+d),B=edge(i+1,y+d)
   q.b.quad(b,a,A,B,shade,M.PLANK)
   q.b.tri(q.p(0,y+d,.092),B,A,y>3.34?graphite:shade,M.PLANK)
   q.b.tri(q.p(0,y,.092),a,b,tint(shade,.84),M.PLANK)
  }
  q.box(0,y+d/2,.054,w*2,d,.137,shade,M.PLANK,30)
 }
 const body=0x35413b
 entry(q,l,.436,body,white,1.005,2.165)
 number(q,l,0,2.79,1975,iron)
 for(const s of both){
  q.box(s*.947,1.613,.111,.103,2.331,.136,cream,M.PLANK)
  lights(q,l,s*.76,1.533,.267,2.038,1,5,white)
  column(q,l,s*1.309,.122,.441,3.033,.168,cream)
  const x=s*1.168,z=.978
  q.box(x,.559,z,.297,.226,.296,white,M.PLANK)
  q.pole(x,z,.653,2.212,.106,cream,M.PLANK,.091,l===2?16:8)
  for(const y of [.708,2.808])q.pole(x,z,y,.067,.126,white,M.PLANK,.133,12)
  q.box(x,2.922,z,.269,.136,.273,white,M.PLANK)
  porchLight(q,l,s*1.693,1.994)
 }
 q.box(0,2.694,.109,2.143,.116,.206,white,M.PLANK)
 q.front(0,2.766,.042,1.901,.151,0x938e7e,M.WINDOW)
}

function fenestration(f,l){
 const q=f.sub(191.801,2075.51,W)
 bow(q,l)
 for(const u of [-4.39,.016,4.495]){
  lights(q,l,u,4.256,1.201,1.494,2,3,white,0x37372e)
  if(u===.016)continue
  lights(q,l,u,1.824,2.152,1.585,3,3,white)
  q.box(u,.973,.111,2.319,.107,.251,cream,M.PLANK)
 }
 for(const u of both)drain(q,l,u*7.056,5.476,0xb4ab90)
 for(const [z,dir,xs]of [[2068.293,N,[194.282,197.366,200.616]],[2082.642,S,[193.814,198.67,202.487]]]){
  for(const x of xs){
   const face=f.sub(x,z,dir)
   lights(face,l,0,1.778,1.146,1.378,2,3,cream)
   lights(face,l,0,4.237,1.163,1.41,2,3,cream,0x454032)
  }
 }
 for(const [x,z,w]of [[205.751,2072.117,1.21],[205.751,2074.765,1.609],[205.133,2077.456,1.003],[205.674,2079.507,1.227]]){
  const face=f.sub(x,z,E)
  lights(face,l,0,4.169,w,1.328,2,3,cream)
  if(w===1.003)entry(face,l,.234,0x66452e,cream,.988,2.073,3)
  else lights(face,l,0,1.694,w,1.455,2,3,cream)
 }
}
const forecourt=[178.769,2073.372,179.441,2073.402,180.047,2073.634,180.567,2074.003,
 180.97,2074.417,181.476,2074.624,191.841,2074.693,191.841,2076.346,181.457,2076.337,
 180.997,2076.459,180.574,2076.935,180.039,2077.311,179.513,2077.554,178.769,2077.557]
const rearPaving=[181.341,2064.97,208.11,2065.124,212.948,2065.971,212.944,2072.772,206.141,2072.812,
 205.597,2070.761,204.181,2068.742,200.894,2067.808,181.341,2067.958]
export const colonial=property({
 id:47852,extent:[178.781,2064.508,248.446,2085.784],siding:coat,plan:house,
 top:[5.536,5.542,5.372,5.396,5.364,5.378,5.387,5.364,5.371,5.397,5.444,5.532],
 grounds:[
  strip(178.815,2064.552,248.446,2085.794,loam,M.SOIL,.111),
  strip(178.828,2067.843,188.662,2083.791,grass,M.GRASS,.121),
  strip(213.548,2074.433,240.316,2082.537,0x86985b,M.GRASS,.118),
  drive(true,181.59,2066.43,3.094,0x776860,M.ROAD),
  slab(rearPaving,0x705e53,M.ROAD,.144),
  strip(205.591,2073.663,211.679,2081.439,0xb69b7d,M.TRAVERTINE,.142),
  slab(forecourt,brick,M.BRICKWALK,.149),
  ...stoop(191.801,2075.51,W,3.124,1.376,.436,2.307,.323,step,M.BRICKWALK,.149)
 ],
 fences:[
  [185.411,2064.649,212.668,2064.653,1.696,'cedar',0x81654c],
  [212.668,2064.653,248.308,2064.662,1.788,'cedar',0x806446],
  [248.308,2064.662,248.331,2085.616,1.627,'cedar',0x997758],
  [187.901,2084.787,191.777,2084.793,1.467,'clipped',0x445335,.917],
  [191.783,2084.987,205.277,2084.988,1.733,'cedar',0x806047],
  [205.279,2084.988,208.758,2084.989,1.218,'hedge',0x637139,.839],
  [208.863,2084.98,208.864,2081.164,1.435,'clipped',0x5d6638,.695]
 ],
 beds:[
  ...row(179.193,2064.914,184.781,2064.738,6,.481,.805,0x4e6835),
  ...row(189.831,2068.866,189.559,2073.543,4,.984,1.101),
  ...row(189.853,2077.287,189.627,2081.86,4,1.147,.947),
  ...row(193.143,2083.517,203.751,2083.518,8,.841,1.473),
  ...row(178.997,2084.115,184.928,2084.255,5,1.047,1.942,0x556337),
  ...row(222.215,2084.451,247.144,2084.459,17,.939,1.859,0x59643a),
  [181.339,2084.743,1.233,2.435,0x535e33],[181.948,2085.082,1.142,3.304,0x415332],
  [187.542,2073.736,.849,.828,0x4e592e],[187.623,2077.757,.866,1.121,0x536337],
  [188.277,2079.981,.788,1.291,0x52683d],[185.776,2082.819,.914,1.125,0x4c6331],
  ...row(178.996,2073.021,180.497,2073.627,4,.313,.302,0x587232),
  ...row(178.986,2077.892,180.487,2077.265,4,.318,.356,0x547134),
  ...row(180.758,2073.819,181.736,2074.331,4,.296,.288,0x48602a),
  ...row(180.737,2077.013,181.729,2076.613,4,.336,.292,0x586d35),
  [176.638,2079.082,.649,.279,0x516139]
 ],
 posts:[[190.823,2074.342,.144],[190.823,2076.678,.144]],
 build(f,l){
  cover(f,l)
  fenestration(f,l)
  if(l)for(let i=0;i<9;i++){
   bunch(f,l,187.029+cos(i)*.511,2077.731+i*.587,.383,.527,0x5d713c)
   bunch(f,l,176.699+.13*sin(i),2083.22+i*.27,.382,.648,0x596f3a)
  }
 }
})
export const garageHip=property({
 id:47853,extent:[212.501,2065.38,222.661,2073.153],plan:rect(212.916,2065.832,222.488,2072.866),
 siding:coat,top:2.662,
 build(f,l){
  hipX(f,l,coat,212.443,2065.377,222.961,2073.128,2.612,3.784,3.697,3.586)
  const q=f.sub(212.916,2069.322,W)
  garage(q,l,4.826,2.218,0xcbbea2,cream,0,true)
  for(const s of both)porchLight(q,l,2.846*s,1.982)
  entry(f.sub(220.979,2072.866,S),l,.19,0x665140,cream,.942,2.045)
  for(const x of [214.976,218.087])lights(f.sub(x,2072.866,S),l,0,1.544,1.237,.964,2,2,cream)
 }
})
