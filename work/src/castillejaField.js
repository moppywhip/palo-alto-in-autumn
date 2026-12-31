// Spieker Field as it was before grading. The two faded penalty areas
// run diagonally across the dirt infield and the backstop faces NE.
import {M,pi,TAU,cos,sin,rng} from './palette.js'
import {inside,Frame,segment} from './mesh.js'
import {arc} from './macArthurPaving.js'
import {pavingEdges} from './castillejaPaving.js'
import {fenceRun,soccerGoal} from './sport.js'
import {bush,tuft,greens} from './garden.js'
import {campusBench} from './castillejaCourts.js'
import {both} from './castillejaTrim.js'

const soil=.137,turf=.129,walk=.15,fire=.127,ash=0xbcae94
const grass=0x69854a,earth=0xbb8f69,chalk=0xd7d5bc
const mesh=0x575e57,post=0x3f4b44,coping=0xb58f72
const curbLine=x=>1019.662+.625*x
const play=[
 42.347,curbLine(42.347),122.157,curbLine(122.157),122.157,1125.62,
 116.143,1125.62,116.143,1130.773,77.86,1130.773,
 72.35,1129.855,49.244,1129.855,42.347,1124.714
]
const diamond=[
 45.291,1105.631,47.892,1101.242,49.451,1100.476,54.06,1100.428,
 58.155,1101.585,63.003,1102.046,69.282,1102.522,73.963,1104.126,
 75.406,1108.434,75.811,1112.365,75.068,1116.734,75.892,1121.817,
 75.912,1124.955,70.008,1124.922,65.217,1125.81,58.603,1127.127,
 54.144,1129.696,49.343,1129.696,45.312,1125.571
].map(Math.fround)
const path=[
 40.249,1126.275,46.446,1126.275,49.29,1129.855,72.35,1129.855,
 77.86,1130.773,116.143,1130.773,116.143,1125.62,122.19,1125.62,
 122.19,1126.937,118.624,1128.5,118.624,1134.628,119.268,1134.628,
 119.268,1137.871,99.415,1137.871,99.415,1136.591,40.249,1136.591
]
const way=[40.171,1126.246,45.067,1126.246,45.067,1133.276,40.171,1133.276]
const stand=[41.879,1120.741,44.753,1120.741,44.753,1126.663,41.879,1126.663]
// Preserve the mature tree just inside the north gate and pass on
// the parking side where the walk is still broad.
const well=[122.257,1111.353,123.366,1111.353,123.781,1111.83,
 123.781,1112.707,123.366,1113.186,122.257,1113.186]
const northGate=[122.257,1096.317,125.183,1098.037,125.183,1111.962,
 124.259,1124.056,124.259,1126.713,122.257,1126.713]
for(let i=well.length-2;i>=0;i-=2)northGate.push(well[i],well[i+1])
const walks=[path,northGate,[53.12,1135.681,72.644,1135.681,72.644,1140.599,53.12,1140.599]]
const cage=[[45.522,1119.727],[45.522,1125.926],[49.459,1129.836],[55.965,1129.836]]
const westFence=[[[42.23,1046.017],[42.23,1069.844]],[[42.23,1069.844],[42.23,1110.774]]]
const edging=pavingEdges([
 [[[75.683,1130.498],[77.854,1130.773],[93.206,1130.773]],0xcebca2,.106,.159,.122]
])
export function fieldFloor(x,z){
 if(x<40.1||x>125.2||z<1045.7||z>1140.603)return null
 const curb=edging.grade(x,z)
 if(curb)return curb
 for(const p of walks)if(inside(x,z,p))return walk
 if(inside(x,z,diamond)||inside(x,z,well))return soil
 if(inside(x,z,stand))return .131
 if(inside(x,z,play))return turf
 if(inside(x,z,way))return fire
 return null
}

// The reddish plinth follows Embarcadero independently of the white
// survey strip. Keep the opening opposite the little diagonal footpath.
function iron(f,l,g,a,b){
 const x=a,z=curbLine(a),X=b,Z=curbLine(b)
 if(g){g.wall(x,z,X,Z,.161);return}
 const q=segment(f.b,x,z,X,Z)
 q.box(0,.417,0,q.len,.705,.252,0x93593d,M.BRICK,15)
 q.box(0,.78,0,q.len,.095,.309,coping,M.BRICKWALK,31)
 for(const h of [.924,1.926,2.052])q.box(0,h,0,q.len,.042,.04,post,M.METAL,63)
 const n=Math.ceil(q.len/2.482)
 for(let i=0;i<=n;i++){
  const u=q.len*(i/n-.5)
  q.box(u,1.418,0,.07,1.474,.078,post,M.METAL,31)
  if(l){
   q.box(u,2.147,0,.103,.08,.113,mesh,M.METAL)
   if(l===2)q.pole(u,0,2.18,.099,.072,post,M.METAL,.009,4,false)
  }
  if(i===n)break
  const k=l===2?18:l?12:6
  for(let j=1;j<k;j++){
   const v=u+j*q.len/n/k
   if(l===2)q.box(v,1.482,0,.021,1.267,.022,post,M.METAL,31)
   else q.front(v,1.48,0,l?.027:.039,1.271,post,M.METAL)
  }
 }
}
function fence(f,l,g){
 iron(f,l,g,42.222,122.379)
 iron(f,l,g,125.108,145.882)
 for(const [[x,z],[X,Z]]of westFence)fenceRun(f,g,x,z,X,Z,2.018,l,true,0x466148,.117)
 for(const [x,z,X,Z,h,t]of [
  [122.081,1095.888,122.081,1116.917,2.493,true],
  [122.081,1120.471,122.081,1125.544,2.493,false],
  [122.081,1125.544,115.981,1125.544,2.493,false],
  [115.981,1125.544,115.981,1130.347,2.493,false],
  [40.054,1110.882,40.054,1122.509,3.146,true],
  [40.054,1131.467,40.054,1135.552,3.096,false]
 ])fenceRun(f,g,x,z,X,Z,h,l,t,mesh,.125)
 if(g)return
 for(const [x,z]of [[122.23,1096.018],[125.257,1097.914]]){
  f.box(x,1.092,z,.396,2.09,.411,0x93593d,M.BRICK,15)
  f.box(x,2.154,z,.494,.144,.502,coping,M.CONCRETE,31)
 }
 const R=rng(8584)
 for(let i=0;i<33;i++){
  const x=R.b(43.07,119.4),z=curbLine(x)+R.b(.419,1.885)
  if(i%5)tuft(f,x,.116,z,.853,R.b(.286,.681),R.pick(greens),R)
  else bush(f,x,.104,z,R.b(.617,1.18),R.b(.496,1.169),R.pick(greens),R,l)
 }
}

function backstop(f,l,g){
 const top=5.723,lean=1.83
 // The side wings are vertical below the angled overhead panels.
 const caps=[[47.432,1119.727],[47.432,1125.13],[50.192,1127.899],[55.965,1127.899]]
 for(let j=0;j<3;j++){
  const a=cage[j],b=cage[j+1]
  if(g){g.wall(...a,...b,.077);continue}
  const q=segment(f.b,...a,...b),w=q.len
  q.front(0,(top+.132)/2,0,w,top-.132,mesh,M.FENCE,[64,0,64+w/2.22,(top-.132)/2.28])
  for(const h of [.261,2.897,top])q.pipe([-w/2,h,0],[w/2,h,0],.044,mesh,M.METAL,.044,l?7:4,false)
  const c=caps[j],d=caps[j+1],u=.5*(a[0]+b[0]),v=.5*(a[1]+b[1])
  const P=(p,H)=>[p[0],H,p[1]]
  f.b.quad(P(a,top),P(b,top),P(d,top+lean),P(c,top+lean),mesh,M.FENCE,null,[64,0,64+w/2.22,1.185])
  f.pipe(P(c,top+lean),P(d,top+lean),.044,mesh,M.METAL,.044,6)
  if(l){
   f.pole(u,v,.137,top-.137,.044,post,M.METAL,.043,6)
   f.pipe([u,top,v],[(c[0]+d[0])/2,top+lean,(c[1]+d[1])/2],.04,post,M.METAL,.039,5)
   f.pipe(P(a,.233),[u,2.897,v],.028,mesh,M.METAL,.028,5)
  }
 }
 if(!g)for(let i=0;i<cage.length;i++){
  const [x,z]=cage[i],[u,v]=caps[i]
  f.pole(x,z,.129,top-.123,.077,post,M.METAL,.066,l?8:5)
  f.pipe([x,top,z],[u,top+lean,v],.061,post,M.METAL,.055,6)
 }
 const q=f.sub(43.374,1123.965,-pi/2,turf)
 // A short aluminium stand just behind the left dugout.
 for(const k of both)campusBench(q.sub(k*1.365,0),l,g,3,true)
 if(g){g.rect(q,0,-.777,5.414,1.017);return}
 for(let i=1;i<=2;i++){
  const z=-.526*i,h=.427+.299*i
  q.box(0,h,z,5.474,.076,.416,0xb2b9bc,M.METAL)
  for(let j=-2;j<=2;j++)q.box(j*1.261,h*.5,z,.087,h,.085,mesh,M.METAL,15)
 }
}

function fadedBox(q,l){
 const h=turf+.005
 const line=(x,z,w,d)=>q.flat(x,h,z,w,d,chalk,M.WHITELINE)
 line(0,0,.078,22.886)
 for(const s of both){
  line(3.703,s*11.401,7.457,.078)
  line(5.899,s*6.64,3.047,.078)
 }
 line(4.403,0,.074,13.353)
 if(!l)return
 q.pole(1.747,0,h,.002,.113,chalk,M.WHITELINE,.11,9,'end')
 for(let i=0;i<20;i++){
  const v=pi*(i+.5)/20
  q.sub(-2.454*sin(v),2.454*cos(v),-v).flat(0,h,0,.394,.058,chalk,M.WHITELINE)
 }
}
function sports(f,l,g){
 const goal=f.sub(119.663,1109.598,-pi/2,.015)
 soccerGoal(goal,l,g)
 if(g)return
 fadedBox(f.sub(102.939,1108.047,.409),l)
 fadedBox(f.sub(58.594,1086.315,pi+.419),l)
 const q=f.sub(60.318,1116.696,-.794)
 q.flat(0,soil+.004,0,.602,.135,0xefe3c8,M.CONCRETE)
 if(l){
  const mound=arc(60.318,1116.696,2.436,2.436,0,TAU,42)
  for(let i=1;i<mound.length;i++){
   const a=segment(f.b,...mound[i-1],...mound[i])
   a.flat(0,soil+.004,0,a.len+.008,.071,0xccbda0,M.MATTE)
  }
  const h=f.sub(50.871,1124.961,.791)
  h.flat(0,.143,0,.432,.226,0xe6dbca,M.MATTE)
  f.b.tri(h.p(-.216,.143,.112),h.p(0,.143,.328),h.p(.216,.143,.112),0xe6dbca,M.MATTE)
  for(const sign of both){
   const p=h.sub(.561*sign,.128)
   p.flat(0,.144,.907,.781,.048,0xd7c7a6,M.MATTE)
   p.flat(.387*sign,.144,0,.054,1.859,0xd7c7a6,M.MATTE)
  }
 }
}
function field(b,l,g){
 const f=new Frame(b)
 if(!g){
  b.poly([play],turf,grass,M.GRASS)
  b.poly([stand],.131,grass,M.GRASS)
  b.poly([diamond],soil,earth,M.SOIL)
  b.poly([well],soil,0x846348,M.SOIL)
  b.poly([way],fire,0x847e74,M.ROAD)
  for(const p of walks)b.poly([p],walk,ash,M.CONCRETE)
  edging.draw(b)
  const R=rng(1674)
  for(let j=0;j<35;j++){
   const x=R.b(100.046,114.05)
   bush(f,x,.134,R.b(1134.272,1135.501),R.b(.42,.862),R.b(.456,1.053),
    R.pick(greens),R,l,j%9?0:0xdec0a1)
  }
 }else g.rect(f,107.097,1134.856,14.056,1.396)
 sports(f,l,g)
 fence(f,l,g)
 backstop(f,l,g)
}
export function spiekerField(b,_,l){field(b,l,null)}
export function fieldWalls(g){field(null,0,g)}
