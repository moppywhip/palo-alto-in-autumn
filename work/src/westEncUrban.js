import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,atan2,hypot,abs,max,min,round,ceil,blend,tint,rng,cream,rail,coal,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {silver,iron,paper,bronze,door,pane,barnLamp,archBand} from './millwork.js'
import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'
import {bush,pots,tuft,bed} from './garden.js'
import {perimeter,grating,strip,cap} from './westJoinery.js'
import {village,villagePos,villageLocal,villagePolygon,villageAngle} from './villagePlan.js'
import {surface,drive,driverFoot,visit,curb,trace,streetBay,pointSign} from './westEncPlan.js'

// Twin wood warehouses at Urban Lane. They share equipment on a level
// strip along the valley between the gables. The first pitch changes
// again near the lane. Use the surveyed heights and the two different
// lease lines from the property plan. Do not put sample tenants here.
const x0=89.512,z0=-85.321,rot=-.01529,W=28.945,D=34.673,split=15.083
const Y=.181,x75=119.064,z75=-83.693,w75=15.135,d75=37.529
const f63=b=>village(b).sub(x0,z0,rot)
const f75=b=>village(b).sub(x75,z75,-.01397)
const charcoal=0x353837,grille=0x656460,steel=0x9b9e9b,alum=0xbbc0bc,silverBlue=0x839095
const rust=0x953831,oldRed=0x824131,wood=0x855b3d,cedar=0x9d7451,joist=0xb48358,timber=0xc59263
const siding=0x906b4e,channel=0x784b39,lip=0x654b36,fir=0xb7956e,smoke=0x424540
const mortar=0xbbb4a6,greige=0xd2c9b8,cement=0xbdb7ab,stone=0xd8cebf
const white=0xf6f3e9,ivory=0xece5d7,vinyl=0xe7e6e1,lemon=0xefcf5a
const blue=0x15385f,navy=0x232d51,jacket=0xeb782a,card=0xb79870,canvas=0xbda784
const roofskin=0xbeb9ae,gravel=0xb0a797,graphite=0x4e4c4a
const profiles=[[0,3.226],[4.289,3.794],[10.218,5.421],[15.047,4.264],[17.412,4.288],[22.985,5.561],[W,4.103]]
const threshold63=surface([87.964,-85.21,87.892,-86.16,118.839,-86.675,118.936,-82.118,87.87,-81.662],Y,0xc8bfb0)
const threshold75=surface([118.912,-84.13,134.615,-84.614,134.625,-82.46,118.929,-82.148],.172,0xc7bfb5)
const urbanLane=surface([85.024,-86.947,84.038,-120.839,85.982,-121.073,86.805,-86.933],.166,0xbdb4a6)
const service=surface([88.529,-120.117,134.674,-121.304,134.653,-123.012,86.902,-121.986],.153,0xbab2a6)
export const urbanGrade=(x,z)=>threshold63.at(x,z)??threshold75.at(x,z)??urbanLane.at(x,z)??service.at(x,z)
// The photographs and orthophoto show parallel parking along this
// block, broken at Urban Lane, the shutter and the clinic drop-off.
export const urbanCars=drive([
 [93.347,-80.519,pi-.011,1,0xeeebe0],[101.437,-80.648,pi-.02,0,0x30415a],
 [130.346,-81.128,pi-.015,6,0x9da8b1],[139.572,-81.291,pi-.022,4,0x2e353f],
 [156.92,-81.619,pi-.025,2,0xebebe8],[174.626,-81.899,pi-.006,0,0x882d27]
],0)
export function urbanFoot(g,r){
 if(r[0]!==51566&&r[0]!==51567)return false
 if(r[0]===51566){
  const f=f63(null)
  driverFoot(g,urbanCars)
  g.rect(f,W/2,-D/2,W,D,.093)
  g.rect(f,-.211,-2.286,.487,1.409)
  g.rect(f,-.172,-17.309,.416,3.317)
  g.rect(f,26.971,.174,1.024,.431)
  g.rect(f,15.913,.161,.847,.392)
 }else{
  const f=f75(null)
  g.rect(f,w75/2,-d75/2,w75,d75,.114)
  g.rect(f,14.416,.241,.922,.489)
  g.rect(f,5.283,.133,.458,.383)
 }
 return true
}
export function urbanGuests(dine,stand){
 const f=f63(null)
 stand(f.sub(5.218,.741,-1.621),28)
 stand(f.sub(14.287,1.491,-2.207),23)
}
function profile(x){
 for(let i=0;i<profiles.length-1;i++){
  const [a,b]=profiles[i],[c,d]=profiles[i+1]
  if(x<=c)return b+(x-a)*(d-b)/(c-a)
 }
 return profiles.at(-1)[1]
}
function surface63(p,l){
 // The cross members, steel straps and tall vents read through the
 // actual glass. Leave the front bay open from floor to these trusses.
 for(let j=0;j<profiles.length-1;j++){
  const [x,y]=profiles[j],[X,Y]=profiles[j+1]
  let u=p.sub(0,-D/2+.106)
  u.beam([x,y,0],[X,Y,0],.117,D+.864,roofskin,M.ROOF)
  u.beam([x,y-.094,0],[X,Y-.094,0],.056,D+.889,lip,M.PLANK)
  u.beam([x,y+.033,D/2+.381],[X,Y+.033,D/2+.381],.238,.185,charcoal,M.METAL)
  u.beam([x,y,D/-2-.51],[X,Y,D/-2-.51],.214,.156,oldRed,M.PLANK)
  const low=3.071
  p.b.quad(p.p(x,low,0),p.p(X,low,0),p.p(X,Y-.114,0),p.p(x,y-.114,0),j<3?0x494549:ivory,M.CLAP)
  p.b.quad(p.p(X,3.02,-D),p.p(x,3.02,-D),p.p(x,y-.109,-D),p.p(X,Y-.109,-D),siding,M.PLANK)
  if(l)for(let k=0;k<(X-x)*.88;k++){
   const t=x+.396+k*1.199
   if(t>X-.026)break
   u.box(t,profile(t)-.262,0,.127,.208,D+.418,wood,M.PLANK)
   if(l===2)u.box(t,profile(t)+.079,0,.038,.043,D+.045,0xb8b3ab,M.METAL)
  }
 }
 // Small skylights paired either side of the ridge.
 for(let [x,z]of [[5.564,-17.477],[8.697,-17.477],[10.864,-17.44],[10.833,-30.263],[6.621,-30.263],[19.942,-17.467],[25.043,-17.477],[25.037,-13.907],[18.921,-13.917]]){
  let a=x-.643,b=x+.643
  p.beam([a,profile(a)+.139,z],[b,profile(b)+.139,z],.192,2.603,steel,M.METAL)
  p.beam([a,profile(a)+.262,z],[b,profile(b)+.262,z],.091,2.395,0xb2c4c4,M.GLASS)
 }
 for(let j=0;j<6;j++){
  let u=p.sub(16.247,-3.281-j*5.717)
  u.box(0,4.729,0,1.317,1.041,1.561,steel,M.METAL)
  u.box(0,5.243,0,1.423,.11,1.642,alum,M.METAL)
  u.pole(0,0,5.331,.067,.493,grille,M.METAL,.463,12)
  if(l)for(let i=0;i<6;i++)u.front(0,4.566+i*.097,.786,1.123,.044,graphite)
 }
 if(l){
  for(let x of [10.231,22.971])p.box(x,profile(x)+.059,-D/2,.197,.087,D+.799,steel,M.METAL)
  p.pole(17.092,-21.249,4.198,1.302,.076,steel,M.METAL)
 }
}
function truss(p,x,X,z,l){
 const u=p.sub(0,z),n=6
 u.box((x+X)/2,2.944,0,X-x,.181,.157,timber,M.PLANK)
 for(let j=0;j<n;j++){
  let a=x+j*(X-x)/n,b=x+(j+1)*(X-x)/n
  let A=profile(a)-.299,B=profile(b)-.299
  if(j)u.box(a,(A+2.914)*.5,0,.114,max(.11,A-2.958),.127,fir,M.PLANK)
  if(j<3)u.beam([a,2.966,.03],[b,B,.03],.129,.115,timber,M.PLANK)
  else u.beam([b,2.959,.036],[a,A,.036],.128,.116,timber,M.PLANK)
  if(l)u.box(a,2.978,.104,.219,.176,.035,graphite,M.METAL)
 }
}
function warehouse(p,l){
 const steelGray=0x828382
 p.box(W/2,Y-.079,-D/2,W,.157,D,cement,M.CONCRETE)
 p.box(W/2,1.578,-D+.107,W,3.16,.228,siding,M.PLANK)
 p.box(.084,1.644,-D/2,.168,3.294,D,siding,M.PLANK)
 p.box(W-.094,2.038,-D/2,.186,4.035,D,wood,M.PLANK)
 p.box(split,2.088,-D/2,.18,4.143,D,0xb8a283,M.PLANK)
 p.box(27.57,2.201,-D/2,.187,4.401,D,0xbdb3a4,M.PLANK)
 p.box(W*.5,1.873,-27.374,W,3.726,.217,0xab9c89,M.PLANK)
 for(let k=0;k<6;k++){
  let z=-1.943-k*4.295
  truss(p,3.937,15.085,z,l)
  truss(p,15.131,27.509,z,l)
  p.box(2.189,2.902,z,3.947,.141,.167,joist,M.PLANK)
  for(let x of [4.311,16.446]){
   const h=profile(x)-.294
   p.box(x,(Y+h)*.5,z,.213,h-Y,.228,joist,M.PLANK)
   p.box(x,Y+.188,z,.235,.361,.266,steelGray,M.METAL)
   if(l)p.box(x,h-.29,z,.292,.411,.262,grille,M.METAL)
  }
 }
 for(let x of [3.879,10.566,12.952,18.748,24.846]){
  const t=profile(x)-.4
  p.pipe([x,t,-26],[x,t,-.625],.041,steel,M.METAL)
  if(l)for(let j=0;j<3;j++){
   let z=-4.554-j*6.214
   p.pole(x,z,2.739,t-2.739,.015,iron,M.METAL)
   p.pole(x,z,2.514,.227,.232,graphite,M.METAL,.087,9)
   p.pole(x,z,2.507,.039,.208,0xffe2b4,M.GLOW,.169,9)
  }
 }
 if(!l)return
 let q=p.sub(22.084,-8.345)
 for(let x of [-4.628,4.599]){
  q.box(x,1.643,0,1.379,2.891,.296,0xa28364,M.PLANK)
  q.box(x,1.807,.15,1.277,2.285,.031,0x886e54,M.PLANK)
 }
 for(let s of [-1,1])for(let i=0;i<4;i++){
  let v=q.sub(s*(.508+.926*i),.13*(i%2),s*(i%2?.264:-.264))
  v.box(0,.27,.007,.963,.142,.138,charcoal,M.METAL)
  glazing(v,0,.932,.304,2.925,1,charcoal,l,.014,2.399,.056,.332)
 }
 // An unfitted shell next to an active build-out. Wrapped fixtures,
 // flooring packs, work lamps and a modest scaffold all stay indoors.
 p.box(11.479,.378,-5.013,3.814,.379,1.195,0xa38d73,M.PLANK)
 for(let j=0;j<6;j++)p.box(11.519,.566+j*.063,-4.976,3.938,.051,1.184,tint(card,1.071-j*.026),M.PLANK)
 for(let x of [10.054,12.92])p.box(x,.722,-4.976,.057,.477,1.231,smoke,M.METAL)
 for(let k=0;k<3;k++){
  let u=p.sub(21.035+k*1.673,-3.192-.255*k,.1*k)
  u.box(0,.284,0,1.426,.207,1.316,wood,M.PLANK)
  u.box(.03,1.042,0,1.284,1.385,1.22,tint(canvas,.983+k*.028),M.FABRIC)
  u.box(.03,1.722,0,1.323,.1,1.27,0xd5bea3,M.FABRIC)
  u.front(-.141,1.337,.623,.358,.233,white)
  for(let t of [-1,1])u.box(t*.338,1.048,.026,.046,1.402,1.241,rust,M.FABRIC)
 }
 for(let [x,z,a]of [[4.136,-9.632,.183],[18.064,-2.215,-.271]]){
  let t=p.sub(x,z,a)
  for(let s of [-1,1]){
   t.beam([s*.621,.186,0],[0,2.125,0],.086,.098,jacket,M.METAL)
   t.beam([s*.621,.186,-.481],[0,2.125,-.481],.086,.098,jacket,M.METAL)
   for(let i=0;i<6;i++)t.box(s*(.55-.091*i),.431+i*.284,-.245,.078,.066,.445,alum,M.METAL)
  }
  t.box(0,2.133,-.233,.173,.094,.586,graphite,M.METAL)
 }
 p.box(24.614,1.53,-12.155,5.814,2.667,.566,0x734838,M.PLANK)
 for(let j=0;j<3;j++)p.box(24.598,.598+j*.897,-11.574,5.885,.163,.791,joist,M.PLANK)
 if(l===2){
  for(let i=0;i<4;i++)p.box(2.457+i*.559,.636,-6.188,.512,.901,.745,stone,M.STONE)
  p.box(2.672,.69,-6.159,3.361,.071,.846,joist,M.PLANK)
  p.pole(4.668,-2.691,Y,.401,.159,rust,M.METAL)
  p.pole(4.668,-2.691,.579,.047,.169,alum,M.METAL)
  p.box(5.918,.212,-.673,1.847,.057,.979,card,M.FABRIC)
 }
}


function letterboard(p,l){
 let u=p.sub(4.314,.239)
 u.box(0,1.832,0,1.831,1.124,.04,navy,M.METAL)
 u.front(0,2.136,.028,1.741,.402,0xede4d6)
 sign(u,0,2.144,.035,1.54,.286,'FOR LEASE',navy,'Sans',746,7)
 sign(u,0,1.784,.035,1.56,.144,'63  ENCINA  AVENUE',white,'Sans',641,6)
 sign(u,0,1.531,.035,1.134,.136,'the econic company',white,'Sans',493,0)
 if(l)for(let s of [-1,1])for(let t of [-1,1])u.disk(s*.825,1.822+t*.489,.036,.014,.016,steel,M.METAL,7)
 let v=p.sub(18.421,.134)
 v.box(0,1.709,0,.481,.665,.019,lemon,M.MATTE)
 sign(v,0,1.978,.014,.448,.054,'PUBLIC NOTICE',graphite,'Sans',729,5)
 sign(v,0,1.863,.014,.381,.039,'67 ENCINA AVE',graphite,'Sans',623,3)
 sign(v,0,1.806,.014,.391,.045,'FLOUR & WATER',graphite,'Sans',704,4)
 if(l)for(let i=0;i<11;i++)v.front(0,1.733-i*.028,.017,i%3===2?.301:.417,.009,0x71644a)
 v.front(.487,1.736,.036,.313,.454,vinyl)
 v.front(.487,1.895,.042,.274,.064,blue)
 if(l)for(let i=0;i<6;i++)v.front(.487,1.841-i*.039,.046,i%2?.223:.241,.009,0x747368)
}
function front63(p,l){
 // Simple tracks and door openings correspond to the leasing plan.
 // Keep the glass of 63 visibly empty. Apply protection film only to
 // the new roll-up door at 67.
 p.box(7.553,3.159,-.133,15.187,.226,.316,smoke,M.METAL)
 p.box(22.028,3.17,-.103,13.877,.261,.318,greige,M.METAL)
 for(let [a,b]of [[.233,6.737],[8.736,14.69],[18.231,19.876]]){
  let n=round((b-a)/1.245)
  p.box((a+b)/2,.227,.046,b-a+.079,.182,.278,mortar,M.CONCRETE)
  glazing(p,(a+b)/2,b-a,.293,3.07,n,charcoal,l,.048,2.4,.057,.394)
  if(l)for(let i=0;i<n;i++){
   let x=a+(b-a)*(i+.5)/n
   p.front(x,.986,.077,.124,.018,vinyl)
   p.front(x+.032,.968,.078,.039,.019,vinyl)
  }
 }
 for(let [x,w,c]of [[.156,.278,cedar],[14.908,.423,wood],[15.6,.943,channel],[27.567,.415,cedar],[28.864,.179,wood]]){
  p.box(x,1.676,.053,w,3.078,.176,c,M.PLANK)
  if(l)for(let t=x-w*.5+.061;t<x+w*.5;t+=.085)p.box(t,1.729,.141,.013,2.88,.016,tint(c,1.147),M.PLANK)
 }
 for(let x of [7.739,17.174]){
  entry(p,x,.054,1.99,3.088,charcoal,l,'',true,2.398,Y+.025,true)
  p.box(x,2.795,.411,2.826,.159,1.389,charcoal,M.METAL)
  p.box(x,2.715,.427,2.609,.054,1.239,joist,M.PLANK)
  if(l){
   for(let s of [-1,1])p.pipe([x+s*1.179,2.844,1.056],[x+s*1.178,3.406,.056],.018,steel,M.METAL)
   for(let d of [-.614,.654])p.pole(x+d,.768,2.681,.032,.073,0xffebbd,M.GLOW)
   p.box(x,.197,.329,2.154,.037,.623,mortar,M.CONCRETE)
  }
 }
 // The original roller opening now splits into six glazed leaves.
 const q=p.sub(23.64,.012)
 glazing(q,0,7.383,.272,3.05,6,smoke,l,.06,1.078,.066,.28)
 for(let y of [.262,1.885,2.621])q.box(0,y,.096,7.496,.077,.196,charcoal,M.METAL)
 for(let j=0;j<6;j++){
  const x=(j-2.5)*1.229
  q.front(x,.711,.132,1.11,.562,tint(0xc5aa86,.961+.051*cos(2.5*j)),M.FABRIC)
  if(l){
   for(let y of [.443,.993])q.front(x,y,.138,1.132,.052,0x326299)
   q.beam([x-.478,1.236,.166],[x+.479,1.734,.166],.022,.011,vinyl,M.MATTE)
   q.beam([x+.477,1.224,.177],[x-.479,1.765,.177],.022,.017,vinyl,M.MATTE)
  }
 }
 p.box(28.216,1.682,.068,.923,3.044,.166,wood,M.PLANK)
 p.box(28.211,1.267,.123,.866,2.106,.108,tint(wood,.761),M.PLANK)
 if(l){
  p.box(27.937,1.267,.198,.038,.219,.056,steel,M.CHROME)
  p.front(28.218,1.705,.19,.317,.258,vinyl)
 }
 // Avenue numbers only. The prospective restaurant appears on the
 // paper permit at the door, without installed retail signage.
 sign(p,7.816,3.628,.058,2.608,.338,'63 ENCINA',white,'Sans',607,9,false,true)
 sign(p,17.868,3.613,.063,2.602,.335,'67 ENCINA',charcoal,'Sans',633,9,false,true)
 letterboard(p,l)
 for(let [x,z]of [[16.034,.441],[26.973,.441]]){
  let v=p.sub(x,z)
  v.box(0,.218,0,.311,.047,.309,smoke,M.MATTE)
  v.pole(0,0,.236,.447,.139,jacket,M.MATTE,.046,9)
  v.pole(0,0,.444,.084,.1,white,M.MATTE,.083,9)
 }
 if(l){
  const u=p.sub(.491,.282)
  u.box(0,1.045,0,.312,.374,.124,rust,M.METAL)
  u.front(0,1.051,.067,.188,.173,white)
  u.disk(0,1.056,.069,.056,.05,rust,M.MATTE,8)
 }
}
function urbanService(p,l){
 let side=p.sub(-.007,-D/2,pi/2)
 side.box(0,.393,.022,D,.426,.178,tint(mortar,.832),M.CONCRETE)
 side.box(0,1.731,.036,D,.147,.147,oldRed,M.PLANK)
 for(let i=0;i<12;i++){
  let x=(i-5.5)*2.819
  side.box(x,1.732,.023,.141,2.956,.136,channel,M.PLANK)
  if(l===2)side.box(x,3.039,.044,.254,.186,.158,wood,M.PLANK)
 }
 for(let i=0;i<5;i++){
  const x=-13.831+i*5.864
  side.box(x,2.44,.084,3.46,1.114,.096,channel,M.PLANK)
  pane(side,x,3.201,2.025,2.861,4,oldRed,M.BLINDS,l,.163,0,.045)
  side.box(x,1.957,.149,3.49,.091,.324,channel,M.PLANK)
 }
 for(let [x,w,h]of [[-.037,2.425,2.704],[15.26,1.198,2.402]]){
  let u=side.sub(x,.192)
  u.box(0,h/2+.068,0,w,h,.251,lip,M.PLANK)
  u.box(0,(h+.221)*.5,.141,w-.202,h-.249,.087,tint(oldRed,1.127),M.METAL)
  u.box(0,h+.071,.266,w+.114,.109,.749,wood,M.PLANK)
  if(l){
   u.box(w*.31,1.218,.206,.161,.049,.064,alum,M.CHROME)
   barnLamp(u,0,h+.295,.135,l)
   if(w>2)u.box(0,1.41,.189,.044,2.376,.047,smoke,M.METAL)
  }
 }
 let back=p.sub(W,-D-.132,pi)
 for(let x of [2.364,5.797,11.031,16.622,20.127,25.736]){
  back.box(x,1.747,0,.147,3.263,.114,lip,M.PLANK)
  if(l)back.box(x,.271,.118,.263,.217,.337,steel,M.METAL)
 }
 for(let x of [1.012,8.435,23.546]){
  let q=back.sub(x,.067)
  q.box(0,1.394,.048,1.369,2.548,.162,channel,M.METAL)
  q.box(0,1.373,.131,1.168,2.432,.063,oldRed,M.METAL)
  q.box(.401,1.158,.197,.189,.044,.079,silverBlue,M.METAL)
  if(l)barnLamp(q,0,2.975,.053,l)
 }
 if(l){
  for(let x of [2.44,11.082,22.093,27.619]){
   let u=back.sub(x,.124)
   u.pole(0,0,.296,2.876,.051,tint(siding,.94),M.METAL)
   u.box(.113,1.177,.055,.37,.571,.132,grille,M.METAL)
   u.front(.095,1.198,.127,.278,.392,steel,M.METAL)
  }
  for(let z of [-10.24,-24.838])p.box(W+.107,2.132,z,.255,1.013,1.076,steel,M.METAL)
 }
 threshold63.draw(p.b)
 urbanLane.draw(p.b)
 service.draw(p.b)
 if(l){
  for(let j=0;j<16;j++){
   let x=-.593+j*1.933
   p.flat(x,Y+.004,1.766,.021,3.101,0x8d877d,M.CONCRETE)
  }
  p.flat(13.755,Y+.007,1.585,30.179,.022,0x8d877d,M.CONCRETE)
  let v=village(p.b)
  for(let j=0;j<15;j++)v.flat(85.881-j*.059,.172,-87.941-j*2.282,1.654,.017,0x8f8883,M.CONCRETE)
 }
}


// PAMF service building at 75. The barrel is very shallow but shows
// clearly in each survey cross section through this 1958 roof.
function medicalShed(b,r,l){
 const p=f75(b)
 const pale=0xe6d7a8,putty=0xf0e6ce,milk=0xf7efdc,fog=0xbab6aa,batten=0xd8d4ba
 const h=4.749
 p.box(w75*.5,h/2,-d75/2-.418,w75,h,d75-.818,putty,M.STUCCO)
 for(let x of [.109,w75-.11])p.box(x,2.428,-d75/2,.218,4.806,d75,putty,M.STUCCO)
 let n=l?14:9
 for(let j=0;j<n;j++){
  let at=i=>[w75*i/n,4.766+.413*sin(pi*i/n),-d75/2]
  p.beam(at(j),at(j+1),.132,d75,roofskin,M.ROOF)
  if(l)p.beam(at(j),at(j+1),.175,.192,alum,M.METAL)
 }
 p.box(w75*.5,4.438,-.168,w75,1.727,.348,pale,M.STUCCO)
 p.box(2.772,2.714,-.479,5.511,5.119,.851,white,M.STUCCO)
 p.box(10.211,2.554,-.491,9.724,5.033,.842,pale,M.STUCCO)
 p.box(2.788,5.263,.351,5.998,.092,1.229,milk,M.CONCRETE)
 p.box(4.84,5.433,-.58,1.054,.553,1.564,pale,M.STUCCO)
 p.box(10.335,5.251,.037,9.711,.124,.388,milk,M.CONCRETE)
 p.box(10.337,4.129,.391,9.621,.118,1.244,milk,M.CONCRETE)
 p.box(5.579,4.746,.488,.138,1.113,.926,putty,M.STUCCO)
 for(let j=0;j<21;j++)p.box(5.82+j*.277,5.355,-1.843,.113,.173,2.922,tint(fog,1-(j%3)*.044),M.METAL)
 // Roll-up housing and fire alarm.
 p.box(3.081,2.052,-.016,3.897,3.886,.117,graphite,M.METAL)
 p.box(3.11,2.038,.012,3.669,3.806,.107,fog,M.METAL)
 for(let x of [1.102,5.024])p.box(x,2.062,.031,.122,3.934,.159,milk,M.STUCCO)
 p.box(3.111,.227,.071,3.843,.104,.127,tint(fog,.72),M.METAL)
 if(l)for(let i=0;i<52;i++){
  let y=.287+i*.069
  p.box(3.127,y,.083,3.622,.017,.024,tint(fog,.861),M.METAL,13)
  if(l===2)p.front(3.117,y+.016,.095,3.63,.011,tint(fog,1.093))
 }
 sign(p,3.264,1.944,.112,1.879,.336,'NO PARKING',white,'Narrow',663,3)
 p.box(.459,3.852,.091,.329,.31,.281,batten,M.METAL)
 p.pipe([.463,3.496,.051],[.463,3.494,.291],.119,0x992e25,M.METAL,.107,12)
 if(l){
  p.disk(.463,3.493,.297,.066,.067,0xc54b36,M.METAL,12)
  p.disk(.464,3.492,.306,.014,.014,silver,M.CHROME,7)
  p.front(.455,3.837,.236,.209,.119,ivory)
 }
 for(let x of [7.016,8.888,12.273]){
  let v=p.sub(x,.06)
  v.box(0,3.223,-.028,1.972,1.613,.17,tint(fog,.673),M.METAL)
  v.front(0,3.259,.087,1.838,1.463,0x687479,M.GLASS)
  for(let s of [-1,1])v.beam([-.893,3.223-s*.682,.127],[.899,3.223+s*.682,.127],.076,.083,batten,M.METAL)
  for(let a of [-.934,.934])v.box(a,3.232,.108,.051,1.502,.133,tint(batten,.787),M.METAL)
  if(l)v.box(0,3.984,.085,1.914,.077,.156,tint(batten,.905),M.METAL)
 }
 p.box(10.056,1.199,-.003,10.027,2.367,.083,0xe5d6ac,M.STUCCO)
 if(l){
  for(let j=0;j<11;j++)p.front(10.061,.261+j*.197,.047,10.011,.017,0xcebc91)
  for(let x of [6.033,9.851,11.255,13.246])p.front(x,1.247,.052,.011,2.174,0xcaba98)
 }
 let doorframe=p.sub(10.566,.063)
 doorframe.box(0,1.169,.041,1.012,2.131,.101,grille,M.METAL)
 doorframe.box(0,1.168,.11,.883,2.027,.071,0xab9d87,M.METAL)
 doorframe.front(0,1.611,.152,.536,.394,0x6f7972)
 sign(doorframe,0,1.735,.163,.419,.052,'PAMF',vinyl,'Sans',661)
 if(l){
  sign(doorframe,0,1.595,.165,.41,.054,'75 ENCINA',vinyl,'Sans',591)
  doorframe.box(.324,1.083,.213,.214,.041,.138,iron,M.METAL)
  doorframe.box(.857,1.798,.12,.126,.197,.293,0x777369,M.METAL)
  p.pipe([14.06,1.159,.07],[14.06,1.159,.131],.073,grille,M.METAL)
  p.box(14.641,4.943,.139,.079,.129,.189,iron,M.METAL)
 }
 let cage=p.sub(14.439,.232)
 cage.box(0,.508,0,.874,.708,.433,steel,M.METAL)
 cage.box(0,.863,-.007,1.013,.046,.547,grille,M.METAL)
 cage.front(0,.537,.247,.836,.498,graphite,M.FENCE)
 if(l)for(let j=-4;j<=4;j++)cage.box(.1*j,.518,.262,.024,.647,.027,grille,M.METAL)
 for(let x of [4.217,10.409])for(let z of [-19.871,-34.688]){
  let v=p.sub(x,z)
  v.box(0,5.191,0,1.147,.512,.854,fog,M.METAL)
  v.pole(0,0,5.402,.118,.376,grille,M.METAL,.393,9)
 }
 let back=p.sub(w75/2,-d75-.061,pi)
 back.box(0,4.574,.023,w75,.901,.231,putty,M.STUCCO)
 back.box(0,.327,.039,w75,.278,.163,cement,M.CONCRETE)
 for(let x of [-4.958,-1.82,1.26,4.78])pane(back,x,2.253,2.782,3.972,3,batten,M.BLINDS,l,.081,3.593,.044)
 back.box(2.935,1.267,.102,1.037,2.271,.18,fog,M.METAL)
 if(l){
  back.box(3.329,1.137,.219,.21,.046,.116,iron,M.METAL)
  back.box(2.962,2.431,.176,1.223,.166,.518,putty,M.METAL)
  back.pole(-6.918,.226,.257,4.514,.074,batten,M.METAL)
  back.pole(6.945,.241,.257,4.514,.067,batten,M.METAL)
 }
 threshold75.draw(b)
 for(let i=0;i<9;i++)p.flat(i*1.83+.331,.177,.709,.017,1.376,0xa19181,M.CONCRETE)
}
export const urbanFront={
 51566(b,r,l){
  let p=f63(b)
  surface63(p,l)
  warehouse(p,l)
  front63(p,l)
  urbanService(p,l)
 },
 51567:medicalShed
}

