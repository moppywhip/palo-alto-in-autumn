// Staggered hybrid beacons span El Camino at College and Grant. Both
// pairs respond to the player independently of the avenue signal clock.
import {M,pi,sin,cos} from './palette.js'
import {pic,textFit} from './atlas.js'
import {led} from './junctions.js'
import {college,grant} from './calBeaconCycle.js'
import {walkSign} from './calWalkSign.js'
import {grantSigns} from './calGrantSigns.js'
import {ash,bollard} from './calAshPlan.js'

const steel=0x939894,zinc=0xbfc2ba,black=0x292b29,shadow=0x181a19,paper=0xf2f0dd
const yellow=0xe2a636
function anchor(q,l,h){
 q.pole(0,0,-.029,.136,.274,0xa09d94,M.CONCRETE,.268,8)
 q.pole(0,0,.107,.137,.224,steel,M.METAL,.213,10,'end')
 q.pole(0,0,.244,.136,.197,zinc,M.METAL,.142,12,'end')
 q.pole(0,0,.379,h-.379,.139,zinc,M.METAL,.072,l?12:8)
 q.pole(0,0,h-.022,.087,.081,steel,M.METAL,.061,8)
 if(!l)return
 for(let j=0;j<4;j++)q.pole(.144*cos(j*pi/2),.144*sin(j*pi/2),.216,.104,.022,steel,M.METAL,.022,6)
 for(let y of [1.078,2.163,2.915])q.pole(0,0,y,.044,.148,steel,M.METAL,.148,8)
}
function lens(q,l,x,y,c,m){
 const r=.168
 q.box(x,y,.171,.356,.359,.205,black,M.METAL)
 q.disk(x,y,.278,r,r,shadow,M.MATTE,l?12:8)
 q.disk(x,y,.283,.141,.141,c,m,l?16:8)
 if(!l)return
 const point=(i,t)=>{
  const a=-.453+4.047*i/11
  return q.p(x+.157*cos(a),y+.159*sin(a),.277+t*(.174+.092*sin(a)))
 }
 for(let i=0;i<11;i++)q.b.quad(point(i,0),point(i+1,0),point(i+1,1),point(i,1),black,M.METAL)
}
function cluster(q,l,m){
 q.box(0,.188,.056,.909,.493,.064,steel,M.METAL)
 q.box(0,-.254,.056,.462,.393,.064,steel,M.METAL)
 q.box(0,.064,-.016,.309,.642,.152,steel,M.METAL)
 lens(q,l,-.194,.188,0xff2717,m)
 lens(q,l,.194,.188,0xff2717,m+1)
 lens(q,l,0,-.192,0xffae08,m+2)
}
function hand(q,l,m){
 q.box(0,2.562,.212,.107,.549,.352,black,M.METAL)
 const h=q.sub(0,.378,0,2.564)
 h.box(0,0,0,.476,.511,.188,black,M.METAL)
 h.front(0,0,.097,.426,.462,shadow,M.MATTE)
 h.box(0,.228,.179,.469,.044,.234,black,M.METAL)
 for(let s of [-1,1])h.box(.218*s,-.019,.172,.034,.451,.211,black,M.METAL)
 h.front(0,0,.104,.359,.396,0xff6926,m+3,led(false))
 h.front(0,0,.108,.359,.396,0xfffeef,m+4,led(true))
 if(!l)return
 q.box(0,1.184,.143,.225,.272,.081,yellow,M.METAL)
 q.disk(0,1.183,.193,.081,.081,steel,M.METAL,10)
 q.disk(0,1.183,.202,.052,.052,zinc,M.METAL,10)
 q.box(0,1.514,.149,.212,.329,.049,paper,M.METAL)
 q.front(0,1.512,.181,.19,.301,0xffffff,M.SIGN,pic('College request plate',68,111,c=>{
  c.fillStyle='#faf6e9';c.fillRect(0,0,68,111);c.fillStyle='#181b1c';c.fillRect(0,0,68,25)
  textFit(c,'PUSH',34,12,59,20,'Narrow',750,'#fcf6e6')
  for(let [s,y] of [['BUTTON',39],['TO',57],['CROSS',72],['EL CAMINO',93]])textFit(c,s,34,y,64,17,'Narrow',715,'#222')
 }))
}
function lantern(q){
 const up=q.sub(0,0,0,10.267)
 const pt=i=>[-3.831*(1-cos(i*1.46/4)),1.398*sin(i*1.46/4)-1.343,0]
 for(let i=0;i<4;i++)up.pipe(pt(i),pt(i+1),.066,zinc,M.METAL,.062,8)
 up.box(-3.62,.028,0,.871,.168,.321,steel,M.METAL)
 up.box(-3.68,-.066,0,.617,.042,.224,0xffeabc,M.GLOW)
}
export function cobraLight(q,l){
 anchor(q,l,9.128)
 lantern(q)
}
function arm(q,l,L,m){
 anchor(q,l,9.231)
 lantern(q)
 const v=[[0,5.16,0],[-1.274,5.404,0],[-2.623,5.692,0],[-L+2.173,6.193,0],[-L,6.284,0]]
 for(let i=0;i<4;i++)q.pipe(v[i],v[i+1],.137-.017*i,zinc,M.METAL,.12-.017*i,9,i===3)
 q.pole(0,0,4.936,.446,.14,steel,M.METAL,.149,10)
 for(let k of [-L+.324,-L+4.391]){
  const h=k<-L+1?6.165:5.999
  cluster(q.sub(k,.153,0,h),l,m)
 }
 const sign=q.sub(-L+2.392,.083,0,6.138)
 sign.box(0,0,0,.662,.792,.083,steel,M.METAL)
 if(l){
  const uv=pic('College PHB sign',166,176,c=>{
   c.fillStyle='#f7f7eb';c.fillRect(0,0,166,176)
   c.lineWidth=3;c.strokeStyle='#212321';c.strokeRect(3,3,160,170)
   for(let [s,y,h]of [['CROSSWALK',24,30],['STOP',69,53],['ON RED',113,32]])
    textFit(c,s,83,y,147,h,'Narrow',780,'#202020')
   c.fillStyle='#ac221e';c.beginPath();c.arc(83,150,15,0,2*pi);c.fill()
  })
  sign.front(0,0,.048,.639,.769,0xffffff,M.SIGN,uv)
 }
}
// The College crossing is on the north side of the intersection.
// At Grant the west arm spans the driveway just past the crossing.
const equipment=[
 [-148.151,-205.076,.272,11.643,1,college],
 [-188.438,-188.557,pi+.221,12.702,0,college],
 [-182.257,-212.128,pi+.244,0,1,college],
 [-153.387,-181.307,.256,0,0,college],
 [-214.46,230.81,pi+.0026,10.668,0,grant],
 [-181.26,192.647,.0027,10.668,0,grant],
 [-214.426,208.208,pi+.0026,0,1,grant],
 [-181.213,213.157,.0027,0,1,grant]
]
function draw(b,[i,y],l){
 const [x,z,a,len,h,m]=equipment[i],q=ash(b).sub(x,z,a,y)
 if(len)arm(q,l,len,m)
 else cobraLight(q,l)
 if(h)hand(q.sub(0,0,pi*.5),l,m)
 if(!i)walkSign(q.sub(-.166,-.551,.023),l)
}
export function caminoBeacons(w,insert){
 if(!w.nav||!w.light||!insert)return
 grantSigns(w.nav,insert)
 const f=ash(null)
 for(const [i,[x,z,a,len]]of equipment.entries()){
  const q=f.sub(x,z,a),l=q.sub(-3.681,0)
  bollard(w.nav,f,x,z,.198)
  if(!i)bollard(w.nav,q,-.166,-.551,.073)
  w.light.add(l.x,l.z,10.279,.62)
  insert(q.x,q.z,draw,[i,w.nav.height(q.x,q.z)],Math.max(4.6,len+.583))
 }
}
