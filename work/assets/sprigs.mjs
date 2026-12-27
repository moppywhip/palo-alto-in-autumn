// Small-scale twig silhouettes for background garden plants. Draw each
// blade as two curling laminae with a paler rim, veins and a short stalk.
// R encodes brightness, G/B encode approximate local shading derivatives.
// Rebuild with node assets/sprigs.mjs
import {writeFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {rng,clamp} from '../src/palette.js'
const {createCanvas}=createRequire(import.meta.url)('@napi-rs/canvas')
const {sin,cos,PI,pow,floor,round,max,min,hypot}=Math
const d=512
for(let bank=0;bank<8;bank++){
 const g=createCanvas(d,d),c=g.getContext('2d'),r=rng(8141+bank*356)
 const color=(k,a,b)=>'rgb('+[k,126+a,126+b].map(x=>round(clamp(x,0,255))).join(',')+')'
 c.lineJoin='round';c.lineCap='round'
 const kind=floor(bank/2),sprays=[]
 function twig(x,y,theta,len,spread,count,tonal){
  let path=[[x,y]]
  c.beginPath();c.moveTo(x,y)
  for(let j=1;j<=count;j++){
   theta+=r.b(-.202,.208)
   theta*=.967
   x+=sin(theta)*len/count;y-=cos(theta)*len/count
   path.push([x,y])
   c.lineTo(x,y)
  }
  c.strokeStyle=color(87*tonal,-15,-24);c.lineWidth=kind===0?3:4;c.stroke()
  for(let j=1;j<=count;j++){
   const [u,v]=path[j]
   const t=j/count,z=tonal*(.629+.406*t)
   const size=spread*(1.041-.329*t*t)*r.b(.73,1.26)
   const yaw=Math.atan2(u-path[j-1][0],path[j-1][1]-v)
   for(let s of [-1,1]){
    let a=yaw+s*r.b(.641,1.541)
    let wide=kind===0?r.b(.29,.464):kind===1?r.b(.181,.297):kind===2?r.b(.124,.186):r.b(.358,.566)
    sprays.push([u+r.b(-4,4),v+r.b(-3,3),a,size,wide,z*r.b(.79,1.044),r.b(-1,1)+.5*t])
   }
  }
  sprays.push([x,y,theta,spread*.68,.331,tonal,1])
 }
 const leaves=kind===2?16:kind===3?7:10
 for(let i=0;i<3;i++)for(let s of [-1,1]){
  twig(r.b(211,301),434-i*72+r.b(-21,18),s*r.b(.67,1.093),192+i*18,kind===0?42:kind===2?63:67,leaves,.904+i*.075)
 }
 for(let i=0;i<5;i++){
  const a=(i-2)*.308
  twig(r.b(203,307),481,a,422-259*a*a+r.b(-45,9),kind===0?48:kind===2?62:75,leaves+2,1.11)
 }
 for(let [x,y,a,L,F,shade,j] of sprays.sort((a,b)=>a[6]-b[6])){
  const dx=sin(a),dy=-cos(a),W=L*F
  const fold=r.b(-.302,.302),bow=r.b(-.157,.158),lean=r.b(-1,1)
  if(x+L*dx<3||x+L*dx>509||y+L*dy<3||y+L*dy>512)continue
  const tip=L*.982,v=shade*(154+38*j)
  const n=[-lean*dy*51+dx*23,lean*dx*51+dy*23]
  c.save()
  c.translate(x,y);c.rotate(a-PI/2)
  c.beginPath();c.moveTo(0,0);c.lineTo(L*.193,L*.051*bow)
  c.lineWidth=1.553;c.strokeStyle=color(112,0,-6);c.stroke()
  for(let s of [-1,1]){
   let h=W*(s+fold),light=v*(1+s*.154*lean)
   const b=c.createLinearGradient(L*.07,0,tip,0)
   for(let [u,f,t] of [[0,.611,-.22],[.519,.966,.41],[.94,1.235,.87],[1,1.421,1]]){
    let nx=n[0]-s*dy*45+t*dx*31,ny=n[1]+s*dx*45+t*dy*31
    b.addColorStop(u,color(light*f,nx,ny))
   }
   c.beginPath();c.moveTo(L*.086,0)
   c.bezierCurveTo(L*.34,h*.869,L*.61,h+bow*L,tip,L*bow*.863)
   c.quadraticCurveTo(L*.484,L*bow*.233,L*.086,0)
   c.fillStyle=b;c.fill()
   c.save();c.clip();c.lineWidth=.496;c.strokeStyle=color(light*1.098,...n)
   for(let i=0;i<6;i++){
    let u=(.171+i*.114)*L
    c.beginPath();c.moveTo(u,0);c.quadraticCurveTo(u+.042*L,.422*h,u+.285*L,h+bow*u);c.stroke()
   }
   c.restore()
  }
  c.beginPath();c.moveTo(L*.074,0);c.quadraticCurveTo(L*.484,L*bow*.233,tip,L*bow*.863)
  c.lineWidth=.684;c.strokeStyle=color(v*1.207,n[0],n[1]);c.stroke()
  c.restore()
 }
 // Leave a transparent gutter to avoid repeated tips in the distant mipmaps.
 c.clearRect(0,0,d,3);c.clearRect(0,d-3,d,3);c.clearRect(0,0,3,d);c.clearRect(d-3,0,3,d)
 writeFileSync('assets/m'+(52+bank)+'.webp',g.toBuffer('image/webp',98))
}

