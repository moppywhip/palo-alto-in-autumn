// 525 University. The city’s historic evaluation gives eleven office bays
// and a 100-foot square shaft, including its outer joints. The 3DEP bands
// are about 3.96 m apart. The base and penthouse each have their own grid.
import {M,pi,cos,sin,tint,rng} from './palette.js'
import {Frame,unit} from './mesh.js'
import {iron,pane} from './millwork.js'
import {sides} from './eastMasonry.js'
import {towerLobby} from './eastLobby.js'

const granite=0x514c48,pale=0xe1dbcf,sand=0xc6baa6,cast=0xb9aa9b
const web=0x614e3f,dark=0x353432
const cx=558.323,cz=-28.108
const bay=2.7432,baseBay=3*bay,base=baseBay*3,shaft=bay*11
const floorH=3.9624,mid=14.274,parapet=mid+11*floorH
const root=b=>new Frame(b,cx,cz)

// On each face, local u=0 is the left joint and z=0 is the window glass.
const elevation=(f,j,w)=>f.sub(0,0,-j*pi/2).sub(-w/2,w/2)

// Sweep an explicit section along the front, so profiles are still curved
// and catch the late sun when the player sees only a distant silhouette.
function extrusion(f,left,right,profile,c,m,ends=true){
 for(let i=0;i+1<profile.length;i++){
  const [y,z,t=1]=profile[i],[Y,Z]=profile[i+1]
  f.b.quad(f.p(left,y,z),f.p(right,y,z),f.p(right,Y,Z),f.p(left,Y,Z),t===1?c:tint(c,t),m)
 }
 if(ends)for(let [x,s] of [[left,-1],[right,1]]){
  for(let j=2;j<profile.length;j++){
   let p=i=>f.p(x,profile[i][0],profile[i][1])
   f.b.tri(p(0),p(j-1),p(j),c,m,[s*f.u,0,s*f.v])
  }
 }
}

function sunscreens(f,l){
 const R=rng(f.x+f.z)
 // Ten full-height dividing fins. At each corner the adjoining sheets of
 // bronze glass meet directly and the floor shades project past the frame.
 for(let i=1;i<11;i++){
  const x=i*bay,y=(mid+parapet)/2,h=parapet-mid+.206
  f.box(x,y,.574,.248,h,1.228,sand,M.AGGREGATE,13)
  f.front(x,y,1.192,.079,h,0x887c6c,M.STONE)
  for(let s of sides)f.box(x+s*.111,y,1.172,.089,h,.198,pale,M.CONCRETE,29)
 }
 for(let end of [0,shaft])f.box(end,(mid+parapet)/2,0,.073,parapet-mid,.074,web,M.METAL)
 for(let j=0;j<=11;j++){
  const b=mid+floorH*j
  let c=tint(0xcfc6b7,R.b(.966,1.017))
  const lip=l?[[b-1.044,-.004,.77],[b-.796,.113,.846],[b-.539,.27,.85],[b-.318,.528,.934],[b-.206,.803,.97],[b-.15,1.19],[b+.029,1.201],[b+.036,-.043]]:[[b-.921,-.004,.755],[b-.182,.79],[b-.091,1.196],[b+.02,1.193],[b+.029,-.042]]
  extrusion(f,-1.173,shaft+1.173,lip,c,M.CONCRETE)
  f.front(shaft*.5,b-.028,1.205,shaft+2.342,.076,pale,M.CONCRETE)
  if(j===11)break
  f.front(shaft/2,b+.339,.016,shaft,.682,0x4a443e,M.METAL)
  if(l)f.box(shaft/2,b+.581,.064,shaft,.109,.178,web,M.METAL,49)
  for(let i=0;i<11;i++){
   const x=(i+.5)*bay
   let t=R.pick([0x705f50,0x66574c,0x776c5f,0x827061,0x65594f,0x6c6258])
   f.front(x,b+2.12,.002,bay-.008,3.196,t,M.WINDOW,[0,0,1,1])
   f.front(x,b+1.981,.036,.047,2.886,0x433831,M.METAL)
   let h=R.b(.123,1.648)
   if(l&&R()<.189){
    f.front(x,b+3.165-.5*h,.022,bay-.132,h,tint(t,1.378),M.BLINDS)
    f.front(x,b+3.16-h,.027,bay-.147,.033,0x6b5846,M.METAL)
   }
  }
 }
}

function cap(f,l,w){
 const u=w/6
 f.front(w/2,60.572,.012,w,4.669,0x504940,M.METAL)
 for(let i=0;i<6;i++){
  const x=(i+.5)*u
  pane(f,x,u-.182,58.426,62.421,3,web,23,l,.038,61.899,.079,0x635747)
  if(l){
   f.box(x-.5*u,62.588,.792,.208,.334,2.018,pale,M.CONCRETE)
   f.ring(x,62.101,1.612,u*.473,.635,.147,sand,M.CONCRETE,13)
  }
 }
 f.box(w/2,63.026,.694,w+3.138,.364,1.749,sand,M.AGGREGATE)
 f.front(w/2,63.074,1.579,w+3.15,.201,pale,M.CONCRETE)
 if(l){
  for(let y of [63.466,63.995])f.box(w/2,y,1.207,w+2.308,.049,.063,iron,M.METAL)
  for(let i=0;i<=16;i++)f.box((w+2.304)*i/16-1.151,63.558,1.206,.046,.978,.053,iron,M.METAL)
 }
}

function crown(f,l){
 const w=22.774
 f.box(0,58.061,0,shaft+.228,.307,shaft+.228,0xae8370,M.BRICKWALK)
 for(let i=0;i<4;i++){
  let v=elevation(f,i,shaft)
  v.box(shaft/2,58.588,.121,shaft+.503,.947,.271,0xad9e88,M.AGGREGATE)
  v.box(shaft/2,59.087,.129,shaft+.519,.093,.341,pale,M.CONCRETE)
  cap(elevation(f,i,w),l,w)
 }
 f.box(0,63.096,0,w+2.796,.214,w+2.796,0xb7aa99,M.GRAVEL,16)
 f.box(0,67.472,.399,13.26,8.776,10.282,0xa8a18b,M.STUCCO)
 f.box(0,71.918,.398,13.521,.316,10.531,0xaca596,M.GRAVEL)
 for(let i=0;i<4;i++){
  let a=f.sub(0,0,-i*pi*.5)
  const d=i%2?6.68:5.712
  for(let j=0;j<5;j++){
   const x=(j-2)*1.89
   a.box(x,68.256,d,.984,3.134,.464,0xb8aea1,M.METAL)
   if(l){
    a.front(x,68.263,d+.249,.774,2.818,0x82786d,M.METAL)
    for(let y=0;y<8;y++)a.front(x,67.079+y*.326,d+.27,.699,.118,0x605952)
   }
  }
 }
 if(l)for(let i=0;i<3;i++){
  const x=-3.418+2.911*i
  f.pole(x,-1.321,71.962,1.786,.052,iron,M.METAL,.042,6)
 }
}

function tripleColumn(f,x,l){
 // A splayed foot, a narrow waist, then a continuous quarter-curve from
 // the vertical pier to the cantilevered soffit.
 let profile=[[.032,.709,2.146],[.352,.694,2.123],[3.714,.564,1.486],[7.685,.54,1.476],[9.689,.557,1.505]]
 const n=l===2?18:l?11:6
 for(let i=1;i<=n;i++){
  const a=pi*.5*i/n
  profile.push([9.689+3.474*sin(a),.557+.518*(1-cos(a)),1.505+2.424*(1-cos(a))])
 }
 for(let j=0;j+1<profile.length;j++){
  const [b,w,d]=profile[j],[t,v,h]=profile[j+1]
  const p=(s,y)=>y===0?f.p(x+s*w,b,d):f.p(x+s*v,t,h)
  f.b.quad(p(-1,0),p(1,0),p(1,1),p(-1,1),cast,M.AGGREGATE)
  for(let s of sides){
   let a=f.p(x+s*w,b,-.151),c=f.p(x+s*v,t,-.151)
   f.b.quad(a,p(s,0),p(s,1),c,tint(cast,.963),M.AGGREGATE,[s*f.u,0,s*f.v])
   if(l===2){
    f.b.quad(f.p(x+s*(w-.044),b,d+.014),f.p(x+s*w,b,d-.038),
             f.p(x+s*v,t,h-.038),f.p(x+s*(v-.044),t,h+.014),sand,M.CONCRETE,
             unit(f.u*s*.671-f.v*.713,-.19,f.v*s*.671+f.u*.713))
   }
  }
 }
 for(let y of [1.296,3.746,7.672]){
  const width=y>5?1.076:y<2?1.299:1.133
  f.front(x,y,y>5?1.479:y<2?1.952:1.492,width,.018,0x897763)
 }
 if(!l)return
 for(let s of sides)f.beam([x+s*.462,.323,2.123],[x+s*.403,3.689,1.49],.015,.023,0x9e9385,M.CONCRETE)
}

function mezzanine(f,x,l){
 const w=baseBay-1.062,q=f.sub(x,0)
 q.box(0,4.648,-.176,w,2.342,.257,granite,M.AGGREGATE)
 q.box(0,8.398,-.176,w,1.441,.257,granite,M.AGGREGATE)
 pane(q,0,w,5.806,7.715,4,web,23,l,-.057,0,.058,0x9fa5a3)
 q.front(0,11.129,-.137,w,4.149,0x4b443c,M.AGGREGATE)
 // The arch is broad and springs just above the bronze mezzanine band.
 const p=(i,r=.019)=>q.p(cos(i*pi/18)*w/2,10.134+1.892*sin(i*pi/18),r)
 for(let i=0;i<18;i++){
  let a=p(i),b=p(i+1)
  q.b.quad([b[0],10.126,b[2]],[a[0],10.126,a[2]],a,b,0x879595,M.WINDOW,[-q.v,0,q.u])
 }
 q.front(0,9.638,.022,w,1.001,0x819095,M.WINDOW,[0,0,1,1])
 q.ring(0,10.129,.034,w/2-.027,1.864,.061,web,M.METAL,l?21:12)
 for(let i=1;i<6;i++){
  const u=w*(i/6-.5),h=10.12+1.879*Math.sqrt(1-(u*2/w)**2)
  q.box(u,(h+9.104)/2,.048,.053,h-9.104,.095,web,M.METAL)
 }
 for(let y of [3.533,5.812,7.729,9.071])q.box(0,y,.014,w+.129,.088,.173,dark,M.METAL)
 if(l){
  for(let u of [-1.842,0,1.842])for(let y of [4.641,8.401])q.front(u,y,-.027,.021,y<6?2.23:1.347,0x2d2828)
  for(let i=0;i<3;i++){
   const a=q.sub((i-1)*2.044,.086)
   a.ring(0,9.817,.071,.667,.265,.041,web,M.METAL,11)
   for(let s of sides)a.front(s*.694,9.449,.076,.045,.692,web,M.METAL)
  }
 }
}


export function tower525(b,r,l){
 const f=root(b)
 // Continuous dark blue tile band below the first office floor.
 f.box(0,13.485,0,32.537,.733,32.537,0x49575a,M.TILE,32)
 f.box(0,13.647,0,32.542,.961,32.542,0xb2a794,M.AGGREGATE,31)
 for(let j=0;j<4;j++){
  let v=elevation(f,j,base),q=elevation(f,j,shaft)
  for(let i=0;i<=3;i++)tripleColumn(v,i*baseBay,l)
  for(let i=0;i<3;i++)mezzanine(v,(i+.5)*baseBay,l)
  for(let i=0;i<12;i++){
   const x=(i+.5)*base/12
   v.pole(x,2.742,13.057,.069,.132,0x86847a,M.CHROME,.123,l?12:7)
   v.pole(x,2.742,13.046,.019,.091,i%3?0xebdfce:0xffeed2,M.GLOW,.088,l?9:6)
  }
  v.box(base*.5,13.265,3.931,32.52,.172,.112,0xd1c6b6,M.AGGREGATE)
  v.box(base*.5,13.566,3.919,32.544,.119,.138,0x8c8377,M.STONE)
  sunscreens(q,l)
 }
 crown(f,l)
 towerLobby(f,l,baseBay)
}

export function towerWall(g){
 // Retain both covered passages to the former branch bank wings.
 const f=root(null)
 g.rect(f,0,0,base,base,.163)
 for(let j=0;j<4;j++){
  const v=elevation(f,j,base)
  for(let i=0;i<=3;i++)g.rect(v,i*baseBay,.968,1.413,2.142,.067)
 }
}

