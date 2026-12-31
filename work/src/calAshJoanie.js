// Address 405. The two independently lit signs meet at the north-east
// corner. The entrance faces California and the long counter faces Ash.
import {M,pi,tint} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {entry,glazing,room,counter,tablet} from './display.js'
import {service,downpipe,pane,aluminum,enamel,ink} from './calAshMasonry.js'
import {chair} from './calAshPatios.js'
import {slope,pendant} from './calAshShop.js'
import {crook} from './calAsh417.js'

const x=-8.281,z=13.154,W=10.031,D=25.247,top=10.878
const straw=0xe8d19a,honey=0xd5bc84,pit=0x9f8662,rose=0x782934,belt=0x81343b
const trim=0x2c2525,green=0x214738,oak=0x905638,cream=0xf4e5c8,blue=0x506878
function print(){
 return pic('Joanies double corner',438,187,(g,w,h)=>{
  g.fillStyle='#333034'
  g.strokeStyle='#333034';g.lineWidth=7
  g.beginPath();g.ellipse(219,93,204,85,-.022,0,2*pi);g.stroke()
  textFit(g,'Joanie’s',217,73,324,77,'Script',530,'#333034',1)
  g.fillRect(91,117,257,4)
  textFit(g,'C A F E',216,142,226,27,'Sans',810,'#333034',26)
 })
}
function corner(q,l,s){
 const w=3.017
 q.box(s*w/2,3.769,.047,w,1.214,.094,0xf1e7cd,M.STUCCO,29)
 if(l){
  q.front(s*w/2,3.771,.104,w*.917,1.155,0xe7dbc9,M.SIGN,print())
  for(let i=0;i<(s>0?3:4);i++)
   crook(q,l,s*(s>0?.523+i*.931:.214+i*.916),4.39,.086,ink,.527)
 }
 const face=s*w,d=1.113
 q.b.quad(q.p(-s*d,2.934,d),q.p(face,2.934,d),q.p(face,3.211,.011),q.p(0,3.211,.011),rose,M.MATTE)
 q.front((face-s*d)/2,2.801,d,w+d,.273,rose,M.FABRIC)
 q.box((face-s*d)/2,2.668,d,w+d,.029,.033,ink,M.METAL,47)
}
function burgundy(p,l,x,w,label=false){
 const q=p.sub(x,.017),d=1.026
 slope(q,l,w,4.352,d,1.284,rose,'',enamel,'Script',.272,.407)
 if(l&&label)sign(q,0,2.866,d+.023,w*.849,.373,'Joanie’s Cafe',cream,'Script',530,0,false,true)
}
function pier(q,x,X,y=0,h=3.243){
 q.box((x+X)/2,y+h/2,-.162,X-x,h,.342,straw,M.STUCCO,13)
}
function window(q,l,a,b){
 const u=(a+b)/2,w=b-a
 pier(q,a,b,0,.913)
 if(!l)q.front(u,2.027,-.082,w,2.328,0x534a3d,M.GLASS)
 else glazing(q,u,w,.89,3.196,Math.ceil(w/1.123),trim,l,-.149,0,.052,.317)
 q.box(u,.916,-.024,w+.047,.071,.31,0x9d815b,M.CONCRETE,31)
}
function ashSide(p,l){
 const bays=[[.331,2.752],[3.859,8.122],[11.764,15.871]]
 let left=0
 for(let [a,b]of bays){
  pier(p,-a,-left)
  window(p,l,-b,-a)
  left=b
 }
 pier(p,-D,-left)
 corner(p,l,-1)
 burgundy(p,l,-5.651,5.273,true)
 burgundy(p,l,-13.777,4.528)
 burgundy(p,l,-23.107,3.984)
 if(l){
  for(let x of [-21.848,-23.819]){
   pane(p,l,x,1.578,.059,1.506,2.117,0xbfa880,0x5a5d54,1,1)
   for(let i=0;i<5;i++)p.box(x+(i-2)*.29,1.573,.178,.042,2.123,.058,straw,M.STUCCO,13)
   for(let i=0;i<=7;i++)p.box(x,.537+i*.297,.181,1.506,.044,.06,straw,M.STUCCO,29)
  }
  service(p,l,-22.924,.099,0x634837,1.033,2.536)
  downpipe(p,l,-24.912,10.67,.114,0xd1b883)
 }
}
function entrance(q,l){
 pier(q,0,.348)
 pier(q,2.815,3.997)
 pier(q,8.154,W)
 window(q,l,3.997,8.154)
 corner(q,l,1)
 burgundy(q,l,5.954,5.666,true)
 const p=q.sub(1.582,-.347)
 const w=2.469
 if(!l)return p.front(0,1.614,0,w,3.066,0x352a23,M.GLASS)
 entry(p,0,0,2.116,3.148,belt,l,'405',true,2.568,.158,true)
 for(let s of [-1,1])glazing(p,s*1.154,.183,.177,3.134,1,trim,l,0,2.579,.041,.386)
 p.box(0,.119,.231,w,.103,.736,0x99694a,M.STONE,17)
 p.flat(0,.176,.388,1.746,.424,0x67554b,M.MATTE)
 p.box(.574,1.667,.112,.533,.312,.064,0xd9cfae,M.MATTE,31)
 sign(p,.574,1.694,.148,.483,.099,'BREAKFAST',trim,'Sans',713,4)
 sign(p,.574,1.587,.148,.419,.087,'8 am – 2 pm',trim,'Sans',580,1)
}
const streetBays=[[1.932,1.492,1.597],[4.336,.791,1.524],[6.918,1.787,1.582]]
const sideBays=[[3.496,1.013,.987],[6.762,.948,.977],[8.669,.949,.988],[11.351,1.986,1.528],
 [15.061,1.999,1.524],[17.891,.97,.998],[19.771,1.031,1.048],[21.941,.966,1.04],[23.988,1.859,1.509]]
// Split the plaster where each row of casements cuts through it. The
// small square Ash windows are recessed as far as the larger pairs.
function upper(q,l,a,b,bays,dy=0){
 const panel=(x,X,y,Y)=>q.front((x+X)/2,(y+Y)/2,0,X-x,Y-y,straw,M.STUCCO,
  [(x-a)/2.4,(y-3.157)/2.4,(X-a)/2.4,(Y-3.157)/2.4])
 let left=a
 for(const [x,w,h,glass,blinds,first=0]of bays){
  const lo=x-w/2,hi=x+w/2
  panel(left,lo,3.157,top)
  left=hi
  let y=3.157
  for(let j=first;j<2;j++){
   const Y=5.767+j*2.824+dy
   panel(lo,hi,y,Y-h/2)
   y=Y+h/2
   if(!l){
    q.front(x,Y,.002,w,h,glass,M.WINDOW)
    continue
   }
   const wide=w>1.451
   q.box(lo-.016,Y,-.103,.032,h,.206,honey,M.STUCCO,4)
   q.box(hi+.016,Y,-.103,.032,h,.206,honey,M.STUCCO,8)
   q.box(x,Y+h/2+.017,-.103,w,.034,.206,pit,M.STUCCO,32)
   q.box(x,Y-h/2,-.082,w+.067,.061,.268,tint(straw,.97),M.CONCRETE,61)
   pane(q,1,x,Y,-.221,w,h,0xbdb5a7,glass,!wide&&h>1.348?2:1,wide?2:1,blinds===j,.041)
  }
  panel(lo,hi,y,top)
 }
 panel(left,b,3.157,top)
}
function upstairs(q,p,l){
 const y=3.157
 q.box(W/2,(y+top)/2,-D/2,W,top-y,D,straw,M.STUCCO,52)
 q.box(W/2,top+.009,-D/2,W+.049,.073,D+.073,0xd6bd8c,M.CONCRETE,31)
 const rear=q.sub(W,-D,pi)
 upper(q,l,0,W,streetBays.map(([x,w,h],i)=>[x,w,h,i===1?0x455862:0x516d83,i===2?0:-1]))
 upper(p,l,-D,0,sideBays.map(([x,w,h],i)=>[-x,w,h,i%2?0x5c7280:blue,(4-i%4)%4]).reverse(),.027)
 upper(rear,l,0,W,[[8.148,.836,1.069,0x546e7b,1,1]])
 rear.box(4.337,11.034,-.167,5.224,.307,.328,straw,M.STUCCO,31)
 rear.box(4.337,11.198,-.156,5.267,.073,.371,0xd6bd8c,M.CONCRETE,31)
 if(!l)return
 q.box(.258,7.618,.114,.347,6.592,.233,0xe3cd96,M.STUCCO,29)
 q.box(W-.129,7.617,.067,.276,6.519,.173,honey,M.STUCCO,29)
 for(let d of [3.012,8.837,11.392,17.443,23.389]){
  q.pole(4.421,-d,10.918,.347,.149,0xc3bcab,M.TIN,.178,6,false)
  q.pole(4.421,-d,11.257,.137,.339,aluminum,M.TIN,.173,7,'end')
 }
 for(let x of [4.061,8.742])downpipe(rear,l,x,10.738,.118,straw)
}
function banquet(q,l){
 q.box(0,.754,0,1.167,.317,.739,oak,M.PLANK,31)
 for(let s of [-1,1]){
  chair(q.sub(0,.681*s,s>0?pi:0,.163),1,0x55362c)
  if(l!==2)continue
  q.pole(.208,s*.174,.914,.114,.043,enamel,M.GLAZE,.049,7,'end')
  q.pole(.208,s*.174,1.028,.007,.038,0x4b342a,M.MATTE,.038,6,'end')
  q.pole(-.109,s*.224,.916,.031,.112,cream,M.GLAZE,.127,7,'end')
  q.pole(-.109,s*.224,.949,.038,.084,0xd7a15f,M.MATTE,.086,7,'end')
 }
 q.box(-.409,.999,0,.057,.157,.14,enamel,M.MATTE,31)
}
function kitchen(q,l){
 room(q.sub(W/2,0),W-.247,3.161,16.239,0xe3c98b,0xa8704b,0xddc398,.165,.011,-1)
 q.box(W/2,1.595,-D,W,3.163,.094,honey,M.STUCCO,13)
 q.box(W,1.579,-D/2,.089,3.222,D,honey,M.STUCCO,13)
 for(let [x,z]of [[1.278,-4.889],[1.352,-7.184],[1.371,-10.932],[1.413,-13.52],[5.162,-1.487],[7.581,-1.612],[5.342,-3.866]]){
  banquet(q.sub(x,z),l)
  pendant(q,x,z,3.125,2.107,0xc49a52,.194)
 }
 const bar=q.sub(6.772,-8.726,pi/2)
 counter(bar,7.137,1.173,.936,0x814129,0xd9aa7e)
 tablet(bar,2.547,.083,1.187,l)
 for(let i=-2;i<=2;i++){
  const x=i*1.358
  bar.pole(x,.918,.157,.597,.046,aluminum,M.CHROME,.047,6,false)
  bar.pole(x,.918,.749,.125,.217,0x9f4535,M.MATTE,.216,8,'end')
  if(l===2)for(let j=0;j<=5;j++)
   bar.pole(x,-.296,1.175+j*.023,.024,.173,enamel,M.GLAZE,.184,7,'end')
 }
 const post=q.sub(3.637,-3.475)
 post.box(0,1.621,0,.463,3.214,.451,oak,M.PLANK,15)
 for(let j=0;j<2;j++){
  const p=post.sub(0,0,j*pi/2)
  p.box(0,2.348,.241,.414,.28,.053,cream,M.METAL,31)
  sign(p,0,2.351,.272,.367,.173,j?'TEA':'CAKE',j?green:rose,'Serif',700,4)
  p.front(0,1.866,.234,.349,.448,0x704631,M.PLANK)
  p.front(0,1.866,.237,.304,.392,0xefdaa8,M.MATTE)
  p.disk(0,1.889,.241,.124,.119,0xb66442,M.METAL,9)
 }
}
export function joanie(f,l){
 const q=f.sub(x,z,pi),p=f.sub(x,z,-pi/2)
 upstairs(q,p,l)
 entrance(q,l)
 ashSide(p,l)
 if(l)kitchen(q,l)
}
