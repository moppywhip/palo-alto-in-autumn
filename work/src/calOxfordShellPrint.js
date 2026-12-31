// College and El Camino. The old forecourt uses the square white
// panels on a two-stripe fascia. Hand-drawn sign and small pump labels.
import {pic,textFit} from './atlas.js'
import {pi} from './palette.js'
const red='#b62023',amber='#f1b527',ivory='#fffcf1',black='#333237'
const fill=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
function mark(g,x,y){
 g.save();g.translate(x,y)
 g.fillStyle=amber;g.strokeStyle=red;g.lineWidth=9
 g.beginPath()
 g.arc(0,-8,78,pi*1.004,pi*2)
 for(let [u,v]of [[71,35],[19,65],[11,73],[-11,73],[-19,65],[-71,35]])g.lineTo(u,v)
 g.closePath();g.fill();g.stroke()
 for(let j=-3;j<=3;j++){
  let a=.442*j
  g.fillStyle=red;g.beginPath()
  g.moveTo(5.5*j,58-j*j*1.34)
  g.lineTo(Math.sin(a-.057)*75,-8-Math.cos(a-.057)*75)
  g.lineTo(Math.sin(a+.057)*75,-8-Math.cos(a+.057)*75)
  g.closePath();g.fill()
 }
 g.restore()
}
export const shellMark=()=>pic('2200 shell',199,192,(g,w,h)=>{
 fill(g,0,0,w,h,ivory);mark(g,w/2,101)
})
export const vPower=()=>pic('2200 pump header',247,52,(g,w,h)=>{
 fill(g,0,0,w,h,ivory)
 fill(g,55,0,192,h,red)
 g.save();g.translate(27,h/2);g.scale(.23,.23);mark(g,0,0);g.restore()
 textFit(g,'V-Power',118,27,113,27,'Trebuchet MS',710,ivory,1,true)
 textFit(g,'NiTRO+',208,28,59,15,'Narrow',701,ivory)
})
export const fuelReadout=()=>pic('2200 pump display',133,88,(g,w,h)=>{
 fill(g,0,0,w,h,'#c7cfc3')
 textFit(g,'THIS SALE',27,23,41,9,'Sans',674,black)
 textFit(g,'$  0.00',87,23,68,16,'Menlo',721,black,5)
 textFit(g,'GALLONS',27,62,42,9,'Sans',674,black)
 textFit(g,' 0.000',87,62,68,16,'Menlo',721,black,5)
 fill(g,6,41,121,1,'#82827b')
})
export const octanes=()=>pic('2200 fuel grades',169,63,(g,w,h)=>{
 fill(g,0,0,w,h,black)
 for(let i=0;i<3;i++){
  const t=28+56*i
  fill(g,t-23,4,46,43,amber)
  textFit(g,['87','89','91'][i],t,27,44,24,'Sans',752,black)
  textFit(g,['Regular','Plus','Premium'][i],t,55,45,10,'Narrow',733,ivory)
 }
})
