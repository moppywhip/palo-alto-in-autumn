// Lytton Plaza, looking down University from Emerson. The triangular
// apron widens toward a slatted seat that doubles as its retaining wall.
// Survey elevations run along lines perpendicular to that seat.
import {Frame,up,unit} from './mesh.js'
import {pi,TAU,abs,sin,cos,min,max,mix,rng,tint,M} from './palette.js'
import {seatRow} from './benches.js'
import {sign} from './atlas.js'
import {cafePlan,hoop,bin} from './props.js'
import {tuft,bush} from './garden.js'

const x0=10.268,z0=11.923,width=7.644,S=x0+z0,theta=-pi/4
const fx=x0+width*.5+.226,fz=z0+width*.5+.226
const stainless=0x8e9087,aqua=0x7c9c94,slate=0x405d58
const jets=[[12.916,14.574,.699],[13.978,14.525,.636],[12.865,15.628,.534]]
const bank=[[0,.025],[.17,.038],[.32,.064],[.498,.103],[.692,.177],[.829,.241],[.917,.328],[.97,.421],[1,.458]]
const height=d=>{
 for(let i=1;i<bank.length;i++){
  let [a,h]=bank[i-1],[b,H]=bank[i]
  if(d<b)return mix(h,H,(d-a)/(b-a))
 }
 return .458
}
const seats=[-3.032,.395,3.729].map(t=>[fx+t*.707107,fz-t*.707107,theta])
export const plazaBenches=seats

function stream(p,x,z,h,l,r){
 const Y=height((x+z-S)/width)
 p.pole(x,z,Y-.015,.021,.116,0x3f504d,M.METAL,.116,16)
 p.pole(x,z,Y+.001,.015,.055,0x456865,19,.071,12)
 if(l)p.pole(x,z,Y+.006,.019,.097,0xc3e7e5,49,.092,20)
 const n=l===2?13:6,steps=l===2?9:5
 for(let j=0;j<n;j++){
  let t=j*2.399963,H=r.b(.841,1.064)*h
  const d=r.b(.042,.116),s=r.b(.021,.051)
  // Primary foam columns break out near their apex.
  const v=u=>[x+cos(t)*(s+u*u*d),Y+.004+H*(1.851*u-.874*u*u),z+sin(t)*(s+u*u*d)]
  for(let i=1;i<=steps;i++){
   let a=(i-1)/steps,b=i/steps
   p.pipe(v(a),v(b),.018-a*a*.011,r.pick([0xc6dcd9,0xd1e9e8,0xe2f6f5]),49,.017-b*b*.011,5,false)
  }
 }
 if(!l)return
 // The center of each drop follows a ballistic path. Its two attributes
 // give apex height, flight phase and the travel direction around the head.
 const put=(D,H,t,s,phase)=>{
  const b=p.b,idx=b.vi
  p.ball(x+D*cos(t),Y+.015,z+D*sin(t),s,0xc6e8ed,49,s*r.b(1.26,2.68),s,4)
  for(let i=idx;i<b.vi;i++){b.v[i*5+3]=32+H;b.v[i*5+4]=t/TAU+Math.floor(phase*64)}
 }
 for(let i=0;i<(l===2?183:69);i++){
  const t=r()*TAU
  put(r.b(.015,.071),h*r.b(.66,1.116),t,r.b(.0035,.011),r())
 }
 if(l===2)for(let i=0;i<72;i++){
  let t=r()*TAU
  put(r.b(.17,.358),r.b(.048,.163),t,r.b(.004,.011),r())
 }
}
function spill(b,p,l){
 for(let i=1;i<bank.length;i++){
  const [a,h]=bank[i-1],[d,H]=bank[i]
  let u=width*a,v=width*d
  let lo=p.p(x0,h,z0+u),hi=p.p(x0+u,h,z0)
  let A=p.p(x0,H,z0+v),B=p.p(x0+v,H,z0)
  let n=unit(h-H,v-u,h-H)
  if(i>1)b.quad(lo,hi,B,A,aqua,48,n)
  else b.tri(lo,B,A,aqua,48,n)
  for(let [c,e,k] of [[lo,A,[-1,0,0]],[B,hi,[0,0,-1]]]){
   let z=[c[0],.162,c[2]],Z=[e[0],.162,e[2]]
   b.quad(c,e,Z,z,slate,M.GRAVEL,k)
   if(l)b.quad(c,e,[e[0],e[1]-.018,e[2]],[c[0],c[1]-.018,c[2]],0x87bab0,48,k)
  }
 }
}
const gravel=[0x6f6156,0xab9785,0x918e81,0x635e59,0x4e4b45,0x4d4948,0x765d45]
function trough(p,l,r,side){
 let a=side?pi/2:0
 let f=side?p.sub(x0-.205,z0+width/2-.183,a):p.sub(x0+width/2-.206,z0-.204,a)
 f.box(0,.009,0,width+.386,.018,.41,0x282424,M.GRAVEL)
 if(!l)return
 // Mortared rounded cobble and a fitted grate over the collector.
 for(let z of [-.188,.159])f.box(0,.024,z,width+.387,.024,.027,0x484345,17)
 for(let i=-4;i<=4;i++)f.box(.865*i,.023,.016,.025,.019,.322,0x383535,17)
 if(l===2){
  for(let j=0;j<198;j++)f.box((j-98.5)*.04,.039,0,.009,.01,.331,0x625f59,17)
  for(let j=0;j<4;j++)f.box(0,.035,.074*(j-1.5),width+.347,.009,.006,0x635c4e,17)
 }
 for(let j=0;j<4;j++)for(let i=-36;i<=36;i++){
  let x=i*.107+r.b(-.033,.039)
  if(side&&x<-3.531)continue
  f.ball(x,j===0?.036:.017,-.314+j*.121+r.b(-.028,.019),r.b(.053,.081),r.pick(gravel),14,r.b(.024,.053),r.b(.053,.085),l===2?6:4)
 }
}


const endpoints=[[9.974,20.072,pi/2],[18.397,11.735,pi]]
function endblock(p,l,r,i){
 const v=p.sub(...endpoints[i])
 v.box(0,.504,0,1.747,1.008,1.115,0xc6a878,M.AGGREGATE)
 v.box(0,1.013,0,1.536,.011,.927,0x4a3829,M.SOIL)
 v.box(0,.562,.582,1.08,.454,.045,0x533b2b,M.METAL)
 if(!l)return
 // Recessed letters in patinated plaques at both ends.
 for(let [y,t,j] of [[.659,'LYTTON',.776],[.474,'PLAZA',.692]]){
  sign(v,-.005,y-.007,.605,j,.128,t,0x241b14,'Sans',700,11)
  sign(v,.001,y,.611,j,.128,t,0xddbc88,'Sans',670,11)
 }
 for(let d of [-1,1])for(let h of [.384,.739]){
  v.box(.498*d,h,.612,.013,.013,.014,stainless,17)
 }
 for(let j=-3;j<=3;j++){
  let h=r.b(.112,.223)
  bush(v,j*.195,1,.188*r.b(-1,1),.225,h,0x65733d,r,l)
  if(l===2)tuft(v,j*.194,1,.091,.318,h+.113,0xa79b57,r)
 }
}
function seatwall(p,l,r){
 let f=p.sub(fx,fz,theta)
 const length=10.373
 f.box(0,.207,-.092,length,.41,.579,0xc6b89e,M.AGGREGATE)
 f.box(0,.411,-.091,length,.086,.585,0x544438,17)
 if(!l){
  f.box(0,.468,-.094,length,.081,.63,0x967259)
  return
 }
 // Slats sit across the concrete spine with stainless arm dividers.
 for(let j=0;j<151;j++){
  let x=(j-75)*length/151
  let c=tint(0x966345,r.b(.75,1.11))
  f.box(x,.454,-.083,.054,.089,.651,c,M.MAPLE)
  if(l===2){
   f.box(x,.495,-.087,.056,.011,.628,tint(c,1.081),M.MAPLE)
   for(let z of [-.319,.148])f.pole(x,z,.501,.002,.005,0x785b48,17,.005,5)
  }
 }
 for(let x of [-4.76,-1.532,1.762,4.72]){
  for(let j=-1;j<=1;j++){
   const t=x+j*.099
   f.pole(t,-.067,.462,.152,.025,stainless,19,.025,9)
   f.pole(t,-.067,.599,.025,.025,0xb1b6aa,17,.018,9)
  }
  f.box(x,.242,.208,.245,.118,.033,0x444b49,17)
  f.box(x,.239,.229,.212,.087,.012,0x51baf8,20)
  f.box(x,.009,.51,.34,.013,.357,0x39424a,17)
  f.flat(x,.019,.51,.281,.291,0x46b1f3,20)
  if(l===2)for(let i=-4;i<=4;i++)f.box(x+i*.032,.022,.51,.004,.004,.298,0x33414b,17)
 }
}
const tables=[
 [20.183,13.514,.614,2],[21.407,16.748,.121,3],[13.47,23.168,-.544,2],
 [13.051,25.811,.711,3],[16.731,21.191,.543,3],[18.914,23.227,1.191,2],
 [20.874,25.515,.815,2],[23.581,22.236,-.769,2],[26.408,21.379,.672,3],
 [28.457,25.049,-.512,3],[27.769,30.616,-.933,2],[30.786,34.938,-.955,2],
 [20.572,33.143,-.845,2],[16.925,34.706,-.378,2]
]
export function plazaTables(b,each){
 const r=rng(7328)
 for(let [x,z,a,n] of tables){
  const f=new Frame(b,x,z,a,.167)
  each(f,n===3,cafePlan(f,r,n))
 }
}
const enamel=0x383e3c
function bistro(f,l,r,layout){
 f.pole(0,0,.721,.053,.367,enamel,17,.366,20)
 f.pole(0,0,.01,.726,.039,enamel,17,.035)
 f.pole(0,0,.007,.044,.243,enamel,17,.178,12)
 if(l===2){
  f.pole(0,0,.751,.026,.351,0x4e5149,17,.351,22)
  for(let i=-6;i<7;i++){
   f.box(i*.049,.78,0,.008,.005,2*Math.sqrt(.346**2-(i*.049)**2),0x272e2d,17)
  }
 }
 for(let [c,a] of layout){
  for(let u of [-1,1]){
   let x=u*.189
   c.pipe([x,0,.195],[x,.46,-.139],.017,enamel,17,.017,5)
   c.pipe([x,0,-.222],[x,.445,.145],.017,enamel,17,.017,5)
   c.pipe([x,.393,-.141],[x,.874,-.256],.016,enamel,17,.017,5)
   if(l===2){
    c.box(0,.256,-.046,.377,.018,.018,enamel,17)
    c.box(0,.087,.127,.387,.016,.021,enamel,17)
   }
  }
  for(let j=0;j<5;j++)c.box(0,.439+j*j*.002,.16-j*.078,.437,.028,.061,0x494c45,17)
  for(let j=0;j<3;j++)c.box(0,.822-j*.079,-.232+j*.019,.451,.066,.022,enamel,17)
  if(l<2||r()>.691)continue
  const cup=f.sub(.237*sin(a),-.237*cos(a),a)
  if(r()<.635){
   cup.pole(0,0,.78,.149,.039,0xf9f1dc,M.FABRIC,.052,10)
   cup.pole(0,0,.825,.056,.045,0xb78958,M.FABRIC,.052,10)
   cup.pole(0,0,.928,.019,.055,0x30312d,M.MATTE,.052,10)
   cup.pole(0,0,.946,.009,.047,0x30312d,M.MATTE,.043,9)
  }else{
   cup.pole(0,0,.781,.012,.118,0xe9e6dc,15,.139,16)
   cup.box(0,.799,.035,.121,.009,.161,0xfbf7e6,15)
   cup.b.tri(cup.p(-.105,.806,-.071),cup.p(0,.806,.125),cup.p(.105,.806,-.071),0xe3ae5b,15,up)
   for(let j=-1;j<=1;j++)cup.pole(j*.041,abs(j)*-.055,.807,.004,.016,0xb44b28,15,.016,7)
   cup.pipe([-.107,.817,-.076],[.107,.817,-.076],.019,0xc4844a,15,.017,7)
  }
 }
}


const rack=[13.566,15.472,20.972,25.167,27.069,31.876]
const waste=[[9.371,14.236],[9.391,15.004],[33.913,16.436],[33.911,17.214],[13.215,35.954]]
function pavers(b,p,l,trees){
 // The running bands are screened by the square itself. Outside the
 // paved area the ordinary slabs against both curbs are still visible.
 const x=9.136,z=11.48,X=35.064,Z=41.713
 p.flat((x+X)/2,.003,(z+Z)/2,X-x,Z-z,0xc9b194,M.DIAGONAL)
 p.flat((x+X)/2,.005,Z-.775,X-x,1.548,0x7c7872,M.GRAVEL)
 p.flat(x+.38,.005,(Z+z)/2,.757,Z-z,0x867e71,M.GRAVEL)
 p.flat(X-.392,.005,(Z+z)/2,.778,Z-z,0x867e71,M.GRAVEL)
 if(l===2){
  for(let h=34.696;h<73;h+=4.747){
   let a=max(x+.796,h-Z+1.69),end=min(X-.849,h-z)
   for(let u=a+.31;u<end-.227;u+=1.143){
    let f=p.sub(u,h-u,theta)
    f.flat(0,.006,0,.08,.08,0x332f31,17)
    f.flat(0,.008,0,.061,.061,0xc6d7d8,20)
   }
  }
 }
 let r=rng(651)
 for(let [x,z,k] of trees){
  if(k===0){
   p.pole(x,z,.003,.009,1.156,0x49433d,17,1.158,30)
   p.pole(x,z,.004,.012,1.117,0x806d58,M.GRAVEL,1.117,30)
   if(l===2)for(let j=0;j<221;j++){
    let d=Math.sqrt(r.b(.039,1.123))
    p.ball(x+d*cos(j*2.399),.02,z+d*sin(j*2.399),r.b(.042,.099),r.pick(gravel),14,.036,.061,4)
   }
  }else{
   const w=k===5?1.13:.775
   let q=p.sub(x,z,k===5?0:theta)
   q.flat(0,.011,0,w*1.917,w*1.917,0x64554b,M.SOIL)
   for(let d of [-1,1])for(let a of [0,pi/2])q.sub(0,0,a).box(d*w*.947,.015,0,.031,.031,w*1.922,0x675d56,M.METAL)
   if(l===2)for(let i=0;i<37;i++){
    const c=r.b(-w*.82,w*.82),e=r.b(-w*.82,w*.82)
    q.ball(c,.022,e,r.b(.047,.109),r.pick(gravel),14,.035,.072,5)
    if(i%6===0)tuft(q,c,.022,e,.22,.146,0x777439,r)
   }
  }
 }
}
export function square(b,trees,l){
 const r=rng(5586),p=new Frame(b,0,0,0,.156)
 pavers(b,p,l,trees)
 spill(b,p,l)
 for(let s=0;s<2;s++){
  trough(p,l,r,s)
  endblock(p,l,r,s)
 }
 seatwall(p,l,r)
 for(let loc of jets)stream(p,...loc,l,r)
 if(!l)return
 plazaTables(b,(f,_,plan)=>bistro(f,l,r,plan))
 for(let i=0;i<rack.length;i++){
  const f=p.sub(rack[i],38.443,1.554)
  hoop(f,l,[0x316169,0,0x86615a,0,0x566460,0xa14d35][i])
 }
 // Low tapering planters by the building and a row of pale uplights.
 for(let j=0;j<4;j++){
  let x=33.992,z=12.992+j*7.968
  p.pole(x,z,0,.378,.291,0xa69b87,83,.472,16)
  p.pole(x,z,.37,.061,.497,0xc6b492,83,.51,16)
  p.pole(x,z,.426,.016,.441,0x645746,44,.441,16)
  bush(p,x,.426,z,.49,.319,0x66783c,r,l,0xdaba79)
 }
 for(let [j,[x,z]] of waste.entries()){
  const q=p.sub(x,z,x>15?pi/2:-pi/2)
  bin(q,l)
  q.front(0,.733,.343,.21,.136,j%2===1?0x385e78:0x444742,17)
  if(l===2)sign(q,0,.733,.349,.169,.066,j%2?'RECYCLE':'LANDFILL',0xe8eee8,'Sans',680,7)
 }
 for(let x of [24.42,30.552]){
  p.pole(x,11.854,.002,.018,.144,0x383a38,17,.136,13)
  p.pole(x,11.854,.014,.017,.101,0xffd599,20,.103,13)
 }
}
export function lytton(world,insert){
 const g=world.nav,l=world.light
 insert(21.526,25.922,square,world.data.t.filter(t=>t[7]===3),22)
 g.poly([x0-.156,z0-.156,x0-.156,z0+width+.761,x0+width+.761,z0-.156],.068)
 g.rect(new Frame(null,fx,fz,theta),0,-.065,10.393,.674)
 for(const [x,z,a] of seats)seatRow(g,new Frame(null,x,z,a,.156),'Lytton Plaza',3,.892,.501)
 for(let a of endpoints)g.rect(new Frame(null,...a),0,0,1.751,1.127)
 for(let [x,z]of tables)g.disc(x,z,.977)
 for(let x of rack)g.rect(new Frame(null,x,38.443,1.554),0,0,1.924,.553)
 for(let [x,z] of waste)g.disc(x,z,.339)
 for(let j=0;j<4;j++)g.disc(33.992,12.992+j*7.968,.487)
 for(let [x,z,r] of [[13,15,6],[19,12,4.68],[25,13,4.962],[30,13,4.898],[22,28,7],[10.58,26,5.49],[10.73,32,5.549]])l.add(x,z,r,.936)
}
