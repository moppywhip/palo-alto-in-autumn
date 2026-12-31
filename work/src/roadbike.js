// A compact, true-scale bicycle mesh. Local +x toward the fork and +z
// toward the drivetrain. Radius, rim height, gearing and control hardware
// change together for a road, track, gravel, mountain or utility frame.
import {pi,TAU,M,sin,cos,abs,round,hypot,clamp,max,min,tint} from './palette.js'
import {pic,textFit} from './atlas.js'
import {unit} from './mesh.js'
const rubber=0x232326,brake=0x383539,alloy=0xc2bfbb,cable=0x312d2b
const spoke=0x918f8b,graphite=0x393738,cork=0xc19962,white=0xf9eae0
export const race=0,classic=1,gravel=2,mountain=3,cityBike=4
const frames=[
 [0xe3ddcf,0x53585a,0x214356,0xa92c1d,0x958979],
 [0xa71812,0xf4deaf,0x2e6956,0x3a5888,0x796194],
 [0x73734c,0x282326,0x1c6678,0xc7825a,0xd9cdaa],
 [0x325666,0xec8431,0x514c41,0xe4e63f,0x323439],
 [0xe6dcba,0x6a7672,0x31495d,0x99453d,0x2d332d]
]
// Parametric cross-section in radius, axial distance and radial/axial normals.
function spin(f,x,y,profile,n){
 let b=f.b,N=profile.length
 b.space(n*N,n*(N-1)*6)
 let base=b.vi
 for(let j=0;j<n;j++){
  let a=j*TAU/n,S=sin(a),C=cos(a)
  for(let k=0;k<N;k++){
   const [r,z,s,v,c,m]=profile[k]
   const p=f.p(x+r*C,y+r*S,z)
   const normal=[f.u*C*s-f.v*v,S*s,f.v*C*s+f.u*v]
   b.vert(p,normal,c,m||18,r,.1)
   let i=base+N*j+k,t=base+N*((j+1)%n)+k
   if(k!==0){b.idx(i-1,t-1,t);b.idx(i-1,t,i)}
  }
 }
}
function wheel(f,x,r,radial,kind,rich,tan){
 const n=rich?34:20
 const w=kind===mountain?.029:kind===gravel?.021:.014
 const a=r-w,h=kind===race?.048:kind===classic?.016:.023
 const side=tan?cork:rubber
 const finish=kind===classic?alloy:brake
 let tau=r-w*1.644
 let profile=[
  [tau-h,-.004,-1,0,finish],
  [tau,-w*.826,-.216,-.976,finish],
  [a,-w,.227,-.974,side],
  [r,0,1,0,rubber],
  [a,w,.227,.974,side],
  [tau,w*.826,-.216,.976,finish],
  [tau-h,.004,-1,0,finish],
  [tau-h,-.004,-1,0,finish]
 ]
 if(rich){
  profile.splice(3,0,[a+.77*w,-.712*w,.76,-.65,rubber])
  profile.splice(5,0,[a+.77*w,.712*w,.76,.65,rubber])
 }
 spin(f,x,r,profile,n)
 // Stagger the heads of the spokes between the two flanges. Cross the
 // drive side and leave the smaller front hub radially laced.
 const count=rich?(radial?20:28):12
 const b=f.b
 for(let i=0;i<count;i++){
  const t=i*TAU/count,s=i%2?1:-1,phase=t+(radial?0:(i%4<2?-.714:.714))
  let R=tau-h+.003,d=rich?.00121:.00178,
   A=x+cos(phase)*.026,B=r+sin(phase)*.026,Z=s*.028,
   X=x+cos(t)*R,Y=r+sin(t)*R,u=-sin(t)*d,v=cos(t)*d
  b.quad(f.p(A-u,B-v,Z),f.p(X-u,Y-v,0),f.p(X+u,Y+v,0),f.p(A+u,B+v,Z),spoke,M.METAL,[-f.v,0,f.u])
 }
 f.pipe([x,r,-.05],[x,r,.057],.016,finish,17,.016,8)
 if(!rich)return
 for(let s of [-1,1]){
  f.pipe([x,r,s*.024],[x,r,s*.03],.027,finish,17,.027,13)
  f.pipe([x,r,.05*s],[x,r,.065*s],.01,alloy,19,.009,7)
 }
 if(kind!==classic){
  for(let i=0;i<7;i++){
   let a=TAU*i/7
   f.pipe([x+.019*cos(a),r+.019*sin(a),-.035],[x+.071*cos(a+.35),r+.071*sin(a+.35),-.035],.006,alloy,M.METAL,.004,4)
  }
  f.ring(x,r,-.038,.061,.061,.012,alloy,M.METAL,20,0,TAU)
 }
 f.pipe([x+.128,r+tau-h-.027,0],[x+.119,r+tau-h-.047,0],.004,alloy,17,.003,5)
}
function mark(f,kind,c,crank,head){
 const a=kind===classic?'PALO ALTO':kind===gravel?'GRAVEL':''
 if(!a)return
 let t=pic('frame-'+a,189,21,(g,w,h)=>{
  textFit(g,a,w/2,h*.51,w-7,h*.819,'Narrow',670,kind===classic?'#f9e080':'#f9f5ec',4,true)
 })
 const [x,y]=crank,dx=head[0]-x,dy=head[1]-y
 const w=.389/hypot(dx,dy)
 for(let d of [-1,1]){
  const z=d*(kind===classic?.017:.024)
  let p=(s,H)=>f.p(x+dx*(.53+s*w)-dy*H,y+dy*(.53+s*w)+dx*H,z)
  f.b.quad(p(-.5*d,-.025),p(.5*d,-.025),p(.5*d,.025),p(-.5*d,.025),white,M.POSTER,[-d*f.v,0,d*f.u],t)
 }
}
function gear(f,x,y,base,classic,rich){
 const z=.076
 f.pipe([x,y,-.061],[x,y,.069],.028,base,17,.031,8)
 f.ring(x,y,z,.072,.072,.021,base,M.METAL,rich?24:12,0,TAU)
 f.pipe([x-.423,y+.082,.048],[x-.423,y+.082,.069],.063,graphite,17,.04,11)
 for(let d of [-1,1]){
  let a=[x,y,(z+.012)*d],p=[x+.097*d,y+.132*d,(z+.016)*d]
  f.pipe(a,p,.013,base,17,.009,5)
  f.box(p[0],p[1],p[2]+.037*d,.061,.012,.071,brake,M.METAL)
 }
 if(!rich)return
 for(let i=0;i<5;i++){
  let t=i*TAU/5
  f.pipe([x,y,z],[x+cos(t)*.084,y+sin(t)*.084,z],.009,base,17,.008,4)
 }
 f.pipe([x,y+.085,.068],[x-.423,y+.141,.058],.004,alloy,17,.004,4)
 f.pipe([x,y-.083,.069],[x-.359,y-.038,.062],.005,alloy,17,.005,4)
 f.pipe([x-.359,y-.038,.062],[x-.441,y+.081,.065],.012,brake,17,.018,5)
 f.pipe([x-.42,y+.078,.07],[x-.421,y+.078,.079],.037,base,17,.03,13)
 for(let i=0;i<5;i++)f.pipe([x-.423,y+.082,.063-i*.004],[x-.423,y+.082,.061-i*.004],.041+i*.004,alloy,17,.041+i*.004,12)
}
export function roadBike(f,l,kind=0,variant=0,color=0){
 const rich=l>=2,mtb=kind===mountain,classicBike=kind===classic,town=kind===cityBike
 const tan=classicBike||kind===gravel||variant%4===2
 const colorway=color||frames[kind][variant%5],trim=classicBike?alloy:graphite
 const tires=mtb?.361:town?.336:.346
 const rear=-.531,crank=[rear+.423,tires-.082,0],post=[-.271,.779,0]
 const slope=classicBike?.832:mtb?.602:town?.396:.713
 const head=[mtb?.466:.409,mtb?.689:town?.754:.766,0],headEnd=[head[0]-.05,head[1]+.135,0]
 const hub=mtb?.604:.528
 wheel(f,rear,tires,false,kind,rich,tan)
 wheel(f,hub,tires,true,kind,rich,tan)
 const w=classicBike?.015:town?.029:.021
 const pipe=(p,q,r,c=colorway,R=r)=>f.pipe(p,q,r,c,M.METAL,R,rich?8:5)
 pipe(crank,[-.277,.821,0],w)
 pipe([-.119-(slope-.28)*.291,slope,0],[headEnd[0]+.014,headEnd[1]-.026,0],w*.922)
 pipe(crank,head,town?.054:w*1.151,colorway,town?.041:w*1.077)
 pipe(head,headEnd,w*1.226)
 if(rich)mark(f,kind,colorway,crank,head)
 for(let d of [-1,1]){
  const x=mtb?.072:.051
  let drop=[rear,tires,d*x]
  pipe(drop,[-.11,crank[1],d*.031],.013,colorway,.016)
  pipe(drop,[-.226,mtb?.627:.709,d*.019],.009,colorway,.011)
  const v=[hub,tires,d*x]
  if(mtb){
   pipe(v,[hub-.076,.595,d*x],.024,graphite,.021)
   pipe([hub-.076,.595,d*x],[head[0],.712,d*x],.014,brass,.014)
   pipe([head[0],.712,d*x],head,.021,trim)
  }else{
   const c=classicBike?alloy:colorway
   let p=[hub-.051,tires+.073,d*.047]
   pipe(v,p,.009,c,.012)
   pipe(p,[head[0],head[1],d*.019],.013,c,.021)
  }
 }
 gear(f,crank[0],crank[1],trim,classicBike,rich)
 // Seat post, rails, leather cover.
 let Y=.956+((variant*3)%7)*.009
 pipe([-.261,.771,0],[-.321,Y-.035,0],.014,trim)
 f.ball(-.331,Y+.008,0,.089,classicBike?0x683e25:rubber,M.MATTE,.022,.077,rich?10:6)
 f.ball(-.247,Y+.001,0,.094,classicBike?0x683e25:rubber,M.MATTE,.016,.027,6)
 for(let d of [-1,1])pipe([-.364,Y-.017,d*.038],[-.199,Y-.01,d*.021],.006,alloy)
 const grip=classicBike?0xb57b47:rubber
 const y=town?1.129:mtb?.982:.942
 let stem=[headEnd[0]-.02,y-.041,0]
 pipe(headEnd,stem,.016,trim)
 let center=[stem[0]+.094,y,0]
 pipe(stem,center,.018,trim)
 function run(points,r,c){
  for(let i=1;i<points.length;i++)pipe(points[i-1],points[i],r,c)
 }
 // The drops share a straight top bar and a single set of frame bands.
 const bend=.194*.787
 if(!mtb&&!town)pipe([center[0],y,-bend],[center[0],y,bend],.014,trim)
 if(rich)for(let j of [0,.041,.064])pipe([-.245-j*.28,.705+j,0],[-.25-j*.28,.726+j,0],w+.002,j===0?0xe1bb72:alloy)
 for(let s of [-1,1]){
  const x=center[0],a=s*(town?.267:mtb?.332:.194)
  if(mtb||town){
   let g=[x-.062,y+.024,a]
   pipe(center,g,.012,trim)
   pipe([x-.038,y+.016,a*.67],g,.018,grip)
   pipe([x-.024,y+.016,a*.663],[x+.016,y+.003,a*.944],.009,trim)
  }else{
   pipe([x,y,s*bend],[x+.021,y,a],.014,trim)
   const hood=[x+.114,y-.021,a]
   run([[x+.017,y,a],[x+.077,y,a],hood,[x+.12,y-.076,a*1.021],[x+.086,y-.126,a*1.043],[x-.012,y-.13,a*1.053]],.015,grip)
   pipe(hood,[x+.142,y+.028,a],.021,grip,.017)
   pipe([x+.149,y+.016,a],[x+.152,y-.077,a],.009,trim,.006)
  }
  if(rich){
   run([[x+.07,y-.014,a*.79],[x+.023,y-.126,a*.651],[x-.107,y-.175,a*.144],[x-.165,y-.101,.019*s]],.003,cable)
  }
 }
 if(rich){
  for(let d of [-1,1]){
   const z=.029*d
   run([[.041,.437,z],[.011,.486,z],[.111,.578,z],[.178,.609,z]],.004,trim)
  }
  if(variant%2)pipe([-.018,.445,0],[.124,.587,0],.032,variant%3?alloy:brake,.034)
 }
}
const brass=0xc69136

