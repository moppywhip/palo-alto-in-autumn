import {pi,M} from './palette.js'
import {sign} from './atlas.js'
import {glass} from './display.js'
import {half,back,door,gap,jackFloor} from './calOxfordJackPlan.js'
import {cabinet,poster} from './calOxfordJackPrint.js'

const red=0x992b31,shade=0x71212c,paint=0xe3ddd2,white=0xf6f4e9
const gray=0x959390,al=0xc8c8c3,steel=0x514e48,chrome=0xb4b7b7
const sill=1.066,head=2.887,jamb=.054,top=3.453
const left=door-gap/2,right=door+gap/2

function roof(r,l){
 // 10'10" soffit to the 20'9" parapet in the existing elevations.
 // A taper on each corner joins the 4 slopes, with only the back
 // looking onto the exhaust fan and the gas enclosure.
 r.box(0,3.207,-6.691,11.233,.504,13.938,paint,M.STUCCO)
 for(let [x,z,a,w,back]of [[0,.267,0,11.27,0],[5.609,-6.699,-pi/2,13.943,0],
   [0,-13.648,pi,11.251,0],[-5.608,-12.03,pi/2,3.215,1],[-5.608,-.668,pi/2,1.837,1]]){
  let f=r.sub(x,z,a)
  f.box(0,3.197,0,w,.529,.096,red,M.METAL,back?61:49)
  if(l){
   f.box(0,3.418,.063,w-.015,.082,.059,shade,M.METAL,53)
   f.box(0,2.949,.049,w-.013,.041,.033,0x6b3432,M.METAL,53)
  }
 }
 const b=r.sub(0,-6.087),h=5.442,Y=6.434,p=.779
 for(let side of [0,1,2,3]){
  let f=b.sub(0,0,-pi/2*side)
  f.b.quad(f.p(-h,top,h),f.p(h,top,h),f.p(h-p,Y,h-p),f.p(p-h,Y,h-p),0x363637,M.SHAKE)
  if(side<3)cabinet(f.sub(0,h-.084,0,4.931),l,1.902,.683)
 }
 b.box(0,6.431,0,(h-p)*2+.081,.128,(h-p)*2+.081,shade,M.METAL,15)
 b.flat(0,6.495,0,(h-p)*2+.081,(h-p)*2+.081,0x978f85,M.ROOF)
 if(!l)return
 b.box(-.824,6.601,-.374,1.062,.344,.829,0x5d5750,M.METAL,31)
 b.pole(2.146,.83,6.482,.436,.187,gray,M.METAL,.193,8)
 b.pole(2.146,.83,6.783,.253,.341,0x8e918f,M.METAL,.429,9)
 b.pipe([1.436,6.395,1.413],[1.513,6.721,1.308],.23,0xaaa69d,M.METAL,.248,9)
 for(let s of [-1,1])b.box(s*1.826,6.664,-1.435,1.936,.413,1.118,gray,M.METAL)
}
function knee(r,a,b,l){
 let w=b-a,x=(a+b)/2
 r.box(x,.568,-.065,w,.976,.169,paint,M.VERTICAL_SIDING,19)
 r.box(x,1.026,-.046,w-.002,.056,.19,white,M.METAL,51)
 if(l)r.box(x,.217,-.071,w-.004,.101,.178,0x897a72,M.STONE,3)
}
function windowRun(r,l,frames,store=false){
 let a=frames[0],b=frames[frames.length-1],w=b-a,x=(a+b)*.5,y=(head+sill)/2
 knee(r,a,b,l)
 glass(r,x,w,sill,head,0,store?.41:.34)
 for(let i=0;i<frames.length;i++){
  const v=frames[i]
  if(store&&Math.min(Math.abs(v-left),Math.abs(v-right))<.001)continue
  r.box(v,y,0,jamb,head-sill+.064,.125,al,M.METAL,15)
  if(l===2)r.front(v,y,.066,.018,head-sill,white,M.METAL)
 }
 for(let y of [sill,head])r.box(x,y,-.004,w,.062,.114,al,M.METAL,51)
}
function entrance(r,l){
 const f=r.sub(door,0)
 for(let s of [-1,1]){
  f.box(s*gap*.5,1.556,.002,.071,2.834,.151,al,M.METAL,31)
  // Both leaves stand open against the entrance. Leave the two
  // spotlight heads, clear transom and the seam between the tiles.
  const p=f.sub(s*(gap/2-.029),.044,pi*.5,0)
  glass(p,.459,.852,.324,2.237,0,.31)
  p.box(.419,.261,.004,.839,.176,.073,al,M.METAL)
  p.box(.417,2.261,0,.841,.121,.083,al,M.METAL)
  p.box(.839,1.292,0,.088,2.19,.094,al,M.METAL)
  if(l){
   p.box(.041,1.347,0,.051,2.186,.086,al,M.METAL)
   p.pole(.718,.129*s,1.037,.376,.021,chrome,M.CHROME)
   for(let y of [1.061,1.39])p.pipe([.718,y,0],[.718,y,.128*s],.021,chrome,M.CHROME,.021,8)
   p.box(.441,1.16,-.074*s,.664,.078,.067,steel,M.METAL)
   p.box(.45,1.169,-.101*s,.603,.052,.043,al,M.METAL)
  }
 }
 f.box(0,.162,.014,1.873,.014,.198,chrome,M.METAL,31)
 f.box(0,2.395,-.002,1.868,.091,.117,al,M.METAL)
 f.box(0,head,.004,1.842,.067,.119,al,M.METAL)
 glass(f,0,1.844,2.412,head,-.012,.405)
 if(!l)return
 sign(f,0,2.638,.031,.579,.157,'2280',white,'Sans',701,8)
 for(let x of [-2.286,.684]){
  const a=r.sub(x,.018)
  a.box(0,2.783,.098,.099,.211,.243,steel,M.METAL)
  a.box(0,2.695,.216,.383,.185,.162,0x262830,M.METAL)
  a.front(0,2.692,.305,.309,.124,0xd9dac7,M.MATTE)
  if(l===2)for(let i=-1;i<=1;i++)
   a.front(i*.094,2.693,.309,.062,.084,0xebe7cd,M.GLOW)
 }
}
function service(r,l){
 // Recessed serving window at the head of the covered car lane.
 // Its aluminium unit replaces one of the five window lights.
 r.box(0,1.446,-.088,1.056,2.873,.184,paint,M.VERTICAL_SIDING,19)
 r.box(0,1.978,.031,1.073,1.798,.137,al,M.METAL)
 r.front(0,2.302,.111,.943,1.025,0x566567,M.GLASS)
 r.box(0,1.131,.194,1.202,.133,.444,al,M.METAL)
 r.box(0,1.198,.178,1.239,.029,.485,chrome,M.CHROME)
 if(!l)return
 for(let s of [-1,1]){
  r.front(s*.239,1.473,.119,.419,.516,0x414745,M.GLASS)
  r.box(s*.244,1.311,.136,.372,.073,.049,gray,M.METAL)
 }
 r.box(-.599,1.582,.087,.149,.217,.136,0x35363a,M.METAL)
 r.front(-.599,1.601,.158,.111,.133,0x68737d,M.MATTE)
}
function rear(q,l){
 q.box(0,1.551,-.118,10.887,2.871,.236,paint,M.VERTICAL_SIDING,19)
 q.box(-.603,1.328,.051,1.543,2.427,.114,white,M.METAL)
 q.box(-.604,1.27,.118,1.379,2.252,.057,0xc6c1b7,M.METAL)
 q.box(-2.927,.617,.363,1.196,.967,.792,gray,M.METAL,31)
 if(!l)return
 q.box(-.098,1.156,.204,.243,.069,.133,steel,M.METAL)
 q.box(-.711,2.735,.158,.392,.163,.258,0x625953,M.METAL)
 q.box(-.711,2.692,.261,.332,.084,.104,white,M.MATTE)
 for(let i=0;i<6;i++)
  q.box(-2.927,.37+.085*i,.766,1.004,.03,.062,0x6c6d69,M.METAL)
 q.pole(4.761,.103,.174,2.808,.057,gray,M.METAL,.057,7)
}
export function exterior(r,l,g){
 if(g){
  const g0=(a,b,z,Z)=>g.rect(r,(a+b)/2,(z+Z)/2,b-a,Z-z,.031)
  g0(-half,left,-.129,.033)
  g0(right,half,-.129,.033)
  for(let s of [-1,1]){
   const x=door+s*(gap/2-.029)
   g0(x-.044,x+.044,.031,.909)
  }
  g0(half-.185,half,-back,-.105)
  g0(-half,-half+.177,-back,-.113)
  g0(-half,half,-back,-back+.163)
  g0(1.737,4.151,-back-.762,-back+.049)
  g0(-half-.425,-half,-3.699,-2.469)
  return
 }
 roof(r,l)
 windowRun(r,l,[-half,-3.926,-2.409,left],true)
 windowRun(r,l,[right,.733,3.022,half],true)
 for(let [i,x]of [-4.637,-3.174,1.242,2.363,3.598,4.777].entries())
  poster(r,l,x,2.087,i===5?.899:1.051,i)
 entrance(r,l)
 const a=r.sub(half,0,-pi*.5)
 windowRun(a,l,[0,1.921,2.912,3.875])
 a.box(8.663,1.554,-.094,9.576,2.89,.187,paint,M.VERTICAL_SIDING,19)
 let b=r.sub(-half,0,pi*.5)
 windowRun(b,l,[-2.562,-1.024,0])
 windowRun(b,l,[-4.449,-3.618])
 service(b.sub(-3.09,0),l)
 b.box(-8.9485,1.544,-.089,8.999,2.877,.178,paint,M.VERTICAL_SIDING,19)
 rear(r.sub(0,-back,pi),l)
}
