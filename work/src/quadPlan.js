// Install the survey delta once in geography shared by navigation,
// renders, map and tree instances. Preserve existing curb-cut references.
import {installSurveys} from './survey.js'
import {ovalPosition,outside,straight} from './oval.js'
import {onCampus,schoolPoint,schoolPoly,stadiumFrame} from './schoolFrame.js'
import {rng,hypot,abs,round} from './palette.js'
const installed=new WeakSet()
// Tower lawn (2024 landscaping), north palm and redwoods, rear approach.
// Last value overrides the seasonal palette, e.g. evergreen ornamentals.
const planting=[
 [229.358,-105.171,6,5.993,2.36,.223],[229.41,-116.381,14,5.788,2.141,.18],
 [229.612,-96.79,1,6.382,2.281,.167],[153.371,-62.23,3,6.551,2.141,.218],
 [153.736,-51.635,12,7.232,2.443,.247],[153.471,-43.372,10,6.533,2.03,.182],
 [153.72,-36.213,10,5.416,1.902,.182],[149.193,-98.912,3,16.85,9.121,.717],
 [146.841,-77.332,3,10.231,4.464,.359],
 [-88.715,-111.95,3,10.683,5.022,.551],[-70.083,-115.442,3,9.614,4.792,.432],[-67.257,-126.513,10,6.752,2.574,.295],
 [-50.629,-55.72,4,12.916,2.064,.382],[-50.603,-54.907,4,9.764,1.711,.347],
 [-50.417,-39.324,4,13.629,2.1,.372],[-50.809,-39.541,4,10.719,1.816,.302],
 [-55.809,-36.822,3,11.918,5.16,.356],[-69.137,-51.11,3,8.945,4.231,.339],
 [-3.288,-37.112,9,8.351,4.175,.297],[-4.217,-58.476,3,10.173,5.439,.631],
 [29.109,-70.367,3,10.423,4.637,.413],[-15.883,-81.47,9,13.962,5.763,.521],
 [21.826,-104.213,4,15.291,5.447,.548],
 [-7.058,11.56,14,5.847,2.613,.214,5],[-2.084,11.72,14,5.891,2.553,.177,5],
 [11.328,11.333,14,5.661,2.715,.198,5],[22.995,11.323,14,5.53,2.346,.217,5],
 [-7.616,21.202,14,5.786,2.844,.143,5],[7.636,21.049,14,4.831,1.953,.147,5],[27.217,22.114,14,4.93,1.168,.092],
 [-.437,4.308,10,7.21,3.183,.347],[8.98,4.17,10,6.65,3.132,.326],[16.287,4.161,10,6.775,3.326,.373],
 [-6.534,5.798,14,4.129,1.45,.109,5],[9.163,9.894,14,4.667,1.087,.077,5],
 // The low hedge and overhanging crown were conflated at the corner.
 // Place the stem inside the high cluster to the north of the arched sash.
 [-21.953,17.361,3,10.824,4.385,.517],[-23.069,13.423,5,10.171,5.418,.45],
 [-30.139,13.033,3,14.147,5.21,.471],[-36.778,12.016,4,21.75,5.463,.856],
 [-41.651,10.014,4,22.229,5.398,.857],[-39.859,4.573,3,8.188,3.664,.291],
 [-51.557,14.998,14,6.232,2.291,.196],[-56.225,-4.427,14,4.321,2.337,.149],
 [-41.009,-6.318,14,6.454,3.689,.273,5],[-48.213,-14.08,7,8.938,3.224,.591],
 [-41.432,-18.686,3,13.166,6.798,.595],[-36.015,-25.171,4,19.62,5.889,.664],
 [-31.572,-28.953,3,12.816,4.554,.521],[-27.043,-23.877,5,10.209,5.47,.405],
 [-18.653,-22.446,14,6.521,3.288,.262,5],[-20.455,-36.072,10,4.628,1.619,.119],
 [39.28,-22.656,5,8.76,4.852,.347],[32.22,-28.677,3,10.23,5.162,.399],
 [41.190,-31.916,14,6.746,3.147,.299,5],[28.976,-42.89,3,11.467,5.004,.463],
 [-67.25,25.61,10,6.889,2.613,.25,5],[13.983,40.141,3,11.825,5.283,.531],
 [-211.55,57.639,3,12.88,6.133,.383],[-48.287,63.936,4,19.74,5.351,.648]
]
export function prepareSchool(data){
 if(installed.has(data)||!data.r.some(r=>r[0]==='Tower Drive'))return
 installed.add(data)
 installSurveys(data)
 data.r=data.r.filter(r=>r[0]!=='Tower Drive')
 data.r.push(['Tower Drive',4.181,0,2.015,4,0,schoolPoly([
  -193.45,-30.92,-162.53,-18.491,-156.451,-19.03,-151.82,-21.46,-152.25,-27.62,
  -147.82,-30.51,-125.58,-34.74,-113.92,-35.44,-95.38,-35.7,-83.13,-32.986,
  -74.072,-26.496,-68.44,-16.5,-66.51,-7.381,-66.51,5.64,-67.36,25.633,-64.37,29.842,
  -52.74,30.1,8.12,29.372,31.493,36.92])])
 let keep=data.t.filter(([x,z,k,h,w,d,src])=>{
  if(x>-190||x<-570||z<751||z>1379)return true
  let [u,v]=onCampus(x,z)
  if(u>174&&u<398&&v<-163&&v> -309){
   let [a,b]=ovalPosition(x,z)
   if(hypot(Math.max(0,abs(a)-straight),b)<outside+.734||a> -43&&a<35&&b<55.383&&b> -50.87)return false
   if(a> -76.4&&a< -36&&b>32.83&&b<43.62)return false
  }
  if((u>250&&u<353&&v> -128&&v< -23)||(u>348&&u<415&&v> -101&&v< -32)||(u>235&&u<287&&v>=-17&&v<54))return false
  if((u>163&&u<224&&v> -3&&v<34)||(u>195&&u<228&&v>=36&&v<54))return false
  if(u>178&&u<231&&v> -94&&v< -45)return false
  if(u<-199||u>414||v<-119||v>60.4)return true
  if(u> -132&&u< -58&&v> -66&&v< -37&&h<10)return false
  if(u>-54&&u<36&&v>-33&&v<57)return false
  if(u>=-188&&u<=-30&&v>28&&v<57)return false
  if(u>=-145&&u<=-88&&v>-22&&v<5)return false
  if(hypot(u+67.36,v-25.633)<5.6||hypot(u+157,v+21.2)<5.87)return false
  if(u>39&&u<151&&v>-11&&v<51.482)return false
  return !planting.some(([a,b])=>abs(u-a)<3.4&&hypot(u-a,v-b)<3.4)
 })
 let r=rng(60981)
 for(let [x,z,s,h,w,d,k] of planting){
  let [u,v]=schoolPoint(x,z)
  keep.push([u,v,k??(s===10?1:s===14?6:s),h,w,d,0,0,[s,round(r.b(-27,29)),round(r.b(-24,22)),round(r.b(-56,51)),round(r.b(-59,52)),round(r.b(-30,29)),round(r.b(-29,28))]])
 }
 // The laser hits fall on the outside of four crowns. Keep their
 // measured spread, moving the stems into the long island by the lockers.
 for(let tree of keep){
  if(tree[0]<-343||tree[0]>-256||tree[1]<1020||tree[1]>1093)continue
  const [u,v]=onCampus(tree[0],tree[1])
  if(u>63&&u<94&&v< -169&&v> -174){
   const [x,z]=schoolPoint(Math.min(87.894,u),-172.363+.174*Math.sin(u))
   tree[0]=x;tree[1]=z
  }
 }
 // The metal lettering sits between two mature oaks. Recenter laser
 // crowns over their stems, clear the entry landing and camera booth.
 const datum=stadiumFrame(null)
 const driveTrees=[[58.5,73.5,58,80.4],[27.8,75.3,27.8,82.1],
  [46,62.1,46,55.6],[58.1,61.2,58,55.4],[79.4,60,79,54.4],
  [87.3,56.4,87,52],[104.3,55.1,104,52]]
 for(const t of keep){
  if(t[0]< -350||t[0]> -296||t[1]<1162||t[1]>1394)continue
  let x=(t[0]-datum.x)*datum.u+(t[1]-datum.z)*datum.v
  let z=(t[1]-datum.z)*datum.u-(t[0]-datum.x)*datum.v
  let move=(a,b,h,w)=>{
   let [u,,v]=datum.p(a,0,b)
   t[0]=u;t[1]=v;t[3]=h;t[4]=w
  }
  // Photograph of the gates shows a small broad-canopied green tree
  // over the seats. Preserve its measured stem and the two tower trees.
  if(hypot(x+66.17,z-48.32)<.405){t[2]=5;t[4]=2.655}
  if(hypot(x+110.7,z-66.99)<.411)t[2]=5
  if(hypot(x+65.36,z-60.31)<.36)move(-68.244,58.367,11.002,4.847)
  if(hypot(x+52.47,z-55.97)<.36)move(-51.249,54.421,13.554,6.067)
  if(hypot(x-9.63,z-58.84)<.4)move(10.518,60.337,16.668,4.925)
  if(hypot(x+4.88,z-58.72)<.4)move(-5.713,60.33,14.011,4.941)
  if(hypot(x+17.84,z-60.56)<.4)move(-18.52,60.8,14.9,6.946)
  if(hypot(x-16.63,z-58.66)<.4)move(17.296,59.579,16.191,6.146)
  // These are canopy maxima. Keep the measured crown and move the
  // roots to the planting islands or the stadium side of the cycleway.
  for(const [u,v,a,b] of driveTrees)if(hypot(x-u,z-v)<.405)move(a,b,t[3],t[4])
 }
 data.t=keep
}
