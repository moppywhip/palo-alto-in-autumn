// The Wine Room, 520 Ramona. The bar sits opposite the smaller
// fireplace. Beyond the end of the bar the ceiling rises and the
// curtained opening leads to the original arched and gridded window.
import {M,pi,TAU,sin,cos,rng,tint,round,abs,max} from './palette.js'
import {sign} from './atlas.js'
import {walls,lantern,emblem} from './laneDetails.js'
import {glazing} from './display.js'
import {tiles,reveal} from './millwork.js'
import {bush} from './garden.js'
import {goblet} from './stemware.js'
import {lathe} from './tableware.js'
import {loungeArt,backBarArt} from './wineArt.js'
import {lounge520} from './wineLounge.js'
import {vintage,cabinet520,redWine,whiteWine,folio} from './wineService.js'
import {relief} from './ramonaStudio.js'
import {wineRoom as t,wide,step,short,join,pendants520} from './ramona520Plan.js'
const wash=0xe7d5b4,cream=0xf9eac8,wood=0x3c281f,shutter=0x352c26,coffee=0x2c2220,brick=0x8f3f31
const oak=0x9d562c,paper=0xe4ce99,umber=0x663b26,gold=0xb99257,brass=0xab8053,iron=0x382e2a
const clay=0xa95334,berry=0x811a29
const roof=2.804,back=t.depth,end=t.half
function nameplate(f,l){
 const label=emblem('wine',202,130,[['the',101,22,51,19,'Fraunces',491,4],['Wine',101,58,171,44,'Script',489,5],['ROOM',101,101,155,25,'Fraunces',586,14]])
 f.disk(1.049,2.324,.037,.211,.298,iron,M.METAL,16)
 f.pipe([1.049,2.509,.025],[1.049,2.509,1.281],.022,iron,M.IRON,.022,9)
 for(let s of [-1,1]){
  const v=f.sub(1.049,.872,s*pi/2)
  v.disk(0,2.155,.026,.367,.268,wood,M.PLANK,28)
  v.ring(0,2.155,.03,.346,.249,.009,gold,M.METAL,28,0,TAU)
  sign(v,0,2.145,.035,.528,.321,label,cream)
  v.pipe([s*.144,2.359,0],[s*.144,2.521,0],.009,iron,M.METAL,.009,6)
 }
}
function casement(q,l,x,w,b,h,sill=.075){
 let v=reveal(q,x,w,b,h,.088,wood,M.PLANK)
 glazing(v,0,w,b,h,w>1.85?4:2,shutter,l,0,h-.355,.043,.369)
 v.box(0,(b+h)*.5+.007,.019,w,.049,.108,shutter,M.PLANK)
 for(let y of [b,h])v.box(0,y,.062,w+sill*2.198,.117,.209,wood,M.PLANK)
 for(let s of [-1,1])v.box(s*w*.5,(b+h)*.5,.042,.082,h-b,.159,shutter,M.PLANK)
}
function front(f,l){
 const holes=[[-2.258,2.073,.862,2.259],[0,t.opening,-.004,2.391],[2.258,2.073,.862,2.259]]
 walls(f,-wide,wide,-.064,roof,holes,wash)
 for(let [x,w,a,b]of holes)if(x)casement(f,l,x,w,a,b)
 const d=reveal(f,0,t.opening,0,2.395,t.offset,shutter,M.PLANK)
 f.ring(0,2.004,-.059,.584,.313,.052,shutter,M.PLANK,20)
 for(let s of [-1,1]){
  f.box(s*.619,1.047,-.029,.071,2.097,.123,shutter,M.PLANK)
  f.box(s*.961,.261,.28,.412,.531,.443,0x644331,M.PLANK)
  if(l){
   bush(f,s*.961,.51,.269,.223,.412,0x60703f,rng(562+s),l)
   for(let t of [.094,.394])f.box(s*.961,t,.501,.428,.04,.031,wood,M.IRON)
  }
 }
 const cap=2.392
 for(let j=0;j<22;j++){
  const a=j*pi/22,b=(j+1)*pi/22,u=h=>.597*cos(h),y=h=>2.016+.325*sin(h)
  f.b.quad(f.p(u(b),y(b),.003),f.p(u(a),y(a),.003),f.p(u(a),cap,.003),f.p(u(b),cap,.003),wash,M.STUCCO)
 }
 glazing(d,0,t.opening,t.height+.046,2.384,3,shutter,l,0,0,.04)
 t.entrance(f.b,l,null,(q,k,s,w,h)=>{
  q.box(0,.209,-.002,w-.043,.383,.119,shutter,M.PLANK)
  for(let t of [-1,1])q.box(.174*t,1.196,.044,.037,1.621,.073,wood,M.PLANK)
  for(let y of [.727,1.061,1.394,1.716])q.box(0,y,.043,1.102,.043,.092,wood,M.PLANK)
 })
 if(l){
  sign(f,-.886,1.846,.026,.383,.162,'520',iron,'Fraunces',675,4)
  lantern(f,-.887,2.198,.269,l)
  nameplate(f,l)
 }
 f.box(0,2.657,.096,7.583,.139,.217,wood,M.PLANK)
}
function sideLights(f,l){
 const side=f.sub(-wide,0,pi/2)
 const v=side.sub(-step,0)
 walls(side,-step,0,-.098,roof,[[-1.269,1.967,.856,2.236]],wash)
 casement(side,l,-1.269,1.967,.856,2.236)
 const W=short-step,x=-W*.544
 walls(v,-W,0,-.046,3.173,[[x,1.145,1.133,2.289]],0xdfbf96,M.BRICK)
 casement(v,l,x,1.145,1.133,2.289)
 if(l){
  for(let j=-3;j<=3;j++){
   v.box(x+j*.167,1.699,.212,.026,1.313,.035,iron,M.IRON)
   v.pole(x+j*.167,.212,2.315,.125,.037,iron,M.IRON,.006,5)
  }
  for(let y of [1.183,2.175])v.box(x,y,.218,1.289,.021,.027,iron,M.IRON)
  lantern(side,-2.591,2.116,.221,l)
  for(let a of [-3.509,-5.996])side.front(a,1.766,.012,.373,.373,0xffecdc,M.SIGN,relief())
 }
 const north=f.sub(wide,0,-pi/2)
 walls(north,0,step,-.05,roof,[[5.86,1.195,.819,2.28]],wash)
 casement(north,l,5.86,1.195,.819,2.28)
 const side2=f.sub(end,0,-pi/2)
 side2.front((step+back)/2,1.849,0,back-step,3.786,wash,M.STUCCO)
 f.front((end+wide)*.5,1.611,-step,end-wide,3.247,wash,M.STUCCO)
 f.sub(0,-short,pi).front((join+wide)*.5,1.686,0,wide-join,3.429,wash,M.STUCCO)
 f.sub(-wide,-step).box(0,1.578,0,.168,3.215,.321,0xd5ad83,M.STONE)
 // A semi-circular light above a rectangular leaded window. Use small
 // individual glass panels for the few panes of coloured glass.
 const q=f.sub(-join,-13.264,pi/2)
 const r=1.239,b=.724,Y=1.829,high=3.556
 const left=-(back-13.264),right=13.264-short
 q.box((left+right)/2,high+.036,.019,right-left+.077,.122,.229,0xc2a683,M.CUT_STONE)
 walls(q,left,right,0,high,[[0,2*r,b,Y+r]],wash)
 q.front(0,(b+Y+r)*.5,-.092,r*2,Y+r-b,0x390000,78)
 for(let j=0;j<18;j++){
  let p=i=>q.p(r*cos(i*pi/18),Y+r*sin(i*pi/18),.018)
  const a=p(j+1),b=p(j),h=v=>[v[0],q.y+Y+r+.009,v[2]]
  q.b.quad(a,b,h(b),h(a),wash,M.STUCCO)
 }
 q.ring(0,Y,.037,r,r,.059,wood,M.PLANK,25)
 q.ring(0,Y,-.129,r,r,.058,wood,M.PLANK,25)
 for(let k=-4;k<=4;k++){
  let x=k*r/4,h=Y+Math.sqrt(max(0,r*r-x*x))
  q.box(x,(b+h)/2,-.079,.036,h-b,.152,wood,M.PLANK)
  if(l&&k>-4){
   for(let j of [1,3,5,6]){
    const y=b+(j+.5)*.277
    if(y+.161>h||abs(k*9+j*7)%4)continue
    q.front(x-.153,y,-.088,.277,.253,((j*k)%3===0?0x963633:0x588d8e),M.GLAZE)
   }
  }
 }
 for(let i=0;i<9;i++){
  let y=b+i*.276,w=y>Y?Math.sqrt(max(0,r*r-(y-Y)**2)):r
  q.box(0,y,-.081,w*2,.041,.149,wood,M.PLANK)
 }
}
function collar(f,l){
 // Hip slopes with tiles mitred against the two hips. The rear room
 // has a separate, shallow flat roof under the stair lean-to.
 const w=wide+.229,a=.216,d=step+.313,rise=1.448
 for(let i of [0,1,2,3]){
  const size=i%2?(d+a)/2:w
  const p=(x,t)=>{
   let X=x*(1-t)*size,z=(i%2?w:(a+d)*.5)*(1-t)
   let r=cos(i*pi/2),s=sin(i*pi/2)
   return f.p(X*r-z*s,roof+t*rise,(a-d)*.5+z*r+X*s)
  }
  f.b.tri(p(-1,0),p(1,0),p(0,1),clay,M.TILE)
  f.b.tube(p(-1,0),p(1,0),.076,.076,wood,M.PLANK,8)
  f.b.tube(p(1,0),p(0,1),.114,.141,clay,M.STUCCO,10)
  if(l){
   const R=rng(54189+i),n=round(size*10.679)
   for(let j=1;j<n;j++){
    let x=j*2/n-1
    const end=1-abs(x)
    let A=p(x,0),B=p(x<0?-1:1,end)
    A[1]+=.038;B[1]+=.031
    f.b.tube(A,B,.069,.068,tint(clay,R.b(.752,1.144)),M.STUCCO,l===2?8:5)
   }
  }
 }
 const side=f.sub(3.514,-3.09)
 side.box(0,3.406,0,.702,1.842,1.487,0xbc9365,M.STONE)
 side.box(0,4.282,0,.771,.177,1.583,0xbc965b,M.TRAVERTINE)
 for(let j=0;j<12;j++){
  const n=j%2?2:3,h=1.48/n
  for(let i=0;i<n;i++){
   let R=rng(632+i+j*121)
   side.box(0,2.713+.134*j,(i+.5-n*.5)*h,.714+R.b(.014,.068),.126,h-.012,tint(0xbc945e,R.b(.764,1.236)),M.STONE)
  }
 }
 f.box(0,3.236,-(step+short)/2,wide*2,.072,short-step+.312,clay,M.TILE)
 f.flat((end-wide)*.5,3.329,-(step+short)/2,end+wide,short-step+.312,0x997960,M.GRAVEL)
 f.box((end-join)*.5,3.568,-(short+back)/2,end+join,.121,back-short,wash,M.STUCCO)
 f.flat((end-join)*.5,3.639,-(short+back)/2,end+join,back-short,0xa9957a,M.GRAVEL)
}

function tavern(f,l){
 const backbar=f.sub(-3.373,-4.513,-pi/2)
 const nose=f.sub(-1.611,-4.567,-pi/2)
 // The inside of the right-angle turn is open, with walking room
 // for two servers and a service ledge just below the guest top.
 for(let [q,w,finish] of [[nose,7.459,oak],[f.sub(-2.601,-7.96,pi),2.214,oak],[f.sub(-2.601,-1.161),2.206,oak],[backbar,4.732,umber]]){
  const rear=q===backbar,ht=rear?.894:1.059
  q.box(0,ht*.5,0,w,ht,.611,coffee,M.PLANK)
  q.box(0,ht+.021,0,w+.011,.064,.762,finish,M.MAPLE)
  q.box(0,ht,.359,w+.028,.076,.097,0xab6e3a,M.MAPLE)
  q.box(0,ht-.111,.317,w-.025,.145,.047,wood,M.PLANK)
  q.box(0,.129,.308,w-.041,.113,.053,coffee,M.PLANK)
  if(!l)continue
  let n=round(w/.576)
  for(let i=0;i<n;i++){
   const x=w*((i+.5)/n-.5)
   q.front(x,ht*.463,.317,w/n-.046,ht-.418,umber,M.MAPLE)
   q.box(x,ht*.689,.336,.085,.013,.029,gold,M.METAL)
  }
 }
 if(!l)return
 const r=rng(20879)
 for(let i=-2;i<=2;i++){
  let q=f.sub(-1.823,-(i*1.183+4.607),pi/2)
  folio(q.sub(-.174,.101,.021,1.113),l,i===1)
  goblet(q.sub(.132,.018,0,1.112),l,i%2?whiteWine:redWine,.22)
  if(i%2===0)vintage(q.sub(.338,.061,.716,1.111),l,(i+3)%6)
 }
 folio(f.sub(-2.779,-8.002,.175,1.115),l)
 for(let j=0;j<13;j++){
  vintage(backbar.sub(.297+j*.119,.076,r.b(-.563,.464),.951),l,r.pick([0,1,2,3,4,5]))
  if(l===2&&j<11)vintage(backbar.sub(.153+j*.143,-.063,r.b(-.408,.369),.951),l,r.pick([3,4,2,1,3,5]))
 }
 backBarArt(backbar,l)
 for(let d of pendants520){
  const q=f.sub(-1.695,-d)
  q.pole(0,0,2.213,.575,.007,iron,M.METAL,.008,6)
  q.pole(0,0,2.158,.081,.039,iron,M.METAL,.026,6)
  lathe(q,[[.149,1.871],[.174,1.905],[.158,2.011],[.119,2.104],[.031,2.166]],0xd17432,M.GLOW,l===2?16:8)
  q.pole(0,0,1.864,.017,.149,0xe69a44,M.METAL,.154,12)
  q.ball(0,1.883,0,.097,0xffbe76,M.GLOW,.064,.093,8)
  if(l===2)for(let j=0;j<12;j++){
   let v=q.sub(0,0,j*TAU/12)
   v.pipe([0,1.876,.157],[0,1.919,.178],.006,0x954f32,M.METAL,.006,5)
   v.pipe([0,1.919,.178],[0,2.095,.124],.006,0x954f32,M.METAL,.006,5)
  }
 }
}
function opening(f,l){
 // Decorative tile, cubbies and two short folds of the red drapery
 // survive the transition to lower detail.
 const q=f.sub(0,-short)
 walls(q,-join,end,0,3.547,[[-.238,1.941,0,2.512]],cream)
 q.box(-.222,2.647,0,2.076,.262,.244,wood,M.PLANK)
 for(let s of [-1,1]){
  let v=q.sub(-.226+s*.96,0)
  v.box(0,1.256,0,.128,2.514,.241,wood,M.PLANK)
  v.box(0,1.35,.011,.234,2.688,.266,berry,M.FABRIC)
  if(l){
   for(let k=-2;k<=2;k++)for(let p of [1,-1]){
    const z=p*.153+.026*sin(k*2.178)
    v.pipe([k*.043,.021,z],[k*.039,1.111,z*.83],.049,tint(berry,1+.038*k),M.FABRIC,.038,7)
    v.pipe([k*.039,1.111,z*.83],[k*.067,2.727,z],.038,tint(berry,1+.038*k),M.FABRIC,.051,7)
   }
   v.pole(0,0,1.111,.048,.172,brass,M.METAL,.178,14)
  }
 }
 cabinet520(q.sub(2.589,.498),l)
}
function rafters(f,l){
 for(let [x,X,d,D,H]of [[-wide,wide,0,step,roof],[-wide,end,step,short,2.874],[-join,end,short,back,3.392]]){
  const center=(x+X)*.5
  f.flat(center,.005,-(d+D)/2,X-x,D-d,0x987053,M.LIMESTONE)
  f.box(center,H+.064,-(d+D)/2,X-x,.128,D-d,d===0?0x7e3830:0x845438,M.PLANK,32)
  const n=round((D-d)/1.334)
  for(let j=0;j<n;j++){
   const pos=d+(D-d)*(j+.171)/n
   f.box(center,H-.074,-pos,X-x-.077,.155,.171,d===0?0x806046:wood,M.PLANK)
   for(let side of [-1,1])f.box(center+side*((X-x)*.5-.357),H-.186,-pos,.576,.116,.166,wood,M.PLANK)
   if(l&&j%2===0){
    f.pole(center,-pos,H-.255,.127,.042,iron,M.METAL)
    f.pole(center,-pos,H-.296,.059,.071,cream,M.GLOW,.06,10)
   }
  }
 }
 f.front(0,2.831,-step,2*wide,.105,wood,M.PLANK)
 // Trim the three sides of the raised rear ceiling.
 f.front(1.424,3.411,-short,end+join,.308,wash,M.STUCCO)
 f.front(1.388,1.723,-back+.031,end+join,3.451,0xe8cf9e,M.STUCCO)
 f.sub(end-.012,-13.295,pi/2).front(0,1.684,0,5.819,3.372,0xc6aa88,M.STUCCO)
}
export function tastingRoom(b,l){
 const f=t.frame(b)
 front(f,l);sideLights(f,l);collar(f,l);rafters(f,l)
 lounge520(f,l);tavern(f,l);opening(f,l);loungeArt(f,l)
}
