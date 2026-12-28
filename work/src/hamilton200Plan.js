// Survey AB-1 gives the beveled corner of the former Fraiche space,
// center pier, column returns and the common service passage. Work
// in the same coordinates as the 220 showroom to the east.
import {pi} from './palette.js'
import {Frame} from './mesh.js'
import {swingPair} from './doors.js'

export const half=pi/2,pair=[-1,1]
export const floor=.162,width=1.884,height=2.283
export const front200=b=>new Frame(b,12.8725,155.8345,.75*pi,floor)
export const inside200=b=>new Frame(b,0,0,0,floor)
export const room200={
 name:'Sephora',x:19.186,z:152.714,y:floor,a:pi,half:9.477,
 depth:15.957,ceiling:4.353,grid:[8.27,150.982,173,147,24,26],
 contains:(x,z)=>x>9.733&&x<28.613&&z>152.714&&z<168.631&&
  x+z>168.707&&(x>=14.168||z>=154.539)&&(z>=157.13||x>=11.577)
  &&(z<167.151||x>20.381),lights:[]
}

// Local front, length and two shelf groups. The low case on the
// diagonal marks the transition from the clock bay to the main floor.
export const islands=[
 [16.963,155.609,pi,2.489,0,2],
 [20.477,155.862,0,2.601,1,4],
 [24.263,155.494,pi,2.547,3,5],
 [12.726,160.091,half,1.911,11,12],
 [16.522,159.642,pi*.75,2.128,9,8],
 [17.055,163.312,0,1.974,4,10],
 [20.482,163.262,half,1.932,5,10],
 [23.072,159.709,-half,2.876,8,7],
 [25.825,159.921,half,3.128,6,3]
]
export const wallCases=[
 [28.544,154.696,half,2.818,17],
 [28.544,157.631,half,2.751,18],
 [28.544,160.291,half,2.373,6],
 [28.544,162.641,half,2.188,7],
 [28.544,164.775,half,1.976,8],
 [18.386,167.057,pi,3.036,11],
 [9.874,159.016,-half,1.241,5],
 [14.264,153.781,-half,1.385,2],
 [24.516,152.902,0,1.093,9]
]
export const pillar=[20.469,159.238]
export const studio=[13.227,162.978]
export const wrap=[24.702,166.278]
export const mini=[24.809,163.133]
export const faceHamilton=[[14.168,16.732],[19.734,21.016],[23.984,25.131],[28.099,28.863]]
export const faceEmerson=[[157.13,159.686],[162.678,163.889],[166.881,168.024]]
export const seats200=(b,seat)=>{
 const f=inside200(b)
 for(let s of pair)seat(f.sub(studio[0]+s*.763,studio[1]+1.041,pi+(s===1?.131:0)),s===1?0:34)
}
export function guests200(at){
 const f=inside200(null)
 seats200(null,(q,k)=>{if(k)at(q.sub(0,0,0,.292),0,0,half,5,k,.983)})
 at(f,13.123,163.987,-2.713,2,51,.978)
 at(f,18.18,154.502,1.931,3,29,.996)
 at(f,20.843,154.69,1.643,4,24,1.002)
 at(f,22.126,157.659,-2.493,2,48,.984)
 at(f,27.518,156.996,.121,4,20,1.03)
 at(f,24.48,159.112,3.107,3,37,.983)
 at(f,17.148,160.917,-1.926,4,22,.991)
 at(f,18.376,165.697,1.807,3,35,.964)
 at(f,22.509,167.207,-1.46,2,50,.988)
 at(f,25.908,167.291,-1.493,3,49,.98)
 at(f,22.623,165.289,1.577,2,31,.981)
 at(f,26.122,165.388,1.692,3,28,1.003)
 at(f,24.079,162.251,1.483,4,33,.973)
 at(f,15.421,157.346,.981,3,27,.986)
}
export function walls200(g){
 const f=inside200(null),t=front200()
 const fill=(x,X,z,Z,r=.029)=>g.rect(f,(x+X)/2,(z+Z)/2,X-x,Z-z,r)
 // Glazing in front and the returns into the tower arcade.
 swingPair(t,0,g,width,height,0)
 for(let s of pair){
  g.rect(t,s*1.383,0,.921,.149,.033)
  g.rect(t,s*1.201,-.309,.193,.356,.029)
 }
 fill(14.168,28.668,152.682,152.884)
 for(let [a,b]of faceHamilton)fill(a,b,152.188,152.871,.123)
 fill(14.168,14.845,152.668,154.588,.08)
 fill(9.682,9.874,157.13,167.194)
 for(let [a,b]of faceEmerson)fill(9.21,9.902,a,b,.123)
 fill(9.367,11.577,157.13,157.431,.038)
 for(let [u,U]of [[16.732,19.734],[21.016,23.984],[25.131,28.099]])fill(u,U,152.671,153.425)
 fill(9.676,10.431,159.681,162.681)
 fill(9.721,10.528,163.889,167.026)
 fill(28.598,28.903,152.207,168.619)
 // Equipment and the center of the former party wall.
 fill(9.731,10.585,157.418,158.194)
 fill(10.814,11.434,157.381,158.069)
 fill(15.031,16.461,152.829,153.604)
 fill(19.803,21.03,152.801,153.482)
 fill(19.955,20.946,158.664,159.776)
 fill(19.556,21.283,159.591,160.285)
 fill(20.397,20.95,159.699,160.654)
 for(let [x,z,a,w]of wallCases)g.rect(f.sub(x,z,a),0,.298,w+.063,.601,.027)
 for(let [x,z,a,w]of islands)g.rect(f.sub(x,z,a),0,0,w+.048,1.136,.029)
 fill(11.588,14.868,162.481,163.459)
 seats200(null,(q,k)=>g.rect(q,0,-.042,.652,.743,.037))
 fill(10.747,15.534,166.193,167.348)
 fill(15.763,16.839,166.919,167.246)
 // Staff side of the register and pickup counter is kept private.
 fill(21.618,28.611,165.786,168.785)
 fill(23.101,26.521,162.715,163.559)
 guests200((q,x,z,a,p)=>{if(p!==5)g.post(q,x,z,.269)})
}
function lamp(x,z,h,r,k,c=0xfff5ec){room200.lights.push([x,h+floor,z,r,k,c])}
const clear=0xfff9ed
for(let x of [12.457,15.814,19.251,22.647,26.199]){
 for(let z of [154.531,157.886,161.227,164.52,166.462]){
  if(x<13&&z<156)continue
  lamp(x,z,x>20?3.235:2.908,3.916,z>166?.335:.446,clear)
 }
}
for(let [x,z,a]of islands)lamp(x,z,2.129,2.568,.351)
for(let [x,z,a]of wallCases){
 const t=inside200().sub(x,z,a).sub(0,.876)
 lamp(t.x,t.z,1.995,2.241,.44)
}
for(let [x,z]of [[18.223,153.576],[22.487,153.511],[26.636,153.499],[10.626,161.368],[10.741,165.079]]){
 lamp(x,z,2.302,2.019,.321)
}
for(let x of [12.362,13.965])lamp(x,163.679,1.967,2.105,.43,0xfff4e2)
for(let x of [22.535,24.527,26.552])lamp(x,166.083,2.337,2.276,.401,0xffedde)
lamp(...pillar,2.167,2.641,.398)
lamp(13.742,156.763,2.782,2.636,.551)
