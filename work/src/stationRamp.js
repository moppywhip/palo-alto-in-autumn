// University Avenue at the Palo Alto depot. The four deep access ramps
// let you pass between the platforms without crossing either train track.
// The flat roof of the headhouse steps up to a shallow shed at its mouth.
import {M,pi,sin,cos,min,max,mix,abs,ceil,tint,rng,smooth} from './palette.js'
import {Frame,unit,up,down,segment} from './mesh.js'
import {pic,textFit,sign} from './atlas.js'
import {stops,stationRamps,subwayWest,stationGaps,subwayStart,coverLine,subwayFloor,platformY,topOfRamp,rampGrade} from './stationPlan.js'

const render=0xd8c8ad,offwhite=0xebddc1,red=0xa34437,terra=0x98513d,cap=0xc4b197
const stainless=0xb2b5b3,gray=0x818381,gold=0xe4b142,ink=0x232833,pearl=0xf7f3e8,lamp=0xffedc3
const dark=0x323735
function downArrow(ctx,x,y,w){
 ctx.beginPath()
 ctx.moveTo(x,y-w*.54);ctx.lineTo(x,y+w*.532)
 ctx.moveTo(x-w*.463,y+w*.05);ctx.lineTo(x,y+w*.532);ctx.lineTo(x+w*.463,y+w*.05)
 ctx.strokeStyle='#f8faf9';ctx.lineWidth=w*.168;ctx.lineJoin='miter';ctx.stroke()
}
function transitMark(ctx,x,y,size,train){
 const k=size
 ctx.save();ctx.translate(x,y);ctx.scale(k,k)
 ctx.fillStyle='#fafaf9';ctx.fillRect(-.49,-.49,.98,.98)
 ctx.fillStyle='#272736'
 ctx.fillRect(-.328,-.351,.656,.614)
 ctx.fillStyle='#fafaf8'
 ctx.fillRect(-.249,-.21,.493,.223)
 if(train){
  ctx.fillStyle='#272736'
  ctx.fillRect(-.018,-.236,.034,.3)
  ctx.fillRect(-.15,-.401,.3,.076)
 }
 for(let s of [-1,1]){
  ctx.beginPath();ctx.arc(s*.193,.158,.042,0,2*pi);ctx.fillStyle='#fafaf9';ctx.fill()
  ctx.beginPath();ctx.moveTo(.174*s,.241);ctx.lineTo(.29*s,.412)
  ctx.strokeStyle='#292834';ctx.lineWidth=.082;ctx.stroke()
 }
 ctx.restore()
}
function wayPanel(d){
 const south=d<0
 return pic('platform-access-'+d,472,96,(g,w,h)=>{
  g.fillStyle='#1f2432';g.fillRect(0,0,w,h)
  g.fillStyle='#00865c';g.fillRect(284,8,182,36)
  downArrow(g,22,25,21);downArrow(g,22,70,21);downArrow(g,447,25,19)
  transitMark(g,56,25,34,1);transitMark(g,56,70,34,0)
  g.fillStyle='#fff';g.fillRect(76,8,38,35)
  g.fillStyle='#db3435';g.beginPath();g.arc(95,25,13,0,2*pi);g.fill()
  textFit(g,'Caltrain',95,26,35,11,'Sans',700,'#111220')
  textFit(g,south?'Southbound':'Northbound',190,26,132,25,'Sans',630)
  textFit(g,'Buses',111,70,68,25,'Sans',630)
  textFit(g,'University Ave',361,26,129,22,'Sans',611)
 })
}
function walkBike(){
 return pic('station-walk-cycle',89,173,(g,w,h)=>{
  g.fillStyle='#f6f5ee';g.fillRect(0,0,w,h)
  g.strokeStyle='#492e29';g.lineWidth=3;g.strokeRect(4,4,w-8,h-8)
  g.strokeStyle='#282525'
  for(let x of [24,65]){g.beginPath();g.arc(x,44,13,0,2*pi);g.stroke()}
  g.beginPath();g.moveTo(24,44);g.lineTo(34,26);g.lineTo(57,26);g.lineTo(43,44)
  g.closePath();g.moveTo(43,44);g.lineTo(32,18);g.lineTo(26,18)
  g.moveTo(65,44);g.lineTo(54,16);g.lineTo(60,16);g.stroke()
  ;['WALK','YOUR','BIKE'].forEach((s,j)=>textFit(g,s,w/2,78+j*32,69,26,'Narrow',590,'#321c19',3))
 })
}
function squareLamp(f,x,y,z,l){
 f.box(x,y-.022,z,.346,.051,.342,offwhite,M.METAL)
 f.pole(x,z,y-.103,.077,.178,gray,M.METAL,.203,8)
 f.pole(x,z,y-.231,.146,.17,lamp,M.GLOW,.167,8)
 if(l){
  f.pole(x,z,y-.236,.016,.176,gray,M.METAL,.177,8)
  for(let j=0;j<8;j++){
   const t=(j+.5)*pi/4
   f.box(x+.159*cos(t),y-.15,z+.159*sin(t),.012,.15,.012,gray,M.METAL)
  }
 }
}
function entrance(f,p,l){
 const y=platformY,z=p.end,A=p.inside-.014,B=p.half+.023
 const H=2.665,top=y+H,lintel=y+2.161
 const rise=lintel-y
 const radius=.147
 // The terracotta band stands slightly proud of the rounded return.
 for(let s of [-1,1]){
  f.box(s*(A+B)*.5,y+rise*.5-.027,z,(B-A),rise+.058,.199,red,M.STUCCO)
  f.box(s*(A+B)*.5,y+.031,z+.067,B-A+.059,.105,.262,cap,M.STONE)
  const x=s*(B-radius)
  for(let i=0;i<9;i++){
   let arc=(j,d)=>f.p(x+s*radius*cos(pi*.5*j/9),top-radius+radius*sin(pi*.5*j/9),z+d)
   f.b.quad(arc(i,.101),arc(i+1,.101),arc(i+1,-.147),arc(i,-.147),red,M.STUCCO)
   f.b.tri(arc(i,.101),arc(i+1,.101),f.p(x,top-radius,z+.101),red,M.STUCCO,[-f.v,0,f.u])
  }
 }
 f.box(0,(top+lintel-radius)*.5,z,B*2,top-lintel-radius,.199,red,M.STUCCO)
 f.box(0,top-radius*.5,z,2*(B-radius),radius,.199,red,M.STUCCO)
 f.box(0,top-.245,z+.134,2.484,.419,.133,ink,M.METAL)
 f.front(0,top-.245,z+.203,2.421,.406,pearl,M.SIGN,wayPanel(p.d))
 f.box(A+.168,lintel-.307,z+.108,.177,.337,.032,pearl,M.METAL)
 f.front(A+.168,lintel-.308,z+.127,.169,.331,pearl,M.SIGN,walkBike())
 if(!l)return
 for(let x of [-1.172,1.172])for(let k of [-1,1])
  f.disk(x,top-.245+k*.173,z+.206,.011,.011,gray,M.METAL)
 for(let j=0;j<13;j++)f.flat((j-6)*.172,platformY+.0046,z+.155,.158,.291,0xac9878,M.CONCRETE)
 f.flat(0,y+.005,z-.021,2*A,.074,0x847867,M.METAL)
 for(let j=0;j<51;j++)f.flat((j-25)*.045,y+.007,z-.021,.022,.068,0x414043,M.MATTE)
}
function foot(f,p,l){
 const z=subwayStart,y=subwayFloor,A=p.inside
 const q=f.sub(0,z,pi,y)
 // Small diagonal corners on the pedestrian opening, with the flat
 // sign lying against the wall face just above the lintel.
 for(let s of [-1,1]){
  const a=q.p(s*A,2.098,.013),b=q.p(s*(A-.389),2.477,.013),c=q.p(s*A,2.477,.013)
  q.b.tri(a,b,c,render,M.STUCCO,[-q.v,0,q.u])
  q.b.quad(a,b,q.p(s*(A-.389),2.477,-.237),q.p(s*A,2.098,-.237),offwhite,M.STUCCO)
  q.box(s*(A+.046),1.087,.04,.107,2.173,.126,0xc9b496,M.CONCRETE)
  q.box(s*(A+.043),.222,.057,.131,.451,.166,0x685745,M.STONE)
 }
 q.box(0,3.581,-.13,2*A+.163,2.218,.277,render,M.STUCCO)
 const toward=p.d>0?'SAN JOSE':'SAN FRANCISCO'
 q.box(0,2.853,.076,2.402,.56,.131,ink,M.METAL)
 q.front(0,2.853,.144,2.363,.537,pearl,M.SIGN,pic('station-up-'+p.d,407,89,(g,w,h)=>{
  g.fillStyle='#1d2332';g.fillRect(0,0,w,h)
  transitMark(g,39,44,54,1)
  textFit(g,p.d>0?'Southbound':'Northbound',196,27,202,34,'Sans',640)
  textFit(g,toward,196,65,207,22,'Sans',520,'#f1ddbd',5)
  g.save();g.translate(361,44);g.rotate(pi);downArrow(g,0,0,36);g.restore()
 }))
 if(!l)return
 const side=p.d>0?'PALO ALTO STATION  ·  BUSES':'ALMA STREET  ·  DOWNTOWN'
 const panel=q.sub(-A+.043,-1.711,-pi/2)
 panel.box(0,1.662,0,1.685,.398,.023,0xe2dccd,M.METAL)
 sign(panel,0,1.662,.014,1.539,.211,side,ink,'Narrow',600,2)
}
function ramp(b,{p,side,rows},l){
 const f=new Frame(b,p.x,0,side<0?pi:0)
 const w=p.inside,W=p.half,c=0xcdbfa8
 const capAt=t=>topOfRamp(p,t)
 const ceiling=t=>t<34.669?rampGrade(p,t)+2.958:
  mix(rampGrade(p,34.669)+2.958,2.807,(t-34.669)/(p.end-34.669))
 for(let {a,c:z,h,H} of rows){
  const mid=.5*(a+z)
  const L=ceiling(a),U=ceiling(z)
  const top=mid<coverLine?.388:capAt(a+.00001)
  const Top=mid<coverLine?.388:capAt(z-.00001)
  const A=f.p(-W,L,a),B=f.p(W,L,a),C=f.p(W,U,z),D=f.p(-W,U,z)
  b.quad(A,B,C,D,offwhite,M.STUCCO,unit(0,-1,side*(U-L)/(z-a)),[0,0,1,1],.846)
  if(mid>coverLine){
   b.quad(f.p(-W,top,a),f.p(-W,Top,z),f.p(W,Top,z),f.p(W,top,a),0x6b6154,M.ROOF,up,[0,0,1,(z-a)*.3])
   for(let s of [-1,1])f.beam([s*(W-.091),top+.03,a],[s*(W-.091),Top+.03,z],.097,.203,offwhite,M.STONE)
   if(a===coverLine||a===34.669){
    const y=a===coverLine?.432:1.59
    f.box(0,(top+y)*.5,a,W*2,top-y,.095,render,M.STUCCO)
    f.box(0,top+.028,a,W*2,.116,.136,offwhite,M.STONE)
   }
  }
  for(let s of [-1,1]){
   const N=[-s*f.u,0,-s*f.v]
   const band=(X,y,Y,u,v,color,m,ao=1)=>{
    b.quad(f.p(s*X,y,a),f.p(s*X,Y,z),f.p(s*X,v,z),f.p(s*X,u,a),color,m,X>w?[-N[0],0,-N[2]]:N,[0,0,(z-a)/2.52,(u-y)/2.52],ao)
   }
   band(w,h-.096,H-.096,L+.019,U+.019,render,M.STUCCO,[.666,.649,.917,.917])
   band(w-.014,h+.011,H+.011,h+.273,H+.273,0xa29783,M.STONE)
   if(mid>coverLine){
    band(W,platformY-.313,platformY-.313,top,Top,render,M.STUCCO)
    band(W+.018,platformY-.139,platformY-.139,platformY+.136,platformY+.136,0xbeb399,M.CONCRETE)
   }
   // Recess and rail stop short of the mouth, leaving the smooth return.
   if(a<42.883){
    f.pipe([s*(w-.112),h+.902,a],[s*(w-.112),H+.902,z],.027,gray,M.METAL,.027,9)
    if(l)for(let j=0;j<ceil((z-a)/1.761);j++){
     const k=(j+.257)/ceil((z-a)/1.761),Z=mix(a,z,k),y=mix(h,H,k)
     f.pipe([s*w,y+.841,Z],[s*(w-.112),y+.901,Z],.017,stainless,M.METAL)
    }
    if(mid<23.018)band(w-.012,h+.433,H+.433,h+.474,H+.474,terra,M.STUCCO)
   }
   if(l){
    const line=(X,k)=>[s*X,mix(h,H,k)+.01,mix(a,z,k)]
    f.beam(line(w-.038,0),line(w-.038,1),.035,.078,0x776c5c,M.STONE)
   }
  }
  if(l){
   const n=ceil((z-a)/1.73)
   for(let j=0;j<n;j++){
    let t=j/n,Y=mix(h,H,t)+.0025
    f.flat(0,Y,mix(a,z,t),w*2-.118,.012,0x746854,M.STONE)
   }
   const s=mid<34?1:-1
   f.pipe([s*.792,L-.018,a],[s*.792,U-.018,z],.014,gray,M.METAL)
  }
 }
 for(let v of [12.06,16.707,20.968,25.815,30.462,34.78,38.952,43.346,46.933])squareLamp(f,0,ceiling(v),v,l)
 entrance(f,p,l)
 foot(f,p,l)
}


export function stationAccess(world,insert){
 for(const r of stationRamps){
  insert(r.p.x,28.8*r.side,ramp,r,24)
 }
}
