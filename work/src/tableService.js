// Metres in the setting's frame. +Z runs back towards the seated diner.
// X is mirrored to pass on the aisle side of each place setting.
import {sin,cos,pi,mix,smooth,hypot,max,min} from './palette.js'
import {pose,Stride,walk} from './pose.js'
import {shoulders} from './person.js'

// Hip mark, stance, approach direction, step length, presentation angle.
// Two patio covers are reached from behind the chairs. The bar and
// window tables have space to serve across the end of the tabletop.
const run={
 'coho-lounge':[-1,.787,.434,.518,pi/2,.734,.492],
 'coho-counter':[1,.787,.434,.518,pi/2,.734,.492],
 'coho-stage':[-1,.787,.434,.518,pi/2,.734,.492],
 'odori-glass':[-1,.816,.09,.129,pi/2,.74,.113],
 'odori-wave':[-1,.816,.09,.129,pi/2,.74,.113],
 'odori-counter':[1,.791,.592,.674,pi/2,.788,.594],
 'odori-corner':[-1,.791,.592,.674,pi/2,.742,.594],
 'star-sherman':[-1,.801,.086,.201,pi/2,.843,.21],
 'star-corner':[1,.777,.073,.192,pi/2,.768,.187],
 'star-sun':[1,.8,.098,.136,pi/2,.863,.185],
 // At the entrance the first pair sits farther back against the wall.
 '271-2b':[1,.916,.12,.116,pi/2,.823,.185],
 '585-dining':[1,.678,.143,.391,pi/2,.832,.158],
 '585-bar':[-1,.704,.175,.286,pi/2,.766,.173],
 '271-bar':[1,.171,-.936,-1.537,0,.647,-1.542],
 '271-window':[-1,.714,.407,.432,pi/2,.791,.527],
 '271-curb':[1,.789,.101,.094,0,.742,.087],
 shibori:[1,.626,.174,.478,pi/2,.822,.163],
 poppies:[-1,.712,.141,.168,.407,.657,.099],
 teal:[1,.688,.145,.39,pi/2,.783,.143],
 oak:[-1,.442,.605,1.287,pi/2,.697,.795],
 sun:[-1,.394,.672,1.217,pi/2,.71,.884]
}
export const aisle=q=>run[q.table.id]?.[0]??-q.side
export const setDown=1.97,awayAt=3.24
// Angles from the diner’s forward direction. Leave space for a server
// during delivery and turn back toward the face for the portrait.
const angles={'odori-glass':-2.9,'odori-wave':-2.87,'odori-counter':2.489,'odori-corner':-2.47,'271-window':-2.996,'271-curb':3.023,shibori:2.038,teal:3.013,poppies:-3.034,oak:-2.972,sun:3.125}
// At the first high table, frame the plate over the open corner. A
// tighter arc towards the aisle catches the yellow sprays on the cooler.
const portraits={'odori-glass':2.592,'odori-wave':2.546,'odori-counter':-2.316,'odori-corner':2.317,'271-2b':-2.565,'271-12b':-2.407,'271-bar':-2.293,'271-window':1.548,teal:-2.142,oak:1.398}
export const portraitAngle=q=>portraits[q.table.id]??1.997*q.side
export const deliveryAngle=q=>angles[q.table.id]??aisle(q)*2.756
// Wrist rise in millimetres as the hand passes from the foot to the
// china rim. The final part is steeper as the tip crosses the bevel.
const carry=[-33.58,-28.7,-23.8,-18.85,-13.86,-8.83,-3.81,1.26,6.67,12.59,18.51,
  24.48,30.45,36.43,42.39,47.45,53.02,58.99,64.69,71.99,79.76]
// Profile samples under the two flat, rectangular settings. The
// sheet tray has a nearly level base, the ceramic platter rises
// gently before its fired lip. Each value includes fingertip depth.
const rimTray=[-37.86,-33.77,-29.81,-25.67,-21.52,-17.49,-13.19,-9.08,
  -4.65,-.11,5.05,10.37,16.19,21.75,27.2,32.85,40.09,48.58,58.35,67.43,76.22]
const rimPlatter=[-33.58,-28.7,-23.76,-18.72,-13.76,-8.73,-3.71,1.36,6.73,
  12.39,17.89,23.45,29.07,34.35,39.78,45.19,51.62,57.71,63.5,71.17,80.23]
function rise(u,small,item){
 const height=item>=10?carry:item>=8?rimPlatter:item>=6?rimTray:carry
 const t=u*20,i=min(19,Math.floor(t)),h=mix(height[i],height[i+1],t-i)
 return .001*(small?.98*h:h)
}
export function handoff(q,b){
 const t=b.t,f=q.table.plate,away=smooth(2.11,awayAt,t)
 if(t>=awayAt)return {position:[f.x,f.y,f.z,f.a]}
 const [s,x,z,turn,path,length,angle]=run[q.table.id]||[-q.side,.867,.12,.116,pi/2,.823,.185]
 const stride=1.064
 const stop=smooth(.018,1.123,t)
 const distance=length*(1-stop+away),bend=smooth(.938,1.685,t)*(1-smooth(1.843,2.467,t))
 const pizza=b.item===3,bao=b.item===2,bar=!!q.table.bar
 const release=smooth(1.803,2.029,t)
 const slide=pizza?0:smooth(1.312,1.806,t)
 // At the tall counter, clear the steel drip tray before the hand
 // rotates and drops. The elbow swings out over the work top.
 const out=bar?smooth(1.909,2.422,t):smooth(2.009,2.58,t)
 const drop=bar?smooth(2.266,2.786,t):out
 const shoulder=bar?turn:mix(path,turn,smooth(.421,1.161,t)*(1-smooth(2.067,2.769,t)))
 const v=(s>0?pi:0)+s*shoulder
 const ax=x+cos(path)*distance,az=z+sin(path)*distance
 const root=f.p(s*ax,0,az)
 const long=path>1.4
 const u=1-smooth(q.venue===1?.645:.789,1.726,t)
 const early=1-smooth(.12,.83,t)
 const sideX=bar?.015:long?x-(q.table.id==='shibori'?.15:.118)+.14*early:.233
 const sideZ=bar?-.329:long?z-(q.table.high?.39:.51):-.024
 const X=(sideX+cos(path)*length*(1-stop))*u
 const Z=(sideZ+sin(path)*length*(1-stop))*u
 // Move the rim clear of the water glass while the plate is high.
 const lift=.245*(1-smooth(1.146,1.914,t))
 // Keep the long edges across the server’s palm in the aisle. Turn
 // the tray to face the diner before easing the fingers out.
 const rectangular=q.venue===4||q.venue===5,turnIn=smooth(.338,1.379,t)
 const rotation=rectangular?path*(1-turnIn):.125*u
 const position=t>=setDown?[f.x,f.y,f.z,f.a]:[...f.p(s*X,lift,Z),f.a+s*rotation]
 // Support the china underneath. The pizza pan sits on a wire trivet.
 const radius=[.156,.151,.145,.159,.15,.156,.144,.144,.151,.151,.153,.153][b.item]
 const alpha=rectangular?rotation+.128*turnIn:bar?angle:mix(angle,path,smooth(.064,.836,1-stop))
 const tilt=.61*slide*(1-smooth(1.977,2.41,t))
 const edge=.108+slide*(.0555-.016*slide)
 const reach=(pizza?.115:bao?.973*edge:edge)+.097*release
 const rim=rectangular?rotation:alpha
 const gripX=X+radius*cos(rim)+reach*cos(alpha)
 const gripZ=Z+radius*sin(rim)+reach*sin(alpha)
 const dx=ax-gripX,dz=az-gripZ
 const k=q.venue===2?44:45,scale=q.venue===2?.973:1
 // Include the fingertip pads under the rolled rim. The wire stand
 // under the pizza tray contacts the palm farther back.
 const handHeight=f.y-q.base+lift+(pizza?.05627:rise(slide,bao,b.item)-.00188-.00065*smooth(.74,.93,slide))
 const wrist=[
  mix(dx*cos(shoulder)+dz*sin(shoulder),.123,out)/scale,
  mix(handHeight+(pizza?.028*smooth(.41,.91,release):.012*smooth(.002,.111,release)+.017*release)+(bar?.047*out:0),.984,drop)/scale,
  s*mix(dz*cos(shoulder)-dx*sin(shoulder),.232,out)/scale
 ]
 const swing=min(1,smooth(.001,.323,distance)*smooth(.017,.28,length-distance))
 const joint={d:s,wrist,tilt,bend:bar?.57*bend:bend,open:bar?smooth(2.04,2.563,t):out,turn:s*(shoulder-alpha),over:bar?smooth(.222,1.251,t)*(1-smooth(1.932,2.582,t)):0}
 return {position,root,yaw:f.a+v,scale,k,joint,cycle:-distance/stride,swing,stride,
  fade:smooth(0,.178,t)*(1-smooth(2.95,awayAt,t))}
}

export function serverPose(out,j,d,t){
 const {swing,cycle,stride,k,scale,joint}=d
 pose(out,j,walk,t,cycle,swing,0,k,2.18,0,stride/scale,shoulders(k),null,{raise:0,foot:0,tray:joint})
}
export function bringOrder(scene,q,b,d){
 const c=scene.crowd
 // Reserve space for the player and the preceding animation samples.
 if(!d.root||!c||c.used+4*Stride>c.joints.length||scene.count>=2045)return
 const a=b.runner??={act:walk,k:d.k,c:q.venue===6?0x393135:q.venue===5?0x2a3541:q.venue===4?0x252526:q.venue===3?0x212226:q.venue===1?0x202632:0x36534c,s:d.scale}
 const [x,,z]=d.root
 serverPose(c.joints,c.used,d,b.t)
 scene.attendant=scene.count
 c.emitPose(scene,a,x,q.base,z,d.yaw,0,b.t,true,d.fade)
}
