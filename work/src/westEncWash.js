import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,atan2,hypot,abs,max,min,round,ceil,blend,tint,rng,cream,rail,coal,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {silver,iron,paper,bronze,door,pane,barnLamp,archBand} from './millwork.js'
import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'
import {bush,pots,tuft,bed} from './garden.js'
import {perimeter,grating,strip,cap} from './westJoinery.js'
import {village,villagePos,villageLocal,villagePolygon,villageAngle} from './villagePlan.js'
import {surface,drive,driverFoot,visit,curb,trace,streetBay,pointSign} from './westEncPlan.js'

// 841 El Camino Real. The county footprint includes the pump canopy and
// the slatted patio. Keep both open. Cars enter the tunnel from El Camino
// and come out facing the little drive around the back of the Village.
const biscuit=0xdfc9ba,eave=0xe1d2cb,beige=0xb49c89,rust=0x94644b
const channel=0x587882,cyan=0x23a5cd,turquoise=0x007573,moss=0x315952
const ink=0x233236,cord=0x262729,lemon=0xe9be51,snow=0xf3f0e6,blue=0x1455a1
const floorY=.175,patioY=.275
const apron=surface([-36.1,-62.71,-34.65,-65.203,17.108,-66.182,20.641,-64.27,20.68,-58.042,18.375,-55.07,18.271,-39.878,15.055,-35.726,-7.422,-35.131,-13.098,-36.816,-24.217,-37.117],floorY,0x8a8782,M.ROAD)
// The delivery lane on the Village side has a hedge and concrete
// retaining edge along it. Follow the slight angle of the rear lot.
const serviceLane=surface([-13.098,-36.816,-7.422,-35.131,15.055,-35.726,18.271,-39.878,18.15,-29.86,-8.95,-26.6,-11.412,-26.877],.165,0x706d6a,M.ROAD)
const island=[-10.193,-51.21,-6.159,-54.92,15.164,-54.842,15.422,-46.156,
  14.998,-45.677,8.941,-45.64,8.995,-51.489,5.814,-51.463,5.843,-49.251,-5.647,-49.192,-9.865,-50.531]
const concrete=surface(island,patioY,0xb5aea0)
const fp=[-9.018,-63.842,13.71,-63.842,13.71,-57.07,14.794,-57.07,14.794,-53.004,-9.018,-53.004]
const building=surface(fp,.186,0x636b6b)
const fore=f=>f.sub(-8.882,-42.671,.309)
const bayCars=[
 [16.182,-61.447,.133,8,0x292e32],
 [-4.072,-60.882,0,0,0xeeece8,.219],
 [-13.475,-60.898,.011,4,0xdee2e1],
 [11.82,-42.218,pi+.066,3,0xb8babe],
 [7.367,-48.488,pi*.498,0,0x94473d],
 [-25.301,-57.788,-.913,2,0x2d343b]
]
// Queued vehicles at the outside fuel island.
for(let [x,z,a,i,c]of [[-1.157,3.433,pi+.017,11,0xdedcd6],[4.391,3.26,pi-.051,6,0x383e46],[.474,.066,pi,0,0x323845]]){
 let q=fore(village(null)).sub(x,z,a),[u,v]=villageLocal(q.x,q.z)
 bayCars.push([u,v,q.a-villageAngle,i,c])
}
export const washCars=drive(bayCars,floorY)
const track=surface([-9.64,-63.602,14.201,-63.602,14.201,-58.136,-9.64,-58.136],.219,0x64696a)
export const washGrade=(x,z)=>track.at(x,z)??concrete.at(x,z)??apron.at(x,z)??serviceLane.at(x,z)
const seats=[[10.663,-46.15,0],[13.535,-46.149,0],[14.925,-47.804,-pi/2],[9.609,-48.287,.375*pi]]
const parasols=[[10.552,-47.105],[13.715,-47.082]]
const wallSign=[-24.522,-45.809,1.217]
export function washFoot(g,r){
 if(r[0]!==51563&&r[0]!==51565)return false
 const f=village(null)
 if(r[0]===51565){
  const k=fore(f)
  for(let z of [-1.591,1.723])g.rect(k,.014,z,5.789,.945,.064)
  g.rect(f.sub(...wallSign),0,0,2.055,.604)
  return true
 }
 g.poly(building.path,.151)
 driverFoot(g,washCars)
 for(let [x,z,a]of seats)g.rect(f.sub(x,z,a),0,0,2.193,.581,.055)
 for(let [x,z]of parasols)g.post(f,x,z,.155)
 g.rect(f,15.616,-54.036,.634,2.059)
 for(let x of [-4.611,3.947,14.281])g.post(f,x,-52.281,.282)
 for(let x of [12.874,11.316])g.post(f,x,-47.914,.385)
 g.post(f,-9.708,-58.391,.29)
 g.post(f,-19.292,-52.168,4.051)
 g.post(f,9.639,-46.113,.793)
 g.post(f,-1.077,-46.283,1.445)
 for(let x of [-5.89,1.241,5.784,11.158,14.499])g.post(f,x,-50.026,.099)
 g.rect(f,2.972,-64.247,22.812,.655)
 g.rect(f.sub(6.419,-30.36,-.018),0,0,28.713,.484,.062)
 return true
}
export function washGuests(dine,stand){
 const f=village(null)
 for(let [i,x,k]of [[0,-.469,30],[1,.279,23],[2,.48,33]])dine(f.sub(...seats[i],patioY).sub(x,.036),k)
 stand(f.sub(13.335,-52.084,-1.286),21)
 stand(f.sub(-11.29,-59.252,-1.533),26)
 stand(f.sub(16.436,-59.877,-1.661),29)
 stand(f.sub(10.043,-40.71,-1.341),22)
}
// Original vector treatment for the two-line lockup on the gifts door
// and the tall post. No photographic material is shipped.
function pride(){
 return pic('west-841-foam',317,95,(g,w,h)=>{
  g.fillStyle='#34494c';g.fillRect(0,0,w,h)
  g.fillStyle='#03b4bb';g.fillRect(61,48,248,35)
  textFit(g,'AUTO PRIDE',194,27,217,27,'Sans',800,'#f1f7f5',13)
  textFit(g,'CAR WASH',197,65,189,17,'Sans',700,'#ffffff',27)
  function dot(x,y,r,c){g.beginPath();g.arc(x,y,r,0,2*pi);g.fillStyle=c;g.fill()}
  dot(28,69,11,'#17282f');dot(69,69,11,'#17282f')
  dot(43,41,28,'#14aeb6');dot(44,39,21,'#dbf3f6')
  g.fillStyle='#0fb0bd';g.fillRect(13,39,68,30)
  dot(28,50,6,'#f7ffff');dot(67,50,6,'#f7ffff')
  for(let [x,y,r]of [[8,40,6],[22,34,4],[42,12,3],[63,31,8],[66,19,3],[26,71,3],[16,77,4],[10,79,2],[74,35,4]])dot(x,y,r,'#fff')
 })
}
function gasLogo(q,x,y,z,w){
 sign(q,x,y,z,w,w*1.001,pic('west-ECR-chevron',84,90,(g,w,h)=>{
  g.fillStyle='#fff';g.fillRect(0,0,w,h)
  textFit(g,'Chevron',42,11,78,13,'Sans',750,'#1964a3',0)
  for(let [n,c,d]of [[21,'#0971b5','#2398cd'],[54,'#bd2a33','#d03442']]){
   for(let [x,v]of [[5,c],[79,d]]){
    g.beginPath();g.moveTo(x,n);g.lineTo(42,n+9);g.lineTo(42,n+31);g.lineTo(x,n+22);g.closePath();g.fillStyle=v;g.fill()
   }
  }
 }),snow)
}
function pump(q,l,n){
 q.box(0,.767,0,.512,.995,1.061,blue,M.METAL)
 q.box(0,1.435,0,.528,.693,1.074,snow,M.METAL)
 q.box(0,.389,0,.618,.199,1.122,ink,M.METAL)
 q.box(0,1.731,0,.626,.139,1.146,blue,M.METAL)
 q.box(0,2.198,0,.362,.185,1.124,0x1565ad,M.METAL)
 for(let s of [-1,1])q.box(0,1.965,s*.486,.24,.56,.068,blue,M.METAL)
 if(!l)return
 for(let s of [-1,1]){
  let p=q.sub(-.26*s,0,pi/2*s)
  gasLogo(p,0,.715,.011,.367)
  p.front(.026,1.444,.015,.742,.37,ink,M.METAL)
  p.front(-.053,1.442,.021,.367,.319,0x6b91a0,M.GLASS)
  p.front(.255,1.44,.021,.09,.093,0x9cbaab,M.GLOW)
  sign(p,.374,2.197,-.072,.14,.142,String(n+(s===1?0:1)),snow,'Sans',700,0)
  for(let j=-1;j<=1;j++){
   p.front(j*.221,1.145,.024,.16,.132,lemon)
   if(l===2)sign(p,j*.221,1.147,.031,.136,.092,['87','89','91'][j+1],ink,'Sans',800)
  }
  if(l!==2)continue
  let x=.538*s
  p.box(x,1.193,.013,.08,.286,.124,ink)
  p.beam([x,1.297,.056],[x+.095*s,1.221,.151],.063,.071,blue,M.METAL)
  p.beam([x+.095*s,1.221,.151],[x+.061*s,1.081,.147],.041,.062,cord)
  trace(p,[[x+.061*s,1.081,.149],[x+.09*s,.645,.185],[x+.111*s,.451,.201],[x+.136*s,.468,.187],[x+.154*s,.643,.155],[x+.126*s,1.56,.134],[x+.113*s,1.986,.075],[x+.15*s,2.16,.004],[x,2.195,-.129]],.018,cord,M.MATTE)
 }
}
function fuel(b,r,l){
 const f=village(b),p=fore(f)
 p.box(0,3.521,0,6.774,.169,11.927,0xbabbb7,M.METAL)
 for(let s of [-1,1]){
  let a=p.sub(s*3.431,0,-s*pi/2)
  a.box(0,3.94,.01,11.943,.858,.128,channel,M.METAL)
  a.box(0,4.369,.011,12.004,.139,.324,eave,M.METAL)
  a.box(0,3.525,.027,11.94,.086,.147,ink,M.METAL)
  a.box(-3.816,3.937,.111,1.881,.542,.064,cyan,M.METAL)
  sign(a,-3.816,3.936,.148,1.757,.414,'Chevron',snow,'Sans',690,1)
  a.box(-.599,3.963,.114,3.712,.613,.073,blue,M.METAL)
  a.front(-1.629,3.96,.157,1.634,.562,lemon)
  sign(a,-1.629,3.96,.168,1.508,.434,'CAR WASH',ink,'Narrow',740,0)
  sign(a,.194,3.963,.168,1.854,.456,'AUTO PRIDE',snow,'Sans',750,1)
  if(l)for(let j=-27;j<=27;j++)a.box(j*.211,3.941,.082,.015,.748,.016,0x40717b,M.METAL,29)
  a=p.sub(0,s*5.868,s===-1?pi:0)
  a.box(0,3.932,.031,6.882,.814,.149,channel,M.METAL)
  a.box(0,4.361,.083,6.926,.145,.351,eave,M.METAL)
  sign(a,0,3.95,.113,2.292,.605,pride(),snow)
  if(l&&s>0)for(let j=-2;j<=2;j++)p.box(0,3.654,2.309*j,6.742,.115,.068,0x6c706d,M.METAL)
 }
 let k=1
 for(let z of [-1.591,1.723]){
  p.box(0,.238,z,5.747,.144,.887,0xb1aea3,M.CONCRETE)
  p.box(0,1.92,z,.424,3.261,.453,channel,M.METAL)
  p.box(0,3.305,z,6.581,.282,.489,tint(eave,.851),M.METAL)
  for(let u of [-1,1]){
   pump(p.sub(u*1.611,z),l,k)
   k+=2
   p.pole(2.614*u,z,.258,1.027,.086,lemon,M.METAL)
   if(l)for(let i=0;i<2;i++)p.pole(2.614*u,z,1.06+i*.125,.047,.087,0xb73b29,M.METAL)
  }
 }
 if(l){
  for(let z of [-4.284,.116,4.219])for(let x of [-2.049,2.049]){
   p.box(x,3.383,z,.659,.117,.703,ink,M.METAL)
   p.box(x,3.332,z,.465,.058,.515,snow,M.GLOW)
  }
  for(let i=-6;i<=6;i++)p.box(0,3.41,i*.891,6.748,.032,.037,0x77766d,M.METAL)
 }
 let m=f.sub(...wallSign)
 m.box(0,.362,0,2.187,.471,.612,0x98836a,M.STONE)
 m.box(0,1.828,0,2.053,2.811,.371,0x48565c,M.METAL)
 for(let s of [-1,1]){
  const q=m.sub(0,.188*s,s<0?pi:0)
  gasLogo(q,0,2.49,.007,1.347)
  sign(q,0,1.385,.007,1.996,.576,pride(),snow)
  sign(q,0,.844,.007,1.594,.228,'HAND WASH',snow,'Sans',690,6)
 }
}
// Bent steel arches, floor track and banks of staggered towels are
// modeled through both visible portals, with the bay closed to walkers.
function arch(p,c,l,hand=false){
 for(let s of [-1,1]){
  p.box(s*1.746,1.334,0,.153,2.29,.123,c,M.METAL)
  p.beam([s*1.746,2.431,0],[s*1.313,2.921,0],.177,.124,c,M.METAL)
  p.box(s*1.746,.454,0,.217,.491,.263,blue,M.METAL)
  if(l){
   p.box(s*1.746,2.261,0,.185,.231,.165,blue,M.METAL)
   for(let i=0;i<5;i++)p.pipe([s*1.709,.512+i*.393,0],[s*1.539,.565+i*.393,0],.035,silver,M.CHROME,.019)
  }
 }
 p.box(0,2.921,0,2.731,.159,.126,c,M.METAL)
 if(!hand){
  let R=rng(78321)
  for(let i=-8;i<=8;i++){
   let h=R.b(1.038,1.788),x=i*.166
   p.beam([x,2.81,0],[x+R.b(-.071,.063),2.81-h,R.b(-.126,.165)],.032,.149,i%4?0x366395:0x80a3ab,M.FABRIC)
  }
 }
}
function tunnel(f,l){
 const x=2.263
 f.box(x,1.871,-63.648,22.641,3.586,.404,biscuit,M.SPLITFACE)
 f.box(x,1.811,-57.906,22.635,3.473,.314,biscuit,M.SPLITFACE)
 f.box(x,3.473,-60.732,22.596,.147,5.592,0x3c4546,M.METAL)
 track.draw(f.b)
 f.flat(x,.222,-61.616,23.789,.312,0x293637,M.METAL)
 for(let z of [-61.798,-61.417])f.box(x,.22,z,23.751,.032,.04,0x827e75,M.METAL)
 for(let i=0;i<2;i++){
  let q=f.sub(i?13.647:-9.031,-60.787,i?-pi/2:pi/2)
  for(let u of [-1,1]){
   q.box(u*2.417,1.77,0,.831,3.446,.43,tint(beige,1.139),M.SPLITFACE)
   if(l)for(let j=0;j<13;j++)q.front(u*2.417,.334+j*.219,.221,.829,.011,0x9c8d81)
  }
  q.box(0,3.252,.009,5.861,.543,.481,tint(eave,.923),M.CONCRETE)
  if(l){
   q.box(-2.353,2.659,.264,.436,.313,.108,ink,M.METAL)
   for(let j=-1;j<2;j++)q.disk(-2.352+j*.126,2.665,.329,.046,.046,[0xb73820,lemon,0x579558][j+1],M.GLOW,10)
   q.box(-2.425,1.683,.264,.371,.636,.091,ink,M.METAL)
   sign(q,-2.427,1.774,.319,.336,.123,i?'EXIT':'WASH',snow,'Sans',740)
   sign(q,-2.427,1.567,.319,.336,.111,i?'SLOW':'HERE',lemon,'Sans',740)
  }
 }
 if(!l)return
 for(let [i,p]of [-8.212,-.5,3.487,9.509,12.364].entries())arch(f.sub(p,-60.829,pi/2),i%2?0x55829a:eave,l,i!==1&&i!==3)
 for(let i=0;i<6;i++){
  let t=-7.904+4.132*i
  f.box(t,3.347,-60.652,.128,.148,5.43,0x687375,M.METAL)
  for(let e of [-1,1]){
   f.box(t,3.201,-60.64+e*2.216,.842,.148,.291,iron,M.METAL)
   f.box(t,3.136,-60.64+e*2.216,.788,.068,.168,0xffde98,M.GLOW)
  }
 }
 for(let z of [-62.635,-59.229])f.pipe([-8.778,3.027,z],[13.543,3.027,z],.044,0x347c9c,M.METAL)
 if(l===2){
  for(let i=0;i<38;i++)f.flat(-9.232+i*.615,.224,-61.618,.062,.288,0x8b8e8c,M.METAL)
  for(let j=0;j<3;j++){
   let z=-59.059-j*.273
   trace(f,[[-8.062,3.032,z],[-7.337,2.789,z],[-6.063,2.714,z],[-4.248,3.036,z],[-.233,3.034,z]],.029,iron)
  }
 }
}

// Two different lengths of standing seam. The upper shoulder carries on
// past the short, steep roof to form the broad white fin over the cashier.
function roof(f,l){
 for(let [a,b,c,d,e,y,color]of [
  [-9.272,14.114,-64.122,-57.171,3.705,6.733,0x687576],
  [-9.277,5.421,-57.256,-52.021,6.55,3.491,0x3c85a5]
 ]){
  let k=(a+b)/2
  f.beam([k,e,c],[k,y,d],.19,b-a,color,M.METAL)
  for(let x of [a,b])f.beam([x,e,c],[x,y,d],.356,.145,eave,M.CLAP)
  f.box(k,e,c,b-a,.306,.167,eave,M.CLAP)
  f.box(k,y,d,b-a,.339,.187,eave,M.CLAP)
  if(l){
   let n=round((b-a)/.374)
   for(let i=1;i<n;i++){
    let x=a+(b-a)*i/n
    f.beam([x,e+.114,c],[x,y+.114,d],.05,.022,tint(color,1.23),M.METAL)
   }
  }
 }
 let v=f.sub(9.921,-57.142)
 v.box(0,5.006,0,9.589,4.064,.304,eave,M.CLAP)
 v.box(0,7.051,0,9.702,.153,.425,snow,M.METAL)
 v.box(0,2.964,1.997,10.636,.188,4.171,eave,M.CONCRETE)
 for(let x of [-3.813,2.734]){
  v.pole(x,2.116,3.054,.238,.513,0x95adab,M.METAL,.178,12)
  v.pole(x,2.116,3.278,.055,.215,channel,M.METAL)
 }
 if(l)for(let i=1;i<=20;i++)v.box(.001,3.107+.185*i,.147,9.498,.014,.013,0xc2b7b0)
 for(let e of [-1,1]){
  let t=f.sub(e<0?-9.037:13.754,-60.593,e<0?pi/2:-pi/2)
  t.b.tri(t.p(-e*3.412,3.403,0),t.p(-e*3.412,6.677,0),t.p(e*3.487,3.411,0),ink,M.METAL)
  t.box(-e*2.502,5.022,.02,1.741,3.019,.164,eave,M.CLAP)
  t.beam([-e*3.41,6.665,.092],[e*3.46,3.649,.092],.289,.177,eave,M.METAL)
  t.box(0,3.498,-.106,6.946,.264,.339,eave,M.CONCRETE)
  if(l)for(let i=0;i<5;i++){
   let x=i*.812-1.293,h=1.937-i*.351
   t.box(x*e,3.581+h*.5,.051,.052,h,.097,iron,M.METAL)
  }
 }
 for(let x of [-9.026,5.274]){
  let t=f.sub(x,-54.744,x<0?pi/2:-pi/2),e=x<0?-1:1
  t.b.tri(t.p(-e*2.598,3.375,0),t.p(e*2.398,6.479,0),t.p(e*2.47,3.368,0),ink,M.METAL)
  t.box(.024,3.141,0,4.926,.644,.18,eave,M.CLAP)
  t.beam([-e*2.564,3.493,.074],[e*2.501,6.469,.074],.276,.157,eave,M.METAL)
 }
}
function shop(f,l){
 let q=f.sub(12.035,-53.043)
 f.box(-2.124,1.777,-55.432,13.797,3.422,4.856,biscuit,M.STUCCO)
 f.box(7.046,1.611,-55.504,4.652,3.025,4.928,biscuit,M.STUCCO)
 f.box(12.036,1.619,-57.342,5.526,3.052,.712,biscuit,M.CLAP)
 f.box(14.723,1.531,-55.071,.16,2.985,3.978,biscuit,M.STUCCO)
 f.box(12.344,2.85,-53.157,4.998,.358,.255,eave,M.STUCCO)
 q.box(2.059,1.573,.046,1.438,2.962,.183,eave,M.STUCCO)
 q.box(-2.562,1.561,.045,.283,2.9,.204,biscuit,M.STUCCO)
 q.box(-.666,.238,.032,3.933,.262,.173,biscuit,M.STUCCO)
 room(q,5.369,2.876,3.804,0xb8a892,0x827565,snow,patioY+.006,.088)
 glazing(q,-1.845,1.241,.388,2.682,1,turquoise,l,.033,2.286)
 entry(q,-.694,.032,1.065,2.684,turquoise,l,'',false,2.361,patioY,true)
 glazing(q,.599,1.512,.36,2.678,1,turquoise,l,.033,2.264)
 if(l){
  sign(q,-.694,2.521,.076,.926,.28,pride(),snow)
  tracklights(q,.154,-1.014,2.837,3.962,5,l)
  counter(q.sub(-.381,-2.022),2.678,1.324,.651,channel,cream,M.PLANK,patioY)
  tablet(q,.346,-2.04,1.342,l)
  q.front(-.294,1.997,-3.779,2.6,.935,ink,M.METAL)
  sign(q,-.295,1.999,-3.746,2.476,.823,pride(),snow)
  let R=rng(841)
  for(let s of [-1,1]){
   const t=q.sub(s*2.129,-2.316,s*pi/2)
   t.box(0,1.242,0,2.412,1.915,.126,tint(beige,.78),M.PLANK)
   for(let j=0;j<4;j++){
    let y=.424+j*.427
    t.box(0,y,.22,2.427,.061,.393,beige,M.METAL)
    if(l===2)for(let i=-5;i<=5;i++){
     let x=i*.199,h=R.b(.151,.306)
     let c=R.pick([turquoise,rust,lemon,0xcc4529,0xe9d126,blue,snow,ink])
     t.box(x,y+.032+h/2,.296,.162,h,.148,c,M.MATTE)
     t.front(x,y+.025+h*.6,.375,.157,.068,snow)
     t.pole(x,.277,y+h+.025,.049,.044,ink,M.METAL)
    }
   }
  }
  barnLamp(q,2.032,2.467,.18,l,ink)
  q.box(2.091,1.806,.183,.593,.889,.063,0xb54838,M.METAL)
  sign(q,2.096,1.953,.219,.576,.138,'DETAIL',snow,'Sans',700)
  sign(q,2.096,1.721,.219,.576,.154,'SERVICES',snow,'Sans',700)
  q.front(2.089,1.393,.223,.574,.114,cyan)
 }
 let u=f.sub(14.839,-55.07,-pi/2)
 pane(u,.775,1.202,.369,2.609,1,turquoise,M.WINDOW,l,0,0,.079)
 servantDoor(f,l)
 for(let x of [-7.189,-2.198,2.608]){
  let v=f.sub(x,-52.991)
  if(x===-2.198)door(v,0,.005,1.246,2.507,turquoise,l)
  else pane(v,0,1.976,.861,2.478,2,turquoise,M.WINDOW,l)
  if(l){
   v.box(0,.729,.054,2.079,.146,.193,eave,M.CONCRETE)
   barnLamp(v,1.614,2.326,.112,l,ink)
  }
 }
 f.box(4.369,2.841,-50.018,21.042,.186,.146,biscuit,M.CLAP)
 f.box(4.369,2.841,-52.831,21.042,.186,.146,biscuit,M.CLAP)
 for(let x of [-5.89,1.241,5.784,11.158,14.499]){
  f.box(x,1.502,-50.026,.122,2.627,.129,x<10?turquoise:silver,M.METAL)
  f.box(x,2.887,-51.423,.133,.146,3.087,eave,M.CLAP)
 }
 if(l)for(let j=0;j<=71;j++){
  f.box(-6.089+j*.296,2.984,-51.371,.113,.167,3.159,tint(eave,j%3?1:.96),M.CLAP)
 }
}
function servantDoor(f,l){
 const q=f.sub(-9.033,-55.151,pi/2)
 door(q,-.461,.045,1.058,2.443,0x736b5f,l,'',false,M.BLINDS,false,.602)
 q.box(.942,1.263,.027,.817,1.886,.126,tint(beige,.787),M.METAL)
 sign(q,-.461,2.763,.022,.592,.221,'841',ink,'Sans',690,11)
 if(!l)return
 q.box(.937,1.273,.122,.739,1.733,.083,tint(biscuit,.852),M.METAL)
 for(let i=0;i<9;i++)q.front(.937,1.757+i*.038,.168,.511,.013,beige)
 for(let x of [-1.71,1.624])barnLamp(q,x,2.719,.061,l,bronze)
}
function shade(q,l){
 q.pole(0,0,0,.069,.315,0x4d5556,M.METAL,.295,12)
 q.pole(0,0,.068,2.294,.026,0xc4b7a5,M.METAL)
 for(let i=0;i<8;i++){
  let a=i*pi/4,b=a+pi/4,r=1.18
  let A=q.p(r*cos(a),1.926,r*sin(a)),B=q.p(r*cos(b),1.926,r*sin(b)),C=q.p(0,2.341,0)
  q.b.tri(A,C,B,tint(cyan,i%2?1:.92),M.FABRIC)
  q.b.tri([A[0],A[1]-.018,A[2]],[B[0],B[1]-.018,B[2]],q.p(0,2.323,0),tint(cyan,.826),M.FABRIC)
  if(l)q.pipe([0,2.291,0],[r*cos(a),1.901,r*sin(a)],.012,0xafb8b6,M.METAL)
 }
 q.pole(0,0,2.301,.131,.038,0xbeb297,M.METAL)
}
function waitSeat(p,l){
 for(let s of [-1,1]){
  p.box(s*.917,.231,0,.074,.472,.376,moss,M.METAL)
  p.box(s*.917,.519,-.218,.052,.793,.049,moss,M.METAL)
  if(l)trace(p,[[s*.917,.448,.194],[s*.917,.666,.163],[s*.917,.685,-.205]],.025,moss)
 }
 if(!l){
  p.box(0,.45,0,2.086,.073,.497,moss,M.METAL)
  p.box(0,.7,-.219,2.086,.351,.085,moss,M.METAL)
 }else{
  for(let i=0;i<6;i++)p.box(0,.452,-.191+i*.079,2.064,.041,.067,moss,M.METAL)
  for(let i=0;i<5;i++)p.box(0,.57+i*.071,-.218,2.064,.056,.045,moss,M.METAL)
 }
}
function terrace(f,l){
 concrete.draw(f.b)
 curb(f,island,patioY+.009,0xd2aa57,M.CONCRETE,.126)
 for(let [x,z,a]of seats)waitSeat(f.sub(x,z,a,patioY),l)
 for(let [x,z]of parasols)shade(f.sub(x,z,0,patioY),l)
 waitSeat(f.sub(15.618,-54.035,-pi/2,floorY),l)
 for(let [x,z,a]of [[12.874,-47.92,.015],[11.316,-47.84,.104]]){
  let y=patioY+.757
  f.pole(x,z,patioY,.712,.046,moss,M.METAL)
  f.pole(x,z,y-.061,.059,.419,0xcac6c0,M.METAL,.417,12)
  f.pole(x,z,patioY,.042,.298,moss,M.METAL,.238,9)
 }
 let R=rng(22762)
 for(let [x,z,h,w]of [[9.803,-46.431,.782,.644],[-1.013,-46.249,.817,1.585],[-19.291,-52.168,.924,4.21]]){
  f.pole(x,z,.138,.134,w,0xb9b09b,M.CONCRETE,w,20)
  f.pole(x,z,.269,.018,w-.152,0x896441,M.SOIL,w-.152,20)
  for(let i=0;i<ceil(w*6);i++){
   let a=i*pi*2/ceil(w*6),r=R.b(.49,.84)*w
   bush(f,x+cos(a)*r,.242,z+sin(a)*r,R.b(.454,.809),h*R.b(.677,1.099),R.pick([0x576f49,0x73854f,0x677d4e]),R,l,i%4?0:0xecc86b)
  }
 }
 if(!l)return
 for(let x of [-4.611,3.947,14.281]){
  let p=f.sub(x,-52.281)
  p.pole(0,0,patioY,.817,.295,moss,M.METAL)
  p.pole(0,0,patioY+.805,.126,.319,tint(moss,1.094),M.METAL,.239)
  p.pole(0,0,patioY+.929,.019,.178,ink)
 }
 for(let [x,z]of [[16.345,-50.924],[16.367,-49.743],[-10.777,-56.873]]){
  f.box(x,floorY+.021,z,.331,.041,.343,ink,M.METAL)
  f.pole(x,z,floorY,.612,.147,cyan,M.FABRIC,.039,8)
  f.pole(x,z,floorY+.36,.086,.085,snow,M.FABRIC,.076,8)
 }
}
function yard(f,l){
 apron.draw(f.b)
 serviceLane.draw(f.b)
 const rear=f.sub(6.419,-30.36,-.018),Q=rng(51565)
 rear.box(0,.31,0,28.731,.353,.581,0x948f81,M.AGGREGATE)
 rear.box(0,.813,0,28.584,.847,.459,0x43563d,M.MOSS)
 for(let j=0;j<43;j++)bush(rear,(j-21)*.664,.508,Q.b(-.096,.098),Q.b(.311,.441),Q.b(.737,1.062),Q.pick([0x546439,0x476745,0x4b7239]),Q,l)
 rear.box(-.2,.214,-.319,28.746,.128,.129,0xc49442,M.CONCRETE)
 for(let x of [-4.073,11.016])pointSign(f,x,-32.653,0,.165,0xded4b8,.807)
 const p=f.sub(2,-39.473)
 for(let z of [-2.339,.279,2.919])pointSign(p,4.609,z,pi,floorY,lemon,1.16)
 for(let x of [-26.33,-20.31,-13.518])pointSign(f,x,-60.837,0,floorY,snow,.846)
 curb(f,[-13.143,-36.707,-7.074,-35.132,13.794,-35.723,15.067,-36.101,16.745,-37.773,18.029,-39.968],.296,0xbbab95,M.CONCRETE,.194,true)
 let R=rng(25651)
 f.box(2.816,1.048,-64.134,24.794,1.846,.223,biscuit,M.SPLITFACE)
 f.box(2.827,1.969,-64.133,24.866,.102,.245,eave,M.STONE)
 for(let j=0;j<14;j++){
  const x=-9.189+j*1.842
  bush(f,x,.153,-65.044,R.b(.554,.897),R.b(1.067,1.528),R.pick([0x6c7c37,0x65793e,0x57754e]),R,l,j%5?0:0xd98449)
 }
 if(!l)return
 for(let [x,z]of [[-11.643,-57.191],[17.37,-56.691],[-23.412,-58.303]]){
  f.flat(x,.182,z,.742,.591,ink,M.METAL)
  for(let i=0;i<13;i++)f.flat(x-.338+i*.056,.186,z,.021,.609,0x676861,M.METAL)
 }
 for(let j=-1;j<2;j++){
  let x=j*2.595-11.851
  f.flat(x,.183,-60.854,2.581,5.058,tint(0x88857e,R.b(.934,1.045)),M.CONCRETE)
 }
 const q=f.sub(-9.708,-58.391,.216)
 q.pole(0,0,.168,.704,.256,biscuit,M.METAL)
 q.pole(0,0,.853,.046,.273,blue,M.METAL)
 if(l===2){
  for(let i=0;i<4;i++){
   let x=-.126+i*.074
   for(let j=0;j<12;j++){
    let a=j*pi/6,d=a+pi/6
    q.pipe([x,.631+.404*sin(a),.422+.444*cos(a)],[x+.007,.631+.404*sin(d),.422+.444*cos(d)],.023,blue,M.MATTE,.023,5)
   }
  }
 }
}
function wash(b,r,l){
 let f=village(b)
 yard(f,l)
 tunnel(f,l)
 roof(f,l)
 shop(f,l)
 terrace(f,l)
}
export const washCorner={51563:wash,51565:fuel}
