// Coffee counter just inside the Orchard arcade, reached from the
// seating court before crossing onto the main sales floor.
import {M,pi,sin,cos} from '../palette.js'
import {glass} from '../display.js'
import {letters} from '../stanfordMall/shopfront.js'
import {bottle} from '../stanfordMall/merch.js'
import {entries,northRoom} from './northPlan.js'
import {install} from './structures.js'
import {meals,tableBlock,tray} from './dining.js'
import {sides} from './promenade.js'

const e=entries[1],u={q:e.q,r:northRoom,name:'Ebar'},P=pi/2
const chalk=0xf4efe4,straw=0xe6d49e,iron=0x262729,mist=0xa9a69b
const wood=0x90512e,malt=0xb47b48,cocoa=0x562d20,green=0x747b3f
function coffee(f,l){
 f.pole(0,0,0,.127,.037,chalk,M.PLA,.047,10)
 f.pole(0,0,.04,.062,.041,0x6b4931,M.FABRIC,.047,10)
 f.pole(0,0,.127,.015,.051,iron,M.PLA,.048,12)
 if(l===2)letters(f,0,.073,.05,.048,.017,'Ebar',chalk,'Sans',650,0,false,.002)
}
function roll(q){
 for(let j=-3;j<=3;j++){
  const a=q.sub(.019*j,.002*j*j,.16*j,.048)
  a.ball(0,0,0,.018,0xd29246,M.FABRIC,.024-.0025*Math.abs(j),.052-.009*Math.abs(j),6)
 }
}
function menu(p,l){
 p.box(0,1.851,-.179,11.723,3.731,.229,wood,M.MAPLE)
 p.box(0,1.862,-.048,11.652,3.685,.089,0xc2a67f,M.PLANK)
 p.box(0,.436,.439,11.741,.855,.959,iron,M.MAPLE)
 p.box(0,.912,.473,11.881,.116,.997,chalk,M.STONE)
 letters(p,.076,3.257,.121,3.482,.526,'Ebar',iron,'Sans',710,1,false)
 for(let [i,label]of ['Espresso','Brewed Coffee','Iced Tea','Blended','Bakery'].entries()){
  const a=p.sub((i-2)*2.092,.098)
  a.box(0,2.342,0,1.99,1.046,.075,iron,M.STUCCO)
  letters(a,0,2.692,.049,1.259,.16,label,chalk,'Sans',580,0,false,.011)
  if(l)for(let j=0;j<5;j++){
   a.front(-.304,2.494-.121*j,.042,.994-.081*(j*i%3),.031,mist)
   a.front(.703,2.494-.121*j,.042,.147,.03,chalk)
  }
 }
 for(let i of [-4.524,-3.702,-2.828]){
  p.pole(i,.471,.962,.546,.163,mist,M.METAL,.177,12)
  p.box(i,1.278,.674,.088,.301,.148,iron,M.METAL)
 }
 for(let j=0;j<6;j++)bottle(p.sub(3.412+j*.21,.432,0,.971),[0x925d22,0x4d3128,0x854f32][j%3],l,1.062,2)
}
function till(q,l){
 q.box(0,.483,0,9.621,.956,1.099,wood,M.MAPLE)
 q.box(0,.993,0,9.712,.087,1.178,0xe1dace,M.TRAVERTINE)
 q.box(0,.878,.569,9.607,.033,.04,0xffe3af,M.GLOW)
 const f=q.sub(-2.647,.003,0,1.047)
 f.box(0,.279,-.347,3.154,.552,.096,cocoa,M.METAL)
 for(let y of [.047,.294,.527]){
  f.box(0,y,0,3.248,.034,.745,0xb5af9e,M.METAL)
  if(l&&y<.5)for(let j=-6;j<=6;j++)roll(f.sub(j*.219,.039,0,y))
 }
 glass(f,0,3.244,0,.546,.357,.334)
 for(let j=0;j<4;j++)f.box((j-1.5)*1.059,.274,.341,.031,.539,.038,iron,M.METAL)
 q.box(.303,1.231,.083,.15,.427,.19,iron,M.PLA)
 q.box(.303,1.405,.121,.452,.309,.071,iron,M.PLA)
 q.box(2.064,1.303,-.013,1.375,.574,.823,mist,M.CHROME)
 q.box(2.064,1.212,.368,1.335,.241,.052,iron,M.METAL)
 for(let j=0;j<7;j++)coffee(q.sub(1.524+.166*j,-.026,0,1.59),l)
 for(let x of [-3.448,.312,3.113]){
  q.pole(x,0,2.717,1.674,.014,iron,M.METAL,.014,6)
  q.pole(x,0,2.393,.387,.331,cocoa,M.METAL,.116,14)
  q.pole(x,0,2.353,.065,.295,0xffe7ba,M.GLOW,.318,14)
 }
}
function shade(f,_,l){
 const n=l===2?18:12,r=1.779
 f.pole(0,0,.011,2.977,.038,iron,M.METAL,.029,7)
 for(let i=0;i<n;i++){
  let a=2*pi*i/n,b=2*pi*(i+1)/n
  const t=(a,y)=>f.p(r*cos(a),y,r*sin(a))
  f.b.tri(f.p(0,2.921,0),t(b,2.37),t(a,2.37),green,M.FABRIC)
  f.b.tri(f.p(0,2.905,0),t(a,2.364),t(b,2.364),0x666338,M.FABRIC)
  f.b.quad(t(a,2.221),t(a,2.37),t(b,2.37),t(b,2.221),green,M.FABRIC)
 }
}
function dish(p,l,visit){
 if(!visit)return
 coffee(p.sub(-.119,.006),l)
 tray(p,l,chalk,.083)
 roll(p.sub(.013,-.007))
}
export function takeaway(plan){
 const q=u.q
 const face=q.sub(9.994,-7.958,P)
 tableBlock(plan,u,face,11.735,1.391)
 install(plan,face,(p,_,l)=>menu(p,l),null,6.893)
 const f=q.sub(7.116,-7.667,P)
 tableBlock(plan,u,f,9.722,1.162)
 install(plan,f,(p,_,l)=>till(p,l),null,5.482)
 plan.stand(q.sub(8.193,-5.132,pi),45,iron,true)
 plan.stand(q.sub(8.451,-9.281,pi),44,iron)
 plan.stand(q.sub(5.893,-6.481,.044),31,0xa75d3d)
 const seat=[]
 for(let j=0;j<3;j++){
  seat.push([-6.883,-3.351-3.966*j,0,.803,j===1?[26,32]:[],0,true])
  seat.push([-3.773,-3.364-3.966*j,0,.803,j===2?[23,35]:[],0,true])
 }
 meals(plan,u,seat,{dish,wood:malt,seatColor:iron})
 for(let s of sides){
  const a=q.sub(s*9.004,3.652,0,-.021)
  install(plan,a,shade,null,2.045)
  meals(plan,{...u,q:a},[[0,0,P,.895,s<0?[32,25]:[],0,true]],{dish,wood:straw,seatColor:iron})
 }
}
