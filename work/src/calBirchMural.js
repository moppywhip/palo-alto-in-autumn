// Original illustration for the long wall on Birch. The subject is the
// historical railway and orchards, with no source image in the game.
import {pic} from './atlas.js'
import {pi,rng} from './palette.js'
export function mayfield(){
 return pic('cal birch orchard train',480,164,(g,w,h)=>{
  const cream='#e4d1b3',soot='#423830',brown='#845238',umber='#a8774d'
  const r=rng(1876)
  const box=(x,y,W,H,c)=>{g.fillStyle=c;g.fillRect(x,y,W,H)}
  const disk=(x,y,R,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,R,0,2*pi);g.fill()}
  function stroke(c,d,a,b,...path){
   g.strokeStyle=c;g.lineWidth=d;g.beginPath();g.moveTo(a,b)
   for(let i=0;i<path.length;i+=2)g.lineTo(path[i],path[i+1])
   g.stroke()
  }
  box(0,0,w,h,'#d6c5a3')
  box(0,82,w,37,'#b39a74')
  disk(138,45,30,'#f1dcac')
  for(let i=0;i<w;i+=2){
   const y=81+9*Math.sin(i*.022)+4*Math.sin(i*.092)+r.b(-1.9,1.9)
   box(i,y,2.2,99-y,'#92826c')
  }
  for(let i=0;i<31;i++){
   const x=i*16+r.b(-6,6),y=r.b(82,107),R=r.b(5,13)
   box(x-1,y-12,2,23,brown);disk(x,y-12,R,r.pick([umber,'#927453','#977858']))
  }
  // Packing house, a tall water tank and two old fruit wagons.
  box(297,64,109,51,'#ede0c8')
  for(let j=0;j<9;j++)box(299+j*12,79,9,18,j%3===2?soot:umber)
  box(288,59,126,9,brown);box(285,56,128,4,soot)
  for(let i=0;i<3;i++){
   box(294+i*48,68,3,45,brown)
   stroke(soot,2,294+i*48,81,305+i*48,66)
  }
  g.textAlign='center';g.fillStyle=soot;g.font='bold 11px Georgia'
  g.fillText('M A Y F I E L D',349,77)
  for(let x of [423,449])box(x,67,4,45,soot)
  stroke(soot,2,424,79,451,106);stroke(soot,2,451,79,424,106)
  box(416,47,42,26,umber)
  for(let i=0;i<4;i++)box(416,47+i*8,42,2,soot)
  stroke(soot,5,412,47,436,37,461,47)
  box(0,117,w,47,'#c7b089')
  for(let j=0;j<2;j++){
   for(let i=0;i<70;i++)stroke('#876d53',2.1,i*7,131+j*19,i*7-5,138+j*19)
   box(0,132+j*19,w,4,soot)
  }
  // A side elevation of a little timber locomotive leaving town.
  box(47,87,82,30,brown);box(40,83,91,6,soot)
  for(let i=0;i<6;i++)box(51+i*13,91,9,13,cream)
  box(133,63,47,54,soot);box(126,59,58,6,brown)
  box(141,70,13,19,cream);box(160,70,12,19,cream)
  box(181,84,76,31,soot);disk(253,99,15,soot)
  box(181,88,73,3,umber)
  box(194,75,13,9,soot);disk(200,75,6,soot)
  box(232,61,12,27,soot);box(227,54,22,10,soot)
  for(let i=0;i<24;i++){
   const x=236-i*6,y=51-18*Math.log(1+i*.37)+r.b(-4,5)
   disk(x,y,r.b(4,12),'#f4debc')
  }
  box(44,113,226,5,soot)
  for(let x of [60,79,93,112,153,181,211,250,264]){
   const R=x>126&&x<241?14:7
   disk(x,130-R*.55,R,soot);disk(x,130-R*.55,R*.778,cream)
   disk(x,130-R*.55,R*.594,brown);disk(x,130-R*.55,R*.201,cream)
  }
  stroke(cream,3,153,123,212,123,242,106)
  box(264,101,10,9,brown);disk(269,105,4,cream)
  for(let i=0;i<420;i++)box(r()*w,r()*h,r.b(.36,2.25),.86,'#ffffff2b')
 })
}
