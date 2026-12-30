// The nine illuminated ribbons roll from the bottle wall overhead.
// Draw the halves of the glass in the local arc length of each ribbon
// so the circles stay circular as the surface turns through 90 degrees.
import {M,pi,TAU,cos,sin,rng} from '../palette.js'
import {pic,sign} from '../atlas.js'
import {bottle} from '../stanfordMall/merch.js'
import {lamp} from '../stanfordMall/retail.js'
import {diningSeat} from '../benches.js'
import {install} from './structures.js'
import {sides} from './promenade.js'
import {tableBlock} from './dining.js'
import {mezze as u} from './eePlan.js'

const cream=0xfff7e1,garnet=0x7a4024,swirl=0x342b28,blue=0x182747
const gilt=0xac8247,maple=0xbd875c,cork=0xd8b378,bronze=0x584536,almond=0xbc9970
const coal=0x211d1c,tin=0xb1a991,bright=0xffe2a0,pitch=.628,R=1.572,H=4.589
const face=u.q.sub(18.807,-.484,pi)
function roundel(k){
 return pic('Zaytinya • olive '+k,246,246,(g,w,h)=>{
  g.fillStyle='#ecdbc7';g.fillRect(0,0,w,h)
  g.save();g.translate(w/2,h/2);g.rotate(k*pi*.5)
  g.beginPath();g.arc(0,0,w*.436,0,TAU);g.clip()
  let p=g.createLinearGradient(0,-w*.441,0,w*.442)
  for(let [x,c]of [[0,'#073d35'],[.312,'#4aa38f'],[.489,'#8ecac0'],[.499,'#172023'],[.516,'#1d1d22'],[.532,'#f8ede1'],[.722,'#dbdde0'],[1,'#857f83']])p.addColorStop(x,c)
  g.fillStyle=p;g.fillRect(-w/2,-h/2,w,h)
  g.restore()
  g.beginPath();g.arc(w/2,h/2,w*.44,0,TAU)
  g.strokeStyle='#221b1b';g.lineWidth=10.8;g.stroke()
 })
}
function vault(f,_,l){
 const bend=H-R,flat=bend-.962,turn=flat+pi*.5*R
 function at(x,s,out=0){
  const a=Math.max(0,Math.min(pi*.5,(s-flat)/R))
  const r=R-out
  return f.p(x,s<flat?.962+s:bend+r*sin(a),R-r*cos(a)+Math.max(0,s-turn))
 }
 const n=l?4:2
 for(let i=-4;i<=4;i++){
  const x=i*pitch
  for(let j=0;j<9;j++){
   const k=(j+(Math.abs(i)%3)+i*3+21)%4
   const [a,b,c,d]=roundel(k)
   const count=j<3||j===8?1:n
   for(let m=0;m<count;m++){
    const t=(j+m/count)*pitch,z=(j+(m+1)/count)*pitch
    f.b.quad(at(x-pitch*.5,t),at(x+pitch*.5,t),at(x+pitch*.5,z),at(x-pitch*.5,z),0xffede1,M.LIT,null,
      [a,b+(d-b)*m/count,c,b+(d-b)*(m+1)/count])
   }
  }
 }
 for(let i=0;i<=9;i++){
  const x=pitch*(i-4.5)
  for(let j=0;j<9*n;j++){
   const a=j*pitch/n,b=a+pitch/n
   f.b.tube(at(x,a,.031),at(x,b,.031),.024,.024,coal,M.METAL,l?6:4,false)
  }
 }
 f.box(0,H+.034,2.157,5.839,.149,1.32,bronze,M.MAPLE)
 f.box(0,H-.034,2.716,5.841,.069,.118,swirl,M.METAL)
 for(let s of sides){
  f.box(s*3.369,H*.519,1.224,1.07,H*1.038,2.679,almond,M.TRAVERTINE)
  f.box(s*3.959,H*.513,1.121,.176,H*1.044,2.862,cream,M.STUCCO)
  f.box(s*2.883,H*.516,-.049,.118,H*1.024,.116,bronze,M.METAL)
  f.box(s*2.819,1.526,.259,.038,1.981,.413,coal,M.METAL)
 }
 const q=f.sub(2.806,.028,pi/2)
 sign(q,1.346,2.206,.012,1.615,.379,'Share Mezze,',bright,'Snell Roundhand',580,1,true)
 sign(q,1.346,1.865,.012,1.946,.361,'Make Memories',bright,'Snell Roundhand',584,1,true)
}
function wine(f,_,l){
 const R=rng(62983)
 f.box(0,.418,.247,5.651,.839,.642,coal,M.METAL)
 f.box(0,.908,.319,5.644,.147,.684,swirl,M.STONE)
 f.box(0,1.051,.131,5.634,.16,.479,cream,M.GLOW)
 const spirits=[0x572c1d,0x968b65,0x7d3012,0x425132,0x8c9c89,0x91663c,0xb97621,0x56899a]
 for(let [a,b,y]of [[-2.808,.317,1.632],[1.579,2.805,1.632],[-2.805,-.946,2.254],[.321,2.211,2.254],[-2.796,2.798,1.175]]){
  f.box((a+b)*.5,y,.266,b-a,.053,.419,coal,M.METAL)
  const n=Math.floor((b-a)/.192)
  for(let j=0;j<n;j++){
   const p=f.sub(a+(.437+j)*(b-a)/n,.281,R.b(-.462,.362),y+.028)
   const c=R.pick(spirits)
   if(!l||R()>.885)continue
   bottle(p,c,l,R.b(1.236,1.793),2,tin)
   p.box(0,.129,.068,.092,.086,.007,R.pick([cream,gilt,blue,0x90402a]),M.MATTE)
   if(l===2)bottle(p.sub(.077,.091,0,.002),R.pick(spirits),l,1.036,2)
  }
 }
 for(let j=-4;j<=4;j++){
  const x=j*.604
  f.box(x,.402,.614,.587,.763,.067,0x55514b,M.METAL)
  f.box(x,.693,.696,.334,.032,.064,tin,M.CHROME)
  if(!l)continue
  for(let k=-2;k<=2;k++)f.pole(x+k*.101,.579,.981,.127,.032,tin,M.CHROME,.039,9)
 }
}
function stools(q,k,l){
 const w=.48
 q.pole(0,0,.666,.089,.223,garnet,M.FABRIC,.252,16)
 q.pole(0,0,.619,.058,.24,maple,M.MAPLE,.248,13)
 for(let s of sides){
  q.beam([.238*s,.005,.221],[.177*s,.667,.157],.037,.041,maple,M.MAPLE)
  q.beam([.239*s,.005,-.205],[.209*s,.922,-.181],.039,.047,maple,M.MAPLE)
  if(l)q.pipe([.224*s,.896,-.13],[.224*s,.896,-.167],.015,bronze,M.METAL,.013,6)
 }
 for(let j=0;j<(l?10:4);j++){
  const n=l?10:4
  const at=t=>[w*.605*sin(t),.917,-.229+.29*(1-cos(t))]
  const p=at(-1.042+j*2.084/n),b=at(-1.042+(j+1)*2.084/n)
  q.beam(p,b,.181,.031,maple,M.MAPLE)
 }
 q.box(0,.27,.191,.446,.036,.052,gilt,M.METAL)
 q.box(0,.266,.347,.41,.043,.052,gilt,M.METAL)
 for(let s of sides)q.box(.19*s,.266,.277,.027,.032,.173,gilt,M.METAL)
}
function bar(f,_,l){
 f.box(0,.499,-.124,7.793,.994,.642,0xa37a54,M.MAPLE)
 f.box(0,.563,.206,7.778,.842,.082,0xe9cba3,M.TRAVERTINE)
 f.box(0,.994,0,7.956,.067,.881,0xffb76b,M.GLOW)
 f.box(0,1.049,.027,8.094,.078,1.048,coal,M.STONE)
 f.box(0,1.085,.027,8.101,.022,1.057,swirl,M.GLASS)
 if(!l)return
 for(let i=0;i<78;i++)f.box((i-38.5)*.099,.578,.251,.096,.832,.033,i%2?0xdcc29c:0xe5c59a,M.TRAVERTINE)
 const v=rng(3913)
 for(let j=-3;j<=3;j+=2){
  const g=f.sub(j*.981,-.09,0,1.096)
  g.pole(0,0,.003,.149,.055,cork,M.TRAVERTINE,.049,12)
  g.pole(0,0,.135,.032,.12,bright,M.GLOW,.114,18)
  g.ball(0,.156,0,.119,bright,M.GLOW,.121,.119,16)
  g.pole(0,0,.136,.01,.122,gilt,M.METAL,.123,17)
  for(let i=0;i<3;i++)g.pole(.227+i*.099,-.016,0,v.b(.114,.192),.037,tin,M.CHROME,.042,11)
 }
 f.pole(.009,-.04,1.101,.087,.137,bronze,M.METAL,.199,14)
 for(let j=0;j<13;j++)f.ball(v.b(-.123,.12),1.173+.026*Math.sqrt(j),v.b(-.154,.076),.047,v.pick([0xd27917,0xb9a738,0x87923a]),M.GLAZE,.042,.046,7)
}
export function counter(plan){
 install(plan,face,vault,null,5.243)
 install(plan,face,wine,null,3.466)
 install(plan,face.sub(0,2.494),bar,null,4.544)
 tableBlock(plan,u,face.sub(0,.327),5.745,.79)
 for(let s of sides)tableBlock(plan,u,face.sub(s*3.385,1.174),1.158,2.859)
 tableBlock(plan,u,face.sub(0,2.546),8.117,1.032)
 for(let i=0;i<10;i++){
  const s=face.sub((i-4.5)*.773,3.455,pi),k=[26,34,27,0,0,23,22,30,32,0][i]
  tableBlock(plan,u,s,.493,.485,.02,true)
  install(plan,s,stools,i,.706)
  if(k)plan.seat(s,k,{bench:true,raise:.29,foot:.291})
  else plan.nav.push(g=>diningSeat(g,s,u.name,i===9?-1:1,.755,.289))
 }
 for(let i of [-1,1])plan.stand(face.sub(i*.826,1.429,pi*.5+i*.241),i<0?44:45,i<0?cream:coal)
 for(let x of [-2.192,0,2.192])lamp(plan,face,x,1.266,3.037,1.037)
}
