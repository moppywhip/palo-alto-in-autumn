// Low shops, M&O yard and the El Camino district office. Heights are
// eave and ridge elevations in the 2020 point cloud. Rear service doors,
// offices, shade racks and siding details are approximations.
import {M,pi,max,abs,rng,round,tint} from './palette.js'
import {edge,Frame} from './mesh.js'
import {campus,schoolRect,stadiumFrame} from './schoolFrame.js'
import {fieldHouse} from './fieldHouse.js'
import {stadiumTower} from './stadiumEntry.js'
import {sign} from './atlas.js'

const wall=0xe0caa2,buff=0xd2be98,base=0xb29f82,trim=0x746553,iron=0x918e80,steel=0x76796f
const light=0xeae4d4,wood=0x92643e,bronze=0x665448,cement=0xddd7c1
// Measured coverage of the two arrays in the services court and the
// long carport east of the bleachers. x,z are the centre of the ridge.
const solar=new Map([
 [66639,[344.493,-148.865,-.2167,50.75,11.76,4.44,.917,6]],
 [67217,[147.785,-209.431,1.4038,21.642,12.123,5.14,1.096,3]],
 [67218,[164.777,-212.636,1.3982,21.681,12.161,5.13,1.143,3]]
])
const sheds=new Map([
 [66640,[382.808,-169.448,-.209,17.654,13.763,4.161,.485]],
 [66641,[396.121,-172.149,-.191,7.04,11.82,3.268,.362]],
 [62603,[394.462,-153.262,-.219,19.751,18.214,2.656,.254]],
 [59054,[380.096,-14.744,-.054,20.957,6.369,3.274,.341]],
 [59055,[344.123,-12.818,-.046,39.51,7.164,3.496,.289]],
 [900005,[110.714,-210.813,-.012,7.924,13.873,2.972,.368]],
 [50468,[159.404,-240.033,-.174,13.963,16.551,2.771,1.109]],
 [50415,[60.689,-241.243,-.194,17.891,11.39,3.279,.441]],
 [49850,[187.476,-235.576,-.159,22.471,44.399,4.176,3.461]],
 [65283,[131.325,-154.811,.013,5.581,5.032,3.175,.161]],
 [65397,[133.93,-166.231,.002,15.919,6.224,3.22,.365]]
])
function panelRoof(f,w,d,y,dy,n,l,g){
 for(let k=0;k<n;k++){
  const x=w*((k+.5)/n-.5)
  if(g){g.rect(f,x,0,.248,.336,.079);continue}
  f.box(x,.379,0,.594,.552,.726,0xcabfa9,M.CONCRETE)
  f.box(x,y*.49,0,.258,y-.24,.337,steel,M.METAL)
  for(let h of [-1,1]){
   f.box(x+h*.129,y*.49,0,.019,y-.24,.391,iron,M.METAL)
   f.beam([x,y-1.754,0],[x,y-.481+h*dy*.307,h*d*.31],.163,.176,steel,M.METAL)
  }
  f.beam([x,y-dy/2-.354,-d*.464],[x,y+dy/2-.354,d*.464],.247,.142,steel,M.METAL)
 }
 if(g)return
 let u=round(w/1.021),v=round(d/1.918),rise=s=>y+(s-.5)*dy
 let p=(s,t,h=0)=>f.p((s-.5)*w,rise(t)+h,(t-.5)*d)
 f.b.quad(p(0,1,-.149),p(0,0,-.149),p(1,0,-.149),p(1,1,-.149),0xccc7b8,M.METAL)
 f.b.quad(p(0,0,-.012),p(0,1,-.012),p(1,1,-.012),p(1,0,-.012),0xaaa79a,M.METAL)
 for(let k of [0,1])f.beam([(k-.5)*w,rise(0)-.093,-d*.5],[(k-.5)*w,rise(1)-.093,d*.5],.171,.061,iron,M.METAL)
 for(let j=0;j<=v;j++)f.box(0,rise(j/v)-.149,(j/v-.5)*d,w,.218,.095,iron,M.METAL)
 let r=rng(w)
 for(let i=0;i<u;i++)for(let j=0;j<v;j++){
  let a=(i+.018)/u,b=(i+.982)/u,c=(j+.01)/v,d=(j+.99)/v
  f.b.quad(p(a,c),p(a,d),p(b,d),p(b,c),tint(0x2c3a49,r.b(.87,1.11)),M.METAL)
  if(l>1){
   let x=(a+b)*.5
   f.b.quad(p(x-.001/w,c,.008),p(x-.001/w,d,.008),p(x+.001/w,d,.008),p(x+.001/w,c,.008),0x73777f,M.METAL)
  }
 }
}
// Low-pitch steel roof runs parallel to the long dimension.
function seam(q,w,d,h,rise,l,col=0xb7b4a7){
 for(let k of [-1,1]){
  const a=.5*w*k
  const p=(s,t,y=0)=>q.p(s*a,h+(1-s)*rise+y,t*d)
  q.b.quad(p(1,-.5),p(1,.5),p(0,.5),p(0,-.5),col,M.METAL)
  q.b.quad(p(1,.5,-.217),p(1,-.5,-.217),p(0,-.5,-.217),p(0,.5,-.217),tint(col,.75),M.METAL)
  for(let t of [-.5,.5]){
   q.b.tri(p(1,t,-.089),p(0,t,-.084),p(0,t,-rise-.134),wall,M.STUCCO)
   q.beam([a,h-.071,t*d],[0,h+rise-.071,t*d],.184,.114,tint(col,.86),M.METAL)
  }
  q.box(a,h-.149,0,.132,.317,d+.021,tint(col,.79),M.METAL)
  if(l>1){
   const n=round(d/.634)
   for(let j=1;j<n;j++){
    let z=d*(j/n-.5)
    q.beam([a,h,z],[0,h+rise,z],.032,.033,tint(col,.89),M.METAL)
   }
  }
 }
}
function loading(q,w,h,l,code,offset=0,color=0xada384){
 q.box(0,h*.5+offset,.065,w+.143,h,.151,trim,M.METAL,31)
 q.box(0,h*.5+offset,.131,w-.082,h-.076,.067,color,M.METAL,31)
 if(!l)return
 for(let i=1;i<round(h/.217);i++)q.box(0,offset+i*.217,.172,w-.096,.021,.036,tint(color,.788),M.METAL,31)
 for(let k of [-1,1]){
  q.box(k*w*.51,offset+h*.5,.18,.071,h,.09,iron,M.METAL)
  q.pole(k*(w*.5+.293),.329,offset,.969,.071,0xd09d31,M.METAL)
  q.pole(k*(w*.5+.293),.329,offset+.813,.064,.074,0xe4daba,M.METAL)
 }
 if(code){
  q.box(-w*.5-.486,1.779,.164,.495,.367,.071,0x344a42,M.METAL)
  sign(q,-w*.5-.486,1.781,.206,.404,.174,code,0xe6e3d4,'Sans',650)
 }
}
function sash(q,x,y,w,h,m,n,l,lightness=.5){
 const v=q.sub(x,0,0,y),a=w/m,b=h/n
 v.box(0,0,.032,w+.101,h+.094,.111,trim,M.METAL,31)
 v.box(0,-h*.5,.119,w+.157,.094,.264,base,M.STUCCO)
 let r=rng(v.x+v.z)
 for(let j=0;j<m;j++)for(let k=0;k<n;k++){
  let X=a*(j+.5-.5*m),Y=b*(k+.5-.5*n)
  const opaque=r()<lightness
  v.front(X,Y,.091,a-.03,b-.034,opaque?tint(0xd7c8a8,r.b(.883,1.024)):0x77868b,opaque?M.METAL:M.GLASS)
  if(l>1&&k===1&&j%3===2)v.box(X,Y+b*.441,.18,a-.04,.041,.216,iron,M.METAL)
 }
}
function service(q,w,l,k,c=bronze){
 q.box(0,1.356,.041,w+.091,2.454,.14,c,M.METAL)
 q.front(0,1.371,.119,w-.117,2.305,tint(c,1.19),M.METAL)
 if(l){
  q.front(0,1.823,.131,w-.331,.792,0x6b7374,M.GLASS)
  q.box(w*.32,1.201,.183,.288,.042,.041,0xb6aa95,M.CHROME)
  q.box(-w*.394,.331,.134,.054,.128,.041,iron,M.METAL)
  if(k){
   q.box(-w*.5-.427,1.737,.132,.532,.33,.064,0x33524b,M.METAL)
   sign(q,-w*.5-.427,1.742,.173,.427,.153,k,light,'Sans',620)
  }
 }
}

function boxShop(q,w,d,Y,l,g){
 if(g){
  g.rect(q,0,0,w,d,.123)
  return
 }
 q.box(0,Y*.5,0,w,Y,d,wall,M.STUCCO,31)
 q.box(0,.495,0,w+.043,.785,d+.048,base,M.STUCCO,31)
}
const booths=[
 [102.23,-76.44,-.019,3.264,4.715], // trailer by the red bollards
 [99.122,-135.31,-.011,2.51,12.276],
 [99.369,-123.124,-.009,2.55,11.64]
]
function container(f,vals,l,g,i){
 const [x,z,a,w,d]=vals,q=f.sub(x,z,a),c=[0xe2dcca,0xcac7b6,0xf0e8d1][i]
 if(g){g.rect(q,0,0,w,d,.082);return}
 q.box(0,1.368,0,w,2.553,d,c,M.METAL)
 for(let t of [-1,1]){
  q.box(t*(w*.5+.028),.263,0,.075,.167,d,steel,M.METAL)
  q.box(t*(w*.5+.028),2.56,0,.075,.137,d,iron,M.METAL)
  const v=q.sub(0,t*d*.5,t<0?pi:0)
  for(let k of [-1,1]){
   v.box(w*k*.248,1.383,.056,w*.489,2.283,.064,tint(c,.949),M.METAL)
   v.box(w*k*.123,1.346,.126,.048,2.312,.054,steel,M.METAL)
   if(l){
    v.box(w*k*.134,.976,.154,.341,.03,.044,iron,M.METAL)
    for(let b of [.351,.913,1.708,2.398])v.box(w*k*.435,b,.119,.234,.091,.067,steel,M.METAL)
   }
  }
  if(l){
   const n=round(d/.19)
   for(let j=1;j<n;j++)q.box(w*t*.5,1.412,d*(j/n-.5),.063,2.272,.073,tint(c,.943),M.METAL,31)
  }
 }
}
function shops(b,l,g){
 const f=campus(b)
 const q=f.sub(111.817,-150.809,-.013)
 const D=78.99,W=19.047
 boxShop(q,W,D,6.2,l,g)
 const lab=f.sub(112.618,-101.31,-.016)
 boxShop(lab,15.724,20.618,3.091,l,g)
 const rear=f.sub(121.411,-164.191,-.024)
 boxShop(rear,5.381,47.891,3.617,l,g)
 for(let [i,v] of booths.entries())container(f,v,l,g,i)
 if(g){
  for(let x of [103.326,103.811,104.33])g.post(f,x,-89.611,.069)
  return
 }
 seam(q,W+1.453,D+1.401,6.144,.462,l,0xcbc8b9)
 seam(lab,16.743,21.802,3.076,.21,l,0xc3c1ae)
 seam(rear,6.041,48.309,3.619,.361,l,0xa89f87)
 for(let t of [-1,1]){
  const wall=q.sub(.5*W*t,0,-t*pi/2)
  const s=lab.sub(.5*15.724*t,0,-t*pi/2)
  for(let i=0;i<5;i++){
   const x=(i-2)*15.663
   sash(wall,x,3.957,13.623,3.197,16,4,l,t<0?.623:.406)
   if(l){
    wall.box(x-7.722,3.091,.024,.357,6.021,.172,0xd8c298,M.STUCCO)
    wall.pole(x-7.337,.134,.148,5.806,.069,0xb0a38d,M.METAL)
   }
  }
  wall.box(0,1.983,.176,D,.136,.391,0xcdbd9d,M.STUCCO)
  if(t<0){
   service(wall.sub(-30.142,.122),1.183,l,'904')
   service(wall.sub(-1.253,.124),1.196,l,'903')
   service(wall.sub(30.291,.124),1.221,l,'902')
   for(let x of [-31.721,-5.409,31.19])wall.box(x,2.793,.585,4.114,.184,1.701,metalCanopy,M.METAL)
  }else{
   for(let x of [-25.116,-18.517,-13.84])loading(wall.sub(x,.19),3.856,3.316,l,'',.132)
   if(l)for(let i=0;i<5;i++){
    let t=rear.sub(2.727,8.619-i*6.771,-pi*.5)
    loading(t,4.467,3.146,l,'',.129,0xb9b5a8)
   }
  }
  service(s.sub(5.906,.057),1.158,l,'901')
  sash(s,-.049,2.383,6.792,.705,8,1,l,.285)
  s.box(0,2.963,.283,20.653,.17,.793,metalCanopy,M.METAL)
 }
 const door=lab.sub(0,10.348)
 service(door.sub(-6.401,0),1.06,l,'901')
 sash(door,-2.373,2.422,4.296,.785,6,1,l,.347)
 door.box(-.213,2.981,.506,16.238,.168,1.36,0x91816c,M.METAL)
 if(l){
  for(let x of [103.326,103.811,104.33]){
   f.pole(x,-89.611,.141,1.1,.072,0xad3329,M.METAL)
   f.ball(x,1.236,-89.611,.072,0xc34537,M.METAL)
   f.pole(x,-89.611,.867,.108,.073,0xf4d8bb,M.METAL)
  }
  // Red steel outdoor stock rack on lockable wheels.
  let v=door.sub(2.312,.774),red=0xa3442d
  for(let e of [-1,1]){
   for(let i of [-1,1]){
    v.box(e*1.981,1.013,.41*i,.057,1.575,.057,red,M.METAL)
    v.pole(e*1.981,.41*i,.166,.16,.075,0x44392e,M.METAL)
   }
   v.beam([-1.978,.299,e*.412],[1.98,1.731,e*.412],.037,.037,red,M.METAL)
   v.beam([1.978,.299,e*.412],[-1.98,1.731,e*.412],.037,.037,red,M.METAL)
  }
  for(let h of [.324,1.657])v.box(0,h,0,4.132,.073,1.024,red,M.METAL)
 }
}
const metalCanopy=0x9b917e
function workshop(b,l,g){
 const f=campus(b),q=f.sub(144.368,-148.791,-.01)
 boxShop(q,18.289,23.591,5.547,l,g)
 if(g)return
 seam(q,19.263,24.442,5.627,.29,l,0xe5ddce)
 for(let s of [-1,1]){
  let t=q.sub(0,s*11.822,s<0?pi:0)
  sash(t,-3.286,3.924,10.597,1.882,12,3,l,.274)
  loading(t.sub(5.611,.081),4.631,4.267,l,'1000',.124)
  service(t.sub(-1.34,.114),1.306,l,'')
  t=q.sub(s*9.164,0,-s*pi/2)
  for(let x of [-5.54,5.54])sash(t,x,3.611,9.692,2.446,12,3,l,.433)
  if(l)for(let x of [-10,-1,7]){
   t.box(x,1.416,.336,1.216,2.473,.646,0x8f8975,M.METAL)
   t.pole(x,.313,2.11,3.514,.21,0xb8ac98,M.METAL)
  }
 }
}
function officeBlock(b,p,l,office){
 const h=office?3.55:3.921
 b.poly([p],h,office?0xb2aaa0:0xaa9991,M.GRAVEL)
 for(let i=0;i<p.length/2;i++){
  const e=edge(p,i),w=e.w,q=new Frame(b,e.cx,e.cz,e.a)
  q.front(0,h*.5,0,w,h,office?cement:buff,M.STUCCO)
  q.box(0,h-.107,.163,w+.222,.334,.644,0x88765c,M.METAL)
  if(w<3)continue
  let n=max(1,round(w/(office?6.21:7.001))),d=w/n
  for(let j=0;j<n;j++){
   const x=(j+.5-n*.5)*d,t=q.sub(x,.016)
   if(office){
    if(j===2||j===n-2&&n>4){
     service(t,1.417,l,'',0x5e6960)
     t.box(0,2.846,.827,d,.198,1.851,0x897358,M.PLANK)
     if(l)for(let s of [-1,1])t.beam([s*(d*.5-.18),1.943,0],[s*(d*.5-.18),2.817,1.491],.111,.151,wood,M.PLANK)
    }else{
     sash(t,0,1.939,d-.756,1.614,max(2,round(d/1.171)),2,l,.268)
     t.box(0,2.913,.304,d-.174,.114,.793,0xaa8e62,M.METAL)
    }
    t.box(-d*.5,1.724,0,.236,3.393,.347,0xdbd2bf,M.STUCCO)
   }else if(w>10&&j%2)loading(t,d-.821,3.294,l,'',.124)
   else sash(t,0,2.871,d-.576,.834,5,1,l,.663)
  }
  if(!l||w<12)continue
  for(let j=0;j<Math.floor(w/12);j++){
   let x=(j+.507)*12-w*.5
   q.box(x,h+.308,-2.336,1.772,.574,1.59,0xc9c0ad,M.METAL)
   q.box(x,h+.61,-2.336,1.44,.057,1.284,0xa29e8f,M.METAL)
   q.box(x,h+.164,-.919,.684,.398,1.617,0xb6af9f,M.METAL)
  }
 }
}
function district(b,l){
 const q=campus(b).sub(400.77,38.279,-.031)
 q.box(-7.468,2.922,.632,9.081,.547,1.789,0x684e37,M.PLANK)
 sign(q,-7.478,2.948,1.541,7.858,.278,'PALO ALTO UNIFIED SCHOOL DISTRICT',0xf1e6ce,'Sans',620,7)
}
export function skillsArea(id){
 return id===63585||id===63584||solar.has(id)||sheds.has(id)||id===49833||id===65393
}
export function serviceArea(id,b,l,g=null,p=null){
 if(id===63584)return fieldHouse(stadiumFrame(b),l,g)
 if(id===63585)return stadiumTower(stadiumFrame(b),l,g)
 if(solar.has(id)){
  let [x,z,a,...dims]=solar.get(id)
  return panelRoof(campus(b).sub(x,z,a),...dims,l,g)
 }
 if(id===49833)return shops(b,l,g)
 if(id===65393)return workshop(b,l,g)
 if(sheds.has(id)){
  let [x,z,a,w,d,h,dy]=sheds.get(id),q=campus(b).sub(x,z,a)
  boxShop(q,w,d,h,l,g)
  if(g)return
  let v=w>d?q.sub(0,0,pi/2):q
  seam(v,Math.min(w,d)+.719,Math.max(w,d)+.68,h,dy,l,0xbab5a7)
  let t=q.sub(0,d/2+.035)
  if(w>10)loading(t.sub(w*.211,.017),3.842,h-.33,l,'',.148)
  service(t.sub(w>10?-w*.284:0,0),1.178,l,'')
  for(let s of [-1,1]){
   let u=q.sub(s*w*.5,0,-s*pi/2)
   sash(u,0,h-.851,d-.91,.749,round(d/1.364),1,l,.57)
  }
  return
 }
 if(!g){
  officeBlock(b,p,l,id===49832)
  if(id===49832)district(b,l)
 }
}

