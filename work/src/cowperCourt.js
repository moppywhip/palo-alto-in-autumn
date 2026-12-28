// First Presbyterian, Westminster House and the connecting drives.
// Dimensions from the county aerial, 3DEP returns, and the church's site map.
import {Frame,segment} from './mesh.js'
import {pi,hypot,rng,M} from './palette.js'
import {youthSite} from './youthHouse.js'
import {firstGarden} from './firstGarden.js'
import {kingsleyHouse} from './westminsterHouse.js'
import {specs} from './motors.js'
import {accessible,space} from './macArthurLot.js'
import {surveyAprons} from './surveyAprons.js'
import {bush} from './garden.js'
import {clipped} from './lincolnDetails.js'
import {sign} from './atlas.js'

const curb=0xc0b6a6,red=0x9f5041,light=0xdac8aa
const king=435.536
const ingresses=[
 [437.852,848.908,0,3.681,1.427,.658],
 [king,978.43,pi,3.664,1.436,.659],
 [506.655,957.771,pi/2,3.734,1.407,.617]
]
// Keep the approach past the brick piers and both perpendicular lanes
// clear to walk. The curved corner of the island protects the palm.
const pavement=[
 434.79,852.172,440.906,852.185,441.095,859.067,445.048,859.242,
 445.311,911.34,447.923,911.34,447.747,932.917,445.287,935.55,
 445.229,943.288,443.602,946.179,443.52,949.824,444.34,952.016,
 447.562,952.893,449.112,951.14,449.201,949.483,454.704,949.546,
 454.782,951.923,455.677,953.076,460.851,953.013,461.819,952.41,
 465.474,952.542,466.918,951.002,476.038,950.687,476.912,949.732,
 479.561,949.731,480.832,948.286,497.017,948.202,497.013,952.397,
 497.752,953.82,499.169,954.661,503.355,954.747,503.351,960.814,
 500.393,960.901,499.422,961.761,499.155,965.848,473.097,965.824,
 461.147,962.661,455.339,962.631,453.398,964.893,441.427,965.73,
 439.774,966.101,438.59,968.322,438.521,975.228,432.514,975.145,
 432.514,966.829,431.396,965.58,429.025,965.561,428.939,925.019,
 441.924,924.971,441.931,915.771,429.212,915.729,429.154,906.074,
 429.067,859.857,433.612,859.699,434.749,857.993
]
const carRows=[
 [450.633,952.46,-pi/2+.024,1,0x22232a],[453.359,952.39,-pi/2-.027,2,0xe0e1dd],
 [476.579,952.722,-pi/2+.066,0,0x56595b],[493.471,963.234,pi/2-.027,3,0xf2ede3],
 [471.27,962.066,pi/2+.078,7,0x60615e],[476.233,963.18,-pi/2+.021,1,0xe7e1dc],
 [443.181,962.678,pi/2-.139,6,0x839096],
 [431.529,944.439,pi-.021,2,0x38393e],[431.596,938.636,.016,10,0xadabac],
 [431.684,886.39,.013,1,0x84332d],[431.629,902.551,pi-.02,0,0x535452],
 [431.535,883.583,.022,4,0xe8dfd3],[431.545,865.543,pi+.008,1,0xecebe8],
 [442.666,894.522,pi-.009,3,0xe7e6e2],[442.659,901.875,.009,2,0x343b4a],
 [442.57,863.781,-.012,6,0x30373d],[442.568,866.663,.001,0,0x9d9c99]
]
const palms=[[445.196,950.153,13.944,4.324,.895],[445.197,967.058,11.429,3.724,.841],
 [477.431,946.187,12.631,3.951,.799]]
export function cowperCourt(data){
 if(data.cowper1140)return
 const row=data.b.find(r=>r[0]===50999)
 if(!row)return
 data.cowper1140=true
 kingsleyHouse(data,row)
 youthSite(data)
 data.s.push([6,pavement])
 data.s.push([3,[459.479,952.135,459.489,954.047,464.73,954.036,464.761,952.124]])
 surveyAprons(data,ingresses,51065)
 // Correct three date palms which otherwise become deciduous trees.
 data.t=data.t.filter(([x,z])=>!(x===445.08&&z===950.04||x===447.75&&z===967.25||x===480.5&&z===948.5))
 for(let [x,z,h,w,d] of palms)data.t.push([x,z,7,h,w,d,3,0,[7,9,-15,11,24,22,16],'Phoenix canariensis'])
 data.t.push([473.282,951.104,5,6.848,2.622,.214,0,0,[5,-41,34,-73,37,16,45]],
  [488.071,970.05,5,8.347,4.764,.319,0,0,[5,16,-17,62,-101,3,78]],
  [467.227,970.393,5,8.48,3.645,.38,0,0,[5,22,-37,-22,48,19,32]])
 let a=data.shrub,n=0
 if(a){
  for(let j=0;j<a.length;j+=3){
   const x=a[j]/8,z=a[j+1]/8
   if(x>428.692&&x<503.507&&z>852.356&&z<974.94)continue
   a[n++]=a[j];a[n++]=a[j+1];a[n++]=a[j+2]
  }
  a.length=n
 }
}


function between(f,x,z,X,Z,w,c,y=.133){
 const q=segment(f.b,x,z,X,Z)
 q.flat(0,y,0,q.len,w,c,M.WHITELINE)
}
function lotMarkings(b,_,l){
 const f=new Frame(b)
 const white=0xd4d1c5
 for(let i=0;i<3;i++)f.flat(449.342+2.642*i,.132,952.414,.078,4.992,white,M.WHITELINE)
 for(let i=0;i<=8;i++)f.flat(477.88+2.638*i,.132,963.252,.076,4.941,white,M.WHITELINE)
 for(let i=0;i<=3;i++)between(f,450.924-i*2.86,960.144,451.334-i*2.86,964.746,.083,white)
 for(let i=0;i<5;i++){
  const a=463.796+i*2.85
  between(f,a,959.939,a-.383,962.984+i*.572,.076,white)
 }
 for(let i=0;i<5;i++)between(f,486.52+i*2.642,948.583,486.54+i*2.642,953.489,.083,white)
 // Access aisle next to the east wing and the marked stall beside it.
 const x=481.812
 for(let s of [-1,1])f.flat(x+s*1.342,.133,951.167,.09,4.934,white,M.WHITELINE)
 for(let s of [-1,1])f.flat(x,.133,951.167+s*2.426,2.755,.094,white,M.WHITELINE)
 for(let j=-3;j<=5;j++){
  const m=j*.844,x0=Math.max(0,-m),x1=Math.min(2.655,4.761-m)
  if(x1>x0)between(f,x-1.31+x0,948.806+m+x0,x-1.31+x1,948.806+m+x1,.081,white,.134)
 }
 space(b,[484.832,951.159,-pi/2,3.221,4.924,true,true],l)
 if(l){
  accessible(f.sub(484.832,948.411),l)
  for(let x of [450.67,453.3,476.354]){
   const z=x===476.354?950.257:950.464
   f.box(x,.187,z,1.388,.126,.167,curb,M.CONCRETE)
   f.box(x,.251,z,1.353,.029,.139,0xc5bda9,M.CONCRETE)
   for(let s of [-1,1])f.pole(x+s*.524,z,.249,.02,.017,0x63534a,M.METAL)
  }
  for(let [x,z,w] of [[462.091,953.735,4.856],[484.608,948.121,6.901]])f.flat(x,.146,z,w,.016,0x655e55)
 }
 for(let s of [-1,1]){
  const a=king+s*3.223
  const q=f.sub(a,974.382)
  q.box(0,.984,0,.753,1.742,.742,red,M.BRICK)
  q.box(0,.298,0,.838,.366,.824,0x914734,M.BRICK)
  q.box(0,1.843,0,.858,.121,.86,red,M.BRICKWALK)
  q.box(0,1.935,0,.934,.077,.933,0xb77657,M.BRICKWALK)
  if(!l)continue
  q.box(0,1.414,.394,.59,.599,.077,s<0?0x444c50:0x775540,M.METAL)
  q.front(0,1.414,.439,.551,.561,s<0?0xece9de:light)
  if(s<0){
   sign(q,0,1.58,.448,.283,.167,'NO',0x333831,'Narrow',830,1)
   for(let i=0;i<3;i++)q.front(0,1.395-.081*i,.452,i===1?.411:.349,.019,0x766b5c)
  }else{
   q.box(0,.914,.394,.273,.161,.073,0x583626,M.METAL)
   q.front(0,.914,.435,.242,.128,0xc3a581)
  }
 }
}
function markNorth(b,_,l){
 const f=new Frame(b)
 for(let [x,z,d,n,width] of [[431.769,860.187,2.62,20,4.939],
  [442.788,859.919,2.622,5,4.91],[442.788,893.124,2.634,7,5.039],
  [431.674,927.314,2.705,12,4.891]]){
  for(let j=0;j<=n;j++){
   f.flat(x,.132,z+j*d,width,.072,j%3===1?0xbaafa0:0xc3bbae,M.WHITELINE)
   if(l&&j%3===2)f.flat(x-.41,.134,z+j*d,.384,.081,0x807a74,M.ROAD)
  }
 }
}
const hedge=[
 [429.264,973.687,431.426,973.567,1.159,1.269],
 [439.225,973.847,449.272,973.822,.736,1.376,0x354d2b],
 [453.017,973.694,462.347,973.814,.765,1.33,0x3f572c],
 [478.306,973.737,496.158,973.723,2.147,1.397,0x3b5427],
 [479.617,967.294,496.497,967.338,1.173,1.212,0x3a4f25],
 [500.362,962.604,500.43,973.177,1.09,1.096,0x526327],
 [502.251,962.354,502.236,973.373,1.68,1.404,0x354b22]
]
function border(f,l,n){
 clipped(f,l,n,hedge)
 if(n){
  for(let s of [-1,1])n.rect(f,king+s*3.223,974.382,.875,.882)
  n.disc(484.832,948.411,.073)
  n.rect(f,484.832,949.069,1.518,.15)
  return
 }
 const r=rng(1147)
 for(let [x,z,X,Z] of [[439.637,968.672,454.177,972.774],[452.741,966.018,470.404,972.437],
  [479.221,968.426,497.926,972.089],[445.086,949.975,447.541,951.086],
  [469.157,951.347,475.115,951.942],[497.854,948.488,501.889,953.29]]){
  let n=Math.ceil(hypot(X-x,Z-z)*1.066)
  for(let i=0;i<n;i++){
   let u=r.b(x,X),v=r.b(z,Z)
   const tall=v>966&&i%4===1
   bush(f,u,.123,v,tall?1.758:r.b(.422,1.183),tall?r.b(1.623,2.722):r.b(.399,1.002),
    r.pick([0x49642b,0x344e25,0x4e6a37,0x636b26,0x425243]),r,l)
  }
 }
 if(!l)return
 const q=f.sub(448.629,974.264)
 q.box(0,.537,0,.392,.838,.306,0x39644b,M.METAL)
 q.box(0,.938,0,.411,.058,.34,0x497555,M.METAL)
 q.front(0,.704,.155,.148,.068,0xb4c8ae)
 for(let i=0;i<4;i++)q.front(0,.377+i*.05,.166,.286,.028,0x1b372a)
}

export function cowperParking(w,insert){
 if(!w.data.cowper1140)return
 if(w.data.firstPresbyterian)insert(478,898,firstGarden,null,68)
 insert(470,958,lotMarkings,null,43)
 insert(437,908,markNorth,null,55)
 insert(468,968,(b,p,l)=>border(new Frame(b),l,null),null,39)
 border(new Frame(null),0,w.nav)
 for(let [x,z,a,k,c] of carRows){
  const [length,width]=specs[k]
  w.nav.rect(new Frame(null,x,z,a),0,0,length-.16,width-.062,.094)
  w.lotCars.push([x,z,a,k,c,.127])
 }
}
