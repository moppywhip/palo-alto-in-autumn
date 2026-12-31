// Skyline outside the playable southern edge. The normal city streamer
// selects each site independently. Only the El Camino through traffic
// travels beyond the walking boundary.
import {Frame,bounds,segment,unit} from './mesh.js'
import {M,abs,cos,hypot,max,min,pi,rng,round,sin,tint} from './palette.js'
import {treeHue,materials} from './botany.js'
import {head} from './junctions.js'
import {ground} from './land.js'
import {paint as autoPaint,specs} from './motors.js'
import {buildings,surfaces,trees,stalls} from './southHorizonPlan.js'

const sand=0xc8b9a2,cream=0xe7dbc6,rim=0xb1a696,bronze=0x635b4f
const glass=0x566a72
// Palo Alto Square. The seven ribs on each face return at 18-foot
// centres in the elevation samples. Both buildings have ten floors.
// The second has its roof plant turned through a right angle.
const square=[
 [-921.51,3066.87,-.0893,39.76],
 [-893.637,3136.128,1.48149,39.89]
]
function tower(b,[x,z,a,h],l){
 const f=new Frame(b,x,z,a),r=rng(z)
 f.box(0,2.212,0,34.323,4.4,34.323,0x454e4e,M.GLASS,15)
 f.box(0,(h+4.41)/2,0,35.946,h-4.41,35.946,sand,M.CONCRETE,15)
 f.box(0,39.394,0,37.991,1.266,37.991,0xd6c9b8,M.CONCRETE,31)
 f.flat(0,40.045,0,35.711,35.711,0x908b82,M.GRAVEL)
 for(let side=0;side<4;side++){
  const face=f.sub(0,0,side*pi/2).sub(0,17.973)
  // Recessed tinted bays sit behind the wide piers all the way down
  // to the shadowed lobby. At street height the caps make the skyline.
  for(let j=-3;j<=3;j++){
   const u=5.4864*j
   face.box(u,19.391,-.453,1.194,38.777,1.924,0xd9cebc,M.CONCRETE,13)
   face.front(u,21.12,.522,.816,34.781,0xc3b9a7,M.STONE)
  }
  for(let j=0;j<10;j++){
   const y=2.741+j*3.6576
   for(let i=-3;i<3;i++){
    const u=(i+.5)*5.4864
    face.front(u,y,j?.048:-.746,4.511,2.151,tint(glass,r.b(.79,1.13)),M.WINDOW)
    if(l)face.front(u,y,j?.071:-.709,.108,2.145,bronze,M.METAL)
   }
   if(j)face.front(0,y+1.128,.057,34.248,.092,0x9d9280,M.METAL)
  }
  face.front(0,38.443,1.038,37.89,.204,bronze,M.METAL)
 }
 f.box(-1.734,41.956,.293,21.08,4.219,16.813,0xb7b2a1,M.CONCRETE,31)
 f.box(-1.734,44.064,.293,21.399,.272,17.032,0xd3cbb8,M.METAL,31)
 f.box(9.855,40.969,2.1,2.82,2.115,8.76,0x827f74,M.METAL,31)
 for(const i of [-1,0,1]){
  f.box(4.89*i-2.111,42.12,-8.179,3.481,2.174,.295,0x797973,M.METAL,3)
  f.box(4.89*i-2.111,42.08,8.752,3.481,2.224,.287,0x828378,M.METAL,3)
 }
 for(const u of [-9.55,3.94]){
  f.pole(u,2.68,44.19,2.372,.103,0xd7d2c8,M.METAL,.066,5)
  f.box(u,45.837,2.493,.707,.397,.292,0xb6b1aa,M.METAL,31)
 }
}

const plaster=[0xc3ac92,0xc0b69e,0xc8baa0,0x9e9f90,0xb1ad9f,0xdac6a9,0xdcd1b7]
const cladding=[0xac9c82,0x9f9d89,0xc6b197,0x918d7b,0xdccdb4,0xb4b3a4,0xd4c3aa]
const shingles=[0x786556,0x665445,0x615c51,0x60554d,0x775c48,0x75665e]
// Gable planes are cut from the measured footprint. This keeps long
// ridges straight even over wings, projections and courtyard returns.
function roof(b,planes,ridge,y,rise,color){
 const [x,z,u,v,w]=ridge
 const cross=(X,Z)=>(Z-z)*u-(X-x)*v
 const height=(X,Z)=>y+rise*(1-min(1,abs(cross(X,Z))/w))
 for(const plane of planes){
  const start=b.vi
  b.poly([plane],y,color,M.ROOF)
  const [l,t,r,d]=bounds(plane)
  const sign=cross((l+r)/2,(t+d)/2)>0?1:-1
  const [nx,ny,nz]=unit(-v*rise*sign/w,1,u*rise*sign/w)
  for(let j=start;j<b.vi;j++){
   const i=5*j
   b.v[i+1]=height(b.v[i],b.v[i+2])
   b.n[4*j]=round(nx*126);b.n[4*j+1]=round(ny*126);b.n[4*j+2]=round(nz*126)
  }
 }
 return {height,cross}
}

function district(b,[gid,h,rise,ridge,contours],l){
 const home=rise>0||contours[0][0]>-135,r=rng(gid),wall=r.pick(home?cladding:plaster)
 const pitch=rise?roof(b,contours,ridge,h,rise,r.pick(shingles)):null
 if(!pitch)b.poly(contours,h,r.pick([0xb6afa1,0x989085,0xc2bbad,0xada99f]),M.GRAVEL)
 const levels=max(1,round(h/(home?3.113:3.954))),height=h/levels
 let best=0,face
 for(const ring of contours){
  for(let j=0,i=ring.length-2;j<ring.length;i=j,j+=2){
   const x=ring[i],z=ring[i+1],X=ring[j],Z=ring[j+1]
   if(pitch&&abs(pitch.cross(x,z))<.02&&abs(pitch.cross(X,Z))<.02)continue
   const f=segment(b,x,z,X,Z),w=f.len
   if(w<.011)continue
   const e=pitch?pitch.height(x,z):h,E=pitch?pitch.height(X,Z):h
   b.quad([x,0,z],[X,0,Z],[X,E,Z],[x,e,z],wall,home?M.CLAP:M.STUCCO)
   if(w>best){best=w;face=f}
   if(w<2.38)continue
   if(w>5.9&&(!home||l))f.front(0,h-.175,.024,w,.237,home?cream:rim,M.CONCRETE)
   const n=max(1,round(w/(home?5.167:5.789)))
   for(let k=0;k<levels;k++){
    const y=(k+.551)*height
    for(let a=0;a<n;a++){
     const u=((a+.5)/n-.5)*w,ww=home?min(w/n*.58,1.789):w/n*.816
     f.front(u,y,.042,ww,min(2.346,height*(home?.474:.566)),tint(glass,r.b(.78,1.16)),M.WINDOW)
    }
   }
  }
 }
 // Mechanical hoods and a strip of parapet shadow break up the wide
 // commercial roofs. Keep the smaller homes to one chimney or none.
 if(!face)return
 if(home){
  if(gid%5===1&&best>6.5)face.box(1.222,h+rise*.355,-.984,.791,rise+.965,.812,0x997860,M.BRICK,31)
 }else if(best>12){
  for(const u of best>32?[-best*.165,best*.116]:[0]){
   face.box(u,h+.538,-2.784,3.224,1.079,2.263,0xa5a399,M.METAL,31)
   if(l)face.front(u,h+.598,-1.636,2.756,.448,0x74756d,M.METAL)
  }
 }
}


function canopy(b,[x,z,type,h,w,d],l){
 const c=treeHue([x,z,type,h,w,d,0,0,[type]]),[leaf,bark]=materials(type)
 const r=rng(x*.353+z*1.648),fir=type===4,bole=type===0?0x84755b:0x645343
 const P=[x,.091,z],Q=[x+r.b(-.295,.295),h*(fir?.81:.575),z+r.b(-.27,.27)]
 b.tube(P,Q,d*.534,d*.217,bole,bark,5,false)
 const spin=r.b(-pi,pi)
 // The first three sprays fill the inner shade. Outward-facing cards
 // and forked limbs beyond them give the crown depth from the road.
 for(let j=0;j<3;j++){
  const a=spin+pi*j/3
  b.spray([x,h*.682,z],a,r.b(-.247,.247),w*(fir?.838:1.409),h*(fir?.68:.521),
   r.b(-.118,.118),tint(c,.81),leaf,unit(-sin(a),.253,cos(a)),.795)
 }
 if(fir){
  // The narrowest peak is only the top leader. Keep the wider, shaded
  // skirts of foliage in several layers below it.
  for(let j=0;j<12;j++){
   const a=spin+j*2.39996323,level=j%4,rad=w*(.497-.089*level)
   const n=unit(cos(a),.369+.113*level,sin(a))
   b.spray([x+rad*cos(a),h*(.378+.174*level),z+rad*sin(a)],
    a-pi/2,.236,w*(1.324-.21*level),h*.319,.051,tint(c,.809+.058*level),leaf,n,.916)
  }
 }
 for(let j=0;j<(l?15:12);j++){
  const a=spin+j*2.39996323,high=j%4
  const y=(fir?.352+.172*high:.5+.12*high)*h
  const depth=fir?.598-high*.138:[.53,.679,.521,.249][high]
  const spread=w*depth*r.b(.762,1.092),dx=cos(a),dz=sin(a)
  const tip=[x+dx*spread,y+r.b(-.039,.041)*h,z+dz*spread]
  if(!fir&&j<3)b.tube([x,h*(.264+.037*j),z],tip,d*.245,d*.057,bole,bark,3,false)
  const n=unit(dx*.845,high*.535-.364,dz*.845)
  b.spray(tip,a-pi/2+r.b(-.83,.83),r.b(-.647,.633),
   w*r.b(.819,1.285)*(fir?1.214-high*.194:1),
   h*r.b(.271,.357),r.b(-.387,.337),tint(c,r.b(.825,1.067)),leaf,n,.81+.086*high)
 }
}


// The last visible signals from Sheridan. Project the mast arms
// between the pole cluster and the far head in the elevation samples.
// The active lamps share the phase used farther up El Camino.
const signals=[
 [-760.516,2957.136,-742.708,2955.326,true],
 [-724.578,2906.907,-742.091,2910.231,true],
 [-717.671,2945.707,-720.148,2931.241,false],
 [-769.533,2914.125,-768.241,2925.823,false]
]
function pageSignal(b,[x,z,X,Z,camino]){
 const f=segment(b,x,z,X,Z),L=f.len,q=f.sub(-L/2,0)
 const steel=0x848781
 q.pole(0,0,.071,8.29,.173,steel,M.METAL,.105,7)
 q.pole(0,0,.138,1.212,.291,steel,M.METAL,.203,6)
 let a=[0,5.243,0]
 for(const [t,y] of [[.18,5.402],[.414,6.156],[.758,6.727],[1,6.907]]){
  const p=[t*L,y,0]
  q.pipe(a,p,.147-t*.049,steel,M.METAL,.128-t*.049,6,false)
  a=p
 }
 for(const [t,y] of [[0,3.684],[.414,6.047],[.758,6.658],[1,6.879]]){
  const s=q.sub(t*L,-.147,pi,y)
  // El Camino follows the second half of the shared 36-second cycle.
  head(s,0,!camino)
 }
 q.pipe([0,8.193,0],[2.741,8.463,0],.059,steel,M.METAL,.051,5,false)
 q.box(2.778,8.464,0,.763,.184,.392,steel,M.METAL,31)
 q.flat(2.778,8.361,0,.504,.214,0xffebce,M.GLOW)
}
const white=0xe4dfd4,amber=0xe3b247
function lanes(b,[x,z,X,Z,count,width,dist]){
 const f=segment(b,x,z,X,Z),w=f.len
 for(let j=0;j<count;j++)for(let u=1.559;u<w-1.563;u+=dist)
  f.flat(u-w/2,.016,j*width,3.117,.135,white,M.WHITELINE)
}
// Observe the concrete separator and the small island on the west.
// Dashes resume behind the two marked crossings on the approach.
const paint=[
 [-753.99,2956.89,-745.976,3048.32,2,-3.422,10.113],
 [-742.104,2956.66,-734.082,3048.06,3,-3.509,10.113],
 [-746.18,3051.32,-740.942,3117.46,2,-3.55,10.113],
 [-728.131,3051.54,-722.157,3117.74,2,-3.49,10.113],
 [-777.929,2938.28,-895.447,2946.441,2,-3.611,10.113],
 [-708.588,2937.612,-619.073,2929.989,1,0,10.113]
]
function bars(b){
 const stripe=(x,z,X,Z,w=.161,c=white)=>{
  const f=segment(b,x,z,X,Z)
  f.flat(0,.018,0,f.len,w,c,M.WHITELINE)
 }
 // PD-22B shows only three crossings. The northern one is skewed
 // away from the nose of the concrete median and the bike box.
 function ladder(x,z,X,Z){
  const f=segment(b,x,z,X,Z),w=f.len-1.195,n=round(w/1.427)
  for(let i=0;i<n;i++)f.flat(w*((i+.5)/n-.5),.0165,0,.578,2.953,white,M.WHITELINE)
 }
 ladder(-761.91,2913.266,-725.746,2914.132)
 ladder(-766.019,2919.989,-764.511,2946.273)
 ladder(-757.753,2951.276,-726.192,2948.442)
 stripe(-762.341,2906.51,-744.47,2906.8,.305)
 stripe(-744.607,2954.063,-726.894,2952.511,.305)
 stripe(-769.553,2929.514,-768.475,2946.418,.305)
 const q=new Frame(b,-760.957,2908.536,.0163)
 q.flat(0,.014,0,2.934,3.634,0x4d995f,M.WHITELINE)
 // Dotted bike lanes across Page Mill, east of the left-turn bays
 // northbound and alongside the right-turn bay southbound.
 for(const [x,z,X,Z]of [[-761.13,2915.34,-756.866,2949.339],
   [-729.375,2916.22,-727.58,2946.327]]){
  const f=segment(b,x,z,X,Z),n=round(f.len/3.67)
  for(let j=0;j<n;j++)f.flat(f.len*((j+.5)/n-.5),.013,0,1.053,2.135,0x60a855,M.WHITELINE)
 }
}

function doubleYellow(b,[x,z,X,Z,a,A]){
 for(const s of [-1,1]){
  const q=segment(b,x+s*a,z,X+s*A,Z)
  q.flat(0,.018,0,q.len,.13,amber,M.WHITELINE)
 }
}

// Small parked silhouettes for the two lots across Page Mill. The
// foreground traffic uses the full drivable models. These are seen
// from above at 150-360 m and stay attached to the lot's own tiles.
// Bit 0 marks a white separator, bit 1 a car to its right.
function squareStall(b,[x,z,a,flags]){
 const q=new Frame(b,x,z,a,.124)
 if(flags&1)q.flat(0,.014,0,.101,4.505,white,M.WHITELINE)
 if(!(flags&2))return
 const r=rng(x*11.125+z*21.448),f=q.sub(1.305,0,r()>.414?pi:0)
 const [L,W,H]=specs[r.pick([0,1,2,6,8,10,11])]
 const c=autoPaint[r.pick([0,0,1,2,4,5,7,9,10,11,14,15,18])],h=H*.578
 const w=W*.5,d=L*.5
 f.flat(0,.007,0,W+.178,L+.057,0x393837,M.MATTE)
 f.box(0,h*.582,0,W,h*.814,L,c,M.METAL,31)
 // The lower windscreen reaches farther toward the hood than the
 // rear pane. Both faces finish just under the metal roof.
 const shade=tint(glass,r.b(.642,.927))
 for(const s of [-1,1]){
  const U=s*(s>0?.583:.747)*d,V=s*(s>0?.256:.522)*d
  b.quad(f.p(-w*.982,h,U),f.p(w*.982,h,U),f.p(w*.852,H-.052,V),
   f.p(-w*.852,H-.052,V),shade,M.GLASS,unit(-s*f.v,.543,s*f.u))
  b.quad(f.p(s*w*.985,h,-.747*d),f.p(s*w*.985,h,.583*d),
   f.p(s*w*.852,H-.052,.256*d),f.p(s*w*.852,H-.052,-.522*d),
   shade,M.GLASS,unit(s*f.u,.216,s*f.v))
  const face=f.sub(0,s*d,s>0?0:pi)
  face.front(0,.637*h,.047,w*1.63,.116,s>0?0xbcc5c2:0x8e3431,M.METAL)
 }
 f.box(0,H-.039,-.133*d,w*1.733,.091,.793*d,c,M.METAL,31)
}
// Lamps stand at the planted ends of the measured parking rows.
function lotLight(b,[x,z,a]){
 const q=new Frame(b,x,z,a)
 q.pole(0,0,.08,6.982,.13,0x67706c,M.METAL,.076,6)
 q.box(0,6.894,0,1.486,.131,.397,0x5c615c,M.METAL,31)
 for(const s of [-1,1])q.flat(.513*s,6.821,0,.405,.35,0xf2dfb9,M.GLOW)
}
const standards=[
 [-820.9,3009.3,-.087],[-819.29,3028.8,-.087],
 [-815.07,3067.45,-.087],[-812.62,3106.49,-.087],
 [-966.55,2984.95,1.485],[-943.4,2984.75,1.485],
 [-921.89,2982.82,1.485],[-902.33,2982.54,1.485]
]

export function southHorizon(insert,data){
 if(!data?.oldPaloAlto)return
 const place=(ring,draw,entry,pad=0)=>{
  const [x,z,X,Z]=bounds(ring)
  insert((x+X)/2,(z+Z)/2,draw,entry,hypot(X-x,Z-z)/2+pad)
 }
 for(const p of surfaces)place(p[1],ground,p)
 for(const p of buildings)place(p[4].flat(),district,p)
 for(const p of trees)insert(p[0],p[1],canopy,p,p[4]*1.58+p[3]*.139)
 for(const p of stalls)insert(p[0],p[1],squareStall,p,4)
 for(const p of standards)insert(p[0],p[1],lotLight,p,2)
 for(const p of signals)insert(p[0],p[1],pageSignal,p,20)
 for(const p of paint)place(p.slice(0,4),lanes,p,1)
 for(const p of [[-745.41,2957.19,-738.759,3035.66,1.014,1.045],
   [-736.886,3051.22,-735.231,3069.18,1.443,1.325]])place(p.slice(0,4),doubleYellow,p,2)
 insert(-747.21,2929.637,bars,null,35)
 for(const p of square)insert(p[0],p[1],tower,p,28)
}
