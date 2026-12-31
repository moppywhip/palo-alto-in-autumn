// The last wing facing Sherman ends on two recessed parking bays. Upper
// terraces curve around both corners behind continuous plaster rails.
import {M,pi,rng} from './palette.js'
import {bush,pots} from './garden.js'
import {door} from './millwork.js'
import {site,west,east,solid,prism,plant,glass} from './calParkFrame.js'
import {stucco,white,shaded,ink,lead,stone,darkWindow,drain,awning,blue} from './calParkSpans.js'
import {roof,finial} from './calParkSouthTile.js'
import {garage,garageGround} from './calParkSouthGarage.js'

function apartments(f,l,g){
 solid(f,g,292.987,39.873,304.375,56.787,8.186,stucco)
 solid(f,g,292.958,56.791,306.744,78.643,8.194,stucco)
 solid(f,g,297.666,78.649,311.83,94.326,8.295,stucco)
 solid(f,g,296.812,81.062,297.661,95.771,5.661,white)
 solid(f,g,288.201,78.993,296.806,81.442,3.609,shaded)
 if(g)return
 // The western corridor has one rounded stack of covered balconies.
 const run=f.sub(292.939,59.077,west)
 const c=run.sub(5.467,-.072)
 for(let j=0;j<3;j++){
  const y=j*2.667+.146
  const radius=1.456
  const n=l?11:6
  const p=(i,h)=>c.p(radius*Math.cos(i*pi/n),h,radius*Math.sin(i*pi/n))
  for(let i=0;i<n;i++){
   c.b.quad(p(i+1,y),p(i,y),p(i,y+.838),p(i+1,y+.838),white,M.STUCCO)
   c.b.tri(c.p(0,y+.045,0),p(i+1,y+.045),p(i,y+.045),stone,M.CONCRETE)
   c.b.tube(p(i,y+.851),p(i+1,y+.851),.065,.065,stucco,M.CONCRETE,7,false)
  }
  glass(c,l,0,y+1.369,.118,2.692,2.359,3,ink,0x797873,M.GLASS)
 }
 const far=f.sub(304.391,48.281,east)
 const back=f.sub(306.758,67.712,east)
 for(let j=0;j<3;j++){
  const y=1.717+2.661*j
  for(let u of [-16.676,-12.881,-8.721,-5.268,-.831,9.928,14.417,17.652])darkWindow(run,l,u,y,1.998,1.286)
  for(let u of [-5.893,0,5.811])darkWindow(far,l,u,y,2.44,1.308)
  for(let u of [-8.361,-3.459,1.211,4.287,8.577])darkWindow(back,l,u,y,u===4.287?1.513:2.272,1.211,2,j===1?M.WINDOW:M.GLASS)
 }
 for(let k of [-18.01,-2.778,7.898,15.937])drain(run,k,8.107)
 const north=f.sub(298.693,39.867,pi)
 for(let x of [-3.79,-.117,3.639]){
  for(let y of [4.469,7.054])darkWindow(north,l,x,y,1.964,1.434)
  door(north,x,.051,1.629,2.448,lead,l,'',false,M.GLASS)
 }
 roof(f,292.864,39.769,304.497,56.913,8.234,11.571,2.995)
 roof(f,297.711,83.687,311.638,98.319,8.396,11.868,3.906)
 finial(f,306.574,7.772,83.836,12.214)
 finial(f,310.083,8.127,94.311,11.964)
 for(let [u,v,h]of [[300,44.096,8.335],[300.196,49.114,8.339],[301.036,56.091,8.347],
  [304.611,72.869,8.235],[306.461,81.784,8.333],[304.415,87.936,8.494]]){
  plant(f,l,u,v,h,1.104,1.328,.743)
 }
 f.box(299.873,8.215,67.703,13.914,.106,21.788,0xb9b199,M.GRAVEL)
 for(let u of [293.006,306.69])f.box(u,8.461,67.747,.174,.494,21.652,white,M.STUCCO)
 f.box(295.464,8.435,78.609,5.136,.511,.161,white,M.STUCCO)
 const side=f.sub(296.801,88.435,west)
 darkWindow(side,l,-3.381,4.441,2.083,1.352)
 darkWindow(side,l,4.081,4.457,2.128,1.454)
 door(side,3.374,.035,1.343,2.515,ink,l,'',false,M.GLASS)
 awning(side,l,3.409,2.824,2.621,blue,.936,1.148)
 const r=rng(548)
 for(let u of [289.58,291.783,293.893,295.568]){
  bush(f,u,3.55,80.419,.615,.976,0x566d30,r,1)
 }
}

function balcony(f,l){
 const facade=f.sub(304.789,98.129)
 for(const x of [-4.869,-1.921,1.72,4.61]){
  glass(facade,l,x,4.395,.042,2.293,2.41,2,ink,0x6d706b,M.GLASS)
  darkWindow(facade,l,x,7.11,1.786,1.196)
 }
 for(let j of [-1,1]){
  const q=facade.sub(j*3.249,.421)
  q.box(0,4.747,1.744,.254,2.539,.244,white,M.STUCCO)
  if(l)pots(q,1.631*j,.694,rng(862+j),l,1.217,0xed7744,3.067)
 }
}
function arc(x,z,r,a){
 const p=[]
 for(let i=0;i<=8;i++){
  const t=a+pi/2*i/8
  p.push(x+r*Math.cos(t),z+r*Math.sin(t))
 }
 return p
}

function port(f,l,g){
 const a=297.664,b=311.921,x=304.802
 const w=arc(a+.968,99.574,.968,pi/2)
 const e=arc(b-.981,99.561,.981,0)
 solid(f,g,a+.009,94.339,a+.456,99.989,3.054,stucco)
 solid(f,g,x-.163,94.358,x+.163,100.546,3.117,stucco)
 solid(f,g,b-.439,94.331,b-.008,100.021,3.083,stucco)
 if(g)return
 const shell=[a,94.381,b,94.381,...e,...w]
 prism(f,null,shell,3.976,white,M.STUCCO,2.834)
 const at=i=>f.p(shell[i],2.834,shell[i+1])
 for(let i=2;i+2<shell.length;i+=2)f.b.tri(at(0),at(i),at(i+2),shaded,M.STUCCO)
 solid(f,null,a+.063,94.247,b-.193,98.126,8.352,stucco,M.STUCCO,3.526)
 for(const sign of [-1,1]){
  const q=f.sub(x+sign*3.458,100.544)
  q.box(0,5.646,-1.579,6.911,.209,3.383,stucco,M.STUCCO)
  q.box(0,5.774,-.072,6.819,.085,.398,white,M.CONCRETE)
  q.box(0,2.792,-.018,6.442,.094,.185,white,M.STUCCO)
  q.box(sign*3.255,1.624,-.395,.435,3.053,.848,stucco,M.STUCCO)
  q.box(sign*3.29,4.727,-1.291,.471,1.834,1.981,white,M.STUCCO)
 }
 balcony(f,l)
 const t=f.sub(311.838,86.123,east)
 for(let z of [-4.622,.043,5.136])for(let y of [1.789,4.437,7.289])darkWindow(t,l,z,y,2.187,1.311)
 drain(t,6.716,8.197)
 drain(t,-7.46,8.176)
}
function sherman(f,l,g){
 apartments(f,l,g)
 port(f,l,g)
 garage(f,l,g)
}

export const shermanEnd=site(65546,12.561,sherman,garageGround)
