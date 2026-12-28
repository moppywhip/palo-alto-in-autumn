// A tall café, followed by a narrower picture gallery under the low
// ceiling, and a separate wine room behind its own folded storefront.
import {M,pi,sin,cos,ceil,rng,tint} from './palette.js'
import {door} from './millwork.js'
import {bush} from './garden.js'
import {stock,tasting} from './venetiaWine.js'
import {sign} from './atlas.js'
import {at417,coffee,wine,cafeBack,rearWall,shelf,orbs,overBar,wineBar} from './venetiaPlan.js'
import {rooflight,ridgeY,skylights} from './plymire.js'
import {cafeCounter,orchid,redLamp} from './venetiaCounter.js'
import {lithograph,priceBoard} from './venetiaPrints.js'
import {furniture,wineglass} from './venetiaSeats.js'
import {pavement,venetiaFront} from './venetiaFront.js'

const amber=0xf4b964,cream=0xf5dfb8,oak=0x9e5531,cedar=0x803a1e,warm=0xffd08a
const umber=0x542619,black=0x242528,brass=0xae7a3d,red=0xae2723
const metal=M.METAL,chrome=M.CHROME,wood=M.MAPLE,plaster=M.STUCCO,leather=M.VINYL
function floor(f,l,w,d,c){
 const D=d+.093
 f.flat(0,-.005,-D*.5+.071,2*w,D,c,M.PLANK)
 f.flat(0,.001,-.063,2*w,.205,0xad9080,M.STONE)
 if(l!==2)return
 const R=rng(f.x),p=.231,N=ceil(w*2/p)
 for(let i=0;i<N;i++){
  const x=((i+.5)/N-.5)*2*w
  let start=.163,end=R.b(.432,1.61)
  for(let j=0;j<23&&start<d;j++){
   end=Math.min(end,d)
   f.flat(x,0,-(start+end)/2,2*w/N-.004,end-start-.004,tint(c,R.b(.912,1.127)),wood,[R()*.41,R()*.81,.452,.1+(end-start)/1.276])
   start=end
   end+=R.b(1.319,1.846)
  }
 }
}
function lid(f,x,w,y,a,d,c=cream){
 if(d-a<=.001)return
 f.box(x,y+.021,-(a+d)*.5,w,.042,d-a,c,plaster,32)
}
function sidewall(f,x,y,toward,d,D,c=amber){
 const q=f.sub(x,-(d+D)*.5,toward*pi/2)
 q.front(0,y*.5,0,D-d,y,c,plaster)
 q.box(0,.082,.023,D-d,.164,.054,tint(c,.62),wood,29)
}
function ceiling(f,t,l,w){
 const h=t.ceiling-t.y,a=t===coffee,[x,S]=skylights[a?1:2],u=x-t.x,W=S+.633,d=11.47
 const D=a?12.713:t.depth
 lid(f,0,2*w,h,0,d-.91)
 lid(f,0,2*w,h,d+.91,D)
 for(let s of [-1,1]){
  const v=u+s*W*.5
  lid(f,(s*w+v)*.5,w-v*s,h,d-.91,d+.91)
 }
 rooflight(f,u,h,d,S,ridgeY(d)-t.y+.132,l)
 if(a){
  const q=f.sub((-w+rearWall)*.5,0)
  lid(q,0,w+rearWall,2.977,D,t.depth)
  q.front(0,(h+2.977)*.5,-D,w+rearWall,h-2.977,tint(amber,.936),plaster)
  // A cream vertical bridge over the front windows gives way to the
  // high pendant zone. The rear gallery has two black spotlight tracks.
  const k=6.178
  lid(f,0,2*w,k,.193,1.701)
  f.sub(0,-1.701,pi).front(0,(h+k)*.5,0,2*w,h-k,cream,plaster)
  for(let s of [-1,1]){
   const x=s<0?-2.002:-.032
   f.box(x,2.933,-16.474,.054,.069,7.42,black,metal)
   for(let j=0;j<8;j++){
    const d=13.18+j*.927
    f.pole(x,-d,2.789,.163,.029,black,metal,.021,6)
    f.pipe([x,2.82,-d],[x+s*.126,2.702,-d],.046,black,metal,.049,7)
    f.pipe([x+s*.126,2.702,-d],[x+s*.14,2.688,-d],.046,0xffedc3,M.GLOW,.042,7)
   }
  }
 }
}
function ballLight(q,l,d,h){
 const brass=0xd49c43
 q.pole(0,0,0,h,.007,black,metal,.007,5)
 q.pole(0,0,h-.051,.054,.082,brass,metal,.073,7)
 q.ball(0,0,0,.086,brass,chrome,.085,.086,7)
 // Clusters of two small bulbs on forking brass twigs give the open
 // pendant its airy spherical outline. Seeded positions never flicker.
 const R=rng(q.z),rows=l===2?48:16
 for(let j=0;j<rows;j++){
  const z=(j+.5)*2/rows-1,r=Math.sqrt(1-z*z),a=j*2.3997
  const p=[r*cos(a),z,r*sin(a)],u=d*R.b(.721,.831)
  q.pipe([0,0,0],p.map(x=>x*u),.0046,brass,metal,.003,4,false)
  for(let m of [-1,1]){
   const v=p.map(x=>x*d*R.b(.881,1.094))
   v[2]+=.028*m;v[0]+=.032*m
   if(l===2)q.pipe(p.map(x=>x*u),v,.004,brass,metal,.0039,4,false)
   q.ball(...v,l===2?.019:.026,0xffe5a1,M.GLOW,.022,.02,4)
  }
 }
}
function hatch(f,x,side){
 const q=f.sub(x,-8.685,side*pi/2)
 // The kitchen pass is high enough for plates but never a walk route.
 for(let [y,h]of [[.565,1.13],[4.443,4.8]])q.front(0,y,0,1.227,h,amber,plaster)
 q.box(0,1.129,.032,1.394,.061,.294,oak,wood)
 q.box(0,2.018,.052,1.366,.061,.172,oak,wood)
 for(let s of [-1,1])q.box(s*.61,1.561,.043,.062,.96,.188,oak,wood)
}
function shell(b,l){
 for(let t of [coffee,wine]){
  const f=at417(b,t),w=t.half-.143,h=t.ceiling-t.y
  floor(f,l,w+.028,t.depth,t===coffee?0xc2a78a:0xad7e58)
  ceiling(f,t,l,w)
  const s=t===coffee?1:-1
  sidewall(f,-s*w,h,-s,.112,t.depth)
  sidewall(f,s*w,h,s,.121,8.071)
  sidewall(f,s*w,h,s,9.297,t===coffee?cafeBack:t.depth)
  hatch(f,s*w,s)
  if(t===coffee){
   f.front((w+rearWall)/2,h*.5,-cafeBack,w-rearWall,h,amber,plaster)
   sidewall(f,rearWall,h,1,cafeBack,12.734)
   sidewall(f,rearWall,2.986,1,12.734,t.depth)
   f.front((rearWall-w)/2,1.493,-t.depth,w+rearWall,2.986,0xdab27d,plaster)
   for(let [x,d,y]of orbs)ballLight(f.sub(x,-d,0,y),l,.354,h-y)
   for(let [x,d,D]of [[.621,1.825,12.548],[2.292,1.815,11.671]]){
    f.box(x,4.294,-(D+d)*.5,.044,.049,D-d,0xffeabf,M.GLOW)
    for(let v of [d+.25,(d+D)*.5,D-.25])f.pole(x,-v,4.317,h-4.308,.006,0xb2a28c,metal,.006,4)
   }
  }else{
   f.front(0,h*.5,-t.depth,w*2,h,0xb27042,plaster)
   ballLight(f.sub(0,-1.898,0,3.569),l,.369,h-3.569)
   ballLight(f.sub(-.077,-13.372,0,2.916),l,.301,h-2.913)
  }
 }
}
function bench(f,d,D){
 const q=f.sub(-2.517,-(d+D)*.5,-pi/2),w=D-d
 q.box(0,.197,0,w,.373,.444,umber,wood,15)
 q.box(0,.396,0,w+.018,.131,.469,red,leather)
 q.box(0,.451,.234,w-.064,.015,.017,0xc34028,leather)
 for(let i=-1;i<=1;i++){
  q.box(w*i/3,.392,.237,.008,.094,.009,0x63201a,leather)
  q.box(w*i/3,.465,.012,.008,.004,.425,0x7e271b,leather)
 }
}
function indoorPlant(q,l){
 q.pole(0,0,-.003,.402,.142,0x9f4f2d,M.STONE,.202,9)
 q.pole(0,0,.349,.081,.222,0xbd653d,M.STONE,.216,10)
 q.pole(0,0,.423,.007,.189,0x3d2818,M.SOIL,.189,8)
 let r=rng(q.x)
 for(let i=0;i<4;i++){
  const x=r.b(-.105,.122),z=r.b(-.094,.074)
  q.pipe([0,.367,0],[x,1.246,z],.013,0x574735,M.PLANK,.008,5)
  bush(q,x,.674+.12*i,z,.221,.466,i%2?0x345125:0x4c6b37,r,l)
 }
}
function gallery(b,l){
 const f=at417(b)
 const left=f.sub(-2.697,0,-pi/2)
 for(let [i,d]of [4.137,6.485,8.854,10.591].entries()){
  lithograph(left,d,1.929,.011,i===0?1.223:1.081,1.539,i)
  redLamp(left.sub(d,.015,0,3.102),l)
 }
 for(let [i,d]of [13.326,14.768,16.192,17.633,19.061].entries()){
  lithograph(left,d,1.836,.022,.891,1.272,i+4)
  lithograph(f.sub(.676,0,pi/2),-d,1.909,.009,.761,1.032,i+9)
 }
 bench(f,4.016,9.33)
 bench(f,12.038,19.592)
 indoorPlant(f.sub(-2.411,-11.363),l)
 indoorPlant(f.sub(-2.468,-9.905),l)
 f.box(.471,1.01,-16.138,.474,.078,7.714,oak,wood)
 for(let j=0;j<6;j++){
  const d=12.726+j*1.376
  f.box(.437,.474,-d,.061,.97,.061,black,metal)
  f.beam([.481,.763,-d],[.664,.457,-d],.033,.026,black,metal)
 }
 f.box(.388,.896,-13.939,.031,.091,.194,cream,metal)
 f.box(.388,.896,-17.804,.031,.091,.194,cream,metal)
 const back=f.sub(-1.328,-20.329)
 door(back,0,0,1.054,2.155,0x9f785c,l,'',false,41,false,1.921)
 if(l)sign(back,0,1.591,.091,.41,.097,'PRIVATE',cream,'Sans',600,5)
}

const bottles=[0x231e19,0x263120,0x5f421f,0x1c3028,0x351a16,0x6c7b32]
function bottle(q,l,i,h=.311,detailed=true){
 const r=.04+.004*sin(i*3.57),c=bottles[i%6],H=h*(i%2?.594:.664),n=l===2?7:5
 const cap=[0x7c1715,0x201920,0xb19847,0x63523c][i%4]
 q.pole(0,0,0,H,r,c,chrome,r,n,false)
 q.pole(0,0,H,.045,r,c,chrome,.014,n,false)
 q.pole(0,0,H+.045,h-H-.053,.014,c,chrome,.014,n,false)
 q.pole(0,0,h-.047,.048,.015,cap,metal,.019,n)
 stock(q,l,i,h,r,detailed)
 if(l===2){
  q.pipe([-.026,.006,r*.74],[-.027,H+.005,r*.76],.002,tint(c,2.414),M.GLOW,.002,4)
 }
}
function cabinet(f,l,x,y,z,w,rows,sections,k){
 const q=f.sub(x,z,0,y),R=rng(k),h=rows*.407
 q.box(0,h*.5,-.029,w,h,.101,0x462b20,wood)
 q.box(0,h+.016,.121,w+.047,.073,.358,oak,wood)
 q.box(0,.036,.154,w+.026,.078,.327,cedar,wood)
 for(let i=0;i<=sections;i++){
  const u=(i/sections-.5)*w
  q.box(u,h*.5,.157,.051,h,.308,umber,wood,15)
 }
 if(!l)return
 for(let j=0;j<rows;j++){
  const y=.082+j*.407
  if(j)q.box(0,y-.031,.146,w-.047,.04,.322,oak,wood,51)
  q.front(0,y+.278,.027,w-.062,.023,0xffb360,M.GLOW)
  for(let i=0;i<sections;i++){
   const S=w/sections,n=l===2?Math.floor((S-.12)/.135):3
   const style=R.pick([1,2,3,4,6,7,10,11,14,15,16,23])
   for(let k=0;k<n;k++){
    let u=((i+.5)/sections-.5)*w+(k-(n-1)/2)*(S-.133)/n
    if(k&&R()<.17)continue
    bottle(q.sub(u,.163+R.b(-.03,.1),R.b(-.233,.297),y-.011),l,k%5?style:style+2,.299+R.b(-.029,.022),j>0&&j<5)
   }
  }
 }
}
function cellar(b,l){
 const f=at417(b,wine)
 const wall=f.sub(-2.141,0,-pi/2),dark=0x481c18,oak=0x8c4425
 const w=wineBar.end-wineBar.start,d=(wineBar.end+wineBar.start)/2
 const q=f.sub(wineBar.x,-d,-pi/2)
 q.box(0,.481,-.329,w,.961,.616,dark,wood,15)
 q.box(0,.991,-.298,w+.051,.118,.714,oak,wood)
 q.box(0,1.013,.049,w-.071,.018,.036,brass,metal)
 q.pipe([-w*.5,.236,.138],[w*.5,.236,.138],.017,brass,chrome,.017,8)
 for(let j=0;j<=9;j++){
  const x=(j/9-.5)*(w-.076)
  q.box(x,.515,.016,.046,.809,.098,0x6d301d,wood)
  if(l)q.pipe([x,.236,0],[x,.236,.144],.013,brass,chrome,.013,6)
 }
 for(let x of [-1.71,.134,2.441])if(l)bottle(q.sub(x,-.24,.178,shelf),l,5+Math.floor(2*x))
 const n=f.sub(-1.973,-7.116,-pi/2)
 n.box(0,.466,0,7.978,.944,.388,oak,wood,29)
 n.box(0,.958,.017,8.128,.071,.474,0xc9a875,M.STONE)
 cabinet(wall,l,5.588,1.009,.044,4.836,4,5,18)
 cabinet(wall,l,10.261,1.004,.028,1.602,4,2,8)
 cabinet(wall,l,1.952,.063,.021,1.672,5,2,11)
 cabinet(wall,l,13.253,.071,.022,3.368,6,3,9)
 cabinet(f,l,-.089,.076,-15.257,3.491,7,4,3)
 const right=f.sub(2.146,0,pi/2)
 cabinet(right,l,-13.052,.073,.013,3.727,6,4,14)
 priceBoard(right,-3.201,1.624,.017,.769,1.143,true)
 for(let [j,d]of [4.728,7.412,10.116].entries()){
  lithograph(right,-d,1.751,.028,1.106,1.518,13+j)
  redLamp(right.sub(-d,.024,0,2.921),l)
 }
 for(let d of overBar){
  f.pole(-.519,-d,2.684,3.841,.011,0x352620,metal,.007,5)
  f.pole(-.519,-d,2.563,.191,.087,brass,metal,.033,7)
  f.pole(-.519,-d,2.471,.164,.187,0x944223,M.GLASS,.102,11)
  f.pole(-.519,-d,2.469,.027,.177,0xffb953,M.GLOW,.131,10)
  f.ball(-.519,2.501,-d,.079,warm,M.GLOW,.091,.079,7)
 }
 if(!l)return
 // Horizontal bottle cubbies, facing into the room beneath the menu.
 right.box(-2.726,.488,.073,2.123,.899,.237,umber,wood)
 for(let j=0;j<3;j++){
  const y=.258+.212*j
  for(let i=0;i<12;i++){
   const x=-3.652+.168*i
   right.disk(x,y,.193,.07,.07,0x1a1314,0,9)
   if((i+j*11)%7===2)continue
   right.pipe([x,y,.192],[x,y,.225],.045,0x313222,chrome,.024,7)
   right.pipe([x,y,.22],[x,y,.297],.019,(j+i)%3?0x811d18:0x947034,metal,.02,7)
  }
 }
 for(let j=0;j<5;j++){
  const v=f.sub(-.613,-6.116-j*.149,pi/2,shelf)
  wineglass(v,l,j%2>0)
 }
 orchid(f.sub(-1.968,-10.28,0,.991),l)
 indoorPlant(f.sub(1.927,-.966),l)
 tasting(f,l,q)
}
export function venetia(b,l){
 venetiaFront(b,l)
 pavement(b,l)
 if(l){
  shell(b,l)
  gallery(b,l)
  cafeCounter(b,l)
  cellar(b,l)
  furniture(b,l)
  const s=at417(b).sub(-2.665,-2.993,-pi/2)
  cabinet(s,l,0,.054,.009,1.509,3,2,4)
 }else{
  for(let t of [coffee,wine])at417(b,t).front(0,1.409,-.24,t.half*2,2.842,0x59371e,M.GLASS)
 }
}
