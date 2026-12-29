import {M,pi,cos,sin,rng,max} from '../palette.js'
import {sign} from '../atlas.js'
import {site,local,point,perimeter,arc,range} from './axis.js'
import {arrow,bays,crossing,lamp,pod,pitch,stop} from './parking.js'
import {border,streetItem,hedge,slat} from './walk.js'
import {paving,splines} from './pavers.js'
import {pad,grove} from './quarry.js'

const earth=0x77573b,grey=0xaba294,stem=0x666d35
function mulch(plan,p,src=.122,trim=true){
 plan.surface(p,src,M.SOIL,earth,0)
 plan.rim(p,src+.031,0,grey)
 if(trim)splines(plan,p.concat(p.slice(0,1)),.151,src+.033,0xc2b8ac,M.CONCRETE)
}
function well(plan,x,z,k,h,r,angle=.772){
 pod(plan,x,z,1.217,1.259,angle)
 if(h)plan.tree(x,z,k,h,r,r*.096)
}
function area(plan){
 const island=[[73.619,8.236],[74.512,6.374],[75.92,5.328],[77.428,4.877],[115.229,4.311],[119.039,4.502],[121.697,5.036],[124.692,6.183],perimeter[61],[126.953,94.779],[121.525,94.867],[118.616,92.427],[116.877,88.427],[116.239,25.151],[116.367,19.047],[117.161,16.884],[118.629,15.474],[118.463,12.087],[116.773,10.129],[114.983,9.628],[76.261,9.978],[76.421,14.105],[76.13,14.609],[73.907,14.56],[73.581,14.202]]
 mulch(plan,island)
 // Newer ornamental pears (south side of Shopping Center Way) and
 // the tall trees that screen the cars from El Camino Real.
 for(let [i,x]of [76.713,82.719,88.504,93.852,99.514,105.988].entries()){
  const h=[5.457,6.091,5.721,5.776,5.817,7.269][i]
  plan.tree(x,7.754-.0048*x,14,h,h*.368,.173)
 }
 grove(plan,[
  [114.77,7.574,14,5.494,2.184],[117.82,12.227,10,8.834,3.416],
  [121.546,17.587,16,14.68,5.088],[119.39,27.251,16,12.981,5.17],
  [124.179,31.64,4,15.448,3.223],[119.666,41.576,16,13.573,5.862],
  [123.135,45.198,4,14.131,3.437],[117.979,50.384,16,14.683,5.752],
  [119.134,58.494,16,16.792,6.412],[123.497,60.283,0,15.455,6.583],
  [121.771,70.763,15,12.213,4.481],[119.87,73.975,16,15.547,6.633],
  [124.256,77.381,12,17.589,4.031],[120.959,84.843,16,15.146,5.457],
  [123.689,87.994,16,14.681,5.161],[119.41,90.842,15,9.379,3.459]
 ])
 hedge(plan,[77.364,8.926],[117.276,8.703],1.289,.861,.128)
 border(plan,[76.826,5.769],[114.913,5.107],.774,2,.124)
 hedge(plan,[123.248,15.691],[124.069,92.84],1.461,.788,.137)
 hedge(plan,[117.366,19.786],[117.939,87.082],1.309,.478,.131)
 border(plan,[124.682,16.051],[124.923,31.017],.988,0,.129)
 border(plan,[124.103,85.335],[124.609,94.282],1.158,2,.129)
 hedge(plan,[117.393,8.612],[121.237,11.514],1.224,.769,.131)
 for(let [x,z]of [[121.484,13.225],[118.673,12.819],[117.416,11.992]])plan.add(x,z,.933,(b,k,l)=>{
  const q=site(b,.122).sub(x,z,.23)
  q.box(0,.531,0,.661,1.046,.47,0x71714c,M.METAL,31)
  q.box(0,1.084,0,.691,.077,.501,0x838461,M.METAL)
  if(l===2)for(let j=0;j<5;j++)q.front(0,.583+.064*j,.238,.492,.019,0x434b3b,M.METAL)
 })
 // A shallow curbed pedestrian island abutting the purpose-marked
 // accessible bays on the south edge of the east crossing.
 const bulb=[[73.917,60.934],[82.321,60.842],[82.462,59.612],[82.987,59.225],[87.444,59.147],[87.939,59.708],[88.084,64.774],[87.843,65.308],[86.663,65.459],[86.164,65.174],[86.116,62.754],[74.048,62.857]]
 pad(plan,bulb,.149,0xc9bca6,M.CONCRETE,2)
 border(plan,[83.035,59.893],[87.301,59.864],.883,1)
 border(plan,[87.061,60.418],[87.187,64.954],.983,3)
 plan.tree(86.722,63.722,14,5.583,1.881,.172)
 for(let x of [75.34,78.684,82.029,85.193])slat(plan,[x,61.088],[x,62.602],.443,.157,0xd0ad4b,M.TERRAZZO)
 lamp(plan,86.986,60.752,0,.149,7.696)
 crossing(plan,65.682,61.697,74.119,61.785,1.586,10,'table')
 plan.stroll(63.684,61.692,81.711,61.784,.317,28.18)
}
function cells(plan){
 const rows=[
  [27.363,76.083,12,[5.811,5.921,6.411,4.939,6.944],.69],
  [45.267,76.263,12,[5.681,7.321,6.728,5.577,6.842],.615],
  [63.472,89.491,7,[5.408,5.589,5.656,4.773,7.22],.59],
  [81.685,76.647,12,[4.612,5.327,5.144,5.442,6.581],.57]
 ]
 for(let [z,x,n,H,rate]of rows){
  const u=x+n*pitch
  for(let j of [-1,1]){
   const spaces=n===12? Array.from({length:n},(_,i)=>(i===1&&j<0)?'s':'?').join(''):'?o?.???'
   bays(plan,x,z+3.11*j,0,spaces,{reverse:j<0,rate})
  }
  const head=x>85?76.497:x
  const gap=z===63.472
  if(!gap){
   pod(plan,head-1.221,z,10.918,2.199,pi/2)
   for(let s of [-1,1])plan.tree(head-1.326,z+3.353*s,14,H[0]-.221*s,H[0]*.314,.146)
  }else{
   pod(plan,75.129,65.937,5.431,2.188,pi/2)
   pod(plan,75.129,59.226,2.414,2.219)
   plan.tree(75.208,66.836,14,4.761,1.422,.141)
   plan.tree(74.898,59.032,14,4.949,1.783,.16)
  }
  for(let i of [1,2,3]){
   if(n===7&&i===1)continue
   const k=u-(i===3?1:i===2?4:7)*pitch
   well(plan,k,z,10,H[i],H[i]*.413)
  }
  pod(plan,u+.688,z,10.871,1.297,pi/2)
  for(let j of [-1,1])plan.tree(u+.696,z+j*3.422,10,H[4]+j*.411,2.811,.323)
  if(z===45.267||gap)lamp(plan,u+.633,z,pi/2,.123,7.792)
 }
 // The blocked-off clear zones at the ends have been maintained.
 pod(plan,97.421,12.196,4.738,1.497,pi/2)
 plan.tree(97.433,12.811,14,5.152,1.552,.13)
 bays(plan,76.628,12.77,0,'?s?o?o??',{w:2.499})
 bays(plan,98.426,12.665,0,'o?o??..')
 bays(plan,76.484,65.921,0,'axax',{reverse:false,w:2.334,d:5.342})
 const strip=[[95.687,94.364],[96.844,94.163],[97.104,94.571],[97.113,104.775],[96.643,105.248],[95.787,105.199],[95.699,104.552]]
 mulch(plan,strip,.12)
 plan.tree(96.314,96.731,10,5.074,2.441,.197)
 bays(plan,97.438,96.815,0,'??o.',{reverse:true})
 bays(plan,97.428,102.852,0,'?.s?')
 slat(plan,[75.369,92.774],[93.901,92.694],.129,.024,0xcfcabb,M.WHITELINE)
}
function approach(plan){
 // Shopping Center Way. The public signal and the crossing at El Camino
 // meet an uninterrupted entrance that narrows towards Garden Walk.
 slat(plan,[72.811,-.094],[114.611,-.433],.128,.022,0xe3c058,M.WHITELINE)
 slat(plan,[72.799,.13],[114.618,-.206],.121,.023,0xd8b450,M.WHITELINE)
 slat(plan,[23.811,-.038],[65.114,-.331],.119,.022,0xe1b54b,M.WHITELINE)
 slat(plan,[23.827,.233],[65.126,-.098],.119,.023,0xe5c058,M.WHITELINE)
 arrow(plan,88.819,-2.701,pi)
 arrow(plan,90.161,2.089,0)
 arrow(plan,115.611,1.839,0)
 stop(plan,121.548,1.975,pi/2,true,4.862)
 stop(plan,24.673,-2.139,-pi/2,true,4.18)
 crossing(plan,22.211,-4.529,22.315,4.657,2.582,9)
 // Raised crossing is an accessible path to the broad ADA island.
 stop(plan,67.709,56.271,-pi,true,3.898)
 stop(plan,71.563,66.151,0,true,3.844)
}
export function elCamino(plan){
 area(plan)
 cells(plan)
 approach(plan)
}
