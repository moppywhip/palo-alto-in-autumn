// El Camino Park's two playing fields share a diagonal parking lot.
// The toilet block and scorekeeper booth both have single slope roofs.
// Extents, bearings and pitch come from the 3DEP roof samples. See
// references/creek.md for the 2016 inspection and the newer aerial.
import {Frame} from './mesh.js'
import {M,TAU,pi,sin,cos,round,rng,tint} from './palette.js'
import {diamond} from './diamonds.js'
import {soccerGoal,fenceRun,arc,stroke,xz} from './sport.js'
import {sign} from './atlas.js'
import {bin} from './props.js'
import {specs,paint} from './motors.js'
import {parkingBay} from './parking.js'
import {bush,tuft} from './garden.js'
const white=0xeae5d6,cream=0xd9c8ac,steel=0x87908c,trim=0x656b68,wire=0x373e3a,rail=0x292d2e
export const training=b=>new Frame(b,-261.119,-529.51,.0265)
const base=b=>new Frame(b,-232.615,-407.361,-.023)
// Median between the diagonal stalls and the transverse sidewalk.
const rowZ=x=>-415.394-(x+300)*.0226
const row=[-298.083,-293.228,-288.056,-282.519,-276.314,-271.491,-263.377,-260.479]
const wash=[-224.81,-442.712,-pi*.5+.02]
const press=[-226.486,-413.34,.782]
export const caminoBuildings=new Set([51477,900155])
function footprint(coords,w,d){
 const q=new Frame(null,...coords)
 return [[-1,-1],[-1,1],[1,1],[1,-1]].flatMap(([x,z])=>xz(q,x*w*.5,z*d*.5))
}
export function caminoSurvey(d){
 if(!d.channel||d.b.some(t=>t[0]===900155))return
 let old=d.b.find(t=>t[0]===51477)
 if(!old)return
 // City footprint still shows the former building on the central island.
 old[2]=4.08;old[4]=footprint(wash,11.796,5.455)
 d.b.push([900155,3,3.82,0,footprint(press,5.846,4.821),0,60,[],''])
 // The old inventory rows at six-metre spacing go through the new
 // driveway, infield, bleachers and soccer goal. Refit the clumps that
 // remain in the 2020 canopy and the smaller 2025 plantings.
 d.t=d.t.filter(([x,z])=>!(
  x< -227&&x> -296&&z> -587&&z< -410||
  x< -239&&x> -251&&z>= -342&&z< -318||
  x===-282&&z===-333))
 const R=rng(130758)
 function tree(x,z,t,h,w,dia){
  const oval=[t,round(R.b(-47,39)),round(R.b(-51,35)),round(R.b(-97,111)),round(R.b(-64,69)),64,-54]
  d.t.push([x,z,t,h,w,dia,3,0,oval])
 }
 tree(-254.07,-448.64,12,31.42,7.856,.948)
 tree(-248.93,-448.91,3,23.42,7.94,.833)
 tree(-260.03,-451.728,3,12.21,4.247,.436)
 tree(-238.26,-450.59,3,9.85,4.21,.39)
 tree(-233.458,-441.638,3,11.13,5.117,.442)
 tree(-229.767,-461.672,3,10.65,5.68,.364)
 tree(-259.731,-432.71,1,4.836,2.126,.17)
 tree(-267.14,-448.171,15,5.733,2.049,.16)
 tree(-288.69,-454.81,10,6.223,2.628,.197)
 tree(-290.25,-434.21,14,5.662,2.609,.141)
 tree(-237.14,-431.87,14,5.124,2.412,.208)
 for(const x of row)tree(x,rowZ(x),15,R.b(4.755,6.702),1.716,.136)
 for(let i=0;i<=14;i++)tree(-293.741+i*4.398,-472.386+i*.098,15,R.b(4.19,6.881),R.b(1.5,2.107),.15)
 for(let i=0;i<=14;i++)tree(-291.32+i*4.455,-586.798+i*.091,10,R.b(4.471,7.133),R.b(1.888,2.285),.154)
}
export const seating=[
 [-296.35,-517.194,-1.54,5.144,3],[-247.41,-419.438,-.022,13.612,4]
]
function stand(b,[x,z,a,w,count],l){
 const f=new Frame(b,x,z,a,.139),n=Math.ceil(w/1.912)
 for(let j=0;j<count;j++){
  const h=.423+.273*j,d=.672*(.5*count-j-.5)
  f.box(0,h,d,w,.074,.302,0xc7c8c5,M.METAL)
  if(j>0)f.box(0,h-.427,d+.152,w-.01,.073,.538,0xacb0aa,M.METAL)
  if(l){
   f.box(0,h-.037,d+.152,w-.02,.097,.02,0x8c938f,M.METAL)
   for(let k of [-1,1])f.box(0,h+.039,d+.081*k,w-.053,.006,.007,0x8f9696,M.METAL)
  }
 }
 const rise=.273*count+.091,D=count*.336
 for(let i=0;i<=n;i++){
  const X=w*(i/n-.5)
  f.box(X,.097,0,.069,.093,2*D,steel,M.METAL)
  f.beam([X,.254,D],[X,rise-.142,-D],.089,.089,trim,M.METAL)
  f.box(X,rise*.5,-D+.044,.082,rise,.055,steel,M.METAL)
  for(let j=0;j<count;j++){
   const d=.672*(.5*count-j-.5)
   f.box(X,.261+.137*j,d,.077,.281+.261*j,.085,steel,M.METAL)
  }
 }
 for(let s of [-1,1]){
  f.pole(s*w*.5,-D,.135,rise+.794,.031,steel,M.METAL)
  f.pipe([s*w*.5,rise+.935,-D],[s*w*.5,.819,D],.026,steel,M.METAL)
 }
 f.pipe([-w*.5,rise+.931,-D],[w*.5,rise+.931,-D],.026,steel,M.METAL)
 if(l)f.front(0,rise+.279,-D,w,1.237,steel,M.FENCE,[64,0,64+w*.51,.586])
}
// Measured centre, crossarm bearing, top and number of reflectors.
// The pole foot is behind the hoods by about a third of a metre.
const soccerLights=[
 [-293.79,-557.341,-1.571,21.31,8],[-295.602,-493.32,-1.57,21.323,8],
 [-223.55,-557.602,1.612,21.331,8],[-225.042,-491.813,1.559,21.284,8]
]
const ballLights=[
 [-267.687,-412.824,.102,18.313,7],[-238.76,-414.102,.222,17.951,4],
 [-221.039,-400.321,1.114,17.836,4],[-221.883,-367.708,1.455,20.978,7],
 [-236.545,-320.673,3.008,18.194,7],[-258.228,-284.22,2.802,21.307,5]
]
function lamps(b,[x,z,a,h,n],l){
 const q=new Frame(b,x,z,a),width=n*.603
 q.pole(0,0,.089,.635,.313,0xafa896,M.CONCRETE,.294,10)
 q.pole(0,0,.696,h-.764,.195,steel,M.METAL,.095,l?10:6)
 q.box(0,h-.234,.036,width,.102,.114,trim,M.METAL)
 if(l){
  q.box(0,1.589,-.229,.332,.766,.184,trim,M.METAL)
  q.box(0,1.616,-.325,.309,.688,.018,steel,M.METAL)
  for(const s of [-1,1])q.beam([0,h-.972,0],[width*.342*s,h-.246,0],.069,.068,trim,M.METAL)
  q.pole(.167,-.086,.749,h-1.01,.018,trim,M.METAL,.018,6)
  q.pole(0,0,.731,.046,.235,trim,M.METAL,.235,10)
 }
 for(let j=0;j<n;j++){
  const u=j-(n-1)*.5,f=q.sub(u*.604,.073,u*.056)
  f.pipe([0,h-.093,.029],[0,h-.263,.509],.124,trim,M.METAL,.27,l?10:6)
  f.disk(0,h-.271,.526,.247,.231,0xe9e4d5,l?73:M.METAL,10)
  if(l){
   f.box(0,h-.034,.384,.52,.055,.627,steel,M.METAL)
   for(const s of [-1,1])f.beam([.268*s,h-.206,.031],[.264*s,h-.173,.448],.047,.047,trim,M.METAL)
  }
 }
}
function perimeter(g,q,l){
 for(let s of [-1,1]){
  const x=s*32.856
  for(let [a,b]of [[-55.08,-38.57],[-35.9,2.21],[5.84,37.24],[40.48,54.94]])
   fenceRun(q,g,x,a,x,b,4.53,l,false,wire,.116)
  fenceRun(q,g,-32.84,55.02*s,32.84,55.02*s,6.437,l,false,wire,.119)
  soccerGoal(q.sub(0,49.093*s,s===1?0:pi),l,g)
  if(g)continue
  for(let u of [-26,-13,0,13,26])q.pole(u,55.02*s,.119,6.527,.085,wire,M.METAL)
 }
}
function pitch(b,unused,l){
 const f=training(b),c=0xe8e5d2,yellow=0xdbc65f,sand=0xd1ab71
 perimeter(null,f,l)
 for(let j=-11;j<=11;j++){
  const x=j*2.785
  f.flat(x,.141,0,2.785,108.812,j%2?0x729157:0x759157,M.GRASS,[-4096,0,-4094.44,59.12])
 }
 f.flat(0,.161,0,59.536,.11,c)
 arc(f,0,0,9.126,0,TAU,.114,c,.161)
 f.pole(0,0,.158,.006,.126,c,M.PLA,.119)
 for(let s of [-1,1]){
  f.flat(29.768*s,.157,0,.102,98.208,c)
  let q=f.sub(0,49.093*s,s===1?0:pi)
  q.flat(0,.154,0,59.597,.105,c)
  for(let k of [-1,1]){
   q.flat(k*20.173,.16,-8.243,.107,16.46,c)
   q.flat(k*9.134,.162,-2.77,.11,5.535,c)
   arc(q,k*29.751,0,1.014,k===1?pi:-.5*pi,k===1?1.5*pi:0,.103,c,.165,11)
  }
  q.flat(0,.158,-16.475,40.414,.109,c)
  q.flat(0,.16,-5.532,18.277,.108,c)
  q.flat(0,.171,-11.097,.218,.218,c)
  arc(q,0,-11.097,9.148,-2.509,-.632,.106,c,.167,32)
  // Overlaid lacrosse creases, fans, restraining and wing lines.
  arc(q,0,-7.342,2.59,0,TAU,.108,yellow,.178,35)
  arc(q,0,-7.342,14.965,pi,TAU,.108,yellow,.179,42)
  arc(q,0,-7.342,10.621,1.237*pi,1.763*pi,.113,yellow,.179,28)
  for(let k of [-1,1]){
   stroke(q,2.39*k,-9.045,7.833*k,-14.511,.105,yellow,.179)
   for(let j=1;j<4;j++)stroke(q,(j*1.859)*k,-16.998,j*1.918*k,-17.485,.091,sand,.182)
  }
  q.flat(0,.182,-29.224,59.493,.088,yellow)
  f.flat(s*18.339,.176,0,.087,20.173,yellow)
 }
 // Movable cones and gear at a weeknight training session.
 for(let k of [-1,1]){
  for(let x of [-11,0,11])for(let z of [17.7,35.1]){
   const a=f.sub(x,k*z)
   a.box(0,.154,0,.279,.026,.267,0xc35020,M.FABRIC)
   a.pole(0,0,.161,.177,.11,0xe26824,M.FABRIC,.033,8)
   a.pole(0,0,.234,.047,.084,white,M.FABRIC,.061,8)
  }
  for(let j=0;j<3;j++){
   const q=f.sub(-27.78-.34*j,k*(1.928+.496*j),j*.88)
   q.ball(0,.249,0,.109,white,M.FABRIC,.111,.109,11)
   if(l===2)for(let i=0;i<6;i++){
    let a=q.sub(0,0,TAU*i/6)
    a.disk(0,.238,.106,.035,.035,i%2?0x284260:0x171c21,M.FABRIC,5)
   }
  }
 }
 if(l)for(let x of [-.26,.17,.719,1.422]){
  const a=f.sub(-31.71,x,x*1.672)
  a.pole(0,0,.143,.244,.049,x>0?0x294679:0xc04728,M.METAL,.047,9)
  a.pole(0,0,.386,.021,.038,white,M.FABRIC)
 }
}
// The yellow outfield rail follows the trail for just over 25 m.
// Survey stations in the home-plate frame. The return at first base
// curves around the gate next to the rail-side path.
const outfield=[
 [6.57,78.411],[6.19,81.169],[4.694,82.808],[1.251,83.606],
 [-6.005,84.456],[-13.1,84.736],[-19.54,84.56],[-24.79,83.53],[-30.95,81.33],
 [-34.22,80.15],[-36.88,78.95],[-40.09,77.22],[-43.2,75.31],[-46.02,73.46],
 [-49.13,71.4],[-51.54,70.01],[-55.21,66.99],[-58.46,64.11],[-61.51,60.98],
 [-63.98,57.87],[-66.18,55.17],[-68.19,51.97],[-69.82,49.14],[-71.86,45.89],
 [-73.02,43.98],[-74.15,41.98],[-74.84,40.12],[-76.58,36.83],[-76.99,36.02],
 [-78.18,35.11],[-79.2,33.97],[-78.54,31.13],[-77.3,24.92],[-75.83,19.14],
 [-74.54,13.06],[-73.78,9.99],[-72.74,7],[-70.55,4.12],[-69.63,2.73]
]
function softball(b,_,l,g=null){
 const q=base(b),c=0xb88461
 if(!g){
  // The brick dust infield is nearly square with a filleted corner.
  const p=[[3.606,-6.53],[6.34,-3.182],[6.084,28.689],[5.747,29.726],[-26.681,29.771],[-27.924,29.34],[-28.781,28.21],[-29.4,26.41],[-29.442,-4.99],[-28.55,-6.082]]
  b.poly([p.flatMap(([x,z])=>xz(q,x,z))],.147,c,M.GRAVEL)
  diamond(q.sub(0,0,pi/2),l,true,83.606,69.587)
 }
 const fence=(x,z,X,Z,h,cap=false)=>{
  fenceRun(q,g,x,z,X,Z,h,l,false,wire,.122)
  if(cap&&!g){
   q.pipe([x,h+.136,z],[X,h+.136,Z],.057,0xf1c12d,M.FABRIC,.057,7)
   if(l===2)for(let k=.2;k<1;k+=.25)q.pole(x+(X-x)*k,z+(Z-z)*k,h+.02,.124,.034,steel,M.METAL)
  }
 }
 fence(-69.3,-6.341,-36.721,-6.343,2.883)
 fence(-34.391,-6.332,-5.895,-6.332,4.059)
 fence(-5.894,-6.33,2.47,-6.33,6.588)
 fence(2.47,-6.33,6.57,-2.23,6.586)
 fence(6.57,-2.23,6.57,5.15,6.586)
 fence(6.57,5.15,6.57,33.78,3.904)
 fence(6.57,36.44,6.57,78.411,2.762)
 for(let i=1;i<outfield.length;i++)fence(...outfield[i-1],...outfield[i],1.081,i<31)
 for(let s of [0,1]){
  const r=s===0?q.sub(-.308,83.889):q.sub(-69.587,0)
  if(g)g.post(r,0,0,.084)
  else{
   r.pole(0,0,.108,7.365,.076,0xf6c83f,M.METAL)
   r.front(.366,6.366,0,.724,2.129,0xe6ac25,M.FENCE,[64,0,64.46,1.27])
  }
 }
}
const dugouts=[[-234.274,-416.02,-.019],[-223.847,-400.373,pi*.5-.022]]
function benchCover(b,a,l,g=null){
 const q=new Frame(b,...a),n=9.21
 if(g){
  for(let i of [-1,1])g.post(q,n*.5*i,-2.466,.102)
  g.rect(q,0,-2.073,n-.77,.52)
  return
 }
 for(let i of [-1,1]){
  q.pole(n*.5*i,-2.466,.143,2.588,.073,trim,M.METAL)
  q.pipe([n*.5*i,.433,-2.466],[n*.5*i,2.361,-.043],.037,steel,M.METAL)
  q.pole(n*.5*i,-.043,.11,2.239,.057,trim,M.METAL)
 }
 const surface=(x,y,z)=>q.p(x,2.285+y-z*.191,z)
 for(let j of [-.14,.02])b.quad(surface(-4.799,j,.421),surface(4.799,j,.421),surface(4.799,j,-3.224),surface(-4.799,j,-3.224),trim,M.METAL)
 for(let k of [0,-3.082])q.box(0,2.267-k*.191,k,9.617,.234,.106,trim,M.METAL)
 q.box(0,.576,-2.073,n-.77,.094,.498,0xacb1ae,M.METAL)
 if(l)for(let x=-3.816;x<=4.11;x+=1.097)q.box(x,.325,-2.116,.109,.47,.384,steel,M.METAL)
}
// Long eaves over ribbed concrete block. Beam ends and the glass strip
// beneath the high fascia follow the same slant as the roof.
function service(b,isPress,l){
 const q=new Frame(b,...(isPress?press:wash)),W=isPress?5.846:11.796,D=isPress?4.821:5.455
 const height=z=>isPress?3.411+z*.139:3.437+z*.145
 const at=(x,z,d=0)=>q.p(x,height(z)+d,z)
 const w=W*.5,d=D*.5,x0=w+.846,z0=d+.666
 const col=0xc5ac83
 q.box(0,.134,0,W+2.321,.039,D+2.611,0xb7b4a6,M.CONCRETE)
 for(let a of [-1,1]){
  const f=q.sub(0,d*a,a===1?0:pi)
  const h=height(a*d)
  const strips=isPress&&a===1?[[-w,-1.984],[1.984,w]]:[[-w,w]]
  for(let [x,X]of strips)f.box((x+X)*.5,h*.5,0,X-x,h,.089,tint(col,.97),M.GROUND_FACE)
  if(isPress&&a===1){
   f.box(0,.566,0,3.993,1.114,.098,col,M.GROUND_FACE)
   f.box(0,(h+2.17)*.5,0,3.986,h-2.174,.098,col,M.GROUND_FACE)
   // The opening looks into a shaded scorer's room. Steel jambs
   // frame a rolled-up shutter, a worktop and a swivel chair.
   f.box(0,1.344,-4.688,5.774,2.482,.077,0x87755f,M.GROUND_FACE)
   f.box(0,1.008,-.46,4.861,.069,.782,0xb7a790,M.PLANK)
   f.box(0,1.127,.019,4.143,.081,.341,trim,M.METAL)
   if(l){
    let r=f.sub(.597,-1.614,.38)
    r.box(0,.699,0,.493,.136,.456,rail,M.FABRIC)
    r.pole(0,0,.291,.36,.052,steel,M.METAL)
    r.box(0,1.142,-.194,.477,.597,.126,rail,M.FABRIC)
    r.box(0,.818,-.188,.123,.346,.048,trim,M.METAL)
    for(let i=0;i<5;i++){
     let foot=r.sub(0,0,i*TAU/5)
     foot.beam([0,.34,0],[.312,.227,0],.066,.039,rail,M.METAL)
     foot.ball(.312,.192,0,.057,trim)
    }
    f.box(.44,1.175,.019,.382,.054,.149,0x282822,M.FABRIC)
    f.box(-.127,1.21,.164,.16,.012,.014,0xad4e26)
    f.pole(-1.604,-.369,1.042,.306,.067,0x406b78,M.METAL)
    f.pole(-1.604,-.369,1.348,.041,.047,rail,M.METAL)
    for(let j=0;j<3;j++){
     let book=f.sub(-2.09,-.51,j*.157)
     book.box(0,1.064+j*.042,0,.268,.042,.335,j%2?white:0x632f23,M.FABRIC)
    }
    f.box(-.519,1.197,.118,.757,.037,.288,cream,M.FABRIC)
    for(let v of [-1.92,0,1.92])f.box(v,1.645,.026,.057,1.058,.103,steel,M.METAL)
    for(let j=0;j<6;j++)f.box(0,2.199+j*.046,.074,3.968,.027,.049,trim,M.METAL)
   }
  }
  const side=q.sub(w*a,0,-a*pi*.5)
  b.quad(at(w*a,-d*a,-height(-d*a)),at(w*a,d*a,-height(d*a)),at(w*a,d*a),at(w*a,-d*a),col,M.GROUND_FACE)
  q.beam([x0*a,height(-z0),-z0],[x0*a,height(z0),z0],.21,.143,trim,M.METAL)
  q.box(0,height(z0*a),z0*a,2*x0+.15,.225,.17,trim,M.METAL)
  if(!l)continue
  if(!isPress&&a===-1){
   for(let k of [-1,1]){
    let t=f.sub(3.733*k,.119)
    t.box(0,1.264,0,1.124,2.283,.159,0x765336,M.METAL)
    t.box(0,1.265,.096,1.019,2.191,.058,0xca9141,M.METAL)
    t.box(0,.345,.135,.972,.305,.024,0x969487,M.METAL)
    t.box(.37,1.094,.18,.186,.05,.086,steel,M.CHROME)
    t.disk(.01,1.542,.136,.165,.165,0x2d5270)
    t.box(k*2.007,1.477,.218,.264,2.677,.877,col,M.GROUND_FACE)
    t.box(-k*1.173,1.477,.349,.192,2.667,1.081,col,M.GROUND_FACE)
    sign(t,-k*2.036,1.579,-.058,k>0?1.294:.956,.207,k>0?'WOMEN':'MEN',white,'Sans',760,14)
    t.box(k*.708,1.572,.154,.201,.244,.031,0x26537c)
    for(let j=0;j<2;j++){
     let X=j?.725*k:.01,Z=j?.173:.143
     t.disk(X,1.605,Z,.021,.021,white)
     t.front(X,1.537,Z,.043,.077,white)
     for(let u of [-1,1])t.front(X+.021*u,1.47,Z,.016,.061,white)
    }
    t.box(0,2.622,.093,.27,.179,.157,rail,M.METAL)
    t.box(0,2.621,.185,.192,.132,.059,cream,M.GLOW)
   }
  }
  if(a===1||!isPress){
   side.box(.413,1.24,.071,1.215,2.232,.136,trim,M.METAL)
   side.box(.413,1.24,.143,1.087,2.137,.049,0xc89a51,M.METAL)
   side.box(.857,1.066,.211,.139,.04,.103,steel,M.METAL)
   for(let j=0;j<10;j++)side.box(-.933,2.019+j*.044,.036,.809,.023,.051,trim,M.METAL)
  }
 }
 for(let y of [-.088,.095])b.quad(at(-x0,z0,y),at(x0,z0,y),at(x0,-z0,y),at(-x0,-z0,y),y>0?0x909289:0x626158,M.METAL)
 if(l===2)for(let x=-x0+.274;x<x0-.07;x+=.41)q.beam([x,height(-z0)+.12,-z0],[x,height(z0)+.12,z0],.048,.021,steel,M.METAL)
}

function islands(b,_,l){
 const f=new Frame(b),R=rng(5512)
 for(let [x,z,a,w,d]of [[-260,-451.984,.038,41,5.271],[-261.6,-432.74,-.844,7.61,2.124],[-289.844,-433,-.834,6.375,3.142],[-236.58,-431.19,-.918,7.761,3.138],[-236,-455,.683,8.952,4.459],[-239.872,-445.763,.727,8.793,2.947],[-249.76,-421.393,-.883,7.851,3.608]]){
  const q=f.sub(x,z,a)
  q.box(0,.182,0,w,.135,d,0xbab9af,M.CONCRETE)
  q.flat(0,.255,0,w-.291,d-.298,0x81634e,M.SOIL)
  for(let i=-w*.5+.653;i<w*.5;i+=1.489)bush(q,i,.219,R.b(-.537,.523),R.b(.447,.99),R.b(.398,.963),R.pick([0x607633,0x898338,0x5d792c,0x526a34]),R,l)
 }
 // In the aerial the tree line sits in a strip of planting. Keep
 // the opening behind third base and the aisle at the bleachers.
 const sprigs=rng(7536421)
 for(let [start,end]of [[-300.759,-280.883],[-278.315,-258.127]]){
  const x=(start+end)*.5,p=f.sub(x,rowZ(x),-.0226)
  p.box(0,.136,0,end-start,.116,1.778,0xb4ae9f,M.CONCRETE,31)
  p.flat(0,.199,0,end-start-.274,1.543,0x76533a,M.SOIL)
  for(let i=start+.461;i<end-.281;i+=.651){
   const z=sprigs.b(-.484,.47)
   if(l)bush(p,i-x,.181,z,.528,sprigs.b(.168,.448),sprigs.pick([0x657634,0x757338,0x486737,0x7b843f]),sprigs,l)
   if(l===2)tuft(p,i-x,.194,-z,sprigs.b(.317,.486),sprigs.b(.252,.451),0x9f984a,sprigs)
  }
 }
 // Walk apron, bike racks and a litter can beside the team gate.
 f.flat(-229.961,.151,-435.197,4.154,22.717,0xc4bbae,M.CONCRETE)
 f.flat(-243.128,.15,-416.248,29.106,6.356,0xb3aea2,M.CONCRETE)
 if(!l)return
 for(let [x,z,a]of [[-294.931,-528.761,.342],[-230.781,-510.484,pi],[-254.09,-422.262,-1.55],[-233.62,-435.146,.079]])
  bin(f.sub(x,z,a,.119),l)
 for(let k=0;k<4;k++){
  const t=f.sub(-230.491,-432.16+k*1.009,.222)
  for(let i of [-1,1])t.pole(.329*i,0,.128,.836,.026,wire,M.METAL)
  for(let i=0;i<9;i++){
   const p=a=>[.329*cos(a*pi/9),.941+.289*sin(a*pi/9),0]
   t.pipe(p(i),p(i+1),.026,wire,M.METAL,.026,6,false)
  }
 }
 for(let [x,z,a]of [[-230.352,-447.73,pi*.5],[-232.534,-461.965,.12]]){
  const q=f.sub(x,z,a)
  q.box(0,1.203,0,.059,2.245,.072,trim,M.METAL)
  q.box(0,2.089,0,.616,.487,.032,white)
  q.front(0,2.091,.022,.597,.471,0x41734e)
  q.front(0,2.091,.027,.569,.447,white)
  sign(q,0,2.22,.041,.506,.083,'PASSENGER',0x376144,'Narrow',750,12)
  sign(q,0,2.091,.041,.511,.089,'UNLOADING',0x376144,'Narrow',730,9)
  sign(q,0,1.96,.041,.494,.088,'ZONE ONLY',0x376144,'Narrow',730,9)
 }
}
function bays(world,insert){
 const R=rng(711713),g=world.nav
 for(let [x,z,a,n,ada]of [
  [-286.283,-467.578,-2.308,14,12],[-283.643,-457.889,.791,14],
  [-286.178,-443.48,-2.346,10],[-284.971,-433.593,2.262,7],
  [-256.021,-433.571,2.262,5],[-289.191,-428.541,-.884,9],
  [-257.993,-428.486,-.884,6],[-293.741,-420.656,2.261,11,10]
 ]){
  for(let i=0;i<n;i++){
   let u=x+i*3.574,v=z-i*.047
   const q=new Frame(null,u,v,a)
   let clear=true
   for(let dx of [-2.345,0,2.35])for(let dz of [-.99,.99]){
    let [U,,V]=q.p(dx,0,dz)
    if(g.skin(U,V)!==6||g.occupied(U,V,.238)||g.inside(U,V))clear=false
   }
   if(!clear)continue
   insert(u,v,parkingBay,[u,v,a,i===ada,.124],3)
   if(i===ada||R()>.447)continue
   const t=R.pick([0,1,1,2,4,5,6,7,9,10,11]),[L,W]=specs[t]
   const k=q.sub(R.b(-.346,-.207),R.b(-.09,.089),R.b(-.032,.044))
   g.rect(k,0,0,L-.115,W-.058,.093)
   world.lotCars.push([k.x,k.z,k.a,t,R.pick(paint),.126])
  }
 }
}
export function elCaminoPark(world,insert){
 const g=world.nav
 if(!g.stream)return
 insert(-261,-529,pitch,null,69)
 perimeter(g,training(null),0)
 insert(-263,-373,softball,null,69)
 softball(null,null,0,g)
 for(let a of seating){
  insert(a[0],a[1],stand,a,9)
  g.rect(new Frame(null,...a.slice(0,3)),0,0,a[3],a[4]*.672)
 }
 for(let a of dugouts){
  insert(a[0],a[1],benchCover,a,7)
  benchCover(null,a,0,g)
 }
 for(let lamp of [...soccerLights,...ballLights]){
  const [x,z]=lamp
  g.disc(x,z,.336)
  insert(x,z,lamps,lamp,4)
 }
 insert(wash[0],wash[1],service,false,11)
 insert(press[0],press[1],service,true,9)
 insert(-258,-443,islands,null,89)
 for(let [x,z]of [[-294.931,-528.761],[-230.781,-510.484],[-254.09,-422.262],[-233.62,-435.146]])g.disc(x,z,.277)
 g.rect(new Frame(null,-230.49,-430.654),0,0,.901,3.242)
 bays(world,insert)
}
