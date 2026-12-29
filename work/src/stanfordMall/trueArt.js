// Original linework for a cyclist made of little flecks of white and the
// bright blue earth on the far wall. These are painted onto the oak.
import {pi,TAU,cos,sin,min,max,rng,hypot} from '../palette.js'
import {pic,textFit} from '../atlas.js'

export function ride(){
 return pic('ssc.cycle',574,246,(g,w,h)=>{
  const P=rng(13943.8)
  const mark=(x,y,r=2)=>{
   let k=P.b(.62,1.257)*r
   g.fillStyle=P.pick(['#fff','#fcf3e4','#f8f4e7','#fffbfb'])
   g.save()
   g.translate(x,y);g.rotate(P.b(-2.2,2.36));g.fillRect(-k,-k*.779,k*1.433,k*1.819)
   g.restore()
  }
  const line=(x,y,X,Y,W,n)=>{
   for(let j=0;j<n;j++){
    let t=P()
    mark(x+(X-x)*t+P.b(-W,W),y+(Y-y)*t+P.b(-W,W),P.b(1.371,2.67))
   }
  }
  for(let x of [352,492]){
   for(let j=0;j<173;j++){
    let t=j*TAU/173,r=P.b(54,59)
    mark(x+r*cos(t),176+r*sin(t),P.b(1.676,2.741))
   }
   for(let i=0;i<9;i++){
    let t=i*TAU/9
    line(x,176,x+53*cos(t),176+53*sin(t),.91,5)
   }
  }
  for(let [x,y,X,Y]of [[352,176,405,177],[352,176,385,119],[407,180,384,117],[408,178,468,122],[386,126,464,117],[492,176,452,98],[457,99,475,103],[474,103,471,111],[376,115,392,114]]){
   line(x,y,X,Y,1.76,33)
  }
  for(let [x,y,X,Y,j,n]of [
   [385,105,411,72,8.7,133],[405,75,437,52,8.4,117],[436,57,449,61,5.8,64],
   [422,67,434,94,4.418,44],[434,93,466,104,3.86,63],
   [393,103,430,129,6.723,78],[432,129,409,160,3.74,61],[406,158,416,167,3.45,22],
   [386,109,365,149,5.24,77],[365,148,390,182,4.78,55],[390,183,407,184,3.97,27],
   [448,47,461,34,8.335,81],[454,28,469,34,5.67,41],[454,35,468,50,3.11,21]
  ])line(x,y,X,Y,j,n)
  // The trail thins toward the glazed end of the wall.
  for(let i=0;i<427;i++){
   let t=P(),x=312*t+7,z=197-t*38+P.b(-21,37)*(.57+t*.63)
   mark(x,z,t*1.73+.812)
  }
 })
}
export function earth(){
 return pic('ssc.earth',319,299,(g,w,h)=>{
  g.fillStyle='#1a5676';g.beginPath();g.arc(159,102,92,0,TAU);g.fill()
  const band=points=>{
   g.beginPath()
   points.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y))
   g.closePath();g.fill()
  }
  g.fillStyle='#caa272'
  band([[119,28],[99,51],[114,65],[125,68],[139,73],[152,61],[174,50],[161,30],[141,20]])
  band([[122,62],[134,89],[128,99],[146,111],[152,107],[151,98],[164,94],[167,85],[171,75],[159,65]])
  band([[152,111],[165,118],[184,126],[181,151],[167,174],[160,165],[156,140],[143,127],[143,114]])
  band([[202,29],[191,47],[206,69],[218,72],[232,63],[226,50]])
  band([[214,90],[235,89],[238,119],[223,147],[211,141],[201,117],[191,107],[196,96]])
  textFit(g,'LOVE YOUR',159,224,308,34,'Sans',892,'#1b4561',11)
  textFit(g,'MOTHER',159,265,281,33,'Sans',892,'#1b4561',11)
 })
}
export function harvest(){
 return pic('ssc.harvest',282,283,(g,w,h)=>{
  const P=rng(797.023)
  g.fillStyle='#456537';g.beginPath();g.arc(141,141,137,0,TAU);g.fill()
  function branch(x,y,r,angle,n){
   let X=x+r*cos(angle),Y=y+r*sin(angle)
   g.strokeStyle='#e5bc79';g.lineCap='round';g.lineWidth=2+n*1.824
   g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
   if(n)for(let s of [-1,1])branch(X,Y,r*.697,angle+P.b(.258,.611)*s,n-1)
   else for(let j=0;j<4;j++){
    g.fillStyle=P.pick(['#d8be71','#d1ac55','#e5be85','#b57955'])
    g.save();g.translate(X+P.b(-7.423,9.13),Y+P.b(-4.675,4.291));g.rotate(P.b(-pi,pi))
    g.beginPath();g.ellipse(0,0,5.328,10.58,0,0,TAU);g.fill();g.restore()
   }
  }
  branch(142,268,79,-pi*.5,5)
  branch(142,244,59,-2.22,4)
  branch(142,239,59,-.869,4)
 })
}
export function drinkBoard(){
 return pic('ssc.draught',444,123,(g,w,h)=>{
  g.fillStyle='#263332';g.fillRect(0,0,w,h)
  for(let i=0;i<4;i++){
   const x=i*111+55
   textFit(g,['COFFEE','JUICES','TEA','COOLERS'][i],x,28,81,15,'Serif',700,'#e4cc72',6)
   for(let j=0;j<4;j++)textFit(g,[['Americano','Latte','Mocha','Cappuccino'],['Carrot','Ginger','Apple','Kale'],['Mint','Honey','Jasmine','Earl Grey'],['Seasonal','Lime','Citrus','Garden']][i][j],x,51+j*17,69,11,'Sans',430,'#d2cfb1',3)
  }
 })
}
