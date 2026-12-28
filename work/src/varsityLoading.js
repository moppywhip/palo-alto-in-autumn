// Service side of the five smaller premises from 436 through 452.
// County ortho and the roof point cloud show two long cambered roofs,
// paired rows of light boxes, a square bank of fans and relief vents.
import {M,pi,TAU,cos,sin,tint,rng} from './palette.js'
import {Frame} from './mesh.js'
import {silver,iron} from './millwork.js'
import {sign} from './atlas.js'
import {east} from './university432Plan.js'

const clay=0xad6441,plaster=0xead8b9,ochre=0xc49669,brown=0x704930
const red=0xa04334,smoke=0x645f54,steel=0xc2bcb1,teal=0x405148
const metal=M.METAL,sides=[-1,1]
const z=36.033,Z=11.727,end=431.091
const w=end-east
// Both roofs descend slightly toward the rear gutter. This profile is
// sampled in the same coordinates as the adjacent building at 428.
const section=[
 [east,5.642],[406.427,5.731],[407.724,6.118],[409.709,6.753],[410.954,6.901],
 [412.028,6.792],[413.381,6.422],[414.91,5.972],[416.295,5.636],[417.459,5.649],
 [418.929,6.019],[420.836,6.341],[422.526,6.202],[424.204,5.79],[425.38,5.531],
 [426.612,5.656],[427.638,5.955],[428.237,6.015],[429.093,5.892],[430.35,5.571],[end,5.52]
]
function roofs(b,l){
 const r=rng(435443),a=15.841
 for(let i=0;i<section.length-1;i++){
  const [x,y]=section[i],[X,Y]=section[i+1]
  b.quad([x,y,z],[X,Y,z],[X,Y+.221,a],[x,y+.221,a],tint(0xaaa296,r.b(.963,1.014)),M.ROOF)
  b.quad([x,5.198,z],[X,5.198,z],[X,Y,z],[x,y,z],plaster,M.STUCCO)
  b.quad([X,5.182,a],[x,5.182,a],[x,y+.221,a],[X,Y+.221,a],plaster,M.STUCCO)
  const p=new Frame(b)
  p.beam([x,y,z],[X,Y,z],.092,.231,0xa67952,metal)
 }
 const q=new Frame(b)
 for(let [x,X,y,Y]of [[411.681,416.824,6.37,7.33],[416.837,425.261,6.061,7.066],[425.279,end,5.553,6.553]]){
  const d=13.476
  b.quad([x,y,16.941],[X,y,16.941],[X,Y,d],[x,Y,d],clay,M.TILE)
  for(let [u,s]of [[x,-1],[X,1]]){
   b.tri([u,y,Z],[u,Y,d],[u,y,16.941],ochre,M.STUCCO,[s,0,0])
   b.quad([u,5.169,Z],[u,5.169,16.941],[u,y,16.941],[u,y,Z],plaster,M.STUCCO,[s,0,0])
  }
  if(l)for(let u=x+.079;u<X;u+=.218)q.pipe([u,y,16.991],[u,Y,d],.064,tint(clay,r.b(.822,1.137)),M.STUCCO,.073,7)
 }
 // Deeper gable, running perpendicular to the three tiled ranges.
 const xs=[east,east+3.1225,east+6.245],ys=[7.161,8.333,7.161]
 for(let i=0;i<2;i++){
  const [u,U]=xs.slice(i),[y,Y]=ys.slice(i)
  b.quad([u,y,16.946],[U,Y,16.946],[U,Y,14.417],[u,y,14.417],clay,M.TILE)
  b.quad([u,5.361,16.946],[U,5.361,16.946],[U,Y,16.946],[u,y,16.946],plaster,M.STUCCO)
  if(l)for(let j=0;j<17;j++){
   let a=(j+.38)/17
   q.pipe([u+(U-u)*a,y+(Y-y)*a,14.466],[u+(U-u)*a,y+(Y-y)*a,16.967],.057,tint(clay,r.b(.77,1.101)),M.STUCCO,.06,7)
  }
 }
 q.pipe([xs[1],8.366,14.465],[xs[1],8.366,16.973],.113,clay,M.TILE,.116,9)
 new Frame(b,xs[2],14.321,-pi/2).front(0,6.245,0,5.233,1.841,plaster,M.STUCCO)
 new Frame(b,end,(Z+z)/2,-pi/2).front(0,2.983,0,z-Z,6.123,plaster,M.STUCCO)
 // Keep the west party wall a few mm clear of 428 when both draw.
 new Frame(b,east+.012,(Z+z)/2,pi/2).front(0,3.458,0,z-Z,7.364,plaster,M.STUCCO)
}
function lantern(q,l,w,d){
 q.box(0,-.462,0,w,1.121,d,0xb8af9f,metal,31)
 q.box(0,.114,0,w+.082,.062,d+.096,steel,metal)
 const over=w*.5+.032
 for(let s of sides){
  const X=s*over,Y=.146,z=d*.5
  q.b.quad(q.p(0,.217,z),q.p(X,Y,z),q.p(X,Y,-z),q.p(0,.217,-z),0xd6d8d5,M.GLASS,[s*.051,.998,0])
  if(l)for(let t of [-z,0,z])q.beam([0,.224,t],[X,Y,t],.024,.041,silver,metal)
 }
 q.box(0,.224,0,.046,.018,d+.099,0x989690,metal,13)
}
function fan(q,l,w){
 q.box(0,-.374,0,w,1.033,w,0x8c8c82,metal,31)
 q.box(0,.155,0,w+.039,.052,w+.067,steel,metal)
 q.pole(0,0,.181,.062,w*.418,smoke,metal,w*.411,12)
 if(!l)return
 q.pole(0,0,.24,.026,w*.363,iron,metal,w*.366,13)
 for(let j=0;j<5;j++){
  const a=j*TAU/5
  q.beam([0,.276,0],[w*.408*cos(a),.276,w*.408*sin(a)],.013,.02,silver,metal)
 }
 q.pole(0,0,.273,.019,w*.088,smoke,metal,w*.086,8)
}
function roofFittings(b,l){
 const sizes=[[408.441,6.872,3.684],[414.403,6.656,2.894],[418.177,6.231,2.138],[422.549,6.33,2.074],[427.85,6.457,1.771]]
 for(let [x,y,w]of sizes)for(let [j,d]of [18.702,25.99].entries())lantern(new Frame(b,x,d,0,y-.066*j),l,w,2.041)
 const pair=(x,z,y,w)=>fan(new Frame(b,x,z,0,y),l,w)
 for(let s of sides)for(let d of sides)pair(409.008+s*.796,22.887+d*.669,8.009,1.252)
 pair(427.391,20.869,7.121,1.263)
 pair(426.856,31.376,6.572,1.144)
 const q=new Frame(b)
 q.box(409.266,6.207,31.944,5.498,.822,3.616,0xbcafa0,metal,31)
 q.box(409.266,6.671,31.944,5.569,.107,3.723,0xd9d3c3,metal)
 if(!l)return
 for(let [x,z,y]of [[419.602,31.154,7.422],[428.381,28.29,7.346],[423.406,27.657,7.381],[411.907,34.11,7.016],[420.27,16.915,7.394],[414.291,29.495,7.296]]){
  q.pole(x,z,y-1.493,1.39,.117,smoke,metal,.121,8)
  q.pole(x,z,y-.137,.113,.194,silver,metal,.148,9)
 }
}
function hatch(q,l,i){
 const c=[0x775337,0x556153,0x634c3e,0x53574f,0x836346][i]
 q.box(0,1.348,.008,1.337,2.554,.14,brown,metal,29)
 q.box(0,1.31,.088,1.164,2.364,.067,c,metal,29)
 q.box(0,2.682,.094,1.497,.092,.329,ochre,M.LIMESTONE,29)
 if(!l)return
 q.front(0,2.118,.126,.434,.174,0x654437,metal)
 sign(q,0,2.121,.13,.382,.126,String(436+4*i),0xf1dfc1,'Sans',550,4)
 q.box(.486,1.116,.131,.058,.34,.031,silver,metal,29)
 q.box(.424,1.194,.18,.157,.031,.042,silver,metal)
 q.box(0,.199,.131,1.146,.115,.021,smoke,metal)
 for(let s of sides)q.box(-.571,1.402+.841*s,.143,.041,.193,.039,iron,metal)
 q.box(0,2.914,.11,.372,.241,.187,teal,metal)
 q.box(0,2.831,.184,.308,.089,.111,0xffe2b2,M.GLOW)
 if(l===2)for(let k=-3;k<=3;k++)q.box(.001,.646+.046*k,.132,.669,.019,.016,0x293b32,metal,29)
}
export function westService(b,l){
 roofs(b,l)
 roofFittings(b,l)
 const q=new Frame(b,east,z)
 q.front(w/2,2.521,0,w,5.354,plaster,M.STUCCO)
 q.box(w/2,.237,.011,w-.018,.411,.068,ochre,M.STUCCO,29)
 for(let [i,x]of [2.326,8.778,13.62,17.929,22.956].entries())hatch(q.sub(x,0),l,i)
 if(!l)return
 for(let x of [1.039,5.824,11.125,15.99,19.989,24.542]){
  const p=q.sub(x,0)
  p.pole(0,.085,.155,5.481,.056,tint(smoke,1+.111*cos(x)),metal,.06,8)
  p.pole(0,.094,.266,.428,.079,iron,metal,.076,8)
  for(let y of [.812,2.136,3.862,5.332])p.pole(0,.085,y,.044,.073,brown,metal,.073,7)
 }
 for(let y of [3.237,3.338])q.pipe([.154,y,.093],[w-.108,y,.093],.027,smoke,metal,.027,6)
 for(let [i,x]of [4.603,6.742,10.197,12.306,15.141,16.738,19.228,24.619].entries()){
  const y=i%3===1?3.964:1.777,c=i%3?0x777166:0xb0a593
  const p=q.sub(x,.068)
  p.box(0,y,.009,.69,.747,.153,c,metal,29)
  p.front(0,y,.089,.548,.619,0x423f36,metal)
  if(l===2)for(let j=0;j<8;j++)p.box(.007,y-.246+j*.068,.096,.477,.029,.027,0xaca38f,metal,13)
  if(i%3!==1)p.pipe([.056,y+.357,.074],[.056,3.323,.079],.018,smoke,metal,.018,6)
 }
 q.box(3.856,1.512,.053,.237,.523,.139,red,metal)
 q.front(3.856,1.587,.126,.114,.213,0xf1ddd4,M.MATTE)
}
