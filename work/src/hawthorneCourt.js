// Former car barn and neighbouring commercial parcels at the western
// end of Hawthorne. Keep this row out of the front-yard generator.
import {M,pi} from './palette.js'
import {Frame} from './mesh.js'
import {surveyAprons} from './surveyAprons.js'
import {specs} from './motors.js'
import {almaClinic} from './almaClinic.js'
import {alma235,alma235Site} from './alma235.js'
import {almaCourt,almaParking} from './almaCourt.js'
import {trolleyBarn,barn,barnWidth,barnLength} from './trolleyBarn.js'
import {accessible,space} from './macArthurLot.js'
import {hawthorneStudio,studio,highEntry,postDoor,planterCenter,planterWidth} from './hawthorneStudio.js'

export const hawthorneFronts={59463:trolleyBarn,59464:almaClinic,59465:hawthorneStudio,59469:alma235}
const left=-125.867,right=-93.252
export function hawthorneCourt(data){
 if(data.hawthorneCourt||!data.b.some(a=>a[0]===59463))return
 data.hawthorneCourt=true
 for(const p of data.b)if(p[0]===59463){
  p[1]=3;p[2]=8.512;p[3]=0;p[11]=null
  const f=barn(null),half=barnWidth/2
  p[4]=[[-half,0],[-half,-barnLength],[half,-barnLength],[half,0]].flatMap(([a,b])=>{
   const [x,,z]=f.p(a,0,b)
   return [x,z]
  })
 }else if(p[0]===59469){
  alma235Site(data,p)
 }else if(p[0]===59464){
  almaCourt(data,p)
 }else if(p[0]===59465){
  // A deep porch between the two sidelights is open up to the
  // wooden double door. Keep the door on the collision outline.
  const f=studio(null)
  p[2]=8.27
  p[4]=[[-10.78,0],[-2.221,0],[-2.221,-1.261],[2.221,-1.261],[2.221,0],[10.78,0],[10.78,-62.6],[-10.78,-62.6]].flatMap(([a,b])=>{
   const [x,,z]=f.p(a,0,b)
   return [x,z]
  })
 }
 // The strip behind the walk goes up to the doors, including the
 // narrow gap between the two addresses. Leave the city walk intact.
 data.s.push([6,[left,-414.237,right,-414.175,right,-407.18,left,-407.23]])
 data.s.push([3,[-104.767,-407.23,-103.736,-407.209,-103.84,-373.211,-104.831,-373.244]])
 // Widen the flush paving beside the nine arches. The narrow tree
 // pits along this side are bare soil and dry leaves.
 data.s.push([3,[-125.593,-416.336,-94.587,-416.313,-90.867,-413.729,
  -90.873,-405.31,-91.921,-405.418,-92.079,-380.13,-92.052,-373.827,
  -93.592,-373.021,-92.916,-379.892,-92.92,-405.33,-94.217,-405.33,
  -94.213,-413.794,-125.561,-413.998]])
 surveyAprons(data,[[-110.14,-417.469,0,15.319,1.442,.531]],59463)
 surveyAprons(data,[[-90.919,-369.873,pi/2,3.088,1.407,.427],[-90.976,-351.424,pi/2,2.239,1.41,.426]],59465)
 const a=data.shrub
 if(!a)return
 let n=0
 for(let i=0;i<a.length;i+=3){
  const x=a[i]/8,z=a[i+1]/8
  if(x>left-.06&&x<right+.1&&z> -417.56&&z< -407.26)continue
  if(x> -104.77&&x< -90.88&&z> -408&&z< -344.9)continue
  a[n++]=a[i];a[n++]=a[i+1];a[n++]=a[i+2]
 }
 a.length=n
}
// The car noses stay back from the continuous path by the storefronts.
// Do not fill either hatched pedestrian access or the approach to 148.
const cars=[
 [-124.407,-411.282,pi/2+.015,1,0xded9d1],
 [-118.966,-411.413,pi/2-.021,6,0x34383e],
 [-110.684,-411.364,-pi/2-.014,0,0xd9d9d7],
 [-105.514,-411.448,pi/2+.01,3,0x223751],
 [-101.894,-411.369,pi/2-.018,1,0x362933],
 [-97.357,-368.414,pi+.022,4,0x293039],
 [-97.293,-365.738,pi+.015,11,0x6d7277]
]
function mark(b,ignored,l){
 const f=new Frame(b,0,-413.901,.0006,.124)
 const white=0xdedacb
 for(let x of [-125.77,-123.084,-120.385,-117.67,-115.22,-112.1,-109.428,-106.801,-104.117,-103.166,-100.392,-98.103,-96.727]){
  f.flat(x,.005,2.473,.077,4.819,white,M.WHITELINE)
  if(!l)continue
  f.flat(x,.006,.087,.424,.067,white,M.WHITELINE)
 }
 for(let x of [-116.441,-97.407]){
  f.flat(x,.005,4.854,x> -100?1.365:2.348,.066,white,M.WHITELINE)
  for(let j=0;j<10;j++){
   const lim=x> -100?.684:1.139,z=j*.622-1.154,a=Math.max(-lim,.156-z),r=Math.min(lim,4.712-z)
   if(r<=a)continue
   f.sub(x+(a+r)/2,(a+r)/2+z,pi/4).flat(0,.005,0,(r-a)*Math.SQRT2,.062,white,M.WHITELINE)
  }
 }
 space(b,[-95.23,-411.308,pi/2,2.98,4.812,true,false],l)
 if(!l)return
 for(let x of [-124.422,-121.727,-119.035,-113.653,-110.742,-108.135,-105.48,-101.772,-99.243]){
  f.box(x,.071,4.617,1.471,.142,.146,0xb6b0a6,M.CONCRETE)
  for(let d of [-1,1]){
   f.box(x+d*.481,.149,4.621,.166,.016,.093,0xe3e0d5,M.MATTE)
   f.pole(x+d*.333,4.622,.137,.016,.014,0x75674c,M.METAL)
  }
 }
}
export function hawthorneParking(w,insert){
 if(!w.data.hawthorneCourt)return
 almaParking(w,insert)
 insert(-109.7,-411.24,mark,null,17)
 const a=studio(null),h=highEntry(null)
 for(let d of [-1,1]){
  w.nav.rect(a,6.591*d,.443,8.351,.856,.077)
  let s=a.sub(.846*d,.364)
  w.nav.disc(s.x,s.z,.093)
  w.nav.rect(h,postDoor+d*3.704,5.413,3.079,2.256,.048)
 }
 w.nav.rect(h,planterCenter,2.717,planterWidth,2.455,.063)
 w.nav.disc(-100.546,-360.634,.064)
 insert(-97.247,-363.52,highPaving,null,17)
 for(let [x,z,a,k,c] of cars){
  const [L,B]=specs[k]
  w.nav.rect(new Frame(null,x,z,a),0,0,L-.16,B-.061,.097)
  w.lotCars.push([x,z,a,k,c,.127])
 }
}


function highPaving(b,_,l){
 const f=highEntry(b)
 const tan=0xa48b6c,walk=0xc4b8a3
 f.flat(postDoor,.144,7.014,4.691,6.538,walk,M.CONCRETE)
 f.flat(postDoor,.144,2.187,6.175,3.102,walk,M.CONCRETE)
 f.flat(postDoor,.144,.333,4.815,.603,walk,M.CONCRETE)
 const q=new Frame(b,-97.346,-363.52,-pi/2)
 q.flat(.623,.127,0,11.339,5.411,tan,M.AGGREGATE)
 space(b,[-97.328,-360.664,pi,2.927,5.233,true,true],l)
 const r=q.sub(-.381,0)
 for(let j=-2;j<=9;j++){
  const z=j*.596-2.391,x=Math.max(-.768,-2.609-z),u=Math.min(.768,2.609-z)
  if(x>=u)continue
  r.sub((x+u)/2,(x+u)/2+z,pi/4).flat(0,.132,0,(u-x)*Math.SQRT2,.064,0xeadfca,M.WHITELINE)
 }
 for(let z of [-365.738,-368.414])space(b,[-97.32,z,pi,2.676,5.233,false,z===-365.738],l)
 if(!l)return
 accessible(new Frame(b,-100.546,-360.634,-pi/2,.13),l)
 const path=f.sub(postDoor,0)
 for(let j=1;j<=6;j++)path.flat(0,.147,j*1.501,4.341,.013,0x9a8c78,M.MATTE)
 const east=new Frame(b,-92.139,-392.523,.00442)
 east.flat(.636,.122,.22,.998,25.444,0xa6855f,M.SOIL)
 for(let j of [-10.781,-4.399,7.845,10.823])east.flat(0,.141,j,1.727,.021,0x897d67,M.MATTE)
 for(let j of [-10.414,-8.91,3.383]){
  const t=east.sub(.616,j)
  t.box(0,.142,0,1.329,.044,1.267,0xbdb4a3,M.CONCRETE)
  t.flat(0,.167,0,.71,.494,0x656154,M.IRON)
  t.flat(0,.172,0,.674,.449,0x958f80,M.METAL)
 }
 const g=new Frame(b,-98.039,-370.58,.014)
 g.flat(0,.132,0,9.948,2.945,0x9c9a95,M.CONCRETE)
 g.flat(.919,.135,0,.018,2.936,0x6d6a60,M.MATTE)
}
