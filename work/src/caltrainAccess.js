// California Avenue station. Measure the boarding strip and the two
// banks of lockers from the surveyed west curb and parking stripes.
import {Frame} from './mesh.js'
import {M,pi} from './palette.js'
import {pic,sign,textFit} from './atlas.js'

const steel=0xb8b9b4,edge=0x6a7170,smoke=0x373b3e,blue=0x3678a0,ivory=0xf1efdf
// Each standard bay takes two bikes, one through each end door. The
// four larger bays in the extension take one long bike apiece. Divide
// each run around its payment terminal. Width and depth are in metres.
const bay=.7874,hub=.318,depth=2.1336,x=-216.949
const first=2531.286,second=first+4*bay+hub+.079
const banks=[
 [first,[[1,2],[3,4],[5,6],[7,8]]],
 [second,[[9,10],[11,12],[13,14],[15,16],[17,18],[19,20],[21,0],[0,22],[23,0],[0,24]]]
]

// Close up, the perforations reveal a dark wheel, fork and handlebars
// through a few of the doors. Keep both the mesh and the dark interior
// in one opaque tile so the holes filter down evenly at a distance.
function perforated(bike){
 return pic('cal-locker-screen-'+Number(bike),144,216,(c,w,h)=>{
  c.fillStyle='#b4b6b1';c.fillRect(0,0,w,h)
  for(let i=0;i<61;i++)for(let j=0;j<40;j++){
   const u=1.1+j*3.56+(i%2)*1.73,v=.75+i*3.54
   const d=(u-69)*.85-(v-133)*.119
   const spokes=(d/13)**2+((v-144)/66)**2
   const rubber=spokes> .784&&spokes<1.273||Math.abs(d)<6&&v>63&&v<211
   const fork=v>29&&v<129&&Math.abs(d)<3+v*.096
   const bar=v>28&&v<35&&u>11&&u<129
   c.fillStyle=bike&&(rubber||fork||bar)?'#252d30':'#565e61'
   c.fillRect(u,v,2.27,2.19)
  }
 })
}
function label(i){
 const [u,v,U,V]=pic('cal-locker-numbers',288,108,(c,w,h)=>{
  c.fillStyle='#25405a';c.fillRect(0,0,w,h)
  for(let j=0;j<24;j++)textFit(c,String(j+1).padStart(2,'0'),(j%6+.5)*48,(Math.floor(j/6)+.5)*27,33,18,'Narrow',750,'#fff')
 })
 const dx=(U-u)/6,dy=(V-v)/4,a=u+(i-1)%6*dx,b=v+(3-Math.floor((i-1)/6))*dy
 return [a,b,a+dx,b+dy]
}
function reader(f,l){
 f.box(0,.635,.002,hub-.017,1.148,.093,0x556269,M.METAL)
 f.front(0,1.109,.052,.24,.137,0xe0e5e0)
 sign(f,0,1.107,.056,.214,.094,'BikeLink',0x194777,'Sans',730,0)
 f.box(0,.908,.069,.223,.214,.049,edge,M.METAL,31)
 f.front(0,.905,.097,.183,.171,0x2d4049)
 if(l<2)return
 f.box(0,.751,.068,.201,.05,.047,0x27282a,M.MATTE)
 f.front(0,.75,.094,.149,.013,0xadb953)
 f.box(0,.621,.051,.126,.134,.048,smoke,M.MATTE)
 f.front(0,.608,.078,.073,.031,0x367a93)
 sign(f,0,.953,.101,.149,.053,'BIKES',0xfbfeec,'Narrow',700,2)
 for(let i=0;i<2;i++){
  f.front(0,.915-i*.031,.119,.129-i*.041,.012,0x77afc1)
  f.disk((i-.5)*.071,.816,.105,.014,.014,i?0x88a469:0xcd684b,M.MATTE,8)
 }
}
function door(f,l,id){
 f.front(0,.639,.004,bay-.017,1.131,steel,M.METAL)
 const occupied=id===3||id===8||id===13||id===22
 f.front(0,.64,.009,bay-.091,1.052,0xffffff,M.SIGN,perforated(occupied))
 if(!id)return
 f.front(-.261,1.11,.015,.119,.068,0xffffff,M.SIGN,label(id))
 f.box(.333,.735,.022,.068,.22,.041,edge,M.METAL,31)
 if(id>20){
  f.front(.008,1.108,.015,.194,.063,0x135480)
  sign(f,.008,1.108,.018,.171,.044,'LARGE',ivory,'Narrow',710,3)
 }
 if(l<2)return
 for(const y of [.188,1.084])f.pole(-.369,.008,y-.047,.094,.016,edge,M.METAL,.016,6,'end')
 for(const y of [.669,.802])f.pipe([.333,y,.036],[.333,y,.083],.012,steel,M.METAL,.012,6,false)
 f.pole(.333,.082,.657,.157,.012,smoke,M.METAL,.012,6)
}
function lockers(b,[z,slots],l){
 const w=slots.length*bay+hub
 const f=new Frame(b,x,z,-pi/2,.124)
 f.box(0,.04,0,w-.103,.079,depth-.134,smoke,M.METAL,15)
 f.box(0,.661,0,w-.008,1.183,depth,l?edge:0x949998,M.METAL,15)
 f.box(0,1.249,0,w+.014,.083,depth+.041,blue,M.METAL,31)
 if(!l)return
 for(const d of [-1,1]){
  const q=f.sub(0,d*depth/2,d===1?0:pi)
  reader(q,l)
  for(let i=0;i<slots.length;i++){
   const offset=bay*(slots.length*.5-i-.5)+(i<slots.length/2?hub:-hub)*.5
   door(q.sub(offset*d,0),l,slots[i][d===1?0:1])
   if(l===2&&d===1)f.flat(offset,1.292,0,bay-.017,depth+.006,0x507e98,M.METAL)
  }
  const e=f.sub(w*d/2,0,-d*pi/2)
  e.front(0,.624,.003,depth-.09,1.036,0xb2b4af,M.METAL)
  for(const s of [-1,0,1])e.box(s*.653,.632,.009,.031,1.135,.019,0x999b99,M.METAL,15)
 }
}


const flagX=-221.18,flagZ=2510.31,angle=Math.atan2(4.15,15.512)
function busFlag(){
 return pic('caltrain-vta-64958',168,248,(c,w,h)=>{
  c.fillStyle='#f3f4ec';c.fillRect(0,0,w,h)
  c.fillStyle='#147aa8';c.fillRect(0,49,w,154)
  const line=(s,y,width,height,color='#fff')=>textFit(c,s,w/2,y,width,height,'Narrow',740,color,1)
  line('VTA',25,96,32,'#124c7a')
  line('89',106,136,89)
  line('PALO ALTO',164,147,20)
  line('VA HOSPITAL',188,147,20)
  line('STOP  64958',226,148,23,'#124c7a')
 })
}
function tripCard(){
 return pic('caltrain-89-route',168,230,(c,w,h)=>{
  c.fillStyle='#f0efeb';c.fillRect(0,0,w,h)
  c.fillStyle='#1f5c86';c.fillRect(0,0,w,34)
  textFit(c,'CALIFORNIA AVE',84,17,148,19,'Narrow',700,'#faf6e8')
  textFit(c,'89',33,64,44,43,'Narrow',710,'#147aa8')
  textFit(c,'WEEKDAYS',109,64,95,16,'Narrow',700,'#164969')
  c.fillStyle='#147aa8';c.fillRect(18,102,5,96)
  const stops=['Caltrain','Birch Street','Page Mill Rd','VA Hospital']
  for(let i=0;i<stops.length;i++){
   c.fillStyle=i?'#147aa8':'#8ab343'
   c.beginPath();c.arc(20,102+i*32,8,0,2*pi);c.fill()
   textFit(c,stops[i],94,102+i*32,104,16,'Sans',620,'#263f50')
  }
 })
}
function stop(b,_,l){
 const f=new Frame(b,flagX,flagZ,angle,.11)
 // The pad covers the gap between the curb and the sidewalk. The
 // passenger loop bends away at the east end of the boarding strip.
 for(let i=0;i<6;i++)f.flat(.259-1.359*i,0,.214,1.346,1.24,0xbcb6a7,M.CONCRETE)
 f.pole(0,0,-.009,3.084,.036,steel,M.METAL,.033,l?10:6,'end')
 f.pole(0,0,-.009,.119,.084,edge,M.METAL,.069,l?10:6,'end')
 const q=f.sub(0,0,-pi/2).sub(-.264,0)
 q.box(0,2.736,0,.434,.629,.035,steel,M.METAL)
 if(!l)return
 for(const side of [-1,1]){
  const p=q.sub(0,0,side>0?0:pi)
  sign(p,0,2.736,.021,.418,.612,busFlag())
  for(const y of [2.504,2.971])p.disk(.172*side,y,.024,.008,.008,edge,M.METAL,6)
 }
 for(const h of [1.458,1.775,2.504,2.971]){
  f.pole(0,0,h-.021,.042,.048,edge,M.METAL,.048,9,false)
  if(h>2)q.box(.228,h,0,.091,.046,.026,edge,M.METAL)
 }
 f.box(0,1.606,.083,.434,.588,.081,edge,M.METAL)
 f.box(0,1.918,.087,.452,.037,.109,steel,M.METAL)
 if(l===2){
  sign(f,0,1.606,.127,.398,.542,tripCard())
  f.front(0,1.14,.038,.054,.069,blue)
 }
}
export function caltrainAccess(insert,world){
 const g=world?.nav
 insert(flagX,flagZ,stop,null,7.7)
 g?.disc(flagX,flagZ,.127)
 for(const [start,slots]of banks){
  const w=slots.length*bay+hub,z=start+w/2
  insert(x,z,lockers,[z,slots],w/2+1.2)
  g?.rect(new Frame(null,x,z,-pi/2),0,0,w,depth,.03)
 }
}
