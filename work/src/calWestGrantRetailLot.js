// The 2675 lot has two one-way curb cuts on Grant and a narrow return
// by Sheridan. Angled stalls run around two small planted islands.
// The cross aisle remains open from the 469 Grant carport.
import {M,pi,cos,sin,rng} from './palette.js'
import {cal} from './calBirchPlan.js'
import {sign} from './atlas.js'
import {site,guard} from './calBirchJoinery.js'
import {yard} from './calGrantSouthPaving.js'
import {bush,tuft} from './garden.js'
import {flax,curb} from './calBirchGardens.js'
import {pit} from './calWestGrantPlaza.js'
import {fleet,fireplug} from './calWestGrantParking.js'
import {markedBay} from './calWestGrantLinkParking.js'

const road=.135,walk=.155,stone=0xbeb5a2,steel=0x857f73,paint=0xf0ead9
const paving=[
 [[-178.532,209.253,-145.067,209.252,-145.382,232.251,-145.383,246.877,-145.233,257.883,
 -145.601,279.643,-149.443,285.32,-149.611,295.476,-151.318,297.722,-151.277,299.846,
 -158.609,299.846,-158.848,296.361,-160.853,295.717,-161.393,260.286,-178.781,260.395],road,0x696560,M.ROAD],
 [[-178.924,258.621,-160.078,258.871,-160.078,262.143,-158.679,262.253,-158.813,297.63,
 -159.828,297.543,-159.867,298.523,-179.255,298.463,-179.21,262.083,-178.923,262.081],
 walk,0xb3a795,M.CONCRETE],
 [[-167.114,208.172,-160.065,208.172,-160.056,211.842,-167.122,211.867],.147,0xb5aa9b,M.CONCRETE],
 [[-154.723,208.178,-147.592,208.178,-147.56,212.377,-154.718,212.377],.146,0xb9ad98,M.CONCRETE]
]
const rows=[
 [-166.548,218.411,4,.504,3.081],
 [-161.275,220.866,4,.504+pi,3.081],
 [-166.572,232.384,4,.505,3.081],
 [-161.308,238.262,3,.505+pi,3.081],
 [-151.681,220.713,4,-.524,3.116],
 [-151.731,239.037,4,-.524,3.116],
 [-166.738,255.041,2,1.091,3.103],
 [-151.875,279.262,3,-.669,3.568]
]
// Fixed independent placements avoid changing any other occupied stall
// when adding or removing a parked vehicle in this lot.
const cars=[
 [0,0,3,0xbfc1bf],[0,2,0,0x333e43],
 [1,0,4,0x38536d],[1,1,0,0x8d2c28],[1,2,2,0xe9e3d6],
 [2,0,1,0xc8c5bd],[2,1,3,0xf3eee7],[2,3,10,0x232424],
 [3,2,8,0x666b67],[4,1,1,0x252c32],
 [5,1,0,0xefebe3],[5,3,6,0x93958e],[6,1,1,0x9faba9],
 [7,0,2,0x304355],[7,2,0,0x424746]
]
function center(i,j){
 const [x,z,n,a,d]=rows[i]
 return [x+(i===6?j*d:0),z+(i===6?0:j*d),a]
}
const parked=fleet(cars.map(([i,j,k,c])=>[...center(i,j),k,c,road]))
function lot(f,l,g){
 if(g)parked.occupy(g)
 for(let [i,[x,z,n,a,d]]of rows.entries()){
  for(let j=0;j<=n;j++){
   const h=i===6?x+d*(j-.5):x,k=i===6?z:z+d*(j-.5)
   if(!g)f.sub(h,k,a,road).flat(0,.005,0,i===6?5.342:5.654,.076,paint,M.MATTE)
   if(j===n)continue
   const b=f.sub(...center(i,j),road)
   if(g)g.rect(b,1.791,0,.166,1.553)
   else{
    b.box(1.791,.046,0,.171,.09,1.553,stone,M.CONCRETE,31)
    if(l)for(let s of [-.552,.552])b.flat(1.791,.093,s,.122,.064,0xcfaa35,M.MATTE)
   }
  }
 }
}

function islands(f,l,g){
 const r=rng(2675)
 // A long spine of rounded evergreens encloses the north and east
 // edges. Open patches under the plane trees expose dark bark mulch.
 for(let [j,v]of [
  [-157.73,209.95],[-164.77,215.76],[-161.493,233.989],[-163.479,248.226]
 ].entries()){
  const [x,z]=v
  const p=f.sub(x,z,j===1?.349:j===2?.498:.009)
  const w=j===0?2.03:j===1?1.31:2.417,d=j===0?1.22:j===1?1.512:1.331
  const outline=[-w,-.674*d,-.66*w,-d,.679*w,-d,w,-.545*d,w,.73*d,.7*w,d,-.742*w,d,-w,.625*d]
  curb(p,g,outline,road)
  if(g)continue
  for(let i=0;i<5;i++){
   const a=(i-2)*w*.34
   if(j===1||j===0&&i<3)tuft(p,a,.255,r.b(-.69,.61),.239,.283,0x797d44,r)
   else bush(p,a,.263,r.b(-.446,.317),r.b(.389,.569),r.b(.341,.682),r.pick([0x496524,0x686e31,0x606335]),r,l?1:0)
  }
 }
}

function pole(f,l,g){
 const lamp=f.sub(-178.155,240.692,-pi/2)
 const permit=f.sub(-181.352,234.713,pi/2-.089)
 const hydrant=f.sub(-176.072,300.414,.112,.134)
 if(g){
  g.post(lamp,0,0,.093)
  g.post(permit,0,0,.047)
  g.post(hydrant,0,0,.198)
  return
 }
 const iron=0x3c3831,green=0x236347
 lamp.box(0,2.694,0,.113,5.139,.117,iron,M.METAL)
 lamp.box(0,.251,0,.235,.269,.246,steel,M.METAL,31)
 lamp.box(0,5.095,.469,.085,.072,.941,iron,M.METAL)
 lamp.box(0,5.068,.949,.328,.137,.717,iron,M.METAL)
 lamp.box(0,5.005,.951,.283,.054,.648,0xffe6c1,M.GLOW,47)
 permit.pole(0,0,.103,2.679,.033,steel,M.METAL,.032,8)
 permit.box(0,2.482,.048,.393,.549,.028,0x918b7c,M.METAL)
 permit.front(0,2.481,.065,.391,.544,green,M.METAL)
 permit.front(0,2.478,.069,.368,.519,paint,M.METAL)
 permit.front(0,2.665,.074,.36,.139,green,M.METAL)
 sign(permit,0,2.66,.081,.326,.087,'2 HOUR',paint,'Sans',765,2)
 sign(permit,0,2.511,.081,.32,.083,'PARKING',green,'Sans',700,1)
 if(l){
  sign(permit,0,2.358,.082,.323,.068,'8 AM – 5 PM',green,'Sans',677,1)
  permit.front(0,2.276,.086,.246,.015,green,M.MATTE)
  for(let t of [2.719,2.241])permit.disk(0,t,.084,.006,.006,steel,M.METAL,6)
 }
 fireplug(hydrant,l)
}
function accessible(f,l,g){
 const p=f.sub(-173.948,255.209,0,road)
 if(g){
  g.rect(p,0,1.974,1.606,.164)
  g.post(p,-1.471,2.873,.041)
  return
 }
 const blue=0x286b9e
 for(let x of [-1.613,1.613,3.514])p.flat(x,.006,0,.092,5.499,blue,M.MATTE)
 p.flat(.942,.006,2.801,5.228,.089,blue,M.MATTE)
 p.flat(0,.007,-1.514,1.113,1.071,blue,M.MATTE)
 for(let i=0;i<8;i++)p.sub(2.556,-2.227+.529*i,.614).flat(0,.008,0,2.193,.072,blue,M.MATTE)
 p.box(0,.047,1.974,1.617,.096,.171,stone,M.CONCRETE,31)
 markedBay(p.sub(0,-1.514,pi,.011))
 p.pole(-1.471,2.873,.002,1.936,.036,steel,M.METAL,.033,9)
 const q=p.sub(-1.47,2.819,pi)
 q.box(0,1.786,0,.366,.518,.024,blue,M.METAL)
 sign(q,0,1.849,.019,.279,.048,'RESERVED',paint,'Sans',700,1)
 sign(q,0,1.769,.019,.282,.058,'PARKING',paint,'Sans',700,1)
 if(l)q.front(0,1.639,.017,.301,.033,paint,M.MATTE)
}
function hedges(f,l,g){
 const r=rng(2676)
 // Bowed end of the low stucco wall behind the city trees.
 for(let [x,z,X,Z]of [[-177.994,210.675,-177.864,227.454],[-177.864,227.454,-177.662,228.47],
    [-177.662,228.47,-177.033,229.127],[-177.033,229.127,-175.934,229.547],[-175.934,229.547,-174.931,229.56],
    [-177.637,237.554,-177.651,250.998]]){
  if(g)guard(g,f,x,z,X,Z,.132)
  else{
   const p=f.sub((x+X)/2,(z+Z)/2,Math.atan2(Z-z,X-x))
   const length=Math.hypot(X-x,Z-z)
   p.box(0,.376,0,length,.519,.189,stone,M.STUCCO,15)
   p.box(0,.662,0,length-.054,.055,.22,0xcfc4b1,M.STONE,31)
  }
 }
 if(g){
  guard(g,f,-177.224,211.026,-167.921,211.074,.65)
  guard(g,f,-148.113,212.853,-148.178,232.317,.591)
  guard(g,f,-148.059,238.547,-148.138,251.543,.56)
  return
 }
 for(let [x,z,c,dx,dz]of [[-176.951,211.163,9,1.066,.017],[-148.14,212.904,17,.002,1.137],
    [-148.173,239.029,12,.003,1.159]]){
  for(let i=0;i<c;i++){
   bush(f,x+i*dx,.15,z+i*dz,r.b(.586,.851),r.b(.898,1.432),r.pick([0x55662e,0x455526,0x515a27]),r,l?1:0)
   if(l&&i%2)tuft(f,x-.675+i*dx,.141,z+i*dz,.314,.391,0x937438,r)
  }
 }
 // A short row of bollards keeps cars away from the pedestrian edge.
 for(let x of [-166.593,-162.846])f.pole(x,258.461,.126,.896,.074,0xd2a42a,M.METAL,.074,7)
}
function arrows(f,l,g){
 if(g){
  for(let x of [-166.593,-162.846])g.post(f,x,258.461,.076)
  return
 }
 for(let [x,z,a]of [[-163.215,211.832,.208],[-151.439,213.108,pi+.09],[-156.644,225.417,pi],
  [-171.443,242.178,0],[-159.511,251.064,-pi/2],[-155.377,295.092,pi]]){
  const p=f.sub(x,z,a,.15)
  p.flat(0,0,0,.131,1.154,paint,M.MATTE)
  p.b.tri(p.p(-.379,.001,.511),p.p(0,.001,1.114),p.p(.379,.001,.511),paint,M.MATTE)
 }
}

function backflow(f,l){
 const p=f.sub(-150.137,295.837,pi/2,.245)
 const red=0xbb3726,shade=0x892c22
 for(let s of [-1,1]){
  const x=.472*s
  p.pole(x,0,-.04,.69,.094,red,M.METAL,.093,9,false)
  for(let y of [.05,.396,.558])p.pole(x,0,y,.057,.122,shade,M.METAL,.127,10)
  p.ball(x,.647,0,.109,red,M.METAL,.103,.102,l?10:6)
  p.pipe([s*.309,.638,0],[s*.369,.638,0],.139,shade,M.METAL,.137,9)
  p.pole(s*.227,0,.678,.303,.029,red,M.METAL,.029,7,false)
  if(l)for(let j=0;j<10;j++){
   const t=i=>[.227*s+.119*cos(i*pi/5),.966,.119*sin(i*pi/5)]
   p.pipe(t(j),t(j+1),.016,red,M.METAL,.016,5,false)
  }
 }
 p.pipe([-.496,.644,0],[.496,.644,0],.096,red,M.METAL,.097,10)
 p.ball(0,.64,0,.158,shade,M.METAL,.144,.121,l?9:6)
 for(let x of [-1.047,1.047]){
  p.pole(x,0,-.046,.852,.052,0xdba42e,M.METAL,.052,8)
  for(let y of [.414,.589])p.pole(x,0,y,.062,.053,0x453a2b,M.METAL,.053,8)
 }
}
function transformer(f,l,g){
 const r=rng(450)
 const bed=[-150.762,298.206,-151.169,297.794,-151.224,290.718,-150.843,289.858,-146.139,288.291,
 -145.479,290.641,-145.233,295.422,-144.758,297.756,-145.131,298.332]
 curb(f,g,bed,.133)
 if(g){g.post(f,-150.834,297.284,.05);return}
 backflow(f,l)
 const q=f.sub(-148.656,297.28,-.023,.241)
 const green=0x819477
 q.box(0,.064,0,1.766,.162,1.233,stone,M.CONCRETE,31)
 q.box(0,.768,0,1.498,1.267,.967,green,M.METAL,31)
 for(let x of [-.36,.36]){
  q.box(x,.777,.49,.696,1.107,.026,0x8d9d7b,M.METAL,15)
  q.box(x*.194,.814,.524,.04,.137,.031,steel,M.METAL)
  if(l)for(let j=0;j<6;j++)q.front(x,.294+.023*j,.511,.453,.008,0x5c6d56,M.MATTE)
 }
 if(l){
  q.front(-.265,1.078,.508,.226,.094,paint,M.MATTE)
  for(let x of [-.697,.698])for(let y of [.43,1.104])q.pole(x,.513,y,.103,.014,steel,M.METAL,.014,6)
 }
 const t=f.sub(-150.834,297.284,-.155)
 t.pole(0,0,.202,2.273,.032,steel,M.METAL,.032,7)
 t.box(0,2.17,0,.332,.622,.039,paint,M.METAL)
 t.box(0,1.748,0,.273,.17,.046,0xffcd48,M.METAL)
 sign(t,0,2.245,.026,.286,.052,'PRIVATE',0x782d23,'Sans',700,3)
 sign(t,0,2.13,.026,.286,.052,'PARKING',0x782d23,'Sans',705,3)
 for(let j=0;j<7;j++){
  const x=-147.483+.328*j,z=297.405-(j%2)*.319
  bush(f,x,.241,z,.514,r.b(.48,.824),r.pick([0x4a6526,0x546729,0x59672d]),r,l?1:0)
 }
 if(l){
  for(let i=0;i<5;i++)flax(f.sub(0,0,0,.244),l,r,-150.028+i*.876,292.822+r.b(-.634,.836),.79,i===2)
  for(let j=0;j<9;j++)tuft(f,-150.685+j*.536,.244,294+r.b(-.58,.491),.117,.184,0x8b8b4b,r)
 }
}

function greenery(f,l,g){
 if(g)return
 const r=rng(43214)
 for(let [x,z] of [[-178.37,225.64],[-178.99,254.31],[-178.95,242.03],[-178.43,215.68],
  [-181.3,279.14],[-181.29,269.19],[-181.31,289.65]])pit(f.sub(x,z),l)
 f.flat(-163.049,.145,300.443,9.212,1.121,0x806044,M.SOIL)
 for(let i=0;i<8;i++)tuft(f,-163.084+r.b(-.546,.613),.147,300.416+r.b(-.212,.254),.185,.234,0x547844,r)
 // Clipped shrubs on the blind wall east of the Sheridan steps.
 f.flat(-165.69,.157,297.857,9.969,.846,0x705032,M.SOIL)
 for(let i=0;i<6;i++){
  const x=-169.831+i*1.616
  const h=i===5?.679:.841
  f.box(x,.157+h*.5,297.767,.621,h,.614,r.pick([0x536628,0x506325,0x657437]),M.SHRUB,31)
  if(l)for(let j=0;j<5;j++)f.ball(x+r.b(-.242,.231),h+.068,297.763+r.b(-.227,.21),.141,0x667b3c,M.SHRUB,.132,.121,5)
 }
}
function landscape(f,l,g){
 lot(f,l,g)
 utility(f,l,g)
 pole(f,l,g)
 accessible(f,l,g)
 islands(f,l,g)
 hedges(f,l,g)
 arrows(f,l,g)
 transformer(f,l,g)
 greenery(f,l,g)
}
export function retailSite(building,foot){
 const ground=yard([...paving,...foot],(f,l,g)=>{
  landscape(f,l,g)
  building(f,l,g)
 })
 const site2675=site(43214,(b,r,l)=>ground.draw(cal(b),l),ground.block,ground.grade,ground.extent)
 site2675.extra=parked.park
 return site2675
}
// A freestanding 4.4 x 6.6 m covered enclosure sits in the service aisle.
// Three solid walls and the gap on the long west side follow the scan.
function utility(f,l,g){
 const p=f.sub(-151.397,273.379,.0098)
 if(g){
  g.rect(p,0,0,4.212,6.413)
  return
 }
 const wall=0xaba093,cream=0xded7c6,steel=0x796d63
 p.box(0,1.412,0,4.153,2.593,6.317,wall,M.STUCCO,15)
 p.box(0,2.752,0,4.422,.258,6.591,cream,M.METAL,63)
 p.flat(0,2.888,0,4.323,6.464,0xdad6cf,M.ROOF)
 p.box(.011,2.797,-2.497,2.816,.326,.214,steel,M.METAL,63)
 const q=p.sub(-2.076,0,pi/2)
 for(let j=0;j<4;j++){
  const x=(j-1.5)*1.362
  q.box(x,1.328,.052,1.334,2.178,.085,0x5f5d51,M.FLUTED_METAL,63)
  q.box(x,1.419,.102,1.325,.119,.048,steel,M.METAL)
  if(l){
   for(let h of [.329,2.328])q.box(x,h,.095,1.32,.067,.059,steel,M.METAL)
   const u=x+(j%2===0?.593:-.593)
   q.box(u,1.177,.137,.031,.247,.066,paint,M.METAL,63)
   for(let y of [.577,2.059])q.pole(2*x-u,.151,y,.105,.032,steel,M.METAL,.032,6)
  }
 }
 if(l){
  for(let j=0;j<8;j++)p.flat(0,2.892,-2.875+.816*j,4.227,.029,cream,M.METAL)
  for(let x of [-1.875,1.875])p.pole(x,3.231,.14,2.521,.049,cream,M.METAL,.05,7)
 }
}
