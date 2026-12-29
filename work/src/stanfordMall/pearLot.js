import {M,pi,cos,sin,rng,min,max} from '../palette.js'
import {arc,perimeter,rectangle,site,range} from './axis.js'
import {bays,pod,pitch,crossing,arrow,stop,lamp} from './parking.js'
import {diag,bearing} from './buildingWPlan.js'
import {hedge,slat,border} from './walk.js'

const pale=0xb2a594,leaf=0x75573f,red=0xb6573b
const east=pi/2
function bulb(plan,x,z,w,d,k,h,r,axis=0){
 pod(plan,x,z,w,d,axis)
 if(h)plan.tree(x,z,k,h,r,max(.235,r*.091))
}
function rows(plan){
 const R=rng(9530418)
 const Z=146.605
 const centers=[.486,18.711,37.237,55.521]
 const tops=[0,0,4,10]
 const data=[
  [11.551,16.211,12.819,8.017,6.064,7.66],
  [5.357,7.937,5.226,7.712,5.71,8.27],
  [0,9.476,6.08,8.551,5.58,5.974],
  [0,0,0,8.711,8.632,6.862]]
 for(let [i,x]of centers.entries()){
  const a=tops[i],d=.751+(i%2)*.16
  for(let s of [-1,1]){
   // Four short rows between the old ring road and the planted caps.
   if(!a)bays(plan,x+3.177*s,131.021,east,i&&s>0?'???.':'?o??',{reverse:s>0})
   const skip=i>=2&&s>0?1:0
   const n=20-a-skip
   let spaces='?'.repeat(n)
   if(!i&&s<0)spaces='?o?s?.??o.?????s?oo?'
   bays(plan,x+s*3.073,Z+(a+skip)*pitch,east,spaces,{rate:d-(i>=2?.169:.032),reverse:s>0})
  }
  if(!a){
   if(!i)bulb(plan,x-.094,130.181,10.21,1.283,0)
   bulb(plan,x,144.027,10.827,2.231,0)
   for(let s of [-1,1])plan.tree(x+2.879*s,144.056,15,s<0&&i?11.335:6.668,s<0&&i?4.433:2.833,.313)
  }else{
   // The two shorter rows have the clipped corners of the original
   // diagonal service connection.
   let z=i===2?155.279:170.961
   bulb(plan,x-.064,z,10.711,1.431,0,0,0,.694)
   let X=x-2.626,Z=z-2.141
   plan.tree(X,Z,10,i===2?6.121:8.216,i===2?2.757:3.019,.311)
  }
  bulb(plan,x,199.081,10.356,1.389,0)
  plan.tree(x-2.827,199.002,i===2?10:15,R.b(7.651,9.331),3.612,.379)
  if(i<3)plan.tree(x+2.789,199.09,15,R.b(5.394,7.116),2.626,.262)
  for(let [j,h]of data[i].entries()){
   if(!h)continue
   const z=Z+(2+3*j)*pitch
   let r=h>12?5.533:R.b(2.246,3.14)+(h>8?.615:0)
   bulb(plan,x,z,1.294,1.164,h>12?16:10,h,r,.38*pi)
  }
  if(i===1||i===3)lamp(plan,x+4.287,199.054,east,.124)
 }
 // Row along Pear Lane, with access left open in the middle.
 curb(plan,[[-18.023,132.573],[-17.198,131.37],[-15.824,130.839],[-12.836,130.935],[-12.24,131.468],[-12.176,135.612],[-12.471,135.934],[-16.486,135.864],[-16.527,158.864],[-12.421,158.927],[-12.275,160.071],[-17.139,160.019],[-17.896,159.407],[-18.077,158.546]])
 curb(plan,[[-17.904,169.897],[-17.407,169.166],[-12.281,169.179],[-12.225,170.63],[-16.477,170.754],[-16.268,205.608],[-17.327,205.573],[-17.863,204.826]])
 bays(plan,-13.64,135.936,east,'?o.??o?s?',{reverse:true,w:2.533})
 bays(plan,-13.499,170.686,east,'???o?s??o???.',{reverse:true})
 hedge(plan,[-17.337,140.611],[-17.193,158.446],.998,.58,.125)
 hedge(plan,[-17.081,171.143],[-17.062,204.636],1.139,.679,.123)
 for(let [x,z,k,h,r]of [
  [-17.174,145.717,15,8.841,3.946],[-13.941,159.407,15,6.711,3.011],[-14.159,169.934,15,8.494,2.936],
  [-16.968,186.476,15,6.895,2.97],[-16.942,198.163,16,12.701,4.361]
 ])plan.tree(x,z,k,h,r,r*.112)
 stop(plan,-27.327,132.228,0,true,3.226)
 stop(plan,-23.611,132.228,0,true,3.226)
}
function curb(plan,p){
 plan.surface(p,.116,M.SOIL,leaf,0)
 plan.rim(p,.159,0,pale)
 for(let i=0;i<p.length;i++)slat(plan,p[i],p[(i+1)%p.length],.153,.159,pale,M.CONCRETE)
}
function south(plan){
 const p=[[-16.828,206.544],[-14.474,207.288],[-12.669,209.917],[68.263,209.806],[68.168,206.328],[73.476,206.081],[73.733,210.963],perimeter[4],perimeter[5]]
 curb(plan,p)
 for(let start of [-12.303,14.977,42.528]){
  bays(plan,start,207.105,0,'?????????',{reverse:true,rate:.683,w:2.593})
 }
 for(let [x,h,r]of [[-13.831,7.51,3.71],[13.03,6.967,2.652],[40.39,7.423,3.11],[67.658,7.854,2.249]]){
  if(x>0)pod(plan,x,207.963,2.641,2.979,east,true)
  plan.tree(x,207.9,2,h,r,.314)
 }
 plan.tree(71.039,208.387,16,9.638,4.426,.389)
 for(let [x,h,r]of [[-7.637,8.849,3.442],[3.329,9.617,3.558],[22.273,9.145,4.31],[34.761,7.651,3.889],[46.776,11.791,4.579],[55.064,10.442,4.716],[58.943,8.43,3.666]]){
  plan.tree(x,211.837-x*.019,16,h,r,.413)
 }
 hedge(plan,[-9.935,211.337],[71.254,210.483],1.041,.931,.117,0x4c6333)
 border(plan,[-10.709,212.331],[3.028,211.959],.987,3,.12,.486)
 hedge(plan,[68.869,206.979],[72.331,206.961],1.243,.613,.124)
 // Narrow cut-in along the former Chang's Garden Arcade.
 bays(plan,70.747,172.236,east,'?????..????..',{reverse:false,rate:.637})
}
function diagonalParking(plan){
 let t=-50.551
 // Two painted aisles with a wider shared access bay.
 bays(plan,...diag(t,10.051),bearing,'axa???',{d:5.314,w:2.783})
 bays(plan,...diag(-31.916,10.051),bearing,'?xao.',{d:5.314,w:2.846})
 pod(plan,...diag(-33.238,10.858),6.541,1.274,bearing+east)
 pod(plan,...diag(-51.914,10.949),6.532,1.117,bearing+east,false)
 stop(plan,...diag(-4.767,5.462),bearing,true,3.321)
 stop(plan,...diag(-8.117,1.226),bearing+pi,true,3.567)
}
function elCamino(plan){
 // El Camino service drive and the row at the take-out counter.
 const x=77.091
 bays(plan,x,152.037,.006,'qrqr??',{reverse:true,blocks:true})
 bays(plan,96.401,152.194,.006,'.a???xar.',{reverse:true,w:2.555,blocks:true})
 bulb(plan,94.401,152.148,2.342,5.218,10,10.967,4.971)
 lamp(plan,75.513,152.074,pi/2,.125)
 pod(plan,75.507,152.617,2.48,4.308)
 // Double rows along the parking aisle between the mall's east door
 // and the two restaurants. Keep the old lollipop ends of the drive.
 const R=rng(62332)
 for(let [z,start,n]of [[135.793,76.727,12],[117.776,76.792,12],[99.811,74.764,8]]){
  for(let s of [-1,1]){
   const p=z===135.793&&s===1?3:0
   let baysCount=n-p
   let a='?'.repeat(baysCount)
   bays(plan,start+pitch*p,z+3.031*s,0,a,{reverse:s<0,rate:.58})
  }
  for(let i=3;i<=n;i+=3){
   const x=start+i*pitch
   if(i===n&&z===99.811)break
   const r=R.b(2.619,3.28)
   bulb(plan,x,z,1.216,1.226,10,R.b(6.036,8.411),r,.732)
  }
  if(z===135.793){
   const p=[[71.994,131.158],[73.209,130.131],[75.557,130.322],[76.578,131.301],[76.749,135.851],[82.916,135.833],[84.524,137.121],[84.488,140.943],[82.303,140.96],[79.822,139.024],[76.924,137.368]]
   curb(plan,p)
   plan.tree(74.434,133.114,10,7.827,2.731,.26)
   plan.tree(80.944,137.223,10,5.887,2.148,.221)
  }else if(z===117.776){
   curb(plan,[[64.315,121.098],[65.49,118.081],[69.426,115.086],[75.351,112.423],[76.898,112.841],[76.913,118.165],[70.367,118.018],[68.913,118.496],[66.511,122.626],[64.616,122.313]])
   plan.tree(75.261,114.487,10,7.632,3.137,.321)
   plan.tree(66.294,119.662,10,6.522,2.581,.267)
   bays(plan,67.266,120.804,0,'_s..',{w:2.389})
  }
  pod(plan,108.431,z,10.761,1.375,pi/2)
  plan.tree(108.327,z+2.632,15,9.319,3.084,.326)
 }
 for(let [x,z,k,h,r]of [[51.787,130.621,2,6.453,3.136],[61.927,138.807,10,6.311,2.56]]){
  bulb(plan,x,z,1.348,1.379,k,h,r,.762)
 }
 bays(plan,55.034,135.491,0,'???.',{reverse:true})
 lamp(plan,109.713,135.72,pi/2)
 lamp(plan,75.276,108.973,pi/2)
 const east=[[120.313,153.184],[117.63,150.417],[116.751,149.417],[116.443,147.162],[116.512,108.799],[118.037,105.268],[120.857,103.297],[121.525,94.867],[127.292,94.778],perimeter.at(-2),[127.032,153.043]]
 curb(plan,east)
 for(let [x,z,k,h,r]of [[121.346,150.17,16,9.737,4.155],[123.574,141.881,5,11.63,4.07],[121.756,138.647,16,13.015,5.426],[125.617,130.453,4,15.128,3.329],[123.073,123.944,16,10.196,3.919],[123.137,115.788,4,17.851,5.19],[124.708,111.11,16,12.802,5.748],[121.693,104.895,10,8.233,2.384],[124.817,99.057,15,9.011,3.943]]){
  plan.tree(x,z,k,h,r,r*.107)
 }
 hedge(plan,[121.619,152.036],[118.716,148.053],1.307,.731,.146)
 hedge(plan,[118.728,147.624],[118.596,109.413],1.131,.772,.146)
 hedge(plan,[125.711,152.436],[125.672,98.719],1.326,.812,.146)
}
export function pearLot(plan){
 rows(plan)
 south(plan)
 diagonalParking(plan)
 elCamino(plan)
}
