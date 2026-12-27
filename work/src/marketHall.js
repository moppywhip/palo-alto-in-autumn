// Timber hall and glazed entrance, 855 El Camino Real, suite 140.
// Store coordinates follow the village grid. Heights are above the lot datum.
import {M,cos,sin,pi,round,max,min,abs,rng,tint} from './palette.js'
import {edge,Frame} from './mesh.js'
import {village,villagePolygon} from './villagePlan.js'
import {frontEdge,marketShape,shopLevel,shopDoors,storeView,posts} from './groceryPlan.js'
import {slope,pitched} from './clay.js'
import {sign,pic,textFit} from './atlas.js'
import {glazing} from './display.js'

const cedar=0x685443,redwood=0x694735,aspen=0x937d65,trim=0x434338,sash=0x505541,
      sand=0xa6957b,oak=0x8c5b32,milk=0xffebc2,iron=0x34312b,brass=0xbd9658,red=0xde2523,gray=0x70695e
// Back and sides of the hall have raised vertical battens.
function boards(f,w,b,t,c,l,step=.287){
 const y=(t+b)/2,h=t-b
 f.box(0,y,-.053,w,h,.144,c,M.PLANK,15)
 if(!l)return
 let N=round(w/step)
 for(let j=0;j<N;j++){
  const u=((j+.5)/N-.5)*w
  f.box(u,y,.038,.039,h,.052,tint(c,1.117+.087*sin(j*51)),M.PLANK,31)
  if(l===2&&j%2===0)f.box(u-.018,y,.065,.012,h,.011,tint(c,1.28),M.PLANK,31)
 }
}
function inset(f,x,b,t,w,n,l,clear=false){
 if(clear){
  const j=f.b.vi
  glazing(f,x,w,b,t,n,sash,l,-.014,b+(t-b)*.749,.092,.471)
  for(let i=j;i<f.b.vi;i++)if(f.b.n[4*i+3]===78)f.b.c[4*i+1]=255
 }else{
  f.front(x,(b+t)*.5,-.064,w,t-b,0x526765,M.GLASS)
  for(let i=0;i<=n;i++)f.box(x+w*(i/n-.5),(b+t)/2,-.046,.104,t-b,.136,trim,M.PLANK)
 }
}
// A double slider moves out of the way of a straight path into the
// produce section. The writing is on the stationary header and rail.
function slider(q,x,a,l){
 let u=q.sub(x,0),r=1.038,w=4.164,h=2.38
 u.box(0,.017,0,w,.046,.337,gray,M.METAL)
 u.box(0,h+.055,.018,w+.046,.175,.285,trim,M.METAL)
 u.box(0,h+.131,.094,.28,.071,.238,iron,M.METAL)
 u.box(0,h+.134,.213,.092,.021,.017,0x74dd6b,M.GLOW)
 for(let s of [-1,1]){
  let p=s*r*1.496
  inset(u,p,.037,h-.041,r-.027,1,l,true)
  u.box(p,.154,.034,r,.199,.123,sash,M.METAL)
  u.box(p,1.091,0,r,.059,.164,sash,M.METAL)
  u.box(s*r*2,h/2,0,.117,h,.241,sash,M.METAL)
  u.disk(p,1.494,.063,.099,.099,0xe3be4d,M.STONE,12)
  if(l)sign(u,p,1.499,.065,.173,.076,'CAUTION',iron,'Narrow',660,0)
  let first=q.b.vi
  let v=u.sub(s*r/2,.114)
  inset(v,0,.087,h-.082,r-.018,1,l,true)
  v.box(0,.14,0,r-.017,.219,.084,trim,M.METAL)
  v.box(0,1.031,0,r-.014,.133,.103,sash,M.METAL)
  v.box(0,h-.097,0,r-.019,.102,.091,sash,M.METAL)
  v.box(0,1.031,.053,r-.029,.035,.005,0xbaa866,M.METAL,31)
  v.box(-s*(r*.5-.022),h*.5,0,.062,h-.083,.116,iron,M.METAL)
  // The automatic panels share their sensor and opposite travel.
  for(let k=first;k<q.b.vi;k++){
   q.b.v[k*5+3]=s*(10240+u.x);q.b.v[k*5+4]=10240+u.z
  }
 }
 let words=a?'ENTRANCE':'EXIT ONLY'
 sign(u,0,2.446,.167,1.492,.152,words,0xffe8ab,'Narrow',780,4,false,true)
 if(l){
  // Decals to either side of the opening, printed on the fixed panels.
  for(let s of [-1,1]){
   let x=s*1.57
   u.front(x,1.876,.059,.658,.237,0x482e20,M.PLANK)
   sign(u,x,1.878,.061,.603,.168,words,0xffedba,'Narrow',690,1)
  }
  u.box(0,.011,-1.076,3.937,.022,1.941,0x494139,M.FABRIC)
  for(let s of [-1,1])u.box(0,.021,-1.07+s*.901,3.916,.014,.041,0x78603d,M.FABRIC)
 }
}
function marquee(f,x,y,z,w,l){
 // Large raised red lettering with a narrow shadow behind each face.
 // Draw the wordmark as ordinary type and keep the backing open.
 const title='TRADER JOE’S',h=w*.132
 sign(f,x+.025,y-.034,z-.034,w,h,title,0x4c1d19,'Fraunces',800,0,false,true)
 sign(f,x,y,z,w,h,title,0xe11c1c,'Fraunces',800,0,true,true)
 if(!l)return
 const n=max(3,round(w/.738))
 for(let i=0;i<n;i++){
  const a=x+w*((i+.5)/n-.5)
  f.pipe([a,y+h*.819,0],[a,y+h*1.072,z+.551],.017,iron,M.METAL,.016,6)
  f.pole(a,z+.516,y+h*.967,.084,.089,iron,M.METAL,.049,8)
  f.pole(a,z+.516,y+h*.949,.022,.066,milk,M.GLOW,.072,8)
 }
}
function entrance(q,l){
 const f=q.sub(frontEdge,0,pi/2)
 f.box(75.92,3.608,-.083,19.99,.416,.288,cedar,M.PLANK)
 // Left window wall. The pottery and plant racks are outside this glass.
 f.box(70.055,.592,0,8.21,.855,.191,trim,M.PLANK)
 inset(f,70.058,1.013,3.603,8.215,6,l,true)
 for(let i=0;i<6;i++)boards(f.sub(66.642+i*1.366,.109),1.342,.31,.891,sash,l)
 const m=f.sub(0,0,0,shopLevel)
 for(let [i,z] of shopDoors.entries()){
  slider(m,z,!!i,l)
  inset(f,z,2.831,3.647,4.143,3,l,true)
 }
 for(let [u,w] of [[74.166,.154],[78.484,.193],[82.896,.284]])f.box(u,1.992,.014,w,3.542,.306,cedar,M.PLANK)
 f.box(84.453,.641,0,2.866,.97,.204,trim,M.PLANK)
 inset(f,84.446,1.1,3.61,2.832,2,l,true)
 // Return beneath the red sign. The south-facing windows wrap onto the
 // tall elevation, with three recessed bands separated by oak transoms.
 const south=q.sub(257.68,85.89)
 inset(south,0,.967,3.47,4.133,3,l,true)
 south.box(0,.598,0,4.187,.751,.171,trim,M.PLANK)
 south.box(0,3.673,0,4.187,.417,.177,aspen,M.PLANK)
 const glass=q.sub(259.73,88.428,pi/2)
 inset(glass,0,.52,3.507,5.086,4,l,true)
 glass.box(0,.307,0,5.138,.448,.192,trim,M.PLANK)
 for(let x of [-2.46,2.46])glass.box(x,3.67,.071,.191,6.97,.24,cedar,M.PLANK)
 for(let j=0;j<3;j++){
  let y=3.596+j*1.031
  inset(glass,0,y,y+1.019,4.975,4,l)
  glass.box(0,y,.012,5.051,.169,.209,cedar,M.PLANK)
 }
 glass.box(0,6.72,-.011,5.086,.263,.171,cedar,M.PLANK)
 const S=q.sub(264.05,90.96)
 inset(S,0,.758,3.531,8.614,7,l,true)
 S.box(0,.519,0,8.65,.479,.184,cedar,M.PLANK)
 for(let j=0;j<3;j++){
  let y=3.587+j*1.036
  inset(S,-1.734,y,y+1.016,5.276,4,l)
  S.box(-1.728,y,.062,5.288,.202,.198,aspen,M.PLANK)
 }
 boards(S.sub(2.408,.024),3.869,3.492,6.698,cedar,l)
 marquee(S,2.009,4.21,.263,3.83,l)
 for(let i=0;i<=5;i++)S.box(-4.299+i*1.737,3.414,.113,.153,6.342,.361,cedar,M.PLANK)
 const z=83.725,span=14.62
 const g=q.sub(259.697,z,pi/2)
 boards(g.sub(-2.355,.017),span-4.71,3.412,6.772,cedar,l)
 g.b.tri(g.p(-7.326,6.711,0),g.p(7.31,6.711,0),g.p(0,8.505,0),cedar,M.PLANK)
 if(l){
  for(let j=-23;j<=23;j++){
   const a=j*.311,h=max(.04,1.797-abs(a)*.246)
   g.box(a,6.72+h*.5,.029,.032,h,.056,tint(cedar,1.23),M.PLANK)
  }
  for(let s of [-1,1])g.beam([0,8.386,.148],[s*7.381,6.632,.148],.239,.283,redwood,M.PLANK)
 }
 marquee(g,-2.334,5.941,.177,6.674,l)
}


function sides(q,l){
 for(let k=4;k<marketShape.length/2;k++){
  let e=edge(marketShape,k),v=q.sub(e.cx,e.cz,e.a),h=k===6?5.216:4.216
  boards(v,e.w,.169,h,cedar,l,k===6?.462:.368)
  v.box(0,.338,.044,e.w,.284,.233,0xa4947e,M.CONCRETE)
  v.box(0,h-.219,.124,e.w+.139,.257,.421,redwood,M.PLANK)
  if(k===5||k===9){
   const n=k===5?7:10
   for(let i=0;i<n;i++){
    let a=e.w*((i+.5)/n-.5)
    v.box(a,1.983,.071,.202,3.656,.281,aspen,M.PLANK)
    if(i%3===1){
     v.box(a+.296,3.4,.142,.261,.261,.411,iron,M.METAL)
     v.box(a+.296,3.262,.196,.244,.029,.258,0xffdea7,M.GLOW)
    }
   }
  }
  if(k===9)for(let a of [e.w/2-4.164,e.w/2-9.581]){
   v.box(a,1.914,.075,4.366,2.387,.132,redwood,M.PLANK)
   inset(v.sub(a,.229),0,.799,3.083,4.202,4,l)
  }
  if(k===8||k===6){
   v.box(0,1.908,.11,4.207,3.371,.197,gray,M.METAL)
   for(let j=0;j<16;j++)v.box(0,.387+j*.199,.203,4.151,.021,.128,trim,M.METAL)
   for(let x of [-2.477,2.477])v.pole(x,.769,.166,1.061,.081,0xe7b540,M.METAL)
  }
 }
}
function roof(q,l){
 const deep=0xab5940
 // Cross gable and raised southern ridgeline, then the lower shed roofs
 // returning along the north and west. Heights fitted to separate scans.
 pitched(q.sub(278.088,83.725,pi/2),14.62,36.79,6.806,8.561,l,deep,cedar,.321,1.118,false)
 boards(q.sub(278.073,76.432,pi),36.816,4.219,6.819,cedar,l,.434)
 boards(q.sub(282.23,91.018),28.616,4.284,6.812,cedar,l,.482)
 const end=q.sub(296.472,83.726,-pi/2)
 boards(end,14.617,3.138,6.81,cedar,l,.448)
 end.b.tri(end.p(-7.311,6.768,0),end.p(7.311,6.768,0),end.p(0,8.549,0),redwood,M.PLANK)
 const fascia=0x574434
 slope(q,254.295,64.907,259.895,64.907,4.021,5.182,21.482,-1,l,deep)
 const n=q.sub(254.31,64.879,pi/2)
 slope(n,0,-47.321,7.241,-47.321,4.013,5.598,42.23,-1,l,deep)
 n.box(3.916,4.616,-26.334,7.966,.123,42.37,cedar,M.ROOF)
 q.box(277.655,4.371,74.678,37.75,.17,5.338,0xa49786,M.ROOF)
 boards(q.sub(280.661,72.163),41.874,4.282,5.548,cedar,l,.43)
 const s=q.sub(267.542,95.42,pi/2)
 slope(s,0,-29.964,-5.68,-29.964,4.043,5.354,29.966,1,l,deep)
 q.box(256.893,3.851,75.667,5.136,.224,21.424,cedar,M.PLANK)
 q.box(255.046,3.851,75.667,1.283,.386,21.414,cedar,M.PLANK)
 q.box(255.638,3.744,75.511,.208,.65,21.099,trim,M.PLANK)
 for(let [x,z,X,Z,y]of [[254.3,64.89,254.3,86.48,3.935],[254.29,64.935,301.73,64.935,3.936],[267.46,95.46,297.54,95.46,3.984]]){
  q.beam([x,y,z],[X,y,Z],.191,.123,fascia,M.PLANK)
  q.pipe([x,y-.032,z],[X,y-.032,Z],.089,trim,M.METAL,.089,6)
 }
 if(l){
  // Non-public mechanical court between the two ridges.
  for(let i=0;i<6;i++){
   let x=264+i*4.72
   q.box(x,4.959,74.568,3.573,1.042,2.023,0x939080,M.METAL)
   q.box(x,5.469,74.568,3.694,.093,2.117,0xbcb9af,M.METAL)
   for(let a of [-.899,.899])q.pole(x+a,74.568,5.512,.034,.687,iron,M.METAL,.677,12)
  }
 }
}
function room(q,l){
 const t=4.037,r=0x962c27,wall=0xe6ccb0
 q.b.poly([villagePolygon(marketShape)],shopLevel,0xb9956e,M.TERRAZZO)
 // Acoustic panels and thin joint rails at the exact shape of the
 // single-storey sales floor, including the two steps in the south wall.
 for(let [u,v,U,V] of [[255.626,66.036,291.125,85.83],[259.783,85.83,291.125,90.921],[268.431,90.921,291.125,94.41]]){
  const x=(u+U)/2,z=(v+V)/2
  q.box(x,t+.056,z,U-u,.112,V-v,0xddd3be,M.STUCCO)
  if(!l)continue
  for(let b=u+.042;b<U;b+=1.224)q.box(b,t-.009,z,.016,.017,V-v,0x908978,M.METAL,47)
  for(let a=v+.025;a<V;a+=.612)q.box(x,t-.01,a,U-u,.018,.016,0x9e9989,M.METAL,47)
  for(let b=u+.652;b<U-.601;b+=3.672)for(let a=v+.937;a<V-.31;a+=3.06){
   q.box(b,t-.032,a,1.209,.069,.594,0x9e9d99,M.METAL,47)
   q.box(b,t-.069,a,1.139,.026,.519,0xfff9df,M.GLOW,47)
   if(l===2)for(let d of [-1,1])q.box(b,t-.089,a+d*.124,1.129,.008,.009,0xdbd4cd,M.METAL,47)
  }
 }
 for(let j=4;j<marketShape.length/2;j++){
  const e=edge(marketShape,j),v=q.sub(e.cx,e.cz,e.a)
  v.box(0,2.152,-.109,e.w,3.919,.081,wall,M.STUCCO)
  v.box(0,3.492,-.179,e.w,.076,.086,oak,M.PLANK)
 }
 q.box(291.07,2.121,80.239,.18,3.88,28.45,wall,M.STUCCO)
 for(let z of [74.641,78.033,86.993]){
  let x=z>85?275.375:273.442,w=z>85?31.299:35.284
  q.box(x,t-.161,z,w,.349,.224,r,M.METAL)
  q.box(x,t-.33,z,w,.058,.299,tint(r,.78),M.METAL)
 }
 for(let [x,z]of posts){
  q.box(x,2.15,z,.203,3.916,.201,r,M.METAL)
  q.box(x,.601,z,.274,.607,.274,gray,M.METAL)
  q.box(x,3.603,z,.326,.095,.312,0xf3ead9,M.PLANK)
 }
}
export function marketHall(b,l){
 let q=village(b)
 entrance(q,l)
 sides(q,l)
 roof(q,l)
 room(q,l)
}

