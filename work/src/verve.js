// The west corner of 160 University, café at 162. Local x runs towards
// High St, z towards University. Depth and furniture estimated from
// the 2019 fit-out and 2024–25 street photographs.
import {steaming} from './kettle.js'
import {M,pi,TAU,cos,sin,tint,abs,rng} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {glazing,glass,tracklights,tablet} from './display.js'
import {swingPair} from './doors.js'
import {bush,pots} from './garden.js'
import {verveBar,barWalls,barTeam} from './espresso.js'
const X=-55.029,Z=11.445,W=7.901,D=16.299,F=.162
const stone=0xe4dbd3,cream=0xe6d4c1,taupe=0xa5988a,alum=0xbdb6ae,iron=0x322b27
const walnut=0x896040,wood=0xd29e6a,maple=0xd8ac80,leather=0xb57748,blue=0x567f80
const lamp=0xffe9be,black=0x262420,white=0xf5f1e6,green=0x57803d,brass=0xb3935c
const bay=1.616,over=3.728,sideDoor=6.428,threshold=1.18
export const inVerve=(x,z)=>x<X-.085&&x>X-W&&z>Z+(x>X-3.81?threshold:0)&&z<Z+D
function film(f,l,w,h=over){
 glazing(f,0,w,.311,h,1,iron,l,0,2.866,.052,.284)
 f.box(0,.147,0,w,.282,.09,iron,17)
 f.box(0,.299,0,w+.01,.052,.194,alum,17)
}
function paired(q,g,l,width){
 swingPair(q,l,g,width,2.692,iron,0xdbc08a)
 if(!g)glazing(q,0,width,2.74,over,1,iron,l,0,0,.044,.291)
}
function blade(f,w,l){
 f.box(0,3.636,.175,w,.593,.298,0x463b35,17)
 f.box(0,3.641,.323,w-.026,.535,.024,iron,17)
 const emblem=pic('V E R V E palo alto',306,74,(c,w,h)=>{
  textFit(c,'VERVE',w*.5,h*.446,w*.953,h*.898,'Sans',567,'#fffdef',6.01)
  textFit(c,'COFFEE ROASTERS',w*.512,h*.894,w*.694,11,'Sans',602,'#fffaf0',4.15)
 })
 if(l)for(let j=0;j<3;j++)sign(f,0,3.64,.346+j*.019,w*.709,.482,emblem,j===2?0xfff8e6:0xbdb2a1,'Sans',711,0,j===2)
}
const joints=[.432,4.872,7.926,11.864,15.912]
function facade(f,l,g){
 let lobby=f.sub(bay,-threshold),side=f.sub(W,0,-pi/2)
 paired(lobby,g,l,2.016)
 paired(side.sub(sideDoor,.007),g,l,2.075)
 if(g){
  for(let [x,t] of [[0,bay-1],[bay+1,3.818]])g.rect(f,(x+t)*.5,-threshold,t-x,.176)
  g.rect(f,5.872,-.109,4.076,.217)
  for(let [z,t] of [[0,sideDoor-1.031],[sideDoor+1.031,D]])g.rect(side,(z+t)/2,-.111,t-z,.244)
  for(let x of joints)g.rect(side,x,-.186,.751,.47)
  return
 }
 f.box(0,1.936,-.694,.254,4.215,.991,stone,M.AGGREGATE)
 for(let [x,t] of [[.102,bay-1.036],[bay+1.036,3.141]])glazing(f.sub((x+t)*.5,-threshold),0,t-x,.089,over,1,iron,l,0,2.691,.051,.281)
 // Narrow front bay with a low banquette against the window.
 film(f.sub(5.673,-.13),l,3.685)
 sign(f,5.921,1.745,-.105,.982,.158,'VERVE',white,'Sans',606,6)
 sign(f,5.921,1.608,-.105,.805,.065,'COFFEE ROASTERS',white,'Sans',681,3)
 for(let j=0;j<joints.length;j++){
  const v=side.sub(joints[j],0)
  v.box(0,1.967,-.258,.721,3.967,.59,stone,M.AGGREGATE)
  v.box(0,.334,-.232,.762,.678,.652,taupe,14)
  for(let y of [.673,1.783,2.9])v.box(0,y,-.174,.731,.022,.488,taupe,17)
  if(!j)continue
  let u=(joints[j]+joints[j-1])/2,span=joints[j]-joints[j-1]-.666
  if(j===2){
   for(let [x,t] of [[5.203,sideDoor-1.038],[sideDoor+1.038,7.612]])if(t-x>.055)glazing(side,(x+t)*.5,t-x,0,over,1,iron,l,-.075)
  }else film(side.sub(u,-.168),l,span)
  if(j===1)blade(side.sub(u,.041),span+.8,l)
 }
 blade(f.sub(7.682,.063),.821,0)
 let q=lobby.sub(0,.011)
 sign(q,0,3.023,.037,.495,.163,'162',white,'Sans',681,9)
 if(l){
  q.box(0,.012,-.804,2.038,.032,1.589,iron,M.FABRIC)
  side.box(sideDoor,.011,-.813,2.046,.029,1.613,iron,M.FABRIC)
  q.box(1.339,1.494,.047,.122,.217,.071,iron,17)
  q.box(1.339,1.501,.088,.088,.126,.024,alum,19)
 }
}
function room(f,l){
 f.box(W*.5,-.051,-(D+1.169)*.5,W,.102,D-1.153,0xe2be95,M.MAPLE)
 f.box(5.844,-.051,-.603,4.062,.102,1.229,0xe2be95,M.MAPLE)
 f.box(W*.5,3.869,-D*.5,W,.163,D,cream,1)
 f.box(W*.5,1.96,-D+.032,W,3.935,.124,white,1)
 f.box(.061,1.814,-(D+threshold)*.5,.179,3.876,D-threshold,white,1)
 f.box(4.061,3.517,-2.366,7.444,.733,4.86,white,1)
 f.box(2.132,3.293,-10.842,4.523,.161,11.019,white,1)
 f.box(2.134,3.566,-4.101,4.512,.512,1.536,white,1)
 if(!l)return
 // Open strip above the two communal tables with exposed steel webs,
 // return air, hanging plants and the timber shelf over the side doors.
 f.pipe([5.31,3.448,-4.748],[5.31,3.448,-16.126],.218,white,1,.218,13)
 let r=rng(78162)
 for(let j=0;j<7;j++){
  let z=-5.241-j*1.741
  f.box(5.981,3.302,z,3.747,.064,.071,white,17)
  f.box(5.981,3.717,z,3.747,.054,.088,white,17)
  if(l===2)for(let k=0;k<11;k++){
   let x=4.41+k*.306,h=k%2?.204:-.204
   f.beam([x,3.503+h,z],[x+.306,3.503-h,z],.026,.032,white,17)
  }
  f.box(7.393,3.096,z,.673,.07,.097,iron,17)
  f.pole(7.224,z,3.066,.687,.021,iron,17,.022,5)
  if(j===1)continue
  f.box(7.219,3.122,z,.394,.209,1.46,walnut,M.PLANK)
  for(let k=0;k<3;k++)bush(f,7.14,3.17,z+.458*(k-1),.281,.388,r.pick([0x385738,0x687e42,0x4b6532]),r,l)
 }
 for(let j=0;j<6;j++)f.box(7.415+(j-2.5)*.102,3.04,-10.456,.091,.053,11.046,0x775338,M.PLANK)
 for(let i=0;i<6;i++){
  let x=.644+1.235*i
  for(let j=0;j<2;j++){
   let z=-2.075-1.84*j
   f.pole(x,z,3.132,.047,.083,brass,17,.066,10)
   f.pole(x,z,3.125,.023,.073,lamp,20,.072,11)
  }
 }
 for(let j=0;j<7;j++){
  let z=-5.556-1.594*j
  f.pole(2.961,z,3.176,.063,.117,white,17,.121,12)
  f.pole(2.961,z,3.158,.017,.094,lamp,20,.094,10)
 }
}


function bentwood(a,l,high=false){
 let h=high?.663:.443
 a.box(0,h,0,.393,.045,.412,maple,M.PLANK)
 a.box(0,h+.308,-.243,.424,.182,.046,wood,M.PLANK)
 for(let s of [-.177,.177]){
  a.beam([s,.019,-.187],[s,h+.393,-.251],.034,.037,wood,M.PLANK)
  a.beam([s,.019,.216],[s,h,.148],.038,.041,wood,M.PLANK)
 }
 if(!l)return
 a.box(0,h-.068,-.17,.401,.064,.048,wood,M.PLANK)
 a.box(0,h-.066,.17,.411,.058,.047,wood,M.PLANK)
 for(let d of [-.178,.178]){
  a.box(d,h-.17,0,.034,.037,.369,wood,M.PLANK)
  a.box(d*1.242,h+.303,-.218,.05,.167,.047,wood,M.PLANK)
 }
 if(high)a.pipe([-.183,.249,.193],[.183,.249,.193],.016,alum,19)
}
function latte(q,y,l,c=white){
 q.pole(0,0,y,.013,.096,white,0,.095,11)
 q.pole(0,0,y+.017,.066,.048,c,0,.068,13)
 q.pole(0,0,y+.084,.004,.061,0xab6c43,0,.061,13)
 if(l===2)steaming(q,0,y+.088,0)
 if(l===2){
  q.pipe([.054,y+.042,.004],[.087,y+.042,.004],.012,c)
  q.pipe([.086,y+.042,.004],[.066,y+.076,.004],.011,c)
  for(let i=0;i<4;i++){
   let v=q.sub(0,.024-i*.014,i*.01)
   for(let d of [-1,1])v.ball(d*.011,y+.089,0,.013,white,0,.001,.006,7)
  }
 }
}
function lowSeat(q,w,l){
 q.box(0,.196,0,w,.397,.579,maple,12)
 q.box(0,.408,.024,w,.104,.526,leather,15)
 q.box(0,.647,-.211,w,.512,.128,leather,15)
 q.box(0,.906,-.225,w,.062,.154,wood,12)
 if(l){
  let n=Math.round(w/.669)
  for(let i=1;i<n;i++)q.box(w*(i/n-.5),.66,-.141,.009,.427,.014,walnut,15)
 }
}
const sideTables=[[4.832,-1.151,pi,25,27],[6.232,-1.151,pi,29,0],[4.972,-2.583,-pi/2,30,21],[4.972,-3.958,-pi/2,26,0]]
const perches=[[5,-3.271,0,23,0,21,25],[4,-9.956,22,0,30,26]]
const commons=[[-12.471,[0,25,26,21,33,27,0,0]],[-15.032,[30,22,0,0,23,0,0,31]]]
// Every chair and patron uses one seat transform. Navigation receives the
// envelopes of the tables plus chairs, avoiding small wedges between them.
function layout(f,l,g,at){
 if(g){
  g.rect(f,5.885,-.526,3.805,.777)
  g.rect(f,4.251,-2.45,.784,3.989)
  g.rect(f,3.709,-2.804,.495,3.341)
 }else if(!at){
  lowSeat(f.sub(5.957,-.539,pi),3.33,l)
  lowSeat(f.sub(4.276,-2.499,-pi/2),3.431,l)
  f.box(3.898,1.203,-2.779,.124,2.416,3.462,white,1)
 }
 for(let [x,z,a,k,u] of sideTables){
  let q=f.sub(x,z,a)
  if(at){
   if(k)at(q,0,-.626,pi/2,0,k)
   if(u)at(q,0,.592,-pi/2,0,u)
   continue
  }
  if(g){g.rect(q,0,.166,.695,1.431);continue}
  q.pole(0,0,.733,.036,.333,maple,M.PLANK,.331,17)
  q.pole(0,0,.012,.706,.049,wood,M.PLANK,.049,8)
  q.pole(0,0,.011,.059,.205,walnut,12,.191,11)
  bentwood(q.sub(0,.59,pi),l)
  if(l&&k)latte(q.sub(.102,-.133),.768,l)
  if(l&&u)latte(q.sub(-.126,.145),.768,l,blue)
 }
 for(let [n,z,...people] of perches){
  let high=n===4,y=high?.977:.748
  let q=f.sub(7.361,z,-pi/2)
  if(g){g.rect(q,0,-.417,n*.641+.019,1.367);continue}
  if(!at){
   q.box(0,y-.036,0,n*.641,.071,.526,maple,12)
   for(let d of [-1,1])q.box(d*n*.271,y*.463,0,.061,y*.922,.393,wood,12)
  }
  for(let j=0;j<n;j++){
   let x=(j-(n-1)*.5)*.631,t=q.sub(x,-.686)
   if(at){
    let k=people[j]
    if(k)at(t.sub(0,0,0,high?.219:0),0,0,pi/2,0,k)
    continue
   }
   bentwood(t,l,high)
   if(l&&people[j])latte(q.sub(x-.058,-.106),y,l)
  }
 }
 for(let [z,people] of commons){
  let h=z<-13?.958:.736,q=f.sub(5.757,z)
  if(g){g.rect(q,0,0,2.858,1.923);continue}
  if(!at){
   q.box(0,h-.049,0,2.822,.098,.971,maple,M.PLANK)
   for(let d of [-1,1])q.box(d*1.131,h/2,0,.105,h-.094,.746,wood,12)
  }
  for(let j=0;j<8;j++){
   let s=j<4?1:-1,x=(j%4-1.5)*.663
   let t=q.sub(x,s*.776,s===1?pi:0),k=people[j]
   if(at){
    if(k)at(t.sub(0,0,0,h>.8?.219:0),0,0,pi/2,0,k)
    continue
   }
   bentwood(t,l,h>.8)
   if(!l||!k)continue
   latte(t.sub(.154,.543),h,l)
   if(k%3===0){
    t.box(-.08,h+.014,.506,.34,.02,.194,alum,17)
    t.box(-.08,h+.125,.599,.344,.213,.018,tint(alum,.841),17)
    t.box(-.08,h+.125,.589,.309,.189,.011,k===27?blue:0x7f8597,20)
   }
  }
 }
}
export function verve(f,l){
 let q=f.sub(0,0,0,F)
 facade(q,l);room(q,l);layout(q,l);verveBar(q,l)
}
export function verveWalls(g,f){
 facade(f,0,g)
 layout(f,0,g)
 barWalls(g,f)
 g.rect(f,W/2,-D,W,.114)
 g.rect(f,0,-8.731,.246,15.877)
}
export function vervePeople(at,f,out){
 if(out)return
 layout(f,0,null,at)
 barTeam(f,at)
}
