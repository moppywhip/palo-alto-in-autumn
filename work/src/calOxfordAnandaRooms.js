// A shallow furnished classroom wrapping both corners. The bays are
// clear glass with actual bookcases and roller shades behind them.
import {M,pi,rng} from './palette.js'
import {glazing} from './display.js'
import {sign} from './atlas.js'
const cream=0xf3dfc2,amber=0x965f35,oak=0xaf7d4f,black=0x4b4032,pale=0xdacca1
const spines=[0x866442,0x783d31,0xd3a35e,0xe0c5a1,0x435557,0x55736d,0x7a834d,0x825d61]
function books(q,l,r,w){
 q.box(0,.713,0,w,1.426,.274,0x8c603f,M.PLANK)
 q.box(0,1.427,.12,w+.051,.063,.538,oak,M.PLANK)
 if(!l)return
 const n=l===2?8:4
 for(let k=0;k<3;k++){
  const y=.313+.357*k
  q.box(0,y+.021,.222,w+.031,.044,.261,oak,M.PLANK,29)
  let j=Math.floor(r.b(0,n-1))
  for(let i=0;i<n;i++){
   const h=r.b(.17,.311),d=(w-.098)/n
   if(i===j)continue
   q.box((i+.5-n/2)*d,y+.043+h*.5,r.b(.201,.235),d-.009,h,.192,r.pick(spines),M.MATTE,13)
  }
 }
}
function worktable(q,l,study){
 const top=study?.699:.821
 q.box(0,top,0,1.599,.072,.778,0xc4905c,M.PLANK)
 q.box(0,top-.191,-.118,1.479,.367,.098,amber,M.PLANK,15)
 for(let x of [-.698,.698])q.box(x,top*.48,0,.094,top*.957,.574,amber,M.PLANK,15)
 if(!l)return
 for(let x of [-.444,.4]){
  const b=q.sub(x,.423,-.076-x*.28)
  b.box(0,.446,-.117,.424,.066,.387,amber,M.PLANK)
  b.box(0,.704,.043,.427,.327,.063,study?0x4b5b51:0x756448,M.FABRIC)
  for(let s of [-1,1])b.box(s*.171,.406,.024,.034,.791,.043,black,M.METAL)
  b.box(0,top+.059,-.511,.317,.044,.225,0x915c43,M.PLANK)
  b.box(0,top+.09,-.506,.289,.018,.21,pale,M.MATTE)
 }
}
function board(q,l,r){
 q.box(0,1.488,.044,2.231,1.02,.071,oak,M.PLANK)
 q.front(0,1.488,.084,2.139,.907,0x3e5f58,M.MATTE)
 if(!l)return
 // Colored paper mobiles, an empty writing ledge and chalk.
 const paper=q.sub(-1.621,0)
 for(let k=0;k<4;k++){
  let x=(k%2-.5)*.382,y=1.761-Math.floor(k/2)*.474
  paper.front(x,y,.048,.351,.404,0xeedcbd,M.MATTE)
  paper.disk(x,y,.051,r.b(.068,.144),.108,r.pick(spines),M.MATTE,7)
 }
 q.box(0,1.016,.112,2.228,.054,.118,amber,M.PLANK)
 q.box(.581,1.055,.115,.211,.022,.032,cream,M.MATTE)
}
function vase(b,l,r){
 b.pole(0,0,0,.178,.097,0xbd6e45,M.CUT_STONE,.133,7)
 for(let i=0;i<(l?4:2);i++){
  let x=.131*Math.cos(i*2.571),z=.083*Math.sin(i*2.571)
  b.sub(0,0,i*.926).ball(x,.223+r.b(.061,.137),z,.104,i%2?0x6c7f41:0x627240,M.MATTE,.161,.091,4)
 }
}
// Both wings have raised sills above a short flight from the yard.
// The solid central core blocks a direct view between opposite windows.
export function room(f,l,w,d,b,t,study,seed){
 const r=rng(seed),D=study?2.959:2.694,H=study?2.473:2.528
 const q=f.sub(0,0,0,b),h=t-b
 q.box(0,-.039,0,w-.101,.083,d-.088,0xa5845e,M.PLANK,16)
 q.box(0,h+.04,0,w-.092,.081,d-.101,0xd4b990,M.STUCCO,32)
 q.box(0,h*.5,0,w-2*D,h,d-2*H,study?0xc49977:0xceb28a,M.STUCCO,15)
 const top=b>.9
 for(let j=0;j<4;j++){
  const side=j%2,a=q.sub(0,0,j*pi/2),width=side?d:w
  const z=(side?w:d)*.5-(side?D:H),v=a.sub(0,z)
  const x=study?.159:3.142
  const lamp=v.sub(0,1.193)
  for(let s of [-1,1])lamp.box((width*.214)*s,h-.055,0,1.317,.081,.32,0xffebb7,M.GLOW)
  if(study&&side)board(v.sub(.981,.004),l,r)
  else if(!top)board(v.sub(-.351,.007),l,r)
  if(top&&side){
   const b=v.sub(-.712,.021)
   b.front(0,1.294,.043,2.89,1.437,0xceb692,M.MATTE)
   for(let i=0;i<6;i++)b.front((i-2.5)*.459,1.313,.054,.388,.647,spines[(i+j)%8],M.MATTE)
  }
  if(top&&!side)continue
  const n=study&&side?2:width>18?3:1
  const u=width>18?-5.483:study&&side?-2.528:1.63
  for(let i=0;i<n;i++)books(v.sub(u+i*1.436,.158),l,r,1.381)
  vase(v.sub(u,.358,0,1.462),l,r)
  if(side||width>18){
   for(const s of [-1,1])worktable(v.sub(s*width*.235,1.34,.108*s),l,study)
  }else if(study)worktable(v.sub(x,1.213,.047),l,study)
 }
}
// Each cut is [centre, width, sill, head, shade length, doorway label].
// Upper sashes have a transom. The metal frame shades the blind edge.
function cut(q,l,w,a,b,h,name){
 const y=(a+b)*.5,H=b-a
 if(name){
  glazing(q,0,w,a,b,1,cream,l,.011,0,.091,.218)
  q.box(0,b-.119,.048,w-.023,.302,.103,0x7e4c36,M.PLANK)
  q.box(0,a+.111,.079,w-.035,.238,.084,amber,M.PLANK)
  // The brass pull stands clear of the glass and of the wooden rail.
  q.box(0,a+1.013,.056,w-.062,.147,.086,0x8b5037,M.PLANK)
  for(let i of [-1,1])q.box(i*(w*.5-.066),y,.064,.098,H-.278,.091,0x824d36,M.PLANK)
  const pull=q.sub(.284*w,.043,0,a+1.034)
  pull.box(0,0,.021,.081,.753,.037,0x62503b,M.METAL)
  pull.pole(0,.203,-.331,.662,.029,0xd5b16c,M.METAL,.029,l===2?10:6)
  for(let y of [-.299,.299])pull.pipe([0,y,.025],[0,y,.204],.021,0xc5a073,M.METAL,.024,6)
  if(l){
   pull.disk(0,-.184,.044,.027,.032,0xcfb077,M.CHROME,7)
   sign(q,0,b-.121,.112,name==='456'?.539:w*.887,.112,name,0xffefc3,'Serif',658)
  }
  return
 }
 glazing(q,0,w,a,b,3,cream,l,-.042,a>3?y:0,.053,.153)
 for(let s of [-1,1])q.box(w*.5*s,y,-.067,.079,H+.051,.214,cream,M.METAL)
 q.box(0,a-.013,.049,w+.116,.069,.249,0xe7d6b7,M.LIMESTONE)
 const cloth=a>3?0xbeac89:0xd4c4a4
 q.box(0,b-h*.5,-.167,w-.059,h,.036,cloth,M.FABRIC,13)
 q.box(0,b-h,-.157,w-.056,.037,.054,0xb3a088,M.METAL,31)
 if(l===2)q.box(.44*w,b-h*.579-.151,-.121,.009,h+.162,.009,0xbfaa8c,M.MATTE)
}
export function elevate(q,l,x,X,a,b,c,cuts){
 const fill=(x,X,u,v)=>{
  if(X-x>.001&&v-u>.001)q.front((x+X)*.5,(u+v)*.5,0,X-x,v-u,c,M.STUCCO)
 }
 let prev=x
 for(let [u,w,s,t,d,name]of cuts){
  const lo=u-w*.5,hi=u+w*.5
  fill(prev,lo,a,b)
  fill(lo,hi,a,s)
  fill(lo,hi,t,b)
  cut(q.sub(u,0),l,w,s,t,d,name)
  prev=hi
 }
 fill(prev,X,a,b)
}
