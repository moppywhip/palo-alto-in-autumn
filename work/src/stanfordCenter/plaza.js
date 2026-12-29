// The Plaza turns through 45 degrees at the apple pavilion. Surveyed
// openings through the lawn connect the arcades outside Neiman Marcus,
// the Azmoor passage and the west vault at Macy’s.
import {M,pi,rng} from '../palette.js'
import {angle} from '../stanfordMall/axis.js'
import {slat,streetItem,border} from '../stanfordMall/walk.js'
import {bed,dish,splines} from '../stanfordMall/pavers.js'
import {outdoor,diningTable,cup} from '../stanfordMall/table.js'
import {blades} from '../stanfordMall/flowers.js'
import {appleFrame,survey} from './anchors.js'
import {pavement,install} from './structures.js'
const ap=appleFrame(null,.146),facing=ap.a-angle
const pt=(x,z)=>survey(ap,x,z)
const trim=0x9b9081,granite=0xd7d1c4
const L=0x768345
function lawn(plan,p,grass=L){
 plan.surface(p,.155,M.GRASS,grass,0)
 plan.rim(p,.154,.143,trim)
 splines(plan,p.concat([p[0]]),.139,.161,granite,M.STONE)
}
function courtSurface(plan){
 // Adjacent surfaces share rim coordinates. Give each crossing a
 // continuous step-free strip, right through to Clarion Court.
 const outline=[pt(-25.847,-57.736),pt(-24.705,-58.846),pt(-22.884,-59.244),pt(46.324,-59.244),pt(47.317,-58.454),
  pt(48.966,-57.368),pt(55.764,-57.132),pt(59.232,-57.223),pt(61.011,-58.078),
  pt(63.264,-58.895),pt(67.988,-58.895),pt(71.163,-57.222),pt(75.329,-56.794),[-289.273,-37.432],[-250.443,-37.432],[-250.443,10.88],[-270.21,10.88],[-269.875,60.921],[-263.761,61.147],[-262.251,116.673],[-261.964,120.66],[-314.173,120.66],[-320.514,114.668],[-327.024,119.322],[-350.187,119.322],[-350.187,47.831],pt(-25.851,-44.078)]
 pavement(plan,outline,0xcac1b0,.146,M.AGGREGATE)
 // Free-standing quadrangle of green opposite the pavilion. Paths
 // cut through diagonally, with a narrow east-west crossing near the tip.
 lawn(plan,[[-320.073,76.646],[-311.435,76.439],[-307.213,82.436],[-313.372,82.514]])
 lawn(plan,[[-321.647,78.037],[-316.556,83.572],[-326.996,83.562]])
 lawn(plan,[[-327.31,86.518],[-312.843,86.599],[-312.037,88.379],[-318.139,94.241]])
 lawn(plan,[[-321.122,96.129],[-329.04,88.647],[-329.144,95.447],[-325.721,99.015]])
 lawn(plan,[[-324.333,100.264],[-318.296,96.273],[-321.246,103.685]])
 lawn(plan,[[-306.328,79.646],[-308.522,73.951],[-304.339,68.93],[-299.29,72.274]])
 lawn(plan,[pt(19.664,4.317),pt(24.499,4.317),pt(24.446,14.156),pt(19.664,14.156)],0x738044)
 lawn(plan,[pt(26.324,3.817),pt(30.205,13.998),pt(26.262,14.165)])
 lawn(plan,[pt(28.733,3.289),pt(32.39,3.289),pt(32.39,14.989)],0x627838)
 lawn(plan,[pt(32.588,3.289),pt(36.256,3.289),pt(36.256,11.482),pt(32.588,14.989)],0x637439)
 lawn(plan,[pt(38.335,3.186),pt(44.443,3.186),pt(38.335,9.472)],0x69783f)
 // Dark bands of aggregate either side of the open center line.
 for(let s of [-1,1]){
  slat(plan,pt(-17.554,12.827+s*1.211),pt(17.734,12.827+s*1.211),.097,.154,trim,M.STONE)
  slat(plan,pt(21.536+s,-8.909),pt(21.536+s,-.328),.097,.154,trim,M.STONE)
 }
 for(let j=0;j<10;j++){
  const a=pt(-19.04+j*3.812,9.575),b=pt(-16.404+j*3.812,15.669)
  slat(plan,a,b,.021,.153,0x797769,M.METAL)
 }
 const paths=[
  [[-339.336,113.427],[-327,99.087],[-319.2,91.685],[-312.215,84.857],[-308.643,81.391],[-298.593,71.264]],
  [[-329.6,75.706],[-322.598,75.528],[-311.606,75.145]],
  [[-331.825,85.019],[-307.728,84.904]],
  [[-329.614,85.208],[-318.188,95.806],[-318.238,105.672]]
 ]
 for(let p of paths)splines(plan,p,.146,.157,granite,M.LIMESTONE)
}
function cafe(plan){
 // Sixteen café seats on each side, inset behind the long planters.
 const seats=[[22,23],[0,0],[0,38],[33,0],[0,0],[29,31],[0,0],[0,30]]
 for(let s of [-1,1])for(let i=0;i<8;i++){
  const x=s*(6.364+1.121*i),z=4.179
  const p=ap.sub(x,z,0,.016),a=seats[(i+(s+1)*2)%8]
  const table=(f,l,plan)=>diningTable(f,l,plan,.729,a,0,outdoor,true,(q,l,_,used)=>{
   if(used&&l)cup(q,0,0,i%3===1)
  })
  table(p,0,plan)
  install(plan,p,(f,_,l)=>table(f,l,null),null,1.294)
 }
}
function treeGuard(q,seed,l){
 q.pole(0,0,.003,.03,.995,0x97988a,M.STONE,.993,21)
 q.pole(0,0,.034,.024,.847,0x3d382e,M.SOIL,.853,21)
 if(!l)return
 const R=rng(seed)
 for(let k=0;k<23;k++){
  let p=q.sub(0,0,k*.27319)
  p.box(.55,.063,0,.513,.041,.028,0x665c50,M.METAL)
  if(k%3===1)blades(p,.258,.075,0,.146,R.b(.133,.262),0x72744a,R,6)
 }
}
function canopy(plan){
 for(let [x,z,k,h,r]of [
  [-17.391,12.914,5,6.62,2.027],[-10.511,12.547,5,6.591,1.926],[-3.667,12.688,5,6.982,2.226],
  [3.294,12.825,5,7.235,2.197],[10.199,12.723,5,6.643,2.226],[17.371,12.905,5,6.918,2.046],
  [-22.483,2.298,10,6.893,2.343],[-33.438,21.544,5,6.477,1.831],[-27.541,20.299,5,5.419,1.872],
  [22.121,10.494,10,7.791,2.612],
  [34.162,5.997,14,4.638,1.567],[34.289,12.171,14,4.514,1.144],[40.929,5.773,14,4.531,1.488]
 ]){
  const [X,Z]=pt(x,z)
  plan.tree(X,Z,k,h,r,.146)
  install(plan,ap.sub(x,z),treeGuard,h*148,1.124)
 }
 for(let [x,z]of [[-13.727,12.647],[-6.839,12.656],[-.071,12.773],[6.816,12.801],[13.695,12.761],[-39.442,10.412],[-31.613,5.031],[21.613,21.907],[24.206,-1.928],[28.278,1.997],[34.441,2.049],[37.394,-5.916],[40.369,1.978],[40.393,11.079]])
  dish(plan,...pt(x,z),facing,4.57,.146)
 for(let [j,x]of [28.543,34.898,40.394,46.471].entries()){
  bed(plan,...pt(x,-2.724),3.926,3.213,j%3,facing,j===1?31:1,.146)
  plan.tree(...pt(x,-2.719),14,[5.162,4.392,4.113,5.562][j],1.537,.163)
 }
}
function beds(plan){
 for(let [a,b,t,s]of [
  [[-315.794,106.038],[-307.139,97.906],1.232,0],
  [[-317.116,103.351],[-317.124,98.563],1.054,3],
  [[-329.221,91.089],[-327.363,77.577],1.481,1],
  [[-332.863,103.77],[-338.615,110.263],1.717,2],
  [[-315.833,92.386],[-310.54,87.518],.952,3],
  [pt(29.47,4.67),pt(32.131,11.763),.81,1],
  [pt(20.691,4.898),pt(23.443,4.898),.971,3],
  [pt(32.978,3.915),pt(35.769,3.889),.816,2]
 ])border(plan,a,b,t,s,.161,.446)
 for(let [x,z,k,a,r]of [
  [-327.109,72.496,'bench',pi*.5,2.537],[-326.621,79.052,'bench',pi*.5,2.2],
  [-313.064,93.188,'bench',pi*.75,2.24],[-332.271,105.367,'basket',0,0],
  [-319.766,101.978,'bin',0,0],[-324.306,107.634,'basket',0,0]
 ])streetItem(plan,x,z,a,k,r,.146)
 for(let x of [18.951,20.986])bed(plan,...pt(x,18.953),1.883,1.691,1,facing+pi,1,.146)
 for(let [x,z,k,h,r]of [[-326.61,91.357,5,7.6,2.24],[-331.284,102.969,1,6.164,1.842],[-335.993,107.09,1,6.72,2.307],[-340.433,111.777,1,7.471,2.023]])
  plan.tree(x,z,k,h,r,.158)
}
function paths(plan){
 for(let [a,b,r,k]of [
  [pt(-18.45,9.812),pt(20.22,9.812),.374,8.616],
  [pt(19.934,-7.845),pt(19.931,5.317),.318,8.797],
  [pt(23.474,.603),pt(49.216,.602),.281,9.417],
  [[-338.4,114.161],[-327.317,102.157],.514,7.432],
  [[-325.178,100.572],[-300.107,74.617],.318,7.473],
  [[-298.117,73.311],[-282.628,57.672],.441,8.962],
  [pt(21.037,15.813),[-266.618,49.571],.437,6.872]
 ])plan.stroll(...a,...b,r,k)
 for(let [x,z,a,k]of [[5.018,10.736,2.437,25],[5.43,11.705,-1.937,33],[-3.043,9.134,.521,38],[-13.276,5.838,-.618,27],[23.226,.211,-2.032,26],[37.218,.436,1.014,30]])plan.stand(ap.sub(x,z,a),k)
}
export function plaza(plan){
 courtSurface(plan)
 canopy(plan)
 beds(plan)
 cafe(plan)
 paths(plan)
}
