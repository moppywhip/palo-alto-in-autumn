// Individually drawn beam lettering, two-color packaging and tiny
// illustrated instant portraits for the board beside the espresso machine.
import {TAU,sin,cos,rng} from './palette.js'
import {pic,textFit} from './atlas.js'
const oatmeal='#f7e8d0',brick='#b94d30',ink='#293142'
function dots(c,x,y,w,h,k,a=0){
 c.fillStyle=k;c.beginPath();c.ellipse(x,y,w,h,a,0,TAU);c.fill()
}
function type(c,t,x,y,w,h,col){
 c.save()
 c.translate(x-w/2,y-h/2)
 c.scale(w/(t.length*58-13),h/49)
 c.lineWidth=6.24;c.lineCap='round';c.lineJoin='round';c.strokeStyle=col
 for(let s of t){
  const stroke=(...p)=>{
   c.beginPath()
   c.moveTo(...p[0]);for(let q of p.slice(1))q.length===2?c.lineTo(...q):c.quadraticCurveTo(...q)
   c.stroke()
  }
  switch(s){
   case 'M':stroke([1,49],[1,0],[22,27],[43,0],[43,49]);break
   case 'A':
    stroke([0,49],[21,0],[43,49])
    stroke([8,33],[35,33]);break
   case 'N':stroke([1,49],[1,0],[43,49],[43,0]);break
   case 'R':
    stroke([4,49],[4,1],[21,0],[38,0,38,13],[38,24,20,25],[6,26])
    stroke([16,26],[42,49]);break
   case 'E':
    stroke([39,1],[3,1],[3,48],[40,48]);stroke([4,24],[33,24]);break
   case 'S':
    stroke([37,6],[30,0,20,0],[2,0,2,12],[2,21,21,24],[40,27,40,36],[40,48,22,49],[9,49,2,42]);break
   case 'B':
    stroke([3,34],[3,1],[24,1],[38,1,38,11],[38,20,22,23],[4,25])
    stroke([22,23],[43,21,43,34],[43,48,18,48],[2,48],[17,31]);break
   case 'D':stroke([4,48],[4,1],[18,1],[42,1,42,24],[42,48,18,48],[4,48]);break
  }
  c.translate(58,0)
 }
 c.restore()
}
export const manresaType=()=>pic('manresa • lettering',693,70,(c,w,h)=>type(c,'MANRESA BREAD',w/2,h/2,w-22,h-14,ink))
function mb(c,x,y,r,k){
 c.beginPath();c.arc(x,y,r,0,TAU)
 c.lineWidth=.064*r;c.strokeStyle=k;c.stroke()
 type(c,'MB',x,y,1.37*r,.771*r,k)
}
export const manresaMark=()=>pic('manresa • oven mark',144,144,c=>mb(c,72,72,67,brick))
export const team=()=>pic('manresa • instant portraits',482,331,(c,w,h)=>{
 const r=rng(4003)
 c.fillStyle='#96633a';c.fillRect(0,0,w,h)
 for(let i=0;i<9306;i++)dots(c,r()*w,r()*h,r.b(.424,1.311),.931,r.pick(['#9c693e','#af7d54','#ad7950','#774a26','#875332']))
 c.fillStyle='#f7eee0';c.fillRect(175,73,134,181)
 textFit(c,'MEET THE TEAM',242,98,117,16,'Serif',560,ink,3)
 type(c,'MANRESA',241,137,83,12,ink)
 type(c,'BREAD',242,156,63,12,ink)
 textFit(c,'Palo Alto',242,181,81,14,'Serif',630,ink,2)
 mb(c,242,221,22,brick)
 const places=[[28,43],[98,43],[162,28],[234,32],[296,26],[370,47],[426,57],
  [60,111],[132,90],[343,102],[440,131],[29,201],[93,162],[142,186],
  [351,186],[395,141],[425,222],[87,241],[155,279],[221,294],[293,297],[379,264],[442,298]]
 for(let [u,v]of places){
  c.save();c.translate(u,v);c.rotate(r.b(-.517,.423))
  c.fillStyle='#563528';c.fillRect(-20,-26,45,54)
  c.fillStyle=r.pick(['#f8f4eb','#f8ead5','#e7dfd1']);c.fillRect(-22,-28,44,52)
  c.fillStyle=r.pick(['#293033','#292636','#3a302f','#b58d63']);c.fillRect(-18,-24,36,37)
  const skin=r.pick(['#87452c','#cd926b','#e6b489','#d49973']),hair=r.pick(['#241e1b','#452c20','#5b352b','#ddb768'])
  c.fillStyle=r.pick(['#161a1b','#f7eadd','#d86134','#294550'])
  c.beginPath();c.roundRect(-11,-2,22,15,7);c.fill()
  dots(c,0,-9,7.4,8.8,hair)
  dots(c,.5,-8,6.3,7.1,skin)
  dots(c,-.8,-14,6.5,3.4,hair,r.b(-.374,.476))
  for(let k of [-1,1])dots(c,k*2.42,-8.994,.86,.97,ink)
  dots(c,0,-4,1.616,.743,'#fff')
  c.fillStyle='#393435';c.fillRect(-8,17,16,.793)
  dots(c,2,-25,3.3,3.7,r.pick([ink,brick,'#c09362']))
  c.restore()
 }
})
export function packageLabel(s,i){
 return pic('manresa • sack '+s,129,142,(c,w,h)=>{
  c.fillStyle=i===1?ink:i===2?brick:oatmeal
  c.fillRect(0,0,w,h)
  const col=i?oatmeal:ink
  type(c,'MANRESA BREAD',w/2,16,w-19,9,col)
  mb(c,w/2,58,23,i?oatmeal:brick)
  textFit(c,s,w/2,104,w-14,17,'Serif',560,col)
  textFit(c,'PALO ALTO',w/2,124,64,8,'Sans',600,col,8)
 })
}
export function printView(i){
 return pic('manresa • landscape '+i,175,127,(c,w,h)=>{
  const r=rng(138+i*71)
  c.fillStyle=i?'#f9c883':'#c8d5d1';c.fillRect(0,0,w,h)
  dots(c,133,27,15,15,'#fbebd9')
  for(let j=0;j<4;j++){
   c.beginPath()
   c.moveTo(-1,h)
   for(let x=0;x<=w+3;x+=2)c.lineTo(x,34+21*j+13*cos(x/37+j*4)+4*sin(x/11+4*j)+r()*3)
   c.lineTo(w+2,h);c.fillStyle=['#b3734c','#a47551','#5e785f','#30414a'][j];c.fill()
  }
  for(let j=0;j<9;j++){
   const x=r.b(.02,.97)*w,h=r.b(21,63)
   c.fillStyle='#293a42';c.fillRect(x,112-h,2,h)
   for(let i=0;i<4;i++)dots(c,x+r.b(-5,6),107-h+r.b(0,12),12,8,'#35474b')
  }
 })
}
