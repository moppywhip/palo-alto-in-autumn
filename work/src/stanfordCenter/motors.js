// Arboretum Walk. A wide opening with a recessed red frame and
// retractable leaves. The narrow rear return leads to a second bay.
import {M,pi,cos,sin} from '../palette.js'
import {sign} from '../atlas.js'
import {tablet} from '../display.js'
import {letters} from '../stanfordMall/shopfront.js'
import {angle,point,local} from '../stanfordMall/axis.js'
import {motors as u} from './mPlan.js'
import {shell,pane,lamps,visit,sides,furnishing} from './promenade.js'
import {cover} from './via.js'
import {install} from './structures.js'

const q=u.q,P=pi/2,H=3.754,red=0xb81925,white=0xeee9e4,black=0x252528,steel=0xa6a6a7
const gunmetal=0x535252,silver=0xc7c6c7,lit=0xfff6e5
function badge(f,x,y,z,k=.611){
 const arc=(a,t)=>[x+k*a,y+k*(.494-a*a*.353-t),z]
 for(let j=0;j<20;j++){
  const a=j*.05-.5
  f.beam(arc(a,.016),arc(a+.05,.016),k*.048,k*.026,white,M.METAL)
  if(j!==9&&j!==10)f.beam(arc(a,.107),arc(a+.05,.107),k*.073,k*.03,white,M.METAL)
 }
 f.pipe([x,y+.372*k,z],[x,y-.558*k,z],.071*k,white,M.METAL,.004*k,6)
}
function elevation(f,_,l){
 const {w}=u
 pane(f,0,w,9.066,white,-.088,3.986,.334,M.EGGSHELL)
 for(let [a,b]of [[0,.531],[w-.547,w]])pane(f,a,b,4.026,white,-.009,0,.324)
 f.box(w/2,9.019,-.089,w,.119,.292,steel,M.METAL)
 f.box(w/2,3.849,-.326,w-.971,.294,.699,red,M.MATTE)
 f.box(w/2,3.714,-.319,w-1.126,.076,.36,black,M.METAL)
 f.box(w/2,3.627,-.167,w-1.026,.089,.117,black,M.METAL)
 f.box(w/2,.016,-.221,w-1.062,.031,.537,gunmetal,M.METAL)
 for(let j=0;j<7;j++)f.box(w/2,.03,-.037-j*.063,w-1.064,.017,.015,silver,M.METAL)
 for(let x of [.585,w-.597]){
  f.box(x,1.897,-.313,.207,3.812,.721,red,M.METAL)
  // The folded panels stack back against the reveals during open hours.
  for(let i=1;i<=5;i++)f.box(x+(x<2?1:-1)*(.068+i*.031),1.789,-.501,.019,3.567,.962,iron,M.METAL)
 }
 letters(f,w/2,5.457,.034,8.979,.798,'T E S L A',0x59565a,'Avenir Next',614,9,false,.106)
 if(l){
  for(let x of [1.395,4.32,7.241,10.186])f.box(x,4.642,-.082,.017,1.264,.051,0xb9b9bb,M.METAL)
  for(let y of [6.173,7.532])f.box(w*.5,y,-.067,w,.009,.029,steel,M.METAL)
  f.box(w/2,8.169,.099,w-.496,.067,.51,steel,M.METAL)
  for(let j=0;j<76;j++)f.box(.448+j*.153,8.011,.104,.035,.221,.315,steel,M.METAL)
 }
}
const iron=0x535259
function sideWall(p,l,w,d){
 p.box(0,H/2,0,w,H,.198,black,M.MATTE)
 for(let j=-1;j<=1;j++){
  const t=p.sub(j*2.792,0)
  t.box(0,1.872,.134,2.678,2.173,.031,[0x54545a,0x3f3a3b,0x1e2326][1+j],M.MATTE)
  if(!l)continue
  sign(t,0,2.624,.158,1.066,.154,['MODEL 3','MODEL Y','MODEL X'][j+1],white,'Avenir Next',652,4,true)
  // Three hand-drawn side elevations in low relief.
  const c=[0xb34143,0xecebec,0xa2a5a9][j+1],roof=[.239,.387,.302][j+1]
  let a=[-1.038,1.663,.171]
  for(let [x,y]of [[-.971,.158],[-.611,.241],[-.316,.166+roof],[.083,.224+roof],[.392,.134+roof],[.729,.211],[.959,.107],[1.021,0]]){
   const b=[x,y+1.664,.171]
   t.beam(a,b,.025,.021,c,M.METAL)
   a=b
  }
  t.box(0,1.615,.168,2.016,.111,.048,c,M.METAL)
  for(let s of sides){
   t.disk(s*.627,1.544,.196,.146,.146,0x202127,M.METAL,13)
   t.disk(s*.627,1.544,.211,.102,.103,steel,M.METAL,12)
   for(let i=0;i<5;i++)t.sub(s*.627,0,0,1.544).beam([0,0,.218],[.117*cos(i*1.2566),.117*sin(i*1.2566),.218],.016,.012,black,M.METAL)
  }
 }
}
function paintWall(p,l,w,d){
 p.box(0,H/2,0,w,H,.183,white,M.MATTE)
 p.box(0,.83,.153,w-.183,.114,.482,silver,M.METAL)
 for(let [j,c]of [0xe9eae7,0x992325,0x444342,0x1a2138,0x54616f,0x292b2c].entries()){
  const t=p.sub((j-2.5)*.596,0)
  t.box(0,1.78,.127,.578,1.197,.069,c,M.METAL)
  t.box(0,1.036,.148,.575,.274,.03,0xe8e7e1,M.MATTE)
  if(l){
   t.box(0,1.932,.161,.408,.021,.043,steel,M.CHROME)
   sign(t,0,1.073,.167,.43,.052,['PEARL WHITE','ULTRA RED','STEALTH GREY','DEEP BLUE','QUICKSILVER','BLACK'][j],black,'Avenir Next',596,1)
  }
 }
}
function testDrive(p,l){
 p.box(0,.033,0,.582,.049,.525,steel,M.METAL)
 p.box(0,.818,0,.576,1.523,.101,black,M.METAL)
 if(l)for(let s of sides){
  const t=p.sub(0,0,s<0?pi:0)
  t.box(0,.833,.051,.547,1.416,.029,0x404850,M.GLASS)
  for(let [i,a]of ['Start With','a Test Drive','Today'].entries())sign(t,0,1.319-i*.124,.071,.461,.073,a,white,'Sans',622,1,true)
  t.disk(0,.381,.073,.108,.108,white,M.MATTE,14)
  t.disk(0,.381,.077,.067,.067,black,M.METAL,10)
  t.disk(0,.381,.079,.023,.023,white,M.MATTE,10)
 }
}
function partition(p,l,w){
 p.box(0,H/2,0,w,H,.243,white,M.STUCCO)
 for(let s of sides)p.box(s*(w/2-.315),H*.5,.097,.596,H,.143,red,M.EGGSHELL)
 p.box(0,1.886,.171,2.526,1.435,.081,black,M.METAL)
 p.box(0,1.886,.217,2.434,1.326,.021,0x43434a,M.GLASS)
 badge(p,0,1.866,.234,.562)
}
function kiosk(f,l,w,d){
 f.box(0,.518,0,w-.218,1.032,d-.13,0xc4c1bc,M.MATTE)
 f.box(0,1.033,0,w,.091,d,white,M.STONE)
 for(let x of sides)tablet(f,x*w*.236,0,1.087,l)
}
function tracks(p,l){
 p.box(0,H/2,0,.239,H,.241,white,M.MATTE)
 if(l)for(let j=0;j<6;j++)p.box(-2.989,3.692,1.898-1.731*j,11.992,.066,.043,gunmetal,M.METAL)
}
export function showroomCars(plan){
 shell(plan,u,{height:H,paving:M.TERRAZZO,scale:4.985,wallColor:white,ceiling:white,finish:0x988372})
 cover(plan,u,H,9.066,white)
 install(plan,q,elevation,null,13.34)
 const put=(...a)=>furnishing(plan,u,...a)
 put(9.101,-4.334,0,.247,.246,tracks)
 put(12.023,-6.689,P,8.593,.456,sideWall)
 put(.371,-4.118,-P,4.047,.525,paintWall)
 put(5.942,-11.658,0,4.423,.442,partition)
 put(10.526,-9.727,P,2.169,.944,kiosk)
 put(5.664,-2.64,-.13,.616,.551,testDrive)
 put(6.234,-15.133,0,3.159,.921,kiosk)
 put(11.82,-1.369,P,1.903,.515,(p,l,w)=>{
  p.box(0,H/2,0,w,H,.295,red,M.MATTE)
  badge(p,0,3.06,.163,1.067)
  sign(p,0,1.476,.169,1.264,.119,'T E S L A',white,'Sans',530,8)
 })
 for(let [x,z,a,type,c]of [[7.837,-4.958,1.826,0,0xf4f3f1],[2.733,-7.615,1.455,2,0xb1292d]]){
  const f=q.sub(x,z,a)
  plan.car(...local(...point(f,0,0)),f.a-angle,type,c,.168)
 }
 for(let z of [-1.23,-3.822,-5.274,-6.967,-8.762,-10.316,-13.883])lamps(plan,u,[[1.327,z,z< -12?9.619:11.015,z,6]],3.664,.072,white)
 visit(plan,u,[[5.174,-6.799,3.118,31,0x95836d],[9.663,-6.295,-.988,24],[9.476,-9.511,-.041,27],[10.235,-11.225,1.327,44,0x353638]])
}
