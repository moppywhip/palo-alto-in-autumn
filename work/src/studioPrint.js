// The short CorePower fascia and the little L/F/C wall relief have
// different proportions from the long projecting signs in this arcade.
import {pic,textFit} from './atlas.js'
const clay='#ec8c2c',carbon='#211f20',linen='#faf6ee'
export function coreType(fascia=false){
 return pic('corepower-yoga-'+(fascia?'sign':'wall'),524,fascia?100:178,(c,w,h)=>{
  if(fascia){c.fillStyle=carbon;c.fillRect(0,0,w,h)}
  const k=fascia?.553:1,j=fascia?14:0,t=fascia?76:13,ink=fascia?linen:carbon
  c.save();c.translate(t,j);c.scale(fascia?.748:.96,k)
  textFit(c,'c',37,61,57,54,'Sans',780,ink)
  for(const [r,b]of [[46,clay],[28,fascia?carbon:linen],[22,ink],[14,fascia?carbon:linen]]){
   c.fillStyle=b;c.beginPath();c.arc(115,61,r,0,Math.PI*2);c.fill()
  }
  textFit(c,'repower',340,69,353,78,'Sans',763,ink,-2)
  textFit(c,'Y O G A',403,142,216,39,'Sans',759,clay,7)
  c.restore()
 })
}
export function clubType(slab=false){
 return pic(slab?'l-f-c-serif':'lagree-fitness-club',slab?425:503,slab?158:100,(c,w,h)=>{
  if(!slab){
   c.fillStyle=linen;c.fillRect(0,0,w,h)
   textFit(c,'LAGREE',w*.5,37,332,52,'Sans',538,carbon,17)
   textFit(c,'FITNESS CLUB',w*.5,81,338,23,'Sans',545,carbon,19)
   return
  }
  c.strokeStyle='#d6c8b7';c.lineWidth=9
  c.strokeRect(9,9,w-18,h-18)
  for(const [i,p]of ['L','F','C'].entries()){
   textFit(c,p,76+134*i,79,82,107,'Sans',820,'#dfd5c9')
   if(i<2){
    c.beginPath();c.moveTo(114+i*131,144);c.lineTo(163+i*131,14);c.stroke()
   }
  }
 })
}
export function studioBill(core){
 return pic(core?'corepower-hours':'lagree-schedule',225,322,(c,w,h)=>{
  const accent=core?clay:'#976043'
  c.fillStyle=linen;c.fillRect(0,0,w,h)
  c.fillStyle=core?carbon:'#c9d0c1';c.fillRect(0,0,w,111)
  c.fillStyle=core?clay:'#ebe3d3'
  c.beginPath();c.arc(174,56,47,0,Math.PI*2);c.fill()
  textFit(c,core?'YOGA':'L/F/C',100,57,173,46,'Sans',710,core?linen:carbon,-3)
  textFit(c,core?'YOUR FIRST CLASS':'45 MINUTES',.5*w,137,192,23,'Narrow',690,accent,4)
  const lines=core?['Arrive early','Bring a mat','Towel + water','Shoes off in the lobby']:['One machine','Full body training','Grip socks required','Please check in']
  lines.forEach((t,i)=>{
   c.fillStyle='#a48e77';c.fillRect(18,161+32*i,191,1)
   textFit(c,t,.5*w,177+i*32,178,16,'Sans',520,carbon)
  })
  textFit(c,'PALO  ALTO',.5*w,305,118,11,'Sans',654,accent,11)
 })
}
export function dial(){
 return pic('black-wall-clock',172,172,(c,w,h)=>{
  c.translate(86,86)
  c.beginPath();c.arc(0,0,86,0,Math.PI*2);c.fillStyle='#18181a';c.fill()
  for(let k=0;k<60;k++){
   c.rotate(Math.PI/30);c.fillStyle=linen;c.fillRect(-1,-81,k%5===4?3:1,k%5===4?9:4)
  }
  for(let k=0;k<12;k++){
   const a=k*Math.PI/6
   textFit(c,String(k||12),59*Math.sin(a),-59*Math.cos(a),24,14,'Sans',650,linen)
  }
  c.fillStyle=linen
  c.rotate(1.834);c.fillRect(-3,-42,6,49);c.rotate(1.323);c.fillRect(-2,-72,4,77)
 })
}
