// Dumpling Time's pleated lamps, bamboo steamers and cane chairs.
import {M,pi,TAU,cos,sin,rng,tint} from '../palette.js'
import {sign,pic} from '../atlas.js'
import {lamp,rounded} from '../stanfordMall/retail.js'
import {install} from './structures.js'
import {sides} from './promenade.js'
import {tray,chopsticks,tumbler} from './dining.js'

export const flax=0xe8c28d,cane=0xcda563,iron=0x242223,steel=0x676562,white=0xeee6d9,glow=0xffddb3
export const ruby=0xd8292f,mahogany=0x5c392c
export function halfMoon(q,x,y,z,w,neon=false,red=white){
 const uv=pic('Steamed crescent '+neon,652,379,(g,W,H)=>{
  const sx=W/652,sy=H/379
  g.save()
  g.scale(sx,sy)
  function line(path,weight){
   g.beginPath()
   g.moveTo(path[0],path[1])
   for(let i=2;i<path.length;i+=4)g.quadraticCurveTo(...path.slice(i,i+4))
   g.strokeStyle='#fff'
   g.lineJoin='round'
   g.lineCap='round'
   g.lineWidth=weight
   g.stroke()
  }
  const shell=[78,316,83,232,112,221,99,160,149,151,153,98,204,99,229,45,273,61,310,15,353,51,
    406,26,434,77,503,63,517,125,586,132,567,189,618,222,588,276,570,327,498,336,316,383,78,316]
  line(shell,10)
  line([176,313,179,184,248,133,309,79,436,102],10)
  line([91,309,143,298,185,334,209,352,249,353],6)
  line([22,296,61,277,115,319],9)
  line([389,294,434,293,462,268],6)
  for(let x of [292,421]){
   g.fillStyle='#fff'
   g.beginPath();g.ellipse(x,211,12,16,.19,0,TAU);g.fill()
   line([x-12,181,x+2,170,x+16,179],6)
  }
  g.restore()
 })
 sign(q,x,y,z,w,w*.582,uv,red,'Sans',700,1,neon)
}
export function dumplings(q,l,full,k){
 const R=rng(k),salt=k%7
 chopsticks(q,iron)
 tumbler(q,-.191,-.049,0x677981)
 if(!full){tray(q,l,0x384449,.102);return}
 if(salt<1.841){
  q.box(-.017,.012,0,.266,.023,.166,iron,M.GLAZE)
  if(l===2)for(let j=0;j<5;j++){
   const t=q.sub(-.114+j*.049,-.009,R.b(-.17,.21))
   t.ball(0,.052,0,.021,0xd3a465,M.GLAZE,.033,.051,7)
   for(let i=0;i<5;i++)t.ball(.013,.072,.018*(i-2),.009,0xe7bc7d,M.GLAZE,.011,.008,5)
  }
 }else{
  const r=.124
  for(let j=0;j<3;j++)q.pole(0,0,j*.025+.002,.0248,r,j%2?flax:cane,M.MAPLE,r+.001,16)
  q.pole(0,0,.076,.003,r-.006,mahogany,M.MAPLE,r-.006,16)
  if(l===2)for(let j=-5;j<=5;j++)q.box(j*.021,.08,0,.016,.008,2*Math.sqrt(.113**2-(j*.021)**2),cane,M.MAPLE)
  const n=salt<3.68?3:7
  for(let j=0;j<n;j++){
   const a=j*2.3991,r=n===3?.058:j===6?0:.076
   const f=q.sub(r*sin(n===3?j*2.094:j*1.047),r*cos(n===3?j*2.094:j*1.047),a,.094)
   const b=n===3?.044:.03,c=n===3?[0xe3a28d,0xf4d892,0x9db982][j]:
    salt>5.635?[0x9db446,0xda603e,0x384347,0xe6b84d,white,0xf4ca77,iron][j]:tint(white,.97+.06*cos(j))
   f.ball(0,.011,0,b,c,M.MATTE,b*.743,b,l===2?8:6)
   if(l===2&&n===7)for(let p=0;p<7;p++){
    const g=f.sub(0,0,p*.897)
    g.pipe([.019,.021,0],[.008,.04,.004],.006,c,M.MATTE,.004,4)
   }
  }
 }
}
export function bentwood(p,l){
 rounded(p,.372,.093,.486,.474,.087,0x2d2825,M.FABRIC,6)
 const honey=0xd3b077
 for(let s of sides){
  p.beam([s*.22,0,.214],[s*.184,.409,.167],.036,.034,iron,M.METAL)
  p.beam([s*.206,0,-.219],[s*.222,.829,-.223],.035,.032,iron,M.MAPLE)
 }
 p.box(0,.681,-.213,.421,.213,.033,honey,M.FABRIC)
 for(let v of [.572,.798])p.box(0,v,-.218,.487,.044,.058,iron,M.MAPLE)
 if(l===2){
  for(let i=-8;i<=8;i++)p.box(i*.023,.687,-.231,.005,.194,.011,0x967544,M.PLANK)
  for(let i=0;i<7;i++)p.box(0,.597+i*.03,-.237,.435,.007,.006,0xb08a4e,M.PLANK)
 }
}
function shade(p,[r,H],l){
 const russet=0xae7751,warm=0xffdfb1
 p.pole(0,0,r*.65,H-r*.65,.009,iron,M.METAL,.008,6)
 p.pole(0,0,-.69*r,r*.172,.132*r,russet,M.METAL,.165*r,9)
 const n=l?30:15,nv=l?8:4
 function puff(i,v){
  const t=TAU*i/n,fold=.864+.189*cos(t*5+1.981*v)
  const d=r*(.148+fold*(sin(pi*v)**.694))
  return [d*cos(t),r*((v-.48)*1.305+.183*cos(t*5+1.281*v)*sin(pi*v)),d*sin(t)]
 }
 for(let i=0;i<n;i++)for(let j=0;j<nv;j++){
  const u=j/nv,v=(j+1)/nv,a=puff(i,u),b=puff(i,v)
  p.b.quad(p.p(...a),p.p(...b),p.p(...puff(i+1,v)),p.p(...puff(i+1,u)),tint(warm,.908+.092*sin(pi*v)-.053*cos(i*TAU/n*5)),M.GLOW)
  if(l&&i%(n/5)===0)p.pipe(a,b,.006,russet,M.METAL,.007,4,false)
 }
}
export function paperLamp(plan,q,y,H,r=.576){
 install(plan,q.sub(0,0,0,y),shade,[r,H-y],r+.128)
 lamp(plan,q,0,0,3.35,.879)
}
