// Webster Wood, Goodwin B. Steinberg Associates, 1978.
// The flats really do repeat. Their plans differ in the ground-floor
// bedroom wings, decks, which way the stairs face and the roof returns.
// Values below register each flat-topped roof to the measured ridge, not
// to the frontage chosen by the automatic parcel matcher.
import {clippedBed} from './understory.js'
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {skin,pair} from './eastHomeParts.js'
import {slider,boxDoor} from './eastHomeModern.js'
import {sconce,downspout} from './woodwork.js'
import {bush,tuft,pots} from './garden.js'

const h=pi*.5,cedar=0xaf8b69,black=0x372e27,coffee=0x46372c,deck=0x503b2e
const trim=0xf2f0e9,bronze=0x544940,shingle=0x564f47,roof=0x80776a
const glass=0x77848b,base=.179,upper=2.976,peak=4.164,pitch=.632,core=7.157
// Roof x, z, orientation, flat crown level, rear lean-to limits, extra
// room and terrace on one side, garden facing the shared path or curb.
const sites={
 56064:[701.98,587.031,h+.012,7.2,0,9.816,0,1],
 56087:[749.732,584.024,pi-.025,7.23,10.407,10.724,0,2],
 56081:[809.969,585.518,pi+.022,7.397,0,0,0,1],
 56277:[830.836,584.054,pi,7.322,0,0,0,2],
 56077:[741.158,609.023,-h+.026,7.206,10.038,9.181,0,3],
 56169:[771.244,623.124,pi-.012,7.317,9.141,10.928,-11.11,2],
 56165:[800.529,623.661,pi-.003,7.323,10.079,10.791,0,3],
 56172:[833.044,623.352,h+.013,7.27,0,0,0,1],
 56075:[715.698,628.293,-.006,7.35,0,10.95,11.068,2],
 56076:[743.073,634.614,pi-.005,7.304,10.674,10.814,0,3],
 56073:[705.699,653.033,-h-.026,7.25,10.349,10.432,0,1],
 56177:[746.675,657.407,h-.013,7.27,10.671,10.596,0,2],
 56179:[725.166,671.612,-.021,7.26,0,0,0,1],
 56180:[703.211,680.71,-h+.008,7.24,10.921,11.231,10.644,2]
}
const tone=id=>tint(cedar,.927+(id*533)%13*.009)
function run(q,x,y,z,X,Y,Z,w,c){
 q.beam([x,y,z],[X,Y,Z],w,w,c,M.PLANK)
}
function panel(q,l,w,lo,hi,c){
 q.front(0,(lo+hi)*.5,.014,w,hi-lo,c,M.CLAP)
 if(l<2)return
 for(let y=base+.198;y<hi;y+=.23){
  if(y<lo+.015)continue
  q.front(0,y,.021,w-.029,.013,tint(c,.72))
  q.front(0,y+.011,.023,w-.029,.009,tint(c,1.14))
 }
}
function sash(q,l,x,y,w,h,n,drop,sliding=false){
 q.box(x,y,.042,w+.281,h+.291,.072,coffee,M.PLANK,31)
 q.front(x,y,.091,w+.106,h+.121,trim)
 slider(q,l,x,y,.103,w,h,n,trim,drop,sliding?0x688181:glass)
 if(l===2){
  q.box(x,y+h*.5+.137,.101,w+.342,.056,.198,black,M.PLANK,31)
  q.front(x,y-h*.5-.137,.109,w+.286,.02,0x2c221a)
 }
}
function louver(q,l,x,y,w){
 q.box(x,y,.062,w,.674,.113,coffee,M.PLANK)
 q.front(x,y,.126,w-.094,.526,black)
 if(l)for(let j=-3;j<=3;j++){
  q.box(x,y+.076*j,.159,w-.103,.036,.073,0x775437,M.PLANK,31)
 }
}
function shingleFace(q,a,b,c,d,l,tone=shingle){
 const xyz=p=>q.p(...p)
 const [A,B,C,D]=[a,b,c,d].map(xyz)
 const u=B[0]-A[0],v=B[1]-A[1],w=B[2]-A[2],x=D[0]-A[0],y=D[1]-A[1],z=D[2]-A[2]
 const det=w*x-u*z
 const front=det>0?[A,B,C,D]:[B,A,D,C]
 q.b.quad(...front,tone,M.ROOF)
 if(!l)return
 const under=front.map(([x,y,z])=>[x,y-.116,z]).reverse()
 q.b.quad(...under,coffee,M.PLANK)
}
function rake(q,l,x,y,X,Y,z){
 q.beam([x,y-.084,z],[X,Y-.084,z],.194,.142,coffee,M.PLANK)
 if(l)q.beam([x,y+.008,z],[X,Y+.008,z],.046,.167,black,M.METAL)
}
function hood(q,l,w,z,Z,y,Y){
 shingleFace(q,[-w/2,Y,Z],[w/2,Y,Z],[w/2,y,z],[-w/2,y,z],l)
 q.box(0,Y-.094,Z,w+.167,.188,.153,coffee,M.PLANK)
 for(let s of pair){
  const u=w*.5*s
  run(q,u,y-.068,z,u,Y-.068,Z,.151,deck)
 }
}
function roofSide(q,l,s,t,limit,z,Z,c){
 // Slope uninterrupted from the top flat to just above the first
 // floor at the flared end. A shorter slope returns on the other side.
 const inner=peak*s,outer=(limit+.224)*s,Y=t-(limit+.224-peak)*pitch
 shingleFace(q,[outer,Y,Z],[outer,Y,z],[inner,t,z],[inner,t,Z],l)
 q.box(outer,Y-.111,(z+Z)/2,.147,.227,Z-z+.057,coffee,M.PLANK)
 if(l)q.box(outer,Y-.016,(z+Z)/2,.165,.061,Z-z+.114,black,M.METAL)
 if(limit>core){
  const low=t-(limit-peak)*pitch
  const d=z<0?-1:1
  const a=core*s,b=limit*s,yi=t-(core-peak)*pitch
  const v=d>0?.924:-.324
  const plane=q.sub(0,d>0?Z-v:z-v,d>0?0:pi)
  plane.b.tri(plane.p(a*d,low-.025,0),plane.p(b*d,low-.025,0),plane.p(a*d,yi,0),c,M.CLAP,[-plane.v,0,plane.u])
  const ret=d>0?z+.068:Z-.091
  if(l){
   q.b.tri(q.p(a,low-.017,ret),q.p(a,yi,ret),q.p(b,low-.018,ret),c,M.CLAP,[q.v*d,0,-q.u*d])
   rake(q,l,a,yi,outer,Y,ret-(d>0?.045:-.045))
  }
  rake(q,l,a,yi,outer,Y,d>0?Z:z)
 }
}
// Two small front peaks stand proud of the full-length, nearly flat cap.
function cheeks(q,l,t,front,c){
 const z=front?6.686:6.524,tip=t-.003,w=3.429
 const eave=u=>tip-Math.abs(u-peak)*pitch
 const a=front?3.57:3.155,Y=eave(a)
 for(let s of pair){
  const face=q.sub(0,z),x=(core+a)*.5*s
  const A=peak*s,B=a*s,C=core*s
  const D=(core+.225)*s
  const b=eave(core)
  panel(face.sub(x,0),l,core-a,.158,b-.006,c)
  const p=(u,y)=>face.p(u,y,.009)
  const N=[-face.v,0,face.u]
  face.b.tri(p(A,tip),p(B,Y),p(B,b-.048),c,M.CLAP,N,[A/2.34,tip/2.34,B/2.34,Y/2.34,B/2.34,(b-.048)/2.34])
  face.b.tri(p(A,tip),p(B,b-.048),p(C,b-.048),c,M.CLAP,N,[A/2.34,tip/2.34,B/2.34,(b-.048)/2.34,C/2.34,(b-.048)/2.34])
  if(l===2)for(let y=b+.069;y<tip-.047;y+=.232){
   const z0=Math.max(a,peak-(tip-y)/pitch),z1=Math.min(core,peak+(tip-y)/pitch)
   face.front((z0+z1)*s*.5,y,.028,z1-z0,.016,tint(c,.685))
  }
  rake(face,l,B,Y,A,tip,.151)
  rake(face,l,A,tip,D,eave(core+.225),.151)
  shingleFace(q,[B,Y,z+.159],[A,tip,z+.159],[A,tip,5.021],[B,Y,5.021],l)
  if(l){
   face.box(B,2.545,.046,.121,4.768,.126,deck,M.PLANK)
   face.box(C,2.609,.047,.131,4.924,.12,deck,M.PLANK)
   downspout(face,C-s*.083,.072,b-.071,bronze,l,.109)
  }
 }
 const g=q.sub(0,5.182)
 g.box(0,t-.524,.053,w*2+.372,1.056,.118,c,M.CLAP)
 for(let u of [-1.627,1.627])louver(g,l,u,t-.595,1.141)
 hood(q,l,a*2-.075,5.158,front?7.097:6.441,t-1.024,front?t-2.157:t-1.773)
 if(l){
  g.box(0,t-.428,.126,.346,.306,.151,black,M.METAL)
  g.box(0,t-.457,.208,.266,.139,.086,0xe8e0bb,M.GLOW)
  g.box(0,t-.348,.173,.393,.122,.204,bronze,M.METAL)
 }
}
function frame(q,l,id){
 const [,,,,left,right,extra]=sites[id]
 const t=sites[id][3],c=tone(id)
 skin(q,0,-.021,2*core,10.397,.092,t-(core-peak)*pitch-.041,c,M.CLAP)
 skin(q,0,-.022,2*peak,10.39,4.875,t-.031,c,M.CLAP)
 for(let s of pair){
  const rear=(s===1?right:left)||core
  const ext=s*extra>0?Math.abs(extra):core
  skin(q,s*(core+3.57)*.5,5.902,core-3.57,1.568,.104,t-(core-peak)*pitch-.033,c,M.CLAP)
  skin(q,s*(core+3.155)*.5,-5.844,core-3.155,1.361,.101,t-(core-peak)*pitch-.038,c,M.CLAP)
  if(rear>core)skin(q,s*(core+rear)*.5,-3.436,rear-core+.014,5.838,.105,t-(rear-peak)*pitch-.036,c,M.CLAP)
  if(ext>core)skin(q,s*(core+ext)*.5,3.344,ext-core+.017,5.141,.1,t-(ext-peak)*pitch-.061,c,M.CLAP)
  roofSide(q,l,s,t,rear,-6.679,-.423,c)
  if(ext>core){
   roofSide(q,l,s,t,core,-.423,.673,c)
   roofSide(q,l,s,t,ext,.673,6.838,c)
  }else roofSide(q,l,s,t,core,-.423,6.838,c)
 }
 cheeks(q,l,t,true,c)
 cheeks(q.sub(0,0,pi),l,t,false,c)
 q.flat(0,t+.007,-.021,peak*2+.019,10.397,roof,M.ROOF)
 if(l)for(let s of pair){
  q.box(s*peak,t+.022,-.021,.126,.059,10.442,black,M.METAL)
  q.box(0,t-.081,5.201*s,peak*2+.075,.179,.163,coffee,M.PLANK)
  q.pole(s*1.745,-1.832,t,.496,.081,iron,M.METAL,.083,6)
  q.pole(s*1.745,-1.832,t+.405,.109,.127,black,M.METAL,.094,6)
 }
}
const iron=0x584c3d


function rail(q,l,w,y,height,screen=false){
 const lo=y+.109,hi=y+height-.128
 const k=Math.round(w/(screen?.112:.146))
 q.box(0,lo,.006,w,.156,.104,coffee,M.PLANK)
 q.box(0,hi,.003,w,.19,.136,coffee,M.PLANK)
 q.box(0,hi+.098,0,w+.028,.046,.167,deck,M.PLANK)
 if(!l){
  q.front(0,(lo+hi)/2,.019,w,hi-lo,tint(coffee,.838),M.PLANK)
  return
 }
 for(let i=0;i<k;i++){
  const x=(i+.5-k/2)*w/k
  if(l===2)q.box(x,(lo+hi)/2,.002,w/k*(screen?.87:.45),hi-lo,.052,i%2?coffee:deck,M.PLANK,31)
  else q.front(x,(lo+hi)/2,.023,w/k*(screen?.87:.45),hi-lo,coffee)
 }
}
function patio(q,l,id){
 const R=rng(1775+id*34.3),style=sites[id][7]
 q.box(0,upper-.134,6.136,7.226,.265,1.985,black,M.PLANK)
 q.box(0,.146,6.171,7.181,.089,2.056,0xa49786,M.CONCRETE)
 q.box(0,2.681,7.038,7.337,.271,.227,deck,M.PLANK)
 q.box(0,2.733,6.906,.186,5.134,.192,coffee,M.PLANK)
 q.box(0,2.657,5.945,.149,5.18,1.681,0x4b3c2f,M.PLANK,31)
 for(let s of pair){
  const x=1.762*s
  rail(q.sub(x,7.09),l,3.485,upper,1.101,style===2&&s>0)
  rail(q.sub(x,7.138),l,3.526,base,1.442,style!==3||s>0)
  for(let u of [0,1])sash(q.sub(0,5.179),l,1.931*s,1.175+u*(upper-base),1.982,1.97,2,R.b(-.552,.555),true)
  if(l){
   sconce(q,3.286*s,1.891,5.174,l)
   sconce(q,3.286*s,4.527,5.174,l)
   q.box(3.427*s,2.661,6.936,.137,5.035,.15,coffee,M.PLANK)
   q.box(x,5.042,6.811,3.545,.154,.133,deck,M.PLANK)
   for(let u=0;u<4;u++)q.box(s*(.663+u*.775),2.652,6.071,.062,.122,1.755,deck,M.PLANK,31)
  }
  if(l===2){
   const chair=q.sub(s*1.381,6.246,R.b(-.962,.913),upper)
   chair.box(0,.43,0,.469,.052,.477,cedar,M.PLANK)
   for(let a of pair)for(let t of pair)chair.box(a*.207,t<0?.418:.206,t*.198,.034,t<0?.842:.416,.036,deck,M.METAL)
   for(let j=0;j<3;j++)chair.box(0,.581+j*.104,-.201,.472,.064,.055,cedar,M.PLANK)
   if(R()>.378)pots(q,2.956*s,6.322,R,l,.793,0xde8953,upper+.011)
   else{
    const p=q.sub(3.018*s,5.956)
    p.box(0,3.284,0,.63,.601,.596,0x776652,M.PLANK)
    p.box(0,3.607,0,.674,.064,.607,0x957956,M.PLANK)
    p.box(0,3.463,.312,.207,.041,.052,black,M.METAL)
   }
  }
 }
 if(l===2&&(id===56179||id===56081)){
  // A small string of triangular flags under the balcony.
  let palette=[0xc38b3d,0xf2d59a,0x536158,0xad573d,0xe8b55e]
  for(let j=0;j<6;j++){
   let u=-3.388+j*.529
   const shape=x=>2.534-.298*Math.sin(pi*(x+3.388)/3.173)
   run(q,u,shape(u),7.083,u+.529,shape(u+.529),7.083,.011,deck)
   q.b.tri(q.p(u+.237,shape(u+.237)-.213,7.098),q.p(u+.378,shape(u+.378),7.096),q.p(u+.102,shape(u+.102),7.094),palette[j%5],M.FABRIC,[-q.v,0,q.u])
  }
 }
}
function flight(q,l,width=1.179,landing=1.442){
 const depth=4.409,steps=17,rise=upper-.134
 q.box(0,upper-.116,-landing*.5,width+.156,.218,landing,deck,M.PLANK)
 q.box(0,.138,depth+.454,width+.159,.064,1.308,0xb9ad94,M.CONCRETE)
 for(let s of pair){
  const x=s*(width/2+.017)
  q.box(x,upper/2,-.121,.141,upper,.153,trimPost,M.PLANK)
  q.box(x,upper/2,-landing+.173,.14,upper,.137,trimPost,M.PLANK)
  q.beam([x,upper-.111,-.061],[x,.195,depth],.264,.093,coffee,M.PLANK)
  q.beam([x,upper+1.01,0],[x,1.184,depth],.137,.102,deck,M.PLANK)
  q.beam([x,upper+1.085,0],[x,1.259,depth],.041,.156,coffee,M.PLANK)
  q.box(x,upper+.496,-.056,.104,1.121,.107,deck,M.PLANK)
  q.box(x,.698,depth,.113,1.17,.111,deck,M.PLANK)
  if(l)for(let k=1;k<(l===2?31:16);k++){
   const t=k/(l===2?31:16)
   q.box(x,upper+.522-t*rise,depth*t,.047,1.092,.042,coffee,M.PLANK,31)
  }
 }
 if(l)for(let k=0;k<steps;k++){
  const z=depth*(k+.5)/steps,y=upper-(k+1)*rise/steps
  q.box(0,y-.034,z,width+.041,.068,depth/steps+.053,0xb39e81,M.PLANK)
  if(l===2)q.box(0,y-.011,z+.112,width-.093,.032,.036,0x8d8073,M.CONCRETE)
 }
 else q.beam([0,upper,-.012],[0,.193,depth],.058,width,0xb19f86,M.PLANK)
 if(l===2)q.box(0,upper-.374,-landing*.367,.328,.101,.194,0xe7d8ad,M.GLOW)
}
const trimPost=0x514135
function entries(q,l,id,s,nav){
 const [,,,,left,right,extra]=sites[id],c=tone(id)
 const rear=s<0?left:right
 const outward=extra*s>0
 const stairs=outward?q.sub(s*9.094,.083,-s*h):q.sub(s*7.994,.993)
 const side=q.sub(s*core,.151,-s*h)
 if(nav){
  nav.rect(stairs,0,1.454,1.276,5.814,.048)
  if(rear>core)nav.rect(q,s*(core+rear)*.5,-3.452,rear-core,5.798,.046)
  if(outward)nav.rect(q,s*(core+Math.abs(extra))*.5,3.357,Math.abs(extra)-core,5.127,.064)
  return
 }
 flight(stairs,l,1.153,outward?1.982:1.431)
 if(outward)for(let d of pair)rail(stairs.sub(d*.598,-.956,-d*h),l,1.893,upper,1.069)
 else rail(stairs.sub(.594*s,-.734,-s*h),l,1.465,upper,1.06)
 if(!outward)rail(stairs.sub(0,-1.439,pi),l,1.188,upper,1.063)
 for(let j=0;j<=1;j++){
  let y=j?upper:base
  boxDoor(side.sub(0,.071,0,y),l,j?0x67513d:0x65503f,id%3===1)
  sconce(side,.672*s,y+1.642,.042,l)
  if(l)side.box(0,y+.016,.478,.774,.044,.458,0x644e39,M.FABRIC)
 }
 if(!outward){
  const e=side.sub(-s*3.413,0)
  if(id%3!==2)sash(e,l,0,1.634,1.373,1.063,2,.611)
  sash(e,l,-.244*s,4.392,1.331,1.068,2,id%2?-.508:.342)
 }
 if(!rear){
  for(let j=0;j<=1;j++)sash(side,l,s*3.783,1.617+2.768*j,1.524,1.147,2,j?.244:-.482)
 }
 if(rear){
  const corner=q.sub(s*rear,-3.453,-s*h)
  sash(corner,l,.395*s,1.621,1.844,1.112,2,id%2?.257:-.312)
  sash(q.sub((core+rear)*.5*s,-6.355,pi),l,0,1.514,Math.min(1.522,rear-core-.719),1.086,2,.453)
  if(l)for(let u of [-2.756,2.729])corner.box(u,1.529,.043,.127,2.747,.114,deck,M.PLANK)
 }
 if(outward){
  const x=Math.abs(extra)
  const room=q.sub(x*s,3.436,-s*h)
  sash(room,l,.351*s,1.58,2.343,1.238,3,-.314)
  sash(q.sub(s*(core+x)*.5,5.914),l,0,1.275,2.123,2.087,2,-.284,true)
  q.box((core+x)*.5*s,.16,6.736,x-core,.081,1.572,0xb19c7d,M.CONCRETE)
  rail(q.sub(s*(core+x)*.5,7.426),l,x-core,base,1.394,true)
  if(l===2)pots(q,s*(x-.41),6.429,rng(id),l,.754,0xe6a977,.205)
 }
 if(l===2){
  side.box(.694*s,1.271,.151,.273,.217,.163,0x727468,M.METAL)
  side.box(.694*s,.813,.107,.035,.864,.051,0x857e74,M.METAL)
  side.box(.694*s,1.294,.237,.11,.043,.026,0xefdeae)
 }
}
function windows(q,l,id){
 const R=rng(id*114.43)
 for(let s of pair){
  for(let [d,z] of [[0,6.686],[pi,-6.524]]){
   const f=q.sub(0,z,d)
   for(let j=0;j<2;j++){
    const u=d===0?5.354:5.207
    sash(f,l,u*s,1.604+j*(upper-base),1.752,1.187,2,R.b(-.618,.759))
   }
  }
  for(let j=0;j<2;j++)sash(q.sub(0,-5.221,pi),l,1.599*s,1.629+j*(upper-base),1.123,1.107,2,R.b(-.434,.76))
 }
}
function yard(q,l,id){
 const [,,,,,,,style]=sites[id]
 const R=rng(1121+id*43),green=[0x576033,0x3b5236,0x6c773d,0x445c32]
 for(let s of pair){
  q.flat(4.92*s,.124,7.36,4.189,1.121,0x846649,M.SOIL)
  for(let j=0;j<2;j++){
   let x=(4.099+j*1.454)*s
   bush(q,x,.135,7.475,.655,R.b(.56,1.157),green[(id+j+(s>0?1:0))%4],R,l)
  }
 }
 q.flat(0,.131,7.623,6.714,.954,0x76513a,M.SOIL)
 if(style===1)clippedBed(q,.47,7.652,4.559,1.086,0x475c33,l,.611,1121,.145)
 if(l){
  for(let x=-2.874;x<3.137;x+=.853){
   const high=style===1&&x> -1.8&&x<2.65
   bush(q,x,.14,7.717,R.b(.442,.677),high?R.b(1.183,1.646):R.b(.346,.937),R.pick(green),R,l,style===3?0xd99762:0)
  }
 }
 if(l===2)for(let j=0;j<11;j++)tuft(q,R.b(-6.36,6.407),.137,R.b(7.562,8.147),.313,.382,R.pick(green),R)
}
function flats(b,r,l,nav){
 const id=r[0],[x,z,a]=sites[id],q=new Frame(b,x,z,a)
 if(nav){
  for(let s of pair)entries(q,l,id,s,nav)
  nav.rect(q,0,6.171,7.144,2.007,.078)
  return
 }
 frame(q,l,id)
 windows(q,l,id)
 patio(q,l,id)
 for(let s of pair)entries(q,l,id,s)
 yard(q,l,id)
}
export const woodFlats=Object.fromEntries(Object.keys(sites).map(id=>[id,flats]))
export function installWoodFlats(data){
 for(let [key,[x,z,a]] of Object.entries(sites)){
  const r=data.b.find(r=>r[0]===Number(key))
  if(!r)continue
  const q=new Frame(null,x,z,a)
  const p=[]
  for(let [u,v] of [[-core,6.686],[core,6.686],[core,-6.524],[3.155,-6.524],[3.155,-5.221],[-3.155,-5.221],[-3.155,-6.524],[-core,-6.524]]){
   const [X,,Z]=q.p(u,0,v)
   p.push(X,Z)
  }
  r[4]=p;r[5]=0;r[6]=0;r[7]=[]
  if(r[11])r[11][2]=null
 }
 for(let [id,x,z,a,ring] of [
  [56086,724.027,586.351,pi+.012,[[-3.936,7.53],[3.936,7.53],[3.936,6.742],[7.736,6.742],[7.736,5.479],[9.074,5.479],[9.074,-5.479],[7.736,-5.479],[7.736,-6.742],[3.936,-6.742],[3.936,-7.53],[-3.936,-7.53],[-3.936,-6.742],[-7.736,-6.742],[-7.736,-5.479],[-9.074,-5.479],[-9.074,5.479],[-7.736,5.479],[-7.736,6.742],[-3.936,6.742]]],
  [56168,786.353,606.212,.006,[[.658,6.973],[6.479,6.973],[6.479,3.855],[6.574,3.855],[6.574,-3.855],[-6.574,-3.855],[-6.574,3.855],[.658,3.855]]]
 ]){
  const r=data.b.find(r=>r[0]===id)
  if(!r)continue
  const q=new Frame(null,x,z,a)
  r[4]=ring.flatMap(([u,v])=>{const [X,,Z]=q.p(u,0,v);return [X,Z]})
  r[5]=r[6]=0;r[7]=[]
  if(r[11])r[11][2]=null
 }
}


// The eight one-bedroom flats are a different plan. Two exterior
// galleries cover the entrances. There is a patio at each corner.
function galleryEnd(q,l,R){
 const w=5.992
 q.box(0,upper-.119,.996,12.041,.253,2.343,deck,M.PLANK)
 q.flat(0,.147,1.016,12.288,2.872,0xb6a483,M.AGGREGATE)
 for(let x of [-w,-3.051,0,3.051,w]){
  q.box(x,1.944,2.102,.116,3.673,.134,coffee,M.PLANK)
  if(l)q.box(x,.229,2.102,.184,.18,.187,0xbcac98,M.CONCRETE)
 }
 rail(q.sub(0,2.096),l,11.988,upper,1.069)
 for(let s of pair){
  const u=3.376*s
  for(let y of [base,upper]){
   boxDoor(q.sub(u,0,0,y),l,0x67533c)
   sconce(q,u-.698*s,y+1.651,.055,l)
   sash(q,l,1.262*s,y+1.434,1.336,1.136,2,R.b(-.332,.675))
   if(l)q.box(u,y+.018,.476,.903,.044,.466,0x9d7a57,M.FABRIC)
  }
  if(l){
   q.box(4.805*s,1.674,.188,.474,.791,.233,0x968e80,M.METAL)
   q.box(4.805*s,.821,.092,.046,1.422,.087,0x747067,M.METAL)
   q.box(4.813*s,1.739,.332,.241,.151,.051,0x3c4a43,M.GLASS)
   q.box(4.813*s,4.672,.094,.353,.198,.17,0x756458,M.METAL)
  }
  if(l===2)pots(q,2.678*s,1.756,R,l,.724,0xf0d9c2,upper+.011)
 }
}
function northEight(q,l,R){
 // Two living-room balconies separated by the bedroom projection.
 const c=0xa27f5f
 for(let s of pair){
  const side=q.sub(s*5.733,6.742)
  sash(side,l,0,1.173,2.213,1.985,2,R.b(-.532,.624),true)
  sash(side,l,0,upper+.995,2.213,1.985,2,R.b(-.483,.538),true)
  sash(q.sub(0,7.53),l,s*1.831,1.647,1.842,1.214,2,R.b(-.383,.742))
  sash(q.sub(0,7.53),l,s*1.831,4.434,1.842,1.214,2,R.b(-.453,.743))
  side.box(0,upper-.134,.892,3.734,.268,1.881,coffee,M.PLANK)
  side.box(0,.143,.874,3.776,.09,1.926,0xb19e88,M.CONCRETE)
  for(let u of [-1.804,1.804])side.box(u,2.022,1.761,.149,3.763,.149,coffee,M.PLANK)
  rail(side.sub(0,1.763),l,3.635,upper,1.061,true)
  rail(side.sub(0,1.795),l,3.625,base,1.286,false)
  for(let u of pair)rail(side.sub(u*1.796,.865,u*h),l,1.899,upper,1.076,true)
  sconce(side,-1.48,4.587,.019,l)
  if(l===2)pots(side,-.847*s,1.203,R,l,.762,0xe09771,upper+.01)
  const g=q.sub(s*5.956,6.838)
  const a=2.037,b=1.721,t=7.159,y=6.051
  g.box(0,5.757,0,a+b,.853,.123,c,M.CLAP)
  const pts=[[-a*s,y],[0,t],[b*s,y]]
  g.b.tri(g.p(-a*s,y,.046),g.p(0,t,.046),g.p(b*s,y,.046),c,M.CLAP,[-q.v,0,q.u],[0,0,a/2.34,(t-y)/2.34,(a+b)/2.34,0])
  for(let j=1;j<3;j++){
   const [[x,v],[X,V]]=pts.slice(j-1,j+1)
   shingleFace(g,[x,v,.241],[X,V,.241],[X,V,-1.772],[x,v,-1.772],l)
   rake(g,l,x,v,X,V,.24)
  }
  hood(g,l,4.256,-.076,.931,5.575,5.068)
 }
 hood(q,l,7.824,5.055,7.93,7.168,5.19)
 if(l)for(let s of pair){
  downspout(q,s*3.828,7.518,5.353,coffee,l,.338)
  q.box(s*3.836,2.724,7.553,.114,5.165,.114,deck,M.PLANK)
 }
 q.flat(0,.126,8.945,13.284,1.129,0x75573a,M.SOIL)
 for(let x=-5.867;x<6.264;x+=1.34)bush(q,x,.133,8.976,.753,R.b(.583,1.167),R.pick([0x3b5430,0x617239,0x577336]),R,l)
}
function laundry(q,l){
 const c=0x947758
 skin(q,0,-3.243,3.013,6.505,.091,2.376,c,M.CLAP)
 for(let s of pair){
  shingleFace(q,[1.814*s,2.295,.172],[1.814*s,2.295,-6.408],[0,4.098,-6.408],[0,4.098,.172],l)
  q.b.tri(q.p(0,2.291,.011),q.p(s*1.813,2.291,.011),q.p(0,4.089,.011),c,M.CLAP,[-q.v,0,q.u],[0,0,s*.831,0,0,.746])
  rake(q,l,0,4.091,s*1.845,2.294,.202)
 }
 louver(q,l,0,2.966,.748)
 boxDoor(q.sub(0,.036,0,.131),l,coffee,true)
 sconce(q,.853,1.923,.047,l)
 if(l)for(let u of pair)q.box(1.437*u,1.198,.062,.111,2.209,.111,coffee,M.PLANK)
}
function eightFlats(b,r,l,nav){
 const q=new Frame(b,724.027,586.351,pi+.012),R=rng(56086)
 const side=9.074
 if(nav){
  nav.rect(q,-9.204,8.986,3.011,6.497,.085)
  for(let s of pair){
   nav.rect(q,10.691*s,-6.946,1.182,5.541,.078)
   for(let t of pair)nav.rect(q,5.733*s,7.633*t,3.737,1.773,.064)
   for(let v of [-5.984,-3.051,0,3.051,5.984])nav.rect(q,s*11.176,v,.116,.167,.067)
  }
  return
 }
 const c=0xa4805d
 skin(q,0,0,side*2,10.957,.101,5.026,c,M.CLAP)
 skin(q,0,0,15.472,13.484,.108,5.844,c,M.CLAP)
 skin(q,0,0,7.873,15.06,.093,5.32,c,M.CLAP)
 skin(q,0,0,11.951,10.421,5.714,7.164,c,M.CLAP)
 q.flat(0,7.183,0,12.112,10.409,roof,M.ROOF)
 for(let s of pair){
  const x=s*9.457,y=5.032
  shingleFace(q,[x,y,5.765],[x,y,-5.765],[s*6.024,7.168,-5.765],[s*6.024,7.168,5.765],l)
  q.box(x,4.924,0,.168,.231,11.668,coffee,M.PLANK)
  for(let t of pair){
   const end=q.sub(0,5.476*t,t<0?pi:0)
   const a=6.033*s,b=9.401*s
   end.b.tri(end.p(a,4.981,.006),end.p(b,4.981,.006),end.p(a,7.148,.006),c,M.CLAP,[-end.v,0,end.u],[0,0,s*1.443,0,0,.926])
   rake(end,l,a,7.171,b,5.024,.281)
  }
  galleryEnd(q.sub(side*s,0,-s*h),l,R)
  flight(q.sub(s*10.694,-5.132,pi),l)
  northEight(q.sub(0,0,s<0?pi:0),l,R)
 }
 laundry(q.sub(-9.204,12.239),l)
}
function twoFlats(b,r,l,nav){
 const q=new Frame(b,786.353,606.212,.006)
 if(nav){
  nav.rect(q,-3.182,4.721,5.606,1.225,.076)
  nav.rect(q,-3.924,-4.906,4.5,1.202,.076)
  return
 }
 const c=0xaa8662
 skin(q,0,0,13.149,7.711,.095,5.076,c,M.CLAP)
 skin(q,3.568,5.29,5.819,3.365,.096,2.857,c,M.CLAP)
 // A shallow flat top between two unequal lean-to roofs. Side gables
 // follow the same profile all the way to the wall's outside skin.
 q.flat(0,7.157,-.871,13.844,3.137,roof,M.ROOF)
 for(let s of pair){
  const p=q.sub(6.576*s,0,-s*h)
  const top=[[4.061*s,5.178],[2.421*s,7.163],[-.664*s,7.155],[-4.221*s,4.981]]
  p.box(.881*s,5.969,.014,3.087,2.376,.094,c,M.CLAP)
  for(let [j,k] of [[1,0],[2,3]]){
   const [a,y]=top[j],[b,Y]=top[k]
   p.b.tri(p.p(a,y,.037),p.p(b,Y,.037),p.p(a,Y,.037),c,M.CLAP,[-p.v,0,p.u],[a/2.34,y/2.34,b/2.34,Y/2.34,a/2.34,Y/2.34])
   p.box((a+b)*.5,(4.885+Y)*.5,.017,Math.abs(a-b),Y-4.885,.023,c,M.CLAP)
   rake(p,l,a,y,b,Y,.273)
  }
  p.box(.88*s,7.061,.269,3.196,.217,.151,deck,M.PLANK)
  slider(p,l,.121*s,1.68,.052,1.637,1.249,2,trim,.537)
  slider(p,l,.186*s,4.337,.052,1.493,1.173,2,trim,-.221)
 }
 const v=q.sub(0,0,pi)
 hood(v,l,13.856,2.421,4.061,7.163,5.178)
 hood(q,l,13.807,.664,4.221,7.155,4.981)
 hood(q.sub(3.582,0),l,6.289,4.148,7.238,5.082,3.006)
 for(let s of pair){
  const g=q.sub(3.568+s*2.909,0,-s*h)
  g.b.tri(g.p(-3.728*s,2.839,.023),g.p(-3.728*s,5.282,.023),g.p(-7.23*s,2.864,.023),c,M.CLAP,[-g.v,0,g.u],[0,0,0,1.036,1.497,0])
  g.box(-s*5.476,2.843,.016,3.47,.145,.065,c,M.CLAP)
  if(s>0){
   sash(g,l,-5.395,1.594,1.658,1.073,2,-.316)
   downspout(g,-6.901,.031,2.939,coffee,l,.235)
   sconce(g,-4.173,1.883,.078,l)
  }
 }
 sash(q.sub(0,6.973),l,3.483,1.536,2.287,1.398,3,-.66)
 for(let s of pair)for(let j=0;j<2;j++)sash(v.sub(0,3.855),l,s*3.706,1.641+j*2.715,1.561,1.14,2,.429)
 for(let j=0;j<2;j++)sash(q.sub(0,3.86),l,-4.968,1.587+j*2.712,1.306,1.128,2,-.412)
 flight(q.sub(-1.467,4.694,h),l,1.038,1.434)
 for(let y of [base,upper])boxDoor(q.sub(-.698,3.856,0,y),l,deck)
 rail(q.sub(-.757,5.262),l,1.391,upper,1.026)
 const R=rng(56168)
 for(let z=1.97;z<6.388;z+=.98)bush(q,7.203,.128,z,.52,R.b(.518,.895),0x59662e,R,l)
 q.box(-3.946,upper-.088,-4.57,4.593,.206,1.681,deck,M.PLANK)
 rail(q.sub(-3.947,-5.356,pi),l,4.617,upper,1.045,true)
 for(let x of [-6.19,-1.731]){
  q.box(x,1.477,-5.351,.154,2.781,.161,coffee,M.PLANK)
  rail(q.sub(x,-4.599,h),l,1.51,upper,1.038,true)
 }
}
Object.assign(woodFlats,{56086:eightFlats,56168:twoFlats})
