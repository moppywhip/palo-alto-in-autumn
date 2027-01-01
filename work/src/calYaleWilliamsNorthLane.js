// Cambridge continues as a gravel lane between Yale and Williams.
// The two ruts meet the eastern half under the cedar canopy.
import {M,pi,tint,rng} from './palette.js'
import {site,ash,apron} from './calAshPlan.js'
import {sash,cottageDoor,stovepipe,postLight} from './calOxfordNorthJoinery.js'
import {facet} from './willowApproachCraft.js'
import {gable} from './calYaleSouthRakes.js'
import {sectional} from './calYaleSouthRear.js'
import {cart,fence} from './calYaleEastBlockDetail.js'
import {tuft,bush} from './garden.js'
import {hedge} from './calYaleLots.js'
import {downpipe} from './calAshMasonry.js'

const f=ash(null),lane=apron(),garden=apron()
const gravel=0xa38b74,bark=0x78604c,sand=0xceb99f,rust=0xa16549,trim=0xf0e9de,green=0x576339
const x0=-403.824,x1=-356.739
lane.put(f,[x0,-102.796,-397.418,-103.465,-382.565,-104.143,-371.816,-104.464,
 -364.641,-104.704,-357.606,-104.825,x1,-100.343,-365.312,-100.128,-382.375,-99.986,
 -398.296,-98.745,x0,-98.398],.154,gravel,M.GRAVEL)
lane.put(f,[-403.943,-102.858,-399.583,-103.306,-399.784,-98.754,-403.916,-98.321],
 .158,0xb8afa1,M.CONCRETE)
lane.put(f,[-380.051,-100.465,-364.417,-100.812,-364.617,-93.178,-374.663,-93.308,
 -374.844,-94.647,-377.373,-94.644],.149,0xaf977e,M.GRAVEL)
lane.slab(-374.021,-365.691,-97.457,-93.443,0xaea397,M.CONCRETE,.161)
lane.slab(-383.308,-364.868,-94.32,-75.278,0x787c3e,M.GRASS,.137)
lane.slab(-384.637,-376.634,-87.291,-84.949,0xaf9679,M.GRAVEL,.143)
lane.slab(-384.568,-380.712,-89.577,-87.075,0xbba487,M.BRICKWALK,.148)

function track(f,l,r){
 const tire=0xc09f85,grit=[0xb89674,0x806652,0xc5b499]
 for(const s of [-1,1]){
  let prev
  for(let j=0;j<=81;j++){
   const t=j/81,x=x1+t*(-399.737-x1)
   const c=-103.037+t*2.041+.085*Math.sin(t*15.673)-.067*Math.sin(t*9.182)
   const v=c+s*.807+.021*Math.cos(j*.453)
   const w=.29+.034*Math.cos(j*.717)+r.b(-.049,.043)
   const pt=z=>f.p(x,.157,z),next=[pt(v-w),pt(v+w)]
   if(prev)f.b.quad(prev[0],prev[1],next[1],next[0],tint(tire,r.b(.96,1.039)),M.GRAVEL,[0,1,0])
   prev=next
   if(!l)continue
   if(r.b(0,1)<.211&&x< -372.622)tuft(f,x,.161,v+s*r.b(.72,1.042),.315,.166,green,r)
   if(l===2&&j%2===0){
    if(r.b(0,1)>.4)tuft(f,x,.156,c+r.b(-.266,.258),r.b(.084,.224),.104,0x887440,r)
    for(let i=0;i<3;i++){
     const d=r.b(.012,.039),z=v+r.b(-.677,.762)
     f.ball(x+r.b(-.411,.215),.159,z,d,r.pick(grit),M.PEBBLE,d*.483,d*.718,4)
    }
   }
  }
 }
}
function workshop(f,l,g){
 const q=f.sub(-369.713,-93.657,pi+.0031)
 const front=q.sub(0,-3.218,-pi/2)
 const w=6.447,d=9.13
 if(g)g.rect(q,0,-w/2,d,w,.045)
 else{
  q.box(0,1.253,-w/2,d,2.474,w,sand,M.VERTICAL_SIDING,15)
  gable(front.sub(0,d*.5),l,w,d,2.548,3.649,{
   c:0x77706a,side:sand,trim,base:2.461,over:.169,rake:.187,vent:true
  })
  sectional(q.sub(1.877,.094,0,.162),l,4.719,2.211,0x98a089,trim,7)
  cottageDoor(q,l,-3.492,.164,bark,.917,trim)
  postLight(q,l,-2.805,2.04)
  sash(q,l,-1.621,1.519,1.666,1.206,2,.417,trim)
  for(const s of [-1,1]){
   downpipe(q,l,s*4.424,2.397,.146,trim)
   sash(front.sub(0,d*.5),l,s*1.37,1.704,1.723,1.079,2,.617,trim)
  }
  if(l)for(let i=0;i<3;i++)q.flat(-2.711+i*2.579,.163,1.719,.016,3.428,0x867d6e,M.CONCRETE)
 }
 cart(f,l,g,-377.83,-99.045,0x394936,pi-.154,.152)
 cart(f,l,g,-378.47,-99.003,0x344b59,pi+.081,.149,true)
 fence(f,l,g,-384.311,-90.183,-374.946,-90.174,1.766,0x865a45,.144)
 fence(f,l,g,-364.97,-86.749,-364.977,-75.561,1.64,bark,.167)
 hedge(f,g,l,-382.505,-81.985,-365.614,-81.916,.724,1.183,.142)
 if(g)return
 const r=rng(59796)
 track(f,l,r)
 for(let i=0;i<9;i++){
  bush(f,r.b(-395.544,-383.257),.14,r.b(-99.771,-99.197),.481,
   r.b(.383,1.274),r.pick([green,0x617733,0x968c4d]),r,1)
 }
 // The single small red parasol just past the yellow cottage.
 f.pole(-379.257,-88.439,.14,2.372,.039,bark,M.PLANK,.038,6)
 f.pole(-379.257,-88.439,2.162,.521,1.252,rust,M.FABRIC,.077,8)
 f.pole(-379.257,-88.439,2.091,.079,1.253,0xcc896d,M.FABRIC,1.25,8,false)
 f.pole(-379.257,-88.439,.132,.662,.078,bark,M.METAL,.085,7,false)
 f.pole(-379.257,-88.439,.781,.067,.539,sand,M.PLANK,.535,12)
}
export const laneGarage=site(59796,(f,l)=>workshop(f,l),(f,g)=>{
 workshop(f,0,g)
 g.rect(f,-379.257,-88.439,1.025,1.015,.057)
},lane)
// Low cross-gabled house at the far corner of the lane. The smaller
// projecting bay consistently ends forward of the doorway beside it.
const front=f=>f.sub(-396.996,-107.742,pi/2+.016)
// Williams bends west along this yard. Follow the inside edge of
// the public walk so the grass cannot flash through the concrete.
garden.put(f,[-403.74,-112.04,-398.244,-112.04,-398.244,-103.51,-403.785,-103.51],
 .139,0x848740,M.GRASS)
garden.slab(-403.798,-397.474,-106.116,-104.765,0x948576,M.GRAVEL,.147)
garden.slab(-398.826,-396.672,-107.306,-104.471,0xb28972,M.BRICKWALK,.284)
function corner(f,l,g){
 const q=front(f)
 fence(f,l,g,-385.119,-104.58,-378.23,-104.674,1.582,0x846646,.132)
 hedge(f,g,l,-398.979,-104.131,-392.711,-104.113,.743,1.253,.144)
 hedge(f,g,l,-398.949,-110.428,-399.316,-106.677,.604,1.078,.142)
 if(g){
  g.rect(q,0,-5.479,6.844,10.915,.047)
  for(let x of [.969,3.231])g.rect(q,x,1.182,.158,.169,.043)
  g.rect(q,.188,-11.629,3.479,1.385,.06)
  return
 }
 const c=0xe2d8be,m=0x955d46,green=0x4e5b42
 q.box(0,1.429,-5.479,6.844,2.855,10.915,c,M.CLAP,15)
 q.box(.188,1.396,-11.64,3.479,2.793,1.412,c,M.CLAP,15)
 const b=q.sub(3.432,-3.663,-pi/2)
 gable(b,l,7.286,6.865,2.83,4.363,{c:m,side:c,trim,base:2.847,rake:.204,over:.338})
 // The ridge perpendicular to it steps down toward the east return.
 const back=q.sub(0,-10.939,pi)
 gable(back,l,6.841,7.277,2.881,4.278,{
  c:0x855b45,side:c,trim,back:false,base:2.849,rake:.349,over:.316
 })
 for(let x of [-1.843,1.629])sash(b,l,x,1.571,1.737,1.429,2,.451,trim,2)
 for(let x of [.969,3.231]){
  q.box(x,1.473,1.182,.132,2.536,.128,trim,M.PLANK)
  q.box(x,.672,1.182,.251,.878,.241,c,M.CLAP,15)
  q.box(x,1.132,1.182,.292,.067,.275,trim,M.PLANK,31)
 }
 q.box(3.258,.996,.626,.096,.078,1.123,trim,M.PLANK)
 if(l)for(let i=0;i<6;i++)q.box(3.261,.615,.14+i*.158,.047,.704,.049,trim,M.PLANK,15)
 q.box(2.143,2.698,.646,2.827,.172,1.612,trim,M.PLANK)
 facet(q,[.723,1.453,3.581,1.453,3.581,-.105,.723,-.105],(_,z)=>3.073-.166*z,m,M.SHAKE,.093,trim)
 cottageDoor(q,l,2.089,.287,green,.899,trim,.421)
 postLight(q,l,1.394,1.896)
 sash(q,l,-2.133,1.492,1.553,1.318,2,.47,trim)
 sash(q,l,-.281,1.488,1.497,1.42,2,.723,trim)
 for(let s of [-1,1])sash(q.sub(s*3.422,-9.124,-s*pi/2),l,0,1.847,1.476,1.165,2,.436,trim)
 sash(q.sub(0,-12.356,pi),l,0,1.877,1.431,1.224,2,.513,trim)
 q.box(-3.456,2.167,-2.486,.598,4.277,.944,rust,M.BRICK,15)
 q.box(-3.456,4.267,-2.486,.661,.129,.994,0xab755c,M.BRICK,31)
 stovepipe(q,l,.819,-8.28,3.753,.847,0x8b897d,true)
 const r=rng(44410)
 for(let i=0;i<8;i++)bush(f,r.b(-400.73,-399.3),.136,r.b(-107.814,-106.33),
  .428,r.b(.233,.678),r.pick([0x536638,0x697a44,0x99a052]),r,1)
}
export const laneGable=site(44410,(f,l)=>corner(f,l),(f,g)=>corner(f,0,g),garden)
// Hip-roofed return beside the east half of the lane. Its projecting
// wing and transverse ridge make the two ends different sizes.
const patio=apron()
patio.put(f,[-384.831,-104.386,-383.752,-115.486,-377.641,-115.4,-377.14,-104.223],.143,0x8a7955,M.SOIL)
patio.put(f,[-378.519,-105.467,-368.574,-105.443,-368.082,-104.134,-378.507,-104.108],.15,0xb19e86,M.GRAVEL)
patio.slab(-377.613,-372.146,-105.848,-104.356,0xae9c91,M.CONCRETE,.16)
patio.slab(-368.857,-364.836,-114.371,-104.319,0xb1a297,M.GRAVEL,.147)
patio.slab(-368.859,-366.608,-111.572,-109.023,0xb39272,M.BRICKWALK,.156)
function ridge(q,l){
 // The short ridge terminates against a lower transverse one at the
 // eastern stair projection. Keep the soffit continuous along the lane.
 const front=5.443,h=6.689,T=0xd5c9ad,c=0x80756c
 const x0=-4.768,x1=4.77,z0=-14.117,z1=.466
 const a=-.769,b=.529
 facet(q,[x0,z1,x1,z1,b,-3.328,a,-3.328],(_,z)=>front+(z1-z)*(h-front)/(z1+3.328),c,M.SHAKE,.113,T)
 facet(q,[x0,z0,x0,z1,a,-3.328,a,-10.108],x=>front+(x-x0)*(h-front)/(a-x0),c,M.SHAKE,.113,T)
 facet(q,[x0,z0,3.024,z0,a,-10.108],(_,z)=>front+(z-z0)*(h-front)/(-10.108-z0),c,M.SHAKE,.113,T)
 facet(q,[3.024,z0,3.024,-7.647,a,-6.157,a,-10.108],x=>front+(3.024-x)*(h-front)/(3.024-a),c,M.SHAKE,.113,T)
 facet(q,[x1,z1,x1,-7.647,b,-3.328],x=>front+(x1-x)*(h-front)/(x1-b),c,M.SHAKE,.113,T)
 facet(q,[x1,-7.647,3.024,-7.647,b,-3.328],(_,z)=>front+(z+7.647)*(h-front)/4.319,c,M.SHAKE,.127,T)
 const tilt=(front-h)/(3.024-a+1.49*(b-a)/2.829)
 facet(q,[3.024,-7.647,a,-6.157,b,-3.328],(x,z)=>h+tilt*((x-a)-(z+6.157)*(b-a)/2.829),c,M.SHAKE,.126,T)
 facet(q,[a,-6.157,a,-3.328,b,-3.328],()=>h,c,M.SHAKE,.122,T)
 q.box(a,h+.019,-6.719,.115,.055,6.893,tint(c,1.13),M.SHAKE,31)
 q.box(0,5.326,-3.52,9.526,.111,7.827,T,M.PLANK,32)
 q.box(-.81,5.318,-10.491,7.628,.108,6.907,T,M.PLANK,32)
 q.box(0,5.383,z1,9.563,.171,.116,T,M.PLANK,47)
 q.box(x0,5.384,-6.809,.088,.178,14.626,T,M.PLANK,47)
 q.box(-.872,5.392,z0,7.877,.154,.088,T,M.PLANK,47)
 q.box(x1,5.388,-3.594,.094,.164,8.13,T,M.PLANK,47)
 q.box(3.024,5.389,-10.831,.091,.145,6.554,T,M.PLANK,47)
 if(l)for(let [x,z,X,Z]of [[x0,z1,a,-3.328],[x1,z1,b,-3.328],[x0,z0,a,-10.108],[3.024,z0,a,-10.108]]){
  q.beam([x,front+.035,z],[X,h+.036,Z],.067,.077,T,M.SHAKE)
 }
}
function laneReturn(f,l,g){
 const q=f.sub(-373.268,-105.473,-.002)
 if(g){
  g.rect(q,0,-3.652,8.833,7.337,.044)
  g.rect(q,-.857,-10.529,7.117,6.447,.044)
 }else{
  const c=0xc7beac,ginger=0x735946
  q.box(0,2.692,-3.652,8.833,5.379,7.337,c,M.STUCCO,15)
  q.box(-.861,2.692,-10.531,7.111,5.379,6.418,c,M.STUCCO,14)
  ridge(q,l)
  sectional(q.sub(-1.85,.102,0,.152),l,4.553,2.29,0x948572,0x655544,7)
  postLight(q,l,.756,2.18)
  sash(q,l,2.664,1.453,1.68,1.475,2,.526,trim)
  for(let x of [-2.673,-.027,2.675])sash(q,l,x,4.007,1.682,1.378,2,.318,trim)
  for(let s of [-1,1])downpipe(q,l,s*4.242,5.346,.129,trim)
  const r=q.sub(4.419,-3.658,-pi/2)
  cottageDoor(r,l,.969,.171,ginger,.984,trim,.331)
  postLight(r,l,.246,1.964)
  for(let x of [-1.698,1.694])sash(r,l,x,4.019,1.373,1.41,1,.395,trim)
  sash(r,l,-1.638,1.634,1.283,1.315,2,.404,trim)
  const w=q.sub(-4.423,-6.815,pi/2)
  for(let x of [-4.652,-1.708,3.924]){
   sash(w,l,x,1.651,1.994,1.421,3,.714,trim)
   sash(w,l,x,4.157,1.737,1.22,2,.36,trim)
  }
  const b=q.sub(-.86,-13.744,pi)
  for(let x of [-1.542,1.801])for(let y of [1.633,4.037])sash(b,l,x,y,1.52,1.287,2,.497,trim)
  stovepipe(q,l,.329,-8.397,6.013,1.118,0x938d7f,true)
 }
 fence(f,l,g,-378.198,-104.762,-378.328,-119.134,1.718,bark,.138)
 fence(f,l,g,-368.131,-119.207,-365.313,-119.156,1.812,bark,.158)
 hedge(f,g,l,-383.784,-104.913,-383.302,-112.399,1.028,1.914,.139)
}
export const laneHip=site(44382,(f,l)=>laneReturn(f,l),(f,g)=>laneReturn(f,0,g),patio)
