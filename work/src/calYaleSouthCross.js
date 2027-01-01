// Yale ends at California. The stop signs and the opposite curb's tall
// lamp stay outside the tactile fans. There is no island at this T.
import {M,pi} from './palette.js'
import {pic} from './atlas.js'
import {ash} from './calAshPlan.js'
import {blockBlades} from './localSigns.js'
import {stopPost,stopWord} from './junctions.js'
import {hydrant} from './hydrant.js'
import {span} from './willowApproachCraft.js'
import {timed} from './calOxfordNorthGardens.js'
import {light} from './calYaleSouthLight.js'
import {advisory} from './calYaleSouthWarning.js'
import {avenueMarkings} from './calYaleSouthPaint.js'

const half=pi/2,white=0xeae6dc,steel=0x9d9d95,ink=0x292928

// Post, limit line and lettering. California's centre stripes terminate
// at the passenger end of the westbound stop line. The eastbound sign
// is strapped to a silver lamp shaft on the grass verge.
export const southStops=[
 [[-324.794,-11.974,pi+.009],[-324.122,-11.793,-318.739,-11.741],[-321.466,-14.742]],
 [[-309.172,-7.386,-half+.013],[-310.714,-4.965,-310.754,.068],[-307.253,-1.993]],
 [[-324.814,6.084,half+.006],[-324.383,.031,-324.456,5.314],[-327.845,1.743]]
]

function stop(b,[i,y],l){
 const f=ash(b),[[x,z,a],bar,[u,v]]=southStops[i],q=f.sub(x,z,a,y)
 const line=span(f,...bar)
 line.flat(0,.019,0,line.len,.314,white,M.WHITELINE)
 if(l)f.sub(u,v,a).flat(0,.026,0,2.226,2.588,white,M.SIGN,stopWord())
 if(i===2){
  light(f.sub(x,z,-half+.005,y),l)
  stopPost(q.sub(0,.114),{stop:true,bare:true,all:true},l)
 }else{
  stopPost(q,{stop:true,bare:true,all:true},l)
  if(!i&&l)blockBlades(q.sub(0,0,-a),2.937,'CALIFORNIA','600','2300','YALE')
 }
 // The backs of the freestanding plates are unpainted aluminium.
 if(l){
  const p=i===2?q.sub(0,.114):q
  const edge=j=>p.p(.427*Math.cos(pi*(j+.5)/4),2.382+.427*Math.sin(pi*(j+.5)/4),.057)
  for(let j=0;j<8;j++)p.b.tri(p.p(0,2.382,.057),edge(j+1),edge(j),0xadaea6,M.METAL)
  for(let h of [2.193,2.618])p.box(0,h,.039,.127,.067,.021,steel,M.METAL)
 }
}
function trucks(q,l){
 timed(q.sub(0,0,0,-.672),l,null,0,0,.316)
 q.pole(0,0,2.251,.694,.031,steel,M.METAL,.031,7)
 q.box(0,2.647,.042,.557,.671,.023,steel,M.METAL)
 if(!l)return
 const uv=pic('Yale truck restriction',149,174,c=>{
  c.fillStyle='#efece3';c.fillRect(0,0,149,174)
  c.strokeStyle='#353332';c.lineWidth=2;c.strokeRect(3,3,143,168)
  c.fillStyle='#25282b';c.fillRect(37,58,55,30)
  c.beginPath();c.moveTo(95,88);c.lineTo(95,68)
  c.lineTo(107,68);c.lineTo(118,81);c.lineTo(118,88);c.closePath();c.fill()
  c.fillRect(36,89,82,6)
  for(let x of [49,82,107]){c.beginPath();c.arc(x,98,7,0,2*pi);c.fill()}
  c.strokeStyle='#a82d28';c.lineWidth=10
  c.beginPath();c.arc(74,81,58,0,2*pi);c.stroke()
  c.beginPath();c.moveTo(33,40);c.lineTo(115,122);c.stroke()
 })
 q.front(0,2.647,.057,.545,.659,0xffffff,M.SIGN,uv)
}
function intake(q,l){
 // Thin casting vertical against the face of the curb and a slotted
 // cover flush with the gutter directly in front of it.
 q.flat(0,-.126,.373,1.139,.639,steel,M.METAL)
 q.box(0,-.053,.025,1.213,.193,.088,0xb2a894,M.CONCRETE)
 q.front(0,-.044,.071,.998,.119,ink,M.MATTE)
 if(!l)return
 for(let i=0;i<15;i++)q.flat(-.472+.067*i,-.124,.366,.039,.489,0x383632,M.METAL)
 for(let s of [-1,1])q.front(s*.483,-.045,.075,.066,.162,steel,M.METAL)
}
function curbside(b,[index,y],l){
 const [x,z,a]=posts[index],q=ash(b).sub(x,z,a,y)
 switch(index){
 case 0:hydrant(q,l);break
 case 1:trucks(q,l);break
 case 2:advisory(q.sub(0,0,0,-.116),l,null,0,0);break
 case 3:timed(q.sub(0,0,0,-.08),l,null,0,0,0);break
 case 4:intake(q,l);break
 case 5:light(q,l);break
 }
}
const posts=[
 [-312.531,-12.078,half-.045,.194,.517],
 [-312.516,-13.253,.237,.044,.61],
 [-312.45,-52.873,.056,.051,.653],
 [-312.317,-68.261,half-.218,.043,.481],
 [-328.521,-6.701,.007,0,.965],
 [-304.911,-7.374,half+.017,.196,4.012]
]
function redZone(b){
 const f=ash(b)
 // The painted return is narrower than the concrete lip.
 const q=span(f,-312.968,-15.142,-312.932,-10.789)
 q.flat(0,.143,-.089,q.len,.138,0xb3463b,M.MATTE)
 q.sub(0,.013).front(0,.083,0,q.len,.109,0xbf594d,M.MATTE)
}
// California carries straight through the T at Williams. The lone stop
// and its limit line are set back from the two radiused curb returns.
export const williamsStop=[-418.463,-11.401],williamsLamp=[-422.673,-8.198]
function williams(b,[post,base],l){
 const f=ash(b)
 const q=f.sub(...williamsStop,pi+.0061,post)
 stopPost(q,{stop:true,bare:true},l)
 const bar=span(f,-417.965,-10.598,-412.372,-10.586)
 bar.flat(0,.019,0,bar.len,.315,white,M.WHITELINE)
 if(l){
  blockBlades(f.sub(...williamsStop,.0056,post),2.937,'CALIFORNIA','700','2300','WILLIAMS')
  const p=f.sub(-414.139,-14.428,pi+.005)
  p.flat(0,.026,0,2.15,2.582,white,M.SIGN,stopWord())
  const edge=j=>q.p(.425*Math.cos(pi*(j+.5)/4),2.382+.425*Math.sin(pi*(j+.5)/4),.057)
  for(let j=0;j<8;j++)q.b.tri(q.p(0,2.382,.057),edge(j+1),edge(j),0xadaea6,M.METAL)
  for(let h of [2.193,2.618])q.box(0,h,.039,.127,.067,.021,steel,M.METAL)
 }
 light(f.sub(...williamsLamp,half+.0061,base),l)
}
export function yaleSouth(w,insert){
 const f=ash(null),g=w.nav
 avenueMarkings(insert)
 const pole=f.sub(...williamsStop),arm=f.sub(...williamsLamp,half+.0061),bulb=arm.sub(3.61,0)
 g.disc(pole.x,pole.z,.054)
 g.disc(arm.x,arm.z,.167)
 w.light.add(bulb.x,bulb.z,9.772,.524)
 insert(pole.x,pole.z,williams,[g.height(pole.x,pole.z),g.height(arm.x,arm.z)],8.692)
 for(const [i,[[x,z]]]of southStops.entries()){
  const q=f.sub(x,z)
  g.disc(q.x,q.z,i===2?.19:.062)
  insert(q.x,q.z,stop,[i,g.height(q.x,q.z)],8.762)
 }
 for(const [i,[x,z,,radius,size]]of posts.entries()){
  const q=f.sub(x,z)
  if(radius)g.disc(q.x,q.z,radius)
  insert(q.x,q.z,curbside,[i,g.height(q.x,q.z)],size)
 }
 const q=f.sub(-312.938,-12.987)
 insert(q.x,q.z,redZone,null,2.34)
}
