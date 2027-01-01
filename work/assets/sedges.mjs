// Bending sedge leaves with fine outer tips, folded highlights, straw
// from the previous growth and a few flowering culms. Run from work/
// with node assets/sedges.mjs to regenerate the 512 px groundcover tile.
import {writeFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {rng,clamp} from '../src/palette.js'
const {createCanvas}=createRequire(import.meta.url)('@napi-rs/canvas')
const {abs,sin,cos,round,hypot,PI}=Math
const size=512,scale=4,r=rng(2300)
const page=createCanvas(size*scale,size*scale),c=page.getContext('2d')
c.scale(scale,scale)
const rgb=(...a)=>'rgb('+a.map(x=>clamp(round(x),0,255)).join(',')+')'
const stalk=(p,q,w,W,color)=>{
 const x=q[0]-p[0],y=q[1]-p[1],d=hypot(x,y)||1
 const u=y/d,v=-x/d
 c.fillStyle=color
 c.beginPath()
 c.moveTo(p[0]+w*u,p[1]+w*v)
 c.lineTo(p[0]-w*u,p[1]-w*v)
 c.lineTo(q[0]-W*u,q[1]-W*v)
 c.lineTo(q[0]+W*u,q[1]+W*v)
 c.closePath()
 c.fill()
}
function blade(j){
 // Outer leaves rise with their neighbours and then fall away from
 // the stem. The crown stays open so another tuft can show through.
 const d=r.b(-1,1),edge=abs(d)
 const x=256+65*d+r.b(-19,19),reach=d*r.b(83,153)+r.b(-19,19)
 const flower=j%31===0,dry=j%8===0
 const rise=flower?r.b(435,502):r.b(211,459)*(1-.28*edge)
 const curl=flower?.064:r.b(.16,1.01)*edge
 const width=flower?.93:r.b(1.42,4.15)
 const sway=r.b(-31,29),lean=r.b(-1.32,1.32)
 const light=r.b(.784,1.112),hue=r.b(-17,21)
 const at=t=>[x+t*(reach*(.234+t*.766)+sway*(1-t)),516-rise*t*(1.114-.114*t-curl*t*t*.67)]
 const band=(t,s)=>{
  const [x,y]=at(t),[X,Y]=at(t+.003)
  const k=s*width*(.89+.19*sin(PI*t))*(1-t**2.146)*(.738+.26*cos(lean+t*4.98))/(hypot(X-x,Y-y)||1)
  return [x+(Y-y)*k,y+(x-X)*k]
 }
 const layer=(s,t)=> {
  const a=(.507+.493*Math.sqrt(t))*light
  const tone=232*a*(.94+.18*s*cos(lean+t*5.06))
  return dry||flower?rgb(tone*1.282,tone*.983,tone*.692):
   rgb(tone+hue+14*t,tone+13-hue*.26,tone*.807-hue*.66)
 }
 for(const side of [-1,1]){
  const grad=c.createLinearGradient(...at(0),...at(.79))
  for(let k=0;k<=7;k++)grad.addColorStop(k/7,layer(side,k/7))
  c.fillStyle=grad
  c.beginPath()
  c.moveTo(...band(0,side))
  for(let j=1;j<=24;j++)c.lineTo(...band(j/24,side))
  for(let j=24;j>=0;j--)c.lineTo(...band(j/24,-side*.03))
  c.closePath()
  c.fill()
 }
 if(flower)for(let j=0;j<8;j++){
  const t=.893+.013*j,[x,y]=at(t),X=x+(j%2?-1:1)*(5.212-.428*j)
  stalk([x,y],[X,y-11],1.212,.127,rgb(r.b(201,255),r.b(167,203),118))
 }
}
for(let j=0;j<136;j++)blade(j)
const tile=createCanvas(size,size),g=tile.getContext('2d')
g.imageSmoothingQuality='high'
g.drawImage(page,0,0,size,size)
writeFileSync('assets/m32.webp',tile.toBuffer('image/webp',97))
