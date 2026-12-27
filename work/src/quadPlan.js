// Install the survey delta once in geography shared by navigation,
// renders, map and tree instances. Preserve existing curb-cut references.
import {quad} from '../geo/quad.js'
import {onCampus,schoolPoint,schoolPoly} from './schoolFrame.js'
import {rng,hypot,abs,round} from './palette.js'
const installed=new WeakSet()
// Tower lawn (2024 landscaping), north palm and redwoods, rear approach.
// Last value overrides the seasonal palette, e.g. evergreen ornamentals.
const planting=[
 [-7.058,11.56,14,5.181,2.243,.214,5],[-2.084,11.72,14,5.661,2.234,.177,5],
 [11.328,11.333,14,4.829,2.039,.198,5],[22.995,11.323,14,5.53,2.346,.217,5],
 [-7.616,21.202,14,4.219,1.876,.143,5],[7.636,21.049,14,4.354,1.116,.092],[27.217,22.114,14,4.93,1.168,.092],
 [-.437,4.308,10,7.21,3.183,.347],[8.98,4.17,10,6.65,3.132,.326],[16.287,4.161,10,6.775,3.326,.373],
 [-6.534,5.798,14,4.129,1.45,.109,5],[9.163,9.894,14,4.169,.787,.077,5],
 [-19.212,18.931,3,10.824,4.385,.517],[-23.069,13.423,5,10.171,5.418,.45],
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
function replace(data,k,key,skip,more){
 const bits=new Set(skip),map={},out=[]
 if(data[k].length<=skip[skip.length-1])return
 data[k].forEach((v,i)=>{
  if(bits.has(i))return
  if(data[key]?.[i])map[out.length]=data[key][i]
  out.push(v)
 })
 data[key]=map
 data[k]=out.concat(more)
}
export function prepareSchool(data){
 if(installed.has(data)||!data.r.some(r=>r[0]==='Tower Drive'))return
 installed.add(data)
 replace(data,'s','cutwalk',quad.omit,quad.s)
 replace(data,'k','cutcurb',quad.drop,quad.k)
 data.r=data.r.filter(r=>r[0]!=='Tower Drive')
 data.r.push(['Tower Drive',4.181,0,2.015,4,0,schoolPoly([
  -193.45,-30.92,-162.53,-18.491,-156.451,-19.03,-151.82,-21.46,-152.25,-27.62,
  -147.82,-30.51,-125.58,-34.74,-113.92,-35.44,-95.38,-35.7,-83.13,-32.986,
  -74.072,-26.496,-68.44,-16.5,-66.51,-7.381,-66.51,5.64,-67.36,25.633,-64.37,29.842,
  -52.74,30.1,8.12,29.372,31.493,36.92])])
 let keep=data.t.filter(([x,z,k,h,w,d,src])=>{
  if(x>-190||x<-570||z<751||z>1379)return true
  let [u,v]=onCampus(x,z)
  if(u<-199||u>414||v<-119||v>60.4)return true
  if(u>-54&&u<36&&v>-33&&v<57)return false
  if(u>=-188&&u<=-30&&v>28&&v<57)return false
  if(u>=-145&&u<=-88&&v>-22&&v<5)return false
  if(hypot(u+67.36,v-25.633)<5.6||hypot(u+157,v+21.2)<5.87)return false
  if(u>37&&u<144&&v>-14&&v<43)return false
  return !planting.some(([a,b])=>abs(u-a)<3.4&&hypot(u-a,v-b)<3.4)
 })
 let r=rng(60981)
 for(let [x,z,s,h,w,d,k] of planting){
  let [u,v]=schoolPoint(x,z)
  keep.push([u,v,k??(s===10?1:s===14?6:s),h,w,d,0,0,[s,round(r.b(-27,29)),round(r.b(-24,22)),round(r.b(-56,51)),round(r.b(-59,52)),round(r.b(-30,29)),round(r.b(-29,28))]])
 }
 data.t=keep
}

