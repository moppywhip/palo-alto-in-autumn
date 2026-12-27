// Ground detail and social spaces at Paly. Everything uses the same
// campus frame as the site plan, including paths and seated actors.
import {campus,schoolPoint,schoolPoly,schoolRect} from './schoolFrame.js'
import {Frame,segment} from './mesh.js'
import {M,pi,TAU,cos,sin,abs,hypot,rng,min,max,tint,round} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {greens,bush,tuft,bed} from './garden.js'
import {strapLeaves} from './straps.js'
import {lantern,bench,bin,hoop,cycle} from './props.js'
import {pitched} from './clay.js'
const stone=0xc6baa6,oak=0x795030,deep=0x215443,copper=0x604435,iron=0x43493c
const planters=[
 [-66.761,-63.839,0,3.53,1.38,1],[-75.914,-63.637,0,3.521,1.41,1],[-84.921,-62.718,-.027,3.67,1.417,1],
 [-81.803,-50.412,-.004,13.579,16.068,2],[-50.226,-55.829,0,6.398,2.611,1],
 [-50.713,-38.69,0,5.276,1.862,1],[-57.588,-37.693,-.247,6.98,1.607,0],
 [-23.273,-35.751,0,6.26,1.228,0],[-21.213,-31.304,-.161,5.618,1.244,0],
 [-7.796,-36.389,-.278,3.513,1.477,0],
 [-114.167,-40.91,0,2.82,1.245,1],[-118.414,-40.686,0,5.664,1.259,1]
]
const lamps=[[-127.853,-38.634,1],[-97.568,-40.63,0],[-91.139,-43.429,0],[-57.038,-19.331,1],[-59.019,-36.483,0],[-17.995,-61.965,0],[23.884,-70.244,0],[38.716,-32.52,0],[-31.642,-108.801,0],[45.106,-111.134,0],[56.514,-110.795,0]]
const recycling=[[-88.934,-49.471,-pi/2],[-57.801,-40.593,-.128],[-7.955,-60.712,-.181],[-15.377,-68.386,.087],[24.792,-62.333,.02],[33.561,-27.911,.392],[-53.514,-110.802,-.022],[25.453,-107.597,.041],[70.241,-60.837,pi/2]]
const tables=[[-11.665,-73.815,-.332],[-14.548,-74.26,.783],[-12.92,-78.716,.091],[-19.511,-81.095,.006],[-21.42,-73.737,-.617],[-15.978,-72.013,.038],
 [-18.471,-75.23,-.117],[-10.93,-83.412,.461],[31.726,-67.796,.092],[26.441,-30.559,.031],[33.217,-31.704,.237],[46.223,-28.251,-.393],
 [-24.021,-26.71,.165],[-30.772,-26.129,-.233],[31.589,-34.181,-.049],[-5.917,-103.834,-.306],[14.569,-105.151,.291]]
const shortBenches=[[-68.639,-39.716,-.316],[-57.008,-57.381,pi*.5],[-24.16,-62.821,-pi/2],[25.289,-38.675,pi/2],[24.281,-54.616,pi/2],[61.107,-69.715,0],[-25.946,-90.582,-pi/2],[57.83,-31.651,.179]]
const redWall=[[-44.086,-55.261,-34.117,-56.044],[-34.117,-56.044,-32.893,-54.944],
 [-47.24,-56.838,-43.628,-56.836],[-43.619,-56.836,-42.411,-54.624],[-41.661,-56.829,-39.912,-56.888]]
function flowerbed(q,d,l){
 const [x,z,a,w,h,style]=d,R=rng(6807+x*71+z)
 let high=style===0?.278:style===1?.593:.559
 const soil=.21
 if(style===2)q.flat(0,soil,0,w,h,0x7d5c43,M.SOIL)
 else q.box(0,soil*.69,0,w,soil*1.27,h,0x704e37,M.SOIL)
 for(let s of [-1,1]){
  q.box(0,high*.51,s*h/2,w+.284,high,.279,stone,M.CONCRETE,31)
  q.box(s*w/2,high*.515,-.002,.279,high,h,stone,M.CONCRETE,31)
  if(l&&style){
   q.box(0,high+.037,s*h/2,w+.342,.069,.363,0xd5c7b4,M.CONCRETE)
   q.box(s*w/2,high+.037,0,.337,.069,h-.335,0xd5c7b4,M.CONCRETE)
  }
 }
 if(!l||style===1&&w<4.6)return
 for(let j=0;j<w-1;j++){
  let t=-w*.5+j+.59,d=h>4?h/2-.733:R.b(-.298,.298)
  let height=R.b(.294,.689)
  if(l>1&&j%3===0)strapLeaves(q,t,soil+.07,d,.996,height+.139,greens[j%8],R)
  else bush(q,t,soil+.007,d,.506,height,greens[j%7],R,l)
 }
 if(style===2&&l>1){
  for(let j=0;j<75;j++){
   let x=R.b(.34,w-.36)-w/2,z=R.b(.61,h-.52)-h/2
   tuft(q,x,soil,z,R.b(.22,.5),R.b(.194,.51),greens[R()*7|0],R)
  }
 }
}
function campusBin(q,index,l){
 let c=[0x376b56,0x366989,0x3c3d3c][index]
 q.box(0,.488,0,.521,.844,.497,c,M.METAL)
 q.box(0,.92,0,.546,.073,.553,tint(c,.892),M.METAL)
 q.box(0,.927,.122,.377,.092,.194,0x242627)
 if(!l)return
 q.box(0,.027,-.061,.478,.106,.377,0x25292a,M.METAL)
 q.box(0,1.083,-.235,.533,.324,.066,c,M.METAL)
 q.box(0,.663,.259,.362,.248,.037,0xeee5cf,M.METAL)
 sign(q,0,.667,.28,.331,.094,['COMPOST','RECYCLE','LANDFILL'][index],c,'Narrow',700)
 for(let s of [-1,1])q.pipe([.199*s,.095,-.182],[.29*s,.095,-.182],.109,0x232927,M.MATTE)
}
function table(q,i,l){
 let c=i%3===0?0xb1a287:0xa7a18b,bar=0x555b51
 q.pole(0,0,0,.687,.091,bar,M.METAL,.091,8)
 q.pole(0,0,.686,.088,.723,c,M.METAL,.723,8)
 for(let k=0;k<4;k++){
  let f=q.sub(0,0,k*pi/2)
  f.beam([0,.147,.047],[0,.188,.984],.071,.077,bar,M.METAL)
  for(let s of [-1,1])f.beam([0,.185,.896],[s*.278,.392,.96],.061,.068,bar,M.METAL)
  f.box(0,.436,.971,.918,.078,.402,c,M.METAL)
  if(l>1){
   for(let j=0;j<7;j++)f.box(0,.475,.791+.056*j,.917,.008,.017,0x7a7567,M.METAL,16)
   f.pole(0,.974,.011,.202,.052,bar,M.METAL)
   for(let j=0;j<4;j++){
    let z=j*.179,d=Math.sqrt(.68**2-z*z)
    f.box(0,.774,z-.039,d*2,.004,.009,0x716e5d,M.METAL)
   }
  }
 }
 if(l>1&&i%4!==1){
  const t=q.sub(.161,.338,i*.981)
  t.box(0,.787,0,.309,.029,.218,i%2?0x385228:0x58565f,M.FABRIC)
  t.box(.011,.804,0,.282,.008,.21,0xf4e8d6,M.FABRIC)
  t.pole(.271,.166,.775,.229,.046,i%2?0x81372e:0x448283,M.METAL)
  t.pole(.271,.166,1.004,.048,.032,0x363a35,M.METAL)
 }
}

const cycleBanks=[[-19.119,-85.886,.034,3],[-13.165,-85.646,-.018,3],[-65.868,-172.381,pi*.5,4],[96.521,-74.824,-pi/2,5],[105.616,-72.281,-pi/2,6],[116.821,-73.254,0,7],[125.386,-76.728,.113,6],[134.957,-72.219,0,5],[-140.257,-102.581,.425,4]]
const benchHeights=new Map()
export function schoolLife(world,insert){
 const g=world.nav,f=campus(null)
 // Assign every piece by location, so the interior of the campus
 // can be streamed independently from the entrance on El Camino.
 function add(q,l,extra=0){insert(q.x,q.z,(b,r,level)=>l(new Frame(b,q.x,q.z,q.a,q.y),level),null,extra)}
 function at(x,z,a=0){
  let q=f.sub(x,z,a);q.y=g.height(q.x,q.z);return q
 }
 for(let d of planters){
  let [x,z,a,w,h,style]=d,q=f.sub(x,z,a)
  add(q,(q,l)=>flowerbed(q,d,l))
  if(style)g.rect(q,0,0,w+.311,h+.334,.048)
 }
 for(let [x,z,a] of lamps){
  const q=at(x,z)
  g.disc(q.x,q.z,.151)
  add(q,(q,l)=>lantern(q,l,!!a,3.867))
  world.light.add(q.x,q.z,5.91,.81)
 }
 for(let [x,z,a] of recycling){
  let q=at(x,z,a)
  g.rect(q,0,0,1.881,.557,.033)
  add(q,(q,l)=>{for(let j=0;j<3;j++)campusBin(q.sub((j-1)*.622,0),j,l)})
 }
 for(let [i,[x,z,a]] of tables.entries()){
  let q=at(x,z,a)
  add(q,(q,l)=>table(q,i,l))
  g.disc(q.x,q.z,1.001)
  benchHeights.set(i,q.y)
 }
 for(let [x,z,a] of shortBenches){
  let q=at(x,z,a)
  g.rect(q,0,0,1.914,.672,.043)
  add(q,(q,l)=>bench(q,1.93,l,0x875538,0x3f4941))
 }
 for(let [x,z,a,n] of cycleBanks){
  let q=at(x,z,a)
  g.rect(q,0,0,n*.94,1.792,.051)
  add(q,(q,l)=>{
   if(!l)return
   let r=rng(q.x+q.z*3)
   for(let i=0;i<n;i++){
    let t=q.sub((i-(n-1)*.5)*.94,0,pi/2)
    const c=r.pick([0x8d3933,0x876439,0x414445,0x3c584e,0x273038,0x4b7a7a,0x3b5372,0x692827,0xb5a484])
    if(l===2)hoop(t,l,r()<.838?c:0)
    else t.ring(0,.466,0,.376,.356,.026,0x898984,M.METAL,9,0,pi)
   }
  })
 }
 for(let [x,z,X,Z] of redWall){
  let q=segment(null,...schoolPoint(x,z),...schoolPoint(X,Z))
  g.wall(...schoolPoint(x,z),...schoolPoint(X,Z),.087)
  add(q,(t,l)=>{
   let w=q.len
   t.box(0,1.282,0,w,2.331,.117,0x7e3528,M.PLANK)
   t.box(0,2.454,0,w,.081,.17,0x873628,M.PLANK)
   if(l)for(let j=.079;j<w;j+=.098)t.box(j-w/2,1.505,0,.089,2.736,.14,j%1>.5?0x8f3924:0x873426,M.PLANK)
   for(let j=0;j<w;j+=1.981)t.box(j-w/2,1.516,0,.149,2.741,.19,0x683022,M.PLANK)
  })
 }
 let paving=[
  [-100.481,-65.886,-28.67,-66.49,-22.801,-58.021,-49.127,-59.718,-53.416,-56.051,
   -53.006,-40.199,-57.481,-38.214,-65.958,-39.661,-75.069,-41.329,-92.23,-40.236,-100.312,-41.814],
  [-47.883,-34.256,-42.616,-34.084,-48.456,-30.891,-53.302,-32.212]
 ]
 for(let p of paving){
  let [x,z,X,Z]=p.reduce((a,v,i)=>{
   let k=i%2
   a[k]=min(a[k],v);a[k+2]=max(a[k+2],v);return a
  },[1000,1000,-1000,-1000])
  insert(...schoolPoint((x+X)/2,(z+Z)/2),(b,k)=>b.poly([k],.151,0xaaa698,M.HERRINGBONE),schoolPoly(p),hypot(X-x,Z-z)/2)
 }
 // Separated red and blue refuse gates and the tall backstage flue.
 const t=f.sub(-46.993,-55.232)
 g.rect(t,-.613,0,1.011,1.093,.059)
 add(t,(q,l)=>{
  q.box(-.613,5.887,0,.934,11.702,.71,0xe6d0b0,M.STUCCO)
  q.box(-.613,11.615,0,1.096,.287,.896,0xf5e4c7,M.STUCCO)
  q.box(-.613,11.841,0,.731,.148,.653,0xa89681,M.METAL)
  for(let j=0;j<4;j++){
   let x=1.1+j*1.339
   q.box(x,1.038,-.87,1.248,1.783,.913,0x455047,M.METAL)
   q.box(x,1.941,-.87,1.288,.173,.965,0x313f3b,M.METAL)
  }
 })
}
export function schoolPeople(dine,stand){
 const f=campus(null),r=rng(572022),looks=[20,21,22,23,25,27,28,29,30,32,33,34]
 for(let [i,[x,z,a]] of tables.entries()){
  let q=f.sub(x,z,a,benchHeights.get(i)??.139)
  if(i===2||i===6||i===11||i===13||i===15)continue
  for(let k=0;k<4;k++)if((k===0&&i%3)||r()<.382)dine(q.sub(0,0,k*pi/2).sub(0,.982,pi),r.pick(looks))
 }
 for(let [x,z,a] of shortBenches)if(r()>.523)dine(f.sub(x,z,a,.139),r.pick(looks))
 for(let [x,z,a] of [[-97.798,-53.214,2.61],[-96.743,-53.411,2.78],[-76.911,-59.17,1.62],[-76.814,-57.861,-1.58],[-52.546,-44.628,.371],[-52.419,-43.73,-.513],
  [-21.965,-63.331,.074],[-20.88,-62.982,-2.894],[-4.196,-64.886,.114],[-2.807,-65.006,2.617],
  [20.901,-56.843,-.111],[22.233,-57.012,2.88],[22.054,-56.073,-2.17],
  [12.351,-25.642,1.22],[13.471,-25.707,1.77],[25.788,-83.111,.381],[26.931,-82.314,-2.124],
  [-55.725,-100.481,.067],[-54.61,-100.674,2.962],[67.664,-73.251,-.58],[68.689,-73.938,2.443]])stand(f.sub(x,z,a),r.pick(looks))
}
export function schoolStrolls(add){
 for(let [x,z,X,Z] of [
  [-96.831,-44.334,-96.812,-62.301],[-94.113,-60.721,-51.292,-60.125],[-62.611,-58.121,-62.473,-39.714],[-55.582,-60.726,-2.001,-61.149],
  [-36.523,-33.574,-9.663,-33.977],[-5.674,-61.054,-5.389,-35.471],[.882,-65.793,59.629,-66.411],[24.718,-68.069,24.286,-103.298],
  [-19.654,-109.403,19.715,-109.475],[23.541,-108.561,86.432,-109.419],[-96.337,-110.103,-26.778,-110.427],[-19.643,-201.557,-18.852,-106.86],
  [-27.377,-63.914,-26.447,-99.187],[68.777,-68.423,115.301,-68.543],[141.48,-104.548,142.434,-28.539],
  [78.233,-14.714,133.466,-15.672],[-45.781,-61.942,-3.622,-62.215],
  [103.772,-9.574,173.638,-8.368],[189.511,.144,216.756,.171],[243.652,44.715,299.154,45.461]
 ])add(...schoolPoint(x,z),...schoolPoint(X,Z),.826,16.723,'tower')
}

