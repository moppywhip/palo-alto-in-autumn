// The third-floor cafe. The entry looks down a row of oak booths
// through the lattice. Brass table lamps sit on the tall central bench.
import {M,pi,sin,cos,rng} from '../palette.js'
import {glass} from '../display.js'
import {letters,soffitLamp} from '../stanfordMall/shopfront.js'
import {bottle} from '../stanfordMall/merch.js'
import {heights} from './nmPlan.js'
import {north,northRoom} from './northPlan.js'
import {install,block} from './structures.js'
import {meals,tableBlock,tray,tumbler} from './dining.js'
import {cushion} from './upholstery.js'
import {galleryFrame} from './homeDecor.js'
import {sides} from './promenade.js'

const H=3.612,cream=0xffeed6,birch=0xc99b73,brown=0x572f20,dark=0x372821
const leather=0x714938,linen=0xd8c7a5,gold=0xc89f54,metal=0x9a9281
const q=north(null,heights[2]).sub(29.52,-5.741),name='Bazille'
const u={q,name,r:northRoom},W=11.865,D=15.482
function caseWall(p,l){
 p.box(0,H*.5,0,W*2,H,.249,cream,M.STUCCO)
 p.box(0,1.039,.179,W*2,.095,.133,brown,M.MAPLE)
 p.box(0,.524,.137,W*2,1.048,.056,birch,M.MAPLE)
 for(let x of [2.29,6.18,9.866])galleryFrame(p,x,2.158,.232,2.279,1.614,l,x|0,dark)
}
function lamp(p,l){
 p.pole(0,0,0,.047,.147,dark,M.METAL,.147,13)
 p.ball(0,.166,0,.153,gold,M.CHROME,.154,.153,16)
 p.pole(0,0,.166,.224,.023,gold,M.METAL,.023,7)
 p.pole(0,0,.324,.315,.259,0xfed6a7,M.GLOW,.201,l===2?19:12)
 for(let y of [.322,.64])p.pole(0,0,y,.013,y<.5?.262:.209,0xc98d51,M.FABRIC,y<.5?.262:.209,17)
}
function room(p,_,l){
 p.box(0,H+.138,-D/2,2*W,.27,D,cream,M.STUCCO)
 p.flat(0,.016,-D/2,W*2,D,0xc39e79,M.TRAVERTINE)
 p.flat(-4.599,.02,-D*.49,10.821,D*.883,0xae8767,M.MAPLE)
 caseWall(p.sub(0,-D),l)
 for(let s of sides){
  const f=p.sub(W*s,-D/2,s*pi/2)
  f.box(0,H*.5,0,D,H,.194,cream,M.STUCCO)
  f.box(0,.483,.091,D,.943,.105,brown,M.PLANK)
  f.box(0,.986,.134,D,.113,.116,birch,M.MAPLE)
  for(let i=0;i<4;i++)galleryFrame(f,(i-1.5)*3.062,2.134,.141,1.989,1.357,l,i+3,brown)
  for(let z of [-.537,-D+.537]){
   p.box(0,H-.227,z,2*W,.418,1.115,brown,M.MAPLE)
   p.box(0,H-.219,z< -1?z+.559:z-.559,2*W-.75,.063,.031,0xffe2ae,M.GLOW)
   if(s<0||!l)continue
   for(let i=0;i<80;i++)p.box((i-39.5)*.289,H-.442,z,.085,.06,1.117,birch,M.MAPLE)
  }
 }
 // Light timber, wood screen and slender frame around the open door.
 for(let [x,X,n]of [[-W,-9.662,1],[-6.236,W,10]]){
  const a=(X+x)/2,w=(X-x)/n
  p.box(a,H-.219,0,X-x,.485,.196,brown,M.MAPLE)
  p.box(a,.317,0,X-x,.633,.207,dark,M.PLANK)
  for(let i=0;i<=n;i++){
   const U=x+i*w
   p.box(U,1.745,0,.124,3.073,.191,brown,M.MAPLE)
   if(i===n)break
   glass(p,U+w*.5,w-.122,.653,3.108,0,.194)
   p.box(U+w*.5,2.677,0,w,.086,.181,brown,M.MAPLE)
   for(let j=-1;j<=1;j++){
    const a=U+w*.5+w*.234*j
    p.beam([a-.237,2.71,0],[a+.237,3.14,0],.058,.104,brown,M.MAPLE)
   }
  }
 }
 p.box(-7.949,3.276,.05,4.547,1.126,.523,0x714633,M.MAPLE)
 letters(p,-7.953,3.265,.319,2.916,.493,'BAZILLE',cream,'Sans',580,1,true,.024)
 for(let z of [-2.617,-5.591,-9.94,-13.158])for(let x of [-10.22,-6.641,-2.066,1.981,5.767,9.725])
  soffitLamp(p,x,H-.013,z,l,brown,.117)
 for(let i=0;i<3;i++){
  const x=3.13+3.79*i
  p.pole(x,-5.732,2.664,H-2.664,.014,metal,M.METAL,.013,6)
  p.pole(x,-5.732,2.339,.464,.469,0xf6d1a0,M.GLOW,.429,19)
  p.pole(x,-5.732,2.316,.046,.472,gold,M.METAL,.472,19)
 }
 p.box(4.361,H-.036,-10.623,13.592,.086,.062,gold,M.CHROME)
}
function longSeat(p,l,w,d,high=true){
 const tint=high?linen:leather
 p.box(0,.186,0,w,.361,d,birch,M.MAPLE)
 p.box(0,.642,-d*.5+.076,w,1.285,.137,brown,M.MAPLE)
 const n=Math.ceil(w/1.348)
 for(let j=0;j<n;j++){
  const x=w*((j+.5)/n-.5),a=p.sub(x,.068,0,.413)
  cushion(a,l,w/n-.009,.125,d-.121,tint)
  p.box(x,.846,-.122,w/n-.011,.763,.162,tint,M.FABRIC)
  if(l===2&&high)for(let i=0;i<9;i++)for(let k=0;k<5;k++){
   const u=x+w/n*(i/10-.41+.043*(k%2))
   p.front(u,.568+k*.129,-.039,.067,.033,0xbab190,M.FABRIC)
  }
 }
 p.box(0,1.294,-d*.5+.032,w+.03,.093,.342,brown,M.MAPLE)
 if(high)for(let i=0;i<4;i++)lamp(p.sub((i-1.5)*w*.259,-.307,0,1.343),l)
}
function meal(f,l,visit,s){
 const b=f.sub(.009,.004)
 b.box(-.148,.025,-.012,.056,.043,.192,0x372e29,M.FABRIC)
 if(!visit)return
 tray(b,l,cream,.131)
 if(s%3<1.43){
  b.pole(0,0,.036,.068,.071,cream,M.GLAZE,.102,13)
  b.pole(0,0,.104,.005,.096,0xce5124,M.GLAZE,.096,17)
  for(let j=0;j<4;j++)b.ball(.018*cos(j*3),.111,.031*sin(j*2),.011,0x56752e,M.MATTE,.003,.019,5)
  const a=b.sub(.076,.071,.321,.137)
  a.box(0,0,0,.136,.038,.052,0xb07b3e,M.FABRIC)
 }else{
  const r=rng(s)
  for(let j=0;j<15;j++)b.sub(r.b(.005,.064),r.b(-.044,.048),r.b(-1.7,1.7),.047+j*.002).box(0,0,0,.082,.011,.014,0xe4ae54,M.MATTE)
  const a=b.sub(-.051,-.003)
  a.ball(0,.051,0,.056,0xd2a262,M.FABRIC,.024)
  a.ball(0,.074,0,.059,0x6d422c,M.FABRIC,.018)
  a.box(0,.09,0,.104,.009,.091,0xe6a734,M.MATTE)
  a.ball(0,.111,0,.056,0xc48246,M.GLAZE,.027)
 }
 tumbler(f,.152,.016)
}
export function bazille(plan){
 install(plan,q,room,null,20.128)
 for(let [x,z,w,d]of [[0,-D,W*2,.249],[-W,-D/2,.218,D],[W,-D/2,.218,D],
  [-10.731,0,2.259,.216],[2.819,0,18.253,.214]])block(plan,q.sub(x,z),w,d)
 const settings=[]
 function booth(x,z,a,w,high=false){
  const p=q.sub(x,z,a)
  tableBlock(plan,u,p,w,.636)
  install(plan,p,(f,_,l)=>longSeat(f,l,w,.636,high),null,w*.5+.42)
 }
 booth(4.587,-8.513,0,12.121,true)
 for(let j=0;j<6;j++){
  const x=-.283+j*1.976
  settings.push([x,-7.818,0,.886,j===3?[34,22]:j===1?[26,33]:[],-1])
 }
 // Three paired booths behind the front glazing.
 for(let i=0;i<4;i++){
  const x=-4.496+i*4.137
  settings.push([x,-2.519,pi/2,1.532,i===1?[38,28,32,29]:[],-1])
  booth(x+.695,-2.519,pi/2,1.901)
 }
 for(let x of [-9.992,-6.811,-3.535])for(let z of [-5.76,-9.317,-13.019])
  settings.push([x,z,0,x===-6.811?.904:1.533,x< -8&&z===-9.317?[0,24,35,0]:[]])
 meals(plan,u,settings,{dish:meal,wood:birch,seatColor:leather})
 const kitchen=q.sub(5.852,-13.991)
 block(plan,kitchen,10.888,1.216)
 install(plan,kitchen,(f,_,l)=>{
  f.box(0,.552,0,10.872,1.082,1.128,brown,M.MAPLE)
  f.box(0,1.127,0,10.984,.101,1.176,cream,M.TRAVERTINE)
  for(let i=0;i<32;i++)bottle(f.sub((i-15.5)*.291,-.237,0,1.176),[0x5d5f30,0x583823,0x62522b][i%3],l,1.237,2)
  for(let i=-2;i<=2;i++){
   f.box(i*2.046,2.256,-.31,1.938,.434,1.406,metal,M.METAL)
   f.box(i*2.046,2.019,.044,1.789,.059,.248,0xffdfa9,M.GLOW)
  }
 },0,6.272)
 plan.stand(q.sub(3.977,-12.836,-pi/2),46,cream,true)
}
