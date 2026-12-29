// The two sports stores are in former C6A and C9, each deeper than
// wide. The front of C9 turns out of the original line on a mitre.
import {M,pi,TAU,rng,tint,sin,cos} from '../palette.js'
import {sign,pic} from '../atlas.js'
import {running,arcShop,H,A,B,C,G} from './cornerPlan.js'
import {portal,litShop,rowLamps} from './boutique.js'
import {showrooms,ticket,runs} from './tailor.js'
import {fitOut,casement,entryPair} from './lease.js'
import {barrier,wall,slab,rail,boards,canopy,letters,black,chrome,milk,glow} from './shopfront.js'
import {panel,sconce} from './fabric.js'
import {leafPot,ring} from './salon.js'
import {box,runway,casework,rounded} from './retail.js'
import {goods,lantern} from './atelier.js'
import {form,shoe,stack} from './merch.js'
import {boxRug} from './fittings.js'

const P=pi/2,honey=0xc4a275,fir=0xaa855b,onyx=0x252727,white=0xf4f4eb,gray=0xc1bcb4
const chrome2=0x8f918e,stone=0xc7c4b9,ash=0xd7c4a4,alpine=0x697663,moss=0x556344,carbon=0x404341
const blue=[0x33465a,0x9ab2bd,0xd5e7ed,0x323c3b,0x364b64,0x2d2c2d,0xbac0b5]
const silver=[0x574c45,0xc9beb9,0x949c99,0xbabaad,0x515150,0x343537,0xe7e8e4]
const ice=[0xb6e7e8,0x7a99ac,0x88bdc3,0xd2d4c5,0x354949,0x81884b,0xe2e8dd]
const trail=[0xc13d1e,0xef822b,0x3b443c,0x81884b,0xd2b758,0x282727,0xcdd1ae,0x465c52]
const range=[0xf4eedb,0x252324,0xf3ebe3,0xa2ac9e,0xbfe4b9,0x323739]
const cloud={wood:ash,trim:chrome2,base:gray,finish:white,ink:onyx,drape:carbon,tones:silver,pairs:[silver,ice,blue],brand:'On'}
const sprint=[
 [2.715,-1.312,3.604,1.431,0,'pod',0],[12.656,-1.711,3.119,1.92,0,'window',1],
 [3.838,-5.463,1.681,2.571,.456,'pod',2],[11.987,-5.864,2.663,1.172,-.293,'table',2],
 [7.294,-8.34,4.219,1.513,-.045,'launch',0],
 [3.61,-11.17,3.766,.802,-P,'low'],[11.831,-11.553,4.177,.837,P,'low'],
 [7.557,-13.466,2.179,.951,.09,'pod',2],
 [4.436,-16.227,3.317,.764,-P,'rail',1],[10.67,-16.137,3.614,.778,P,'rail',2],
 [7.506,-18.211,3.357,1.526,0,'shirts',1],
 [3.941,-21.184,2.665,1.83,.031,'window',0],[11.881,-20.549,2.772,.929,-P,'rail',0],
 [8.121,-24.64,4.537,.859,0,'shop'],[8.06,-27.439,5.054,.755,0,'stack'],
 [3.628,-25.669,1.034,1.036,0,'pot',0xd5ccb7],[12.462,-25.186,2.15,.89,.024,'bench'],
 [2.118,-30.591,1.911,.272,0,'dress'],[4.279,-30.591,1.889,.272,0,'dress'],
 [10.934,-30.591,1.889,.272,0,'dress'],[13.268,-30.591,1.883,.272,0,'dress']]
runs(running,sprint,-1,2.877,25.611,['wall','cloud','cloud','cloud','art','bay','mix','glass'])
runs(running,sprint,1,3.287,24.016,['bay','art','cloud','cloud','cloud','glass','wall','wall'],2)

// A continuous size run is modelled as a stack of back-lit recesses,
// with individual pairs on low plinths and open-cell running soles.
function trainer(p,l,c,k=1){
 shoe(p,c,l,k,false)
 if(l<2)return
 for(let i=-2;i<=3;i++){
  const q=p.sub(0,i*.039*k,0,.023*k)
  q.box(0,0,0,.103*k,.031*k,.031*k,milk,M.MATTE)
  q.box(0,0,0,.104*k,.018*k,.022*k,carbon,M.MATTE)
 }
 p.box(0,.083*k,-.114*k,.081*k,.02*k,.019*k,0xde6538,M.MATTE)
}
function onMark(q,l,x,y,z,s,c){
 const p=q.sub(x,z,0,y)
 const r=.193*s
 ring(p,-.126*s,.177*s,0,r,c,M.METAL,.049*s,23)
 p.beam([.196*s,.472*s,0],[.083*s,.079*s,0],.098*s,.064*s,c,M.METAL)
 p.beam([-.023*s,.069*s,0],[-.169*s,-.401*s,0],.098*s,.064*s,c,M.METAL)
 let last=[-.003*s,-.046*s,0]
 for(let j=1;j<=11;j++){
  let a=j*pi/11
  let now=[s*(.176-.174*cos(a)-.036*sin(a)),s*(-.046+.151*sin(a)),0]
  p.pipe(last,now,.048*s,c,M.METAL,.049*s,7)
  last=now
 }
 p.beam(last,[.241*s,-.401*s,0],.093*s,.066*s,c,M.METAL)
}
function onStore(q,l,u){
 const {w,d}=u
 portal(q,l,u,7.533,0xe8e9e0,M.EGGSHELL,chrome2,3.811,.258,3,.067,0,-.182,false,0)
 for(let x of [3.489,11.463])q.box(x,1.924,.046,.091,3.863,.404,chrome2,M.METAL)
 canopy(q,.235,w-.237,1.35,3.553,0xa7aaa5,0xe4dbc8,l,{h:.117,n:7})
 onMark(q,l,7.47,5.153,.153,1.987,onyx)
 litShop(q,l,u,4.616,white,M.STUCCO,white,4,15,gray)
 if(!l)return
 goods(q,l,sprint,cloud,(p,w,d,k,i)=>{
  const colors=[range,ice,blue,trail,silver][i%5]
  if(k==='cloud'){
   const n=Math.max(3,Math.floor(w/.632)),pitch=w/n
   const rear=3.096
   p.box(0,rear*.5,-d*.43,w,rear,.091,0xece8de,M.MATTE)
   for(let j=0;j<=n;j++)p.box((j-n*.5)*pitch,1.596,0,.029,2.979,d,0xb4b5b0,M.METAL)
   for(let j=0;j<7;j++){
    let y=.217+j*.391
    p.box(0,y,0,w,.051,d,gray,M.METAL)
    p.box(0,y-.031,d*.335,w-.024,.024,.083,0xfff1df,M.GLOW)
    for(let k=0;k<n;k++){
     let t=p.sub(pitch*(k+.5-n*.5),.017,-1.179,y+.029)
     if(l===2)trainer(t,1,colors[(j+k)%colors.length],1.408)
     else t.box(0,.075,0,.13,.138,.311,colors[(j+k)%colors.length],M.FABRIC)
    }
   }
   sign(p,0,2.817,.193,w*.764,.178,['Cloudsurfer','Cloudmonster','Cloudrock','Cloudrunner','Cloudtilt'][i%5],onyx,'Sans',587,1)
  }else if(k==='launch'||k==='pod'){
   let n=k==='launch'?5:w>3?4:3
   for(let j=0;j<n;j++){
    let t=p.sub(w*((j+.5)/n-.5),sin(4.45*j)*d*.124,.185*sin(4*j))
    let h=k==='launch'?.932-.087*Math.abs((n-1)/2-j):.419+.336*(j%3)
    rounded(t,.064,h-.064,w/n-.059,d*.588,.147,stone,M.TERRAZZO)
    t.box(0,.042,0,w/n*.741,.085,d*.469,gray,M.METAL)
    for(let s of [-1,1])trainer(t.sub(s*.117,.018,.378,h),l,colors[j%colors.length],1.564)
   }
  }else return false
  return true
 })
 // Mid-aisle floor markings, stainless gantries and the tester track.
 for(let x of [5.456,9.629])q.flat(x,.008,-10.123,.056,11.821,white,M.MATTE)
 for(let x of [1.118,14.098]){
  let p=q.sub(x,-10.232)
  for(let j=0;j<11;j++)p.flat(x>10?-.245:.233,.009,5-j,.434,.031,white,M.MATTE)
 }
 for(let r of [-4.907,-10.011,-14.384,-19.911,-25.458]){
  q.box(7.626,4.421,r,14.971,.134,.212,white,M.METAL)
  q.box(7.626,4.348,r,14.684,.028,.115,0xfff7e7,M.GLOW)
 }
 for(let i=0;i<4;i++)q.box(7.423,3.171,-8.408+i*.197,4.269,.034,.136,chrome2,M.METAL)
 for(let x of [5.337,9.468])q.pole(x,-8.132,3.152,1.452,.012,chrome2,M.METAL)
 onMark(q,l,7.962,3.559,-30.743,1.476,carbon)
}
const shell={wood:fir,trim:onyx,base:chrome2,finish:0xc2beb1,ink:white,drape:0x777b65,brand:'ARC’TERYX',tones:trail,pairs:[trail,blue,ice,silver]}
const ridge=[
 [1.032,-1.123,1.281,1.115,0,'window',1],[7.581,.344,1.916,.988,.527,'window',0],[10.394,1.345,1.543,.998,0,'window',2],
 [8.148,-3.729,3.552,1.196,.121,'table',0],[3.311,-6.816,2.129,.732,-P,'rail',0],[8.705,-7.593,3.197,.72,P,'rail',1],
 [5.927,-10.611,3.981,1.291,.012,'shirts',2],[3.432,-14.846,3.116,.74,-P,'rail',1],[8.58,-14.317,2.868,1.111,P,'low',1],
 [5.847,-17.571,3.416,1.204,-.084,'hike'],[3.113,-20.696,2.934,.753,-P,'rail',3],[9.021,-20.633,3.263,.744,P,'rail',1],
 [5.071,-24.636,4.002,.897,0,'shop'],[4.916,-27.027,4.237,.798,0,'stack'],
 [9.736,-24.137,1.176,1.077,0,'pot',0x565851],[8.235,-30.219,1.83,.345,0,'dress'],[10.143,-30.219,1.816,.345,0,'dress']]
runs(arcShop,ridge,-1,2.349,22.769,['wall','bay','mix','rail','glass','bay','bag'])
runs(arcShop,ridge,1,.433,23.531,['bag','bay','art','wall','shoe','shoe','glass','wall'],1)
function summit(q,l,u){
 const {w,d,p}=u,h=3.416
 // The entrance is in the first straight section. Show cases wrap the
 // diagonal. One continuous deep fascia links the three glass panels.
 const ends=p.slice(0,4)
 for(let i=1;i<ends.length;i++){
  let [x,z]=ends[i-1],[X,Z]=ends[i],a=Math.atan2(Z-z,X-x),w=Math.hypot(X-x,Z-z)
  const t=q.sub(x,z,a)
  if(i===1)portal(t,l,{...u,w},7.513,0x26292b,M.CHARCOAL,black,h,.202,1,.112,0,-.151,false,0)
  else{
   panel(t,l,0,w,h,7.514,0x26292a,M.CHARCOAL,1.834,.047)
   casement(t,l,.093,w-.091,.11,h,i===2?2:1,black,-.114,.197)
   wall(t,.037,w-.035,0,.121,onyx,M.METAL,.236,.033)
   for(let j of [0,w])t.box(j,h*.5,-.085,.171,h,.213,onyx,M.METAL)
  }
  rail(t,0,w,h+.088,.326,.081,onyx,.131)
  if(i===1){
   canopy(t,.117,w-.142,1.265,3.385,black,woodtone,l,{n:4,h:.113})
   letters(t,2.923,4.452,.127,4.762,.462,'ARC’TERYX',milk,'Sans',604,4,true)
  }
  if(i===3)sign(t,w*.5,4.392,.099,2.913,.374,'ARC’TERYX',milk,'Sans',623,4,true)
  if(l){
   for(let j=0;j<=6;j++)t.box(w*j/6,6.323,.048,.016,2.253,.043,0x4c5152,M.METAL)
  }
 }
 wall(q.sub(w,2.49,-P),0,2.498,0,7.432,carbon,M.CHARCOAL)
 litShop(q,l,u,4.596,0xa9aaa4,M.CONCRETE,onyx,4,7,carbon)
 slab(q,p,4.591,.112,0x443d33,M.PLANK)
 if(!l)return
 goods(q,l,ridge,shell,(r,w,d,k)=>{
  if(k!=='hike')return false
  rounded(r,.029,.327,w,d,.178,gray,M.CUT_STONE)
  for(let j=0;j<4;j++){
   let p=r.sub((j-1.5)*.698,.124*sin(7.711*j),.984*sin(5.423*j),.356)
   p.ball(0,.174,0,.359,0x777c71,M.SPLITFACE,.214,.326,7)
   for(let x of [-.104,.104])shoe(p.sub(x,.041,.354,.372),trail[j],l,1.571,false)
  }
  return true
 })
 for(let i=1;i<9;i++)q.box(6.064,4.291,-d*i/9,w-.243,.157,.197,woodtone,M.MAPLE)
 for(let x of [1.027,5.853,10.948]){
  q.box(x,4.194,-d*.5,.132,.114,d-.616,onyx,M.METAL)
  q.box(x,4.134,-d*.5,.067,.013,d-.671,glow,M.GLOW)
 }
 ticket(q,l,-24.833,5.151,2.211,'SERVICE',onyx,chrome2,4.612)
 for(let i=0;i<28;i++){
  let x=.946+i*.23
  q.box(x,1.898,-30.338,.186,3.802,.074,honey,M.PLANK)
 }
}
const woodtone=0x946e49
export function cornerTrack(plan){
 showrooms(plan,[
 [running,onStore,sprint,[[2.473,-3.546,1.039,25],[11.181,-7.569,-.981,29],[5.952,-6.379,-1.183,37],[13.346,-10.645,1.418,35],[8.218,-14.855,2.749,31],[2.137,-15.485,-1.247,24],[6.324,-19.794,1.438,28],[10.171,-22.951,2.981,33],[7.123,-25.868,.116,26,onyx]],M.TERRAZZO,0xbcbfbb,rowLamps(running,[2.731,7.547,12.334])]])
 const u=arcShop
 fitOut(plan,u,summit,ridge,[[4.488,-1.734,.578,23],[9.788,-2.278,-2.415,21],[2.06,-5.373,-1.547,31],[7.108,-6.929,.49,25],[4.517,-12.216,.405,38],[10.273,-16.113,1.263,32],[6.879,-23.179,3.023,26],[4.384,-25.765,.138,24,onyx]],rowLamps(u,[2.283,6.173,9.761]),M.AGGREGATE,0xaba89b,{flags:0})
 const f=u.q
 plan.nav.push(g=>barrier(g,f,[u.p[1],...u.p.slice(2),u.p[0]],.084))
}
