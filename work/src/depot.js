// The two streamlined depot wings flank a walk-through public arcade.
// Measurements follow the roof and the two passenger platform outlines.
import {Frame,segment} from './mesh.js'
import {M,pi,TAU,sin,cos,abs,rng,tint,cream,coal} from './palette.js'
import {bench,bin,hoop,lantern} from './props.js'
import {sign,textFit,pic} from './atlas.js'
import {trackX} from './track.js'
const ochre=0xdfbd82,lip=0xefdbac,teak=0x784a2e,letter=0x562f24,caramel=0xba8052,brass=0xb29973,blue=0x67928f
const iron=0x404544,alloy=0x989894,red=0xc4202e,silver=0xd5d2c9
const base=(b)=>new Frame(b,-240,-87.63,-pi/2,.459)
const wings=[[-16.982,29.69],[21.51,24.849]]
export function depotWalls(g){
 let q=base(null)
 for(let [p,w] of wings)g.rect(q,p,0,w,7.668,.104)
 for(let i=0;i<11;i++)g.post(q,-30.004+5.836*i,7.417,.22)
 for(let i=0;i<4;i++)g.post(q,-30.23+i*11.376,-5.318,.123)
}
function clock(q,x,y,z){
 q.disk(x,y,z,.808,.808,letter,M.METAL,36)
 q.disk(x,y,z+.016,.728,.728,lip,M.MATTE,36)
 for(let j=0;j<12;j++){
  const a=pi*j/6
  q.beam([x+.579*sin(a),y+.579*cos(a),z+.026],[x+.701*sin(a),y+.701*cos(a),z+.026],.041,.029,letter)
 }
 for(let [a,r]of [[1.948,.428],[-1.405,.551]]){
  q.beam([x-.086*sin(a),y-.086*cos(a),z+.039],[x+r*sin(a),y+r*cos(a),z+.039],.051,.026,letter)
 }
 q.disk(x,y,z+.073,.065,.066,red,M.METAL)
}
// Small individual glass blocks, with light moving across their bevels.
function blockWindow(q,x,w,l){
 q.box(x,1.896,.03,w,2.254,.128,teak)
 q.front(x,1.903,.103,w-.093,2.103,blue,M.GLASS)
 const n=Math.round(w/.251)
 if(l<2)return
 for(let j=0;j<n;j++){
  let X=x+(j+.5-n/2)*(w-.121)/n
  q.front(X,1.888,.124,.013,2.103,0xe1ddc5)
  for(let t=0;t<9;t++){
   const h=.961+t*.233
   q.front(X+.023,h+.083,.126,.149,.019,0xbfc9b4)
   q.front(X-.067,h,.126,.018,.176,0x94aaa8)
  }
 }
 for(let k=0;k<10;k++)q.front(x,.845+.233*k,.127,w-.093,.025,0xb9b59c,M.METAL)
 q.box(x,.797,.093,w+.218,.082,.27,lip,M.STONE)
}
function wing(q,w,l,k){
 q.box(0,2.2,0,w,4.43,7.659,ochre,M.STUCCO)
 q.box(0,4.44,0,w+.094,.257,7.733,lip,M.STUCCO)
 q.box(0,.201,0,w+.038,.417,7.694,caramel,M.TILE)
 for(let d of [-1,1]){
  let side=q.sub(0,3.842*d,d<0?pi:0)
  for(let h of [3.594,3.74,3.888,4.036])side.box(0,h,.012,w+.112,.067,.111,teak,M.STUCCO)
  const n=k?7:9
  for(let j=0;j<n;j++){
   const x=(j-(n-1)/2)*(w-1.551)/n
   if(j===0||j===n-1||k&&j===4){
    side.disk(x,2.067,.045,.568,.568,teak,M.METAL,24)
    side.disk(x,2.067,.063,.491,.491,0x8eb9b8,M.GLASS,24)
    side.disk(x,2.067,.071,.431,.431,0x59726b,M.GLASS,24)
   }else if(abs(j-(n-1)/2)<.5||k&&j===1){
    side.box(x,1.43,.059,2.563,2.84,.161,letter,M.PLANK)
    for(let v of [-1,1]){
     const u=x+.604*v
     side.front(u,1.446,.147,1.103,2.683,0x436566,M.GLASS)
     if(l){
      side.box(u,2.504,.177,1.153,.048,.048,brass,M.METAL)
      side.box(u,.329,.169,1.119,.316,.032,brass,M.METAL)
      side.box(u-.36*v,1.06,.252,.042,.581,.093,brass,M.METAL)
     }
    }
    sign(side,x,3.041,.173,1.901,.199,k?'BAGGAGE':'WAITING ROOM',letter,'Narrow',580,13)
   }else blockWindow(side,x,2.427,l)
  }
  let cap=q.sub(w*.5*d,0,-d*pi*.5)
  cap.box(0,2.1,.025,3.446,4.27,.271,caramel,M.STUCCO)
  if(l)clock(cap,0,3.165,.194)
  for(let s of [-1,1]){
   cap.disk(2.703*s,2.086,.049,.596,.596,letter)
   cap.disk(2.703*s,2.086,.062,.497,.497,0x709693,M.GLASS)
  }
  sign(cap,0,1.55,.181,3.282,.484,'PALO ALTO',lip,'Narrow',690,9)
 }
}
export function depot(b,lev){
 const q=base(b)
 q.box(-.24,-.191,.69,69.124,.374,16.727,0xc3b49b,M.CONCRETE)
 for(let j=0;j<wings.length;j++){let [p,w]=wings[j];wing(q.sub(p,0),w,lev,j)}
 // Platform marquee, the flat street-side canopy and the rounded end caps.
 for(let [x,z,w,d] of [[0,5.831,54.711,5.942],[-12.46,-4.103,38.316,4.789],[3.317,-.682,12.073,8.148]]){
  for(let [h,H,C]of [[3.29,.265,lip],[3.446,.12,teak],[3.517,.063,ochre]]){
   q.box(x,h,z,w,H,d,C,M.STUCCO)
   for(let s of [-1,1])q.pole(x+s*w/2,z,h-H*.5,H,d*.5,C,M.STUCCO,d*.5,lev===2?30:13)
  }
 }
 for(let i=0;i<11;i++){
  let x=-30.004+5.836*i
  q.pole(x,7.417,-.14,3.341,.215,ochre,M.STUCCO,.216,14)
  q.pole(x,7.417,-.04,.36,.251,caramel,M.STONE,.251,14)
  q.pole(x,7.417,2.977,.212,.23,teak,M.STONE,.409,14)
  if(i<4)q.pole(-30.23+i*11.376,-5.318,-.3,3.486,.153,ochre,M.STUCCO,.155,13)
  if(lev)q.box(x+2.74,3.144,6.861,1.331,.053,.171,0xffefb3,M.GLOW)
 }
 for(let [x,z,a,W]of [[-16.764,3.263,0,20.31],[-16.764,-3.752,pi,20.31],[15.056,3.263,0,13.773]]){
  const f=q.sub(x,z,a)
  f.box(0,5.021,0,W,1.819,1.029,ochre,M.STUCCO)
  f.box(0,5.961,0,W+.151,.186,1.221,lip,M.STUCCO)
  for(let h of [4.308,4.431,5.664,5.784])f.front(0,h,.529,W,.062,teak)
  sign(f,0,5.063,.534,10.23,1.108,'PALO ALTO',letter,'Narrow',640,26,false,true)
  if(lev)for(let s of [-1,1]){
   let p=s*(W/2-.952)
   f.disk(p,5.044,.536,.414,.414,teak,M.METAL)
   f.disk(p,5.044,.541,.333,.333,blue,M.GLASS)
  }
 }
 for(let u of [-19,14.822]){
  let f=q.sub(u,5.671)
  bench(f,2.18,lev)
 }
}
function shelter(f,l,n){
 f.box(0,3.287,0,n,.231,3.158,lip,M.STUCCO)
 for(let d of [-1,1]){
  f.box(0,3.231,d*1.587,n+.044,.072,.062,teak)
  f.box(0,3.409,d*1.537,n+.072,.062,.094,caramel)
 }
 const span=n>19?4:2
 for(let j=0;j<=span;j++){
  let x=(n-1.202)*(j/span-.5)
  f.pole(x,-.521,0,3.191,.149,ochre,M.STUCCO,.149,11)
  f.pole(x,-.521,2.911,.236,.151,caramel,M.METAL,.244,9)
  f.pole(x,-.521,0,.262,.196,caramel,M.STUCCO)
  if(j===span||!l)continue
  const c=x+.5*(n-1.202)/span
  f.box(c,3.103,0,1.44,.091,.19,0xffe1af,M.GLOW)
  if(j===1||j===0)bench(f.sub(c,.051),2.944,l,0x8d6b53)
 }
}
function stationBoard(f,d,l){
 let white=0xfaf9f3
 for(let x of [-1.609,1.609])f.pole(x,0,0,2.653,.047,alloy,M.METAL)
 f.box(0,2.209,0,3.546,.961,.116,0x393c3e,M.METAL)
 for(let v of [0,pi]){
  let side=f.sub(0,0,v)
  side.front(0,2.247,.063,3.521,.821,white)
  side.front(0,1.856,.067,3.523,.127,red)
  side.disk(-1.281,2.246,.069,.281,.281,red,M.MATTE,25)
  sign(side,-1.281,2.246,.084,.766,.195,'Caltrain',0x201e19,'Sans',720,-3)
  sign(side,.357,2.264,.074,2.462,.487,'Palo Alto',0x202025,'Sans',670,0,false,true)
 }
 if(!l)return
 f.box(0,1.47,0,3.23,.396,.116,0x21262a)
 for(let side of [f,f.sub(0,0,pi)])sign(side,0,1.47,.068,2.997,.216,d>0?'SOUTHBOUND   •   SAN JOSE':'NORTHBOUND   •   SAN FRANCISCO',0xfbd281,'Narrow',660,4,true)
}
function ticket(f,l){
 f.box(0,1.034,0,1.034,2.077,.51,alloy,M.METAL)
 f.box(0,1.951,.032,1.23,.311,.562,red,M.METAL)
 f.box(0,.971,.246,.918,1.58,.056,0x474e55,M.METAL)
 if(!l)return
 sign(f,0,1.954,.329,1.179,.229,'TICKETS',0xfff6e9,'Narrow',623,9)
 f.front(-.115,1.334,.283,.469,.389,0xafdae1,M.LIT,pic('ticketmachine',118,95,(c,w,h)=>{
  c.fillStyle='#46819a';c.fillRect(0,0,w,h)
  textFit(c,'PALO ALTO',59,16,86,12)
  for(let j=0;j<3;j++){c.fillStyle='#9fd3d8';c.fillRect(9,31+j*18,99,12)}
 }))
 f.box(-.112,.581,.281,.611,.253,.081,0x252927,M.METAL)
 f.box(-.115,.654,.317,.528,.032,.052,brass,M.METAL)
 f.box(.287,1.274,.292,.202,.491,.047,silver,M.METAL)
 f.box(.286,1.396,.324,.139,.058,.038,0x1c232a,M.METAL)
 for(let j=0;j<4;j++)f.box(-.256+j*.104,1.001,.293,.077,.053,.04,j===3?0x3b9969:0xe1decc)
}
function platformProps(b,[x,z,d,type,n],l){
 const f=new Frame(b,x,z,-d*pi/2,.459)
 if(type===0)stationBoard(f,d,l)
 if(type===1)shelter(f,l,n)
 if(type===2)ticket(f,l)
 if(type===3)lantern(f,l,false,4.658)
 if(type===4)bin(f,l)
 if(type===5)hoop(f,l,n)
}
export function station(world,insert){
 let g=world.nav
 const item=(x,z,d,t,n)=>{
  let f=new Frame(null,x,z,-d*pi/2)
  insert(x,z,platformProps,[x,z,d,t,n],n&&t===1?n*.531:2)
  if(t===0)for(let a of [-1.609,1.609])g.post(f,a,0,.047)
  if(t===1){
   let span=n>19?4:2
   for(let j=0;j<=span;j++)g.post(f,(n-1.202)*(j/span-.5),-.521,.149)
   for(let j of [0,1])g.rect(f,(n-1.202)*((j+.5)/span-.5),.03,2.943,.591)
   world.light.add(x,z,7,.66)
  }
  if(t===2)g.rect(f,0,0,1.04,.612)
  if(t===3){g.disc(x,z,.143);world.light.add(x,z,6,.71)}
  if(t===4)g.disc(x,z,.341)
  if(t===5)g.rect(f,0,0,1.745,.433)
 }
 for(let d of [-1,1]){
  const off=(z,r)=>trackX(z,d)-d*r
  for(let z of [-132.17,-67.41,-20.619,16.51,66.419])item(off(z,5.888),z,d,0)
  for(let z of [-138.48,-122.31,-92.413,-52.61,-14.831,12.714,51.216,62.61,77.19])item(off(z,5.592),z,d,3)
  for(let z of [-41.81,53.64])item(off(z,6.082),z,d,4)
  for(let z of [-27.67,56.41])item(off(z,5.671),z,d,2)
 }
 for(let [x,z,d,n] of [[-204.916,-111,-1,11.948],[-204.896,-39.188,-1,23.43],[-204.971,35.32,-1,23.922],[-230.1,35,1,23.921],[-232.091,-39.127,1,23.767]])item(x,z,d,1,n)
 for(let i=0;i<7;i++)item(-230.571,-17.552-i*1.247,1,5,[0x6d706e,0,0xa35b49,0xffdeb6,0,0,0x2a556a][i])
 for(let z=-112;z< -48;z+=11.6)world.light.add(-232,z,7.163,.8)
}
