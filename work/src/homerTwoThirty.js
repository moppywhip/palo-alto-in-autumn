// 230 and 232 Homer. The 1920s plating works linked two very different
// fronts. Rounded awnings at 230 and the flat, inset front at 232.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,tint} from './palette.js'
import {vault,openings,wall} from './eastMasonry.js'
import {glazing,entry,tracklights} from './display.js'
import {shade,barnLamp,pane} from './millwork.js'
import {chair} from './props.js'
import {sign} from './atlas.js'
import {fromHomer,laundry,press,paris,street,back,grade as F} from './homerRowPlan.js'

const chalk=0xf5f0e5,buff=0xe6ded2,clay=0xa3533d,red=0x995344,salt=0xd8cbb6,
 white=0xefe9d9,navy=0x202841,iron=0x262d30,metal=0x74736c,brass=0xd7ab58,slate=0x515859,
 walnut=0xa8643c,umber=0x704736,lamp=0xffdda3
const width=press-laundry,right=paris-press,sides=[-1,1]
const sill=.837,top=3.933,r=1.061,depth=.139,spring=2.156
function barrel(q,l){
 const w=r+.124,d=1.052,n=l?21:13
 const edge=(i,z,a=0)=>{
  const t=pi*i/n
  return q.p((w+a)*cos(t),spring+(w+a)*sin(t),z)
 }
 for(let k=0;k<n;k++){
  const c=k%2?white:navy
  q.b.quad(edge(k,0),edge(k,d),edge(k+1,d),edge(k+1,0),c,M.FABRIC)
  q.b.quad(edge(k,d),edge(k,d,.038),edge(k+1,d,.038),edge(k+1,d),c,M.FABRIC)
  if(l){
   const p=t=>[(w-.013)*cos(t*pi/n),spring+(w-.013)*sin(t*pi/n),d-.026]
   q.pipe(p(k),p(k+1),.017,iron,M.METAL,.017,5,false)
  }
 }
 for(let s of sides){
  q.pipe([s*w,spring,-.014],[s*w,spring,d],.026,iron,M.METAL)
  q.pipe([s*w,spring+.43,0],[s*w,spring,d-.079],.016,iron,M.METAL)
  q.box(s*w,spring+.234,.018,.052,.548,.059,iron,M.METAL)
 }
}
function halfRound(f,l,x){
 const q=vault(f,l,x,r*2,sill,spring,r,top,depth,chalk,M.STUCCO,salt,.058)
 glazing(q,0,r*2,sill,spring,4,iron,l,0,0,.048,.399)
 const n=l?24:12
 for(let i=0;i<n;i++){
  function p(j){return q.p(r*cos(j*pi/n),spring+r*sin(j*pi/n),0)}
  q.b.tri(q.p(0,spring,0),p(i),p(i+1),0x680000,78)
 }
 q.ring(0,spring,.029,r-.044,r-.044,.062,iron,M.METAL,n)
 for(let k=1;k<=2;k++)q.box(0,sill+(spring-sill)*k/3,.054,2*r,.038,.054,iron,M.METAL)
 if(l){
  for(let k=1;k<6;k++)q.pipe([0,spring,.046],[r*cos(k*pi/6),spring+r*sin(k*pi/6),.046],.017,iron,M.METAL,.018,5)
  q.ring(0,spring,.058,.375,.375,.039,iron,M.METAL,14)
 }
 q.box(0,(F+sill)/2,.136,r*2+.133,sill-F,.084,0x974936,M.BRICK)
 q.box(0,sill,.154,r*2+.198,.092,.178,0x9e5d44,M.BRICK)
 for(let s of sides)q.box(s*r,(spring+sill)/2,.054,.063,spring-sill,.116,iron,M.METAL)
 barrel(f.sub(x,0),l)
}
function porcelain(q,l,x,z,number){
 const face=q.sub(x,z)
 face.box(0,1.757,.036,.25,.159,.059,iron,M.METAL)
 sign(face,0,1.762,.07,.212,.088,number,chalk,'Sans',706,1)
 if(!l)return
 face.box(.049,1.212,.057,.131,.23,.08,metal,M.METAL)
 face.front(.048,1.232,.102,.089,.083,iron,M.MATTE)
 face.disk(.049,1.159,.107,.016,.016,brass,M.METAL)
}
function works(b,l){
 const f=fromHomer(b,press),u=width/2,k=1.529
 const c=.753
 for(let s of sides){
  halfRound(f,l,u+s*(u-k))
  const x=u+s*((u-k-r+c)*.5)
  wall(f,x-.5*(u-k-r-c),x+.5*(u-k-r-c),0,top,chalk)
 }
 wall(f,0,k-r,0,top,chalk)
 wall(f,width-k+r,width,0,top,chalk)
 const opening=openings(f.sub(u-c,0),2*c,0,top,chalk,M.STUCCO,[[0,2*c,F,2.617,.754]])[0]
 entry(opening,0,0,2*c-.076,2.556,iron,l,null,false,2.295,F)
 if(l)sign(opening,0,2.41,.102,.463,.115,'230',white,'Sans',614,6)
 porcelain(f,l,u-c-.176,.023,'230')
 f.box(u,3.842,.038,width,.136,.245,buff,M.STUCCO)
 f.box(u,3.93,.049,width,.112,.249,iron,M.METAL)
 shade(f,u,2.998,2.225,.038,1.023,navy,l,'','Sans',white,.403,.179)
 f.flat(u,F+.009,-.384,c*2,.744,0xbd9f7a,M.HERRINGBONE)
 for(let x of [.229,width-.183])f.pole(x,.076,.285,3.671,.062,metal,M.METAL)
}

function reds(b,l){
 const f=fromHomer(b,paris),c=right/2
 const [left,door,east]=openings(f,right,0,5.746,red,M.STUCCO,[
  [.318,c-.747,.659,2.962,.089],
  [c-.726,c+.726,F,2.956,.922],
  [c+.747,right-.319,.659,2.962,.09]
 ])
 // Twelve coloured lights interrupt the small-paned showcases.
 for(let [j,v]of [left,east].entries()){
  glazing(v,0,v.w,v.s,v.h,6,iron,l,0,0,.028,.424)
  for(let k=1;k<5;k++)v.box(0,v.s+k*(v.h-v.s)/5,.021,v.w,.031,.068,iron,M.METAL)
  v.box(0,v.s-.039,.092,v.w+.068,.088,.149,tint(red,.827),M.STUCCO)
  v.box(0,v.h+.027,.111,v.w+.046,.059,.192,iron,M.METAL)
  if(!l)continue
  const lights=j?[[1,4],[0,2],[3,1],[4,3],[5,1],[2,0]]:[[5,3],[0,1],[1,2],[3,4],[2,1],[4,0]]
  for(let [i,[x,y]]of lights.entries()){
   const col=[0x8a9076,0x9b7635,0x367477,0x9b604d,0xa08d43,0x36576c][(i+j)%6]
   v.front(((x+.5)/6-.5)*v.w,v.s+(v.h-v.s)*(y+.5)*.2,-.014,v.w/6-.022,(v.h-v.s)*.2-.023,col,M.GLASS)
  }
 }
 entry(door,0,0,door.w,2.918,iron,l,null,false,2.332,F)
 if(l){
  for(let i=1;i<4;i++)door.box((i*.25-.5)*door.w,2.609,.061,.039,.548,.041,iron,M.METAL)
  sign(door,0,2.154,.055,.413,.117,'232',white,'Sans',550,7)
 }
 f.flat(c,F+.006,-.441,door.w,.88,salt,M.TERRAZZO)
 f.box(c,2.947,-.456,1.524,.054,.913,iron,M.METAL)
 f.box(c,2.887,-.514,.206,.08,.129,lamp,M.GLOW)
 porcelain(f,l,c-.864,.029,'232')
 f.box(c,5.721,.002,right,.064,.147,0x794338,M.METAL)
 for(let x of [.32,right-.349]){
  f.box(x,5.902,-.216,.633,.649,.623,red,M.STUCCO)
  f.box(x,6.246,-.211,.688,.097,.698,tint(red,.781),M.STONE)
 }
 for(let x of [.297,right-.291]){
  f.pole(x,-.092,4.294,1.413,.043,iron,M.METAL)
  f.box(x,5.551,-.086,.216,.211,.162,tint(red,.881),M.STUCCO)
 }
 wall(new Frame(b,press,street,pi/2),0,4.911,3.882,5.746,red)
}
function offices(b,l){
 const f=fromHomer(b,paris),w=paris-laundry
 f.flat(w/2,F-.021,-5.271,w,10.51,0x907964,M.PLANK)
 f.box(w/2,1.91,-10.37,w,3.882,.148,buff,M.STUCCO)
 f.box(w/2,3.721,-5.232,w,.126,10.268,white,M.STUCCO)
 for(let x of [.14,w-.127])f.box(x,1.931,-5.221,.18,3.927,10.418,white,M.STUCCO)
 for(let d of [2.914,8.776])f.box(right,1.86,-d,.175,3.772,d>6?3.21:5.677,chalk,M.STUCCO)
 if(!l)return
 for(let a of [right/2,right+width/2]){
  for(let z of [-1.377,-4.238,-8.824])tracklights(f,a,z,3.494,5.894,4,l,iron)
  for(let s of sides)for(let z of [-2.749,-6.807]){
   const v=f.sub(a+s*1.782,z,s*pi/2,F)
   v.box(0,.752,0,2.958,.058,1.085,walnut,M.PLANK)
   for(let k of sides){
    v.box(k*1.241,.358,0,.074,.733,1.017,iron,M.METAL)
    chair(v.sub(k*.693,.897,pi+.052*k),l,slate,iron)
    chair(v.sub(k*.714,-.91,.11*k),l,umber,iron)
    if(a<right||z< -5){
     v.box(k*.691,1.138,-.114,.718,.438,.045,iron,M.METAL)
     v.box(k*.694,.871,-.123,.071,.189,.059,metal,M.METAL)
    }else v.box(k*.709,.816,.211,.213,.057,.271,salt,M.FABRIC)
   }
  }
  f.box(a,1.789,-10.191,3.884,1.721,.097,slate,M.METAL)
  f.front(a,1.792,-10.137,3.801,1.622,0xe5e7dd,M.MATTE)
 }
 for(let i=0;i<4;i++){
  const v=f.sub(4.562+i*1.838,-4.181)
  v.pole(0,0,2.492,1.171,.013,metal,M.METAL)
  v.pole(0,0,2.341,.194,.223,brass,M.METAL,.066,12)
  v.ball(0,2.342,0,.153,lamp,M.GLOW,.092,.153,8)
 }
}
function roof(b,l){
 const q=new Frame(b)
 // Front to back, the rise changes twice. The tiled apron of 230 ends
 // at a shared shallow ridge. The east half sits behind a tall parapet.
 const v=[
  [street,laundry,top,press,3.962,paris,4.361],
  [435.237,49.768,5.341,press,5.59,59.88,5.423],
  [446.611,49.768,5.321,press,5.574,59.88,5.395],
  [450.232,laundry,3.913,press,4.013,paris,4.021]
 ]
 for(let i=0;i<3;i++){
  const [z,x,y,a,h,X,Y]=v[i],[Z,u,t,e,k,U,T]=v[i+1]
  if(i){
   b.quad([x,y,z],[a,h,z],[e,k,Z],[u,t,Z],0xc6bbad,M.ROOF,[0,1,0])
  }else{
   b.quad([x,y,z],[a,h,z],[e,k,Z],[u,t,Z],clay,127,[0,.899,-.437],[0,0,width/.216,9.855])
  }
  b.quad([a,h,z],[X,Y,z],[U,T,Z],[e,k,Z],0xbeb3a3,M.ROOF,[0,1,0])
  if(i===1){
   b.quad([laundry,3.914,z],[x,y,z],[u,t,Z],[laundry,3.914,Z],0xaca398,M.ROOF,[0,1,0])
   b.quad([X,Y,z],[paris,4.118,z],[paris,4.12,Z],[U,T,Z],0xaba197,M.ROOF,[0,1,0])
  }
 }
 for(let [x,y,u,h,c]of [[laundry,3.927,49.768,5.35,clay],[paris,4.218,59.88,5.415,buff]]){
  b.tri([x,y,street],[u,h,435.237],[x,y,435.237],c,c===clay?127:M.ROOF,[0,1,0])
  b.tri([x,y,446.611],[u,h,446.611],[x,y,450.232],0xb9b0a4,M.ROOF,[0,1,0])
  q.pipe([x,y,street],[u,h,435.237],.071,c,M.TILE,.073,8)
  q.pipe([u,h,435.237],[u,h,446.611],.069,c,M.TILE,.072,8)
  q.box(x+(c===clay?.118:-.118),4.036,441.156,.149,.488,18.309,white,M.STUCCO)
 }
 if(l)for(let i=0;i<34;i++){
  const x=laundry+.147+i*.218,c=i%3?clay:red
  q.pipe([x,3.959,street-.061],[x,4.096,street+.296],.063,c,M.TILE,.084,7,false)
 }
 q.box((press+paris)/2,5.001,street+.156,right,1.434,.149,red,M.STUCCO)
 // Roof windows and the flue behind the parapet.
 for(let z of [436.283,444.282]){
  q.box(58.212,5.639,z,2.34,.486,1.574,slate,M.METAL)
  q.box(58.212,5.929,z,2.123,.176,1.403,0x9eaba9,M.GLASS)
  if(l)for(let s of sides)q.box(58.212+s*.354,6.024,z,.055,.066,1.509,metal,M.METAL)
 }
 q.pole(58.461,442.572,5.39,1.863,.318,metal,M.METAL,.309,13)
 q.pole(58.461,442.572,7.267,.155,.454,slate,M.METAL,.227,12)
 for(let [x,d]of [[51.289,back],[58.932,460.089]]){
  q.box(x,3.809,(d+450)/2,7.758,.295,d-450,0xada495,M.ROOF)
 }
}
function service(b,l){
 const a=new Frame(b,laundry,back),w=55.284-laundry
 const windows=openings(a,w,0,3.982,buff,M.STUCCO,[
  [.69,3.293,F,2.855,.16],[3.874,5.354,1.026,2.676,.151],[5.928,7.413,1.03,2.67,.144]
 ])
 for(let [j,v]of windows.entries()){
  if(j)pane(v,0,v.w,v.s,v.h,3,iron,M.WINDOW,l,0,2.175,.043,0x847f72)
  else{
   v.front(0,1.487,0,v.w,2.735,metal,M.METAL)
   if(l)for(let i=0;i<16;i++)v.box(0,.253+.164*i,.01,v.w,.034,.048,slate,M.METAL)
  }
 }
 a.box(w/2,3.902,.04,w,.207,.26,white,M.STUCCO)
 const v=new Frame(b,55.284,460.089)
 wall(v,0,3.596,0,3.918,buff)
 wall(new Frame(b,55.284,back,-pi/2),0,back-460.089,0,3.921,buff)
 wall(new Frame(b,58.88,460.089,-pi/2),0,4.697,0,3.907,buff)
 const court=new Frame(b,58.88,455.392),cw=paris-58.88
 wall(court,0,cw,0,3.944,buff)
 court.box(.928,1.302,.039,1.181,2.277,.094,slate,M.METAL)
 court.box(1.352,1.124,.146,.139,.091,.173,brass,M.CHROME)
 if(l)barnLamp(court,1.03,2.793,.025,l)
 v.box(right/2-.095,3.891,.036,7.282,.259,.194,slate,M.METAL)
 v.box(5.443,3.61,-2.391,3.606,.31,4.793,salt,M.STUCCO)
 if(l)for(let [x,z]of [[51.967,453.282],[55.91,454.2]]){
  const q=new Frame(b,x,z)
  q.box(0,4.329,0,1.569,.814,1.743,metal,M.METAL)
  q.pole(0,0,4.733,.041,.488,iron,M.METAL,.487,15)
  for(let j=0;j<5;j++)q.sub(0,0,j*pi/5).box(0,4.791,0,.977,.016,.014,metal,M.METAL)
 }
}
export function plating(b,l){
 works(b,l)
 reds(b,l)
 offices(b,l)
 service(b,l)
 roof(b,l)
}
