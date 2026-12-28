// The north end of Middlefield Road at Willow and Woodland. Adjoining
// parking aprons have separate access and grades and share a hedge.
import {M,pi,rng,tint,round} from './palette.js'
import {sign} from './atlas.js'
import {middlefield,bays,cars} from './willowsPlan.js'
import {porch} from './willowsPorch.js'
import {bush} from './garden.js'

const metal=0x5f635f,white=0xeae5d9,glass=0x354141
const buff=0xdbd1ba,cream=0xf2e9d6,shale=0x766b62,cement=0xb2aa99
const road=0x625e56,earth=0x675036,iron=0x323d35,leaf=0x3b5a33
const origin=middlefield(null)
function stalls(f,l){
 for(let [x,z,a,d,w,wheel]of bays){
  const q=f.sub(x,z,a,.143)
  if(wheel)q.box(d*.406,.062,0,.193,.136,1.724,cement,M.CONCRETE,31)
  for(let s of [-1,1])q.flat(.012,.005+(s+1)*.0015,s*w*.5,d,.073,white,M.WHITELINE)
 }

 // Northbound one-way arrow and accessible parking hatch.
 const q=f.sub(19.722,-1.636,-pi*.5)
 q.flat(0,.153,0,1.878,.196,white,M.WHITELINE)
 f.b.tri(q.p(.668,.153,-.402),q.p(1.773,.153,0),q.p(.668,.153,.405),white,M.WHITELINE)
 for(let d of [-7.786,-1.09])f.flat(15.117,.152,d,3.373,.108,0x8ac4c4,M.WHITELINE)
 for(let u of [13.428,16.744])f.flat(u,.151,-4.434,.083,6.812,0x8ac4c4,M.WHITELINE)
 if(l){
  for(let j=0;j<7;j++)f.sub(15.26,-7.458+j*.875,-.47).flat(0,.155,0,2.437,.083,white,M.WHITELINE)
  for(let j=0;j<4;j++){
   f.flat(-10.715+j*6.419,.151,5.938,1.18,.57,0x6a6862,M.IRON)
   for(let k=-5;k<=5;k++)f.flat(-10.715+j*6.419+k*.094,.155,5.938,.051,.53,0x383735,M.IRON)
  }
 }
}
function hedge(q,w,h,l,r,c){
 q.box(0,.194,0,w,.187,.873,cement,M.CONCRETE,15)
 q.flat(0,.259,0,w,.849,earth,M.SOIL)
 for(let s of [-1,1])q.box(0,.223,s*.456,w+.023,.151,.121,0xac9178,M.BRICK,31)
 const n=round(w/.786)
 for(let i=0;i<n;i++)bush(q,((i+.5)/n-.5)*w,.212,r.b(-.065,.065),r.b(.576,.671),r.b(.826,1.108)*h,tint(c,r.b(.917,1.16)),r,l,r()>.91?0xe7c499:0)
}
function apron(b,_,l){
 const f=middlefield(b),r=rng(76.85)
 f.flat(3.552,.143,-13.1885,46.536,36.603,road,M.ROAD)
 f.flat(-33.508,.143,-31.395,27.584,13.45,road,M.ROAD)
 f.flat(-18.858,.143,-34.805,1.716,6.63,road,M.ROAD)
 f.box(0,.145,.9865,23.76,.042,4.373,0xc4bda9,M.CONCRETE,31)
 f.box(0,.154,3.126,23.798,.045,.096,0x9f9787,M.CONCRETE,31)
 for(let j=-5;j<=5;j++)f.flat(j*2.132,.169,.958,.012,4.133,shale,M.CONCRETE)
 f.flat(0,.17,1.014,23.711,.016,shale,M.CONCRETE)
 stalls(f,l)
 hedge(f.sub(-18.856,-14.697,pi*.5),27.365,1.169,l,r,0x53712c)
 hedge(f.sub(-19.1,3.067,pi*.5),3.849,.649,l,r,leaf)
 hedge(f.sub(-31.531,4.441),20.723,.628,l,r,0x606c39)
 for(let s of [-1,1]){
  f.box(s*11.798,.148,.942,.168,.066,4.405,0xa49d88,M.CONCRETE)
  for(let i=0;i<4;i++){
   const x=-18.109+i*1.861
   f.flat(x,.154,-30.528+s*.657,1.351,.052,white,M.WHITELINE)
  }
 }
 for(let x of [-8.618,8.305])f.pole(x,-31.016,.135,.924,.063,0xdbc256,M.METAL)
 for(let i=0;i<4;i++){
  const q=f.sub(11.362,-25.426+i*4.396,-pi*.5,.143)
  q.box(0,1.133,0,1.915,2.247,.959,0x787a72,M.METAL)
  q.box(0,2.284,0,2.003,.117,1.064,0xb7b7a5,M.METAL)
  for(let j=0;j<8;j++)q.box(0,.467+j*.173,.503,1.665,.074,.054,metal,M.METAL)
  q.pole(.754,0,2.22,1.426,.075,metal,M.IRON)
 }
 porch(f,l)
}
export function middlefieldSite(world,insert){
 if(!world.data.channel)return
 const q=origin.sub(-10,-15)
 insert(q.x,q.z,apron,null,45)
 world.lotCars.push(...cars)
 for(let [x,z]of [[-9.14,-.441],[0,-.556],[9.104,-.59],[12.136,-5.984],[-31.716,-3.205]]){
  const f=origin.sub(x,z)
  world.light.add(f.x,f.z,4.307,.527)
 }
}

// 90 Middlefield, immediately upstream of the market. The low hipped
// screen encloses a flat central well of rooftop equipment.
export function office90(b,_,l){
 const f=middlefield(b),q=f.sub(-33.013,-14.026)
 const W=26.12,D=22.073,r=rng(90.23)
 const h=6.246,top=7.612,F=3.548
 q.box(0,3.07,0,W-1.182,6.183,D-1.331,buff,M.STUCCO)
 for(let [i,u,v,w,a]of [[0,0,D/2,W,0],[1,0,-D/2,W,pi],[2,W/2,0,D,-pi/2],[3,-W/2,0,D,pi/2]]){
  const s=q.sub(u,v,a),n=i<2?11:10,m=(w-1.359)/n
  const local=(t,x)=>[t*(w/2+.083-x),h+(top-h)*x/F,.083-x]
  const roof=(t,x)=>s.p(...local(t,x))
  b.quad(roof(-1,0),roof(1,0),roof(1,F),roof(-1,F),0x998877,M.SHAKE)
  s.box(0,6.176,.028,w+.188,.175,.205,shale,M.METAL)
  s.box(0,6.044,-.216,w-(i>1?1.08:0),.161,.555,buff,M.STUCCO)
  s.box(0,7.605,.118-F,w-2*F+.302,.124,.242,shale,M.METAL)
  s.box(0,7.248,-F,w-2*F,.796,.154,cement,M.STUCCO)
  if(i>1){
   s.box(0,3.04,-.438,w-.008,5.92,.912,0xe2d3b5,M.STUCCO,31)
   for(let j=-2;j<=2;j++){
    const x=j*4.16
    s.front(x,5.269,.058,3.972,1.298,glass,M.WINDOW)
    s.box(x,4.596,.073,4.109,.058,.105,metal,M.IRON)
    if(l)for(let k=-2;k<=2;k++)s.box(x+k*.776,5.227,.079,.055,1.284,.052,metal,M.METAL)
    if(i===2&&j===-2)s.box(x,1.552,.068,2.736,2.824,.092,metal,M.METAL)
    else s.box(x+.086,2.286,.022,.041,4.428,.046,0xb1a081,M.METAL)
   }
  }else{
   s.box(0,.721,-.379,w-.497,1.324,.561,0xefe5cd,M.STUCCO)
   s.box(0,3.426,-.381,w-.118,1.769,.734,0xd9c9ac,M.STUCCO)
   s.box(0,3.364,-.066,w-.036,1.475,.19,0xe8dabb,M.STUCCO,31)
   for(let y of [1.277,2.598,4.356,5.879])s.box(0,y,-.23,w-.044,.114,.595,y===2.598||y===5.879?shale:cream,M.METAL)
   for(let j=0;j<n;j++){
    const x=(j+.5-.5*n)*m
    for(let k of [0,1]){
     const y=k?5.114:1.953
     s.front(x,y,-.479,m-.021,1.591,tint(glass,r.b(.58,1.004)),M.WINDOW)
     s.box(x-m*.5,y,-.4,.101,1.612,.208,iron,M.METAL)
     if(l)s.box(x,y,-.425,.037,1.55,.139,metal,M.METAL)
    }
    if(j%2===1)s.box(x-m*.5,3.408,.026,.036,1.436,.018,cement,M.METAL)
   }
   for(let x of [-w*.5+.501,w*.5-.5])s.box(x,3.077,-.365,.361,6.082,.784,buff,M.CONCRETE)
   if(!i){
    s.box(-6.378,1.403,-.268,2.365,2.519,.783,iron,M.METAL)
    for(let x of [-6.903,-5.842])s.front(x,1.489,.13,.991,2.228,glass,M.WINDOW)
    sign(s,-6.353,3.371,.052,1.378,.568,'90',iron,'Serif',600)
    s.flat(-6.382,.167,2.377,2.69,5.124,cement,M.CONCRETE)
    for(let [x,d]of [[-9.945,4.126],[3.183,16.388]])hedge(s.sub(x,.806),d,.963,l,r,0x637039)
   }
  }
  if(l)for(let j=1;j<6;j++)s.beam(local(-1,F*j/6),local(1,F*j/6),.033,.066,0x998576,M.ROOF)
 }
 q.flat(0,6.913,0,W-2*F+.166,D-2*F+.172,0xe6dbca,M.TIN)
 for(let [i,x,z]of [[0,-7.801,-5.705],[1,-6.082,4.565],[2,7.023,-5.065],[3,6.41,4.568],[4,-.07,-4.887],[5,.123,.893],[6,0,4.739]]){
  const s=q.sub(x,z)
  s.box(0,7.462,0,1.743,1.086,2.271,0xb4aba1,M.METAL,31)
  s.pole(0,.24,7.938,.149,.716,metal,M.IRON,.716,14)
  if(l)for(let j=-3;j<=3;j++)s.box(0,8.113,.24+j*.176,1.392-j*j*.056,.052,.054,0xa9a497,M.METAL,31)
 }
}
