// The low green arbor sits in the break between the two pitched roofs.
// A second flight serves the east wing, tucked behind the street trees.
import {Frame,unit} from './mesh.js'
import {pi,rng,tint,M,sin} from './palette.js'
import {flight} from './siteSteps.js'
import {strapLeaves} from './straps.js'
import {skirt} from './gardenConifers.js'
import {sign} from './atlas.js'
import {bush,tuft,pots} from './garden.js'
import {lobby,grade,pine,paint,sage,trim,screen,siding,cedar,iron} from './hawthorneWings.js'

const smoke=0x725d48,slate=0x7c7769
const old=0xa59d89,stone=0xc1b5a1,crimson=0xc03336
const main=flight(110.434,-435.004,0,2.779,.148,6,.319,grade,lobby)
const east=flight(133.233,-436.923,0,1.715,.118,6,.306,grade,lobby)
const drop=flight(main.x,-443.706,pi,2.37,.073,6,.327,grade,lobby)
const other=flight(east.x,-442.191,pi,1.764,.111,6,.348,grade,lobby)
const stairs=[main,east,drop,other]
const faces=[[87.68,104.212,-436.644],[104.212,108.968,-438.859],
 [111.906,116.893,-437.574],[116.893,132.347,-435.628],[134.103,158.315,-435.763]]
const beds=[[87.715,108.513],[112.321,132.317],[134.224,159.525]]
const start=-454.9205,sidewalk=-431.638

function stairEdge(q,s,step,l){
 const rise=lobby-grade,depth=step.run
 const x=s*(step.w*.5+.084)
 const f=q.sub(x,0)
 const p=(x,y,z)=>f.p(x,y,z)
 for(const a of [-1,1]){
  const u=a*.064
  f.b.quad(p(u,lobby-.293,0),p(u,grade-.169,depth),p(u,grade+.789,depth),
   p(u,lobby+.873,0),paint,screen,[a,0,0])
 }
 f.beam([0,lobby+.874,0],[0,grade+.795,depth],.069,.178,trim,M.PLANK)
 f.box(0,lobby+.197,0,.164,1.458,.154,pine,M.PLANK,15)
 f.box(0,.488,depth,.159,.891,.144,pine,M.PLANK,31)
 if(l){
  for(let j=0;j<3;j++)f.box(-s*.153,lobby+.707-rise*(j/2),j*.5*depth,.207,.061,.049,iron,M.METAL)
  f.pipe([-s*.238,lobby+.939,-.121],[-s*.238,grade+.939,depth+.153],.031,iron,M.METAL)
 }
}
function arbor(b,l){
 const f=new Frame(b,main.x,main.z)
 for(const s of [-1,1]){
  const x=s*1.531
  f.box(x,1.785,-.173,.212,3.346,.231,trim,M.PLANK)
  f.box(x,2.318,-1.423,.134,2.337,2.362,sage,screen)
  for(const z of [-.26,-2.592]){
   f.box(x,2.394,z,.221,2.52,.187,pine,M.PLANK)
   f.beam([x,2.792,z],[x-s*.604,3.416,z],.131,.131,pine,M.PLANK)
  }
  f.box(x,3.431,-1.419,.171,.184,3.832,trim,M.PLANK)
  f.box(x,3.803,-1.423,.174,.082,3.467,trim,M.PLANK)
  if(l){
   const k=f.sub(x,0)
   k.box(0,2.54,.004,.133,.278,.084,iron,M.METAL)
   k.box(0,2.523,.064,.11,.202,.073,0xedc995,M.GLOW)
   k.box(0,2.676,.047,.169,.065,.194,pine,M.METAL)
  }
 }
 for(let j=0;j<13;j++){
  f.box(0,3.589,-3.146+j*.278,3.726,.169,.111,pine,M.PLANK)
  if(l)f.box(-1.684+j*.28,3.676,-1.426,.081,.072,3.347,trim,M.PLANK)
 }
 f.box(0,3.589,.289,3.713,.293,.125,pine,M.PLANK)
 f.box(0,3.739,.291,3.846,.049,.186,trim,M.PLANK)
 sign(f,0,3.598,.372,.559,.26,'275',0xfff3d9,'Georgia',580,3)
 // Apartment directory and entry buzzer on opposite jambs.
 const a=f.sub(1.387,-.728,pi/2)
 a.box(0,2.489,0,.381,.645,.104,iron,M.METAL)
 a.front(0,2.521,.058,.31,.484,0xadac92,M.METAL)
 if(l){
  a.front(0,2.665,.069,.197,.093,0x20312c,M.GLASS)
  for(let j=0;j<4;j++)for(let i=-1;i<2;i++)a.box(.054*i,2.551-.054*j,.082,.04,.036,.032,0x464641,M.METAL,31)
  const n=f.sub(-1.382,-.886,-pi/2)
  n.box(0,2.561,0,.847,.681,.092,pine,M.PLANK)
  n.front(0,2.561,.054,.774,.616,0xe1d8bc,M.MATTE)
  for(let j=0;j<11;j++)for(let i of [-1,1])n.front(.177*i,2.807-j*.049,.061,.298,.01,0x726a5d,M.MATTE)
 }
}
function panel(f,w,l,bars){
 f.box(0,.979,-.752,w,.258,1.624,cedar,M.PLANK)
 f.box(0,1.798,0,w,1.473,.11,paint,screen)
 f.box(0,2.559,0,w+.034,.065,.169,trim,M.PLANK)
 const n=Math.ceil(w/3.16)
 for(let i=0;i<=n;i++)f.box((i/n-.5)*w,1.394,-.116,.149,2.363,.146,sage,M.PLANK,15)
 if(!bars)return
 f.front(0,.53,-.659,w,.879,0x262324,M.MATTE)
 for(let j=0;j<Math.round(w/.169);j++){
  if(!l&&j%4)continue
  f.box(-w*.5+.137+j*.169,.544,-.177,.023,.856,.032,0x716c5b,M.IRON,13)
 }
}
function screens(f,l){
 for(const [i,[a,b,z]]of faces.entries()){
  panel(f.sub((a+b)/2,z),b-a,l,true)
  const depth=(i<2?-438.679:-437.281)-z
  if(Math.abs(depth)<.204)continue
  for(const x of [a,b])f.box(x,1.74,z+depth/2,.111,1.617,Math.abs(depth),sage,screen)
 }
 // Where the narrow flight emerges, a low section reveals a row
 // of planted tubs on the west side of the stair.
 const n=f.sub(east.x,-435.722)
 if(l){
  const r=rng(30371)
  for(let i=0;i<6;i++){
   const x=-1.429-i*.423,k=[0x994937,0x64737c,0x304f74,0x918d7a,0x85665f,0x583f32][i]
   n.pole(x,-.063,2.601,.316,.144,k,M.STONE,.213,9)
   n.pole(x,-.063,2.882,.059,.214,tint(k,1.169),M.STONE,.217,9)
   bush(n,x,2.965,-.063,.279,r.b(.346,.614),0x446538,r,l,i===0?crimson:0)
  }
 }
}

// Canna flower spikes at the east post. Each blade folds inward along
// its midrib and opens on a different side of the clump.
function flowers(q,l){
 const b=q.b,r=rng(1303)
 for(let j=0;j<5;j++){
  const u=.113*j-.18,v=r.b(-.094,.244),h=r.b(1.037,1.469)
  const a=r.b(-.257,.137)
  q.pipe([u,0,v],[u+a,h,v+.017],.014,0x576935,M.PLANK,.007,5)
  const stem=q.sub(u+a,v+.017,0,h)
  for(let i=0;i<8;i++){
   const f=stem.sub(0,0,i*2.3999+j,.022*i)
   const w=r.b(.026,.06),d=r.b(.043,.161),y=r.b(.061,.145)
   const c=r.pick([0xb3282b,0xe33132,0xca3730,0xed584e,0xb13c37,0xa71127])
   const n=unit(.546*f.v,.814,-.546*f.u)
   b.quad(f.p(-.011,0,0),f.p(.011,0,0),f.p(w,y,d),f.p(-w,y,d),c,126,n,[0,0,1,1])
   b.tri(f.p(-w,y,d),f.p(w,y,d),f.p(.011,y+.042,d+.013),tint(c,1.216),126,n)
   f.pole(0,0,0,.046,.015,0xec8423,M.FABRIC,.008,4)
  }
  for(let i=0;i<6;i++){
   const y=(.039+i*.136)*h,f=q.sub(u+a*y/h,v,2.39996*i+j,y)
   const h0=r.b(.207,.573),w=r.b(.042,.138),d=r.b(.21,.397)
   const c=r.pick([0x658131,0x617039,0x759247,0x627238,0x3c642c])
   for(let s of [-1,1]){
    const p=(t,w0)=>f.p(w0*w*s*sin(t*3.09),h0*t*(1.31-.342*t*t)+.042*w0*t,d*t*(1.469-.473*t))
    const count=l===2?6:3
    for(let k=0;k<count;k++){
     const t=(k+.003)/count,T=(k+.997)/count
     const n=unit(-s*.331*f.u+f.v*(1-t),.587+t,-s*.331*f.v-f.u*(1-t))
     b.quad(p(t,0),p(t,1),p(T,1),p(T,0),tint(c,(.683+.373*t)*(s>0?.907:1)),126,n,[0,t,1,T])
    }
   }
  }
 }
}
function planting(f,l){
 const r=rng(275)
 for(const [a,c]of beds){
  const w=c-a,x=(a+c)/2
  f.flat(x,.123,-433.914,w,4.267,0x8a5d37,M.SOIL)
  f.box(x,.141,-431.843,w,.069,.106,cedar,M.PLANK)
  const n=Math.ceil(w/.477)
  for(let i=0;i<n;i++){
   const u=a+(i+.5)*w/n
   const d=r.b(-435.32,-432.346)
   const h=r.b(.214,.388)
   bush(f,u,.21,d,r.b(.567,.891),h,r.pick([0x5e7739,0x315833,0x426134,0x738538]),r,l)
   if(l&&i%2===0)tuft(f,u,.123,d+.344,.641,.394,0x799545,rng(i+331))
  }
 }
 const p=f.sub(main.x,-432.481)
 for(const s of [-1,1]){
  const x=s*1.746
  p.pole(x,0,.138,.482,.171,0xd8d9c9,M.STUCCO,.259,12)
  p.pole(x,0,.584,.071,.269,0xe5dcc6,M.STONE,.272,12)
  p.pole(x,0,.64,.012,.251,0x553a2a,M.SOIL,.251,12)
  strapLeaves(p,x,.633,0,.72,1.287,0x759341,rng(s*541))
  if(s===1)flowers(p.sub(x+.284,-.691,0,.138),l)
 }
 if(l===2)for(let x of [102.29,105.681,107.162,108.612,112.957,113.686,116.069,122.619,124.837,128.174,134.361,141.262]){
  strapLeaves(f,x,.126,-432.883-.693*sin(x*852),.722,.776,0x6b813c,rng(x*3211))
 }
 if(l)for(let [x,z]of [[107.731,-441.255],[112.907,-439.607],[112.922,-443.171]])pots(f,x,z,r,l,1,crimson,lobby)
}

function landing(f,stair,back,l){
 const x=stair.x,z=back.z,d=stair.z-z,k=(stair.z+z)*.5
 const wide=stair===main,w=wide?5.581:2.076
 const h=lobby-grade
 f.box(x,lobby-h/2,k,w,h,d,smoke,M.AGGREGATE,15)
 f.box(x,lobby-.127,k,w+.101,.254,d,old,M.AGGREGATE,31)
 for(const s of [-1,1]){
  const u=x+s*(w/2-.025)
  f.box(u,lobby+.485,k,.138,1.094,d+.017,sage,screen)
  f.box(u,lobby+1.074,k,.184,.127,d+.121,pine,M.PLANK)
  for(const [step,a]of [[stair,0],[back,pi]]){
   const length=(w-step.w)*.5
   const u0=x+s*(w*.25+step.w*.25)
   if(length<.158)continue
   f.box(u0,lobby+.483,step.z,length,1.091,.097,paint,screen)
   f.box(u0,lobby+1.067,step.z,length+.064,.074,.138,pine,M.PLANK)
  }
 }
 if(!wide)return
 // Wrapping boards, treads seen in end grain and a low flat canopy
 // above the path into the inner court.
 const q=f.sub(x,-450.392)
 q.box(0,2.838,0,4.824,.197,9.235,pine,M.PLANK)
 q.box(0,2.953,0,4.777,.044,9.172,slate,M.ROOF)
 const bottom=drop.z-drop.run
 f.flat(x,grade,(start+bottom)*.5,4.221,bottom-start,stone,M.AGGREGATE)
 for(const s of [-1,1]){
  for(const z of [-4.464,-1.531,1.477,4.469]){
   q.box(s*2.067,1.394,z,.172,2.843,.183,trim,M.PLANK,15)
   if(l)q.box(s*2.067,.384,z,.227,.456,.227,old,M.CONCRETE,31)
  }
  q.box(s*2.067,2.654,0,.162,.222,9.174,pine,M.PLANK)
  q.box(s*2.061,.692,0,.096,1.158,9.141,sage,screen)
  q.box(s*2.061,1.262,0,.146,.083,9.138,trim,M.PLANK)
 }
 if(!l)return
 for(let j=0;j<12;j++)f.flat(x,lobby+.005,z+d*(j+.39)/12,w-.163,.022,cedar,M.PLANK)
 for(const z of [-3.217,.162,3.187]){
  q.box(0,2.718,z,.297,.108,.311,trim,M.METAL)
  q.box(0,2.644,z,.234,.059,.255,0xffe2a9,M.GLOW)
 }
}
function fixture(f,l){
 const q=f.sub(93.602,-429.095)
 q.pole(0,0,.128,.899,.064,trim,M.METAL,.064,8)
 q.pole(0,0,.872,.113,.079,pine,M.METAL,.076,8)
 q.box(0,1.061,0,.198,.184,.188,pine,M.METAL)
 if(l)q.pole(0,0,1.134,.057,.115,0x526858,M.METAL,.103,l===2?12:8)
}
export function gateDraw(b,_,l){
 const f=new Frame(b)
 for(const step of stairs){
  const ground=new Frame(b,step.x,step.z,step===main||step===east?0:pi)
  ground.flat(0,.135,step.run*.46,step.w,step.run*1.111,smoke,M.SOIL)
  step.draw(b,l,cedar,trim,true)
  if(step===main||step===east){
   const k=f.sub(step.x,step.z)
   for(const s of [-1,1])stairEdge(k,s,step,l)
   const apron=sidewalk-step.z-step.run
   k.flat(0,grade,step.run+apron*.5,step.w+.16,apron,stone,M.AGGREGATE)
  }
 }
 landing(f,main,drop,l)
 landing(f,east,other,l)
 const bottom=other.z-other.run
 f.flat(east.x,grade,(start+bottom)/2,2.048,bottom-start,old,M.AGGREGATE)
 arbor(b,l)
 screens(f,l)
 planting(f,l)
 fixture(f,l)
 skirt(b,l,104.963,-435.351,[
  [1.112,4.549,3.466,.231],[.655,6.021,4.103,.794],[2.761,4.981,4.591,.54],[1.636,5.125,4.954,.598],
  [.111,5.8,4.625,.219],[2.039,6.68,5.801,1.011],[1.044,6.972,5.983,.68],[2.37,7.744,4.653,.733]],81273)
 skirt(b,l,115.256,-434.974,[
  [2.349,5.531,4.54,.909],[1.004,4.676,2.932,.578],[.163,5.684,4.35,.471],
  [2.751,6.868,3.542,.422],[1.737,6.952,5.164,.91],[.793,6.803,4.05,1.215]],557)
 skirt(b,l,120.44,-435.75,[
  [1.004,4.358,3.563,.576],[.434,5.411,5.141,.879],[2.071,5.69,5.096,.441],
  [2.72,6.732,4.97,.577],[1.428,7.827,5.316,1.227],[.806,8.147,5.679,1.248]],1249)
}
export function gateWalls(g){
 const q=new Frame(null)
 for(const step of stairs)step.walls(g)
 for(const s of [-1,1]){
  g.rect(q,main.x+s*2.084,-450.379,.178,9.146,.058)
  g.rect(q,main.x+s*2.788,(main.z+drop.z)*.5,.128,main.z-drop.z,.073)
  g.rect(q,main.x+s*1.531,-436.326,.226,2.859,.061)
  g.disc(main.x+s*1.735,-432.497,.272)
  for(const x of [-435.015,-443.678])g.rect(q,main.x+s*2.036,x,1.508,.119,.053)
  g.rect(q,east.x+s*.997,(east.z+other.z)*.5,.127,east.z-other.z,.04)
 }
 g.disc(93.602,-429.095,.109)
 for(const [a,c,z]of faces)g.rect(q,(a+c)/2,z,c-a,.124,.057)
 for(const x of [104.212,116.893])g.rect(q,x,-436.836,.126,2.149,.072)
}
export function gateGrade(x,z){
 for(const step of stairs){
  const y=step.grade(x,z)
  if(y!=null)return y
 }
 if(Math.abs(x-main.x)<2.844&&z>=drop.z&&z<=main.z)return lobby
 if(Math.abs(x-east.x)<1.08&&z>=other.z&&z<=east.z)return lobby
 if(z>start&&(Math.abs(x-main.x)<(z<drop.z?2.119:1.453)||Math.abs(x-east.x)<1.032))return grade
 return null
}
