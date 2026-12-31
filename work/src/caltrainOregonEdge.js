// Above the Page Mill crossing. The parking islands, mesh and relay
// boxes are visible before the departing train clears the platform.
import {Frame,segment,up} from './mesh.js'
import {M,ceil,hypot,min,mix,pi,rng,tint} from './palette.js'
import {bush,tuft} from './garden.js'
import {railNotice} from './caltrainCorridor.js'
import {oregonHorizon} from './caltrainHorizon.js'
import {hasParkPlaza} from './caltrainPark.js'

const grey=0x93958f,galvanised=0xb8b9ae,steel=0x646c6d,cement=0xb8ad9b
const shrubs=0x597044
const bulb=[
 [-223.19,2710.8],[-222.83,2710.52],[-220.18,2713.17],
 [-216.63,2709.70],[-214.04,2711.61],[-214.83,2713.81],
 [-216.48,2715.71],[-218.21,2716.6],[-220.2,2716.34],
 [-221.71,2715.34],[-222.85,2713.78],[-223.19,2712.48]
]
const head=[
 [-202.24,2699.56],[-204.36,2699.72],[-206.28,2701.37],
 [-206.61,2703.71],[-206.04,2705.43],[-204.59,2706.51],
 [-202.31,2706.44]
]
function turn(b,_,l){
 const f=new Frame(b),g=rng(279976)
 for(const [i,r] of [bulb,head].entries()){
  b.poly([r.flat()],.222,0x947258,M.SOIL)
  for(let j=0;j<r.length;j++){
   const q=segment(b,...r[j],...r[(j+1)%r.length])
   q.box(0,.185,0,q.len+.063,.164,.161,cement,M.CONCRETE,31)
   if(l===2)q.box(0,.235,.087,q.len,.026,.016,0x99947f,M.CONCRETE)
  }
  const x=i?-203.88:-218.24,z=i?2703.48:2714.34
  for(let j=0;j<6;j++){
   const a=g.b(.45,1.13),u=g.b(.31,1.24)*(j%2?1:-1)
   if(i||j>1)bush(f,x+u,.227,z-a,g.b(.479,.717),g.b(.497,.91),g.pick([shrubs,0x667840,0x556442,0x857641]),g,l)
  }
  if(l===2)for(let j=0;j<7;j++)tuft(f,x+g.b(-1.14,.74),.217,z+g.b(-.22,.64),.682,.23,0x8e984c,g)
 }
 // Diagonal kerb enclosing the narrow planted bed at the west abutment.
 const edge=[[-227.57,2729.63],[-224.01,2726.29],[-207.11,2715.3],
  [-202.47,2710.8],[-202.38,2706.43]]
 for(let i=1;i<edge.length;i++){
  const q=segment(b,...edge[i-1],...edge[i])
  q.box(0,.183,0,q.len+.045,.124,.171,cement,M.CONCRETE)
  for(let j=0;j<q.len-.5;j+=1.491){
   const x=j-q.len/2+.15
   bush(q,x,.109,1.032,g.b(.442,.679),g.b(.791,1.148),tint(shrubs,g.b(.81,1.12)),g,l)
  }
 }
 for(const [x,z,X,Z] of [[-221.18,2706.72,-216.85,2711.17],[-214.22,2708.61,-214.73,2709.17]]){
  const q=segment(b,x,z,X,Z)
  q.flat(0,.135,0,q.len,.076,0xf2e8d0,M.WHITELINE)
 }
}
function pole(b,[x,z,width],l){
 const f=new Frame(b,x,z)
 b.tube([x,.124,z],[x,8.62,z],.112,.071,steel,M.METAL,8,false)
 f.box(0,.355,0,.395,.482,.399,cement,M.CONCRETE)
 for(const d of width>0?[1,-1]:[1]){
  const v=d*(width||1.17),q=f.sub(0,0,pi*.5)
  q.beam([0,8.202,0],[v,8.697,0],.057,.059,grey,M.METAL)
  q.box(v,8.715,0,.786,.153,.41,grey,M.METAL)
  q.box(v,8.628,0,.729,.025,.372,0xffedc2,M.GLOW)
  if(l){
   q.box(v,8.655,.113,.67,.042,.061,galvanised,M.METAL)
   q.box(v,8.655,-.113,.67,.042,.061,galvanised,M.METAL)
  }
 }
}
function cabinet(b,[x,z,a,w,d,h,y=.106],l){
 const f=new Frame(b,x,z,a,y)
 // The cabinet below the south ramp has a level plinth cut into
 // sloping ground. Extend only the bottom of the pad into the grade.
 const base=y<0?.369:0
 f.box(0,.088-base*.5,0,w+.26,.208+base,d+.23,0xa89f91,M.CONCRETE)
 f.box(0,.17+h/2,0,w,h,d,0xbcbab0,M.METAL)
 f.box(0,h+.214,0,w+.127,.111,d+.152,0x89908e,M.METAL)
 if(!l)return
 const n=ceil(w/1.04)
 for(let j=0;j<n;j++){
  const u=w*((j+.5)/n-.5)
  f.box(u,.193+h*.49,d/2,w/n-.023,h-.142,.041,0xa5aaa5,M.METAL)
  f.box(u-w/(n*2)+.09,h*.57,d/2+.05,.046,.212,.057,steel,M.METAL)
  for(let k=0;k<4;k++)f.box(u,h-.132-k*.068,d/2+.032,w/n-.209,.026,.045,0x6a7070,M.METAL)
 }
}
function abutments(b,_,l){
 const f=new Frame(b),r=rng(270183)
 if(l)for(const x of [-201.44,-186.035])railNotice(f.sub(x,2699.52),0)
 // Gravel runs up to the edge beams. The vegetation sits on the
 // narrow triangle between the two returns of the woven fence.
 for(const ring of [
  [-188.23,2699.56,-185.15,2699.56,-186.21,2702.61,-188.23,2704.47],
  [-202.30,2699.56,-201.05,2699.56,-201.05,2712.19,-202.31,2710.73]
 ])b.poly([ring],.119,0xa5947a,M.GRAVEL)
 for(const [x,z,w,h] of [[-184.83,2700.69,.833,1.03],[-185.24,2702.16,.777,.893],
   [-185.74,2703.49,.615,.622],[-186.72,2704.63,.581,.402]]){
  bush(f,x,.103,z,w,h,tint(shrubs,r.b(.87,1.1)),r,l)
 }
 if(!l)return
 // Two dark cable troughs surface beside the apron before dropping
 // back into the abutment. Keep both well clear of the tapering wall.
 const line=segment(b,-187.83,2699.66,-187.83,2703.91)
 for(const s of [-1,1]){
  line.box(0,.152,.054*s,line.len,.068,.081,steel,M.METAL,31)
  for(let i=-1;i<=1;i++)line.box(i*1.44,.185,.054*s,.053,.037,.117,galvanised,M.METAL)
 }
 for(let j=0;j<16;j++){
  const z=r.b(2699.81,2702.09)
  tuft(f,-186.6+(2702.09-z)*.31+r.b(-.31,.15),.12,z,r.b(.27,.58),r.b(.134,.283),0x8a8553,r)
 }
}
function utilityBay(b,_,l){
 const f=new Frame(b),r=rng(274145)
 // The detached slab is flush with the wall on the west side of
 // the bay. The two short housings sit at ground level beside it.
 b.poly([[-185.024,2736.47,-180.68,2736.47,-180.68,2740.69,
  -182.3,2740.92,-183.27,2746.8,-184.66,2746.8]],.121,0x928978,M.GRAVEL)
 for(const s of [-1,1]){
  const x=-181.47+s*.452
  f.box(x,.224,2737.74,.818,.241,1.87,cement,M.CONCRETE,31)
  f.box(x,.967,2737.74,.733,1.29,1.704,0x78817a,M.METAL,31)
  f.box(x,1.632,2737.74,.826,.086,1.86,0xb1b5ac,M.METAL,31)
  if(l)for(let j=0;j<5;j++)f.box(x,1.51-.057*j,2736.866,.532,.027,.035,steel,M.METAL,31)
 }
 for(let j=0;j<8;j++){
  const x=-181.31+j*1.247
  bush(f,x,.103,2749.74+r.b(-.145,.125),r.b(.682,.937),r.b(.854,1.932),
       tint(shrubs,r.b(.78,1.227)),r,l)
 }
 for(let j=0;j<7;j++){
  const z=2740.12+j*1.074
  bush(f,-184.941+r.b(-.11,.213),.104,z,r.b(.55,.836),r.b(.537,1.173),0x6e7140,r,l)
 }
 if(!l)return
 // Short yellow guards on the lower apron and the lower bank of
 // utility boxes across the back, clear of the outside lane line.
 for(const [x,z,y] of [[-178.39,2739.58,-7.137],[-172.59,2739.58,-7.034],
   [-178.39,2744.24,-6.922],[-172.51,2744.24,-6.733]]){
  f.box(x,y+.452,z,.114,.98,.115,0xeeb745,M.METAL,31)
  f.box(x,y+.789,z,.121,.084,.124,0x343635,M.METAL,15)
 }
 f.box(-176.47,-5.935,2746.58,2.74,1.802,.76,grey,M.METAL,31)
 for(let j=0;j<3;j++)f.box(-177.371+j*.899,-5.925,2746.194,.859,1.692,.056,galvanised,M.METAL)
}
function verge(b,[z,Z,track],l){
 for(const s of [-1,1]){
  const x=track(z,s,true),X=track(Z,s,true)
  const a=x-2.052*s,A=X-2.052*s
  const outer=(u,v)=>v>=3020?u-(s===1?9.2:5.82)*s:
   s===1?min(-202.46,u-5.73):u+4.25
  const c=outer(x,z),C=outer(X,Z)
  b.quad([a,.127,z],[A,.127,Z],[C,.118,Z],[c,.118,z],0x9b9283,M.GRAVEL,up)
  const q=segment(b,c,z,C,Z)
  if(l&&z<2891){
   const g=rng(z*41+s)
   for(let j=0;j<q.len;j+=.83)tuft(q,j-q.len/2,.116,g.b(-.2,.27),.477,.245,g.pick([0x807542,0x647345,0xa08844]),g)
  }
 }
}
function streetPaint(b,[x,z,X,Z],l){
 const q=segment(b,x,z,X,Z),w=q.len
 for(const s of [-1,1]){
  q.flat(0,.012,s*.093,w,.094,0xdab448,M.WHITELINE)
  const n=ceil(w/11.74)
  for(let i=0;i<n;i++)q.flat(w*((i+.48)/n-.5),.012,3.67*s,w*.31/n,.102,0xf1efda,M.WHITELINE)
 }
}
// The eastern facade of the long flat-roof building at survey roof
// 65718 is seen beyond the service yard. Keep the small returns,
// parapets and pale rooftop plant behind the measured wall line.
function office(b,[x,z,X,Z],l){
 const q=segment(b,x,z,X,Z),w=q.len
 q.box(0,6.13,19,w+.19,12.26,38,0xc9bfb1,M.CONCRETE)
 q.box(0,12.44,19,w+.41,.458,38.32,0xe0ddd1,M.CONCRETE)
 for(let j=0;j<3;j++)q.box(0,2.56+j*3.84,.018,w+.216,2.41,.215,0x526165,M.METAL)
 const n=ceil(w/7.41)
 for(let i=0;i<n;i++)q.box(w*(i/n-.5),6.12,-.07,.46,12.24,.45,cement,M.CONCRETE)
 if(l)for(let i=0;i<3;i++)q.box(w*(i/3-.34),13.42,9.14,4.18,1.94,6.92,grey,M.METAL)
}
export function returnWalls(g){
 g.poly(head.flat(),.082)
 g.wall(-201.94,2705.51,-201.94,2707.71,.47)
 g.wall(-202.37,2699.52,-202.45,2710.81,.074)
 g.wall(-185.06,2699.52,-186.09,2702.69,.074)
 g.wall(-186.09,2702.69,-188.25,2704.64,.074)
 g.wall(-188.25,2704.64,-188.25,2735.18,.074)
}
export function returnLandscape(insert,world,track,edge){
 oregonHorizon(insert,world)
 insert(-214.91,2714.83,turn,null,23)
 insert(-193.32,2705.82,abutments,null,14)
 if(world.data.oregon.paving.some(([kind])=>kind===5))
  insert(-178.63,2743.71,utilityBay,null,13)
 for(const p of [[-213.52,2709.46,1.407],[-225.08,2769,0],[-212.83,2807.87,1.242]]){
  const [x,z]=p
  insert(x,z,pole,p,3)
  world.light?.add(x,z,8.62,.578)
 }
 for(const p of [[-201.94,2706.61,pi*.5,2.16,.876,1.311],[-211.77,2759.08,-.614,6.235,3.216,2.92],
  [-175.30,2741.91,pi,5.172,3.66,2.41,-6.852],[-187.02,2775.45,pi*.5,2.176,1.135,1.744]]){
  insert(p[0],p[1],cabinet,p,6)
 }
 const route=[[-202.37,2699.52],[-202.45,2710.81],[-201.03,2712.42],
  [-201.03,2751.68],[-204.89,2757.11],[-208.33,2760.51],
  [-205.18,2775.84],[-203.94,2796.72],[-204.2,2826],[-204.24,2858],
  [-204.61,2898],[-205.73,2936],[-206.28,2975],[-211.72,3019],[-211.64,3058]]
 const other=[[-185.06,2699.52],[-186.09,2702.69],[-188.25,2704.64],
  [-188.25,2735.18],[-185.66,2739.02],[-185.54,2776.14],[-187.33,2811.63],
  [-187.15,2847],[-187.21,2882],[-187.43,2917],[-187.87,2950],[-187.63,2990]]
 for(const run of [route,other])for(let j=1;j<run.length;j++){
  const [x,z]=run[j-1],[X,Z]=run[j]
  // Both sides of the railroad deck have an independent metal railing.
  if(z>=2704&&Z<=2752&&Z-z>26)continue
  edge([x,z,X,Z])
 }
 for(let z=2753.64;z<3115;z+=19){
  const Z=z+19
  insert(-194.5,z+9.5,verge,[z,Z,track],22)
 }
 if(!hasParkPlaza(world.data))for(const p of [[-220.51,2905.04,-217.43,2953.06],[-217.84,2952.89,-219.07,2998.56],
  [-219.1,2998.62,-218.53,3037.98]])insert((p[0]+p[2])/2-18,(p[1]+p[3])/2,office,p,39)
 const road=[[-155.19,2720],[-155.34,2733.85],[-156.07,2748.41],[-161.58,2810.3],
  [-165.41,2846],[-166.87,2892],[-167.84,2956],[-168.62,3030],[-168.9,3108]]
 for(let j=1;j<road.length;j++){
  const [x,z]=road[j-1],[X,Z]=road[j]
  insert((x+X)/2,(z+Z)/2,streetPaint,[x,z,X,Z],hypot(x-X,z-Z)/2+4)
 }
}
