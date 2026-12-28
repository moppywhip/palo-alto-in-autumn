// West-facing open bar, directly opposite the thumb tiles overlooking
// University. The stout posts sit on the stone bartop, between the two
// bowls of citrus. Counter lamps and pierced lanterns are separate.
import {M,pi,TAU,sin,cos,rng,tint} from './palette.js'
import {roofAt,torches} from './presidentRoofPlan.js'
import {carving} from './graduatePrint.js'
import {spritz,votive} from './presidentRattan.js'
const p=pi/2,pair=[-1,1],oak=0x975430,wood=0x553420,cedar=0x693e22,walnut=0x442615,dark=0x352519,
 bronze=0x996534,brass=0xd6a556,copper=0xba632e,
 pearl=0xf1e3ce,lamp=0xffdd9e,cream=0xf5d594,green=0x416646
export function yucca(q,l,s=1){
 const R=rng(987+q.x*5.17+q.z)
 q.pole(0,0,.018,s*.651,s*.198,R.pick([0xb29370,0xc6a577,0x9a694b,0xb68f64]),M.STUCCO,.29*s,l?16:8)
 q.pole(0,0,s*.624,s*.061,s*.307,0xbf9874,M.STONE,s*.299,l?16:8)
 q.pole(0,0,s*.673,s*.017,s*.274,0x493d28,M.SOIL,s*.259,11)
 q.pole(0,0,s*.676,.237*s,.067*s,0x705433,M.BARK,.044,7)
 // Long folded blades, denser at the crown and drooping at the edge.
 const n=l===2?39:l?26:12
 for(let i=0;i<n;i++){
  const t=i/n,a=i*2.399+R.b(-.14,.14),r=R.b(.503,.921)*s*(1.13-t),
   y=(.743+.69*t+R.b(-.181,.171))*s,h=y+.322*s,g=q.sub(0,0,a)
  const w=s*R.b(.023,.061),c=R.pick([0x353b1c,0x56602a,0x43552b,0x6e723b,0x6d712c,0x717c33])
  const root=g.p(0,s*.83,0),mid=g.p(r*.54,y,-.003),tip=g.p(r,h+.389*s*t,0),A=g.p(r*.52,y+.023,-w),B=g.p(r*.477,y+.027,w)
  for(let [a,b]of [[A,mid],[mid,B]]){
   g.b.tri(root,a,b,c,M.FABRIC);g.b.tri(tip,b,a,tint(c,1.117),M.FABRIC)
   if(l===2){
    g.b.tri(root,b,a,tint(c,.876),M.FABRIC);g.b.tri(tip,a,b,c,M.FABRIC)
   }
  }
 }
}
export function ivy7(q,l,w,h){
 const R=rng(89934+q.z*239+q.x)
 q.box(0,h+.026,0,w,.098,.162,0x3e542f,M.SOIL)
 if(!l)return
 const n=Math.ceil(w/.084)
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  const len=.031+R()**3*.771,t=2+Math.round(len*11)
  for(let j=0;j<t;j++){
   const a=(j&1?1:-1)*.623+R.b(-.388,.345),c=R.pick([0x3d5b27,0x5a642b,0x385329,0x587335,0x697536])
   const X=x+.025*sin(j*1.893+i*.38),Y=h+.071-j*len/t
   const f=q.sub(X,.082+R.b(-.031,.059),a,Y),s=R.b(.032,.064)
   const tip=f.p(-a*.065,-.019-s,0),stem=f.p(0,.028+s,0),
    upper=f.p(-s,s*.533,.014),lower=f.p(s*.873,s*.477,.011)
   const mid=f.p(0,.012,.023)
   for(let [u,v]of [[tip,upper],[upper,stem],[stem,lower],[lower,tip]])
    f.b.tri(mid,v,u,c,M.FABRIC)
  }
 }
}
function spirit(a,l,R,i){
 const neck=R.b(.036,.084),r=R.b(.033,.047),body=R.b(.116,.181)
 const c=R.pick([0x425333,0x963f19,0xa07334,0xbed0c8,0x423127,0x685935,0x8ba095,0x5f7c66,0xc1b59a,0xaa753b])
 const label=R.pick([pearl,0xe2cc97,green,0x425072,0xd2ad73,0x893a28,0x30251c])
 const cap=R.pick([bronze,0x71352b,brass,0x2e2720,0x663524])
 const n=l===2?8:6
 a.pole(0,0,0,body,r,c,M.GLAZE,r,n)
 a.pole(0,0,body-.002,.035,r,c,M.GLAZE,.013,n,false)
 a.pole(0,0,body+.032,neck,.013,c,M.GLAZE,.012,n,false)
 a.pole(0,0,body+neck+.014,.033,.015,cap,M.METAL,.014,n)
 a.pole(0,0,.027,.084,r+.0014,label,M.FABRIC,r+.001,n,false)
 if(l===2){
  a.front(0,.046,r+.0025,.047,.006,brass,M.METAL)
  a.disk(0,.083,r+.0027,.014,.016,i%2?c:cap,M.METAL,6)
  a.front(0,.059,r+.003,.041,.004,cap,M.METAL)
 }
}
function mirror(q,l){
 const a=q.sub(0,.073)
 a.box(0,1.681,.022,2.318,1.094,.098,0xb5beb3,M.GLASS)
 a.box(0,1.689,.026,2.103,1.319,.119,0xbacac9,M.GLASS)
 for(let s of pair){
  a.box(0,1.697+s*.644,.083,2.103,.061,.096,brass,M.METAL)
  a.box(s*1.166,1.687,.084,.064,1.067,.096,brass,M.METAL)
  for(let d of pair){
   const start=s>0?d>0?0:pi*1.5:d>0?p:pi
   a.ring(s*1.038,1.69+d*.512,.134,.094,.094,.07,brass,M.METAL,8,start,start+p)
  }
 }
 if(!l)return
 const R=rng(409)
 for(let j=0;j<3;j++){
  const y=1.114+j*.371
  a.box(0,y,.168,2.263,.039,.197,bronze,M.METAL)
  a.front(0,y+.019,.269,2.248,.012,cream,M.GLOW)
  for(let i=0;i<16;i++){
   const x=(i-7.5)*.129+R.b(-.012,.012),z=.148+R.b(-.011,.044)
   if(j===2&&[3,4,10,14].includes(i))continue
   if((j===1||j===0)&&R()<.086)continue
   spirit(a.sub(x,z,R.b(-.359,.367),y+.02),l,R,i)
  }
  a.pipe([-1.114,y+.098,.273],[1.114,y+.098,.273],.007,brass,M.METAL,.007,6)
 }
}
function ornate(q,l,y){
 // Octagonal filigree in two tiers. Each housing has an ivory diffuser.
 const ft=2.733-y
 q.pole(0,0,y+.19,ft-.116,.009,bronze,M.METAL,.009,6)
 q.pole(0,0,y+.161,.071,.069,brass,M.METAL,.016,8)
 q.pole(0,0,y-.209,.074,.02,bronze,M.METAL,.092,8)
 q.pole(0,0,y-.162,.332,.107,lamp,M.GLOW,.106,8)
 for(let s of pair){
  q.pole(0,0,y+s*.166,.021,.151,bronze,M.METAL,.139,8)
  q.pole(0,0,y+s*.138,.027,.121,brass,M.METAL,.123,8)
 }
 if(l){
  for(let i=0;i<8;i++){
   const a=q.sub(0,0,i*pi/4)
   a.pole(.129,0,y-.16,.325,.011,bronze,M.METAL,.012,6)
   if(l===2){
    a.pole(.127,0,y-.163,.053,.018,brass,M.METAL,.014,5)
    a.pole(.127,0,y+.116,.051,.014,brass,M.METAL,.018,5)
    a.ring(0,y+.065,.112,.045,.057,.009,brass,M.METAL,7,0,pi)
   }
  }
  q.pole(0,0,y-.251,.043,.014,brass,M.METAL,.013,6)
  q.ball(0,y-.256,0,.021,bronze,M.METAL,.036,.017,5)
 }
}
function citrus(q,l){
 q.pole(0,0,.008,.071,.114,0xede0c3,M.GLAZE,.182,13)
 q.pole(0,0,.064,.024,.181,0xecd1ab,M.GLAZE,.184,13)
 for(let i=0;i<16;i++){
  const a=i*2.399,r=.143*(1-i/17)**.5
  q.ball(cos(a)*r,.091+i*.008,sin(a)*r,.043,i%3?0xf39c20:0xdb731b,M.FABRIC,.044,.045,l===2?7:5)
 }
}
function shade(q,l){
 q.pole(0,0,.005,.037,.073,brass,M.METAL,.039,11)
 q.pole(0,0,.043,.245,.012,bronze,M.METAL,.013,9)
 q.pole(0,0,.278,.059,.128,pearl,M.GLOW,.113,13)
 q.pole(0,0,.337,.069,.116,cream,M.GLOW,.068,13)
 q.pole(0,0,.406,.023,.066,pearl,M.GLOW,.017,13)
 if(l===2)for(let i=0;i<10;i++){
  const a=q.sub(0,0,i*TAU/10)
  a.pipe([.129,.274,0],[.111,.358,0],.003,bronze,M.METAL,.003,4)
  a.pipe([.111,.358,0],[.052,.421,0],.003,bronze,M.METAL,.003,4)
 }
}
export function terraceBar(b,l){
 const q=roofAt(b,472.636,22.155,p)
 q.box(0,.536,.247,5.561,1.072,.493,cedar,M.MAPLE)
 q.box(0,1.081,.259,5.624,.068,.521,pearl,M.TERRAZZO)
 mirror(q,l)
 q.box(0,.514,1.683,5.556,1.019,.454,walnut,M.MAPLE)
 for(let s of pair){
  q.box(s*2.634,.513,.913,.314,1.02,1.607,wood,M.MAPLE)
  q.box(s*2.632,1.065,.916,.393,.082,1.649,pearl,M.TERRAZZO)
 }
 q.box(0,1.067,1.754,5.825,.083,.702,pearl,M.TERRAZZO)
 q.box(0,.991,1.877,5.646,.091,.207,wood,M.MAPLE)
 q.box(0,.078,1.909,5.595,.107,.103,wood,M.MAPLE)
 if(l){
  for(let i=0;i<12;i++){
   const x=(i-5.5)*.46
   q.front(x,.536,1.918,.446,.812,0xab744a,M.SIGN,carving())
   q.box(x+.231,.539,1.925,.046,.844,.046,cedar,M.MAPLE)
   q.disk(x,.536,1.922,.141,.144,wood,M.MAPLE,14)
   q.ring(x,.537,1.929,.132,.132,.017,bronze,M.METAL,12,0,TAU)
   for(let j=0;j<6;j++){
    const a=j*pi/3
    q.disk(x+.068*cos(a),.536+.068*sin(a),1.933,.039,.039,oak,M.MAPLE,8)
   }
   q.disk(x,.538,1.936,.054,.054,cedar,M.MAPLE,9)
  }
  q.pipe([-2.566,.227,2.039],[2.566,.227,2.039],.018,brass,M.METAL,.019,9)
  for(let i=-2;i<=2;i++)q.pipe([i*1.147,.224,2.051],[i*1.147,.207,1.901],.018,bronze,M.METAL,.018,7)
 }
 for(let s of pair){
  q.box(s*2.407,1.968,1.869,.206,1.823,.211,wood,M.MAPLE)
  q.box(s*2.407,2.74,1.859,.278,.173,.283,walnut,M.MAPLE)
  q.box(s*2.409,2.655,1.183,.172,.181,2.437,wood,M.MAPLE)
  q.box(s*2.912,2.912,1.154,.105,.41,2.46,cedar,M.MAPLE)
 }
 q.box(0,2.901,2.369,6.089,.412,.136,wood,M.MAPLE)
 q.box(0,2.684,2.423,6.137,.07,.092,walnut,M.MAPLE)
 q.box(0,2.877,1.11,5.835,.118,2.34,walnut,M.MAPLE)
 const n=14
 for(let i=0;i<=n;i++)q.box((i-n*.5)*.41,2.749,1.12,.071,.118,2.314,cedar,M.MAPLE)
 for(let j=0;j<5;j++)q.box(0,2.71,j*.446+.261,5.847,.095,.094,wood,M.PLANK)
 if(l)for(let i=0;i<41;i++)q.box((i-20)*.147,2.899,2.426,.14,.372,.032,
  tint(cedar,.831+.179*sin(i*4.594)),M.PLANK)
 ivy7(q.sub(0,2.399),l,5.983,3.113)
 for(let z of torches)ornate(q.sub(z-22.155,1.61),l,2.223)
 if(!l)return
 for(let s of pair){
  shade(q.sub(s*1.517,1.668,0,1.111),l)
  citrus(q.sub(s*2.75,1.769,0,1.114),l)
  const a=q.sub(s*1.834,.231,0,1.118)
  a.pole(0,0,.001,.198,.089,copper,M.METAL,.115,11)
  for(let i=0;i<21;i++){
   const f=a.sub(0,0,i*2.4)
   const x=.134+.13*sin(i)
   f.pipe([0,.14,0],[x,.57+.17*sin(2.391*i),0],.013,green,M.FABRIC,.003,5)
  }
 }
 for(let i=0;i<6;i++){
  const x=-2.085+i*.815
  votive(q,x,1.114,1.811,l)
  if([2,3,5].includes(i))spritz(q,x+.135,1.114,1.947,i,l)
 }
 for(let i=0;i<5;i++){
  const x=-.679+i*.116,c=i%2?brass:copper
  q.pole(x,1.591,1.114,.136,.029,c,M.METAL,.041,7)
  q.pole(x,1.591,1.246,.052,.042,c,M.METAL,.019,7)
  q.pole(x,1.591,1.298,.021,.022,c,M.METAL,.022,7)
 }
}
