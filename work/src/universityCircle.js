// University Circle at the bottom end of the avenue. The narrow part of
// 116 wraps the bend toward two taller wings at 102. Separate outlines
// retain the passages below and the gap between the projecting screens.
import {M,pi,cos,sin,rng,round,max,tint} from './palette.js'
import {Frame,segment} from './mesh.js'
import {glass,glazing} from './display.js'
import {pane,door,course,iron,silver,paper} from './millwork.js'
import {pic,textFit,sign} from './atlas.js'
const beam=0x634a3b,soot=0x3b3029,chestnut=0x794936,mullion=0x484d4d,stone=0xbf9a7f,
 shell=0xd3b297,rust=0x915b43,screen=0xc2bbaf,walnut=0x63422e,concrete=0xc7bfb2,
 slate=0x464e4a,marine=0x506765,stair=0x928974,shelf=0x896b52,leaf=0x63735a
const wing116=[
 [-123.427,11.432],[-130.019,12.803],[-130.887,14.873],[-132.268,20.703],
 [-134.787,27.401],[-136.509,30.947],[-136.32,32.654],[-132.089,36.498],
 [-129.458,40.761],[-125.257,46.639],[-123.537,46.772]
]
const east102=[
 [-146.667,39.51],[-143.529,48.38],[-136.632,55.317],[-127.427,55.421],
 [-125.622,48.798],[-132.761,43.793],[-134.692,42.168],[-137.957,34.707]
]
const west102=[
 [-158.063,42.142],[-158.179,48.714],[-156.291,56.077],[-152.226,55.416],
 [-151.966,57.21],[-143.697,57.147],[-143.851,53.679],[-142.99,53.297],
 [-144.32,48.016],[-149.251,40.546]
]
function edge(f,p,i){return segment(f,...p[i],...p[(i+1)%p.length])}
function formwork(q,h,w,z,l,rough=false){
 q.box(0,h/2,z-.149,w,h,.296,rough?shell:stone,M.AGGREGATE)
 if(!l)return
 const n=round(h/1.322)
 for(let i=0;i<n;i++){
  let y=i*h/n
  q.front(0,y,z+.005,w,.014,0x8e725e,M.STONE)
  if(l===2){
   for(let s of [-1,1])q.disk(s*w*.263,y+.326,z+.006,.021,.021,0x815f4a,14,7)
   if(w>1.343)q.front(0,y+h/(2*n),z+.002,.012,h/n,0x9e806b)
  }
 }
}
// The woven steel shades are offset from each slab. Sight lines through
// the metal and glass line up with the stair flights. Gauge is exaggerated
// slightly to remain legible when viewed across University.
function curtain(q,w,n,lo,hi,l,out=.472){
 for(let j=0;j<=n;j++){
  let x=w*(j/n-.5)
  q.box(x,hi*.5,out,.054,hi,.074,soot,17)
  for(let y of [.151,lo,4.278,hi-1.26,hi-.084])q.box(x,y,out*.476,.048,.058,out+.12,mullion,17)
 }
 for(let y of [lo,hi])q.box(0,y,out,w+.012,.028,.046,silver,19)
 q.front(0,(hi+lo)/2,out,w,hi-lo,screen,M.FENCE,[0,0,w*.734,(hi-lo)*1.292])
 if(l===2){
  let r=round(w/.099)
  for(let i=1;i<r;i++){
   let x=w*(i/r-.5)
   q.front(x,(hi+lo)/2,out+.017,.008,hi-lo,0xb0a398,M.METAL)
  }
 }
}
function stairs(q,l){
 let h=4.073
 q.box(0,4.12,-3.739,q.len+.215,8.261,.239,0xac957e,1)
 for(let s of [-1,1])q.box(s*(q.len/2-.032),4.006,-1.961,.228,8.142,3.761,shell,85)
 for(let j=0;j<4;j++){
  let v=q.sub(0,j%2?-2.631:-1.139,j%2?pi:0,.13+j*h/2)
  let w=q.len-2.61,d=1.378
  v.beam([-w*.5,-.011,0],[w*.5,1.963,0],.16,d,0xafaa9d,3)
  v.box(w/2+.579,1.936,0,1.459,.189,d+.193,stair,3)
  if(l){
   for(let i=0;i<12;i++)v.box((i/12-.468)*w,(i+1)*h/24-.084,0,w/11.984,.168,d,stair,3)
   v.pipe([-w*.5,.949,d*.472],[w*.5,3,d*.472],.036,silver,17)
   for(let i=0;i<=12;i++){
    const x=(i/12-.5)*w
    v.pole(x,d*.472,i*h/24,.971,i%3?.012:.029,0x786c59,17)
   }
  }
 }
 glazing(q,0,q.len-.147,.201,8.183,5,mullion,l,-.053,4.251,.058,.402)
 q.box(0,8.308,-1.908,q.len,.167,4.349,concrete,3)
 q.box(0,8.421,.017,q.len,.151,.598,beam,17)
 q.box(0,.162,.349,q.len-.213,.183,.759,concrete,3)
}
function rail(q,w){
 q.pipe([-w/2,1.023,.484],[w/2,1.023,.484],.034,silver,19)
 for(let i=0;i<4;i++)q.pole((i/3-.5)*w,.487,.147,.878,.029,mullion,17)
}


// The north end is only two structural bays wide. Three full-height
// mullions rise independently above the roof and carry the bronze mesh.
function narrow(q,l){
 let w=q.len
 q.box(0,4.31,-.641,w+.092,8.604,.293,0x3e423d,17)
 for(let j=0;j<2;j++){
  let f=q.sub((j-.5)*w/2,0),W=w/2
  formwork(f.sub(-W/2+.175,0),8.473,.521,0,l)
  if(j===0){
   f.box(0,8.323,-.336,W,.438,.787,stone,85)
   pane(f,0,W-.361,4.262,8.071,1,soot,16,l,-.316,0,.086,0x5c727e)
   f.box(0,3.975,-.251,W,.437,.515,0x534333,12)
   f.box(0,3.11,-.203,W,.216,.421,beam,17)
   f.box(0,.104,-.109,W,.215,.86,0xaaa192,3)
   pane(f,0,W-.329,.219,3.101,3,beam,23,l,-.481,2.507,.072,0x7a8a83)
   door(f,0,-.291,1.217,3.019,soot,l,'116',false,23,false,.167)
   f.box(-.801,1.354,.016,.148,.288,.122,silver,17)
   f.box(-.802,1.399,.08,.089,.138,.013,0x3b4050,17)
  }else{
   pane(f,-.134,W-.316,.143,8.593,3,beam,16,l,-.043,4.241,.075,0x768483)
   curtain(f.sub(-.106,0),W-.382,3,3.064,10.964,l)
   formwork(f.sub(W/2-.174,.088),8.809,.874,.026,l,true)
   f.disk(W/2-.166,2.619,.123,.318,.318,0x796b50,17,21)
   f.ring(W/2-.166,2.619,.135,.224,.224,.055,0x86a69a,17,23,0,pi*2)
  }
 }
}
function link116(q,l,i){
 let w=q.len,k=i===2||i===4||i===8
 q.box(0,4.334,-.571,w+.211,8.609,.348,stone,85)
 if(w<2.3){
  formwork(q,8.852,w+.163,.073,l)
  pane(q,-w*.017,.546,.18,8.616,1,mullion,16,l,.119,4.21,.041,0x39777a)
  return
 }
 for(let j=0;j<=1;j++){
  let y=.196+j*4.138
  pane(q,0,w-.279,y,y+3.894,round(w/1.58),mullion,16,l,-.051,0,.067,0x64736f)
  q.box(0,y+3.909,.133,w+.171,.256,.783,beam,17)
  q.box(0,y+4.056,.172,w+.161,.055,.527,0x916b54,17)
  if(l)for(let i=1;i<w/1.61;i++)q.box(-w/2+i*1.559,y+1.971,.076,.044,4.221,.245,beam,17)
 }
 for(let s of [-1,1])formwork(q.sub(s*(w*.5-.124),0),8.705,.316,.129,l)
 if(k){
  let dx=i===2?.23:0
  curtain(q.sub(dx,0),w-.52,max(2,round(w/1.143)),3.359,10.057,l,.519)
 }
 if(i===4)rail(q,w-.487)
}
function oneSixteen(b,l){
 const p=wing116
 for(let i=0;i<p.length;i++){
  const q=edge(b,p,i)
  if(i===0)narrow(q,l)
  else if(i===3||i===6)stairs(q,l)
  else if(i<=9)link116(q,l,i)
  else{
   q.box(0,4.311,-.207,q.len+.157,8.623,.43,stone,85)
   pane(q,-14.927,3.116,4.91,7.9,3,soot,16,l,.039,7.186,.07,marine)
  }
 }
 b.poly([p.flat()],8.656,0x99938a,M.GRAVEL)
 for(let i of [1,3,4,6,8,9]){
  let f=edge(b,p,i)
  f.box(0,8.714,-.023,f.len,.172,.368,0xb58867,17)
 }
 let f=new Frame(b,-127.238,29.251,pi*.5)
 f.box(0,8.765,.032,20.717,.212,4.551,0xaaa296,13)
 f.box(-.082,9.14,.374,4.982,.737,2.421,0xa6a59c,17)
 if(l)for(let z of [-4.754,4.653])f.box(z,9.161,.272,3.41,.641,1.633,0xb4aea3,17)
}
export function circleSouth(b,r,l){
 if(r[0]===62649)oneSixteen(b,l)
 else apartments(b,r[0]===67642,l)
}
export function circleSouthWalls(g,id){
 if(id===67642)return
 const p=id===62649?wing116:base102
 g.poly(p.flat(),id===62649?.289:.217)
 if(id===62649){
  for(let i of [0,2,4,8]){
   let f=edge(null,p,i)
   g.rect(f,i===0?1.683:0,.429,i===0?3.001:f.len-.283,.127,.078)
  }
 }
}


const base102=[...west102.slice(0,6),[-127.472,57.136],...east102.slice(4),east102[0],west102.at(-1)]
function officePane(f,j,l){
 let w=f.len,n=max(2,round(w/1.36))
 const low=.208+3.83*j,high=low+3.468
 f.box(0,low+1.681,-.297,w+.224,3.691,.334,marine,16)
 pane(f,0,w-.142,low,high,n,mullion,16,l,.014,high-.74,.039,j===0?0x5c7369:0x59727d)
 f.box(0,high+.038,-.053,w+.243,.245,.443,0xe7dcc8,14)
 f.box(0,high+.193,-.014,w+.188,.087,.398,mullion,17)
 f.box(0,low-.094,.016,w+.179,.242,.319,mullion,17)
 for(let s of [-1,1])f.box(w/2*s,low+1.655,-.042,.156,3.918,.327,beam,17)
 if(!l)return
 for(let i=1;i<n;i++){
  let x=w*(i/n-.5)
  f.box(x,low+1.773,.168,.052,3.827,.223,beam,17)
  if(i%3===1)f.box(x,low+1.772,.29,.029,3.809,.045,0x997866,17)
 }
 if(j>1){
  f.box(0,low+.872,.273,w+.031,.046,.058,mullion,17)
  f.front(0,low+.432,.247,w,.812,0x6dd967,78)
  for(let i=0;i<=n;i++)f.box(w*(i/n-.5),low+.434,.268,.03,.854,.058,mullion,17)
 }
}
function planters(f,w,l){
 let R=rng(f.x*581+f.z)
 f.box(0,15.613,-1.142,w,.624,1.507,0xe6dcd1,14)
 f.box(0,15.929,-1.142,w-.263,.046,1.218,0x614e39,M.SOIL)
 f.pipe([-w/2,16.331,-.192],[w/2,16.331,-.192],.024,mullion,17)
 let n=max(1,round(w/1.077))
 for(let i=0;i<=n;i++)f.pole((i/n-.5)*w,-.192,15.28,1.043,.021,mullion,17)
 if(l)for(let j=0;j<w*2.7;j++){
  const x=R.b(-w/2+.154,w/2-.154),h=R.b(.167,.507)
  f.ball(x,16.044,R.b(-1.48,-.756),.392,R.pick([leaf,0x92944e,0x777639,0x6b7b33]),M.MOSS,h,.436,7)
 }
}
function flats(b,isEast,l){
 const polygon=isEast?east102:west102,p=polygon.flat()
 for(let i=0;i<polygon.length;i++){
  let q=edge(b,polygon,i)
  for(let j=2;j<4;j++)officePane(q,j,l)
  if(q.len>7&&(i===polygon.length-1||i===0||isEast&&i===6)){
   let v=q.sub(q.len*.028,.006)
   curtain(v,q.len*.676,round(q.len*.519),8.128,15.914,l,.617)
   planters(q,q.len*.724,l)
  }
  q.box(0,15.488,-.166,q.len+.146,.325,.398,0xdfd8c9,3)
 }
 b.poly([p],15.429,0xaea9a0,M.GRAVEL)
 let v=new Frame(b,isEast?-138.363:-151.1,isEast?44.263:49.48,isEast?-pi*.365:-pi*.019)
 v.box(-.365,16.1,.063,5.141,1.332,4.452,concrete,M.STUCCO)
 v.box(-.362,16.814,.039,5.432,.143,4.721,0xe5dfcb,3)
 for(let i=-1;i<=1;i++)v.box(i*1.331-.365,16.087,2.29,1.193,1.193,.254,silver,17)
}
function apartments(b,isEast,l){
 flats(b,isEast,l)
 if(isEast)return
 const p=base102
 for(let i=0;i<p.length;i++){
  let q=edge(b,p,i),w=q.len
  if(w<2.717||i===5||i===1){
   formwork(q,7.806,w+.311,.063,l,true)
   if(w>2)pane(q,0,w*.457,1.143,6.884,3,mullion,16,l,.089,3.892,.061,marine)
   continue
  }
  officePane(q,0,l);officePane(q,1,l)
  if(i===7||i===10||i===12){
   let v=q.sub(w*.206,.263)
   door(v,0,.083,1.427,3.018,beam,l,'102',false,16)
   q.box(w*.206,3.219,.632,2.619,.129,1.404,silver,17)
   if(l)for(let s of [-1,1])q.pipe([w*.206+s,3.202,1.103],[w*.206+s,3.71,.109],.018,mullion,17)
  }
  if(i>=8){
   curtain(q,w*.762,max(2,round(w*.622)),3.136,8.157,l,.656)
   if(l)for(let j=0;j<3;j++){
    let x=(j-1)*w*.341
    q.box(x,.779,.382,.057,1.506,.077,mullion,17)
    q.box(x,1.059,.37,.168,.283,.119,silver,17)
   }
  }
 }
 b.poly([base102.flat()],7.817,concrete,M.GRAVEL)
 // Drop from the sun screen to the garage behind 116.
 let q=segment(b,-126.277,48.811,-128.417,55.117)
 q.box(0,5.336,.363,q.len,.097,2.723,beam,17)
 if(l)for(let j=0;j<29;j++)q.box((j-14)*.259,5.51,.418,.058,.174,3.116,chestnut,12)
}

