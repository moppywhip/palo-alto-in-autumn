import {M,pi,cos,sin} from '../palette.js'
import {sign,pic} from '../atlas.js'
import {glass} from '../display.js'
import {along} from '../stanfordMall/axis.js'
import {glow,chrome,letters} from '../stanfordMall/shopfront.js'
import {desk} from '../stanfordMall/retail.js'
import {leafPot} from '../stanfordMall/salon.js'
import {shreve as u} from './nPlan.js'
import {sides,paper,walnut,gold,bronze,pane,shopDoor,shell,furnishing,lamps,visit,stool,rug} from './promenade.js'
import {jewelry,dial,wrist} from './jewelry.js'
import {install,block} from './structures.js'

const green=0x025b40,truffle=0x544337,ash=0xb78b6a,light=0xf7ecd6
const teal=0x18465a,oak=0x9f694e,ivory=0xe4cfb9,h=4.237
function insignia(p,x,y,z,w){
 const q=p.sub(x,z,0,y)
 letters(q,0,0,0,w,w*.23,'ROLEX',green,'Fraunces',679,2,false,.026)
 const s=w*.171
 for(let j=-2;j<=2;j++){
  const v=sin(j*.523),t=.54+cos(j*.531)*.47
  q.pipe([v*s*.412,s*.973,.033],[v*s,s*(.9+t*1.13),.041],s*.113,gold,M.CHROME,s*.04,6)
  q.ball(v*s,s*(.899+t*1.13),.043,s*.109,gold,M.CHROME)
 }
 q.box(0,s*.915,.037,.738*s,.131*s,.067,gold,M.METAL)
}
function flutes(f,l,a,b,H){
 const w=b-a,x=(a+b)*.5
 pane(f,a,b,H,0x372d28,-.19,4.434,.175,M.METAL)
 if(!l)return
 const n=Math.ceil(w/.207)
 for(let j=0;j<n;j++){
  const q=f.sub(a+w*(j+.5)/n,-.113,.289)
  q.box(0,(H+4.53)*.5,0,.061,H-4.53,.278,0x625041,M.METAL)
 }
 f.box(x,4.451,-.092,w,.112,.35,truffle,M.METAL)
}
function jamb(q,l,a,b,H){
 const w=b-a
 pane(q,a,b,H,0x8a7b6b,-.027,0,.28,M.TRAVERTINE)
 if(!l)return
 const n=Math.ceil(w/.853)
 for(let i=0;i<n;i++){
  const f=q.sub(a+w*(i+.5)/n,0)
  for(let [y,Y]of [[0,.617],[.631,2.043],[2.057,4.412],[4.427,6.574],[6.589,H]]){
   f.box(0,(y+Y)*.5,-.028,w/n-.007,Y-y,.083,ivory,M.TRAVERTINE,15)
  }
 }
}
function cabinetShowcase(p,l,w,d){
 p.box(0,1.876,.114-d*.5,w,3.768,.226,0x432f26,M.MAPLE)
 p.box(0,1.191,.094,w,.101,d-.087,oak,M.MAPLE)
 p.box(0,2.006,.027,w-.112,1.492,.141,truffle,M.METAL)
 p.box(0,1.336,.177,w-.027,.097,.38,ash,M.MAPLE)
 for(let j=-1;j<=1;j++){
  const q=p.sub(j*w*.286,.167)
  q.box(0,1.661,.023,.469,.599,.112,green,M.FABRIC)
  wrist(q.sub(0,.103,0,1.414),l,light,j?gold:chrome,2.397)
  q.box(0,2.374,.183,.192,.019,.167,glow,M.GLOW)
 }
 if(l)sign(p,0,2.306,.114,.676,.129,'ROLEX',gold,'Fraunces',610,3)
}
function coastal(){
 return pic('329 dial',229,346,(c,w,h)=>{
  let g=c.createLinearGradient(0,0,0,h)
  g.addColorStop(0,'#1f6586');g.addColorStop(.33,'#65a3bd')
  g.addColorStop(.5,'#cebc97');g.addColorStop(1,'#e6dccc')
  c.fillStyle=g;c.fillRect(0,0,w,h)
  c.translate(114,184);c.rotate(.265)
  for(let j=-7;j<=7;j++){
   c.fillStyle='#958574';c.fillRect(-28,j*11,56,10)
   c.fillStyle='#e0c599';c.fillRect(-12,j*11,24,10)
  }
  for(let [r,a]of [[58,'#be9d70'],[53,'#dbded1'],[49,'#b58b63'],[44,'#e4ebd9']]){
   c.fillStyle=a;c.beginPath();c.arc(0,0,r,0,pi*2);c.fill()
  }
  c.fillStyle='#423c32'
  for(let i=0;i<12;i++){c.fillRect(-1.7,-41,3.4,8);c.rotate(pi/6)}
  c.rotate(1.061);c.fillRect(-1.8,-32,3.6,37)
  c.rotate(-1.993);c.fillRect(-1.4,-25,2.8,31)
 })
}
function front(f,_,l){
 let H=7.769
 for(let [a,b]of [[0,.811],[3.327,4.024],[6.567,9.159],[12.672,u.w]])jamb(f,l,a,b,H)
 for(let [a,b]of [[.811,3.327],[4.024,6.567],[9.159,12.672]])flutes(f,l,a,b,H)
 shopDoor(f,u,l,4.459,truffle,-.87,gold,2.69)
 for(let s of sides)f.box(u.entry+s*1.214,2.209,-.569,.097,4.41,.648,truffle,M.METAL)
 f.box(u.entry,4.338,-.518,2.584,.198,.824,bronze,M.METAL)
 insignia(f,7.847,4.625,.037,1.923)
 for(let [a,b]of [[.812,3.326],[9.169,12.66]]){
  const c=(a+b)*.5
  f.box(c,.118,-.342,b-a,.173,.789,ivory,M.TRAVERTINE)
  glass(f,c,b-a,.137,4.377,-.271,.47)
  cabinetShowcase(f.sub(c,-.894),l,b-a,1.028)
 }
 // The projecting two-faced clock sits just before the corner.
 const c=f.sub(12.698,.552,pi*.5,3.831)
 c.box(0,0,0,.843,1.176,.254,bronze,M.METAL)
 for(let s of sides){
  f.pipe([12.698,3.831+s*.408,.02],[12.698,3.831+s*.408,.459],.032,bronze,M.METAL)
  const q=c.sub(0,.216*s,s===1?0:pi)
  dial(q.sub(0,0,0,-.118),.308)
  sign(q,0,.363,.009,.446,.069,'ROLEX',gold,'Fraunces',690,2)
 }
}
function side(q,w,l){
 let f=q.sub(-w/2,0)
 for(let [a,b]of [[0,1.018],[4.071,6.327],[9.516,w]])jamb(f,l,a,b,7.769)
 for(let [a,b]of [[1.018,4.071],[6.327,9.516]]){
  flutes(f,l,a,b,7.769)
  glass(f,(a+b)*.5,b-a,.124,4.367,-.144,.443)
  pane(f,a,b,.129,ivory)
 }
 insignia(f,5.199,4.646,.037,1.682)
 cabinetShowcase(f.sub(2.544,-.902),l,3.069,1.17)
 const p=f.sub(7.921,-.691)
 p.box(0,2.151,0,3.164,4.321,.147,bronze,M.MAPLE)
 if(l)sign(p,0,2.07,.083,2.586,3.689,coastal(),light,'Sans',400,0,true)
}
// Veined walnut wall with the two recessed blue banquettes.
function banquette(q,l,w,d){
 const v=d*.5
 q.box(0,2.14,.061-v,w,4.28,.17,walnut,M.MAPLE)
 q.box(0,1.897,.143-v,w-.341,3.689,.127,ivory,M.TRAVERTINE)
 q.box(0,3.709,.232-v,w-.493,.033,.201,glow,M.GLOW)
 if(l)for(let i=-27;i<=27;i++)q.box(i*w*.0165,2.47,.24-v,.016,2.381,.038,0xdac1a9,M.MAPLE)
 insignia(q,0,2.323,.313-v,1.404)
 for(let s of sides){
  const t=q.sub(s*w*.239,.192)
  t.box(0,.246,-.029,2.534,.412,.627,oak,M.MAPLE)
  t.box(0,.465,-.015,2.519,.123,.591,teal,M.FABRIC)
  for(let k=-3;k<=3;k++){
   t.box(k*.359,.988,-.262,.352,.988,.167,k%2?teal:0x1c5263,M.FABRIC)
  }
 }
}
function pendants(p,l){
 for(let i=-1;i<=1;i++)for(let s of sides){
  const x=i*1.367+.127*s,z=s*(.335+cos(i*.71)*.158),y=2.632+.234*cos(i*5.132+s*1.412)
  p.pole(x,z,y,h-y,.009,truffle,M.METAL)
  p.ball(x,y,z,.313,chrome,M.CHROME,.263,.296,12)
  p.ball(x,y-.178,z,.205,glow,M.GLOW,.157,.21,10)
 }
}
export function shreveShop(plan){
 shell(plan,u,{front:2,height:h,wallColor:ivory,finish:0xd8d0c0})
 const q=u.q,flank=along(q,u.p[1],u.p[2])
 const put=(...r)=>furnishing(plan,u,...r)
 install(plan,q.sub(u.w/2,0),(f,_,l)=>front(f.sub(-u.w/2,0),_,l),null,7.341)
 install(plan,flank,(f,_,l)=>side(f,flank.len,l),null,5.651)
 for(let [a,b]of [[.037,4.11],[6.483,12.691]])block(plan,q.sub((a+b)*.5,-.617),b-a,1.312)
 block(plan,flank.sub(0,-.681),flank.len,1.371)
 put(6.559,-6.331,0,11.18,8.673,(p,l,w,d)=>rug(p,w,d,0xccc3b1,0x918170),null,false)
 put(5.935,-6.337,0,4.709,1.191,jewelry,[oak,bronze,light,1,.776])
 put(5.935,-6.337,0,4.736,1.191,pendants,null,false)
 for(let x of [4.342,7.541])put(x,-5.263,0,.558,.558,stool,[0x14786a,bronze])
 put(11.564,-6.278,pi*.5,6.314,1.01,banquette)
 for(let s of sides){
  const z=-6.278+1.509*s
  put(10.458,z,0,.833,.798,(p,l,w,d)=>{
   p.box(0,.334,0,.372,.669,.519,walnut,M.MAPLE)
   p.box(0,.708,0,w,.073,d,paper,M.TRAVERTINE)
   if(l){
    p.pole(0,0,.743,.184,.053,gold,M.METAL,.041,9)
    for(let j=-1;j<=1;j++)p.ball(j*.054,.948,0,.053,paper,M.PLA,.047,.05,5)
   }
  })
  put(9.639,z,0,.526,.533,stool,[teal,bronze])
 }
 for(let z of [-3.229,-6.452,-8.893])
  put(.738,z,-pi*.5,z<-8?1.87:2.741,.97,jewelry,[oak,bronze,ivory,1,.813])
 put(3.092,-11.344,-pi*.25,3.113,.855,jewelry,[ash,gold,paper,1])
 put(9.813,-11.531,pi*.25,3.153,.81,jewelry,[ash,gold,paper,1])
 put(6.675,-12.01,0,2.943,.822,(p,l,w,d)=>desk(p,l,w,d,oak,M.MAPLE,bronze,'ROLEX',green))
 put(6.531,-13.92,0,3.433,.238,(p,l,w,d)=>{
  p.box(0,h/2,0,w,h,d,ivory,M.TRAVERTINE)
  insignia(p,0,1.937,.151,1.726)
 })
 put(2.167,-2.024,0,.797,.811,(p,l)=>leafPot(p,l,1.3,ivory))
 lamps(plan,u,[[2.219,-2.512,2.227,-9.356,5],[5.424,-2.069,5.428,-10.18,4],[8.329,-2.231,8.311,-11.322,4],[10.549,-2.874,10.529,-9.586,5],[3.828,-9.144,8.267,-13.553,3]],h,.083,0xd1bdad)
 visit(plan,u,[[6.276,-4.706,-1.523,29],[6.143,-7.701,1.763,25,0x262b29],[8.295,-8.126,2.163,33],[2.51,-5.666,-2.993,30],[2.372,-6.674,2.15,34],[6.139,-12.997,1.224,35,0x302e28],[6.681,-10.991,-1.588,24]])
}
