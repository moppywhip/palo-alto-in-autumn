// Forest Avenue between Cowper and Webster. Two small sixplexes
// behind a duplex and a cottage, with the drives in between. The
// upper galleries and open parking use the measured deck elevations.
import {Frame,unit,segment} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {profile} from './carpentry.js'
import {downspout,sconce} from './woodwork.js'
import {highSash,cutBay} from './eastHomeEmma.js'
import {skin,pair,pave,landing,border,cart} from './eastHomeParts.js'
import {boxDoor,slider,rail} from './eastHomeModern.js'
import {ridgeHip} from './eastHomeCharles.js'
import {parkKip} from './eastHomeKipling.js'
import {pots,tuft,bush} from './garden.js'
import {slats} from './eastHomeContemporary.js'

const h=pi/2,ivory=0xf3e8cc,almond=0xe6ceae,sand=0xe5d7be,frame=0x795b48
const olive=0x7c8144,brown=0x644737,smoke=0x505557,bay=0x484242,glass=0x838c89,oak=0x957459
const cream=0xf8f1e2,linen=0xf6edd7,biscuit=0xd8c3a4,walnut=0x7d5231,gate=0x614637
const concrete=0xb8afa0,pebble=0xa9a091,paving=0xc2beb1,iron=0x383530,stone=0x897f70
const shrub=0x657436,box=0x4f6433,earth=0x7a5940,red=0xcb5641,willow=0x82914c
const terracotta=0xa86241,fir=0x46572b,rose=0xda8491,sage=0x92a17a,lilac=0xb492b4
const carport=0xaba08a,dark=0x49463e,seaglass=0xaab4ad,muted=0x766758,bronze=0x554a3f
const pale=0xe3dccb,roof=0x757065,teal=0x526964,copper=0x905341,apron=0x938d7c
const westX=584.528,sharedX=598.153
const nearCars=[[603.817,315.815,.013,0,0x9a3935,.146],[603.925,318.391,.021,2,0x33373a,.146]]
const western=[[592.76,333.818,pi+.037,3,0x849193,.147],[592.683,336.623,.024,0,0xd1c4aa,.147],[592.752,342.169,pi-.014,8,0x283948,.147]]
const eastern=[[606.327,334.158,pi-.032,3,0x9c9f9c,.147],[606.44,339.758,.019,0,0x5e625f,.147],
 [606.437,342.416,pi+.017,2,0xcac5b7,.147],[608.144,348.312,.011,3,0xd8dbd3,.147]]
export const flatsCars=[...western,...eastern,...nearCars]

export function installFlats(data){
 for(let r of data.b){
  if(r[0]===55833)r[11][2]=[8.205,-2.76,2.263,null]
  if(r[0]===55842)r[11][2]=[8.611,-3.64,1.592,null]
 }
 const rows=new Map(data.b.filter(r=>r[0]===55831||r[0]===55832).map(r=>[r[0],r]))
 const w=rows.get(55832),e=rows.get(55831)
 // The upper storey spans the carports. Keep the back storage row
 // and the solid lower rooms as the collision footprints.
 if(w){
  w[4]=[590.051,347.128,590.051,332.343,595.232,332.343,595.232,320.082,587.372,320.082,587.372,347.128]
  w[5]=3;w[7]=[0,2,3,4,5]
 }
 if(e){
  e[4]=[611.411,346.338,611.411,320.415,601.584,320.415,601.584,332.685,609.271,332.685,609.271,346.338]
  e[5]=1;e[7]=[0,1,2,4]
 }
 const D=data.t.find(t=>t[0]===582.75&&t[1]===314.25)
 if(D){
  D[0]=582.578
  D[2]=D[8][0]=7
  D[5]=.804
  D[9]='Phoenix canariensis'
 }
}
function capBreast(q,l,w,d,b,t,c){
 // Narrow, shallow hips rise from the two mitred sides to a seam
 // against the wall. A thin dark metal fascia sits above the trim.
 let L=w/2,S=L-d*.622
 const P=[[-L,.046],[-S,d],[S,d],[L,.046]],T=[[-S+.199,t,-.036],[S-.199,t,-.036]]
 for(let j=0;j<3;j++){
  let [u,v]=P[j],[x,z]=P[j+1]
  let p=q.p(u,b,v),r=q.p(x,b,z),a=q.p(...T[0]),b2=q.p(...T[1])
  if(j===1)q.b.quad(p,r,b2,a,c,M.METAL,unit(0,d,t-b))
  else q.b.tri(p,r,j?b2:a,c,M.METAL,unit((j-1)*(t-b),L-S+.23,.387*(t-b)))
  q.beam([u,b-.045,v],[x,b-.045,z],.096,.091,frame,M.PLANK)
  if(!l)continue
  q.beam([u,b+.007,v],[x,b+.007,z],.041,.069,bay,M.METAL)
  if(j!==1)q.beam([j?u:x,b+.028,j?v:z],T[+(j===2)],.052,.073,bay,M.METAL)
 }
 if(l===2)for(let k=-2;k<=2;k++)q.beam([k*.318,b+.026,d],[k*.318,t+.021,.011],.027,.023,bay,M.METAL)
}
function triple(q,l,wide){
 let a=wide?2.014:1.728,b=wide?1.032:.897,d=wide?.571:.519
 const pts=[[-a,-.029],[-b,d],[b,d],[a,-.029]]
 const faces=cutBay(q,l,pts,M.STUCCO,.027,3.322,ivory,true,-.143)
 faces.forEach((f,j)=>{
  let m=j===1,w=m?(wide?1.68:1.462):(wide?.781:.652)
  f.front(0,.251,.008,f.len+.003,.29,almond,M.STUCCO)
  highSash(f,l,0,2.055,w,1.575,1,frame,glass,m?.196:.037,m?.25:.684,brown)
  if(l)f.box(0,1.171,.108,w+.181,.033,.156,tint(frame,.802),M.PLANK)
 })
 capBreast(q,l,2*a+.428,d+.276,3.394,3.741,bay)
}
function window534(q,l,x,z,w,n,shade,tall=false){
 highSash(q.sub(x,.027),l,0,z,w,tall?1.576:1.383,n,frame,glass,.062,shade,brown)
}
function sageCluster(q,l,x,z,R,r,c=lilac){
 if(!l)return
 const y=.123,h=R.b(.488,.803)
 tuft(q,x,y,z,r*.981,h*.687,sage,R)
 const count=l===2?20:9
 for(let j=0;j<count;j++){
  let a=j*2.3999,v=R.b(.38,.811)*r
  let X=x+Math.cos(a)*v,Z=z+Math.sin(a)*v,t=y+h*R.b(.785,1.231)
  q.pipe([x,y,z],[X,t,Z],.011,tint(sage,R.b(.762,1.158)),M.MOSS,.005,3)
  if(j%3||l===1)q.ball(X,t,Z,.046,tint(c,R.b(.784,1.121)),M.FABRIC,.081,.041,4)
  if(l===2)q.ball(x+(X-x)*.815,t-.147,z+(Z-z)*.803,.058,tint(sage,R.b(.739,1.18)),M.MOSS,.088,.049,4)
 }
}
function utilities(q,l){
 if(!l)return
 const lid=q.sub(593.72,289.041,pi+.009)
 for(let [x,d] of [[0,.579],[.516,.474],[.903,.243]]){
  lid.box(x,.121,0,d-.029,.047,d+.023,concrete,M.CONCRETE,31)
  lid.flat(x,.147,0,d-.069,d-.038,stone,M.METAL)
  lid.flat(x,.151,0,d-.096,d-.078,pebble,M.CONCRETE)
  if(l===2)lid.flat(x,.155,.073,.08,.017,bronze,M.METAL)
 }
 let meter=q.sub(595.616,288.878,pi)
 for(let s of pair){
  meter.box(.25*s,.13,0,.423,.055,.619,paving,M.CONCRETE,31)
  if(s>0)meter.flat(.25,.159,0,.295,.497,stone,M.METAL)
  else for(let d of pair)meter.pole(-.251,.142*d,.149,.025,.118,stone,M.METAL,.11,10)
  if(l===2)meter.flat(.252*s,.177,-.038,.075,.029,iron,M.METAL)
 }
}
function duplex534(b,r,l,nav){
 const q=new Frame(b,0,0),f=q.sub(591.432,299.994,pi-.007)
 if(nav){
  nav.rect(f,-1.387,1.142,2.298,2.469,.028)
  nav.rect(f,2.135,.336,3.031,.487,.035)
  nav.rect(f,4.556,-7.521,.426,3.512,.045)
  nav.rect(q,586.721,295.657,1.051,6.813,.044)
  nav.rect(q,595.532,295.476,.716,3.209,.023)
  nav.rect(q,592.376,313.512,1.37,1.566,.039)
  nav.rect(q,589.523,316.27,.894,3.869,.054)
  return
 }
 // Bay facing Forest, second bay beside the dining room and a deep,
 // two-door stair recess opening in the corner of the duplex.
 skin(f,.013,-7.701,8.734,9.927,.049,6.094,ivory,M.STUCCO)
 skin(f,1.998,-1.425,4.785,2.872,.053,6.076,ivory,M.STUCCO)
 skin(f,-3.379,-1.384,1.956,2.818,.047,6.096,ivory,M.STUCCO)
 skin(f,-1.386,-1.377,2.115,2.821,3.381,6.099,ivory,M.STUCCO)
 skin(f,-1.411,-.845,2.199,4.021,.063,.998,pebble,M.STONE)
 f.box(-1.421,1.014,-.839,2.198,.092,4.016,concrete,M.CONCRETE)
 ridgeHip(f.sub(.024,.524),10.134,13.921,5.613,6.238,9.139,smoke,frame,l)
 f.box(0,5.999,-6.451,10.111,.166,13.849,sand,M.PLANK)
 triple(f.sub(2.116,.045),l,false)
 triple(f.sub(4.382,-7.626,-h),l,true)
 window534(f,l,2.167,4.861,1.346,1,.746,true)
 window534(f,l,-1.666,4.85,2.223,2,.45,true)
 window534(f,l,-3.549,2.123,.826,1,.683)
 boxDoor(f.sub(-1.937,-2.71,0,1.063),l,walnut,false,'536')
 window534(f.sub(0,-2.746),l,-.891,2.263,.612,1,.581)
 boxDoor(f.sub(-.413,-1.104,h,1.056),l,walnut,true,'534')
 sconce(f,-1.386,2.977,-2.616,l)
 landing(f.sub(-1.428,1.155),l,2.235,1.446,1.063,5,pebble,iron)
 for(let s of pair){
  const x=-1.426+s*1.069
  f.pipe([x,1.932,-.143],[x,1.932,1.126],.035,iron,M.METAL,.034,6)
  f.pole(x,.118,1.027,.902,.029,iron,M.METAL)
  f.box(x,1.193,.532,.196,.297,1.144,almond,M.STUCCO)
  let side=f.sub(s*4.387,-6.398,-h*s)
  for(let j=0;j<3;j++)window534(side,l,-3.939+3.907*j,4.817,j===1?1.687:1.979,2,j===2?.612:.395)
  for(let x of [-5.993,5.766])downspout(side,x,.058,6.077,frame,l)
  if(s>0){
   window534(side,l,3.241,2.163,1.036,1,.069)
   window534(side,l,-4.91,2.188,1.306,1,.39)
  }else{
   window534(side,l,-2.301,2.247,1.194,1,.364)
   window534(side,l,1.529,2.195,1.451,1,.684)
   window534(side,l,4.066,2.116,1.279,1,.527)
  }
 }
 const back=f.sub(0,-12.686,pi)
 for(let t of [2.085,4.805]){
  window534(back,l,2.413,t,1.263,1,.571)
  window534(back,l,-2.628,t,2.066,2,.279)
 }
 boxDoor(back.sub(.951,0,0,.932),l,walnut,true)
 landing(back.sub(.959,.069),l,1.352,1.521,.941,5,concrete,iron)
 // Smooth walk from the tree wells, with river rock and tall lavender
 // on both sides. The date palm behind is visible over the steep hip.
 q.flat(591.297,.113,304.552,11.079,25.783,earth,M.SOIL)
 pave(q.sub(westX,291.677),3.298,24.163,.144,apron,M.ROAD,3)
 pave(q.sub(592.787,291.566),1.532,6.071,.145,paving,M.CONCRETE,3)
 q.box(586.131,.178,295.697,.137,.145,8.097,concrete,M.CONCRETE,31)
 q.box(596.346,.172,296.163,.145,.148,8.975,concrete,M.CONCRETE,31)
 q.flat(588.346,.121,295.711,4.246,7.898,0x788049,M.MOSS)
 q.flat(594.886,.124,295.228,2.627,7.025,earth,M.SOIL)
 border(q.sub(586.677,295.561,h),l,6.723,1.062,1.39,box,red,53401)
 border(q.sub(595.446,295.463,h),l,3.479,.914,1.019,shrub,0,53402)
 q.flat(590.565,.128,314.484,9.197,3.581,earth,M.SOIL)
 q.flat(587.991,.143,314.684,3.058,3.771,pebble,M.CONCRETE)
 for(let z of [312.091,310.852])cart(q.sub(586.502,z,h),l,z>312?teal:iron)
 utilities(q,l)
 if(!l)return
 const R=rng(5343)
 for(let [x,z,r] of [[594.512,292.918,.712],[594.327,295.758,.841],[591.336,293.244,.746],[590.876,294.366,.781],[588.446,294.958,.817],[587.718,295.755,.932],[589.888,297.571,.753]])sageCluster(q,l,x,z,R,r)
 for(let [x,z] of [[589.079,295.731],[587.929,298.126],[591.155,298.731],[595.061,298.269],[588.314,316.226],[589.527,315.545]])bush(q,x,.139,z,R.b(.349,.759),R.b(.447,.892),R.pick([olive,box,shrub]),R,l)
 for(let j=0;j<27;j++)tuft(q,R.b(587.723,591.729),.122,R.b(292.012,295.731),R.b(.113,.357),R.b(.154,.362),R.pick([sage,willow,shrub]),R)
 pots(q,594.63,299.199,R,l,.951,red,.143)
}


function roundOpening(q,l,r){
 const n=l===2?40:20,d=.321
 // A square panel with a through-cut round opening. Carry the
 // stucco back around its reveal and turn the wall to the porch.
 function ring(a,k,z){
  let x=Math.cos(a),y=Math.sin(a)
  let rr=k?r/Math.max(Math.abs(x),Math.abs(y)):r
  return q.p(rr*x,rr*y,z)
 }
 for(let j=0;j<n;j++){
  const u=2*pi*j/n,v=2*pi*(j+1)/n
  for(let z of [0,-d]){
   let A=ring(u,1,z),B=ring(v,1,z),C=ring(v,0,z),D=ring(u,0,z)
   if(z)q.b.quad(D,C,B,A,sand,M.STUCCO)
   else q.b.quad(A,B,C,D,ivory,M.STUCCO)
  }
  q.b.quad(ring(v,0,0),ring(u,0,0),ring(u,0,-d),ring(v,0,-d),almond,M.STUCCO)
 }
}
function eaveBracket(f,l,x,y){
 const g=f.sub(x,0,0,y)
 g.box(0,-.393,.021,.122,.854,.145,cream,M.PLANK)
 g.box(0,-.034,.392,.14,.151,.813,cream,M.PLANK)
 g.beam([0,-.69,.093],[0,-.069,.687],.136,.113,cream,M.PLANK)
 if(l===2)g.box(0,-.372,.411,.024,.097,.174,tint(cream,.922),M.PLANK)
}
function bungalow544(b,r,l,nav){
 const q=new Frame(b,0,0),f=q.sub(605.392,301.649,pi+.021)
 if(nav){
  for(let car of nearCars)parkKip(nav,car)
  nav.rect(f,-1.986,1.623,3.98,1.212,.045)
  nav.rect(f,1.715,.634,3.593,1.361,.034)
  nav.rect(q,606.361,296.324,1.328,2.006,.047)
  nav.rect(q,610.961,298.812,.121,12.27,.012)
  nav.rect(q,610.996,312.121,1.721,14.518,.044)
  nav.rect(q,600.822,306.094,.137,3.458,.051)
  return
 }
 // The shaded south room carries a lower cross hip. A separate
 // shallow gable and its knee braces turn down the shared driveway.
 skin(q,604.972,311.129,9.937,6.244,.039,3.211,biscuit,M.STUCCO)
 skin(f,2.18,-3.246,4.478,6.528,.031,2.931,ivory,M.STUCCO)
 skin(f,-2.016,-4.355,3.992,6.086,.067,3.016,biscuit,M.STUCCO)
 skin(f,-2.097,-.033,4.007,2.908,.041,.617,concrete,M.CONCRETE)
 skin(f,-2.014,-.122,4.108,3.331,2.759,3.003,ivory,M.STUCCO)
 skin(f,-.016,-.314,.264,3.186,.507,2.817,almond,M.STUCCO)
 skin(f,-3.849,-.374,.352,2.633,.463,2.803,biscuit,M.STUCCO)
 const screen=f.sub(-2.591,1.269)
 screen.box(-.052,.601,-.156,2.49,.902,.318,ivory,M.STUCCO)
 screen.box(-.051,2.723,-.157,2.497,.325,.318,ivory,M.STUCCO)
 for(let k of pair)screen.box(k*1.015,1.801,-.163,.522,1.529,.32,ivory,M.STUCCO)
 screen.box(-1.312,1.81,-.187,.177,1.491,.32,ivory,M.STUCCO)
 roundOpening(screen.sub(0,0,0,1.801),l,.757)
 screen.box(1.413,2.651,-.205,.284,.216,.245,ivory,M.STUCCO)
 screen.beam([1.193,2.263,-.149],[1.731,2.795,-.149],.203,.293,ivory,M.STUCCO)
 screen.beam([-1.22,2.227,-.857],[-1.229,2.696,-1.34],.293,.349,ivory,M.STUCCO)
 const p=f.sub(-1.107,-1.31,0,.613)
 boxDoor(p,l,gate,true,'544')
 highSash(f.sub(-2.855,-1.304),l,0,1.78,1.172,1.333,1,almond,0x56645d,.064,.163)
 sconce(f,-.433,2.266,-1.273,l)
 f.box(-1.194,.609,-.016,1.403,.128,2.697,pale,M.CONCRETE,31)
 landing(f.sub(-.738,1.311),l,1.052,.875,.674,3,paving)
 ridgeHip(q.sub(605.808,300.105,pi),9.067,14.461,4.859,3.089,4.484,roof,cream,l)
 profile(f.sub(4.492,-3.079,-h),[[-3.39,2.968],[0,3.91],[3.619,2.968]],4.257,roof,ivory,cream,l,M.STUCCO,M.ROOF,.587)
 profile(q.sub(599.943,311.2,h),[[-3.216,2.959],[0,3.956],[3.268,2.959]],6.075,roof,biscuit,linen,l,M.STUCCO,M.ROOF,.497)
 for(let [i,x] of [.71,2.096,3.482].entries()){
  highSash(f,l,x,1.853,i===1?1.262:.918,1.377,1,cream,glass,.011,i===1?.317:.584)
  if(l&&i!==1)eaveBracket(f,l,x+(i-1)*.409,2.801)
 }
 let west=f.sub(4.401,-3.256,-h)
 for(let x of [-2.726,2.692])eaveBracket(west,l,x,3.044)
 window534(west,l,-.821,1.65,1.571,2,.524)
 west.box(.811,1.523,.167,1.045,2.961,.359,ivory,M.STUCCO)
 west.box(.811,3.678,.071,.762,1.961,.114,biscuit,M.STUCCO)
 west.box(.811,4.624,.063,1.003,.135,.329,pale,M.STUCCO)
 for(let [i,x] of [-3.104,.135,3.219].entries()){
  highSash(q.sub(609.967,311.05,-h),l,x,1.776,1.011,1.182,1,cream,glass,.076,.427)
  if(i!==1)highSash(q.sub(605.138,314.262),l,x,1.887,1.589,1.235,2,cream,glass,.051,.616)
 }
 boxDoor(q.sub(604.918,314.204,0,.167),l,teal,true)
 highSash(q.sub(600.039,311.049,h),l,.758,1.897,2.311,1.343,2,cream,glass,.073,.527)
 for(let z of [301.933,307.691])downspout(q.sub(600.96,z,h),0,.031,2.907,cream,l)
 slats(q.sub(600.755,306.154,h),l,3.536,1.732,gate)
 // Central drive with a dark edge, flared outer path and both
 // short covered parking stalls next to the one-storey cottage.
 q.flat(605.996,.121,305.653,12.819,27.954,earth,M.SOIL)
 pave(q.sub(sharedX,291.619),3.282,27.567,.144,stone,M.ROAD,5)
 q.flat(603.517,.142,317.141,8.616,5.399,stone,M.ROAD)
 q.flat(600.298,.141,310.247,1.41,9.989,pebble,M.CONCRETE)
 for(let z of [314.635,317.121,319.784])q.flat(604.066,.146,z,5.724,.079,pale,M.CONCRETE)
 let porchPath=segment(b,606.041,299.531,612.402,296.958)
 porchPath.flat(0,.147,0,porchPath.len,1.041,paving,M.CONCRETE)
 q.flat(611.972,.145,294.397,.877,5.535,paving,M.CONCRETE)
 slats(q.sub(610.963,298.954,h),l,12.471,1.831,walnut,.17)
 border(q.sub(611.181,311.956,h),l,14.226,1.483,1.964,fir,0,54401,true)
 border(q.sub(602.788,301.092),l,3.474,.992,1.212,box,0,54402)
 border(q.sub(600.926,301.62,h),l,3.214,.981,1.104,box,0,54403)
 for(let z of [318.841,317.803])cart(q.sub(609.288,z,h),l,z>318?teal:dark)
 if(!l)return
 const R=rng(54404)
 for(let i=0;i<4;i++){
  const X=606.667+R.b(-.831,.742),Z=296.492+R.b(-.633,.659)
  q.pipe([606.359,.141,296.237],[X,1.396,Z],.048,walnut,M.PLANK,.021,5)
  bush(q,X,.725,Z,.881,1.137,olive,R,l,lilac)
 }
 for(let [x,z] of [[608.101,299.528],[606.768,294.116],[603.376,297.782],[600.214,297.989]])sageCluster(q,l,x,z,R,.699)
 for(let j=0;j<36;j++)tuft(q,R.b(600.005,609.453),.128,R.b(294.128,297.591),R.b(.224,.665),R.b(.189,.478),R.pick([willow,olive,sage,box]),R)
 for(let j=0;j<17;j++)tuft(q,R.b(600.117,603.814),.125,R.b(298.286,300.13),R.b(.249,.443),R.b(.173,.43),R.pick([willow,sage]),R)
}


function stair(q,l,n,t,w,d){
 const h=(t-.148)/n,r=d/n
 for(let j=0;j<n;j++){
  let y=t-j*h,z=(j+.5)*r
  q.box(0,y-.047,z,w,.094,r+.017,pebble,M.CONCRETE)
  if(l===2)q.box(0,y-.024,z+r*.461,w+.008,.056,.046,concrete,M.STONE)
 }
 for(let s of pair){
  let x=s*(w/2-.028)
  q.beam([x,t-.199,0],[x,.086,d],.145,.092,iron,M.METAL)
  q.beam([x,t+.976,0],[x,1.106,d],.068,.054,bronze,M.METAL)
  q.beam([x,t+.174,0],[x,.313,d],.047,.037,bronze,M.METAL)
  if(!l)continue
  for(let j=0;j<=n;j++){
   let y=t-h*j,z=r*j
   q.box(x,y+.446,z,.048,1.106,.048,bronze,M.METAL)
   if(l===2&&j<n)q.box(x,y+.488,z+r*.497,.026,.872,.025,bronze,M.METAL)
  }
 }
}
function unitFront(p,l,w,k,door,seed){
 const R=rng(seed),s=(seed&1)?-1:1
 p.box(0,1.188,.018,w,2.381,.102,sand,M.STUCCO,29)
 boxDoor(p.sub((w/2-.996)*s,.084),l,door)
 slider(p,l,-s*.927,1.391,.085,2.378,1.263,2,k>0?bronze:stone,R.b(.091,.691),seaglass)
 sconce(p,s*(w/2-.391),1.74,.141,l)
 if(!l)return
 p.flat(s*(w/2-1.069),.007,.5,.818,.448,tint(earth,R.b(.687,1.109)),M.FABRIC)
 if(seed%3===0)pots(p,-s*1.996,.319,R,l,.794,0,.011)
 if(seed%3===1){
  p.box(-s*1.46,.267,.403,1.726,.054,.434,walnut,M.PLANK)
  for(let k of pair)p.box(-s*1.468+k*.692,.133,.393,.033,.277,.264,bronze,M.METAL)
 }
}
function mailbox(q,l,n){
 q.box(0,1.134,.071,.981,1.099,.192,0x797266,M.METAL)
 if(!l)return
 for(let i=0;i<6;i++){
  let x=(i%2-.5)*.46,y=.941+Math.floor(i/2)*.262
  q.box(x,y,.163,.431,.232,.052,carport,M.METAL,29)
  q.front(x-.012,y+.037,.198,.284,.031,dark,M.METAL)
  q.disk(x+.16,y-.037,.199,.031,.031,bronze,M.METAL,6)
 }
 sign(q,0,1.904,.184,.67,.249,String(n),bronze,'Sans',543,4)
}
function carports(q,l,s){
 const w=s<0,z0=w?332.397:332.735,z1=w?346.497:346.298,H=(z1-z0)/5
 const X=w?595.81:603.809,X2=w?590.06:609.27,dir=w?-h:h
 for(let j=0;j<=5;j++){
  let z=z0+H*j
  q.box(X,1.392,z,.126,2.652,.126,bronze,M.METAL)
  q.box(X,.343,z,.229,.437,.239,pebble,M.CONCRETE,31)
  if(j===5)continue
  z+=H*.5
  const f=q.sub(X2,z,dir)
  f.box(0,1.307,.034,H-.027,2.338,.131,carport,M.PLANK,31)
  f.box(0,2.154,.258,H-.291,.799,.511,gate,M.PLANK)
  for(let k of pair)f.box(k*.253*(H-.294),2.14,.516,(H-.394)*.488,.716,.037,oak,M.PLANK,29)
  f.box(0,.166,.19,H-.146,.114,.25,concrete,M.CONCRETE,31)
  if(l){
   f.box(0,2.195,.553,.347,.099,.081,bronze,M.METAL)
   f.box(0,2.17,.636,.064,.122,.054,iron,M.METAL)
   f.box(0,2.498,2.813,.853,.081,.139,bronze,M.METAL)
   f.box(0,2.453,2.813,.712,.032,.103,linen,M.GLOW)
   f.flat(-H*.5,.151,2.714,.07,5.198,tint(concrete,.883),M.CONCRETE)
  }
 }
 q.box(X,2.565,(z0+z1)/2,.197,.323,z1-z0+.318,gate,M.PLANK)
 q.box((X+X2)/2,2.718,(z0+z1)/2,Math.abs(X-X2)+.454,.22,z1-z0+.281,pale,M.STUCCO)
}
function gallery(q,l,s,doors){
 const west=s<0,c=west?532:542,dir=west?-h:h
 const T=west?3.326:2.939,X=west?595.944:600.893,z=west?319.91:320.274,z2=west?346.994:332.224,d=west?4.476:4.225
 let Z=z+d,X2=west?X:603.587
 // The narrow deck on 542 turns twice around the setback in the
 // lower storey, widening just above the end of the first stair.
 stair(q.sub(X,Z,pi),l,west?17:16,T,1.109,d)
 q.box(X,T-.113,(Z+z2)/2,1.321,.224,z2-Z,pale,M.STUCCO)
 rail(q.sub(X-s*.578,(Z+z2)/2,dir),l,z2-Z,T,.97,bronze,5)
 if(!west){
  q.box(602.53,T-.113,331.681,2.361,.224,1.197,pale,M.STUCCO)
  q.box(X2,T-.113,339.025,1.497,.224,14.239,pale,M.STUCCO)
  rail(q.sub(602.078,332.232),l,3.437,T,.966,bronze,5)
  rail(q.sub(602.918,339.379,h),l,13.937,T,.966,bronze,5)
 }
 const start=west?595.251:601.554,back=west?595.251:604.286
 let side=q.sub(back,339.481,dir)
 // Two studios below and four upper entrances along the gallery.
 for(let j=0;j<2;j++){
  let zz=323.36+5.999*j
  let u=q.sub(start,zz,dir,west?.367:.241)
  unitFront(u,l,5.973,j,doors[(1+j)%3],c*10+j+(west?1:0))
  if(!j){
   const stand=q.sub(X-s*.683,z+.717,dir)
   stand.box(0,1.007,0,.892,1.912,.133,sand,M.STUCCO)
   mailbox(stand.sub(0,.026),l,c)
  }
  let v=q.sub(start,zz,dir,T)
  if(j)unitFront(v,l,5.951,1,doors[2],c+3)
  else{
   slider(v,l,0,1.507,.041,2.311,1.231,2,bronze,.329,glass)
   boxDoor(v.sub(west?-2.397:2.357,.048),l,doors[0])
  }
  unitFront(side.sub(s*(j?3.363:-3.363),0,0,T),l,6.693,1,doors[j],c*100+13+j)
 }
 for(let z of [330.973,345.875]){
  q.box(z>334?X2:X,T+1.116,z,.122,2.296,.122,cream,M.PLANK)
 }
}
function rearApts(b,r,l,nav){
 let q=new Frame(b,0,0)
 const west=r[0]===55832,s=west?-1:1
 if(nav){
  for(let car of west?western:eastern)parkKip(nav,car)
  nav.rect(q,west?595.941:600.869,west?322.066:322.367,1.153,4.577,.042)
  nav.rect(q,west?596.747:600.093,west?320.627:320.991,.288,1.019,.062)
  let z0=west?332.397:332.735,z1=west?346.497:346.298
  for(let j=0;j<=5;j++)nav.post(q,west?595.81:603.809,z0+(z1-z0)*j/5,.125)
  if(west){
   nav.rect(q,583.116,349.885,1.592,4.942,.019)
   nav.rect(q,590.087,352.431,15.976,.224,.026)
  }else{
   for(let x of [603.297,611.103])nav.post(q,x,349.711,.138)
   nav.rect(q,605.288,352.432,14.806,.131,.014)
   nav.rect(q,611.808,335.358,.142,33.245,.015)
  }
  return
 }
 if(west){
  // The western prism runs unbroken behind the stair across its hip.
  skin(q,591.318,326.186,7.838,12.397,.037,3.278,almond,M.STUCCO)
  skin(q,588.727,339.671,2.664,14.985,.054,3.403,sand,M.STUCCO)
  skin(q,591.295,333.543,7.914,27.187,3.036,5.751,sand,M.STUCCO)
  q.box(591.569,5.458,333.575,10.104,.154,28.017,ivory,M.PLANK)
  ridgeHip(q.sub(591.576,319.437,pi-.002),10.068,28.207,4.747,5.642,7.369,roof,bronze,l)
  q.flat(589.539,.116,334.258,14.651,36.736,earth,M.SOIL)
  pave(q.sub(westX,315.782),3.304,32.814,.144,apron,M.ROAD,5)
  q.flat(591.656,.139,318.41,12.127,3.249,stone,M.ROAD)
  q.flat(593.766,.145,339.852,7.528,15.097,apron,M.ROAD)
  q.flat(590.327,.143,349.712,13.366,5.474,apron,M.ROAD)
  q.flat(586.902,.14,334.055,1.057,27.184,concrete,M.CONCRETE)
  border(q.sub(583.155,349.822,h),l,4.769,1.651,1.706,box,rose,53201,true)
  border(q.sub(592.462,317.087),l,4.627,1.337,1.136,olive,0,53202)
  slats(q.sub(590.119,352.432,pi),l,15.977,1.816,gate,.124)
  q.box(591.627,3.334,346.963,9.639,.174,1.069,paving,M.STUCCO)
  rail(q.sub(591.291,347.494),l,8.972,3.422,.881,bronze)
  boxDoor(q.sub(594.422,347.154,0,3.367),l,teal,true)
 }else{
  skin(q,606.469,326.556,9.861,12.418,.029,5.297,sand,M.STUCCO)
  skin(q,610.33,339.484,2.104,13.804,.042,3.032,almond,M.STUCCO)
  skin(q,607.881,339.099,7.243,14.594,2.748,5.428,sand,M.STUCCO)
  q.box(606.007,5.14,326.116,11.769,.194,12.344,cream,M.PLANK)
  q.box(607.36,5.215,338.887,9.339,.122,15.781,pale,M.PLANK)
  ridgeHip(q.sub(605.957,319.921,pi-.005),11.709,12.392,5.724,5.377,7.479,0x76685b,bronze,l)
  ridgeHip(q.sub(607.203,323.983,pi-.004),9.179,22.816,4.307,5.498,7.081,roof,bronze,l)
  q.flat(605.181,.114,336.073,14.795,32.729,earth,M.SOIL)
  q.flat(600.158,.142,341.841,7.283,20.093,apron,M.ROAD)
  q.flat(606.193,.144,340.761,6.046,16.098,apron,M.ROAD)
  q.flat(607.14,.145,349.244,9.934,5.879,stone,M.ROAD)
  q.box(607.156,2.299,348.16,8.033,.162,3.386,paving,M.METAL)
  q.box(607.153,2.188,349.706,8.103,.196,.185,bronze,M.METAL)
  for(let x of [603.297,611.103])q.box(x,1.177,349.711,.141,2.119,.143,bronze,M.METAL)
  for(let j=0;j<14;j++)q.box(603.374+.582*j,2.401,348.16,.037,.069,3.414,carport,M.METAL)
  slats(q.sub(605.27,352.432,pi),l,14.736,1.861,gate,.137)
  slats(q.sub(611.929,335.385,h),l,33.238,1.761,gate,.157)
  border(q.sub(609.372,351.419),l,4.396,.964,1.027,box,0,54253)
 }
 // The broad asphalt strip and the row of exterior storage lockers
 // are visible from the street through the gap between the houses.
 if(!west)pave(q.sub(sharedX,319.128),3.291,32.849,.146,stone,M.ROAD,5)
 gallery(q,l,s,west?[teal,oak,copper]:[walnut,teal,brown])
 carports(q,l,s)
 let z=west?320.028:320.311,x=west?591.339:606.47
 let face=q.sub(x,z,pi)
 for(let y of west?[1.639,4.742]:[1.467,4.38]){
  for(let k of pair)slider(face,l,k*(west?1.974:2.417),y,.078,west?2.428:3.057,1.351,2,bronze,k>0?.698:.091,glass)
 }
 let back=q.sub(west?591.276:607.837,west?347.188:346.445)
 for(let k of pair)slider(back,l,k*(west?1.356:1.601),west?4.762:4.342,.034,1.731,1.371,2,bronze,.359,glass)
 const edge=west?587.335:611.527
 for(let j=0;j<6;j++){
  let g=q.sub(edge,322.81+j*4.231,west?h:-h)
  slider(g,l,0,west?1.68:1.52,.031,2.341,1.227,j===3?3:2,stone,j%2?.641:.24,glass)
  slider(g,l,0,west?4.731:4.358,.026,2.156,1.329,2,stone,j%3?.452:.074,glass)
  if(!l)continue
  if(j%2===1)downspout(g,1.712,.044,west?5.475:5.187,bronze,l)
  if(j%2===0){
   let x=west?592.914:608.932
   q.pole(x,322.809+j*4.243,6.452,.872,.076,carport,M.METAL,.071,7)
   q.pole(x,322.809+j*4.243,7.325,.113,.141,bronze,M.METAL,.105,7)
  }
 }
}
export const forestFlats={55833:duplex534,55842:bungalow544,55832:rearApts,55831:rearApts}

