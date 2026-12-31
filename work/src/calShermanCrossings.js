// Sherman at Ash and Birch, in the California Avenue street frame.
// These footprints change width across the junction. A single repeated
// crossing would paint the noses of the planted islands on Birch.
import {pi,M} from './palette.js'
import {ash} from './calAshPlan.js'
import {span} from './willowApproachCraft.js'

const half=pi/2,white=0xebe6d6,yellow=0xdfb541
// Each post faces its approach. The last two values locate the pavement
// word, independent of the distance from the pole to the flared curb.
export const shermanStops=[
 {
  road:'Ash Street',corners:[[-7.788,100.810],[6.880,99.559],[4.576,115.006],[-5.266,114.060]],
  posts:[[-7.344,96.2,pi,-3.274,94.671],[10.459,100.034,-half,12.819,103.94],
   [4.62,118.191,0,1.649,120.79],[-10.399,113.865,half,-13.224,109.852]],
  // The north arm has a short limit line only, beside the hydrant.
  paint:[[-6.61,98.12,-.446,98.12],
   [5.736,100.63,5.736,113.735],[8.933,100.947,8.933,113.013],
   [-5.132,113.9,5.412,113.93],[-4.269,117.13,3.452,117.14],
   [-6.04,101.87,-6.04,113.081],[-9.37,101.84,-9.37,112.823]],
  center:[[9.232,107.169,28.313,107.159]]
 },
 {
  road:'Birch Street',corners:[[104.216,99.166],[124.054,100.417],[124.265,113.277],[105.767,115.186]],
  posts:[[104.916,95.786,pi,111.923,92.152],[126.936,101.81,-half,129.418,105.505],
   [123.861,117.762,0,117.722,120.764],[102.318,114.156,half,99.667,110.419]],
  paint:[[105.96,95.93,114.07,95.99],[115.524,96.001,122.471,96.06],
   [104.427,99.29,123.201,99.41],
   [120.86,101.216,120.86,113.096],[124.18,100.891,124.18,113.006],
   [105.781,113.584,123.451,113.29],
   [106.951,116.87,113.782,116.773],[115.651,116.747,122.491,116.65],
   [103.35,100.33,103.35,113.373],[106.7,100.036,106.7,115.963]],
  center:[[124.54,107.284,137.131,107.311],[93.315,107.166,103.02,107.174]]
 }
]
export function shermanAt(arms){
 if(!arms.some(a=>a[0]==='Sherman Avenue'))return
 return shermanStops.find(plan=>arms.some(a=>a[0]===plan.road))
}
export function shermanPaint(b,plan,l,stopWord){
 const f=ash(b)
 for(const row of plan.paint){
  const q=span(f,...row)
  q.flat(0,.026,0,q.len,.262,white,M.WHITELINE)
 }
 for(const row of plan.center){
  const q=span(f,...row)
  for(const z of [-.11,.11])q.flat(0,.017,z,q.len,.115,yellow,M.WHITELINE)
 }
 if(l)for(const [,,a,u,v]of plan.posts)
  f.sub(u,v,a).flat(0,.036,0,2.521,2.436,white,M.SIGN,stopWord())
}
export function shermanPosts(nav,plan,draw,post){
 const f=ash(null)
 for(const [i,[u,v,a]]of plan.posts.entries()){
  const q=f.sub(u,v,a),cross=i%2?'Sherman Avenue':plan.road
  q.y=nav.height(q.x,q.z)
  nav.disc(q.x,q.z,.079)
  draw(post,q,{cross,name:i%2?plan.road:'Sherman Avenue',all:true,stop:true},1.556)
 }
}
