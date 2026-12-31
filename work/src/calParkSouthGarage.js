// Private garage on Sherman. The surveyed court in southstreets.py ends
// at v100.50. The vehicle apron and pedestrian route stay beyond that cut.
import {M,pi,rng} from './palette.js'
import {specs} from './motors.js'
import {sign} from './atlas.js'
import {bush} from './garden.js'
import {cal,extent,local,solid,east,west} from './calParkFrame.js'
import {stucco,white,stone,ink,lead,shaded,gardenGate} from './calParkSpans.js'

const bottom=83.75,lip=100.5,left=288.48,right=294.59,road=.144
const run=[
 [bottom,-2.518],[84.423,-2.506],[85.445,-2.407],[87.471,-2.099],
 [96.864,-.409],[98.793,-.071],[99.715,.083],[100.142,.127],[lip,road]
]
const cars=[
 [299.973,97.532,-pi/2,2,0x235c54,road],
 [306.773,97.289,pi/2,4,0xd1cbc3,road]
]
export function parked(w,spaces){
 const f=cal(null)
 for(const [u,v,a,k,c,h] of spaces){
  const q=f.sub(u,v,a)
  w.lotCars.push([q.x,q.z,q.a,k,c,h])
 }
}
export function carWalls(f,g,spaces){
 for(const [u,v,a,k]of spaces){
  const [w,d]=specs[k]
  g.rect(f.sub(u,v,a),0,0,w-.085,d-.083,.061)
 }
}
const bed=v=>v>bottom&&v<lip
export function grade(x,z){
 const [u,v]=local(x,z)
 if(v>100.627||v<bottom||u<284.389||u>311.942)return null
 if(u>=left&&u<=right&&bed(v)){
  for(let i=1;i<run.length;i++){
   const [b,B]=run[i]
   if(v>b)continue
   const [a,A]=run[i-1]
   return A+(B-A)*(v-a)/(b-a)
  }
 }
 if(u<297.652||v>=94.234&&v<=100.16)return road
 return null
}
export const garageGround={extent:extent(284.369,bottom,311.963,100.643),grade,extra:w=>parked(w,cars)}

export function bin(f,l,c){
 f.box(0,.826,0,1.763,1.093,.932,c,M.METAL)
 f.box(0,1.381,0,1.831,.117,1.002,0x343535,M.MATTE)
 if(!l)return
 for(let s of [-1,1]){
  f.box(s*.776,.617,.14,.063,.663,.767,lead,M.METAL)
  f.box(s*.543,.924,.478,.063,.814,.052,0x39403e,M.METAL)
  f.box(s*.861,1.032,.111,.162,.125,.567,stone,M.METAL)
  for(let t of [-1,1])f.pipe([s*.755,.247,t*.339],[s*.831,.247,t*.339],.101,ink,M.MATTE,.103,8)
 }
 for(let i=-4;i<=4;i++)f.box(i*.194,1.45,0,.055,.043,.913,0x434342,M.MATTE)
 f.front(0,.966,.474,.394,.234,0xeae8dc,M.METAL)
 f.front(0,.985,.481,.315,.047,0x435d66,M.METAL)
}

function driveway(f,l){
 const q=f.sub((left+right)/2,bottom)
 // The lower shutter is visible from the street through the deep reveal.
 for(let i=1;i<run.length;i++){
  const [a,A]=run[i-1],[b,B]=run[i]
  const p=(s,x,y,h=0)=>f.p(s,y+h,x)
  f.b.quad(p(left,b,B),p(right,b,B),p(right,a,A),p(left,a,A),0xb5ab98,M.CONCRETE)
  if(l&&i>3&&i<8)f.b.quad(p(left+.072,b,B,.005),p(right-.072,b,B,.005),
   p(right-.072,b-.026,B,.005),p(left+.072,b-.026,B,.005),0x807869,M.ROAD)
  if(!l)continue
  for(let x of [left+.152,right-.268]){
   f.b.quad(p(x,b,B,.011),p(x+.097,b,B,.011),p(x+.097,a,A,.011),p(x,a,A,.011),0xd3a648,M.WHITELINE)
  }
 }
 f.flat(291.535,road,100.563,right-left,.126,0xb5ab98,M.CONCRETE)
 q.box(0,-1.271,.029,6.167,2.613,.167,0x423c39,M.METAL)
 q.front(0,-1.302,.121,5.89,2.292,0x746d62,M.METAL)
 q.box(0,-.251,.553,6.11,.404,1.073,0x99876e,M.CONCRETE)
 for(const s of [-1,1]){
  q.box(s*2.979,-1.183,.454,.15,2.716,1.038,shaded,M.CONCRETE)
  q.box(s*2.875,-1.635,.96,.071,1.579,.093,0xb28c40,M.METAL)
 }
 q.box(0,.512,.355,6.214,1.147,1.406,stucco,M.STUCCO)
 q.box(0,1.096,.341,6.263,.083,1.487,white,M.CONCRETE)
 q.box(0,.83,-.549,6.274,.513,1.911,0x624b32,M.SOIL)
 const r=rng(795)
 for(let i=0;i<8;i++)bush(q,(i-3.5)*.738,1.08,.221,.498,r.b(.656,1.031),r.pick([0x516d30,0x677638,0x475525]),r,Math.min(l,1))
 q.box(0,.424,1.086,1.622,.722,.064,white,M.METAL)
 q.front(0,.621,1.155,1.481,.189,0x7d3529,M.METAL)
 sign(q,0,.623,1.165,1.359,.127,'PRIVATE GARAGE',0xfff6eb)
 sign(q,0,.333,1.152,1.366,.128,'RESIDENTS ONLY',ink)
 if(!l)return
 for(let i=0;i<18;i++)q.box(0,-2.328+.117*i,.142,5.793,.027,.03,lead,M.METAL)
 for(let j=0;j<7;j++)q.flat(0,-2.498+j*.0011,.493+.046*j,5.651,.025,0x4d4942,M.IRON)
 for(let s of [-1,1]){
  q.box(s*2.875,-.901,1.122,.106,.334,.077,lead,M.METAL)
  q.front(s*2.875,-.901,1.168,.085,.247,0xffda90,M.GLOW)
 }
}

function service(f,l){
 const t=f.sub(284.407,96.021,east)
 t.front(0,1.715,.035,6.314,3.16,ink,M.IRON)
 for(let s of [-1,1]){
  const p=t.sub(1.564*s,0)
  p.box(0,1.633,.057,3.057,2.862,.092,0x907f6b,M.METAL)
  p.box(0,3.236,.083,3.112,.197,.139,lead,M.METAL)
  if(l){
   for(let j=0;j<15;j++)p.front(0,.339+.18*j,.108,2.968,.017,0x786858,M.METAL)
   p.box(.948,.814,.121,.413,.079,.064,stone,M.METAL)
  }
 }
 for(const v of [92.786,99.357]){
  f.pole(284.568,v,.142,1.148,.079,0xe9bb36,M.METAL,.083,8)
 }
 bin(f.sub(285.156,91.351,east),l,0x206098)
 bin(f.sub(285.201,89.356,east),l,0x465c4b)
 for(const v of [91.178,94.48,98.123]){
  f.flat(287.142,.149,v,1.167,1.633,0x938f83,M.IRON)
  if(l){
   for(let s of [-1,1])f.flat(287.142,.153,v+.398*s,1.118,.752,0xb2ada1,M.METAL)
   for(let s of [-1,1])f.flat(287.625,.158,v+.402*s,.086,.262,lead,M.METAL)
  }
 }
 for(let i=0;i<8;i++)f.sub(285.468,93.1+i*.832,.542).flat(0,.15,0,1.78,.082,0xd9d2b7,M.WHITELINE)
 for(let u of [284.731,286.269])f.flat(u,.154,95.923,.083,7,0xded6c3,M.WHITELINE)
}
export function garage(f,l,g){
 // Retaining walls continue below the profile and have a low parapet
 // on the level drives. Keep the end blocks behind the sidewalk.
 solid(f,g,288.222,83.719,288.512,100.418,1.091,stucco,M.STUCCO,-2.718)
 solid(f,g,294.561,83.716,294.826,100.459,1.104,stucco,M.STUCCO,-2.712)
 solid(f,g,284.49,83.703,288.211,83.931,3.053,shaded)
 solid(f,g,294.835,83.695,298.412,83.941,3.103,stucco)
 const arch=f.sub(296.299,97.891)
 gardenGate(arch,l,g,2.89,'',1.039,1.892)
 if(g){
  g.rect(f,291.533,83.904,6.197,1.864,.063)
  g.rect(f,285.167,90.39,1.147,4.031,.035)
  for(let [x,z]of [[288.044,99.667],[294.994,99.661],[284.568,99.357],[284.568,92.786]])g.post(f,x,z,.093)
  carWalls(f,g,cars)
  return
 }
 f.flat((284.389+left)/2,road,92.182,(left-284.389),16.888,0x898077,M.ROAD)
 f.flat((right+297.652)/2,road,92.182,297.652-right,16.888,0xb9957c,M.BRICKWALK)
 f.flat((297.652+311.942)/2,road,(100.16+94.234)/2,311.942-297.652,100.16-94.234,0xaba18d,M.CONCRETE)
 for(let x of [288.375,294.686]){
  f.box(x,1.119,92.059,.337,.093,16.751,white,M.CONCRETE)
  f.box(x,1.173,100.166,.331,.034,.247,stone,M.METAL)
 }
 for(let [x,v]of [[288.044,99.667],[294.994,99.661]]){
  f.pole(x,v,.134,1.161,.093,0xe2b219,M.METAL,.092,9)
  f.pole(x,v,1.167,.072,.095,white,M.METAL,.095,9)
 }
 driveway(f,l)
 service(f,l)
 for(let u of [301.711,308.344]){
  f.flat(u,road+.005,97.688,.08,5.507,0xddd2b7,M.WHITELINE)
  f.box(u,2.801,97.673,.187,.101,1.131,lead,M.METAL)
  f.box(u,2.743,97.668,.144,.036,1.108,0xffe4ad,M.GLOW,47)
 }
 for(let [x,z]of [[300,95.581],[303.326,95.59],[306.806,95.587],[310.042,95.604]]){
  f.box(x,.224,z,1.53,.162,.184,stone,M.CONCRETE)
 }
}
