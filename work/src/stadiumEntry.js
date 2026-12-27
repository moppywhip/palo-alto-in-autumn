// Two separate entrances at Earl Hansen Viking Stadium. Local axes are
// the track straight and the home sideline. Coordinates refer to ground
// returns at the posts, not to the displaced roof in the orthophoto.
import {M,pi,TAU,cos,sin,hypot,atan2,sqrt,tint,round} from './palette.js'
import {unit} from './mesh.js'
import {sign,pic} from './atlas.js'
import {cast} from './casting.js'
const iron=0x222629,shadow=0x504341,cream=0xede0ca,stucco=0xe4d3bc,plinth=0xccbeaf,
      tile=0xb46b50,fascia=0x71483b,sand=0xf3e6ce,bronze=0x362e2b
export const entryTower=f=>f.sub(-108.238,59.495,1.015)
export const hansenGate=f=>f.sub(-59.706,61.226,.001)
export const columns=[-5.48,-1.234,1.234,5.48]
function line(g,f,x,z,X,Z,r){
 const a=f.p(x,0,z),b=f.p(X,0,Z)
 g.wall(a[0],a[2],b[0],b[2],r)
}
export function palings(f,x,z,X,Z,h,l,g,w=.033,d=.134,door=false){
 if(g){line(g,f,x,z,X,Z,.047);return}
 let W=hypot(x-X,z-Z)
 const t=f.sub((x+X)/2,(z+Z)/2,atan2(Z-z,X-x)),n=round(W/d)
 const y0=.209
 for(let s of [-1,1]){
  t.box(s*(W*.5-.032),y0+h*.5,0,.064,h,.066,iron,M.METAL)
  t.box(0,y0+h*.5+s*(h*.5-.108),0,W-.121,.048,.047,iron,M.METAL)
 }
 for(let k=1;k<n;k++){
  let u=(k/n-.5)*W
  if(l)t.box(u,y0+h*.5,0,w,h-.011,w,iron,M.METAL)
  else t.front(u,y0+h*.5,0,w,h-.011,iron,M.METAL)
 }
 if(door){
  t.box(0,y0+h-.02,0,W,.044,.063,iron,M.METAL)
  for(let s of [-1,1])t.box(0,1.085,s*.043,W-.089,.121,.041,iron,M.METAL)
  if(l){
   t.box(W*.5-.141,1.056,.079,.116,.226,.055,0x9a9287,M.METAL)
   t.pipe([W*.5-.143,1.114,.164],[W*.5-.272,1.114,.164],.017,plinth,M.CHROME)
   t.pipe([W*.5-.143,1.114,.164],[W*.5-.143,1.114,.092],.017,plinth,M.CHROME)
  }
 }
}
// Pyramidal clay roof with visible exposed rafter tails and open soffit.
function tiledCap(q,l){
 const side=3.324,r=2.69,H=7.679,K=8.831,apex=q.p(0,K,0)
 for(let k=0;k<4;k++){
  let f=q.sub(0,0,k*pi/2),a=f.p(-side,H,side),b=f.p(side,H,side)
  const n=unit(-f.v*(K-H),side,f.u*(K-H))
  f.b.tri(a,b,apex,tile,M.TILE,n,[0,0,3.23,0,1.615,1.671])
  f.b.tri(f.p(side,H-.127,side),f.p(-side,H-.127,side),q.p(0,K-.127,0),0x603e2c,M.PLANK)
  f.box(0,H-.084,side-.034,side*2,.213,.092,fascia,M.PLANK)
  f.pipe([side,H+.006,side],[0,K+.034,0],.088,0xca8062,M.TILE,.09,l?8:5,false)
  f.box(0,7.45,r-.239,2*r-.476,.204,.405,0x684833,M.PLANK)
  if(l){
   for(let i=-5;i<=5;i++){
    const x=i*.527
    f.beam([x,7.888,2.228],[x,7.518,3.294],.163,.119,0x77513b,M.PLANK)
   }
   if(l>1)for(let i=-13;i<=13;i++){
    let x=i*.239,d=(side-Math.abs(x))*.99
    f.pipe([x,H+.022,side+.057],[x,H+.02+d*(K-H)/side,side-d],.069,0xaa624a,M.TILE,.065,7,false)
    f.pipe([x,H+.003,side+.065],[x,H+.003,side+.051],.051,0x663d30,M.MATTE,.048,7)
   }
  }
 }
}
const width=2.669,spring=3.884,rad=1.533,thick=.373,band=5.812,eye=.433
function portal(q,l,name){
 // Strips of the arch from the intrados to the first horizontal joint.
 const b=q.b,z=width,D=z-thick,H=band,n=l?36:16
 const at=(i,k=rad)=>[sin(pi*(i/n-.5))*k,spring+cos(pi*(i/n-.5))*k]
 for(let i=0;i<n;i++){
  const [x,y]=at(i),[X,Y]=at(i+1)
  b.quad(q.p(x,y,z),q.p(X,Y,z),q.p(X,H,z),q.p(x,H,z),cream,M.STUCCO,[-q.v,0,q.u])
  b.quad(q.p(X,Y,D),q.p(x,y,D),q.p(x,H,D),q.p(X,H,D),stucco,M.STUCCO,[q.v,0,-q.u])
  const u=-(x+X),v=spring*2-y-Y
  b.quad(q.p(x,y,D),q.p(X,Y,D),q.p(X,Y,z),q.p(x,y,z),plinth,M.STUCCO,unit(u*q.u,v,u*q.v))
  if(l){
   const [a,h]=at(i,rad+.043),[c,k]=at(i+1,rad+.043)
   b.quad(q.p(x,y,z+.011),q.p(X,Y,z+.011),q.p(c,k,z+.011),q.p(a,h,z+.011),sand,M.STONE,[-q.v,0,q.u])
  }
 }
 // A true square opening above each arch allows a view of the timber.
 let mid=(D+z)*.5
 for(let s of [-1,1]){
  let x=s*(width+rad)*.5,u=width-rad
  q.box(x,(spring+H)*.5,mid,u,H-spring,thick,cream,M.STUCCO)
  q.box(s*(width+eye)*.5,6.326,mid,width-eye,1.028,thick,cream,M.STUCCO)
  if(l){
   q.front(x,.839,z+.006,u,.014,0x977d66)
   for(let h of [2.492,3.877])q.front(x,h,z+.009,u,.011,0xc6b39a)
   q.box(s*(width-.141),4.105,z+.026,.274,6.554,.069,stucco,M.STUCCO)
   q.front(s*(width-.282),4.095,z+.003,.012,6.53,0xc8b396)
   q.front(s*(width+eye)*.5,6.358,z+.009,.01,1.016,0xcfbea9)
   q.front(s*(eye+.011),6.33,z+.009,.01,1.022,0xc4b49e)
  }
 }
 q.box(0,7.143,mid,2*width,.607,thick,cream,M.STUCCO)
 q.box(0,band-.016,mid,eye*2,.024,thick+.062,0xc2ac92,M.STONE)
 if(l)q.front(0,band,z+.007,2*width,.013,0xc7b79f)
 if(name){
  const d=l?.027:0
  cast(q,'EARL',-1.487,6.287,z+.015,1.045,.277,bronze,d)
  cast(q,'HANSEN',1.415,6.287,z+.015,1.709,.277,bronze,d)
  cast(q,'VIKING STADIUM',0,5.67,z+.018,4.37,.259,bronze,d,1.786,.186)
 }
}
export function stadiumTower(f,l,g){
 const q=entryTower(f)
 for(let s of [-1,1])for(let d of [-1,1]){
  if(g){g.rect(q,s*2.101,d*2.101,1.136,1.136,.046);continue}
  q.box(s*2.0995,.476,d*2.0995,1.169,.726,1.169,plinth,M.STONE)
  q.box(s*2.101,(spring+.838)*.5,d*2.101,1.136,spring-.838,1.136,cream,M.STUCCO,15)
 }
 if(!g){
  for(let k=0;k<4;k++)portal(q.sub(0,0,k*pi/2),l,k===0)
  tiledCap(q,l)
 }
}

// Longship crest, mast, swallowtail flag and swelling striped square sail.
function longship(q,l){
 const n=l?34:18,R=.437,Y=5.025
 let last=[R,Y,0]
 for(let i=1;i<=n;i++){
  const a=i/n*TAU,p=[cos(a)*R,Y+R*sin(a),0]
  q.pipe(last,p,.021,iron,M.METAL,.021,l?6:4,false)
  last=p
 }
 for(let s of [-1,1])q.box(.278*s,Y-.391,0,.049,.197,.079,iron,M.METAL)
 q.box(0,Y+.113,0,.036,.753,.049,iron,M.METAL)
 q.b.tri(q.p(0,Y+.434,0),q.p(-.247,Y+.362,0),q.p(0,Y+.332,0),iron,M.METAL)
 q.beam([-.283,Y+.16,0],[.249,Y+.279,0],.025,.039,iron,M.METAL)
 q.beam([-.326,Y-.176,0],[-.364,Y+.016,0],.031,.031,iron,M.METAL)
 q.beam([.313,Y-.181,0],[.352,Y+.041,0],.037,.031,iron,M.METAL)
 let span=(k,t,z)=>q.p(k,Y+t,z)
 const sail=(p,t)=>{
  let x=-.219+.461*p-.068*sin(pi*t)-.029*t
  return span(x,.173+.107*p-t*(.308+.039*p)+.035*cos(p*3*pi)*t*t,.043+.043*sin(pi*t))
 }
 for(let i=0;i<9;i++){
  let u=i/9,v=(i+1)/9
  for(let j=0;j<4;j++){
   let t=j/4,k=(j+1)/4
   q.b.quad(sail(u,k),sail(v,k),sail(v,t),sail(u,t),i%2?0x2f3333:iron,M.METAL)
  }
 }
 for(let i=0;i<16;i++){
  let p=(k,t)=>{
   const a=k/8-1
   return span(a*.344,-.336+.211*a*a+t*.108*(1-a*a),.022)
  }
  q.b.quad(p(i,0),p(i+1,0),p(i+1,1),p(i,1),iron,M.METAL)
  if(l&&i%2){
   let x=(i/8-1)*.324
   q.pipe([x,Y-.249+1.15*x*x,-.024],[x+.07,Y-.382+1.08*x*x,-.024],.008,iron,M.METAL,.014,5)
  }
 }
}
function sconce(q,l){
 // The glass is held in a black cage with a taper at the base.
 q.box(0,2.424,.381,.123,.494,.085,iron,M.METAL)
 q.beam([0,2.151,.397],[0,2.594,.58],.084,.093,iron,M.METAL)
 q.pole(0,.557,2.452,.19,.055,iron,M.METAL,.118,8)
 q.pole(0,.557,2.595,.371,.093,0xcbbda5,M.MATTE,.184,10)
 q.pole(0,.557,2.963,.035,.208,iron,M.METAL,.205,12)
 q.pole(0,.557,2.997,.07,.192,iron,M.METAL,.026,12)
 if(l){
  q.ball(0,3.064,.557,.032,iron,M.METAL,.053)
  for(let i=0;i<6;i++){
   const a=i*TAU/6
   q.pipe([.109*cos(a),2.59,.557+.109*sin(a)],[.191*cos(a),2.972,.557+.191*sin(a)],.012,iron,M.METAL,.012,5)
  }
 }
}
function notice(f,j){
 if(j===2){
  f.box(0,1.493,.379,.343,.195,.023,sand,M.METAL)
  sign(f,0,1.526,.397,.312,.068,'VIKING',iron,'Sans',700,5)
  sign(f,0,1.456,.397,.312,.067,'STADIUM',iron,'Sans',700,4)
  f.box(0,1.254,.376,.218,.216,.028,0x305482,M.METAL)
  f.ring(-.018,1.229,.397,.057,.057,.015,cream,M.METAL,18,.954,5.952)
  f.disk(-.036,1.326,.399,.018,.018,cream)
  f.beam([-.038,1.297,.398],[-.021,1.246,.398],.016,.016,cream)
  f.beam([-.026,1.247,.398],[.026,1.247,.398],.016,.016,cream)
  f.beam([.024,1.249,.398],[.059,1.191,.398],.016,.016,cream)
 }else{
  f.box(0,1.521,.377,.329,.462,.026,0xf1eee6,M.METAL)
  f.front(0,1.711,.393,.328,.074,0x29323b)
  sign(f,0,1.712,.396,.248,.052,'NOTICE',cream,'Sans',760,7)
  for(let k=0;k<11;k++)f.front(0,1.644-k*.03,.394,k%4?.247:.152,k%4?.007:.011,0x696c68)
 }
}
export function ironArch(f,l,g){
 const q=hansenGate(f)
 for(let i=0;i<4;i++){
  const x=columns[i],u=q.sub(x,0)
  if(g){g.rect(q,x,0,.724,.719,.036);continue}
  u.box(0,1.322,0,.725,2.353,.719,cream,M.STUCCO)
  u.box(0,.517,0,.733,.733,.727,stucco,M.STUCCO)
  u.box(0,.892,0,.732,.012,.729,0x8a7b69,M.STONE)
  u.box(0,2.515,0,.798,.077,.786,sand,M.STONE)
  u.box(0,2.56,0,.364,.041,.337,iron,M.METAL)
  sconce(u,l)
  if(i===1||i===2)notice(u,i)
  for(let s of [-1,1]){
   const k=x+s*(i===0||i===3?.405:.523)
   const y=4.331-(18.07-sqrt(18.07**2-k*k))
   q.beam([x,2.557,0],[k,y,0],.131,.135,iron,M.METAL)
   q.beam([k,y-.22,.08],[k,y+.19,.08],.125,.042,iron,M.METAL)
  }
 }
 // Small central pedestrian gate, flanked by two pairs of open leaves.
 palings(q,-.86,0,.86,0,2.026,l,g,.027,.119,true)
 for(let s of [-1,1]){
  palings(q,s*1.662,.13,s*1.733,-1.531,2.056,l,g,.029,.123,true)
  palings(q,s*5.048,.13,s*4.969,-1.531,2.056,l,g,.029,.123,true)
 }
 if(g)return
 const n=l?30:15,R=18.07
 for(let h of [4.123,4.537]){
  for(let i=0;i<n;i++){
   const P=t=>{let a=(t/n-.5)*.684;return [sin(a)*R,h-(1-cos(a))*R,0]}
   q.beam(P(i),P(i+1),.063,.154,iron,M.METAL)
  }
 }
 longship(q,l)
 cast(q,'EARL HANSEN VIKING STADIUM',0,4.33,.079,8.432,.347,0xe6d9bd,l?.044:0,R,.075,.0095)
}

