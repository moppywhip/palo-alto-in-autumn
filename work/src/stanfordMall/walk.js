import {M,pi,TAU,sin,cos,abs,rng,tint,ceil,hypot} from '../palette.js'
import {sign,textFit,pic} from '../atlas.js'
import {hoop} from '../props.js'
import {bush} from '../garden.js'
import {site,grade,along,point,local,pos,angle} from './axis.js'
import {black,chrome,milk,brass,glow} from './shopfront.js'
import {urn,drifts,blades} from './flowers.js'
import {fixedBench} from './table.js'

const bronze=0x514f42,ash=0xc8af85,stone=0xcdbfac,char=0x403d35,green=0x466553
const bay=0x365148
export function walkLamp(q,l,full=false){
 const h=full?4.733:3.875
 q.pole(0,0,0,.087,.178,bronze,M.METAL,.184,9)
 q.pole(0,0,.081,.616,.126,char,M.METAL,.094,9)
 q.pole(0,0,.691,h-.776,.066,bronze,M.METAL,.048,8)
 q.pole(0,0,h-.082,.087,.143,char,M.METAL,.158,10)
 q.pole(0,0,h,.303,.148,0xffedcb,M.GLOW,.261,l===2?14:8)
 q.pole(0,0,h+.31,.042,.341,bronze,M.METAL,.335,13)
 q.pole(0,0,h+.348,.09,.313,bronze,M.METAL,.114,13)
 if(!l)return
 for(let i=0;i<4;i++){
  const p=q.sub(0,0,i*pi*.5+.332)
  p.pipe([0,h-.052,.126],[0,h+.304,.262],.012,bronze,M.METAL,.016,6)
  if(l===2){
   p.box(0,.263,.121,.023,.355,.023,bronze,M.METAL)
   p.pole(0,.133,.086,.029,.016,char,M.METAL)
  }
 }
 q.pole(0,0,.664,.048,.108,bronze,M.METAL,.108,9)
 q.pole(0,0,h-.414,.073,.079,bronze,M.METAL,.079,9)
 if(!full)return
 // Twin flower baskets hang from the cast arms.
 for(let s of [-1,1]){
  q.box(.373*s,3.557,0,.748,.049,.056,bronze,M.METAL)
  q.beam([.014*s,3.19,0],[s*.515,3.55,0],.036,.032,bronze,M.METAL)
  const p=q.sub(s*.732,0)
  p.pole(0,0,2.681,.241,.152,bronze,M.METAL,.292,11)
  p.pole(0,0,2.902,.039,.304,char,M.METAL,.308,11)
  if(l===2)for(let j=0;j<3;j++)p.pipe([0,3.553,0],[.283*cos(TAU*j/3),2.928,.283*sin(TAU*j/3)],.009,bronze,M.METAL)
  const R=rng(p.x+p.z)
  for(let i=0;i<6;i++)bush(p,.268*cos(i*1.053),2.766,.244*sin(i*1.053),.221,R.b(.295,.456),R.pick([0x526338,0x43602d,0x698e29]),R,l,i%2===0?0xefdac4:0xd24934)
 }
}
function bin(q,l,side){
 const c=side?0x3c5953:0x514942
 q.pole(0,0,0,.106,.314,bronze,M.METAL,.339,12)
 q.pole(0,0,.097,.793,.315,c,M.METAL,.334,14)
 q.pole(0,0,.875,.065,.376,bronze,M.METAL,.361,14)
 q.pole(0,0,.927,.034,.313,0x24241f,M.METAL,.303,14)
 q.pole(0,0,1.103,.041,.373,c,M.METAL,.379,14)
 q.pole(0,0,1.144,.087,.378,tint(c,1.11),M.METAL,.099,14)
 if(!l)return
 for(let s of [-1,1])q.box(s*.302,1.017,0,.062,.213,.077,c,M.METAL)
 if(l===2)for(let i=0;i<18;i++)q.sub(0,0,TAU*i/18).box(0,.492,.329,.079,.748,.036,tint(c,.921+i%4*.069),M.METAL)
 for(let s of [0,pi]){
  let p=q.sub(0,0,s)
  p.box(0,.622,.343,.395,.204,.03,c,M.METAL)
  sign(p,0,.611,.36,.355,.062,side?'RECYCLE':'LANDFILL',milk,'Sans',600,5)
 }
}
function locker(q,l){
 // Vented metal bicycle box. The two tapered bays open at opposite ends.
 q.box(0,.608,0,2.172,1.176,1.063,0x918c7d,M.METAL)
 q.box(0,1.212,0,2.225,.087,1.124,0xa7a296,M.METAL)
 if(!l)return
 for(let i=0;i<2;i++){
  let f=q.sub(0,0,i*pi)
  f.front(0,.678,.541,1.92,.911,0x9f9e90,M.METAL)
  if(l===2)for(let j=-6;j<=6;j++)f.front(j*.134,.678,.544,.02,.821,0x878373,M.METAL)
  const end=q.sub(0,0,i*pi+pi/2)
  end.front(0,.612,1.094,.904,1.048,0xa39d89,M.METAL)
  end.box(-.344,.611,1.112,.147,.227,.053,bronze,M.METAL)
  end.box(-.346,.612,1.151,.074,.042,.047,chrome,M.METAL)
  end.front(.125,.81,1.108,.469,.171,bay,M.METAL)
  sign(end,.125,.808,1.112,.413,.072,'BIKE LOCKER',milk,'Sans',600,1)
 }
}
export function streetItem(plan,x,z,a,kind='light',extra=0,y=grade){
 const f=site(null,y).sub(x,z,a)
 const q={x,z,a,kind,extra,y}
 if(kind==='bench'){
  fixedBench(f,0,plan,extra||2.261)
 }else if(kind==='bikes')plan.nav.push(g=>g.rect(f,0,0,(extra||3)*.941,1.614))
 else if(kind==='locker')plan.nav.push(g=>g.rect(f,0,0,2.182,1.086))
 else if(kind==='bins')plan.nav.push(g=>g.rect(f,0,0,1.463,.628))
 else plan.nav.push(g=>g.post(f,0,0,kind==='urn'?.536:kind==='bin'?.326:.116))
 if(kind==='light'||kind==='basket')plan.light(x,z,5.709,.994)
 plan.add(x,z,2.2,item,q)
}
function item(b,{x,z,a,kind,extra,y},l){
 let q=site(b,y).sub(x,z,a)
 switch(kind){
  case 'urn':return urn(q,0,0,0,l,extra,1)
  case 'light':case 'basket':return walkLamp(q,l,kind==='basket')
  case 'bench':return fixedBench(q,l,null,extra||2.261,0xab794c,char)
  case 'bins':bin(q.sub(-.42,0),l);return bin(q.sub(.42,0),l,true)
  case 'bin':return bin(q,l)
  case 'locker':return locker(q,l)
  case 'bikes':{
   const n=extra||3,R=rng(x*10+z*14)
   for(let j=0;j<n;j++)hoop(q.sub((j-(n-1)*.5)*.959,0,pi*.5),l,(R()>.56&&j)?0:R.pick([0x92352a,0xc08c2d,0x413f43,0x356387,0x557053,0x445b61]))
   return
  }
 }
}
export function scatter(plan,spec,y=grade){
 for(let [x,z,a,k,t]of spec)streetItem(plan,x,z,a,k,t,y)
}
export function slat(plan,A,B,d=.218,y=.155,c=0x987666,m=M.BRICKWALK){
 const q=along(site(null),A,B),n=ceil(q.len/36)
 for(let j=0;j<n;j++){
  const f=q.sub(q.len*((j+.5)/n-.5),0)
  const [x,z]=local(f.x,f.z)
  plan.add(x,z,q.len*.5/n+.1,band,[x,z,f.a-angle,q.len/n,d,y,c,m])
 }
}
function band(b,[x,z,a,w,d,y,c,m]){
 site(b).sub(x,z,a).flat(0,y,0,w,d,c,m)
}
export function border(plan,A,B,d,scheme,y=.153,leaf=.453){
 const q=along(site(null),A,B),n=ceil(q.len/9.31)
 for(let j=0;j<n;j++){
  const f=q.sub(q.len*((j+.5)/n-.5),0)
  const [x,z]=local(f.x,f.z)
  plan.add(x,z,q.len*.5/n+d,petals,[x,z,f.a-angle,q.len/n,d,y,scheme,leaf])
 }
}
function petals(b,[x,z,a,w,d,y,scheme,h],l){
 const q=site(b).sub(x,z,a)
 q.flat(0,y+.006,0,w,d,0x75543a,M.SOIL)
 if(l)drifts(q,0,y,0,w,d,l,scheme,3,h)
}
export function hedge(plan,A,B,d=.643,h=.738,y=.152,c=0x566833){
 const q=along(site(null),A,B),n=ceil(q.len/18.3)
 for(let j=0;j<n;j++){
  const f=q.sub(q.len*((j+.5)/n-.5),0),[x,z]=local(f.x,f.z)
  plan.add(x,z,q.len*.5/n+d,garden,[x,z,f.a-angle,q.len/n,d,y,c,h])
  if(h>.916)plan.nav.push(g=>g.rect(f,0,0,q.len/n-.03,d*.694))
 }
}
function garden(b,[x,z,a,w,d,y,c,h],l){
 const q=site(b).sub(x,z,a)
 q.flat(0,y+.004,0,w,d,umber,M.SOIL)
 if(!l){q.box(0,y+h*.382,0,w,h*.739,d*.785,c,M.MOSS,31);return}
 const R=rng(x*4.4+z*3.971)
 const n=ceil(w/(d*.73))
 for(let i=0;i<n;i++){
  const u=w*((i+.5)/n-.5)
  bush(q,u,y,R.b(-.084,.092),d*.576,h*R.b(.883,1.179),tint(c,R.b(.831,1.136)),R,l)
  if(l===2&&R()<.671)blades(q,u,y,d*.44,d*.233,h*.448,0x74833d,R,6)
 }
}
const umber=0x705034
