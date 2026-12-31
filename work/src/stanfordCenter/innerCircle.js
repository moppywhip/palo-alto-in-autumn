import {site,along,point} from '../stanfordMall/axis.js'
import {soffitLamp,slab} from '../stanfordMall/shopfront.js'
import {glazing} from '../display.js'
import {sign} from '../atlas.js'
import {urn,blades} from '../stanfordMall/flowers.js'
import {directory} from '../stanfordMall/directory.js'
import {streetItem} from '../stanfordMall/walk.js'
import {routeMap} from './travel.js'
import {lobby} from './circlePlan.js'
import {install} from './structures.js'
import {M,pi,sin,cos,rng} from '../palette.js'
import {slat} from '../stanfordMall/walk.js'
import {lined} from '../stanfordMall/pavers.js'

// Continue the El Camino sidewalk past the east leg of Building C and
// return round the cafe. The public entrance is at the end of the walk.
export function innerCircle(plan){
 const edge=[[9.23,-68],[8.819,-94.13],[8.775,-103.514],[8.552,-104.372],[7.641,-105.737],[6.313,-106.623],[4.827,-107.437]]
 plan.surface([[-67.664,-68],...edge,[-67.664,-107.437]],.146,M.AGGREGATE,0xc1b4a2)
 plan.rim(edge,.146,0,0x9b9084,M.CUT_STONE,false)
 lined(plan,[5.359,-68.034],[4.918,-98.622],6.198,.148)
 for(let i=1;i<edge.length;i++)slat(plan,edge[i-1],edge[i],.091,.156,0xa85243,M.CONCRETE)
 slat(plan,[5.446,-68.048],[4.989,-99.281],.084,.157,0x958376,M.CUT_STONE)
 arcade(plan)
 forecourt(plan)
}

const bronze=0x705741,peach=0xe4cfb7,stone=0xb8a084,plaster=0xece0ca
const iron=0x494743,grey=0x988778,lamp=0xffe2a4,milk=0xfff3de
const Z=-88.807,A=-59.626,B=-37.274,span=B-A
// A shallow arch is cut all the way through the cross beam. The two
// returns and the plaster intrados follow the same segmental curve.
function arch(f,level,H=4.442,end=false){
 const half=3.259,depth=end?.561:.211,n=level?24:12
 const p=t=>[(2*t-1)*half,3.602+.54*(1-(2*t-1)**2)]
 for(let j=0;j<n;j++){
  const a=p(j/n),b=p((j+1)/n)
  const lo=f.p(a[0],a[1],0),hi=f.p(b[0],b[1],0)
  const L=f.p(a[0],a[1],-depth),D=f.p(b[0],b[1],-depth)
  f.b.quad(lo,hi,f.p(b[0],H,0),f.p(a[0],H,0),peach,M.STUCCO)
  f.b.quad(D,L,f.p(a[0],H,-depth),f.p(b[0],H,-depth),stone,M.MATTE)
  f.b.quad(L,D,hi,lo,0xbf9980,M.MATTE)
  if(level)f.pipe([...a,.009],[...b,.009],end?.043:.022,bronze,M.METAL,end?.043:.022,7,false)
 }
 for(let s of [-1,1]){
  f.box(s*3.167,1.816,-depth/2,.183,3.632,depth,peach,M.MATTE)
  f.box(s*3.136,.247,-depth/2,.249,.494,depth+.018,stone,M.CUT_STONE)
 }
}
function returns(q,carry,l){
 const y=3.086,r=15.254,c=carry?0xd9b39c:plaster
 const openings=carry?[[2.021,6.873],[8.362,12.392]]:[[1.329,6.398],[9.063,13.186]]
 let i=0
 for(let [a,b]of [...openings,[r,r]]){
  if(a-i>.01){
   q.box((a+i)/2,2.159,-.095,a-i,4.315,.251,c,M.STUCCO)
   q.box((a+i)/2,.229,.021,a-i,.455,.121,stone,M.TRAVERTINE)
  }
  if(a===r)break
  glazing(q,(a+b)*.5,b-a,.506,y,3,carry?iron:bronze,l,-.133,2.647,.049,.247)
  q.box((a+b)*.5,.258,-.091,b-a,.517,.391,stone,M.CUT_STONE)
  q.box((a+b)*.5,.52,.018,b-a,.072,.232,peach,M.TRAVERTINE)
  q.box((a+b)*.5,3.704,-.093,b-a,1.281,.237,c,M.STUCCO)
  if(l)for(let j=0;j<3;j++)soffitLamp(q,a+(j+.5)*(b-a)/3,y,-.382,l,grey)
  i=b
 }
 const p=q.sub(carry?7.586:7.635,.093)
 if(carry){
  p.box(0,2.085,0,1.046,.936,.103,bronze,M.METAL)
  if(l)p.front(0,2.118,.061,.959,.617,plaster,M.POSTER,routeMap())
  if(l)sign(p,0,1.762,.068,.938,.105,'GOING IN STYLE',milk,'Serif',611,1)
 }else{
  p.box(0,2.26,.087,1.254,.839,.073,iron,M.METAL)
  if(l)for(let [i,t]of ['BACKCOUNTRY','GUEST SERVICES','PROSPECTACLES'].entries()){
   sign(p,-.091,2.484-i*.221,.135,.841,.098,t,milk,'Sans',584,3)
   for(let s of [-1,1])p.pipe([.486,2.48-i*.221,.143],[.418,2.48-i*.221+s*.053,.142],.009,milk,M.METAL,.01,5)
  }
 }
}
function passage(q,_,l){
 returns(q.sub(0,-3.269),true,l)
 returns(q.sub(15.254,3.27,pi),false,l)
 const H=4.262,T=7.982
 for(let [x,y,d]of [[7.272,4.083,.343],[15.253,4.059,.365]]){
  const f=q.sub(x,0,pi/2)
  arch(f,l)
  f.box(0,4.262,-.091,6.55,.175,d,0xcab292,M.STUCCO)
  f.pole(0,0,3.379,.639,.023,iron,M.METAL,.024,6)
  f.pole(0,0,3.219,.224,.188,bronze,M.METAL,.087,9)
  f.pole(0,0,2.977,.271,.124,lamp,M.GLOW,.121,10)
  f.pole(0,0,2.94,.044,.148,bronze,M.METAL,.154,10)
 }
 q.box(span/2,H+.271,0,span,.542,6.542,plaster,M.MATTE)
 q.box(span/2,7.224,0,span,.185,6.542,grey,M.ROOF)
 arch(q.sub(-.021,0,pi/2),l,T,true)
 arch(q.sub(span+.021,0,-pi/2),l,T,true)
 for(let i=0;i<10;i++)for(let s of [-1,1])soffitLamp(q,.861+(span-1.804)*i/9,H,s*1.785,l,grey)
 let wall=q.sub(-.043,0,pi/2)
 wall.box(0,T,-.106,6.594,.093,.338,grey,M.METAL)
 for(let i=-2;i<3;i++){
  wall.box(i*1.058,6.091,-.004,.981,1.799,.089,bronze,M.METAL)
  wall.box(i*1.058,6.091,.048,.892,1.68,.042,0x6b6d69,M.GLASS)
 }
 wall.box(0,5.103,.021,5.652,.141,.342,plaster,M.CUT_STONE)
 if(l){
  const f=q.sub(1.789,0,pi/2)
  f.box(0,3.479,0,3.884,.459,.086,iron,M.METAL)
  sign(f,0,3.478,.047,3.411,.194,'INNER CIRCLE',milk,'Sans',548,8)
 }
}
function welcome(f,w,l){
 // The inward-facing desk at 610. Only the front lobby beyond the
 // pedestrian court is visible, behind its glazed doors.
 f.box(0,.039,-1.924,w,.076,3.674,stone,M.CUT_STONE)
 f.box(0,3.611,-1.822,w,.192,3.673,plaster,M.MATTE)
 f.box(0,2.061,-3.548,w,4.122,.164,stone,M.TRAVERTINE)
 f.box(0,5.741,-.183,w,4.271,.361,peach,M.STUCCO)
 for(let s of [-1,1]){
  let x=s*(w*.5-.482),n=w*.5-.586
  f.box(s*n,1.825,-.074,1.182,3.65,.273,peach,M.STUCCO)
  f.box(s*n,.234,.051,1.255,.468,.193,stone,M.TRAVERTINE)
  f.box(s*(w*.5-1.131),1.807,-1.782,.179,3.614,3.558,plaster,M.MATTE)
  f.box(x,2.334,.183,.132,.459,.097,bronze,M.METAL)
  f.box(x,2.336,.247,.077,.271,.057,lamp,M.GLOW)
  soffitLamp(f,s*.873,3.501,-1.607,l)
 }
 glazing(f,0,w-2.281,0,3.457,4,iron,l,-.146,2.618,.054,.212)
 f.box(0,.136,-.141,w-2.254,.271,.091,iron,M.METAL)
 f.box(0,.576,-2.361,3.257,1.014,.769,0x885034,M.MAPLE)
 f.box(0,1.087,-2.36,3.278,.074,.796,plaster,M.TRAVERTINE)
 f.box(.668,1.325,-2.373,.489,.357,.052,iron,M.METAL)
 for(let s of [-1,1])f.box(s*.139,1.22,-.023,.039,.675,.082,bronze,M.METAL)
 if(l){
  sign(f,0,3.983,.016,3.831,.294,'GUEST SERVICES',iron,'Sans',615,7)
  sign(f,0,2.378,-3.453,2.323,.316,'STANFORD',milk,'Serif',507,4)
 }
}
function arcade(plan){
 const q=site(null,.146)
 install(plan,q.sub(A,Z),passage,null,23.412)
 const e=along(q,lobby[0],lobby[1])
 install(plan,e,welcome,e.len,6.741)
 plan.envelope(lobby,'#c2ad99')
 plan.nav.push(g=>{
  for(let i=0;i<lobby.length;i++)g.wall(...point(q,...lobby[i]),...point(q,...lobby[(i+1)%lobby.length]),.138)
 })
 plan.add(-34.075,-99.676,9.488,(b,k,l)=>{
  const f=site(b,.147)
  slab(f,lobby,7.181,.199,0x9f998d,M.ROOF)
  for(let i=1;i<4;i++){
   const t=along(f,lobby[i],lobby[(i+1)%lobby.length])
   t.box(0,3.956,-.123,t.len,7.917,.231,stone,M.STUCCO)
  }
 })
 for(let x of [-59.338,-52.354,-44.373,-37.558]){
  for(let s of [-1,1])plan.nav.push(g=>g.rect(q,x,Z+3.148*s,.47,.215))
  plan.light(x,Z,4.738,.874)
 }
 // Meet the angled paving on London Plane at its eastern joint.
 lined(plan,[A+.539,Z],[B-.012,Z],6.485,.149)
 for(let s of [-1,1]){
  slat(plan,[A,Z+s*2.295],[B,Z+s*2.295],.119,.158,0x998267,M.TRAVERTINE)
  slat(plan,[A,Z+s*2.126],[B,Z+s*2.126],.057,.156,0xb19177,M.TRAVERTINE)
 }
 // Radial jointing and tinted bands follow the octagonal patio.
 const fore=[[-37.26,-92.05],[-31.281,-94.252],[-25.352,-92.402],[-25.92,-84.228],[-31.281,-83.204],[-37.26,-85.573]]
 plan.surface(fore,.152,M.TRAVERTINE,0xc4af94,2,3.384)
 const x=-31.341,z=-88.683
 plan.add(x,z,7.461,(b,t,l)=>{
  const f=site(b,.153).sub(x,z)
  for(let i=0;i<40;i++){
   const a=i*pi/20,A=a+pi/20
   const V=(n,r)=>f.p(cos(n)*r,.003,sin(n)*r)
   for(let [r,R,c]of [[1.136,1.208,bronze],[3.431,3.534,stone],[3.578,3.61,bronze]]){
    b.quad(V(a,r),V(A,r),V(A,R),V(a,R),c,M.TRAVERTINE)
   }
  }
 },null)
 for(let [x,z,k,j]of [[-59.267,-91.082,3,1.153],[-58.519,-91.124,4,.716],[-58.963,-86.52,4,.942],[-58.184,-86.329,2,.781],
   [-45.636,-91.327,2,.811],[-37.863,-91.455,3,.76],[-32.031,-93.418,3,.991],[-31.07,-93.097,4,.812],[-28.208,-85.176,5,.801]]){
  const r=q.sub(x,z)
  install(plan,r,(p,t,l)=>urn(p,0,0,0,l,k,j,0xd3b882),null,1.448)
  plan.nav.push(g=>g.post(r,0,0,.527*j))
 }
 plan.stroll(-59.346,Z-.579,-33.145,Z-.591,.275,12.646)
 plan.stroll(-31.861,Z+.572,-58.623,Z+.461,.227,13.188)
 for(let [x,z,a,k]of [[-38.791,-90.144,-1.397,24],[-53.523,-87.144,1.545,27],[-31.822,-90.968,-1.403,31],
   [-49.23,-86.718,-2.919,34],[-50.119,-86.366,-1.44,23]])plan.stand(q.sub(x,z,a),k)
}
function forecourt(plan){
 for(let [x,z,k,h,d,a]of [[7.42,-72.35,10,8.774,3.2,.178],[7.161,-94.729,14,9.247,3.5,.231],[6.79,-101.341,15,7.854,2.631,.155]]){
  plan.tree(x,z,k,h,d,a)
  const q=site(null,.15).sub(x,z,0)
  install(plan,q,(f,v,l)=>{
   f.box(0,.024,0,1.736,.038,2.308,0x654937,M.SOIL)
   const R=rng(k)
   for(let i=0;i<13;i++)blades(f,R.b(-.679,.68),.044,R.b(-.939,.934),.216,R.b(.287,.564),0x767044,R,l?7:3)
  },null,1.825)
 }
 directory(plan,7.417,-86.327,-.277,.151)
 streetItem(plan,7.279,-80.921,pi,'bin',0,.153)
 streetItem(plan,6.552,-97.639,pi,'light',0,.149)
 const q=site(null,.149)
 for(let [x,z,a,k]of [[3.046,-91.384,-2.899,24],[3.917,-87.249,2.963,22],[3.592,-86.279,-2.65,35],
  [3.915,-78.395,-2.692,30],[3.126,-72.781,2.976,29],[3.878,-102.431,-2.314,37],[5.646,-105.033,.647,26]])plan.stand(q.sub(x,z,a),k)
 plan.stroll(5.631,-69.621,5.202,-101.642,.254,14.129)
 plan.stroll(4.287,-101.739,4.738,-69.863,.313,15.902)
}
