import {createRequire} from 'node:module'
import {printFaces} from '../../mac/fonts.mjs'
import {writeFileSync} from 'node:fs'
const {createCanvas}=createRequire(import.meta.url)('@napi-rs/canvas')
printFaces()
const scale=+(process.argv[2]||2)
const canvas=createCanvas(1920*scale,960*scale),p=canvas.getContext('2d')
p.scale(scale,scale)
p.textAlign='center';p.textBaseline='alphabetic'
function gradient(x0,y0,x1,y1,...colors){
 let g=p.createLinearGradient(x0,y0,x1,y1)
 colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c))
 return g
}
const line=(a,b,w,col)=>{
 p.lineWidth=w;p.strokeStyle=col;p.beginPath();p.moveTo(...a);p.lineTo(...b);p.stroke()
}
function maple(x,y,angle,size){
 p.save();p.translate(x,y);p.rotate(angle);p.scale(size,size)
 const edge=[[0,-65],[5,-49],[12,-45],[9,-43],[14,-38],[15,-29],[12,-31],[12,-23],[22,-30],[27,-39],[30,-36],[54,-42],[47,-27],[41,-22],[45,-22],[37,-14],[24,-9],[33,-7],[41,-10],[40,-6],[58,1],[49,4],[43,10],[44,11],[31,13],[22,19],[10,21],[5,20],[0,21]]
 p.fillStyle=gradient(-20,-58,20,21,'#fff1a0','#ffc55a','#eb7838')
 p.beginPath()
 for(let [x,y]of edge)p.lineTo(x,y)
 for(let [x,y]of edge.slice().reverse())p.lineTo(-x,y)
 p.closePath();p.fill()
 p.lineCap='round'
 p.beginPath();p.moveTo(-3,51);p.bezierCurveTo(1,45,0,32,0,18);p.strokeStyle='#ee9749';p.lineWidth=2.3;p.stroke()
 p.beginPath();p.moveTo(0,21);p.lineTo(0,-49);p.lineWidth=1.7;p.strokeStyle='#b45030';p.stroke()
 for(let s of [-1,1]){
  line([0,17],[s*44,-33],1.7,'#ba572a');line([0,17],[s*48,1],1.8,'#bb572b')
  line([s*24,-10],[s*26,-26],1.05,'#c96432');line([s*23,-9],[s*35,-14],1,'#c96432')
  line([0,-9],[s*8,-24],1,'#d6873a');line([0,-29],[s*8,-39],1,'#d48c3e')
  line([s*20,10],[s*31,11],1,'#bb572b')
 }
 p.restore()
}
function save(name){
 writeFileSync((process.argv[3]||'build')+'/'+name+'.png',canvas.toBuffer('image/png'))
 p.clearRect(0,0,1920,960)
}
p.save()
const dusk=p.createRadialGradient(960,432,0,960,432,1024)
dusk.addColorStop(0,'rgba(22,17,28,.74)');dusk.addColorStop(.42,'rgba(20,15,27,.662)');dusk.addColorStop(.78,'rgba(18,12,25,.382)');dusk.addColorStop(1,'rgba(18,12,25,.267)')
p.fillStyle=dusk;p.fillRect(0,0,1920,960)
p.fillStyle=gradient(0,736,0,960,'rgba(24,16,25,0)','rgba(10,7,18,.58)');p.fillRect(0,736,1920,224)
p.restore();save('velvet')
p.save()
maple(960,250,.246,.844)
for(let s of [-1,1]){
 p.fillStyle='#fcd698';p.beginPath()
 p.moveTo(960+62*s,250);p.quadraticCurveTo(960+75*s,248,960+265*s,250);p.quadraticCurveTo(960+75*s,252,960+62*s,250);p.fill()
}
p.restore()
save('sycamore')
function title(face,label,x,y,fill,shadow){
 p.save();p.font=face;p.fillStyle=fill;p.shadowBlur=22*scale;p.shadowColor='rgba(13,5,6,.495)';p.shadowOffsetY=6*scale;p.fillText(label,x,y)
 p.shadowColor='transparent'
 p.lineJoin='round';p.strokeStyle=shadow;p.lineWidth=1.22;p.strokeText(label,x,y+.54)
 p.fillText(label,x,y)
 p.restore()
}
p.save();p.translate(960,0);p.scale(.988,1)
p.letterSpacing='-6px'
title('500 194px Fraunces','Palo Alto',1,478,gradient(0,333,0,486,'#fffeed','#fff2d7'),'#9d633c')
p.restore()
save('avenue')
p.save();p.translate(960,612);p.rotate(-.066)
title('400 151px Script','in Autumn',0,0,gradient(0,-100,0,0,'#ffdc86','#ffb455'),'#61341a')
p.restore();save('season')
p.save();p.fillStyle='rgba(255,247,226,.93)';p.font='500 20px Sans';p.letterSpacing='.34px'
p.fillText('Map data © OpenStreetMap contributors     ·     City of Palo Alto     ·     USGS 3DEP',960,894)
p.font='400 18px Sans';p.fillText('Game and vehicle credits    github.com/moppywhip/palo-alto-in-autumn',960,926)
p.restore();save('filmcredit')
