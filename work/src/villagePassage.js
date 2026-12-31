// The rail-side way in from the end of Encina. The service entrance
// turns past the utility enclosure. Continue between buildings 3 and 5
// to the two palms and the first shop arcade.
import {village,villagePos,arcadeGrade,lotGrade} from './villagePlan.js'
import {ribbon} from './pathPaving.js'
import {pi,sin,cos,round,M,rng} from './palette.js'
import {tuft,bush,greens} from './garden.js'
import {hoop} from './props.js'
import {sign} from './atlas.js'

const join=villagePos,H=arcadeGrade
const brick=0xa26a50,pale=0xc1b29d,cast=0xafa695,walnut=0x674331,cream=0xf0dec4,iron=0x3e4242
const beds=[-30.747,-26.807,-21.342,-17.469,-13.491]
const light=0xffde97
const planters=[[224.352,-63.906,pi/2,3.027,1.161],[219.79,-55.532,1.958,6.451,1.293],
 [235.988,-54.646,1.248,5.695,1.481],[230.124,-50.312,-.281,6.181,.842],
 [223.044,-50.083,0,2.459,1.043],[227.059,-41.345,pi/2,6.17,.895]]
// The sky between the buildings is open all the way to the arcade.
// Leave a wheelchair-width route down both sides of the planters.
function slab(u,v,w,t,h,k,mat,c,weight=10){
 ribbon(join(u,v),join(w,v),join(w,t),join(u,t),h,k,'Town & Country',c,mat,weight,{skin:11})
}
// Share both long edges with the adjoining arcade pavement.
slab(222.78,-35.691,227.97,-4.731,H,H,M.CONCRETE,0xcebda3)
slab(222.78,-4.731,227.97,-3.116,H,.185,M.CONCRETE,0xb5aa93)
slab(222.806,-46.136,226.775,-35.691,.183,H,M.CONCRETE,0xc0b69f)
slab(224.125,-49.543,226.233,-46.136,.177,.183,M.CONCRETE,0xd4c5ab)
slab(225.42,-3.116,227.303,11.8,.177,.177,M.AGGREGATE,0xccbda5)
slab(225.42,11.8,227.303,13.852,.177,H,M.CONCRETE,0xc4b092)
slab(221.04,-57.488,225.484,-49.516,.17,.177,M.CONCRETE,0xae9d83)
slab(221.076,-66.025,224.143,-57.488,.172,.17,M.CONCRETE,0xb8ab94)
// A narrow apron runs around the pair of retained oaks. Do not flatten
// the route parallel to the rails along the east side of the trees.
const bend=[[225.941,-86.131],[228.699,-83.12],[228.922,-77.109],[229.461,-72.114],[228.216,-68.269],[225.566,-66.08],[222.562,-64.324]]
for(let j=1;j<bend.length;j++){
 const ends=i=>{
  const [x,z]=bend[i],a=bend[Math.max(0,i-1)],b=bend[Math.min(i+1,bend.length-1)]
  const theta=Math.atan2(b[1]-a[1],b[0]-a[0])
  return [-1,1].map(s=>join(x+1.584*s*sin(theta),z-1.584*s*cos(theta)))
 }
 const [a,b]=ends(j-1),[d,c]=ends(j),y=i=>.166+i*.0029
 ribbon(a,b,c,d,y(j-1),y(j),'Encina Avenue',0x777574,M.ROAD,11,{skin:6})
}
const frame=(b,u,v,angle=0,h=0)=>village(b).sub(u,v,angle,h)
function walk(b,_,l){
 const q=village(b,H),middle=225.262
 for(let s of [-1,1]){
  q.flat(middle+2.168*s,.007,-20.166,.158,30.89,brick,M.BRICKWALK)
  q.flat(middle+1.983*s,.005,-20.166,.041,30.89,cream,M.CONCRETE)
 }
 for(let i=0;i<15;i++){
  const z=-5.118-i*2.116
  q.flat(middle,.003,z,4.212,.016,0x8e8374,M.MATTE)
  if(!l||i%4!==1)continue
  for(let s of [-1,1])q.sub(middle+s*1.446,z,pi/4).flat(0,.005,0,.258,.258,brick,M.BRICKWALK)
 }
 const badge=q.sub(middle,-7.263,pi/4)
 for(let [w,c,y]of [[2.614,brick,.008],[2.317,cream,.011],[2.184,0x977765,.015],[1.875,0xb67d5e,.018]]){
  badge.flat(0,y,0,w,w,c,M.BRICKWALK)
 }
 for(let s of [-1,1])q.flat(middle,.022,-7.263,s>0?3.62:.034,s>0?.034:3.62,pale,M.CONCRETE)
 const r=rng(89179)
 for(let [i,z]of beds.entries()){
  const x=225.39,span=i===1?2.492:1.793
  q.box(x,.185,z,.87,.361,span,0x70553d,M.PLANK,31)
  q.box(x,.367,z,.945,.079,span+.063,0xb2825a,M.PLANK,31)
  q.flat(x,.409,z,.751,span-.123,0x624534,M.SOIL)
  for(let s of [-1,1]){
   q.box(x+s*.442,.17,z,.029,.077,span+.025,iron,M.METAL)
   bush(q,x,.407,z+span*s*.226,.366,.478,r.pick(greens),r,l,i%2?0xd8ad44:0xdcdcbe)
   if(l===2)for(let j=0;j<4;j++)tuft(q,x+s*.306,.403,z+(j-1.5)*.405,.21,.217,r.pick(greens),r)
  }
 }
 for(let z of [-28.877,-19.438,-15.38]){
  let f=q.sub(225.39,z,pi/2)
  f.box(0,.193,0,1.477,.362,.485,0x75604a,M.PLANK)
  for(let i=-2;i<3;i++)f.box(0,.397,.116*i,1.598,.068,.105,0xb37c4f,M.PLANK,31)
 }
 for(let u of [223.86,227.372]){
  q.pole(u,-33.96,-.05,2.624,.043,iron,M.METAL,.043,8)
  q.pole(u,-33.96,2.529,.052,.155,iron,M.METAL,.162,8)
  q.pole(u,-33.96,2.584,.289,.139,light,M.GLOW,.204,8)
  q.pole(u,-33.96,2.865,.183,.263,iron,M.METAL,.049,8)
 }
 for(const s of [-1,1])q.pole(225.63+s*1.335,-35.394,.001,.758,.071,iron,M.METAL,.064,8)
 const f=village(b,lotGrade)
 if(l){
  for(let i=0;i<11;i++){
   f.flat(226.38,.02,10.87-1.247*i,1.824,.018,0x97866f)
   for(let s of [-1,1])f.flat(226.38+.858*s,.023,10.87-1.247*i,.125,1.235,brick,M.BRICKWALK)
  }
  for(let i=0;i<7;i++)f.sub(232.835,-44.43+.534*i,-.461).flat(0,.011,0,2.891,.244,0xdfded1,M.WHITELINE)
 }
}
function service(b,_,l){
 const base=village(b,lotGrade),f=base.sub(231.413,-55.752,-.312)
 // Reflective cap with a small upstand on top of a walled court.
 f.box(0,1.826,0,5.324,3.591,8.051,0xbca485,M.STUCCO)
 f.box(0,.235,0,5.488,.481,8.166,0x827364,M.CONCRETE)
 f.box(0,3.327,0,5.457,.396,8.183,walnut,M.PLANK)
 f.box(0,3.768,0,5.686,.454,8.428,0x9a7459,M.STUCCO)
 f.flat(0,4.003,0,5.459,8.24,0xd0ccc2,M.ROOF)
 for(let s of [0,pi]){
  const a=f.sub(0,0,s)
  for(let u of [-1,1]){
   let x=1.061*u
   a.box(x,1.53,4.038,2.083,2.928,.142,iron,M.METAL)
   a.front(x,1.813,4.115,1.85,2.176,0x575a54,M.METAL)
   a.box(x+u*.919,1.395,4.141,.071,.441,.069,0xa89973,M.METAL)
   a.box(x,2.617,4.132,.497,.24,.036,cream,M.METAL)
   if(l===2){
    sign(a,x,2.621,4.157,.397,.131,'CAUTION',0x972a1e,'Narrow',710,1)
    for(let j=0;j<10;j++)a.box(x,.386+j*.103,4.127,1.764,.031,.047,0x757568,M.METAL)
   }
  }
  for(let i=-2;i<=2;i++)a.box(2.688,1.661,i*1.949,.122,3.222,.148,0xa87e60,M.PLANK)
  a.box(-1.335,3.166,4.095,.503,.173,.232,iron,M.METAL,31)
  a.box(-1.335,3.101,4.151,.414,.06,.181,light,M.GLOW)
 }
 for(let i=-1;i<=1;i++){
  const x=222.981+i*1.072
  hoop(base.sub(x,-54.197,-.172,.021),l,i===0?2:0)
 }
 for(let [x,z,a] of [[224.676,-48.309,0],[222.144,-49.216,.369],[226.239,-49.215,0],[235.523,-60.056,0],[228.117,-58.825,0],[229.471,-51.018,0]]){
  base.pole(x,z,0,.874,.088,0xc49934,M.METAL,.087,9)
  base.pole(x,z,.721,.075,.094,cream,M.METAL,.096,9)
 }
}
function border(b,[u,v,a,w,d],l){
 const f=frame(b,u,v,a,lotGrade),g=rng(u*5+v)
 f.box(0,.078,0,w,.164,d,cast,M.CONCRETE,31)
 f.flat(0,.163,0,w-.187,d-.187,0x675143,M.SOIL)
 for(let i=0;i<round(w/.822);i++)bush(f,-w*.5+(i+.5)*w/round(w/.822),.144,.026,Math.min(.506,d*.379),g.b(.327,.762),g.pick(greens),g,l,i%3?0:0xe1b468)
}
export function encinaWalk(world,insert){
 const g=world.nav,f=village(null)
 const put=(u,v,r,fn,p=[])=>insert(...villagePos(u,v),fn,p,r)
 put(225.24,-11.556,26.3,walk)
 put(230.031,-54.612,11.9,service)
 for(let [i,z] of beds.entries())g.rect(f,225.39,z,.934,i===1?2.548:1.862,.024)
 for(let z of [-28.877,-19.438,-15.38])g.rect(f,225.39,z,.594,1.597,.02)
 for(let u of [223.86,227.372]){
  g.post(f,u,-33.96,.096)
  world.light.add(...villagePos(u,-33.96),2.874,.59)
 }
 for(let s of [-1,1])g.post(f,225.63+s*1.335,-35.394,.084)
 g.rect(f.sub(231.413,-55.752,-.312),0,0,5.472,8.224,.081)
 g.rect(f,222.981,-54.197,2.961,1.446,.056)
 for(let [x,z]of [[224.676,-48.309],[222.144,-49.216],[226.239,-49.215],[235.523,-60.056],[228.117,-58.825],[229.471,-51.018]])g.post(f,x,z,.103)
 for(const [u,v,a,w,d]of planters){
  put(u,v,w*.59+1,border,[u,v,a,w,d])
  g.rect(f.sub(u,v,a),0,0,w,d,.012)
 }
}
