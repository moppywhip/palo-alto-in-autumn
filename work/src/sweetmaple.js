// Open court, the shelter for brunch and the narrow dining deck on High.
// Geometry is local to the site. Keep the lane between the two restaurants
// and the passage to the side entrance of Verve clear for walking.
import {Frame} from './mesh.js'
import {pi,TAU,M,tint,rng,sin,cos} from './palette.js'
import {glass,glazing,entry,tracklights} from './display.js'
import {sign,pic,textFit} from './atlas.js'
import {bush,pots,bed,tuft} from './garden.js'
import {canopy} from './props.js'
const stone=0xe4dbd3,cream=0xf1e8d5,putty=0xa29283,metal=0x443f39,dark=0x2a2a26
const wood=0x906341,honey=0xb67d52,oak=0xb8885d,iron=0x243232,glassBlue=0x638998
const chalk=0xebe7d9,slate=0x51544d,lime=0x8f994d,moss=0x466831,lamp=0xffdea5
const paper=0xf5f4ea,alum=0x9d9483,cedar=0x775842,blue=0x243244
const main=b=>new Frame(b,-71.962,30.898,pi)
const paving=.162
const title=()=>pic('sweet maple high',256,116,(p,w,h)=>{
 textFit(p,'Sweet',111,35,184,64,'Serif',573,'#fffbeb',2,true)
 textFit(p,'Maple',148,86,194,65,'Serif',573,'#ffffff',2,true)
})
function streetSide(h,l){
 // The covered parklet sits in front of the darker dining room windows.
 for(let [x,w] of [[-5.405,4.772],[5.429,4.875],[0,6.041]]){
  let q=h.sub(x,x?0:-1.169)
  if(x)glazing(q,0,w-.883,.531,3.939,3,metal,l,-.124,3.124,.042,.384)
  else{
   for(let s of [-1,1])glazing(q,1.951*s,1.803,.309,3.762,2,metal,l,0,2.566)
   entry(q,0,0,2.211,3.733,alum,l,'150',true,2.644)
  }
  q.box(0,.348,-.094,w,.389,.204,putty,14)
  for(let s of [-1,1]){
   let a=q.sub(s*(w-.482)*.5,0)
   a.box(0,2.041,-.383,.487,4.081,.829,stone,M.AGGREGATE)
   a.box(0,.518,-.376,.516,.878,.899,putty,14)
  }
 }
 let q=main(h.b)
 for(let j of [-1,0,1]){
  let v=q.sub(j*3.249,0)
  if(j)glazing(v,0,2.745,.471,4.044,3,metal,l,-.088,3.163,.043,.335)
  else{
   entry(v,0,-.066,2.482,3.786,alum,l,'',true,2.593)
   v.box(0,3.313,.122,2.842,1.061,.164,0x775240,12)
   sign(v,0,3.316,.212,1.893,.922,title(),paper,'Serif',501,0,true)
  }
  if(j)v.box(0,.324,-.014,2.857,.311,.247,putty,14)
 }
 for(let j=0;j<4;j++){
  let v=q.sub((j-1.5)*3.249,0)
  v.box(0,2.092,-.133,.514,4.1,.348,stone,M.AGGREGATE)
  v.box(0,.507,-.127,.544,.912,.438,putty,14)
  if(l&&j===1){
   v.box(0,1.547,.154,.419,.639,.194,metal,17)
   v.box(0,1.539,.256,.382,.538,.029,cream,20)
   for(let j=0;j<8;j++)v.box(0,1.692-j*.046,.281,j%2?.249:.312,.011,.004,metal)
  }
 }
 let v=q.sub(-7.011,3.154)
 glazing(v,0,4.13,.319,3.963,4,metal,l,-.068,3.107)
 glazing(v.sub(2.033,-1.572,-pi/2),0,3.154,.416,4.012,3,metal,l,0,2.931)
 for(let s of [-1,1])v.box(2.054*s,2.13,0,.299,4.081,.318,stone,M.AGGREGATE)
 v.box(0,.345,-.128,4.257,.53,.302,putty,14)
 q.box(-2.066,.098,-8.41,14.236,.12,16.771,wood,M.PLANK)
 q.box(-6.963,.091,1.555,4.014,.136,3.311,wood,M.PLANK)
 q.box(-2.051,4.147,-6.191,14.375,.318,18.86,cream,1)
 q.box(-2.044,2.081,-15.372,14.281,4.086,.188,stone,1)
 q.box(-9.021,2.064,-6.167,.127,4.087,18.776,wood,12)
 // Interior wood screens, weights over the brunch bar and soft pendants.
 if(!l)return
 q.box(-5.462,.611,-5.016,6.372,.916,.982,0x556053,12)
 q.box(-5.462,1.084,-5.012,6.447,.049,1.046,0xd7c29f,M.TERRAZZO)
 q.box(-5.381,1.994,-7.042,6.591,3.828,.148,0x496260,1)
 for(let j=0;j<25;j++)q.box(-2.374-j*.251,.657,-4.512,.044,.821,.04,honey,12)
 for(let i=0;i<3;i++)tracklights(q,-1.83,-2.851-i*4.52,3.808,11.889,7,l,metal)
 for(let i=0;i<5;i++)for(let j=0;j<3;j++){
  let p=q.sub(2.994-i*2.57,-1.831-j*4.653)
  p.pole(0,0,2.93,1.093,.016,dark,17)
  p.pole(0,0,2.734,.261,.237,honey,15,.146,10)
  p.ball(0,2.721,0,.131,lamp,20,.116,.131,8)
 }
}
function shelter(b,l,g){
 let q=new Frame(b,-73.371,22.482)
 const w=7.648,d=5.76
 // Open timber beams over the maples and morning seating.
 for(let x of [-3.634,-1.927,.119,1.913,3.659]){
  if(!g)q.box(x,3.248,0,.113,.183,d,cedar,12)
  if(x> -3&&x<3)continue
  for(let s of [-1,1]){
   let z=2.595*s
   if(g){g.post(q,x,z,.121);continue}
   q.box(x,1.667,z,.128,3.181,.138,metal,17)
   q.box(x,.317,z,.199,.356,.198,dark,17)
  }
 }
 if(g)return
 for(let d of [-2.602,2.59]){
  q.box(0,3.146,d,w,.221,.138,cedar,12)
  q.box(0,3.265,d,w,.032,.223,metal,17)
 }
 q.box(0,3.411,0,w,.047,d,0xb6ac95,17)
 for(let i=0;i<38;i++)q.box(0,3.335,-2.772+i*.15,w,.137,.072,wood,12)
 if(l)for(let x of [-2.017,2.033])for(let i=0;i<5;i++)q.pole(x,-2.13+i*1.02,3.038,.144,.067,lamp,20,.052,8)
}
function parkingDeck(b,l,g){
 // Pitched lean-to and the timber skirt, inside the marked parking lane.
 const p=new Frame(b,-80.967,36.746,pi/2),w=18.831
 if(g){g.rect(p,0,0,w,1.969,.054);return}
 p.box(0,.083,0,w,.167,1.937,wood,12)
 p.box(0,.711,.946,w,1.101,.099,0x968171,1)
 p.box(0,1.289,.961,w,.073,.116,0x7a6051,12)
 p.box(0,2.669,.993,w,.191,.121,stone,M.AGGREGATE)
 for(let j=0;j<9;j++){
  let x=(j/8-.5)*(w-.063)
  for(let s of [-1,1])p.box(x,1.482,.903*s,.114,2.616,.101,0x756152,12)
  if(!l)continue
  p.box(x,2.719,0,.117,.144,2.133,wood,12)
  p.pole(x,0,2.516,.187,.059,lamp,20,.048,7)
 }
 p.b.quad(p.p(-w*.514,2.754,1.104),p.p(w*.514,2.754,1.104),p.p(w*.514,2.982,-1.057),p.p(-w*.514,2.982,-1.057),slate,17)
 if(l)for(let i=0;i<107;i++)p.beam([(i-53)*.18,2.78,1.104],[(i-53)*.18,3.013,-1.055],.042,.062,0x7e7a69,17)
 for(let s of [-1,1]){
  p.box(w*.501*s,.707,0,.112,1.113,1.973,putty,1)
  p.box(w*.502*s,2.617,0,.14,.182,2.058,stone,M.AGGREGATE)
 }
 sign(p,0,1.029,1.013,.713,.223,'150',iron,'Serif',624,4)
}


function gardens(b,l,g){
 const q=new Frame(b),r=rng(154153)
 const planters=[
  [-74.555,12.763,5.206,2.429,1.275],[-77.055,15.839,1.205,4.558,.857],
  [-73.31,19.318,6.324,.762,.834],[-73.49,25.867,6.443,.713,.681],
  [-66.372,11.983,4.8,.86,.729],[-65.671,26.01,3.963,.592,.741],
  [-75.7,29.057,.624,3.585,.678]
 ]
 for(let [x,z,w,d,h] of planters){
  if(g){g.rect(q,x,z,w,d);continue}
  let v=q.sub(x,z)
  v.box(0,.279,0,w,.273,d,taupe,14)
  v.box(0,.424,0,w+.033,.066,d+.028,cream,14)
  v.box(0,.471,0,w-.124,.048,d-.122,0x685348,M.SOIL)
  if(!l)continue
  let n=Math.ceil(Math.max(w,d)/.374)
  for(let i=0;i<n;i++){
   let x=w>d?(i/n+.5/n-.5)*w:r.b(-w*.22,w*.22),z=w>d?r.b(-d*.23,d*.23):(i/n+.5/n-.5)*d
   if(i%3===1)tuft(v,x,.473,z,.716,h,lime,r)
   else bush(v,x,.488,z,r.b(.264,.423),r.b(.516,h),r.pick([lime,moss,0x65883e,0x747446]),r,l,i%4?0:0xc1807b)
  }
  if(h>1){
   for(let x of [-.893,.797])for(let j=-1;j<=1;j++)tuft(v,x,.574,j*.527,.934,1.278,0x80a046,r)
   v.box(.129,.844,-1.149,.079,.911,.087,metal,17)
   v.box(.123,1.37,-1.191,1.134,.617,.048,cedar,12)
   sign(v.sub(.123,-1.231,pi),0,1.367,0,1.074,.534,title(),white)
  }
 }
 if(g)return
 // Running rows of narrow gray and umber pavers distinguish the two patios.
 q.box(-69.754,.124,19.698,13.648,.067,16.499,putty,14)
 q.box(-72.086,.119,29.321,10.124,.081,3.154,wood,M.BRICKWALK)
 if(l)for(let j=0;j<75;j++){
  let x=-63.042-j*.18
  for(let i=0;i<7;i++){
   let z=11.474+(i+.5)*2.319
   q.box(x,.156,z,.175,.014,2.304,tint(r.pick([0x997960,0xb69e87,0xbfaa95,0xd4c7ad]),r.b(.861,1.072)),14)
  }
 }
}
const taupe=0x9d8a70
const longOak=[[-66.788,14.301,1,[0,21,0,34]],[-67.005,22.827,1,[25,28,0,0]],[-64.651,23.152,0,[0,30]],[-74.866,16.383,0,[31,33]],[-70.454,16.243,0,[27,0]]]
function arrangement(b,inside,table){
 if(inside){
  const m=main(b)
  for(let z of [-1.599,-4.557,-8.648,-12.836])for(let x of [3.946,1.137,-1.676,-4.233]){
   if(x<0&&(z<-3&&z>-8))continue
   table(m.sub(x,z,0,paving),0,[25+(Math.round(-z*2+x*3)&3),z<-6?0:32],2)
  }
  return
 }
 for(let [x,z,u,diners] of longOak)table(new Frame(b,x,z,.146,paving),u,diners,0)
 for(let x of [-75.534,-73.225,-70.998])for(let z of [21.324,23.742]){
  table(new Frame(b,x,z,0,paving),0,x< -74?[21,35]:z>22?[0,25]:[33,30],1)
 }
 for(let j=0;j<8;j++)table(new Frame(b,-80.992,28.49+2.356*j,pi/2,.171),0,[j%3===0?0:21+j,j%2===1?30:0],3)
}
function table(q,umbrella,diners,k,l,g,at){
 const c=k===0?honey:dark
 if(g){
  if(diners.length===4)g.rect(q,0,0,1.958,1.926)
  else g.rect(q,0,0,1.894,.859)
  return
 }
 if(!at){
  if(umbrella)canopy(q,1.612,2.969,cream,l,false)
  if(k||umbrella)q.box(0,.75,0,.889,.067,.832,c,k?17:12)
  else q.pole(0,0,.704,.051,.414,oak,M.PLANK,.412,14)
  q.pole(0,0,.033,.691,.046,metal,17,.051,7)
  q.pole(0,0,.004,.046,.223,metal,17,.201,8)
 }
 for(let i=0;i<diners.length;i++){
  let t=q.sub(0,0,pi*.5+TAU*i/diners.length)
  let v=t.sub(0,-.669)
  if(at){
   if(diners[i])at(v,0,0,pi/2,0,diners[i])
   continue
  }
  v.box(0,.434,0,.421,.045,.406,c,k?17:12)
  v.box(0,.764,-.216,.441,.163,.034,c,k?17:12)
  if(!l)continue
  for(let d of [-.179,.179]){
   v.beam([d,.007,-.184],[d,.787,-.212],.031,.036,dark,17)
   v.beam([d,.009,.214],[d,.417,.158],.027,.032,dark,17)
  }
  if(!diners[i])continue
  const y=k||umbrella?.785:.761
  t.pole(.149,-.214,y,.134,.044,paper,0,.043,9)
  t.pole(.149,-.214,y+.135,.004,.038,cedar,0,.04,8)
  if(k){
   t.pole(-.077,-.24,y,.019,.127,white,0,.143,10)
   t.ball(-.098,y+.059,-.21,.087,honey,0,.031,.072,8)
   t.ball(-.073,y+.091,-.261,.056,paper,0,.019,.044,9)
   t.ball(-.07,y+.107,-.257,.027,0xeeb540,0,.014,.027,8)
  }
 }
}
const white=0xf7f4ec
export function sweet(f,h,l){
 const b=f.b
 streetSide(h,l)
 shelter(b,l)
 parkingDeck(b,l)
 gardens(b,l)
 for(let inside of [false,true])arrangement(b,inside,(q,u,d,k)=>table(q,u,d,k,l))
}
export function mapleWalls(g,f,h){
 g.rect(f,14.977,-27.301,14.471,15.671)
 g.rect(f,10.089,-17.979,4.173,3.313)
 g.rect(f,4.12,-25.861,8.642,19.197)
 g.rect(f,-3.805,-25.847,8.126,19.214)
 g.rect(f,0,-36.571,6.033,2.982)
 shelter(null,0,g)
 parkingDeck(null,0,g)
 gardens(null,0,g)
 arrangement(null,false,(q,u,d,k)=>table(q,u,d,k,0,g))
}
export function maplePeople(at,f,out){
 arrangement(null,!out,(q,u,d,k)=>table(q,u,d,k,0,null,at))
}

