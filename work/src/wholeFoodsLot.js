// Parking for 774 Emerson spans three streets on the other side of
// Homer. Angled stalls, sawtooth curbs and the gap in the middle rows
// follow county orthophotography and ground returns from the lidar.
import {Frame,segment} from './mesh.js'
import {M,pi,cos,sin,abs,hypot,round,max,min,rng,tint} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {bush,tuft,greens} from './garden.js'
import {specs,paint} from './motors.js'
const white=0xf6f3e7,blue=0x397ecd,green=0x165946,iron=0x263834,metal=0xa9aba5
const charcoal=0x45473e,timber=0x353d31,cement=0xbdb8aa
const grade=.124
const bays=[],cars=[]
const R=rng(774160)
function row(x,z,angle,pitch,models,options={}){
 const {dx=0,accessible=0,pickup=0,depth=5.138,width=pitch*max(.68,abs(cos(angle)))}=options
 for(let [j,k]of models.entries()){
  const X=x+j*dx,Z=z+j*pitch
  const type=j<accessible?'accessible':j<pickup?'pickup':'regular'
  bays.push({x:X,z:Z,angle,type,w:width,d:depth,j})
  if(k===null)continue
  const model=abs(k),f=new Frame(null,X,Z,angle)
  let q=f.sub(R.b(-.173,-.029),R.b(-.064,.064),R.b(-.027,.027)+(k<0?pi:0))
  cars.push([q.x,q.z,q.a,model,R.pick(paint),grade+.003])
 }
}
// The two centre banks are offset and head in opposite directions.
// The first two spots west of the picnic shelter are marked for pickup.
row(-57.392,438.783,2.365,3.633,[2,1,6,8,null,0,1],{depth:4.866})
row(-46.383,439.382,.776,3.659,[6,2,1,8,null,0,4],{depth:4.901})
row(-41.263,437.151,pi+.776,3.659,[4,0,6,8,2,null,11,6],{depth:4.834})
row(-30.886,442.989,-.792,3.667,[null,2,6,null,1,6],{depth:4.706,pickup:2})
// High Street connector.
row(-72.162,473.789,pi/2,0,[8,1,null,2,null],{width:2.638,dx:2.643,depth:4.769})
row(-55.061,473.796,pi/2,0,[null,6,4,0,null],{width:2.598,dx:2.607,depth:4.779})
// Emerson end. Keep the first three accessible bays and striped aisles
// plainly visible from the store-side walk.
row(-13.374,469.159,.002,5.134,[null,null,null],{width:2.866,accessible:3,depth:4.973})
row(-13.246,483.396,.003,2.589,[2,null,6,0,6,4,null,2,1],{dx:.012,width:2.582,depth:4.948})
row(-39.676,481.657,pi,2.611,[1,6,null,0,4,null,null,null,6,1,null],{width:2.589,depth:4.876})
row(-28.032,480.43,.798,3.718,[6,2,null,10,0,1,4],{depth:4.831})
row(-23.026,481.162,pi+.798,3.718,[null,2,8,4,6,null,6],{depth:4.907})
export function wholeCars(){return cars}
export const lotBays=bays
const picnic=(b)=>new Frame(b,-31.177,437.781,0,.139)
const lunches=[[-1.113,-.422,-1,23],[-1.113,-.348,1,27],[1.174,.314,1,31]]
export function picnicGuests(at){
 const q=picnic(null)
 for(let [x,u,s,k]of lunches)at(q,x+u,.59*s,-s*pi/2,5,k,.994)
}

function lunch(q,l){
 const kraft=0xd5b37e
 q.box(0,.024,0,.232,.045,.158,kraft,M.MATTE)
 q.box(0,.044,.005,.219,.014,.15,0xe9c99b,M.MATTE)
 q.box(.007,.052,0,.184,.004,.138,0xf9ecd6,M.MATTE)
 for(let i=0;i<6;i++)q.ball(-.064+.066*(i%3),.066,i<3?.024:-.024,.03,[0x7b982e,0xc95733,0xc3974b,0x628d36,0xb57642,0x8eaa46][i],M.MATTE,.027,.028,6)
 q.pole(.177,.007,0,.128,.037,0xefeee5,M.MATTE,.046,9)
 q.pole(.177,.007,.039,.057,.042,green,M.MATTE,.045,9)
 q.pole(.177,.007,.127,.013,.048,white,M.MATTE,.047,11)
 q.pole(.177,.007,.141,.008,.045,white,M.MATTE,.04,11)
 if(l===2)q.box(-.134,.004,.031,.014,.008,.186,0xb48453,M.PLANK)
}
function table(q,l){
 for(let s of [-1,1]){
  let v=q.sub(.675*s,0,pi/2)
  for(let t of [-1,1]){
   v.beam([t*.629,.022,0],[t*.196,.708,0],.099,.102,timber,M.PLANK)
   q.box(.621*s,.363,0,.112,.094,1.434,timber,M.PLANK)
   q.box(.619*s,.682,0,.12,.093,.749,timber,M.PLANK)
   q.box(0,.435,t*.605,1.797,.059,.297,timber,M.PLANK)
  }
 }
 q.box(0,.745,0,1.829,.071,.812,timber,M.PLANK)
 if(!l)return
 for(let i=-2;i<=2;i++){
  q.box(0,.782,i*.153,1.826,.008,.146,tint(timber,i%2?1.111:.99),M.PLANK)
  for(let s of [-1,1])q.pole(.622*s,i*.153,.787,.004,.009,metal,M.METAL,.008,6)
 }
 for(let s of [-1,1])q.box(0,.469,s*.605,1.79,.009,.009,0x212620)
}
export function wholeShelter(b,record,l){
 const q=picnic(b),roof=0x3e5b4c
 q.box(0,-.056,0,5.12,.099,4.627,0xbeb4a5,M.CONCRETE)
 for(let s of [-1,1]){
  q.beam([-2.449,2.491,s*1.916],[2.449,2.491,s*1.916],.121,.125,iron,M.METAL)
  for(let t of [-1,1]){
   q.box(s*2.316,1.237,t*1.901,.115,2.485,.115,iron,M.METAL)
   q.box(s*2.316,.147,t*1.901,.203,.301,.2,0x908a79,M.CONCRETE)
   if(l){
    q.beam([s*1.824,2.458,t*1.906],[s*2.305,2.017,t*1.907],.061,.071,iron,M.METAL)
    q.beam([s*2.311,2.418,0],[s*2.311,2.934,0],.069,.069,iron,M.METAL)
   }
  }
  q.beam([0,3.013,0],[0,2.535,2.15*s],.079,5.098,roof,M.METAL)
  q.box(0,2.523,s*2.154,5.118,.122,.074,0x5d7867,M.METAL)
  q.sub(2.312*s,0,-pi/2).box(0,2.449,0,3.949,.157,.124,metal,M.METAL)
  if(l){
   for(let x of [-2.472,-2.313,0,2.313,2.472])q.beam([x,2.949,0],[x,2.491,2.144*s],.091,.074,iron,M.METAL)
   for(let j=-25;j<=25;j++)q.beam([j*.099,3.067,0],[j*.099,2.583,2.153*s],.017,.022,0x59786a,M.METAL)
   for(let j=0;j<=2;j++)q.box(0,2.87-j*.149,s*(.359+j*.664),5.026,.106,.102,iron,M.METAL)
  }
 }
 q.pipe([-2.578,3.044,0],[2.58,3.044,0],.062,roof,M.METAL,.062,8)
 for(let x of [-1.113,1.174])table(q.sub(x,0),l)
 if(l)for(let [x,u,s]of lunches)lunch(q.sub(x+u,.174*s,s<0?pi:0,.788),l)
}
function guestNotice(type,j){
 const pickup=type==='pickup'
 return pic('whole.lot.'+(pickup?'pickup'+j:type),176,222,(c,w,h)=>{
  c.fillStyle='#f5f3e9';c.fillRect(0,0,w,h)
  const line=(s,y,size,color='#1b4034',weight=690,font='Narrow')=>textFit(c,s,w/2,y,w-18,size,font,weight,color)
  if(pickup){
   c.fillStyle='#155841';c.fillRect(8,10,160,199)
   line('Grocery',41,24,'#ffffff',675,'Sans')
   line('Pickup',71,26,'#ffffff',675,'Sans')
   line(String(j+1),145,87,'#ffffff',680,'Sans')
  }else if(type==='accessible'){
   c.fillStyle='#2565a9';c.fillRect(7,7,162,206)
   c.lineWidth=8;c.strokeStyle='#fff';c.fillStyle='#fff'
   c.beginPath();c.arc(84,41,11,0,2*pi);c.fill()
   c.beginPath();c.moveTo(82,59);c.lineTo(88,100);c.lineTo(119,100);c.lineTo(128,131);c.lineTo(141,128);c.stroke()
   c.beginPath();c.arc(76,116,32,.117,1.41*pi);c.stroke()
   line('PARKING ONLY',185,25,'#ffffff')
  }else{
   c.strokeStyle='#40403b';c.lineWidth=3;c.strokeRect(3,3,170,216)
   line('WHOLE FOODS',25,20,'#21402f',770,'Georgia')
   line('M A R K E T',48,14,'#21402f',680,'Georgia')
   c.fillStyle='#2e352d';c.fillRect(5,61,w-10,37)
   line('CUSTOMERS ONLY',80,22,'#f5f1e6',780)
   line('UNAUTHORIZED',117,15)
   line('VEHICLES WILL BE',141,16)
   line('TOWED AT OWNER’S',166,16)
   line('EXPENSE',191,20)
  }
 })
}
function posted(f,l,type='regular',j=0){
 const pick=type==='pickup',height=pick?1.556:1.984,w=pick?.421:.368
 f.pole(0,0,0,height+.177,.023,pick?white:metal,M.METAL,.022,6)
 if(pick)f.pole(0,0,0,.235,.219,0x565753,M.MATTE,.119,6)
 f.box(0,height,0,w,w*1.24,.032,metal,M.METAL)
 if(l){
  f.front(0,height,.019,w,w*1.24,white,M.SIGN,guestNotice(type,j))
  for(let t of [-1,1])f.disk(0,height+t*.197,.024,.007,.007,metal,M.METAL,5)
 }
}
function accessSymbol(){
 return pic('whole.parking.access',102,102,(c,w,h)=>{
  c.lineWidth=8;c.strokeStyle='#fff';c.fillStyle='#fff'
  c.beginPath();c.arc(39,13,9,0,2*pi);c.fill()
  c.beginPath();c.moveTo(38,27);c.lineTo(43,53);c.lineTo(72,53);c.lineTo(83,81);c.lineTo(94,79);c.stroke()
  c.beginPath();c.arc(36,66,25,.02,1.33*pi);c.stroke()
  c.beginPath();c.moveTo(41,36);c.lineTo(63,36);c.stroke()
 })
}
function stall(b,p,l){
 const {x,z,angle,type,w,d,j}=p,q=new Frame(b,x,z,angle,grade),a=type==='accessible'
 if(l){
  q.flat(0,.013,-w*.5,d+.196,.082,a?0x6aa3cc:0xe6dfca,M.WHITELINE)
  q.flat(0,.014,w*.5,d+.196,.074,a?0x6aa3cc:0xe6dfca,M.WHITELINE)
 }
 const stop=d*.5-.625
 q.box(stop,.077,0,.191,.157,1.558,a?blue:0xb0aa98,M.CONCRETE)
 if(l===2)for(let t of [-1,1])q.box(stop-.091,.08,t*.58,.012,.054,.139,0xeab957,M.METAL)
 if(a){
  q.flat(-1.579,.019,0,1.097,1.096,0x4f84b6,M.WHITELINE)
  if(l){
   q.sub(-1.579,0,-pi/2).flat(0,.022,0,.963,.976,white,M.SIGN,accessSymbol())
   if(j<2){
    q.sub(.002,2.567).flat(0,.012,0,d,2.26,0x626263,M.ROAD)
    for(let i=-2;i<=2;i++)q.sub(i*.839,2.567,-.664).flat(0,.016,0,.105,2.341,white,M.WHITELINE)
   }
  }
  q.box(d*.5+.023,.066,0,.198,.13,w,blue,M.CONCRETE)
  posted(q.sub(d*.5+.217,0,pi/2),l,'accessible')
 }
 if(type==='pickup')posted(q.sub(d*.5+.196,0,pi/2),l,type,j)
}

export function wholeLotWalls(nav){
 landscapeWalls(nav)
 for(let [x,z,a,k]of cars){
  let [w,d]=specs[k]
  nav.rect(new Frame(null,x,z,a),0,0,w-.13,d-.067,.092)
 }
 const q=picnic(null)
 for(let x of [-1.113,1.174])nav.rect(q,x,0,1.83,1.518,.071)
 for(let s of [-1,1])for(let t of [-1,1])nav.post(q,2.316*s,1.901*t,.108)
 for(let p of bays)if(p.type!=='regular'){
  const q=new Frame(null,p.x,p.z,p.angle)
  nav.post(q,p.d*.5+.21,0,p.type==='pickup'?.169:.051)
 }
}
export function wholeLot(world,insert){
 landscape(world,insert)
 for(let bay of bays)insert(bay.x,bay.z,stall,bay,3.283)
}

// Soil pockets echo the shapes punched out of the asphalt. Rounded
// kerbs, the low evergreen hedge and the gooseneck posts are separate.
const beds=[
 [-44.681,433.961,8.672,1.637,.009,.748],[-43.85,440.571,1.347,.784,.756,.193],
 [-43.813,447.992,1.643,.986,.756,.206],[-43.865,455.913,1.754,1.134,.798,.196],
 [-43.899,466.216,5.529,1.678,.017,.986],
 [-60.736,442.263,17.96,.838,pi/2,1.401],[-60.612,457.946,12.017,.894,pi/2,1.137],
 [-27.436,444.424,24.314,1.267,pi/2,1.582],[-29.438,464.972,4.612,1.922,0,.973],
 [-71.451,465.337,15.423,1.476,.004,.991],[-76.083,474.445,3.395,4.136,0,1.111],
 [-59.421,474.524,4.626,4.404,0,.723],[-40.252,474.698,3.946,4.377,.026,1.109],
 [-25.122,474.932,6.19,6.008,-.024,.942],[-25.386,509.038,6.953,5.569,.142,.968],
 [-20.276,466.818,19.183,.779,0,1.138],[-9.949,487.447,42.956,1.251,pi/2,.967],
 [-12.757,509.981,5.313,3.633,0,1.028],[-40.596,497.733,3.33,3.762,-.104,.644],
 [-27.696,519.483,5.086,1.521,pi/2,1.437],[-18.757,521.824,18.886,1.168,-.009,1.416]
]
const lights=[[-44.248,434.332,-.092],[-43.122,466.126,pi],[-59.665,474.188,0],
 [-25.117,475.797,pi],[-24.98,508.261,-.161],[-10.555,467.067,1.612]]
const notices=[
 [-40.216,433.632,pi-.159],[-49.249,433.529,pi+.101],
 [-76.467,465.397,1.442],[-25.166,468.661,-.041],[-10.326,467.961,pi/2],
 [-18.939,521.439,-pi],[-40.948,476.376,.643],[-60.535,446.928,-pi/2]
]
function planter(b,[x,z,w,d,a,h],l){
 const q=new Frame(b,x,z,a,grade),s=min(.961,w*.276,d*.312)
 const pts=[],sides=l===2?6:l?3:1
 for(let i=0;i<4;i++){
  const u=(i===0||i===3?1:-1)*(w*.5-s),v=(i<=1?1:-1)*(d*.5-s)
  for(let j=0;j<=sides;j++){
   const rad=(i+j/sides)*pi/2
   pts.push([u,v,cos(rad),sin(rad)])
  }
 }
 const inset=[]
 for(let i=0;i<pts.length;i++){
  const get=(j,f=0,y=0)=>{
   let [u,v,c,r]=pts[j%pts.length]
   return q.p(u+(s-f)*c,y,v+(s-f)*r)
  }
  const o=get(i,0,.136),O=get(i+1,0,.136),h=get(i,.117,.136),H=get(i+1,.117,.136)
  const pt=get(i,.082,.113)
  inset.push(pt[0],pt[2])
  b.quad(get(i),o,O,get(i+1),0x938779,M.CONCRETE)
  b.quad(o,h,H,O,0xbbaea0,M.AGGREGATE)
  if(l)b.quad(h,get(i,.117,.107),get(i+1,.117,.107),H,0x928372,M.CONCRETE)
 }
 b.poly([inset],.237,0x786050,M.SOIL)
 const rand=rng(x+z*.1173),rows=max(1,round(d/1.22)),cols=max(1,round(w/1.031))
 const color=rand.pick([0x61713a,0x61703f,0x496439,0x57663e,0x778251])
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
  const u=((i+.5)/cols-.5)*(w-.215),v=((j+.5)/rows-.5)*(d-.215)
  const width=min(d-.164,w-.112,1.097)
  if(h<.3){
   if(l===2)tuft(q,u,.116,v,.418,h,tint(color,.947),rand)
   continue
  }
  const r=width*rand.b(.653,.893),y=h*rand.b(.857,1.097)
  bush(q,u,.081,v,r,y,tint(color,rand.b(.927,1.066)),rand,l)
  if(l===2&&(i+j)%2)tuft(q,u,.117,v+width*.337,width*.565,.397,rand.pick(greens),rand)
 }
}
function cobra(b,[x,z,a],l){
 const q=new Frame(b,x,z,a,.146)
 const cast=0x353b36
 q.pole(0,0,.01,.669,.18,cement,M.CONCRETE,.169,8)
 q.pole(0,0,.641,4.412,.061,cast,M.METAL,.045,8)
 for(let s of [-1,1]){
  let old=[0,5.05,0],n=l?10:3
  for(let j=1;j<=n;j++){
   let t=j/n*pi,q1=[s*.493*(1-cos(t)),5.052+.442*sin(t),0]
   q.pipe(old,q1,.039,cast,M.METAL,.039,6,false)
   old=q1
  }
  q.pole(.985*s,0,4.92,.158,.089,cast,M.METAL,.053,7)
  q.pole(.985*s,0,4.857,.08,.302,cast,M.METAL,.103,12)
  q.pole(.985*s,0,4.784,.085,.226,0xfff2cd,M.GLOW,.231,10)
  q.pole(.985*s,0,4.742,.044,.202,cast,M.METAL,.234,10)
 }
}
function notice(b,[x,z,a],l){posted(new Frame(b,x,z,a,.154),l)}
const arrows=[
 [-53.327,439.916,pi/2],[-53.654,458.978,pi/2],[-36.721,444.496,-pi/2],[-36.673,461.137,-pi/2],
 [-69.823,468.937,0],[-30.802,469.789,pi],[-33.923,498.667,pi/2],
 [-18.869,486.761,-pi/2],[-18.658,509.117,-pi/2]
]
function arrow(b,[x,z,a],l){
 const f=new Frame(b,x,z,a,.138)
 f.flat(-.404,.002,0,1.569,.281,white,M.WHITELINE)
 for(let t of [-1,1]){
  const v=f.sub(.737,.298*t,-t*.633)
  v.flat(0,.003,0,1.173,.264,white,M.WHITELINE)
 }
}
function landscapeWalls(nav){
 for(let [x,z,w,d,a,h]of beds){
  if(h<=.48)continue
  const q=new Frame(null,x,z,a)
  nav.rect(q,0,0,w-.173,d-.168,.074)
 }
 for(let [x,z]of notices)nav.disc(x,z,.061)
 for(let [x,z]of lights)nav.disc(x,z,.187)
}
function landscape(world,insert){
 for(let p of beds)insert(p[0],p[1],planter,p,hypot(p[2],p[3])*.507)
 for(let p of lights){
  insert(p[0],p[1],cobra,p,1.35)
  world.light.add(p[0],p[1],7.52,.642)
 }
 for(let p of notices)insert(p[0],p[1],notice,p,.29)
 for(let p of arrows)insert(p[0],p[1],arrow,p,1.337)
}
