// 564–572 College. A continuous band of blue-gray shakes, interrupted
// by green piers that hold up the globe lights, spans the classrooms.
import {pi,M} from './palette.js'
import {service,pane,units} from './calAshMasonry.js'
import {sign,pic} from './atlas.js'
import {room,glass,entry} from './display.js'
import {facet} from './willowApproachCraft.js'
import {solids} from './calAshPlan.js'
const bone=0xd9cfb8,olive=0x717a50,dark=0x505936
const white=0xeee8d8,blue=0x727a80,ink=0x303436
function parapet(f,l){
 const q=f.sub(-271.17,-211.414,.007)
 const a=-7.778,b=7.743,rise=(x,z)=>3.515-z*1.367
 facet(q,[a,-.19,b,-.19,b,.673,a,.673],rise,blue,M.SHAKE,.094,0x564f49)
 q.box(0,2.655,.644,b-a,.117,.133,0x606871,M.METAL)
 q.box(0,3.754,-.188,b-a,.071,.131,0x6d757c,M.METAL)
 q.box(0,3.342,-.318,b-a,.648,.176,0xaa9c80,M.STUCCO,31)
 if(l)for(let i=1;i<5;i++){
  const z=-.19+.864*i/5
  q.box(.001,rise(0,z)+.022,z,b-a,.041,.049,0x495458,M.SLATE)
 }
 for(let x of [-7.783,-.572,3.443,7.657]){
  q.box(x,1.994,.092,.399,4.031,1.293,olive,M.STUCCO,31)
  q.box(x,4.016,.085,.432,.072,1.341,dark,M.METAL)
  q.pole(x,.517,4.019,.094,.098,dark,M.METAL,.123,8)
  q.ball(x,4.26,.517,.174,0xfff3d9,M.GLOW,.181,.174,l===2?11:7)
  if(l)q.front(x,2.471,.743,.399,.094,0x505d41,M.STUCCO)
 }
}
function classroom(q,l,d,s){
 const a=s===2?-1:1
 room(q,d-.008,2.644,4.42,0xa48d73,0x96836c,white,.167)
 q.box(0,2.509,.004,d,.334,.211,bone,M.STUCCO)
 q.box(0,.273,-.099,d,.373,.328,olive,M.STUCCO,15)
 const start=-d/2+.082,end=d/2-1.227,dx=(end-start)/(s===0?2:1)
 const door=q.sub((end+.577)*a,.032)
 entry(door,0,0,1.053,2.396,white,l,s===0?'572':'',false,2.174,.164)
 door.front(0,1.345,-.057,.811,1.567,0xa9a596,M.BLINDS)
 for(let i=0;i<(s===0?2:1);i++){
  const x=a*(start+dx*(i+.5))
  glass(q,x,dx-.075,.429,2.374,.01,.524)
  for(let sign of [-1,1])q.box(x+sign*(dx-.101)/2,1.389,.063,.094,2.022,.118,white,M.METAL,15)
  for(let y of [.427,2.344])q.box(x,y,.058,dx-.106,.102,.126,white,M.METAL)
 }
 if(!l)return
 // Frosted glass and the graphics on the high windows leave lower
 // sight lines into the rooms. Small cupboards sit behind the desks.
 for(let i=0;i<(s?3:6);i++){
  let x=(i-(s?1:2.5))*.667
  q.box(x,.647,-4.18,.646,.87,.411,0x8a7051,M.PLANK,15)
  q.box(x,.64,-3.931,.514,.334,.097,[0x356360,0xaa5433,0xcfad51][i%3],M.MATTE,29)
 }
 for(let j=0;j<(s?1:2);j++){
  let p=q.sub((j-(s?0:.5))*2.635,-2.202)
  p.box(0,.792,0,1.516,.066,.716,0xdcb785,M.PLANK,63)
  p.box(.111,2.505,-.285,1.411,.042,.377,0xffe8bb,M.GLOW,47)
  for(let k of [-1,1]){
   p.box(k*.675,.441,.013,.072,.671,.57,0x474545,M.METAL,15)
   for(let z of [-.529,.529]){
    p.box(.357*k,.481,z,.358,.065,.33,0x426766,M.MATTE)
    p.box(.357*k,.658,z*1.287,.345,.407,.065,0x496968,M.MATTE)
    p.box(.357*k,.329,z,.25,.255,.207,0x363735,M.METAL,15)
   }
  }
 }
}
function windows(f,l){
 // Lettering on the two visible window panels, with a new pattern
 // of pencil marks and translucent shapes in place of the photo art.
 const q=f.sub(-271.17,-211.414,.007)
 for(let [x,d,t]of [[-4.184,6.84,0],[1.434,3.64,1],[5.554,3.861,2]])classroom(q.sub(x,0),l,d,t)
 q.front(-6.174,1.615,-.078,2.679,1.195,0x28765b,M.FABRIC)
 q.front(-3.39,1.615,-.077,2.613,1.196,0xb68449,M.FABRIC)
 sign(q,-6.171,1.752,-.051,2.228,.385,'Learnika',white,'Serif',600,1.5)
 if(!l)return
 sign(q,-6.177,1.392,-.052,1.947,.129,'LEARNING CENTER',0xd7f3e1,'Narrow',693,3)
 for(let [x,d,c]of [[.907,2.216,0x654841],[6.078,2.34,0xd3bf85],[-3.38,2.594,0xad654a]]){
  const picto=pic('College pens '+c,194,91,(ctx,w,h)=>{
   ctx.fillStyle='#'+c.toString(16);ctx.fillRect(0,0,w,h)
   for(let j=0;j<21;j++){
    ctx.fillStyle=['#e2ac43','#64a095','#633d53','#ece0c5','#cb8831'][j%5]
    ctx.beginPath();ctx.arc((j*47)%w,(j*79)%h,10+j%8,0,pi*2);ctx.fill()
   }
  })
  q.front(x,1.636,-.044,d,1.207,0xdfd6c3,M.SIGN,picto)
 }
 q.front(.907,1.714,-.031,1.695,.482,0x354246,M.FABRIC)
 sign(q,.907,1.717,-.021,1.372,.381,'Create',white,'Script',500,0)
}
function gate(f,l){
 f.box(-261.674,1.082,-211.776,3.202,.097,.115,ink,M.METAL)
 for(let i of [-1,1]){
  f.box(-261.674+1.592*i,1.13,-211.747,.104,1.981,.105,ink,M.METAL)
  f.box(-261.674,1.103+i*.812,-211.807,3.133,.067,.067,ink,M.METAL)
 }
 for(let i=-11;i<=11;i++)f.box(-261.674+i*.133,1.051,-211.827,.032,1.78,.032,ink,M.METAL,31)
}
export function lessons(f,l,g){
 if(g){
  solids(g,f,[[-278.989,-263.363,-221.329,-211.333],[-278.762,-269.575,-228.103,-221.129],
   [-263.391,-260.064,-211.844,-211.691]])
  for(let x of [-278.947,-271.742,-267.709,-263.525])g.rect(f,x,-211.267,.431,1.379,.056)
  return
 }
 const q=f.sub(-271.17,-211.414,.007)
 q.box(-.028,1.573,-4.986,15.586,3.11,9.962,bone,M.STUCCO,14)
 q.box(-.028,3.094,-4.968,15.726,.108,10.163,0x998778,M.ROOF,31)
 q.box(-3.008,1.514,-12.513,9.223,3.123,6.143,0xb1a48c,M.STUCCO,15)
 q.box(-3.011,3.133,-12.551,9.302,.174,6.187,0x91826e,M.ROOF,31)
 const rear=q.sub(-2.953,-15.643,pi)
 rear.box(.081,2.704,.646,9.339,.158,1.43,0x6a736f,M.METAL)
 for(let x of [-4.387,-1.143,1.712,4.462])rear.box(x,1.365,1.2,.096,2.649,.113,olive,M.METAL,15)
 service(rear,l,3.504,.022,olive)
 for(let i=-1;i<2;i++)pane(rear,l,i*2.236-.885,1.67,.052,1.818,1.101,olive,0x788486,1,2,true)
 units(q,l,3.157,[[1.776,-5.096,.833,1.137,.472],[-.378,-5.603,.894,1.361,.497]])
 gate(f,l)
 parapet(f,l)
 windows(f,l)
}
