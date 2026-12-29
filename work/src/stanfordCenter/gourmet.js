import {M,pi,rng} from '../palette.js'
import {site} from '../stanfordMall/axis.js'
import {streetItem,slat} from '../stanfordMall/walk.js'
import {dish,bed,cube} from '../stanfordMall/pavers.js'
import {blades} from '../stanfordMall/flowers.js'
import {install,block} from './structures.js'
import {passageArt} from './passageArt.js'

const y=.146,P=pi/2,F=site(null,y)
const amber=0xcfac7e,stone=0xa6a297,steel=0x43464c,bronze=0x675d49
function streetPaint(f,k,l){
 const w=7.074
 f.box(0,3.442,-.118,w,6.891,.253,amber,M.STUCCO)
 f.front(0,3.242,.027,w,6.228,0xf3e1c9,M.SIGN,passageArt(k))
 f.box(0,.072,.041,w,.153,.203,stone,M.STONE)
 f.box(0,6.481,.042,w,.231,.255,stone,M.STUCCO)
 f.box(0,6.671,.152,w,.168,.178,amber,M.LIMESTONE)
 if(l){
  f.box(0,6.528,.218,w,.024,.035,bronze,M.METAL)
  for(let a of [-1.846,1.847]){
   f.beam([a,6.873,-.01],[a,6.622,.574],.041,.044,steel,M.METAL)
   f.box(a,6.621,.568,.382,.108,.181,steel,M.METAL)
   f.box(a,6.553,.566,.327,.036,.147,0xffdaac,M.GLOW)
  }
 }
}
function arbor(f,a,l){
 const R=rng(a)
 f.pole(0,0,.004,.043,.927,stone,M.AGGREGATE,.927,22)
 f.pole(0,0,.047,.023,.839,0x4c4031,M.SOIL,.834,22)
 if(!l)return
 for(let j=0;j<25;j++){
  let p=f.sub(0,0,j*pi*2/25)
  p.box(.546,.075,0,.542,.021,.017,bronze,M.METAL)
  blades(p,.337,.079,.052,.146,R.b(.098,.317),R.pick([0x778345,0xa08236,0x978945]),R,6)
 }
}
export function gourmetAlley(plan){
 // The mural spans the service wall from the LV corner to the produce
 // market. The real wall has a closed utility bay behind its middle.
 const a=F.sub(-252.002,-.274,-P)
 for(let i=0;i<5;i++)install(plan,a.sub((i+.5)*7.074,0),streetPaint,i,3.811)
 block(plan,a.sub(17.694,-.104),35.372,.291)
 const gap=F.sub(-254.162,-16.612)
 install(plan,gap,(p,_,l)=>{
  p.box(0,3.921,0,4.289,7.876,6.47,0xcdad88,M.STUCCO)
  p.box(0,7.84,0,4.328,.089,6.49,stone,M.METAL)
 },null,4.381)
 block(plan,gap,4.272,6.436)
 plan.envelope([[-252.018,-13.38],[-256.331,-13.38],[-256.331,-19.838],[-252.018,-19.838]])
 // The survey alternates three tree crowns with lower beds.
 for(let [x,z,k,h,r]of [[-249.71,-22.198,14,5.708,1.881],[-249.636,-10.471,8,7.273,1.82],[-249.418,1.56,14,6.47,1.983]]){
  plan.tree(x,z,k,h,r,.168)
  install(plan,F.sub(x,z),arbor,153*x-z,1.085)
 }
 for(let [z,k]of [[-16.251,1],[-5.169,30],[8.77,1]]){
  bed(plan,-249.508,z,2.736,1.692,z< -9?4:1,-P,k,y)
 }
 for(let z of [-31.257,-25.781,-19.645,-12.989,-7.974,-1.048,4.833,11.678])
  dish(plan,-249.667,z,-P,4.134,y)
 for(let x of [-250.74,-248.362,-245.842])slat(plan,[x,-35.617],[x,13.176],.071,.154,stone,M.STONE)
 for(let z of [-35.557,-32.157,-25.262,-19.687,-13.86,-7.746,-1.88,4.981,11.033])
  slat(plan,[-251.912,z],[-244.135,z],.064,.152,0x9d9587,M.STONE)
 for(let [x,z,k]of [[-250.436,-33.693,2],[-249.976,-27.451,3],[-249.517,12.148,1]])cube(plan,x,z,k,1.072,y)
 for(let [x,z,r,t]of [[-251.438,-29.793,-P,'bin'],[-245.331,-24.837,P,'urn'],[-250.941,6.852,.017,'bin']])streetItem(plan,x,z,r,t,2,y)
 for(let [x,z,a,k]of [[-251.147,-16.922,2.912,31],[-251.146,-16.096,2.88,26],[-250.667,-32.134,1.423,25],[-250.65,-31.39,-1.915,34],[-246.408,-30.436,.35,26],[-245.431,-30.015,-.645,30],[-250.671,-3.079,1.537,24],[-248.615,5.952,.233,28]])plan.stand(F.sub(x,z,a),k)
 for(let row of [
  [-247.136,14.874,-248.292,-31.447,.279,13.164],
  [-247.345,-30.142,-246.901,13.34,.217,14.266],
  [-250.918,-24.037,-250.935,4.019,.113,12.839],
  [-251.46,-40.845,-260.83,-41.52,.23,12.659],
  [-256.257,-42.216,-279.835,-39.237,.257,12.625]
 ])plan.stroll(...row)
}
