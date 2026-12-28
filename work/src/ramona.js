// Plaza Ramona, 250 University. The upper floor spans the public passage.
// In the project coordinate system University runs along +x and Ramona +z.
import {Frame,edge} from './mesh.js'
import {pi,cos,sin,atan2,min,max,abs,round,floor,tint,rng,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,paper,silver,course,reveal,pane,door,tiles,shade} from './millwork.js'
import {glazing,entry,room,tracklights,counter,tablet,displayCase} from './display.js'
import {chair} from './props.js'
import {teaFront,teaRoom} from './ramonaTea.js'
import {shadeFront,shadeRoom} from './ramonaShade.js'
import {scoopFront,scoopRoom} from './ramonaScoop.js'
import {pots,bush} from './garden.js'
const lime=0xf1d9ae,trim=0xf7e3c0,clay=0xad5537,stone=M.STUCCO
const sash=0x635c53,oxide=0x713e2a,teal=0x316158
const uni=(b,x,z=11.47)=>new Frame(b,x,z,pi)
const ram=(b,z,x=94.52)=>new Frame(b,x,z,pi/2)
const gap=(f,a,b,y,t,c=lime,m=stone)=>{if(b>a)f.front((a+b)/2,(t+y)/2,0,b-a,t-y,c,m)}
// A true cutout, with a curved intrados. The parametric arc works for
// flattened shop windows, half-circles and the bridge at the same time.
export function arcade(f,w,b,y,r,t,d,l,c=lime,back=false){
 const a=w*.5,n=l===2?21:l?13:7
 for(let s of [-1,1]){
  let u=f.sub(s*a,-d*.5,s*pi/2)
  u.front(0,(b+y)*.5,0,d,y-b,tint(c,.88),stone)
 }
 const p=(i,z=0)=>f.p(-a*cos(i*pi/n),y+r*sin(i*pi/n),z)
 for(let i=0;i<n;i++){
  let x=-a*cos(i*pi/n),X=-a*cos((i+1)*pi/n)
  f.b.quad(p(i),p(i+1),f.p(X,t,0),f.p(x,t,0),c,stone)
  if(l||d>.7)f.b.quad(p(i+1),p(i),p(i,-d),p(i+1,-d),tint(c,.865),stone,null,null,.83)
  if(back)f.b.quad(p(i+1,-d),p(i,-d),f.p(x,t,-d),f.p(X,t,-d),c,stone)
 }
 if(b>.15&&!back)f.flat(0,b,-d*.5,w,d,trim,M.CONCRETE)
 return f.sub(0,-d)
}
function balconette(f,w,b,l,curved=false){
 const half=w*.5,d=curved?.709:.239,N=curved?14:1
 const p=(s,y)=>[s*half,y,.02+d*(curved?Math.sqrt(max(0,1-s*s)):1)]
 if(curved){
  for(let i=0;i<N;i++){
   let u=cos(pi*i/N),v=cos(pi*(i+1)/N)
   f.b.tri(f.p(...p(v,b)),f.p(...p(u,b)),f.p(0,b,0),trim,stone)
   f.b.quad(f.p(...p(v,b-.198)),f.p(...p(u,b-.198)),f.p(...p(u,b)),f.p(...p(v,b)),trim,stone)
   f.b.tri(f.p(...p(u,b-.198)),f.p(...p(v,b-.198)),f.p(0,b-.31,-.011),lime,stone)
   if(l)f.pipe(p(u,b-.14),p(v,b-.14),.04,lime,stone,.04,5)
  }
 }else{
  f.box(0,b-.047,.08,w+.11,.104,.379,trim,M.STONE)
  for(let s of [-1,1])f.box(s*half,b+.45,.13,.036,.92,.251,iron,M.METAL)
 }
 for(let i=0;i<N;i++){
  let u=-cos(pi*i/N),v=-cos(pi*(i+1)/N)
  for(let h of [.12,.83,.948])if(l||h>.92)f.pipe(p(u,b+h),p(v,b+h),h>.92?.026:.017,iron,M.METAL,.022,5,false)
 }
 if(!l)return
 let n=round((w+(curved?.541:0))/.122)
 for(let j=0;j<=n;j++){
  let s=curved?-cos(pi*j/n):2*j/n-1
  let [x,,z]=p(s,b),r=j%4?.011:.019
  if(curved&&l===2){
   let v=[x*1.062,b+.27,z*1.114]
   f.pipe(p(s,b+.095),v,r,iron,M.METAL,r,4,false)
   f.pipe(v,p(s,b+.82),r,iron,M.METAL,r,4,false)
   f.pole(x,z,b+.817,.114,r,iron,M.METAL,r,4,false)
  }else f.pole(x,z,b+.079,.867,r,iron,M.METAL,r,4,false)
  if(j%4===0&&l===2)f.pole(x,z,b+.497,.122,.028,iron,M.METAL,.026,4)
 }
}
function office(f,x,w,b,t,l,rail=false){
 let q=f.sub(x,0)
 // Stone reveals around the recessed steel casements.
 let v=reveal(q,0,w,b,t,.188,trim)
 pane(v,0,w,b,t,w>1.221?2:1,sash,23,l,0,t-(t-b)*.287,.044,0xcbd0c7)
 q.box(0,b-.039,.027,w+.14,.081,.168,trim,M.STONE)
 if(l===2&&w>.96){
  q.box(0,b+(t-b)*.351,-.138,w,.023,.032,sash,M.METAL)
  for(let k of [-1,1])q.box(k*w*.246,(t+b)/2,-.136,.022,t-b,.024,sash,M.METAL)
 }
 if(rail)balconette(q,w+.264,b,l)
}
function story(f,w,y,Y,arr,b,t,l,c=lime){
 let u=-w/2
 for(let [x,a,rail]of arr){
  gap(f,u,x-a/2,y,Y,c)
  gap(f,x-a/2,x+a/2,y,b,c);gap(f,x-a/2,x+a/2,t,Y,c)
  office(f,x,a,b,t,l,rail)
  u=x+a/2
 }
 gap(f,u,w/2,y,Y,c)
}
function lunette(f,x,w,b,t,y,Y,l,c=lime){
 let v=f.sub(x,0)
 gap(v,-w/2,w/2,y,b,c)
 let q=arcade(v,w,b,t-w*.5,w*.5,Y,.185,l,c)
 pane(q,0,w,b,t,1,sash,23,l,0,t-w/2,.036,0xc7c8ba)
 if(l){
  v.box(0,b-.03,.018,w+.154,.063,.104,trim,M.CONCRETE)
  q.box(0,(b+t)/2,.047,.027,t-b,.035,sash,M.METAL)
 }
}
// In the leasing photo the top story sits behind a short parapet.
// The laser returns resolve its open ledge at 11.9 m and the narrow
// strip of tile above the twelve little round-headed windows.
function upper(f,w,front,l){
 const bays=front?[-5.643,-1.871,1.871,5.643]:[-5.433,-1.813,1.847,5.492]
 let a=bays.flatMap(x=>[[x-.658,.929],[x+.658,.929]])
 story(f,w,4.461,8.259,a,5.268,7.468,l)
 story(f,w,8.259,11.921,bays.map(x=>[x,1.727,!front&&x>5]),9.091,11.246,l)
 f.box(0,12.432,-.19,w,1.023,.381,lime,stone)
 f.flat(0,11.927,-.91,w,1.072,0xb5a38e,M.GRAVEL)
 let top=f.sub(0,-1.286),hi=15.431,n=12,a1=w/4
 gap(top,-w/2,w/2,11.904,13.157)
 for(let i=0;i<n;i++){
  // Three small arches over each pair of steel casements.
  let j=i%3,x=(floor(i/3)-1.5)*a1+(j-1)*1.008
  let q=top.sub(x,0),r=.357
  gap(q,j===0?1.008-a1/2:-.504,-r,13.157,hi)
  gap(q,r,j===2?a1/2-1.008:.504,13.157,hi)
  lunette(q,0,r*2,13.206,14.382,13.157,hi,l)
 }
 for(let [y,h,d]of [[4.182,.063,.079],[4.673,.14,.142],[5.182,.064,.086],[8.301,.071,.111],[11.914,.086,.071],[12.864,.093,.128]]){
  if(l||h>.081)f.box(0,y,d*.397,w+.05,h,d,trim,stone)
 }
 top.box(0,15.33,.042,w+.052,.159,.164,trim,stone)
 tiles(top,0,hi,-3.224,w+.284,3.511,1.431,clay,l)
 top.box(0,16.041,-3.204,w+.029,1.488,.102,0xc1a486,stone)
 if(!l)return
 for(let s of [-1,1]){
  let v=f.sub(s*(w/2-.386),.146)
  v.pole(0,0,12.867,1.771,.049,iron,M.METAL)
  v.pipe([0,14.425,-1.371],[0,14.643,.206],.044,iron,M.METAL)
  v.pipe([0,13.859,-1.269],[0,14.558,-.341],.038,iron,M.METAL)
  if(l===2)v.pole(0,.145,14.398,.211,.035,oxide,M.METAL,.046,6)
  v.pole(0,.026,13.061,.753,.086,0x503b35,M.METAL,.214,6)
  v.pole(0,.026,13.79,.18,.239,iron,M.METAL,.031,6)
 }
}
function hipRoof(q,w,h,r,l){
 for(let k=0;k<4;k++){
  let u=q.sub(0,0,k*pi/2)
  u.b.tri(u.p(-w/2,h,w/2),u.p(w/2,h,w/2),u.p(0,h+r,0),clay,M.TILE)
  u.pipe([-w/2,h+.022,w/2],[0,h+r+.013,0],.103,clay,stone,.089,6)
  if(!l)continue
  let n=round(w/.187)
  for(let i=0;i<n;i++){
   let x=(i/n+.5/n-.5)*w,zz=abs(x)
   u.pipe([x,h-.027,w/2+.049],[x,h+(1-2*zz/w)*r,zz],.069,clay,stone,.073,6)
  }
 }
}
function tower(b,l){
 let a=2.415,w=a*2,q=new Frame(b,94.52+a,11.47+a)
 q.box(0,15.16,0,w,.152,w,lime,stone)
 q.box(0,18.406,0,w+.383,.212,w+.383,trim,stone)
 hipRoof(q,w+.934,18.505,1.279,l)
 for(let k=0;k<4;k++){
  let f=q.sub(0,0,k*pi/2).sub(0,a)
  if(k===1||k===2){
   story(f,w,4.182,8.259,[[0,1.735]],5.399,7.655,l)
   story(f,w,8.259,11.99,[[0,1.739,true]],9.002,11.297,l)
   gap(f,-a,-.809,11.99,15.303);gap(f,.809,a,11.99,15.303)
   lunette(f,0,1.618,12.476,14.781,11.99,15.303,l)
   balconette(f,1.986,12.461,l,true)
  }else gap(f,-a,a,11.18,15.303)
  for(let s of [-1,1]){
   f.box(s*1.961,16.83+(k%2)*.006,-.203,.908,3.063,.406,lime,stone)
   f.box(s*2.203,16.834,-.447,.424,3.044,.088,lime,stone)
   f.pole(s*.497,-.21,15.311,1.44,.104,trim,stone,.104,10)
   f.box(s*.497,16.73,-.211,.354,.149,.433,trim,stone)
  }
  for(let j=-1;j<2;j++){
   let p=f.sub(j*1.009,0)
   arcade(p,1.012,16.755,16.769,.631,18.364,.417,l,lime,true)
  }
  if(l){
   let r=f.sub(2.194,.219)
   r.pipe([0,18.026,-.316],[0,18.109,.188],.043,iron,M.METAL)
   r.pipe([0,17.807,-.272],[0,18.078,.047],.028,iron,M.METAL)
   r.pole(0,.031,17.187,.932,.031,iron,M.METAL)
   r.pole(0,.031,17.264,.509,.071,0x5f472c,M.METAL,.181,6)
   r.pole(0,.031,17.739,.177,.22,iron,M.METAL,.022,6)
  }
  course(f,0,15.337,-.024,w+.112,trim,[[0,.095,.118],[2.523,.119,.097],[2.97,.092,.174],[3.049,.061,.25]])
 }
}

function lamp(f,x,l,y=2.91){
 if(!l)return
 let v=f.sub(x,.025),c=0x603b2c
 v.box(0,y+.031,0,.142,.341,.086,c,M.METAL)
 v.pipe([0,y+.134,.039],[0,y+.277,.276],.016,c,M.METAL)
 v.pole(0,.29,y+.186,.114,.204,c,M.METAL,.036,6)
 v.pole(0,.29,y-.184,.352,.083,0xffd79e,M.GLOW,.137,6)
 v.pole(0,.29,y-.266,.084,.037,c,M.METAL,.115,6)
 if(l===2){
  v.pipe([0,y-.116,.018],[0,y-.197,.287],.019,c,M.METAL)
  for(let j=0;j<6;j++){
   let a=j*pi/3
   v.pipe([.091*cos(a),y-.193,.29+.091*sin(a)],[.149*cos(a),y+.19,.29+.149*sin(a)],.012,c,M.METAL,.014,4)
  }
 }
}
function shopArc(f,w,rise,l,spring=2.756,d=.31,t=4.461,base=.139){
 const a=arcade(f,w,base,spring,rise,t,d,l)
 for(let s of [-1,1]){
  f.box(s*(w/2+.036),.242,-d*.5,.137,.218,d+.072,trim,stone)
  f.box(s*(w/2+.017),spring,-d*.5,.086,.053,d+.018,trim,stone)
 }
 return a
}
function piers(f,x,X,l,lit=true,top=4.461,b=.105){
 let v=f.sub((x+X)/2,0)
 v.box(0,(b+top)/2,-.203,X-x,top-b,.406,lime,stone)
 if(l){
  v.box(0,.232,-.168,X-x+.072,.207,.431,trim,stone)
  v.box(0,2.751,-.186,X-x+.032,.059,.416,trim,stone)
  if(lit&&X-x>.411)lamp(v,0,l)
 }
}
function skirting(f,w,l,b=.137,h=.503,c=teal){
 f.box(0,(b+h)/2,0,w,h-b,.212,c,M.STONE)
 f.box(0,h,.014,w+.006,.038,.22,tint(c,1.25),M.STONE)
 if(l===2){
  const n=round(w/.134)
  for(let i=1;i<n;i++)f.front(w*(i/n-.5),(b+h)/2,.107,.006,h-b,0xbbb394)
  for(let i=b+.126;i<h;i+=.126)f.front(0,i,.108,w,.005,0xbbb394)
 }
}
function towerBase(b,l){
 // A covered corner with independent arched openings from each sidewalk.
 const v=new Frame(b,96.935,13.885)
 v.box(0,4.354,0,4.83,.22,4.83,lime,stone)
 v.box(0,.078,0,4.83,.151,4.83,0xd2b794,M.STONE)
 v.pole(0,0,4.191,.06,.184,0xffdfac,M.GLOW,.184,10)
 for(let k of [1,2]){
  let f=v.sub(0,0,k*pi/2).sub(0,2.415)
  for(let s of [-1,1])piers(f.sub(0,0,0,k*.004),s===1?1.417:-2.415,s===1?2.415:-1.417,l,true,4.188)
  arcade(f,2.834,.142,2.756,1.181,4.258,.873,l,lime,true)
  let p=f.sub(k===1?-1.918:1.918,.031)
  p.arch(0,1.12,0,.324,.616,0x495446,M.METAL)
  if(l){
   sign(p,0,1.454,.011,.311,.176,'250',0xe6d295,'Fraunces',710)
   sign(p,0,1.027,.012,.84,.132,'250 University',0x49362a,'Fraunces',680,2)
  }
 }
 teaFront(b,l)
}
function university(b,l){
 const w=15.32
 upper(uni(b,99.35+w*.5),w,true,l)
 const q=uni(b,0),pier=(a,e,sm=true)=>piers(q,-e,-a,l,sm)
 pier(99.35,100.1425,false)
 shopArc(uni(b,103.283),6.281,.972,l,2.756,.333)
 pier(106.4235,107.5035)
 shopArc(uni(b,110.687),6.367,.936,l,2.756,.407)
 pier(113.8705,114.67)
 teaRoom(b,l)
 shadeFront(b,l);shadeRoom(b,l)
 // The two-storey wing sits back behind the east corner. Carry the
 // tile roof over the paired arch with no extra shop in the passage.
 const p=uni(b,118.766,11.96),d=8.192
 story(p,d,4.461,7.864,[[-2.647,1.412],[0,1.494],[2.647,1.412]],5.438,7.457,l)
 creamGable(b,l,d)
 p.box(0,5.087,.041,d,.116,.203,trim,stone)
 p.box(0,4.589,.035,d,.058,.138,trim,stone)
 const r=uni(b,0,11.96)
 piers(r,-115.505,-114.67,l,false)
 for(let x of [116.935,120.481])shopArc(uni(b,x,11.96),2.86,.784,l,2.756,.295)
 piers(r,-119.051,-118.365,l,false)
 piers(r,-122.862,-121.911,l)
 scoopFront(b,l);scoopRoom(b,l)
}
function hood(f,x,w,l,label=''){
 let v=f.sub(x,0),c=0x292829
 let p=(a,s)=>[s*w/2,2.72+.652*cos(a),.984*sin(a)]
 let n=l?13:4
 for(let i=0;i<n;i++){
  let a=pi/2*i/n,d=pi/2*(i+1)/n
  v.b.quad(v.p(...p(d,-1)),v.p(...p(d,1)),v.p(...p(a,1)),v.p(...p(a,-1)),c,M.FABRIC)
  for(let s of [-1,1])v.b.tri(v.p(...p(a,s)),v.p(...p(d,s)),v.p(s*w/2,2.72,.005),c,M.FABRIC)
 }
 v.box(0,2.66,.476,w+.013,.146,.997,c,M.FABRIC)
 if(label)sign(v,0,2.684,.981,w*.69,.112,label,0xf7dfbe,'Fraunces',640,5)
}
function ramona(b,l){
 const q=ram(b,0)
 upper(ram(b,23.915),15.23,false,l)
 piers(q,16.3,16.837,l,false)
 for(let i=0;i<4;i++){
  let f=ram(b,18.336+i*3.596)
  let m=shopArc(f,2.997,.721,l)
  hood(f,0,3.104,l,i===0?'250 UNIVERSITY':'')
  if(i===1)door(m,0,0,2.994,3.52,0x514a43,l,'250',true,56,true)
  else{
   pane(m,0,2.998,.477,3.563,3,0xb99b74,56,l,0,2.721,.072)
   skirting(m,2.997,l)
  }
  let u=19.835+i*3.596
  piers(q,u,i===3?31.53:u+.599,l,i!==3)
  if(i===0&&l){
   f.box(0,.401,.224,2.847,.59,.611,0xa58066,M.CONCRETE)
   f.box(0,.697,.244,2.968,.104,.694,0xd8c0a4,M.CONCRETE)
   for(let j=-3;j<=3;j++)bush(f,j*.363,.683,.245,.296,.363,0x608037,rng(j+37.343),l,0xffebe8)
  }
 }
 if(l){
  // Vertical blade sign above the management entrance.
  let r=q.sub(21.949,1.086,pi/2)
  q.box(21.949,4.144,.746,.072,.067,1.651,iron,M.METAL)
  r.box(0,3.733,0,1.147,.647,.11,0x402d28,M.METAL)
  for(let s of [0,pi])sign(r.sub(0,0,s),0,3.739,.061,1.023,.395,'250',paper,'Fraunces',640,12)
 }
}
function corner(b,rec,l){
 tower(b,l);towerBase(b,l)
 university(b,l);ramona(b,l);gallery(b,l);flight(b,l);archBridge(b,l);penthouses(b,l)
 const f=new Frame(b)
 // Lower roofs of the setback offices and retail annex.
 for(let i=11;i<21;i++){
  const p=rec[4]
  let e=edge(p,i+(p.length===46?2:0))
  let v=new Frame(b,e.cx,e.cz,e.a),h=i<12?12.392:4.883+(i%2)*.005
  if(i===20){
   // Eastern approach to Centennial Walk. The old roof polygon
   // projected the side wall into the alley and had an extra door.
   // The gable ends above this side light, before the directory.
   v.box(0,4.528,.052,e.w,.079,.147,trim,stone)
   gap(v,-e.w/2,-1.846,.104,4.461)
   gap(v,1.846,e.w/2,.104,4.461)
   gap(v,-1.846,1.846,.104,1.479)
   const glassSide=arcade(v,3.692,1.479,2.765,.818,4.461,.438,l,lime,true)
   glazing(glassSide,0,3.697,1.47,3.593,3,0xeee0c7,l,0,2.692,.052,.302)
   v.box(0,1.473,.042,3.849,.067,.161,trim,M.LIMESTONE)
   if(l)lamp(v,-2.264,l)
   continue
  }
  v.front(0,h/2,0,e.w,h,lime,stone)
  passageSide(v,e.w,i,h,l)
  v.box(0,h,-.038,e.w,.155,.223,trim,stone)
 }
 f.box(105.297,15.363,24.83,18.716,.162,24.138,0xb99e7e,M.GRAVEL)
 f.box(106.896,12.021,39.17,17.23,.171,4.416,0xad9784,M.GRAVEL)
 f.box(101.981,13.416,37.238,8.311,3.608,1.855,lime,stone)
 f.box(114.547,9.067,15.98,.246,7.684,9.021,lime,stone)
 f.box(114.543,14.161,16.575,.251,2.53,7.921,lime,stone)
 f.box(114.954,14.139,20.533,.815,2.539,.177,lime,stone)
 f.box(115.333,10.012,28.766,.374,10.273,16.399,lime,stone)
 f.box(114.975,11.936,20.497,.768,6.279,.204,lime,stone)
 f.box(114.555,2.491,11.825,.224,4.981,.709,lime,stone)
 f.box(114.929,7.791,12.38,.479,.287,.833,lime,stone)
 f.box(119.018,4.632,31.23,7.206,.376,14.41,0xbfad94,M.GRAVEL)
 f.box(121.384,4.719,25.572,5.148,.251,5.877,0xc9af96,M.GRAVEL)
 f.box(112.374,9.828,38.79,6.172,10.446,5.108,lime,stone)
 f.box(108.143,12.318,39.514,4.948,.64,3.012,lime,stone)
 f.box(111.848,13.232,37.932,7.361,3.703,2.822,lime,stone)
 for(let z of [21.791,25.892,30.031,34.171,38.59]){
  let q=new Frame(b,115.529,z,-pi/2)
  for(let y of [7.619,11.009]){
   pane(q,0,1.581,y-1.17,y+1.082,2,sash,23,l,.03,y+.47,.052)
   q.box(0,y-1.189,.071,1.768,.101,.186,trim,stone)
  }
 }
 tiles(new Frame(b,114.661,16.614,-pi/2),0,15.406,-3.071,8.208,3.333,1.407,clay,l)
 tiles(new Frame(b,115.518,30.879,-pi/2),0,15.152,-3.138,21.247,3.335,1.538,clay,l)
 const u=new Frame(b,114.102,41.392)
 for(let y of [5.386,8.473,11.371])pane(u,0,1.333,y,y+2.259,2,sash,23,l,.016,y+1.724,.06)
}
export function courtyardWalls(g){
 g.wall(94.52,11.47,94.52,12.464,.035)
 g.wall(94.52,11.47,95.517,11.47,.035)
 g.disc(95.003,11.951,.524)
 g.wall(94.52,15.302,94.52,16.44,.053)
 g.wall(98.356,11.47,99.456,11.47,.045)
 g.wall(93.965,16.998,93.965,19.735,.138)
 const f=new Frame(null)
 g.disc(95.304,34.195,.382)
 g.disc(96.083,37.569,.337)
 g.rect(f,97.19,39.693,5.084,1.727)
 g.disc(99.009,41.025,.444)
 g.wall(101.3,41.541,112.71,41.541,.145)
 g.wall(101.3,46.538,112.71,46.538,.155)
 for(let [x,z] of [[98.381,47.917],[99.214,46.041],[94.917,50.891],[113.926,46.033],[116.83,46.019]])g.disc(x,z,.425)
 for(let s of [-1,1])g.disc(94.214,53.58+s*1.767,.273)
}
export const plazaRamona={1012:corner,1013:bankWing}

// De Novo sits one bay back from the Ramona frontage. The projecting
// lobed capital and curved base of the oriel are visible from the pavement.
function gallery(b,l){
 const q=ram(b,34.755,96.62)
 const v=uni(b,95.57,31.53).sub(0,0,pi)
 v.front(0,7.61,0,2.1,15.22,lime,stone)
 v.box(0,12.618,.037,2.11,.115,.203,trim,stone)
 story(q,6.45,4.18,9.264,[[-1.672,1.312],[.049,1.312],[1.764,1.312]],5.616,7.811,l)
 story(q,6.45,9.264,15.18,[[-1.902,1.191],[.049,1.191],[2,1.191]],9.559,11.886,l)
 q.box(0,13.471,.114,6.45,.119,.279,trim,stone)
 tiles(q,0,15.17,-1.99,6.613,2.219,.673,clay,l)
 for(let i=0;i<2;i++){
  let a=q.sub(i*3.064-1.561,0)
  let o=shopArc(a,2.672,.694,l,2.765,.281,4.39)
  if(i){
   door(o,0,0,2.653,3.481,0xb4a590,l,'250',true,56,true)
   continue
  }
  glazing(o,0,2.696,.42,3.517,2,0xcbae7e,l,0,2.778,.034,.355)
  skirting(o,2.674,l,.129,.416)
  room(o,2.844,3.698,3.964,0xf7d699,0xe6dcc4,0xf9e7c9)
  counter(o.sub(0,-.834),2.369,.911,.69,0xf1e5c7,paper)
  displayCase(o,0,-.815,2.313,.608,.649,.905,l,0xb49755)
  if(l){
   tracklights(o,0,-1.683,3.557,2.368,5,l,0xb3946a)
   for(let j=0;j<4;j++){
    let x=(j-1.5)*.518,c=j%2?0xebd8b6:0x3a453f
    o.box(x,1.029,-.79,.301,.194,.238,c,M.FABRIC)
    o.pole(x,-.792,1.121,.251,.117,c,M.FABRIC,.084,8)
    o.disk(x,1.232,-.671,.057,.066,[0xe6c072,0x65acb2,0xe5be55,0xb2766d][j],M.CHROME,9)
    o.front(x,.949,-.545,.166,.063,0xf1ead1)
    o.box(x,2.195,-3.563,.278,.319,.308,0xe1b577,M.GLOW)
    o.pole(x,-3.563,2.36,1.331,.015,0x875c34,M.METAL)
   }
  }
 }
 for(let [x,X] of [[-3.225,-2.897],[-.225,.167],[2.839,3.225]])piers(q,x,X,l,false,4.331)
 let p=q.sub(-.56,1.316)
 p.pole(0,0,.12,2.131,.354,trim,stone,.353,l===2?24:12)
 p.pole(0,0,.123,.188,.391,trim,stone,.39,16)
 p.pole(0,0,2.221,.123,.433,trim,stone,.49,14)
 for(let a of [0,1,2,3]){
  let r=p.sub(0,0,pi*a/2)
  for(let i=0;i<4;i++){
   let d=.473+.201*i
   r.box(0,2.425+i*.189,d*.5,.449,.245,d,trim,stone)
   r.pipe([-.224,2.514+i*.189,d],[.224,2.514+i*.189,d],.159,lime,stone,.159,9)
  }
 }
 p.pole(0,0,3.111,.213,1.223,trim,stone,1.265,23)
 p.pole(0,0,3.317,1.358,1.265,lime,stone,1.264,23)
 p.pole(0,0,4.617,.116,1.318,trim,stone,1.32,23)
 p.box(0,2.863,1.081,.931,.517,.083,0x37343b,M.METAL)
 sign(p,0,2.935,1.13,.846,.255,'de novo',0xf8d978,'Sans',420,3,true,true)
 sign(p,0,2.704,1.13,.842,.086,'fine contemporary jewelry',0xf8d978,'Sans',530,0,true)
 let h=new Frame(b,98.19,37.98)
 h.front(0,7.571,0,3.14,15.142,lime,stone)
 h.box(0,4.471,.036,3.141,.157,.146,trim,stone)
 let j=ram(b,39.21,99.76)
 j.front(0,6.165,0,2.461,12.33,lime,stone)
 door(j.sub(0,0,0,2.31),0,.034,1.489,3.165,0x695749,l,'250',true,56,true)
 j.box(0,5.626,.338,2.464,.136,.787,trim,stone)
 lamp(j,.989,l,4.384)
 for(let i of [0,1]){
  let q=j.sub(0,.007)
  q.arch(0,6.018+i*3.1,.017,1.311,2.201,0x625245,23)
  q.box(0,5.979+i*3.1,.048,1.538,.115,.238,trim,stone)
  if(l)for(let s of [-1,0,1])q.box(s*.49,6.898+i*3.1,.046,.043,1.77,.041,sash,M.METAL)
 }
 new Frame(b,100.09,40.905,atan2(.93,.66)).front(0,6.177,0,1.15,12.354,lime,stone)
 if(l)pots(q,2.814,.548,rng(789),l,1,0xb53339)
}

function archBridge(b,l){
 const f=new Frame(b,107.041,44.04)
 f.box(0,8.817,0,10.741,6.484,5.491,lime,stone)
 f.box(0,5.516,0,11.094,.331,5.441,trim,stone)
 for(let s of [-1,1]){
  let p=f.sub(0,0,s<0?pi/2:-pi/2).sub(0,5.632)
  arcade(p,5.338,3.063,3.066,2.142,5.611,.483,l,lime,true)
  let v=p.sub(0,.01)
  // Small grouped lights above the pedestrian arch.
  story(p,5.461,5.61,8.638,[[-1.62,1.17],[0,1.17],[1.62,1.17]],5.956,8.161,l)
  gap(v,-2.726,2.726,8.638,11.973)
  for(let i=-1;i<=1;i++){
   let q=v.sub(i*1.317,.022)
   q.arch(0,9.326,0,.913,1.667,0x796854,M.WINDOW,11)
   if(l)for(let k of [-1,1])q.box(k*.213,9.887,.036,.049,1.127,.075,sash,M.METAL)
   q.box(0,9.249,.024,1.037,.146,.226,trim,stone)
  }
  course(v,0,5.525,0,5.734,trim,[[0,.189,.169],[.16,.058,.124],[3.101,.083,.102],[6.321,.158,.196]],stone)
  tiles(v,0,11.997,-2.413,5.827,2.713,.954,clay,l)
  for(let k of [-1,1]){
   let p1=p.sub(2.841*k,0)
   p1.box(0,3.173,-.205,.439,6.114,.557,lime,stone)
   p1.box(0,3.075,-.211,.577,.21,.794,trim,stone)
   p1.box(0,.521,-.254,.62,.78,.807,trim,stone)
   lamp(p1,0,l,2.494)
  }
  let q=f.sub(0,2.669*s,s===1?pi:0)
  q.front(0,2.782,0,11.16,5.423,lime,stone)
  q.box(0,.476,.026,11.14,.722,.094,tint(lime,.863),M.STONE)
  q.box(0,3.124,.046,11.139,.114,.157,trim,stone)
  for(let j=-1;j<=1;j++){
   let t=q.sub(j*3.381,.049)
   if(j!==0)lamp(t,0,l,2.671)
   else{
    if(s===1){
     t.box(0,1.663,.037,2.412,3.128,.116,0x56504a,M.METAL)
     door(t,0,.096,2.246,3.119,0x877252,l,'250',true,56,true)
    }else{
     t.box(0,1.893,.023,1.309,1.514,.114,0x43362f,M.METAL)
     sign(t,0,2.338,.084,1.074,.264,'PLAZA RAMONA',0xffe2bb,'Fraunces',590,4)
     for(let i=0;i<4;i++)sign(t,0,2.057-i*.214,.085,.957,.121,['UNIVERSITY AVENUE','CENTENNIAL WALK','BRYANT STREET','RAMONA STREET'][i],0xffe2bb,'Sans',450,6)
    }
   }
  }
 }
 for(let i=-1;i<=1;i++){
  let q=f.sub(i*3.629,0)
  q.pole(0,0,4.742,.733,.023,iron,M.METAL)
  q.pole(0,0,4.668,.154,.241,oxide,M.METAL,.047,6)
  q.pole(0,0,4.217,.449,.112,0xffc989,M.GLOW,.167,6)
  q.pole(0,0,4.144,.074,.053,oxide,M.METAL,.143,6)
  if(l===2)for(let j=0;j<6;j++){
   let a=j*pi/3
   q.pipe([.114*cos(a),4.191,.114*sin(a)],[.178*cos(a),4.696,.178*sin(a)],.013,oxide,M.METAL)
  }
 }
}
function flight(b,l){
 // The shallow turn of the exterior stair on the gallery side.
 let f=new Frame(b,94.845,40.442)
 for(let j=0;j<13;j++){
  let h=.178*(j+1)+.14,x=j*.293
  f.box(x+.147,(h-.042)/2,-.764,.293,h-.042,1.586,0xb37454,M.BRICKWALK)
  f.box(x+.156,h-.021,-.759,.317,.042,1.613,0xd9bba1,M.STONE)
 }
 f.box(4.491,1.216,-.761,1.437,2.462,1.608,trim,stone)
 for(let side of [0,-1.567]){
  f.box(1.892,.285,side,3.854,.521,.21,lime,stone)
  f.b.tri(f.p(0,.4,side+.097),f.p(3.91,.389,side+.097),f.p(3.91,2.71,side+.097),lime,stone)
  f.beam([0,.503,side],[3.936,2.823,side],.18,.245,trim,stone)
  f.pipe([-.086,1.327,side],[3.869,3.637,side],.033,iron,M.METAL)
  if(l)for(let j=0;j<=21;j++)f.pole(j*.18,side,.528+j*.106,.794,j%5?.012:.025,iron,M.METAL,.016,5)
 }
 f.box(4.567,1.48,.037,1.728,2.817,.154,lime,stone)
 f.box(4.568,2.947,.067,1.796,.118,.196,trim,M.STONE)
 if(l)pots(f,4.164,.583,rng(987),l,1.326,0xce5038)
}

const citibank=()=>pic('citiplaza',308,85,(g,w,h)=>{
 textFit(g,'citibank',w/2,h*.593,w-12,h*.727,'Sans',590,'#153175',1)
 g.strokeStyle='#cb2634';g.lineWidth=5;g.beginPath();g.moveTo(44,24);g.bezierCurveTo(60,3,87,3,103,24);g.stroke()
})
function cake(f,l){
 const c=0xf6f2e8,metal=0xc09b6d,m=shopArc(f,3.481,.802,l,2.756,.223,4.874)
 hood(f,0,3.523,l,'MC')
 entry(m,0,0,1.091,3.585,c,l,'107',false,2.526)
 for(let i of [-1,1]){
  const v=m.sub(i*1.139,0)
  glazing(v,0,1.193,.277,3.557,1,c,l,0,2.534,.056,.297)
  skirting(v,1.219,l,.131,.342)
  if(l)sign(v,0,1.925,.077,.455,.387,'MC',0xffedde,'Fraunces',500,0)
 }
 sign(f,0,3.696,.044,2.797,.344,'MARVEL CAKE',0x684b30,'Fraunces',630,6,false,true)
 f.box(0,3.956,.036,4.327,.059,.149,trim,stone)
 sign(f,0,4.374,.041,1.967,.571,citibank())
 room(f,3.927,3.832,9.352,0xfff3ec,0xdacabd,paper)
 let q=f.sub(-1.293,-4.184,pi/2)
 counter(q,6.951,1.119,.917,paper,0xd1b796,M.STONE)
 if(!l)return
 q.box(0,.878,.45,6.922,.019,.044,metal,M.CHROME)
 displayCase(q,-.531,-.013,5.674,.623,.821,1.103,l,metal)
 f.front(0,2.233,-9.301,3.843,2.081,0xb7c3af,stone)
 sign(f,0,2.51,-9.254,2.831,.558,'MARVEL CAKE',0xe4c78e,'Fraunces',641,8,true)
 for(let i=0;i<5;i++){
  let p=f.sub(1.479,-1.306-i*1.594)
  p.pole(0,0,.162,.711,.067,metal,M.CHROME)
  p.pole(0,0,.843,.053,.334,paper,M.STONE,.334,11)
  chair(p.sub(0,-.605,0,.161),l,0xb6a38e)
  p.pole(-1.761,0,3.066,.788,.018,metal,M.CHROME)
  p.ball(-1.761,3.054,0,.14,0xffe9c1,M.GLOW,.198,.14)
  if(l===2){
   p.pole(0,.071,.902,.128,.037,metal,M.METAL)
   p.ball(0,1.072,.071,.073,0xc58283,M.MOSS)
  }
 }
 if(l===2){
  let r=rng(4311)
  const flavors=[0xf6d39c,0xd6d389,0xa96445,0x783e32,0xe59e95,0xeddcd2]
  for(let j=0;j<2;j++)for(let i=0;i<21;i++){
   let x=-3.186+i*.26,y=j*.301+1.126,z=-.1+r()*.292
   q.pole(x,z,y,.012,.121,0xf5ddbb,M.STONE,.114,9)
   q.pole(x,z,y+.012,.069,.084,flavors[floor(i*.3+j)%6],M.FABRIC,.086,9)
   q.ball(x,y+.086,z,.076,r.pick(flavors),stone,.037,.076,6)
   q.ball(x,y+.131,z,.021,0xb83c3e,stone,.028,.024,5)
  }
  tablet(q,2.853,.143,1.117,l)
 }
 for(let s of [-1,1]){
  let p=f.sub(s*1.767,.306)
  p.pole(0,0,.142,.599,.204,iron,M.METAL,.283,12)
  p.ball(0,.877,0,.294,0x4a7033,M.MOSS,.315,.297,12)
 }
}
function cashMachine(f,l){
 let blue=0x1d4368
 f.box(0,1.414,0,1.326,2.653,.224,blue,M.METAL)
 f.box(0,1.189,.136,.952,1.996,.213,silver,M.METAL)
 f.box(0,1.567,.26,.663,.567,.089,0x323a3c,M.METAL)
 f.front(0,1.566,.307,.568,.443,0x3684be,M.GLOW)
 f.front(0,2.404,.12,1.12,.379,paper)
 sign(f,0,2.411,.132,.959,.312,citibank())
 if(l<2)return
 for(let j=0;j<3;j++)f.box(0,.695+j*.14,.231,.34,.062,.056,iron,M.METAL)
 f.box(.272,1.168,.32,.187,.043,.057,0x394340,M.METAL)
 f.box(-.035,1.074,.344,.782,.057,.28,silver,M.METAL)
 f.box(-.04,1.101,.343,.25,.016,.195,iron,M.METAL)
 for(let i=-1;i<=1;i++)for(let j=0;j<3;j++)f.box(-.04+i*.073,1.121,.277+j*.052,.059,.018,.038,0xb6aea7,M.METAL)
}
function bankWing(b,r,l){
 const R=rng(1179)
 // The Ramona frontage steps up in the middle, with the two low
 // terracotta roofs turning back over the entry court.
 const a=ram(b,0),z0=51.4,z1=71.59
 piers(a,z0,51.839,l,false,4.88)
 cake(ram(b,53.58),l)
 piers(a,55.321,56.035,l,true,4.88)
 for(let i=0;i<4;i++){
  let z=57.564+i*3.901,v=ram(b,z),p=shopArc(v,3.058,.737,l,2.756,i===1?.741:.365,4.88)
  if(i===0)door(p,0,0,3.036,3.549,0x746e5f,l,'106',true,56)
  else if(i===1){
   p.front(0,1.845,0,3.087,3.412,0xc9b793,stone)
   cashMachine(p.sub(-.648,.049),l)
   cashMachine(p.sub(.661,.05),l)
  }else{
   pane(p,0,3.104,.393,3.527,4,sash,56,l,0,2.617,.059)
   skirting(p,3.076,l)
  }
  if(i===1||i===3)shade(v,0,3.385,3.349,0,.814,0x214546,l)
  if(i===2)sign(v,0,4.067,.041,2.374,.711,citibank())
  let s=z+1.529
  piers(a,s,i===3?z1:s+.843,l,true,4.88)
 }
 let w=z1-z0,f=ram(b,(z0+z1)*.5)
 for(let [z,d,h,parts] of [[53.85,4.9,9.035,[[-.626,1.067],[.626,1.067]]],[60.651,8.702,11.326,[[-2.809,1.416],[0,1.416],[2.811,1.416]]],[68.296,6.588,8.739,[[-1.331,1.519],[1.329,1.519]]]]){
  let v=ram(b,z)
  story(v,d,4.88,8.354,parts,5.292,7.25,l)
  gap(v,-d/2,d/2,8.354,h)
  tiles(v,0,h,-2.473,d+.141,2.746,.911,clay,l)
  for(let y of [4.91,8.361,h-.131])v.box(0,y,.023,d,.101,.21,trim,stone)
  if(h>10)for(let j=-1;j<=1;j++){
   let q=v.sub(2.54*j,.01)
   q.arch(0,8.729,0,1.331,1.939,0x625d55,23)
   q.box(0,8.696,.067,1.492,.094,.159,trim,stone)
   if(l)for(let s of [-1,1])q.box(s*.253,9.634,.042,.042,1.734,.104,iron,M.METAL)
   if(!j)balconette(q,1.737,8.712,l,true)
  }
 }
 const p=new Frame(b)
 p.box(105.082,10.128,59.147,12.107,2.539,24.886,lime,stone)
 p.box(105.082,11.382,59.147,12.198,.169,25.085,trim,stone)
 p.box(96.831,10.126,60.651,4.566,2.547,8.698,lime,stone)
 p.box(96.831,9.707,60.651,4.558,1.092,8.871,lime,stone)
 // Close the rake ends where the taller central roof turns a corner.
 for(let [x,z,X,Z,h,H] of [
  [94.52,56.3,96.99,56.3,11.326,12.237],[94.52,65.002,96.99,65.002,11.326,12.237],
  [94.52,51.4,96.993,53.924,9.035,9.927],[94.52,71.59,96.993,71.59,8.739,9.65],
  [99.02,46.71,101.33,46.71,11.315,12.257],[99.02,51.4,101.33,51.4,11.315,12.257]]){
   b.quad([x,h-.174,z],[X,h-.174,Z],[X,H,Z],[x,h,z],trim,stone)
 }
 p.box(97.042,9.111,53.867,3.671,.553,3.415,0xb7946e,M.GRAVEL)
 p.box(97.334,8.837,68.337,3.136,.452,6.572,0xb7946e,M.GRAVEL)
 for(let x of [100.369,102.919,105.47,108.022]){
  let a=uni(b,x,46.679)
  a.arch(0,8.827,.016,1.334,1.939,0x54493b,M.WINDOW)
  if(l)a.box(0,9.637,.03,.053,1.686,.044,sash,M.METAL)
 }
 p.box(112.607,8.015,59.147,3.412,7.006,24.886,lime,stone)
 p.box(105.239,8.421,61.493,21.097,.756,20.191,lime,stone)
 p.box(107.197,7.061,71.47,25.202,2.747,.231,lime,stone)
 const log=uni(b,96.77,51.4)
 for(let u of [-1,1])piers(log,u===1?1.693:-2.25,u===1?2.25:-1.693,l,true,4.877)
 let arch=shopArc(log,3.386,.827,l,2.756,.277,4.878)
 pane(arch,0,3.408,.281,3.634,3,paper,51,l,0,2.717,.063)
 hood(log,0,3.4,l)
 story(log,4.5,4.874,9.035,[[-.816,1.206],[.822,1.206]],5.449,7.759,l)
 tiles(log,0,9.035,-2.524,4.754,2.821,.854,clay,l)
 let ct=ram(b,49.055,99.02)
 ct.front(0,2.329,0,4.702,4.678,lime,stone)
 let k=ct.sub(0,.039)
 cashMachine(k.sub(-.928,.034),l)
 sign(k,0,3.726,.096,2.422,.733,citibank())
 hood(k,-.688,2.743,l)
 story(ct,4.702,4.654,8.751,[[-.936,1.227],[.938,1.227]],5.324,7.413,l)
 story(ct,4.702,8.751,11.313,[[0,1.627]],9.168,10.651,l)
 tiles(ct,0,11.315,-2.31,4.883,2.548,.942,clay,l)
 for(let i of [0,4,5,6,7]){
  let e=edge(r[4],i),q=new Frame(b,e.cx,e.cz,e.a)
  if(!i){
   q=uni(b,100.21,46.71)
   q.front(0,2.736,0,2.38,5.477,lime,stone)
   sign(q,0,3.289,.031,1.889,.562,citibank())
   lamp(q,.922,l,2.655)
   q=uni(b,115.323,46.71)
   q.front(0,3.451,0,4.455,6.917,lime,stone)
   door(q,0,.049,1.705,3.067,0x584438,l,'250',true,23)
   lamp(q,-1.521,l)
   lamp(q,1.521,l)
   continue
  }
  let h=i===4?6.152:4.413
  q.front(0,h/2,0,e.w,h,lime,stone)
  tiles(q,0,h,-1.571,e.w+.123,1.814,.612,clay,l)
  if(i===4)continue
  const count=max(1,round(e.w/4.282))
  for(let j=0;j<count;j++){
   let v=q.sub(e.w*((j+.5)/count-.5),.014)
   if(j===1&&i===5)door(v,0,.013,1.92,3.158,0x49514f,l,'250',true,56)
   else{
    v.arch(0,.574,.044,2.187,2.972,0x63544b,M.WINDOW)
    v.box(0,.538,.097,2.324,.081,.193,trim,stone)
    if(l)for(let i=-1;i<=1;i++)v.box(i*.578,1.934,.086,.047,2.673,.055,sash,M.METAL)
   }
  }
 }
 p.box(117.926,4.142,61.447,14.127,.19,20.221,0xac9b8a,M.GRAVEL)
 p.box(114.421,5.953,49.11,5.874,.164,4.8,0x9f8a71,M.GRAVEL)
 if(l)for(let [x,z] of [[98.381,47.917],[99.214,46.041],[94.917,50.891],[113.926,46.033],[116.83,46.019]]){
  pots(p,x,z,R,l,1.344,R.pick([0xe69678,0xefc794,0]))
 }
}

function passageSide(f,w,i,h,l){
 if(i===11||w<1.78)return
 let n=max(1,round(w/3.982))
 for(let j=0;j<n;j++){
  let a=(j+.5-n/2)*w/n,q=f.sub(a,.017),u=w/n
  if((i===16||i===13)&&j===0){
   door(q,0,.013,min(2.063,u-.37),3.096,sash,l,'250',true,23,true)
   if(l)shade(q,0,3.416,min(u-.073,2.773),0,.696,0x31524c,l)
  }else if(i===18){
   q.box(0,2.19,.019,2.119,2.21,.12,0x604435,M.PLANK)
   q.front(0,2.19,.088,1.96,2.082,0x3e372f)
   sign(q,0,2.913,.101,1.683,.324,'250 UNIVERSITY',0xf7d395,'Fraunces',640,8)
   for(let k of [-1,1])for(let t=0;t<6;t++){
    q.front(k*.461,2.55-t*.228,.104,.853,.155,0x967858,M.METAL)
    q.front(k*.461,2.551-t*.228,.109,.818,.135,0x37332d)
    if(l===2){
     q.front(k*.463,2.558-t*.228,.115,.63-abs(t-1)*.051,.022,0xe5cfab)
     q.front(k*.469,2.526-t*.228,.115,.433,.011,0xe5cfab)
    }
   }
   lamp(q,0,l,3.64)
  }else{
   let v=min(u-.67,2.462)
   q.arch(0,.55,.018,v,2.882,0xb29b75,stone)
   q.arch(0,.556,.038,v-.115,2.805,0x847a63,23)
   if(l)for(let k of [-1,0,1])q.box(k*v*.287,1.808,.076,.034,2.485,.051,0x4e5d4e,M.METAL)
   q.box(0,2.302,.082,v,.074,.088,0x53605a,M.METAL)
   q.box(0,.542,.078,v+.172,.113,.211,trim,M.STONE)
   if(l&&u>2.9)lamp(q,u*.44,l,2.872)
  }
 }
 if(i!==18)tiles(f,0,h-.172,-1.255,w+(i===19?-.194:.061),1.623,.438,clay,l)
 if(i===14&&l){
  for(let j=0;j<3;j++)pots(f,w*(j/3-.34),.38,rng(488+j),l,.932,0xd08861)
 }
}
// Two intersecting pitched roofs. A lower gable ends over the return
// window, followed by a flat parapet about 0.9 m deep at the recess.
function creamGable(b,l,w){
 const ridge=15.364,eave=7.814,h=1.714,dt=3.404
 const f=new Frame(b,118.766,ridge),rear=ridge+dt
 for(let a of [0,pi])tiles(f.sub(0,0,a),0,eave,0,w+.376,dt+.247,h,clay,l)
 f.pipe([-w/2,eave+h+.059,0],[w/2+.156,eave+h+.059,0],.107,clay,M.STUCCO,.107,10)
 const q=new Frame(b,122.862,ridge,-pi/2)
 story(q,dt*2,4.461,7.873,[[-2.282,.825],[.071,1.295],[2.295,.818]],5.377,7.484,l)
 b.tri(q.p(-dt,7.873,0),q.p(dt,7.873,0),q.p(0,eave+h,0),lime,stone)
 q.box(0,7.753,.049,dt*2+.058,.101,.146,trim,M.LIMESTONE)
 if(l){
  q.box(0,8.595,.042,1.306,.393,.13,0x624735,M.PLANK)
  for(let j=-1;j<=1;j++)q.box(0,8.601+j*.096,.123,1.272,.039,.094,0xa45e40,M.PLANK)
  for(let s of [-1,1]){
   q.beam([s*(dt+.239),eave-.037,.088],[0,eave+h-.026,.088],.164,.178,tint(clay,.739),M.PLANK)
   q.box(s*2.883,7.731,.068,.188,.621,.216,0xa6754f,M.PLANK)
   q.pipe([s*2.884,7.516,.182],[s*2.884,7.859,.396],.071,oxide,M.PLANK,.079,5)
   q.box(s*2.884,7.894,.098,.216,.162,.713,0x904929,M.PLANK)
  }
 }
 const t=new Frame(b,118.766,rear)
 story(t,w,4.462,7.864,[[-1.616,1.104],[.792,1.021],[2.989,.866]],5.329,7.253,l)
 t.box(0,7.793,.041,w+.056,.115,.226,trim,stone)
 q.box(-dt-.431,4.794,-1.659,.862,.665,3.318,lime,stone)
 q.box(-dt-.445,5.151,-1.682,.898,.076,3.407,trim,M.LIMESTONE)
 f.box(-1.252,4.817,3.963,5.779,.674,1.198,lime,stone)
 // Joining roof over the narrow rear hall. Its eave falls from
 // about 9.35 m beside the tower to just below 8 m at x 118.
 const right=new Frame(b,117.936,22.528,-pi/2)
 gap(right,-3.769,3.769,4.465,7.866)
 tiles(right,0,7.821,-3.317,7.996,3.596,1.597,clay,l)
 const r=new Frame(b,116.3,26.297)
 r.front(0,6.146,0,3.272,3.426,lime,stone)
 b.tri(r.p(1.636,7.857,0),r.p(-1.636,9.367,0),r.p(-1.636,7.857,0),lime,stone)
}

// The two small tiled penthouses have perpendicular ridges. The
// northern one appears behind the tower from the University crossing.
function penthouses(b,l){
 for(let [x,z,a,w,Y,A,B,ha,hb]of [
  [113.166,21.689,pi/2,6.418,18.763,2.11,2.11,.892,.873],
  [108.787,36.222,0,5.883,19.483,3.089,2.516,1.481,1.103]
 ]){
  const q=new Frame(b,x,z,a)
  const h=Y-ha,H=Y-hb
  q.box(0,(h+15.239)/2,(B-A)*.5,w-.129,h-15.239,A+B-.142,trim,stone)
  q.box(0,h-.111,(B-A)*.5,w+.013,.151,A+B-.108,lime,stone)
  if(H-h>.043)q.front(0,(H+h)/2,B-.071,w-.123,H-h,trim,stone)
  for(let k of [-1,1]){
   const f=q.sub(0,0,k<0?pi:0),e=k<0?h:H,d=k<0?A:B
   tiles(f,0,e,0,w,d,Y-e,clay,l)
   let X=k*(w/2-.068)
   b.tri(q.p(X,h,-A),q.p(X,Y,0),q.p(X,H,B),trim,stone)
   if(H>h)b.tri(q.p(X,h,-A),q.p(X,H,B),q.p(X,h,B),trim,stone)
   if(!l)continue
   const v=q.sub(X,0,-k*pi/2)
   v.box(0,17.082,.031,1.692,.788,.123,0x51423b,M.METAL)
   for(let i=-3;i<=3;i++)v.box(0,17.086+i*.096,.104,1.627,.039,.087,0xa58970,M.METAL)
  }
  q.pipe([-w/2,Y+.046,0],[w/2,Y+.046,0],.089,clay,stone,.089,9)
 }
 const f=new Frame(b,104.139,22.384)
 f.box(0,16.456,0,3.167,2.531,9.757,0xb8aa95,M.STUCCO)
 f.box(0,17.729,0,3.296,.081,9.895,0xb4a999,M.GRAVEL)
}
