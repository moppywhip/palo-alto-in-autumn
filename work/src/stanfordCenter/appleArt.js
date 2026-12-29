// A continuous white light box with a different image across every
// display. These small landscape and abstract studies are drawn here.
import {pic} from '../atlas.js'
import {rng,TAU,sin} from '../palette.js'

const pairs=[
 ['#443471','#875fb7','#d68adb'],['#f6a050','#cf2418','#ffb945'],
 ['#377373','#00bbc1','#1f4872'],['#66adc6','#fffed3','#50747a'],
 ['#d2dccd','#768369','#192f30'],['#f17951','#8e3028','#5d2140'],
 ['#163c56','#2fa3bb','#bade93'],['#154477','#295bc8','#0fd2f1']
]
function rounded(c,x,y,w,h,r,color){
 c.fillStyle=color
 c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
}
function dot(c,x,y,r,color){
 c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()
}
function picture(c,i){
 const r=rng(i*27+487)
 const [hi,mid,low]=pairs[(i*5+4)%pairs.length]
 let sky=c.createLinearGradient(30,0,90,213)
 sky.addColorStop(0,hi);sky.addColorStop(.519,mid);sky.addColorStop(1,low)
 c.fillStyle=sky;c.fillRect(-6,-6,138,244)
 if(i%5===1){
  for(let n=0;n<6;n++){
   const x=16*(n%3)+33,y=101+37*Math.floor(n/3)
   const iris=c.createRadialGradient(x,y,4,x,y,57)
   iris.addColorStop(0,'#c18c57');iris.addColorStop(.26,'#623717')
   iris.addColorStop(.34,'#373332');iris.addColorStop(1,pairs[(i+n)%8][0])
   dot(c,x,y,38,iris)
   dot(c,x,y,5,'#171817')
  }
 }else if(i%3===0){
  c.save();c.translate(53,113);c.rotate(i*.947)
  for(let j=0;j<24;j++){
   c.strokeStyle=j%4?hi:'#fcf7e2'
   c.lineWidth=j%4?.771:2.753;c.globalAlpha=.743
   c.beginPath();c.ellipse(2*j,0,34+j*1.851,79-j*.714,j*.052,0,TAU);c.stroke()
  }
  c.restore()
 }else{
  dot(c,24+(i*13)%58,67,16,'#fff7de')
  for(let n=0;n<4;n++){
   c.beginPath();c.moveTo(0,222)
   for(let x=0;x<=121;x+=3)c.lineTo(x,91+n*28+sin(i+2*n+x*.041)*24+r.b(-2,2))
   c.lineTo(124,222);c.closePath()
   c.fillStyle=[low,hi,mid,'#252d33'][n];c.fill()
  }
  for(let n=0;n<17;n++){
   const x=r.b(0,111),y=r.b(177,215),h=r.b(15,51)
   c.fillStyle='#253334';c.fillRect(x-1,y-h,2,h+22)
   for(let j=0;j<6;j++)dot(c,x+r.b(-6,6),y-h+r.b(-7,12),r.b(4.2,10.6),n%4?'#3a4542':low)
  }
 }
}
export function ribbon(j){
 return pic('Stanford pavilion ribbon '+j,816,252,c=>{
  c.fillStyle='#fffffa';c.fillRect(0,0,816,252)
  for(let k=0;k<6;k++){
   const x=41+127*k,index=j*6+k
   c.save();c.translate(x,29)
   rounded(c,0,0,106,197,14,'#262327')
   c.save()
   c.beginPath();c.roundRect(4,4,98,189,9);c.clip()
   picture(c,index)
   c.restore()
   rounded(c,39,9,28,7,4,'#0c0f12')
   dot(c,62,12.5,1.75,'#234255')
   c.restore()
  }
 })
}
