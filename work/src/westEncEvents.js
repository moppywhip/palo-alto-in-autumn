import {Frame} from './mesh.js'
import {M,pi,hypot,abs,round,rng} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {silver,iron,door,pane} from './millwork.js'
import {glazing,entry,room,counter,tablet} from './display.js'
import {bush} from './garden.js'
import {milk,white,ivory,basalt,wheat,linen,bronzeS,pale,ecru,gull} from './westEncRooms.js'
import {topiary} from './westEncLobby.js'

// Reconcile the bedroom survey and meeting-room plan. A visitor can
// walk the entire south arcade under the beams of the open pergola.
const beam=0x433f3e,gate=0x523625,bronzed=0x856749
const light=0xffe4ac,silk=0xe7dbca
const halls=[[-32.666,-.749,4.558,13.861],[-24.933,17.663,-7.991,26.991],[-24.84,38.734,-7.961,46.881],[-24.849,50.106,-7.928,66.791]]
// The Grill and present fitness room are across the arcade from
// the southern reception rooms. Both have views through the glass.
const bars=[[-3.97,42.035,11.57,57.866],[-3.967,57.846,4.877,63.778]]
const arbors=[
 [-5.947,41.801,pi*.5,49.968,4.157,12],
 [-6.936,15.649,0,54.983,3.637,13],
 [-26.322,22.434,pi*.5,9.358,3.008,3],
 [-26.441,53.016,pi*.5,27.537,3.103,7],
 [-16.374,48.507,0,17.26,3.258,5]
]
const posts=[]
function forTrellis(p,fn){
 for(let [x,z,a,w,d,n]of arbors){
  let q=p.sub(x,z,a)
  fn(q,w,d,n)
 }
}
// Omit columns under the principal crossings and the openings
// to both arrival lobbies, reception patio and restaurant.
forTrellis(new Frame(null),(q,w,d,n)=>{
 for(let j=0;j<=n;j++)for(let s of [-1,1]){
  let [x,,z]=q.p((j/n-.5)*(w-.26),0,s*(d-.286)*.5)
  if((abs(z-32.88)<1.78&&x> -11)||(z>13.47&&z<18.151&&
   (abs(x+5.894)<1.826||abs(x+25.973)<1.188||abs(x-8.158)<2.045))||
   (x< -23.7&&abs(z-48.53)<1.545)||abs(z-51.199)<.92||abs(z-60.819)<.894||
   (z>46.691&&z<50.207&&x> -7.996&&x< -3.397))continue
  if(!posts.some(([a,b])=>hypot(x-a,z-b)<.361))posts.push([x,z])
 }
})
const screening=[[-27.878,51.662],[-27.832,62.153],[-32.819,61.977],[-34.34,57.071],[-32.882,50.752]]
export function hallFoot(g,f){
 for(let [x,z,X,Z]of halls.concat(bars))g.rect(f,(x+X)*.5,(z+Z)*.5,X-x,Z-z)
 g.rect(f,-18.386,-5.24,27.975,9.144)
 g.rect(f,-4.11,-5.244,1.712,9.141)
 for(let [x,z]of posts)g.post(f,x,z,.113)
 for(let [x,z]of screening)g.post(f,x,z,.551)
 for(let x of [-36.513,-33.316])for(let z of [4.106,12.756])g.rect(f,x,z,.227,.227)
 g.rect(f,49.157,11.389,.313,.317)
 g.rect(f,49.152,20.043,.313,.317)
}
function northLobby(f,l){
 // Back of house, low connector to the first block of guest rooms.
 f.box(-14.631,1.72,-5.219,20.295,3.443,9.261,milk,M.STUCCO)
 f.box(-3.833,1.571,-5.138,1.378,3.159,9.446,milk,M.STUCCO)
 f.box(-28.593,1.57,-5.266,7.614,3.138,9.176,ecru,M.METAL)
 f.box(-28.591,3.153,-5.229,7.844,.145,9.452,0xa5a099,M.ROOF)
 let q=f.sub(-32.432,-5.138,pi*.5)
 for(let s of [-1,1]){
  let x=s*1.888
  q.box(x,1.375,0,3.383,2.545,.09,0x93897b,M.METAL)
  if(l)for(let j=0;j<19;j++)q.front(x,.31+j*.12,.051,3.317,.023,0x6a6054)
  q.box(x,2.857,.129,.154,.162,.317,0xffe7b7,M.GLOW)
 }
 for(let x of [-21.815,-17.281,-12.559,-8.376]){
  let q=f.sub(x,-9.866,pi)
  pane(q,0,3.676,1.131,2.697,3,basalt,M.BLINDS,l,.06,0,.046,0xb3ac9e)
  q.box(0,2.842,.222,4.068,.143,.624,white,M.STUCCO)
 }
 f.box(-13.776,3.519,-5.148,5.462,.328,7.445,0x87867d,M.METAL)
}

function ballrooms(f,l){
 northLobby(f,l)
 f.box(-14.054,1.687,6.566,37.224,3.427,14.625,milk,M.STUCCO)
 f.box(-14.029,3.478,6.576,37.523,.18,14.812,0xafa69d,M.ROOF)
 gull(f.sub(-25.123,6.516),11.824,14.561,3.714,l,2.484,true)
 gull(f.sub(-2.118,6.518),11.176,14.534,3.716,l,2.524,true)
 let q=f.sub(-13.627,6.62)
 for(let j=-2;j<=2;j++){
  let v=q.sub(0,j*2.312)
  v.box(0,4.179,0,5.837,1.258,1.939,0xb0a697,M.METAL)
  for(let s of [-1,1]){
   v.pole(1.439*s,0,4.812,.125,.834,basalt,M.METAL,.834,12)
   if(l)for(let i=0;i<5;i++)v.box(s*1.45,4.962,.289*(i-2),1.32,.035,.031,silk,M.METAL)
  }
 }
 let a=f.sub(-32.668,6.577,pi*.5)
 for(let [z,w]of [[2.002,4.823],[7.883,5.416],[12.391,2.327]])pane(a,z-6.577,w,.398,3.027,4,beam,M.WINDOW,l,.073,0,.072,0x687373)
 door(a,1.839,.178,2.027,2.527,beam,l,'',true,M.SHOP,false,.096)
 for(let x of [4.106,12.756])for(let z of [33.316,36.513])a.box(x-6.577,1.625,z-32.668,.227,2.947,.227,beam,M.METAL)
 a.box(1.843,3.139,2.169,9.827,.177,4.542,0xa7a198,M.METAL)
 a.box(1.842,3.071,4.43,9.9,.299,.117,white,M.STUCCO)
 for(let [x,w,name]of [[-26.141,11.058,'Sequoia'],[-14.123,11.052,'Oak'],[-1.562,11.036,"Justine’s"]]){
  let p=f.sub(x,13.892)
  for(let t of [-1,1]){
   pane(p,t*w*.307,w*.331,.309,2.563,3,gate,M.WINDOW,l,.04,0,.049,0xa5927b)
   p.box(1.336*t,1.899,.117,.146,.434,.127,light,M.GLOW)
  }
  door(p,0,.029,1.892,2.431,gate,l,'',true,M.SHOP,true,.166)
  p.box(1.672,1.513,.134,.751,.459,.063,bronzed,M.METAL)
  sign(p,1.672,1.503,.184,.614,.113,name,milk,'Serif',510,6)
 }
 let b=f.sub(4.573,6.53,-pi*.5)
 pane(b,-1.723,6.348,.338,2.911,4,beam,M.WINDOW,l,.048,0,.056,0x687675)
 door(b,3.651,.054,2.256,2.682,beam,l,'',true,M.WINDOW)
 b.box(0,3.124,.174,13.88,.203,.981,milk,M.STUCCO)
}
function functionRooms(f,l){
 for(let j=1;j<halls.length;j++){
  let [x,z,X,Z]=halls[j],q=f.sub((x+X)*.5,(z+Z)*.5)
  let w=X-x,d=Z-z
  q.box(0,1.757,0,w,3.516,d,white,M.STUCCO)
  q.box(0,3.548,0,w+.247,.136,d+.124,pale,M.ROOF)
  if(j===3)gull(q,13.762,d,3.673,l,2.811,true)
  else if(l)for(let r of [-1,1]){
   let p=q.sub(r*4.571,r*.832)
   p.box(0,4.023,0,1.671,.839,1.929,ecru,M.METAL)
   p.pole(0,0,4.433,.098,.644,beam,M.METAL,.645,10)
  }
  for(let t of [-1,1]){
   let p=f.sub(t===1?X:x,(z+Z)*.5,-pi*.5*t)
   pane(p,0,d-.98,.371,2.711,round(d/1.595),beam,M.WINDOW,l,.067,2.285,.061,0x958775)
   if(j!==2){
    door(p,0,.164,2.047,2.506,beam,l,'',true,M.WINDOW,true,.089)
    if(l)for(let s of [-1,1])p.box(1.278*s,1.726,.24,.081,.397,.157,light,M.GLOW)
   }
   if(j===1&&t===1){
    p.box(1.914,1.613,.22,1.143,.494,.072,0x51372a,M.PLANK)
    sign(p,1.914,1.606,.27,1.052,.129,'Cardinal Lounge',ivory,'Serif',560,4)
   }
  }
  if(j===3){
   let p=q.sub(0,d*.5)
   pane(p,0,15.828,.382,2.847,10,beam,M.WINDOW,l,.051,2.358,.061,0x9f9c91)
   door(p,4.639,.158,2.091,2.514,beam,l,'',true,M.WINDOW)
   p.box(0,3.273,.073,w+.031,.276,.359,white,M.STUCCO)
  }
 }
 for(let [x,z]of screening)topiary(f.sub(x,z,0,.176),l,.692)
}
function cover(f,l){
 forTrellis(f,(q,w,d,n)=>{
  for(let s of [-1,1])q.box(0,2.667,s*(d-.28)*.5,w,.218,.158,beam,M.PLANK)
  let m=round(w/(l?.27:.661))
  for(let k=0;k<=m;k++)q.box((k/m-.5)*w,2.788,0,.091,.141,d,beam,M.PLANK)
  for(let j=0;j<n;j++){
   q.box(((j+.5)/n-.5)*w,2.671,0,.157,.043,.17,light,M.GLOW)
  }
 })
 for(let [x,z]of posts){
  f.box(x,1.422,z,.174,2.531,.173,beam,M.PLANK)
  if(l)f.box(x,.369,z,.207,.373,.203,basalt,M.METAL)
 }
 let q=f.sub(49.096,15.714)
 q.box(0,3.135,0,6.718,.241,11.823,milk,M.STUCCO)
 q.box(0,2.968,0,6.685,.132,11.707,0x947259,M.PLANK)
 q.box(.092,2.965,5.823,6.325,.313,.186,white,M.STUCCO)
 q.box(.092,2.965,-5.823,6.325,.313,.182,white,M.STUCCO)
 for(let z of [11.389,20.043])f.box(49.155,1.493,z,.313,2.922,.317,basalt,M.METAL)
 sign(q.sub(3.406,0,-pi*.5),0,3.146,.027,1.982,.232,'Sheraton',darkS,'Georgia',600,1,false,true)
}
const darkS=0x393434
function diner(q,w,l){
 room(q,w,3.372,6.311,linen,0x947258,wheat,.209)
 for(let j=-2;j<=2;j++){
  let p=q.sub(j*2.49,-2.475)
  p.box(0,.929,0,1.573,.075,.914,0xb59172,M.PLANK)
  p.box(0,.578,0,.174,.715,.197,iron,M.METAL)
  p.box(0,.253,0,.685,.056,.566,iron,M.METAL)
  for(let s of [-1,1]){
   for(let t of [-1,1]){
    let b=p.sub(t*.419,s*.716,s<0?0:pi,.211)
    b.box(0,.404,0,.477,.103,.453,0xcabcad,M.FABRIC)
    b.box(0,.617,-.198,.51,.371,.099,0xb8a793,M.FABRIC)
    for(let i of [-1,1])for(let k of [-1,1])b.box(i*.211,.192,k*.201,.032,.383,.031,wheat,M.PLANK)
    if(l){
     p.pole(t*.381,s*.255,.966,.026,.154,white,M.TRAVERTINE,.159,10)
     p.pole(t*.665,s*.207,.968,.163,.049,0xf6eee2,M.TRAVERTINE,.044)
    }
   }
  }
  p.pole(0,0,2.451,.886,.018,0x866344,M.CHROME)
  p.ball(0,2.427,0,.099,light,M.GLOW,.161,.102,8)
 }
 let z=q.sub(0,-5.482)
 counter(z,9.589,1.184,.864,gate,ecru,M.PLANK,.211)
 tablet(z,2.718,.04,1.194,l)
 for(let i=-2;i<=2;i++){
  z.pole(i*1.271,0,1.198,.173,.428,silver,M.CHROME,.358,10)
  z.pole(i*1.271,0,1.371,.124,.35,0xb7b4aa,M.CHROME,.077,10)
 }
}
function menuGraphic(){
 return pic('westPoolGrill',164,274,(g,w,h)=>{
  g.fillStyle='#30251f';g.fillRect(0,0,w,h)
  g.strokeStyle='#ab885b';g.strokeRect(4,4,w-8,h-8)
  textFit(g,'POOLSIDE',82,29,119,17,'Sans',680,'#f5e0b3',3)
  textFit(g,'GRILL',82,51,94,12,'Sans',470,'#dfbf8c',7)
  for(let [j,label,t]of [[0,'Breakfast Buffet','6 am – 11 am'],[1,'Grab & Go','6 am – 11 am'],[2,'All Day Menu','11 am – 10 pm'],[3,'Cardinal Lounge','2 pm – 10 pm']]){
   textFit(g,label,82,83+j*47,137,14,'Sans',610,'#e6c089')
   textFit(g,t,82,101+j*47,118,13,'Sans',450,'#f5e9d5')
  }
 })
}
function pergolaSign(p,w,label,l){
 p.box(0,2.409,0,w,.274,.07,silk,M.METAL)
 for(let x of [-1,1])p.box(x*(w*.5-.264),2.62,0,.014,.163,.017,iron,M.METAL)
 for(let s of [-1,1]){
  let q=p.sub(0,s*.049,s<0?pi:0)
  sign(q,-s*.119,2.415,.017,w-.393,.189,label,basalt,'Sans',540,1,false,true)
  let tip=s*(w*.5-.077)
  q.front(tip-.107*s,2.416,.03,.181,.024,basalt)
  for(let t of [-1,1])q.beam([tip,2.416,.031],[tip-.073*s,2.416+t*.055,.031],.023,.014,basalt,M.METAL)
 }
}
function grill(f,l){
 const [x,z,X,Z]=bars[0],w=X-x,d=Z-z
 let q=f.sub((x+X)*.5,z,pi)
 diner(q,w-.653,l)
 glazing(q,0,w-.713,.263,2.911,10,gate,l,.029,2.404,.061,.268)
 for(let s of [-1,1])q.box(s*(w-.354)*.5,1.832,-d*.5,.357,3.659,d,silk,M.STUCCO)
 q.box(0,3.188,0,w,.568,.341,white,M.STUCCO)
 q.box(0,1.837,-(d+6.324)*.5,w,3.677,d-6.299,white,M.STUCCO)
 q.box(0,3.673,-d*.5,w+.273,.183,d+.193,pale,M.ROOF)
 gull(f.sub(3.894,50.874,pi*.5),10.697,15.466,3.748,l,2.417,false)
 for(let s of [-1,1])q.box(s*(w-.219)*.5,3.124,.748,.403,.302,1.849,ivory,M.STUCCO)
 q.box(0,3.165,.871,w+.137,.398,1.853,white,M.STUCCO)
 for(let i=-5;i<=5;i++)q.box(i*1.277,2.95,.816,.142,.078,.192,light,M.GLOW)
 let west=f.sub(x,51.173,pi*.5)
 door(west,0,.061,1.968,2.602,0x60402a,l,'',true,M.SHOP,true,.174)
 west.flat(0,.216,.794,1.986,1.243,0x302b28,M.FABRIC)
 for(let s of [-1,1]){
  west.box(s*1.583,1.657,.094,.676,1.026,.08,bronzeS,M.METAL)
  west.box(s*1.583,2.329,.281,.511,.111,.076,basalt,M.METAL)
  west.pipe([s*1.583,2.214,.132],[s*1.583,2.325,.339],.026,basalt,M.METAL)
  if(l)west.front(s*1.583,1.651,.144,.621,.976,white,M.SIGN,menuGraphic())
 }
 pergolaSign(f.sub(-5.979,50.88),2.041,'Poolside Grill',l)
 let [a,b,A,B]=bars[1],r=f.sub(a,(b+B)*.5,pi*.5)
 room(r,B-b,3.355,A-a,white,0x626366,milk,.203)
 r.box(0,3.394,(a-A)*.5,B-b,.196,A-a,0xd5cdc2,M.ROOF)
 for(let t of [-1,1])r.box(t*((B-b)*.5-.094),1.647,(a-A)*.5,.209,3.314,A-a+.073,white,M.STUCCO)
 for(let s of [-1,1]){
  r.box(2.016*s,1.643,0,1.927,3.228,.183,white,M.STUCCO)
  r.box(1.352*s,1.829,.157,.124,.451,.128,0xffe8bf,M.GLOW)
 }
 entry(r,0,.054,2.139,2.638,basalt,l,'',true,2.533,.185)
 r.box(0,2.987,0,2.293,.681,.184,white,M.STUCCO)
 r.flat(0,.213,.782,2.133,1.251,darkS,M.FABRIC)
 if(l)for(let t of [-1,1]){
  let p=r.sub(t*1.298,-3.431)
  p.box(0,.421,0,1.72,.277,.81,0x463f3b,M.METAL)
  for(let d of [-1,1])p.beam([.289,.569,.377*d],[.733,1.649,.377*d],.051,.062,silver,M.CHROME)
  p.box(.721,1.589,0,.288,.269,.867,iron,M.METAL)
  p.front(.721,1.59,.439,.183,.156,0x42837e,M.GLOW)
 }
 pergolaSign(f.sub(-5.807,60.624),2.231,'Fitness Center',l)
 // The two doors open onto little strips of grey gravel and glossy shrubbery.
 for(let [z,w]of [[44.982,4.918],[48.775,2.328],[55.703,5.42],[58.968,1.381],[63.009,1.518]]){
  let p=f.sub(a,z,pi*.5),R=rng(1972*z)
  p.flat(0,.207,.259,w,.488,0x736c64,M.PEBBLE)
  if(l)for(let i=0;i<round(w*9);i++)p.ball(R.b(-w*.47,w*.47),.209,R.b(.101,.437),R.b(.048,.098),R.pick([0x7b736d,0x9e998e,0x6a6460]),M.STONE,.052,.062,5)
  for(let i=0;i<round(w/1.111);i++)bush(p,w*((i+.5)/round(w/1.111)-.5),.213,.247,.276,R.b(.283,.557),0x506139,R,l,i%3?0:0xe1dacf)
 }
 r.box(1.191,1.304,.153,.125,.203,.093,basalt,M.METAL)
 r.front(1.191,1.359,.206,.083,.031,0x799553,M.GLOW)
 const p=f.sub(X,50.021,-pi*.5)
 pane(p,0,13.81,.481,2.716,8,beam,M.WINDOW,l,.045,0,.045,0x9b897a)
}
export function eventRooms(f,l){
 ballrooms(f,l);functionRooms(f,l);cover(f,l);grill(f,l)
}
