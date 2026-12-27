// Original Palo Alto High School auditorium. Its west gable and the
// stairs face the court. The higher, transverse roof is over the stage.
import {M,pi,TAU,cos,sin,hypot,min,max,rng,tint,abs,round} from './palette.js'
import {campus,schoolPoint,schoolRect} from './schoolFrame.js'
import {pitched,slope} from './clay.js'
import {archedMoulding,vault,schoolPane,castStone,crest,ironwork} from './mission.js'
import {sign,pic,textFit} from './atlas.js'
import {bed,greens,bush} from './garden.js'
const cream=0xf4e5ca,plaster=0xe8d6bc,earth=0xa6754e,sand=0xc39368,dark=0x79482d,stone=0xbf8d62,light=0xd9ad77,
 steel=0x8c8878,black=0x242728,oak=0x5c3326
const front=(b)=>campus(b).sub(-49.676,-47.248,pi/2)
const rails=[-5.428,-2.714,0,2.714,5.428],steps=3.942
const trim=0xe2cca5
function gableLights(f,x,l){
 const q=f.sub(x,.041)
 q.box(0,3.683,.058,.154,.611,.137,black,M.METAL)
 q.beam([0,3.705,.041],[0,3.871,.447],.065,.083,black,M.METAL)
 q.pole(0,.441,3.447,.09,.208,black,M.METAL,.239,4)
 q.pole(0,.441,3.537,.592,.202,0xffe7b6,M.GLOW,.346,4)
 q.pole(0,.441,4.129,.084,.37,black,M.METAL,.373,4)
 q.pole(0,.441,4.193,.18,.367,black,M.METAL,.091,4)
 q.pole(0,.441,4.331,.174,.082,black,M.METAL,.038)
 if(l)for(let i=0;i<4;i++){
  let a=i*pi*.5
  q.pipe([cos(a)*.21,3.52,.441+sin(a)*.21],[cos(a)*.358,4.151,.441+sin(a)*.358],.019,black,M.METAL)
 }
}
function stonework(f,l){
 const spring=6.421
 f.box(0,3.942,.093,4.296,5.913,.259,earth,M.STUCCO)
 f.arch(0,spring,.082,4.493,2.251,0x503328,M.STUCCO,31)
 f.arch(0,spring,.113,2.129,1.059,0x687882,M.GLASS,29)
 for(let i=-5;i<6;i++){
  let x=i*.184,H=Math.sqrt(1.104*1.104-x*x)
  f.box(x,spring+H/2,.152,i%3?.026:.061,H,.061,black,M.METAL)
  if(l&&i>=0){
   let a=i*.178
   f.box(0,spring+a,.161,2*Math.sqrt(1.091*1.091-a*a),.03,.053,black,M.METAL)
  }
 }
 for(let [r,w,z,c] of [[1.104,.096,.166,dark],[1.201,.109,.279,sand],[1.323,.162,.356,earth],
 [1.509,.093,.401,light],[1.632,.175,.496,stone],[1.816,.133,.58,earth],[1.984,.076,.631,light],[2.075,.135,.468,sand]]){
  archedMoulding(f,0,spring,z,r,w,.148,c,l)
  if(!l)continue
  for(let j=0;j<19;j++){
   let a=(j+.5)*pi/19
   f.beam([cos(a)*r,spring+r*sin(a),z+.001],[cos(a)*(r+w*.881),spring+(r+w*.881)*sin(a),z+.003],.01,.014,0x704322,M.STONE)
  }
 }
 f.box(0,4.237,.279,2.824,.566,.229,sand,M.STUCCO)
 f.box(0,4.581,.308,2.961,.163,.284,light,M.STONE)
 f.box(0,5.177,.256,2.833,.647,.312,stone,M.STUCCO)
 f.box(0,5.587,.317,2.931,.137,.283,earth,M.STUCCO)
 f.box(0,5.676,.357,3.055,.083,.311,light,M.STUCCO)
 for(let x of [-.688,0,.688])crest(f,x,5.184,.386,.224,l,stone)
 f.box(0,6.364,.411,3.343,.129,.296,light,M.STONE)
 f.box(0,6.266,.303,3.123,.127,.444,earth,M.STUCCO)
 for(let s of [-1,1]){
  let u=s*2.519
  let q=f.sub(u,.289)
  q.box(0,3.733,.013,.561,5.401,.548,stone,M.STUCCO)
  for(let j=0;j<3;j++){
   let x=s*(1.337+j*.234)
   castStone(f,x,.456+j*.037,1.147,5.738,.107+(j===2?.017:0),j===2?sand:stone,l)
   f.box(x,6.055,.43,.218,.858,.276,j===2?light:sand,M.STONE)
  }
  for(let [y,h,w,c] of [[.98,.388,.738,sand],[1.239,.102,.672,earth],[1.335,.094,.548,light],
   [5.423,.216,.539,earth],[5.657,.213,.649,stone],[5.821,.112,.735,light],[6.188,.548,.566,sand],
   [6.476,.155,.851,stone],[6.584,.077,.992,light]]){
   q.box(0,y,.269,w,h,w,c,M.STUCCO)
  }
  // Twisted colonnettes and a second smooth pilaster.
  q.pole(0,.348,1.303,4.139,.218,stone,M.STUCCO,.213,l?15:8)
  if(l)for(let j=0;j<3;j++){
   const cord=i=>{
    let a=TAU*(j/3+i/21)
    return [.177*cos(a),1.334+i*.064,.342+.177*sin(a)]
   }
   for(let i=0;i<64;i++)q.pipe(cord(i),cord(i+1),.084,j===0?stone:sand,M.STUCCO,.082,5,false)
  }
  q.pole(0,.237,6.571,.196,.257,sand,M.STONE,.223,6)
  q.pole(0,.24,6.75,.596,.14,light,M.STUCCO,.11,6)
  q.ball(0,7.362,.271,.13,stone,M.STONE)
  q.box(s*.81,3.721,-.054,1.041,5.19,.15,cream,M.STUCCO)
  for(let j=0;j<6;j++)q.box(.786*s,1.121+j*.816,0,1.029,.124,.134,sand,M.STONE)
  q.box(s*.907,6.257,.081,1.624,.604,.577,sand,M.STUCCO)
  for(let j of [0,1])q.box(s*.925,6.559+j*.12,.144,1.772+j*.069,.121,.611+j*.126,j?light:earth,M.STONE)
  q.box(s*1.388,3.521,.001,.428,5.127,.325,stone,M.STUCCO)
  for(let y of [.851,1.263,5.57,5.851])q.box(s*1.386,y,.004,.55,.172,.478,y>1?earth:light,M.STUCCO)
  gableLights(f,s*3.164,l)
 }
}
function rose(f,l){
 const q=f.sub(0,.05,0,10.293)
 q.disk(0,0,0,.395,.395,0x422d26,M.STUCCO,22)
 q.ring(0,0,.021,.372,.372,.087,sand,M.STUCCO,22,0,TAU)
 if(!l)return
 q.ring(0,0,.04,.114,.114,.024,light,M.STONE,13,0,TAU)
 for(let j=0;j<8;j++){
  const a=TAU*j/8
  q.ring(.248*cos(a),.248*sin(a),.042,.085,.085,.031,light,M.STONE,12,0,TAU)
  q.beam([.17*cos(a),.17*sin(a),.039],[.383*cos(a+.377),.383*sin(a+.377),.03],.03,.044,stone,M.STONE)
 }
}

function frontDoors(f,l){
 f.box(0,2.431,.251,2.342,2.982,.194,oak,M.PLANK)
 for(let s of [-1,1]){
  let x=.58*s
  f.box(x,2.216,.356,1.141,2.304,.079,0x823f35,M.PLANK)
  f.box(x,1.178,.402,1.093,.131,.021,0x845341,M.METAL)
  f.box(s*.102,2.007,.402,.083,.243,.028,0x40332c,M.METAL)
  if(l){
   f.box(s*.171,2.013,.461,.216,.047,.079,black,M.METAL)
   for(let y of [1.291,2.046,3.062])f.box(s*1.152,y,.431,.055,.191,.043,black,M.METAL)
  }
 }
 f.front(0,3.752,.354,2.239,.679,0x494845,M.GLASS)
 if(l){
  for(let j=-10;j<=10;j++)f.box(j*.105,3.756,.374,.021,.666,.063,black,M.METAL)
  for(let i=0;i<4;i++)f.box(0,3.52+i*.147,.371,2.214,.018,.031,black,M.METAL)
  f.box(.459,2.492,.423,.305,.471,.032,0x275562,M.METAL)
  sign(f,.46,2.585,.448,.242,.091,'OPEN',cream,'Sans',570)
 }
 for(let x of [-1.264,1.264])f.box(x,2.762,.355,.188,3.545,.253,stone,M.STUCCO)
 for(let y of [3.388,4.13])f.box(0,y,.327,2.527,.097,.153,earth,M.STUCCO)
}
function sideNiches(f,l){
 for(let k of [-1,1]){
  let q=f.sub(k*5.517,0)
  schoolPane(q,0,6.811,1.097,1.21,l,oak,3,4)
  q.box(0,4.668,.045,3.183,.093,.266,sand,M.STUCCO)
  q.box(0,4.568,.131,3.218,.154,.521,cream,M.STUCCO)
  // Tiled brow over the paired recessed panels
  for(let i=-8;i<=8;i++)q.pipe([i*.178,4.681,.418],[i*.178,4.824,-.039],.088,0x844730,M.TILE,.074,7)
  q.front(0,2.16,.019,2.377,2.836,0xdecbb3,M.STUCCO)
  q.arch(0,3.56,.021,2.341,.756,0xdecbb3,M.STUCCO,18)
  for(let s of [-1,1])q.box(1.169*s,2.083,.062,.119,2.882,.13,0xefe1cb,M.STUCCO)
  q.ring(0,3.534,.094,1.106,.757,.119,cream,M.STUCCO,19)
  q.front(0,3.162,.027,.564,1.694,oak,M.STUCCO)
  q.front(0,3.169,.045,.45,1.556,0x444244,M.GLASS)
  if(l){
   for(let j=0;j<8;j++)q.front(0,2.514+.185*j,.062,.468,.031,oak,M.PLANK)
   q.front(0,3.174,.069,.028,1.576,oak,M.PLANK)
  }
  q.box(0,2.268,.081,.686,.135,.166,trim,M.STUCCO,31)
 }
}
export function hayWalls(g){
 const f=front(null)
 for(let x of rails)g.wall(...schoolPoint(-51.616,-47.248+x),...schoolPoint(-53.586,-47.248+x),.035)
 for(let s of [-1,1]){
  g.rect(f,2.554*s,.597,.663,.906,.056)
  g.rect(f,.932*s,.311,1.702,.461,.041)
 }
 for(let j=0;j<8;j++)schoolRect(g,-49.534+j*4.899,-37.018,-49.074+j*4.899,-36.493)
 schoolRect(g,-49.697,-55.06,-14.293,-39.844)
 schoolRect(g,-18.595,-55.049,-7.341,-39.924)
 schoolRect(g,-15.731,-63.55,-8.266,-55.049)
 schoolRect(g,-48.319,-56.117,-43.741,-54.669)
 for(let x of [-46.388,-39.363,-31.417,-20.393])schoolRect(g,x-3.23,-39.914,x+3.04,-39.62,.091)
}
export function hayHeight(x,z){
 // Only the entrance landing and covered walk sit up on the stone plinth.
 if(x<-412||x>-352||z<896||z>971)return null
 const f=front(null),s=(x-f.x)*f.u+(z-f.z)*f.v,t=(z-f.z)*f.u-(x-f.x)*f.v
 const w=abs(s)
 if(w<6.865&&t>=.012&&t<steps){
  if(t>1.902)return .14+.133*min(5,Math.ceil((steps-t)/.408))
  if(t<1.673&&w<1.521)return .805+.134*min(2,Math.ceil((1.673-t)/.326))
  return .805
 }
 if(s>6.61&&s<10.667&&t>=-35.56&&t<2.294){
  if(t< -30.397)return .148+min(1,(t+35.56)/5.163)*.657
  return .805
 }
 return null
}
function approach(f,l){
 // The stone plinth and two short rises below the double doors.
 for(let j=0;j<=4;j++){
  let z=steps-.408*j,y=.273+j*.133
  f.box(0,y*.5,(z+.094)*.5,13.693,y,z-.094,0xb5aa98,M.STONE)
  f.box(0,y-.029,z,13.687,.057,.062,0xd1c7b0,M.STONE)
  if(l)for(let k=-5;k<=5;k++)f.box(k*1.206,y+.002,z-.203,.007,.006,.407,0x706655)
 }
 for(let j=0;j<2;j++){
  let y=.939+.134*j,d=1.673-j*.326
  f.box(0,y-.094,d*.5,3.265,.188,d,0xbeb09e,M.STONE)
 }
 for(let x of rails){
  for(let j=0;j<=5;j++){
   let y=.269+j*.133,z=steps-.167-j*.408
   f.pole(x,z,y,.856,.018,steel,M.METAL,.018,6)
  }
  f.pipe([x,1.125,steps-.167],[x,1.799,steps-2.207],.024,0xb2ab96,M.METAL,.024,7)
  f.pipe([x,1.799,steps-2.207],[x,1.799,steps-2.395],.024,steel,M.METAL)
 }
}

function leanTo(b,l){
 const f=campus(b),q=f.sub(-49.309,-36.74)
 for(let j=0;j<=7;j++){
  let t=q.sub(j*4.899,0)
  t.box(0,2.136,-.01,.467,4.293,.487,plaster,M.STUCCO,31)
  t.box(0,.839,-.01,.589,.538,.596,trim,M.STONE,31)
  t.box(0,3.118,-.004,.57,.095,.56,cream,M.STUCCO)
  if(j<7){
   vault(t,2.45,3.108,.249,4.482,1.114,.52,plaster,17,.994)
   if(l){
    t.ring(2.455,3.124,.252,2.182,.931,.099,0xecdac3,M.STUCCO,21)
    t.box(2.44,4.267,-1.647,.831,.106,.208,0xffe1b4,M.GLOW)
   }
  }
 }
 q.box(17.043,4.133,-1.321,34.771,.201,3.298,wood,M.PLANK)
 slope(q.sub(17.035,0,-pi/2),-.349,-17.521,3.003,-17.521,4.273,5.181,34.985,-1,l,0x8e5136)
 q.box(13.961,.397,-1.604,31.423,.815,3.295,0xb5aa98,M.STONE)
 const t=q.sub(29.997,-1.614)
 b.quad(t.p(0,.805,1.573),t.p(5.321,.146,1.573),t.p(5.321,.146,-1.573),t.p(0,.805,-1.573),0xbab19a,M.CONCRETE,[f.u*.13,1,f.v*.13])
 for(let s of [-1,1]){
  t.pipe([0,1.753,s*1.423],[5.312,1.101,s*1.423],.029,steel,M.METAL)
  for(let j=0;j<5;j++)t.pole(j*1.32,s*1.423,.781-.162*j,.971,.021,steel,M.METAL)
 }
}
const wood=0x6f4736
export function haymarket(b,l){
 const s=campus(b),q=front(b)
 let main=q.sub(0,-17.216)
 main.box(0,3.779,0,14.858,7.641,33.161,plaster,M.STUCCO,31)
 pitched(main,14.858,33.161,7.662,12.533,l,0x954c32,cream,.219,.181)
 q.box(0,4.885,-.402,7.812,9.742,1.181,plaster,M.STUCCO)
 pitched(q.sub(0,-1.763),7.812,3.877,9.91,12.778,l,0xad5b38,plaster,.158,.09)
 for(let j of [-1,1]){
  let t=q.sub(7.385*j,-17.165,-j*pi/2)
  for(let i=-3;i<=3;i++){
   t.box(i*4.496,3.662,.079,.613,7.439,.235,plaster,M.STUCCO,31)
   t.box(i*4.496,7.139,.098,.703,.199,.283,cream,M.STUCCO)
  }
  t.box(0,7.346,.114,32.965,.137,.212,cream,M.STUCCO)
  if(l)for(let k=-44;k<=44;k++)t.box(k*.366,7.482,.133,.167,.165,.323,earth,M.PLANK)
  if(j<0){
   for(let k of [-11,7.233,11.374]){
    t.box(k,1.496,.091,1.793,2.73,.167,oak,M.PLANK)
    t.box(k,1.489,.187,1.634,2.656,.087,0x775440,M.METAL)
    t.box(k,1.301,.245,1.474,.107,.091,steel,M.METAL)
    t.box(k,2.966,.317,1.996,.141,.881,wood,M.PLANK)
   }
   t.box(-12,1.976,.676,4.565,3.894,1.772,plaster,M.STUCCO)
  }else for(let i of [-9,4.049,11.531]){
   t.box(i,2.167,.124,2.781,2.847,.273,oak,M.PLANK)
   for(let k of [-1,1]){
    t.box(i+.655*k,2.21,.261,1.27,2.823,.092,0x833f31,M.PLANK)
    t.box(i+.655*k,1.941,.333,1.17,.083,.133,steel,M.METAL)
   }
  }
 }
 // Higher pitched fly loft with its buttresses facing the lawn.
 let t=s.sub(-13.037,-47.73)
 t.box(0,5.451,0,11.387,10.918,15.398,plaster,M.STUCCO,31)
 pitched(t,11.387,15.398,10.963,13.684,l,0xa15634,plaster)
 t.box(0,2.139,-11.702,9.184,4.274,8.117,cream,M.STUCCO,31)
 pitched(t.sub(0,-11.636),9.256,8.213,4.197,7.495,l,0x9c553a,cream)
 let back=t.sub(5.681,0,-pi/2)
 for(let j=-2;j<=2;j++){
  back.box(j*3.491,5.406,.084,.316,10.819,.266,cream,M.STUCCO,31)
  if(j&&l)schoolPane(back,j*2.959,2.056,.752,1.929,l)
 }
 back.box(0,10.664,0,15.61,.196,.671,cream,M.STUCCO)
 for(let j of [-1,1]){
  let d=t.sub(0,7.711*j,j>0?0:pi)
  d.box(0,10.681,.066,11.477,.132,.389,cream,M.STUCCO)
  d.box(0,1.537,.092,2.219,2.901,.263,wood,M.PLANK)
  for(let x of [-.513,.513])d.front(x,1.506,.235,.998,2.775,0x734032,M.PLANK)
  if(l)for(let x of [-1.617,1.617])schoolPane(d,x,6.98,.916,1.575,l)
 }
 leanTo(b,l)
 approach(q,l)
 sideNiches(q.sub(0,-.62),l)
 const central=q.sub(0,.203)
 stonework(central,l)
 frontDoors(central,l)
 rose(central,l)
}

