import {M,pi,cos,sin} from './palette.js'
import {sign} from './atlas.js'
import {low} from './calBirchCivicPlan.js'
import {paper,metal,dark} from './calBirchJoinery.js'

const charcoal=0x434547,steel=0x8b8d87,bronze=0x61513f
const columns=[[124.327,58.174],[124.816,72.188],[125.029,80.077],[124.363,93.684],
 [140.286,101.111],[164.592,99.761],[182.294,99.871],[204.273,99.688],[225.168,99.985],[235.014,82.779]]
const flagstaff=[[128.441,80.742],[131.164,80.779]]
const pillars=[[129.61,84.018],[129.127,85.406],[128.624,86.773],[128.177,88.137],
 [127.71,89.568],[125.47,90.568],[125.45,91.782],[125.43,93.846],
 [143.933,99.658],[145.544,99.638],[147.135,99.622],[181.838,98.174],[183.264,98.179]]
function lamp(q,l){
 const h=4.686
 q.pole(0,0,-.04,h+.031,.083,steel,M.METAL,.051,9,false)
 q.pole(0,0,-.011,.198,.116,0x5e6263,M.METAL,.11,9)
 q.pole(0,0,h-.028,.067,.269,0xffebb4,M.GLOW,.318,10)
 q.pole(0,0,h+.028,.13,.318,charcoal,M.METAL,.371,11)
 q.pole(0,0,h+.149,.081,.384,steel,M.METAL,.076,11)
 if(l)for(let i=0;i<3;i++){
  const a=2*pi*i/3
  q.pipe([0,h-.321,0],[.31*cos(a),h+.05,.31*sin(a)],.018,steel,M.METAL,.016,6,false)
 }
}
function bollard(q,l){
 q.pole(0,0,-.018,.99,.118,0x494645,M.METAL,.114,l?10:7,false)
 q.pole(0,0,.963,.097,.115,0xffedce,M.GLOW,.115,10,false)
 q.pole(0,0,1.055,.069,.123,0x625c57,M.METAL,.109,10)
 if(l)q.pole(0,0,.919,.039,.119,metal,M.CHROME,.118,10,false)
}
// The green blades and stop octagons are placed by the live junction
// model. Only the double arm at the tip of the median is additional.
function twin(q,l){
 const c=0x989993,h=9.389
 q.pole(0,0,-.109,h+.109,.143,c,M.METAL,.084,10)
 q.pole(0,0,-.026,.579,.21,0x86857b,M.METAL,.144,10)
 for(let s of [-1,1]){
  const a=[0,h-.244,0],b=[s*2.986,h+.908,0],d=[s*3.636,h+1.057,0]
  q.pipe(a,b,.064,c,M.METAL,.053,8,false)
  q.pipe(b,d,.053,c,M.METAL,.057,8,false)
  q.box(s*3.786,h+1.07,0,.684,.132,.346,0x797c78,M.METAL)
  if(l)q.box(s*3.791,h+.988,0,.545,.039,.277,0xfce1af,M.GLOW,47)
 }
}
function monument(q,l){
 q.box(0,.287,0,4.535,.612,.622,0xc6b490,M.LIMESTONE,31)
 q.box(0,1.071,0,3.519,1.108,.485,charcoal,M.METAL,31)
 q.front(0,.554,.246,3.508,.047,0x597848,M.METAL)
 for(let [u,y,w,h,t]of [[.316,1.412,1.113,.095,'CITY OF'],[.264,1.223,1.838,.227,'PALO ALTO'],
 [.265,.984,2.396,.139,'PUBLIC SAFETY BUILDING'],[.965,.772,.921,.096,'250 SHERMAN']])sign(q,u,y,.252,w,h,t,paper,'Sans',640,4)
 q.disk(-1.247,1.137,.257,.326,.326,paper,M.METAL,19)
 if(l){
  // Plain evergreen medallion, without the City seal artwork.
  q.front(-1.247,1.089,.266,.034,.393,charcoal,M.METAL)
  for(let i=0;i<4;i++){
   const w=.067+i*.033,y=1.404-i*.082
   q.b.tri(q.p(-1.247,y,.269+i*.002),q.p(-1.247-w,y-.134,.269+i*.002),
    q.p(-1.247+w,y-.134,.269+i*.002),0x34503e,M.METAL)
  }
 }
}
function rack(q,l){
 const c=0x858680
 for(let s of [-1,1]){
  q.pole(.395*s,0,-.014,.773,.034,c,M.CHROME,.035,7,false)
  q.pipe([.395*s,.755,0],[.307*s,.844,0],.034,c,M.CHROME,.035,7,false)
  if(l)q.pole(.395*s,0,-.006,.036,.076,bronze,M.METAL,.077,8)
 }
 q.pipe([-.307,.844,0],[.307,.844,0],.035,c,M.CHROME,.035,7,false)
 q.pipe([-.396,.585,0],[.396,.585,0],.027,c,M.CHROME,.027,6,false)
}
export function civicPosts(f,l,g){
 if(g){
  for(let [x,z]of columns)g.post(f,x,z,.082)
  for(let [x,z]of flagstaff)g.post(f,x,z,.151)
  for(let [x,z]of pillars)g.post(f,x,z,.114)
  g.rect(f,129.823,81.618,4.535,.622,.032)
  g.post(f,114.638,118.174,.131)
 }else{
  for(let [x,z]of columns)lamp(f.sub(x,z,0,low),l)
  for(let [x,z]of pillars)bollard(f.sub(x,z,0,low),l)
  for(let [x,z]of flagstaff){
   f.pole(x,z,low-.017,13.174,.093,0xc7c4b9,M.CHROME,.044,10)
   f.pole(x,z,low-.008,.236,.192,metal,M.CHROME,.12,10)
   f.pole(x,z,13.264,.118,.069,0xb29c63,M.METAL,.054,8)
   if(l)f.pipe([x+.14,1.637,z],[x+.056,13.266,z],.006,paper,M.MATTE,.007,5,false)
  }
  monument(f.sub(129.823,81.618,0,low),l)
  twin(f.sub(114.638,118.174,0,.139),l)
 }
 for(let j=0;j<4;j++){
  const q=f.sub(129.312+j*.918,100.388,-.745,low)
  if(g)g.rect(q,0,0,.822,.059,.039)
  else rack(q,l)
 }
}
