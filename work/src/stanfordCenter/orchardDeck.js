// The lower garage at Neiman Marcus wraps around a planted light well.
// Its diagonal edge runs along Orchard, then turns south to Quarry.
// All distances on the shopping center plan are in metres.
import {pi,sin,cos,ceil,hypot,rng,M} from '../palette.js'
import {site,local,point,along} from '../stanfordMall/axis.js'
import {streetItem,hedge,border} from '../stanfordMall/walk.js'
import {bays,arrow,stop,crossing} from '../stanfordMall/parking.js'
import {bush,tuft} from '../garden.js'
import {pic,sign} from '../atlas.js'
import {paint} from '../motors.js'
import {block,install,pavement,slab,workLight,guard,lampPair,table} from './structures.js'

const oldIvory=0xe7dcc6,light=0xfff9dc,sand=0xbb946e,oak=0x836444
const green=0x8a9082,drive=0xaaa394
const H=3.478
const a=[-408.316,163.733],b=[-355.83,139.93],c=[-344.439,137.417]
const d=[-277.432,137.166],e=[-271.2,142.41],f=[-275.696,230.069]
const g=[-381.357,277.791],h=[-410.898,212.433]
const A=[-374.816,167.69],B=[-354.23,158.475],C=[-338.573,158.518]
const D=[-337.881,237.422],E=[-346.464,241.411],F=[-353.973,244.864],G=[-376.895,202.141]
const turn=[-271.37,154.445],end=[-275.817,154.394]
const outline=[a,b,[-352.738,142.773],[-346.971,142.777],c,d,[-277.329,142.388],e,turn,end,f,g,h]
const well=[A,G,F,E,D,C,B]

function floors(plan){
 // Split the annulus into four strips and retain an actual hole in the
 // map as well. The split at the ramp end keeps the lip flush across it.
 for(let p of [
  [a,...outline.slice(1,6),C,B,A],
  [...outline.slice(5,11),D,C],
  [f,g,F,E,D],
  [g,h,a,A,G,F]
 ]){
  plan.envelope(p,'#c9c1ad')
  slab(plan,p,H,.229,0xbeb5a6)
 }
}
// Smooth corner into the rising, two-way ramp. Each station contains the
// left and right curb on the plan, and the surveyed height above grade.
const stations=[
 [[-338.57,193.469],[-338.537,201.039],.011],
 [[-346.651,193.506],[-346.744,201.135],.018],
 [[-352.362,194.375],[-350.14,201.871],.027],
 [[-358.367,197.154],[-353.876,203.594],.045],
 [[-362.945,202.925],[-356.093,206.848],.088],
 [[-365.529,210.698],[-357.992,211.532],.282],
 [[-365.266,217.491],[-357.604,216.895],.849],
 [[-363.582,224.123],[-356.286,222.084],1.719],
 [[-360.168,231.383],[-353.103,228.14],2.712],
 [[-356.697,238.529],[-349.226,235.155],3.332],
 [F,E,H]
]
function turnIn(plan){
 for(let j=1;j<stations.length;j++){
  const [a,b,y]=stations[j-1],[c,d,Y]=stations[j]
  const q=along(site(null),a,c)
  plan.add(...local(q.x,q.z),q.len+10,(batch,_,l)=>{
   const f=site(batch)
   for(let s of [0,-.219]){
    const p=[f.p(a[0],y+s,a[1]),f.p(b[0],y+s,b[1]),f.p(d[0],Y+s,d[1]),f.p(c[0],Y+s,c[1])]
    if(!s)p.reverse()
    batch.tri(p[0],p[1],p[2],drive,M.CONCRETE)
    batch.tri(p[0],p[2],p[3],drive,M.CONCRETE)
   }
   for(let [x,X]of [[a,c],[b,d]]){
    f.beam([x[0],y+.101,x[1]],[X[0],Y+.101,X[1]],.622,.231,green,M.CONCRETE)
    f.pipe([x[0],y+1.015,x[1]],[X[0],Y+1.015,X[1]],.063,oldIvory,M.METAL)
    if(l)for(let i=0;i<5;i++){
     const t=i/5
     f.pole(x[0]+(X[0]-x[0])*t,x[1]+(X[1]-x[1])*t,y+(Y-y)*t+.36,.672,.031,oldIvory,M.METAL,.024,6)
    }
   }
   f.beam([(a[0]+b[0])/2,y+.007,(a[1]+b[1])/2],[(c[0]+d[0])/2,Y+.007,(c[1]+d[1])/2],.009,.092,0xe1c162,M.WHITELINE)
  })
  if(j>=6){
   const line=along(site(null),[(a[0]+b[0])/2,(a[1]+b[1])/2],[(c[0]+d[0])/2,(c[1]+d[1])/2])
   block(plan,line,line.len+.36,7.4)
  }else for(let ends of [[a,c],[b,d]]){
   const line=along(site(null),...ends)
   block(plan,line,line.len,.224)
  }
 }
 for(let [x,z,r,k,height,spread]of [[-369.85,190.02,3.557,1,8.754,4.589],[-365.337,198.83,2.971,0,9.563,4.174],[-347.82,217.991,8.345,2,12.437,8.271],[-343.143,211.314,3.438,0,8.729,3.849]]){
  const p=Array.from({length:19},(_,i)=>[x+r*cos(2*pi*i/19),z+r*sin(2*pi*i/19)])
  pavement(plan,p,0x6c5335,.104,M.SOIL,0)
  plan.tree(x,z,k,height,spread,r*.059+.172)
  install(plan,site(null,.106).sub(x,z),(q,_,l)=>{
   const R=rng(x+z*.427)
   for(let i=0;i<18;i++){
    const theta=R()*2*pi,k=R.b(.27,.78)*r
    bush(q,k*cos(theta),0,k*sin(theta),R.b(.717,1.146),R.b(.571,.968),R.pick([0x586731,0x546a2b,0x536024]),R,l)
   }
  },null,r+1)
 }
}

function edge(q,[w,port,open,corner],l){
 const box=(x,y,z,w,h,d,c,m=M.CONCRETE)=>q.box(x,y,z,w,h,d,c,m)
 box(0,H-.468,-.149,w,.611,.523,green)
 box(-w*.5,(H-.681)/2,-.286,.534,H-.681,.572,0xcfc7ae)
 box(-w*.5,H-.663,-.238,.804,.714,.643,0xcdc2a8)
 const p=q.sub(0,.081)
 p.pipe([-w/2,H+1.035,-.079],[w/2,H+1.035,-.079],.061,oldIvory,M.METAL,.061,l===2?12:6)
 if(port){
  box(0,H+.331,-.1,w-.077,.691,.235,0xc7a184)
  box(0,H+.528,.014,w-.292,.366,.246,0xd6b697)
  box(0,H-.466,.153,2.435,.326,.117,oak,M.METAL)
  box(0,H-.466,.216,2.353,.263,.028,0x513e2b,M.METAL)
  if(l)sign(q,0,H-.467,.237,2.136,.172,port,light,'Sans',670,4)
 }else if(open){
  guard(q.sub(0,-.103,0,H),w,oldIvory,l,1.036)
 }else{
  box(0,H+.244,-.094,w-.225,.844,.251,sand,M.STUCCO)
  if(l){
   box(0,H+.181,.035,w-.339,.016,.018,0x815d46)
   box(0,H+.646,.032,w-.298,.054,.052,0xd0ac8d)
   for(let s of [-1,1])box((w*.5-.161)*s,H+.243,.05,.071,.848,.044,0xceae8d)
  }
 }
 for(let i=0;i<(l?4:1);i++)q.pole(-w*.5+i*w/4,-.026,H-.12,1.161,i===0?.071:.029,oldIvory,M.METAL,.028,6)
 if(corner){
  q.pole(-w*.5,0,0,H+1.155,.284,oldIvory,M.CONCRETE,.241,12)
  q.pole(-w*.5,0,H+1.089,.146,.279,0xf1e8d1,M.METAL,.275,12)
 }
}
function rail(plan,U,V,pieces=0,doors={},air=[],skip=false){
 const f=along(site(null),U,V),n=pieces||Math.round(f.len/8.04),pitch=f.len/n
 for(let i=0;i<n;i++){
  const q=f.sub((i+.5)*pitch-f.len*.5,0)
  install(plan,q,edge,[pitch,doors[i],air.includes(i),i===0],pitch*.535+.5)
  block(plan,q.sub(-pitch*.5,-.281),.532,.593)
  if(!doors[i]&&!skip&&air.includes(i))block(plan,q.sub(0,-.112),pitch-.221,.117)
 }
}
function trim(plan){
 rail(plan,b,a,7,{2:'ENTER',3:'EXIT'},[0,1])
 rail(plan,d,c,8,{2:'EXIT',5:'ENTER'},[7])
 rail(plan,h,g,9)
 rail(plan,a,h,6,{0:'EXIT',1:'ENTER'})
 rail(plan,g,f,14)
 rail(plan,f,end,9,{3:'ENTER',6:'EXIT'})
 rail(plan,turn,e,2)
 for(let i=0;i<well.length;i++){
  if(i===2)continue
  let U=well[(i+1)%well.length],V=well[i]
  rail(plan,U,V,Math.max(1,Math.round(hypot(U[0]-V[0],U[1]-V[1])/8)),{},[0,1,2,3,4,5,6,7,8,9,10],true)
 }
 for(let [u,v]of [[b,outline[2]],[outline[2],outline[3]],[outline[3],c],[d,outline[6]],[outline[6],e],[turn,end]]){
  const q=along(site(null),v,u)
  install(plan,q,edge,[q.len,null,true,false],q.len*.5+1.452)
  block(plan,q.sub(-q.len*.5,-.18),.547,.629)
 }
}

function quatrefoil(f,_,l){
 // The interlocked quatrefoil cast over the old outside stairs.
 f.box(0,0,0,2.23,.89,.204,oak,M.STUCCO)
 f.disk(0,.276,.051,.939,.934,sand,M.STUCCO,28)
 f.disk(0,.276,.067,.902,.887,oak,M.STUCCO,28)
 if(!l)return
 const uv=pic('orchard-knot',180,180,(g,w,h)=>{
  g.fillStyle='#825e44';g.fillRect(0,0,w,h)
  g.translate(w/2,h/2);g.rotate(pi*.25)
  for(let i=0;i<4;i++){
   g.rotate(pi*.5)
   for(let s of [17,10]){
    g.strokeStyle=s===17?'#543e2f':'#e7d8bc';g.lineWidth=s;g.lineCap='round'
    g.beginPath();g.moveTo(-15,-5);g.lineTo(-15,-40)
    g.bezierCurveTo(-15,-78,40,-78,40,-40);g.lineTo(40,-8);g.stroke()
   }
  }
 })
 f.front(0,.257,.114,1.228,1.228,0xffffff,M.SIGN,uv)
}
function stairs(plan,x,z,a,flip=false){
 const dir=flip?-1:1
 const frame=site(null,.146).sub(x,z,a),q=frame.sub(0,0,flip?pi:0)
 const half=(H-.146)/2,total=7.216,width=2.236
 for(let i of [-1,1]){
  const run=2.773
  const p=q.sub(i*(total-run)*.5,0,0,i<0?0:half)
  install(plan,p,(f,_,l)=>{
   for(let i=1;i<=10;i++){
    const u=run*((i-.5)/10-.5),y=half*i*.1
    f.box(u,y-.086,0,run*.102,.172,width,0xc4bdab,M.CONCRETE)
    if(l)f.flat(u-run*.035,y+.002,0,.057,width-.122,oldIvory,M.WHITELINE)
   }
   for(let s of [-1,1]){
    const v=s*(width-.073)/2
    f.beam([-run/2,.032,v],[run/2,half+.031,v],.277,.103,oldIvory,M.METAL)
    for(let y of [.201,.978])f.pipe([-run/2,y,v],[run/2,half+y,v],y>.4?.078:.038,oldIvory,M.METAL)
    if(l)for(let j=1;j<24;j++)f.pole(run*(j/24-.5),v,.178+half*j/24,.762,.019,oldIvory,M.METAL,.018,7)
    for(let j of [-1,1])f.pole(run*j/2,v,-.06+(j>0?half:0),1.054,.064,oldIvory,M.METAL,.046,7)
   }
  },null,2.246)
 }
 for(let i of [-1,0,1]){
  const w=i?1.673:total-5.546,y=half*(i+1)
  const p=q.sub(i*(total/2+w/2),0,0,y)
  install(plan,p,(f,_,l)=>{
   f.box(0,i===-1?-.104:-.113,0,w,.226,width,0xcbb897,M.CONCRETE)
   for(let s of [-1,1])if(!(i>0&&s===-dir)){
    guard(f.sub(0,s*(width-.064)/2),w,oldIvory,l,.98)
    f.pipe([-w/2,.969,s*(width-.064)/2],[w/2,.969,s*(width-.064)/2],.078,oldIvory,M.METAL)
   }
   if(i===1)guard(f.sub(w*.5,0,pi/2),width,oldIvory,l)
   if(i>=0)for(let s of [-1,1])for(let j of [-1,1])f.pole(j*w*.387,s*width*.43,-y,y-.156,.067,green,M.METAL,.058,8)
  },null,2)
 }
 block(plan,q.sub(.887,0),total+1.677,width-.016)
 install(plan,frame.sub(0,-1.204,0,H+.18),quatrefoil,null,1.62)
}
function baysUnder(plan){
 // The covered rows align with the supports, the roof rows use a
 // herringbone pattern. The cross aisle underneath stays open to daylight.
 for(let j=0;j<4;j++){
  const z=151.382+17.87*j
  for(let col=0;col<9;col++){
   const x=-338.461+7.336*col
   if(j===3&&col===0||j===0&&(col===2||col===6))continue
   const q=site(null).sub(x,z)
   install(plan,q,(f,_,l)=>{
    f.box(0,1.696,0,.463,3.396,.463,green,M.CONCRETE)
    f.box(0,H-.511,0,.82,.623,.83,0x9b9c8a,M.CONCRETE)
    if(l)f.box(0,.182,0,.494,.364,.494,0xb9a673,M.CONCRETE)
   },null,.722)
   block(plan,q,.462,.462)
   if(col<8){
    install(plan,q.sub(3.668,0),(f,_,l)=>{
     f.box(0,H-.431,0,7.336,.424,.374,green,M.CONCRETE)
     if(l)for(let i of [-1,1])f.box(i*1.826,H-.312,0,.247,.21,17.86,0x9c9c89,M.CONCRETE)
    },null,9.637)
    if(col%2===1)workLight(plan,x+3.728,z+5.917,H)
   }
  }
  for(let s of [-1,1]){
   const z0=z+2.96*s
   for(let k=0;k<8;k++){
    if(j===0&&[0,2,5,6].includes(k)||j===2&&s===1&&k<2||j===3&&s===-1&&k<2)continue
    const x=-338.46+7.336*k
    bays(plan,x,z0,0,'???',{w:7.336/3,d:5.131,rate:.564-.056*j,reverse:s<0})
   }
  }
 }
 // Lower Orchard Lane bays on the diagonal, including the open row
 // inside the light well. Their stall backs face the south perimeter.
 bays(plan,-387.312,162.779,-.429,'??..????',{w:2.636,d:5.11,rate:.57})
 bays(plan,-355.929,162.508,0,'o?????',{w:2.662,d:5.067,rate:.612})
 bays(plan,-351.846,176.382,0,'o???',{w:2.711,d:5.117,rate:.442})
 bays(plan,-357.256,186.13,0,'??????',{w:2.647,d:5.119,reverse:true,rate:.676})
 bays(plan,-405.674,169.774,1.619,'?o??..??????',{rate:.666,d:5.172})
 bays(plan,-388.161,188.137,1.639,'???????',{rate:.617,reverse:true})
 bays(plan,-403.396,216.782,1.149,'??????.??..?????',{rate:.449,d:5.196})
 bays(plan,-385.301,211.484,1.149,'???????????.???',{reverse:true,rate:.442,d:5.196})
 for(let i=0;i<3;i++){
  const p=site(null).sub(-381.93+35.625*i,272.817-16.09*i,-.424)
  for(let j=0;j<4;j++){
   const k=p.sub(8.112*j,0)
   bays(plan,...local(k.x,k.z),-.424,'???',{w:2.614,d:5.126,reverse:true,rate:.323})
  }
 }
 for(let i=0;i<7;i++){
  const z=171.731+11.02*i,x=-395.343+Math.max(i-3,0)*4.791
  workLight(plan,x,z,H,false,pi/2)
 }
}
function angleRow(plan,x,z,a,n,slant,chance){
 const w=3.104,zag=slant*.541,r=rng(x-z),f=site(null,H).sub(x,z,a)
 for(let j=0;j<n;j++){
  let p=f.sub((j+.5)*w,0,pi/2+zag)
  if(r()<chance){
   const t=r.pick([1,2,3,4,5,6,0,1,2,8,11])
   plan.deckCars.push([p.x,p.z,p.a+(r()>.71?pi:0),t,r.pick(paint),H+.005])
  }
  install(plan,f.sub(j*w,0,zag),(q,_,l)=>{
   q.flat(0,.011,0,.089,6.026,0xf1e9d9,M.WHITELINE)
   if(j===n-1)q.flat(w*cos(zag),.011,-w*sin(zag),.089,6.026,0xf1e9d9,M.WHITELINE)
  },null,5.304)
 }
}
function canopy(plan,x,z,d){
 const f=site(null,H).sub(x,z,pi/2)
 for(let i=-2;i<3;i++){
  const u=d*i/5
  install(plan,f.sub(u,0),(q,_,l)=>{
   q.box(0,4.097,0,d*.2,.113,3.828,0xa2a28d,M.METAL)
   for(let s of [-1,1]){
    q.box(0,3.991,s*1.857,d*.2,.239,.136,oldIvory,M.METAL)
    q.box(0,.064,s*1.803,d*.2,.128,.137,oldIvory,M.CONCRETE)
    q.box(0,2.023,s*1.822,.18,4.047,.18,oldIvory,M.METAL)
    if(l)q.beam([0,2.948,s*1.8],[1.689*s,3.968,s*1.8],.132,.099,oldIvory,M.METAL)
   }
   if(l)for(let j=-7;j<=7;j++)q.box(d*j/75,4.172,0,.129,.081,3.689,oldIvory,M.METAL)
  },null,4.672)
 }
}
function roof(plan){
 for(let [x,n,slant]of [[-334.724,25,1],[-320.703,24,-1],[-314.307,22,1],[-301.114,22,-1],[-294.662,21,1],[-280.073,21,-1]])
  angleRow(plan,x,152.131,pi/2,n,slant,.064)
 angleRow(plan,-405.942,168.658,-.421,14,-1,.313)
 angleRow(plan,-378.508,169.883,1.632,9,1,.337)
 angleRow(plan,-405.856,171.36,1.619,11,-1,.443)
 angleRow(plan,-392.88,170.228,1.619,11,1,.434)
 angleRow(plan,-387.214,171.882,1.619,11,-1,.28)
 angleRow(plan,-405.726,212.612,1.148,16,-1,.057)
 angleRow(plan,-392.484,216.82,1.352,14,1,.063)
 angleRow(plan,-385.44,215.061,1.358,14,-1,.031)
 angleRow(plan,-378.69,271.753,-.424,33,-1,.078)
 canopy(plan,-307.577,166.323,27.713)
 canopy(plan,-307.513,206.962,29.784)
 for(let [x,z]of [[-295.21,151.74],[-322.52,154.38],[-294.46,184.47],[-321.831,184.811],[-321.773,211.746],[-294.396,210.277],[-381.993,218.963],[-344.16,246.342]])
  lampPair(plan,x,z,-.042,H,5.387)
}

function planter(plan,U,V,w,seed,n,tree=false){
 const q=along(site(null),U,V),p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>local(...point(q,q.len*a/2,w*b/2)))
 pavement(plan,p,0x735338,.144,M.SOIL,0)
 border(plan,U,V,w*.82,seed,.145,.382)
 const R=rng(seed+q.x*.927)
 for(let j=0;j<n;j++){
  const f=q.sub(q.len*((j+.5)/n-.5),R.b(-.204,.204))
  const [x,z]=local(f.x,f.z)
  if(tree)plan.tree(x,z,R.pick([0,2,1,10]),R.b(5.727,9.276),R.b(2.231,3.673),.212)
  else install(plan,f,(t,_,l)=>{
   const R=rng(z*67+x)
   bush(t,0,.152,0,w*.421,R.b(.419,.931),0x52672b,R,l)
   if(l)for(let k=0;k<5;k++)tuft(t,(k-2)*.239,.155,R.b(-.302,.288),.207,.529,0x758c45,R)
  },null,w)
 }
}
function ground(plan){
 // Narrow walks at the mouth of the parking lanes change direction inside
 // the entrance to the car park. Retain a continuous route to Orchard Lane.
 // Share the Sweet Olive crossing's two corners exactly. The skew
 // leaves an open slit in the walking surface if the end is squared.
 const {end:[west,east]}=table(plan,-343.038,120.72,-343.089,130.139,8.863,9)
 pavement(plan,[east,[-324.66,130.23],[-321.2,132.89],[-321.04,137.549],[-344.491,137.379],[-347.96,142.663],[-355.532,142.381],[-359.53,141.49],[-363.476,133.761],[-357.471,131.496],west])
 pavement(plan,[[-311.475,137.388],[-311.451,132.913],[-309.368,130.126],[-304.179,129.991],[-301.749,131.442],[-300.642,134.252],[-300.691,137.38]])
 pavement(plan,[[-291.187,137.249],[-291.177,133.289],[-288.519,130.084],[-272.65,129.927],[-269.023,132.946],[-268.91,144.419],[-275.306,144.44],[-277.37,137.279]])
 planter(plan,[-339.873,135.863],[-328.21,135.863],1.917,2,3,true)
 planter(plan,[-311.024,136.283],[-301.838,136.283],1.635,1,2,false)
 planter(plan,[-289.548,135.84],[-278.071,135.854],1.854,3,3,true)
 planter(plan,[-360.917,139.131],[-356.853,137.386],1.373,2,1,true)
 stairs(plan,-349.186,139.382,pi)
 stairs(plan,-273.751,136.768,pi/2)
 for(const [x,z]of [[-275.01,141.839],[-272.651,141.837],[-343.97,141.989]]){
  install(plan,site(null).sub(x,z),(q,_,l)=>{
   q.pole(0,0,.08,H+1.032,.242,oldIvory,M.CONCRETE,.205,12)
   q.pole(0,0,H+1.1,.243,.284,oldIvory,M.CONCRETE,.224,12)
   q.pole(0,0,H+1.323,6.197,.098,oldIvory,M.METAL,.046,l===2?12:6)
   q.pole(0,0,H+7.518,.107,.075,oak,M.METAL,.051,8)
  },null,.541)
  block(plan,site(null).sub(x,z),.462,.462)
 }
 for(let [x,z]of [[-359.271,136.261],[-345.249,139.061],[-334.497,134.879],[-323.792,132.092],[-304.82,131.744],[-272.73,131.284]])
  streetItem(plan,x,z,0)
 streetItem(plan,-344.333,137.291,.085,'bin')
 for(let x of [-316.195,-295.86]){
  stop(plan,x-2.097,130.88,0,true,3.922)
  arrow(plan,x+2.189,133.986,pi/2)
 }
 // A diagonal tree row lines the old corner of the property.
 for(let [a,b]of [[[-412.905,154.832],[-398.692,148.287]],[[-386.972,143.297],[-363.525,133.036]]]){
  let q=along(site(null),a,b)
  pavement(plan,[a,b,...[1,-1].map(i=>local(...point(q,q.len*i*.5,7.189)))])
  planter(plan,local(...point(q,1-q.len*.5,3)),local(...point(q,q.len*.5-1,3)),2.491,1,Math.ceil(q.len/7.56),true)
  for(let k of [-1,1])streetItem(plan,...local(...point(q,k*q.len*.334,1)),0)
 }
 for(let [x,z,X,Z]of [[-272.307,155.361,-272.152,181.572],[-272.662,194.354,-272.411,221.29],[-382.441,282.916,-281.196,237.691]]){
  planter(plan,[x,z],[X,Z],2.065,3,Math.ceil(hypot(X-x,Z-z)/8.89),true)
 }
}
// The two palm islands, double turn pockets and narrow center median
// distinguish the Sweet Olive entrance from the narrower stretch uphill.
function sweetOlive(plan){
 const yellow=0xe1b445
 const runs=[
  [[-255.52,135.77],[-255.366,171.58],[-255.467,192.924],[-255.368,219.773],[-254.177,223.718],[-253.189,220.341],[-253.024,192.633],[-253.054,138.941],[-253.688,135.574],[-254.356,134.413]],
  [[-249.119,162.218],[-248.978,137.13],[-245.653,130.59],[-242.05,130.109],[-243.155,138.63],[-243.29,148.157],[-245.922,161.373]],
  [[-249.577,175.446],[-248.115,172.103],[-244.402,171.723],[-243.563,203.563],[-240.473,208.273],[-238.717,216.957],[-244.318,218.501],[-248.4,213.947],[-249.348,209.133]]
 ]
 for(let p of runs)pavement(plan,p,0x735c42,.132,M.SOIL,0)
 hedge(plan,[-254.272,136.75],[-254.158,219.81],1.735,.541,.138,0x405629)
 border(plan,[-254.148,136.81],[-254.148,142.712],1.531,3,.14,.316)
 hedge(plan,[-246.918,138.626],[-246.821,159.481],1.149,.712,.136)
 hedge(plan,[-246.894,174.491],[-246.628,207.413],1.157,.726,.136)
 for(let j=0;j<4;j++)lampPair(plan,-254.278,143.217+24.115*j,.004,.135,7.642)
 for(let [x,z]of [[-245.736,146.127],[-245.621,158.003],[-245.28,180.484],[-245.208,194.374],[-245.174,203.668],[-242.773,211.492]])
  plan.tree(x,z,1,6.899+sin(x*12),2.694,.221)
 for(let s of [-1,1]){
  const x=s>0?-250.921:-261.202
  for(let z of [156.824,184.566,199.885,210.813])arrow(plan,x,z,s>0?pi*1.5:pi/2)
 }
 for(let x of [-261.716,-257.429])stop(plan,x,223.936,pi-.406,true,3.566)
 stop(plan,-250.994,133.218,0,true,3.311)
 crossing(plan,-261.887,140.175,-245.317,140.11,2.31,0,'lines')
 for(let [x,z,length,c]of [[-259.592,173.198,72.65,0xedecd8],[-255.713,177.78,80.154,yellow],[-252.769,177.45,80.74,yellow]]){
  const n=ceil(length/3.65)
  for(let j=0;j<n;j++)
   install(plan,site(null).sub(x,z+length*((j+.5)/n-.5)),(q,_,l)=>{
    q.flat(0,.011,0,.093,c===yellow?length/n:1.212,c,M.WHITELINE)
   },null,2.361)
 }
}
export function orchardGarage(plan){
 floors(plan)
 trim(plan)
 turnIn(plan)
 ground(plan)
 sweetOlive(plan)
 roof(plan)
 baysUnder(plan)
}
