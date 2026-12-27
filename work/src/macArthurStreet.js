// Fixed street furniture on the approach and terminal. Pole, shoe and
// lamp are separate pieces so the attachment still reads at street level.
import {Frame} from './mesh.js'
import {M,pi,TAU,cos,sin,abs,round,max,min,rng,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {cream,steel} from './macArthurPaving.js'
const iron=0x464846,alum=0xa09e93,pale=0xc5c3b6,dark=0x3e4749,green=0x256b53
export function post(q,y,r=.036,l=1){
 q.pole(0,0,0,y,r,alum,M.METAL,r,l?10:6)
 q.pole(0,0,-.073,.182,r*1.63,pale,M.METAL,r*1.41,7)
 if(l>1)for(let j=.122;j<y-.45;j+=.069)q.front(0,j,r,.008,.01,iron)
}
export function signPanel(q,y,w,h,uv,c=0xe9e7dc,z=.061){
 q.box(0,y,z,w,h,.023,alum,M.METAL)
 q.front(0,y,z+.013,w-.018,h-.018,c)
 if(uv)sign(q,0,y,z+.016,w-.026,h-.026,uv)
 for(let k of [-1,1])q.disk(0,y+(h/2-.024)*k,z+.018,.006,.006,alum,M.METAL,7)
}
function blade(q,l,y,name,suffix){
 const w=1.392,h=.223
 q.box(0,y,0,w+.024,h+.027,.066,alum,M.METAL)
 for(let d of [-1,1]){
  const f=q.sub(0,.035*d,d===1?0:pi)
  f.front(0,y,0,w,h,green)
  sign(f,-.088,y,.004,w-.373,.163,name,0xf2f2e9,'Narrow',680,4)
  sign(f,.557,y+.024,.004,.156,.107,suffix,0xebecde,'Narrow',620,3)
 }
 if(l)q.box(0,y-.151,0,.109,.068,.109,dark,M.METAL)
}
export function stop(q,l,named=false){
 post(q,named?3.828:2.785,.041,l)
 const y=2.534,u=.041
 for(let [r,c,z]of [[.418,alum,0],[.408,0xa51e19,.022],[.398,0xf1ede0,.027],[.371,0xb62019,.032]]){
  const p=a=>q.p(r*sin(a),y+r*cos(a),z+u)
  for(let j=0;j<8;j++){
   const a=(j+.5)*pi/4
   q.b.tri(q.p(0,y,z+u),p(a),p(a+pi/4),c,M.METAL)
  }
 }
 sign(q,0,y,.078,.635,.225,'STOP',0xfdf8e7,'Narrow',740,0)
 q.box(0,2.03,.065,.434,.141,.019,alum,M.METAL)
 q.front(0,2.03,.076,.422,.134,0xb4231d)
 sign(q,0,2.03,.079,.368,.086,'ALL WAY',0xffffff,'Narrow',700,4)
 if(l)for(let s of [-1,1]){
  q.disk(0,y+s*.289,.079,.009,.009,alum,M.METAL)
  q.box(0,y+s*.273,-.006,.267,.043,.104,alum,M.METAL)
 }
 if(named){
  blade(q,l,3.287,'MITCHELL','LN')
  blade(q.sub(0,0,pi*.5),l,3.606,'UNIVERSITY','AVE')
  q.pole(0,0,3.747,.139,.067,alum,M.METAL,.052,8)
 }
}
export function poleLight(q,l){
 const h=8.54
 q.pole(0,0,0,.189,.243,0xaa9f90,M.CONCRETE,.22,10)
 q.pole(0,0,.142,.081,.206,iron,M.METAL,.18,8)
 q.pole(0,0,.218,h-.218,.102,alum,M.METAL,.057,l?12:7)
 q.pole(0,0,h-.067,.093,.069,pale,M.METAL,.053,8)
 for(let a of [h-1.349,h-.655])q.pole(0,0,a,.087,.094,iron,M.METAL,.092,8)
 let p=[0,h-1.306,0]
 for(let j=1;j<=7;j++){
  let t=j/7,r=[0,h-1.306+1.926*(1-(1-t)**2.21),3.213*t]
  q.pipe(p,r,.053,alum,M.METAL,.051,l?8:5)
  p=r
 }
 q.pipe([0,h-.609,0],[0,h+.408,2.084],.031,pale,M.METAL)
 q.ball(0,h+.639,3.17,.184,alum,M.METAL,.101,.431,8)
 q.box(0,h+.569,3.224,.351,.071,.736,0x676965,M.METAL)
 q.ball(0,h+.521,3.335,.15,0xf5d797,M.GLOW,.063,.229,9)
 if(l>1){
  q.box(0,.634,.099,.136,.341,.018,iron,M.METAL)
  for(let s of [-1,1]){
   q.disk(0,.634+s*.133,.112,.009,.009,pale,M.METAL,8)
   q.pole(s*.14,.089,.184,.066,.028,iron,M.METAL,.028,6)
  }
 }
}
export function curbNotice(q,l,taxi=false){
 post(q,2.78,.029,l)
 const uv=pic('Mitchell '+(taxi?'PAX':'CURB'),140,172,(c,w,h)=>{
  c.fillStyle='#edeade';c.fillRect(0,0,w,h)
  const tone=taxi?'#256042':'#a62323'
  c.strokeStyle=tone;c.lineWidth=4;c.strokeRect(4,4,w-8,h-8)
  const txt=(s,y,k)=>textFit(c,s,70,y,119,k,'Narrow',745,tone,2)
  if(taxi){
   txt('PASSENGER',32,22);txt('LOADING',63,28);txt('ONLY',94,26);txt('3 MINUTES',128,21)
  }else{
   txt('NO',33,31);txt('STOPPING',65,24);txt('ANY',99,26);txt('TIME',131,31)
  }
  c.fillStyle=tone;c.fillRect(17,148,105,6)
 })
 signPanel(q,2.535,.356,.453,uv)
}
export function wayfinding(q,l){
 post(q,2.934,.039,l)
 const uv=pic('Mitchell bus only',390,239,(c,w,h)=>{
  c.fillStyle='#f1f0e5';c.fillRect(0,0,w,h)
  c.strokeStyle='#2c3339';c.lineWidth=7;c.strokeRect(7,7,w-14,h-14)
  for(let [s,y,size] of [['BUSES',49,58],['AND SHUTTLES',110,49],['ONLY',186,68]])textFit(c,s,w*.5,y,w-39,size,'Narrow',740,'#252a2c',5)
 })
 signPanel(q,2.526,.914,.585,uv)
}
export function signboard(world,insert,signs){
 for(let [fn,x,z,a,y=.139,details]of signs){
  const r=fn===poleLight?.117:.053
  insert(x,z,(b,_,l)=>fn(new Frame(b,x,z,a,y),l,details),null,fn===poleLight?6:2)
  world.nav.disc(x,z,r)
  if(fn===poleLight)world.light.add(x-3.27*sin(a),z+3.27*cos(a),8.638,.84)
 }
}

