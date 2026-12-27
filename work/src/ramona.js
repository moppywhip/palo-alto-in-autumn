// Plaza Ramona, 250 University. The upper floor spans the public passage.
// In the project coordinate system University runs along +x and Ramona +z.
import {Frame,edge} from './mesh.js'
import {pi,TAU,cos,sin,atan2,hypot,min,max,abs,round,ceil,floor,mix,clamp,tint,blend,rng,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,bronze,paper,silver,course,reveal,pane,door,barnLamp,tiles,shade} from './millwork.js'
import {glass,glazing,entry,room,tracklights,counter,tablet,displayCase} from './display.js'
import {chair} from './props.js'
import {pots,bush,tuft} from './garden.js'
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
function upper(f,w,front,l){
 let hi=15.183
 let a=front?[[-6.46,1.604],[-3.682,1.076],[-2.208,1.076],[.874,1.24],[2.589,1.24],[5.771,1.864]]:[[-5.42,.86],[-4.211,.86],[-1.794,1.411],[.348,1.411],[2.782,1.029],[4.257,.769],[5.379,.769]]
 story(f,w,4.461,8.259,a,5.417,7.521,l)
 a=front?[[-6.697,1.78],[-3.275,1.78],[.213,1.78],[3.714,1.78],[7.07,1.6]]:[[-5.333,1.772],[-1.759,1.772],[1.783,1.772],[5.27,1.772,true]]
 story(f,w,8.259,12.332,a,9.158,11.348,l)
 gap(f,-w/2,w/2,12.332,13.668)
 const n=front?11:9,a1=w/n
 for(let i=0;i<n;i++){
  let q=f.sub((i+.5-n/2)*a1,0),r=.426
  gap(q,-a1/2,-r,13.668,hi);gap(q,r,a1/2,13.668,hi)
  lunette(q,0,r*2,13.758,14.892,13.668,hi,l)
 }
 for(let [y,h,d]of [[4.182,.063,.079],[4.673,.14,.142],[5.291,.065,.086],[8.301,.053,.045],[12.486,.071,.111],[12.673,.087,.177],[13.526,.065,.058],[15.114,.19,.196]]){
  if(l||h>.081)f.box(0,y,d*.397,w+.05,h,d,trim,stone)
 }
 tiles(f,0,hi,-2.594,w+.383,2.862,.909,clay,l)
 if(l)for(let s of [-1,1]){
  let v=f.sub(s*(w/2-.133),.115)
  v.pole(0,0,13.989,.97,.06,oxide,M.METAL)
  v.pole(0,0,14.901,.37,.128,oxide,M.METAL,.247,6)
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
 q.box(0,18.105,0,w+.383,.212,w+.383,trim,stone)
 hipRoof(q,w+.612,18.206,.703,l)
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
   f.box(s*1.961,16.676,-.203,.908,2.755,.406,lime,stone)
   f.box(s*2.203,16.683,-.447,.424,2.742,.088,lime,stone)
   f.pole(s*.497,-.21,15.311,1.44,.104,trim,stone,.104,10)
   f.box(s*.497,16.73,-.211,.354,.149,.433,trim,stone)
  }
  for(let j=-1;j<2;j++){
   let p=f.sub(j*1.009,0)
   arcade(p,1.012,16.755,16.769,.631,18.04,.417,l,lime,true)
  }
  course(f,0,15.337,-.024,w+.112,trim,[[0,.095,.118],[2.523,.119,.097],[2.656,.092,.174],[2.754,.061,.25]])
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
  for(let s of [-1,1])piers(f,s===1?1.417:-2.415,s===1?2.415:-1.417,l,true,4.188)
  arcade(f,2.834,.142,2.756,1.181,4.258,.873,l,lime,true)
  let p=f.sub(k===1?-1.918:1.918,.031)
  p.arch(0,1.12,0,.324,.616,0x495446,M.METAL)
  if(l){
   sign(p,0,1.454,.011,.311,.176,'250',0xe6d295,'Fraunces',710)
   sign(p,0,1.027,.012,.84,.132,'250 University',0x49362a,'Fraunces',680,2)
  }
 }
 let q=v.sub(1.1,1.1)
 for(let k of [1,2]){
  let f=q.sub(0,0,k*pi/2).sub(0,1.315)
  skirting(f,2.638,l,.128,.669)
  pane(f,0,2.635,.65,4.258,3,0x638577,6+44,l,0,2.642,.079,0xd9d6c5)
 }
}
const salt=()=>pic('saltstraw',412,82,(c,w,h)=>{
 const r=rng(79)
 for(let i=0;i<10;i++){
  c.fillStyle=r.pick(['#d9a06d','#b57350','#c68f59','#b4744a','#b98052','#cf8756'])
  c.fillRect(0,i*8.2,w,9)
  c.fillStyle='#5e301927'
  for(let j=0;j<8;j++)c.fillRect(r()*398,i*8.2+r()*8,r()*125,.79)
 }
 textFit(c,'SALT',94,41,145,42,'Fraunces',750,'#301f1d',4)
 textFit(c,'&',190,39,56,75,'Fraunces',610,'#b62519',0,true)
 textFit(c,'STRAW',305,41,176,43,'Fraunces',740,'#301f1d',1)
})
const candystripe=()=>pic('saltflags',298,84,(c,w,h)=>{
 for(let i=0;i<6;i++){
  c.save();c.translate((i+.5)*w/6,36)
  c.beginPath();c.rect(-w/12,-46,w/6-.8,[67,73,79,80,71,66][i]);c.clip()
  c.fillStyle='#fff3da';c.fillRect(-25,-46,50,96)
  c.rotate([0,pi/2,-.32,.51,pi/2,0][i])
  c.fillStyle='#ca3c2d'
  for(let j=-54;j<62;j+=12)c.fillRect(j,-55,6,122)
  c.restore()
 }
})
function creamery(f,l){
 const brass=0xb08459
 room(f,7.232,3.962,9.647,0xeadcc1,0x94847a,paper)
 const a=f.sub(-1.817,0),z=-.281
 shopArc(a,3.237,.895,l,2.756,-z)
 glass(a,0,3.237,.152,3.697,z,.372)
 a.box(0,2.567,z,3.237,.026,.064,silver,M.METAL)
 a.box(0,.26,z,3.232,.21,.092,brass,M.METAL)
 for(let s of [-1,1]){
  a.box(s*1.054,1.354,z,.024,2.403,.056,silver,M.CHROME)
  a.pole(s*.113,z+.124,1.04,.578,.024,silver,M.CHROME)
  if(l)for(let y of [1.096,1.56])a.pipe([s*.113,y,z+.031],[s*.113,y,z+.131],.019,silver,M.CHROME)
 }
 const v=f.sub(1.642,0)
 shopArc(v,2.591,.709,l,2.756,-z)
 skirting(v.sub(0,z),2.596,l,.136,.48,0x463631)
 glazing(v,0,2.581,.467,3.481,1,paper,l,z,0,.062)
 piers(f,-.198,.346,l,false)
 f.box(0,4.02,.057,3.757,.623,.105,0x75472f,M.PLANK)
 f.front(0,4.02,.113,3.741,.601,paper,M.SIGN,salt())
 if(!l)return
 for(let x of [-1.217,0,1.217])barnLamp(f,x,4.388,.1,l)
 for(let [q,w,label]of [[v,2.324,'HANDMADE ICE CREAM'],[a,2.977,'SALT & STRAW']]){
  q.front(0,2.943,-.448,w,.824,0xffffff,M.SIGN,candystripe())
  sign(q,0,1.677,-.227,w*.689,.249,label,0xffedb7,'Narrow',580,9,true)
 }
 sign(a,-1.308,2.143,-.23,.374,.152,'250',0xffefb7,'Sans',630,5)
 sign(a,-1.307,1.987,-.229,.418,.077,'STE 110',0xffefc2,'Sans',620,6)
 const u=f.sub(-1.106,-5.638)
 counter(u,4.625,1.179,1.001,0xa66840,0xebdbbe)
 displayCase(u,0,0,4.133,.479,.869,1.177,l,brass)
 tablet(u,-1.89,.127,1.69,l)
 u.box(0,.689,.516,4.631,.855,.048,0xe5d4b6,M.STONE)
 sign(u,0,.698,.558,2.44,.464,'SALT & STRAW',0x6b241e,'Fraunces',760,9)
 counter(f.sub(1.632,-5.632),1.064,1.174,1,0x8d4c2d,paper)
 f.front(-.563,2.682,-9.492,5.621,1.314,0x423e39,M.METAL)
 sign(f,-.565,2.993,-9.477,2.631,.26,'CLASSIC FLAVORS',paper,'Fraunces',650,11)
 for(let i=0;i<3;i++){
  for(let j=0;j<4;j++)f.front(-2.3+1.797*i,2.725-j*.143,-9.436,1.331-.098*j,.024,0xddca9f,M.GLOW)
  tracklights(f,0,-2.239-i*2.625,3.763,6.491,6,l,brass)
  let x=2.974
  f.pole(x,-1.206-i*1.407,.168,.763,.078,brass,M.METAL)
  f.pole(x,-1.206-i*1.407,.909,.071,.34,0x9f5430,M.PLANK,.34,12)
 }
 if(l<2)return
 for(let i=0;i<11;i++){
  const x=i*.337-1.685
  u.pole(x,.25,1.157,.191,.139,silver,M.METAL,.164,9)
  u.pole(x,.25,1.347,.013,.153,[0xce9771,0xfce7af,0xd5a0a7,0x9b6a50,0x9ab180][i%5],stone,.153,10)
  u.pole(x,-.185,1.342,.157,.009,iron,M.METAL)
  u.box(x,1.51,-.189,.197,.121,.017,paper)
  u.front(x,1.521,-.171,.128,.018,0x7e553a)
 }
 for(let i=0;i<4;i++){
  let x=1.265+i*.206
  f.pole(x,-5.49,1.174,.59,.092,0xbb5c3e,M.STONE,.07,9)
  for(let j=0;j<14;j++)f.pole(x,-5.49,1.238+.039*j,.017,.091-j*.001,paper,M.STONE,.092-j*.001,8)
 }
}

function shadeStore(f,l){
 room(f,5.742,3.857,8.504,0xdaccbe,0x907557,paper)
 const m=shopArc(f,4.907,.915,l)
 entry(m,0,0,1.897,3.734,0xe6ded3,l,'109',true,2.614)
 for(let s of [-1,1]){
  glazing(m,s*1.696,1.492,.39,3.683,1,0xe4ddd1,l,0,2.614,.063)
  skirting(m.sub(s*1.697,0),1.502,l,.142,.4)
 }
 f.box(0,4.063,.102,2.822,.579,.134,0x472b25,M.PLANK)
 sign(f,0,4.065,.175,2.701,.355,'THE SHADE STORE',0xffefd8,'Sans',470,2,true,true)
 if(!l)return
 for(let i=0;i<5;i++){
  const x=(i-2)*1.019
  f.box(x,3.015,-7.831,.973,.094,.192,0x674737,M.PLANK)
  let c=[0xd8c9b4,0x988373,0xf5e8d6,0x947965,0xf3e7d6][i]
  f.front(x,1.857,-7.864,.969,2.339,c,M.FABRIC)
  if(l===2)for(let j=-4;j<=4;j++)f.box(x+j*.106,1.856,-7.809,.049,2.344,.123,tint(c,.93),M.FABRIC)
 }
 for(let s of [-1,1]){
  let v=m.sub(s*1.734,-.672)
  let c=s===1?0xd8bd8e:0xf9ecd7
  v.box(0,2.671,0,1.413,.124,.141,0x5c4235,M.PLANK)
  for(let j=0;j<9;j++){
   if(s>0)v.box(0,2.546-j*.149,.013,1.304,.16,.055,tint(c,1-j*.013),M.FABRIC)
   else v.box(0,2.51-j*.117,.05,1.337,.096,.124,paper,M.PLANK)
  }
  v.box(0,.818,0,1.221,.664,.646,0xe8deda,M.PLANK)
  let q=m.sub(s*2.713,-4.058,s*pi/2)
  for(let j=-1;j<=1;j++)q.front(j*1.38,1.982,.024,1.33,2.439,[0x9e826b,0xd3c9b3,0xd1bda0][1+j],M.FABRIC)
 }
 for(let i=0;i<3;i++)tracklights(f,0,-1.91-i*2.296,3.584,5.062,5,l,paper)
 const u=f.sub(.093,-4.351)
 counter(u,2.81,1.023,1.448,0xa77c57,paper)
 for(let j=0;j<7;j++)u.box(-.683+.189*j,1.048,.421,.17,.041,.391,[0x826a54,0xd6bc9c,0xffecd7,0x9ba4a7][j%4],M.FABRIC)
 tablet(u,-1.084,.183,1.023,l)
}
function university(b,l){
 let w=18.014
 upper(uni(b,99.35+w*.5),w,true,l)
 const q=uni(b,0),pier=(a,e,sm=true)=>piers(q,-e,-a,l,sm)
 pier(99.35,99.842,false)
 const bay=uni(b,101.852)
 let m=shopArc(bay,4.017,.898,l)
 pane(m,0,4.023,.436,3.676,4,0x91a191,56,l,0,2.737,.086,0xb0a392)
 skirting(m,4.019,l)
 pier(103.86,104.812)
 shadeStore(uni(b,107.266),l)
 pier(109.719,110.532)
 creamery(uni(b,113.47),l)
 pier(116.905,117.364)
 // Set back two storeys above the walk. The single tile roof here is
 // deliberately lower than the line of arches on the main building.
 const p=uni(b,120.722),d=6.716
 story(p,d,4.461,8.27,[[-1.944,1.082],[0,1.069],[1.943,1.08]],5.36,7.46,l)
 tiles(p,0,8.198,-2.237,d+.599,2.534,.832,clay,l)
 p.box(0,4.589,.041,d,.126,.208,trim,stone)
 pier(117.364,117.967,false)
 m=shopArc(uni(b,120.634),5.334,.956,l)
 pane(m,0,5.334,.461,3.745,6,0x7f7a69,55,l,0,2.611,.064)
 skirting(m,5.338,l)
 door(m,.704,.049,1.405,2.625,0x555952,l,'250',false,55)
 pier(123.301,124.08)
 p.box(0,8.225,-4.08,d,.147,8.158,lime,stone)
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
 q.box(26.616,13.624,-.241,10.576,.701,.509,lime,stone)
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
 university(b,l);ramona(b,l);gallery(b,l);flight(b,l);archBridge(b,l)
 const f=new Frame(b)
 // Lower roofs of the setback offices and retail annex.
 for(let i=11;i<21;i++){
  let e=edge(rec[4],i)
  let v=new Frame(b,e.cx,e.cz,e.a),h=i<12?12.392:i<20?4.883:8.19
  v.front(0,h/2,0,e.w,h,lime,stone)
  passageSide(v,e.w,i,h,l)
  v.box(0,h,-.038,e.w,.155,.223,trim,stone)
 }
 f.box(105.97,15.046,24.218,18.9,.162,25.496,0xb99e7e,M.GRAVEL)
 f.box(106.896,12.021,39.17,17.23,.171,4.416,0xad9784,M.GRAVEL)
 f.box(101.981,13.416,37.238,8.311,3.608,1.855,lime,stone)
 f.box(115.333,10.012,24.218,.374,10.273,25.496,lime,stone)
 f.box(116.431,9.709,14.512,1.898,10.857,6.059,lime,stone)
 f.box(119.018,4.632,31.23,7.206,.376,14.41,0xbfad94,M.GRAVEL)
 f.box(121.384,4.719,25.572,5.148,.251,5.877,0xc9af96,M.GRAVEL)
 f.box(112.374,9.828,38.79,6.172,10.446,5.108,lime,stone)
 f.box(108.143,12.318,39.514,4.948,.64,3.012,lime,stone)
 f.box(111.848,13.232,37.932,7.361,3.703,2.822,lime,stone)
 f.box(117.459,6.743,15.553,3.973,2.561,8.088,lime,stone)
 f.box(120.622,6.393,15.72,6.019,2.736,7.766,lime,stone)
 for(let z of [21.791,25.892,30.031,34.171,38.59]){
  let q=new Frame(b,115.529,z,-pi/2)
  for(let y of [7.619,11.009]){
   pane(q,0,1.581,y-1.17,y+1.082,2,sash,23,l,.03,y+.47,.052)
   q.box(0,y-1.189,.071,1.768,.101,.186,trim,stone)
  }
 }
 tiles(new Frame(b,115.518,26.261,-pi/2),0,15.032,-2.631,29.852,2.922,.988,clay,l)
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
  if((i===16||i===13||i===20)&&j===0){
   door(q,0,.013,min(2.063,u-.37),3.096,sash,l,i===20?'110':'250',true,i===20?54:56,true)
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
  if(i===20)pane(q,0,1.372,5.369,7.515,2,sash,23,l,.004,6.852,.046)
 }
 if(i!==20&&i!==18)tiles(f,0,h-.172,-1.255,w+.061,1.623,.438,clay,l)
 if(i===14&&l){
  for(let j=0;j<3;j++)pots(f,w*(j/3-.34),.38,rng(488+j),l,.932,0xd08861)
 }
}
