// Original sporting prints and small foil cards for the display cases.
// The three larger drawings wrap the visible returns at the box room.
import {pic,textFit} from './atlas.js'
import {rng,TAU} from './palette.js'
const paint=['#f27d29','#009ab8','#fbce44','#ee392f','#0768a0','#97c878','#152d4b','#edecd1']
const white='#fff9ed',ink='#131f33'
function shape(p,v,fill,c,d){
 p.beginPath()
 for(let i=0;i<v.length;i+=2)p.lineTo(v[i],v[i+1])
 p.closePath();p.fillStyle=fill;p.fill()
 if(c){p.lineWidth=d;p.strokeStyle=c;p.stroke()}
}
function line(p,v,c,d){
 p.beginPath()
 for(let i=0;i<v.length;i+=2)p.lineTo(v[i],v[i+1])
 p.lineWidth=d;p.strokeStyle=c;p.stroke()
}
function oval(p,x,y,w,h,c,a=0){
 p.beginPath();p.ellipse(x,y,w,h,a,0,TAU);p.fillStyle=c;p.fill()
}
function ball(p,x,y,r,sport){
 p.save();p.translate(x,y);p.scale(r/50,r/50)
 p.rotate(-.4+sport*.32)
 if(sport===1){
  oval(p,0,0,72,37,ink,-.533)
  oval(p,1,0,67,33,'#b14927',-.533)
  p.rotate(-.533)
  line(p,[-30,-11,30,-11],white,4)
  for(let j=0;j<7;j++)line(p,[j*8-24,-19,j*8-24,-4],white,3.5)
 }else{
  const baseball=sport===2
  oval(p,0,0,52,52,ink)
  oval(p,0,0,48,48,baseball?'#fff2d6':'#ee7428')
  if(!baseball){
   line(p,[-50,0,50,0],ink,4)
   line(p,[0,-50,0,50],ink,4)
  }
  for(let k of [-1,1]){
   p.beginPath();p.moveTo(k*24,-43);p.bezierCurveTo(k*48,-23,k*11,12,k*22,43)
   p.strokeStyle=baseball?'#b4412b':ink;p.lineWidth=3;p.stroke()
   if(baseball)for(let i=-3;i<=3;i++)line(p,[k*19,i*10-4,k*34,i*10+4],'#b4412b',2)
  }
 }
 p.restore()
}
export function shield(){
 return pic('card-vault-monogram',124,155,(p,w,h)=>{
  shape(p,[5,4,58,4,58,52,43,52,43,21,22,21,22,69,62,110,101,66,101,20,83,20,83,62,61,84,37,59,54,59,63,65,68,60,68,4,119,4,119,75,62,135,5,78],white)
 })
}
export function sportShirt(i){
 return pic('held-game-shirt-'+i,196,128,(p,w,h)=>{
  const [bg,c,n,num]=[
   ['#dee2e3','#467aa8','ARGENTINA',10],['#f1ebdd','#bc2230','SAN FRANCISCO',23],
   ['#bb2621','#f5efe6','BAY AREA',80],['#262824','#e98f36','SAN FRANCISCO',24]
  ][i]
  p.fillStyle=bg;p.fillRect(0,0,w,h)
  shape(p,[21,5,75,4,96,17,122,4,173,6,195,49,151,62,147,50,147,123,48,123,48,50,42,62,1,48],c)
  if(i===0)for(let x of [56,89,122]){p.fillStyle=bg;p.fillRect(x,5,16,118)}
  for(let j of [-1,1]){
   p.save();p.translate(98+j*72,33);p.rotate(j*-.298)
   for(let y of [3,12]){
    p.fillStyle=bg;p.fillRect(-22,y,45,4)
   }
   p.restore()
  }
  textFit(p,n,98,34,94,12,'Narrow',740,i===0?ink:bg,4)
  textFit(p,String(num),98,80,94,70,'Narrow',780,i===0?ink:bg,0)
 })
}
function field(p,x,y,k,r){
 p.save();p.translate(x,y);p.rotate(r)
 const rim=k%2?ink:'#fdf6d7',shirt=k===1?'#2063a0':k===2?'#e98315':'#ae1724'
 shape(p,[-53,-42,-9,-49,31,-47,59,-37,76,13,45,34,49,121,-49,121,-45,30,-72,22],shirt,rim,4)
 line(p,[-29,-45,-16,-26,4,-21,31,-45],rim,6)
 for(let j of [-1,1])line(p,[j*54,-5,j*78,-13],rim,6)
 textFit(p,k===1?'BAY AREA':k===2?'GOLDEN':'SANTA CLARA',0,4,87,16,'Narrow',660,rim,2)
 textFit(p,String([16,24,30,42][k]),0,54,78,66,'Narrow',790,rim,-3)
 p.restore()
}
export function sportWall(i){
 const W=541,H=247
 return pic('peninsula-sport-'+i,W,H,(p,w,h)=>{
  const r=rng(87+i*341)
  p.fillStyle=paint[(i+3)%7];p.fillRect(0,0,w,h)
  for(let j=0;j<56;j++){
   const x=r.b(-67,w),y=r.b(-23,h)
   shape(p,[x-23,y,x+51,y+32,x+r.b(18,108),y+r.b(46,172),x-21,y+41],r.pick(paint))
  }
  for(let j=0;j<11;j++){
   let x=r.b(0,520),y=r.b(0,235),c=r.pick([ink,white])
   for(let k=0;k<4;k++)line(p,[x+3*k,y+7*k,x+54+3*k,y-59+7*k,x+33+3*k,y+7*k],c,1.6)
  }
  for(let j=0;j<550;j++)oval(p,r()*w,r()*h,r.b(.4,2),r.b(.4,1.6),r.pick(paint))
  field(p,i%2?117:391,122,i%4,r.b(-.29,.274))
  ball(p,i%2?426:162,68,52,i%3)
  const k=i%2?331:169
  p.save();p.translate(k,166);p.rotate(-.11)
  const name=['PALO ALTO','THE BAY','GAME DAY','PENINSULA'][i%4]
  shape(p,[-133,-33,127,-32,143,25,-140,36],ink,white,2)
  textFit(p,name,1,-1,241,42,'Narrow',800,i%2?'#ffb228':white,5,true)
  p.restore()
  for(let j=0;j<3;j++)ball(p,92+j*181,j===1?63:221,23,r.pick([0,1,2]))
 })
}
export function collector(i){
 return pic('sport-trading-card-'+i,73,103,(p,w,h)=>{
  const c=paint[i%7]
  p.fillStyle='#f6f3e7';p.fillRect(0,0,w,h)
  p.fillStyle=c;p.fillRect(4,4,w-8,h-8)
  shape(p,[4,36,68,4,68,71,4,97],paint[(i+3)%7])
  if(i%4===2){
   p.save();p.translate(36,48);p.scale(.366,.31)
   field(p,0,-16,i%3,.02)
   p.restore()
  }else if(i%4===3){
   line(p,[4,63,63,39,43,67],ink,3)
   textFit(p,String([9,42,16,24,30][i%5]),36,42,54,43,'Narrow',790,white,1)
  }else ball(p,36,46,21,i%3)
  p.fillStyle=ink;p.fillRect(4,79,65,16)
  textFit(p,['BASEBALL','FOOTBALL','ALL STARS','COLLEGE'][i%4],36,87,61,9,'Narrow',650,white)
 })
}
