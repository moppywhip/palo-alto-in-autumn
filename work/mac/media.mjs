// Make one paper map, the route preview and artwork for Finder.
import './useCampus.mjs'
import {connected} from '../src/campusBoundary.js'
import {campusPaper} from './campusPaper.mjs'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {createRequire} from 'node:module'
import {baseMap,mapGuide} from '../src/mapping.js'
import {World} from '../src/world.js'
import {Paths} from '../src/walk.js'
import {start,paly} from '../src/places.js'
import {setPrinter} from '../src/atlas.js'
const require=createRequire(import.meta.url)
const {createCanvas}=require('@napi-rs/canvas')
const dir=(process.env.AUTUMN_READY||'build/ready')+'/'
mkdirSync(dir,{recursive:true})
let data=JSON.parse(readFileSync('geo/world.json'))
setPrinter(()=>[0,0,1,1])
let world=new World(data),guide=new Paths(world.nav)
const resolution=connected?1.75:2
const guideData=mapGuide(data),{mapSheet}=guideData
let sheet=createCanvas(mapSheet[2]*resolution,mapSheet[3]*resolution)
baseMap(sheet.getContext('2d'),data,connected?campusPaper(dir+'../campus.ink'):null)
writeFileSync(dir+'paper.png',sheet.toBuffer('image/png'))
let trail=guide.build(start,paly,true)
if(!trail)throw new Error('Cannot reach Paly from University Avenue.')
writeFileSync(dir+'guide.json',JSON.stringify({...guideData,walk:trail.line}))
const icon=createCanvas(1024,1024),ctx=icon.getContext('2d')
ctx.save()
const gradient=(x,y,X,Y,a,b,c)=>{
 const m=ctx.createLinearGradient(x,y,X,Y);m.addColorStop(0,a);m.addColorStop(.57,b);m.addColorStop(1,c);return m
}
const panel=()=>{ctx.beginPath();ctx.roundRect(86,86,852,852,185)}
ctx.shadowColor='#22111377';ctx.shadowBlur=34;ctx.shadowOffsetY=16
panel();ctx.fillStyle='#c87634';ctx.fill()
ctx.restore();panel();ctx.clip()
ctx.fillStyle=gradient(200,50,760,900,'#9f432b','#e78833','#fcce62')
ctx.fillRect(0,0,1024,1024)
ctx.fillStyle='#ffe4a6';ctx.beginPath();ctx.arc(693,360,146,0,Math.PI*2);ctx.fill()
function poly(p,c){
 ctx.beginPath();ctx.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)ctx.lineTo(p[j],p[j+1]);ctx.closePath();ctx.fillStyle=c;ctx.fill()
}
function line(p,c,d){
 ctx.beginPath();ctx.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)ctx.lineTo(p[j],p[j+1]);ctx.strokeStyle=c;ctx.lineWidth=d;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke()
}
function hill(y,seed,c,f){
 let p=[80,960]
 for(let x=70;x<=970;x+=9)p.push(x,y+Math.sin(x*.011+seed)*f+Math.cos(x*.035)*7+Math.sin(x*.7)*7)
 p.push(970,990);poly(p,c)
}
hill(603,14,'#b95632',38);hill(685,9,'#9b4830',45);hill(777,7,'#60372a',48)
// Two planes of the Paly tower, down to the open belfry.
const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
rect(571,458,174,505,'#ffe6ad');rect(740,458,86,491,'#e9a658')
rect(555,453,201,15,'#ffecc0');rect(756,453,87,15,'#e2ab61')
for(let i of [594,647,700,758,791]){
 let s=i>=756?23:32
 ctx.beginPath();ctx.roundRect(i,494,s,86,[s*.5,s*.5,1,1]);ctx.fillStyle='#663523';ctx.fill()
}
rect(557,585,198,17,'#f4ca86');rect(755,585,78,17,'#b36f38')
for(let i of [612,665])rect(i,639,18,65,'#975334')
poly([542,445,575,389,742,389,760,445],'#a9321c')
poly([742,389,816,403,850,445,760,445],'#742f23')
line([559,444,841,444],'#6d3422',16)
line([20,879,433,800,933,876,980,854],'#533426',54)
hill(888,3,'#372e27',44)
function leaf(c){
 poly([0,201,-62,149,-165,181,-149,111,-281,32,-226,-4,-251,-88,-159,-72,-146,-145,-63,-46,-88,-235,-43,-208,-4,-327,42,-207,102,-251,77,-48,155,-149,163,-80,264,-95,234,-13,290,28,147,117,173,184,70,157],c)
}
ctx.save();ctx.translate(337,492);ctx.rotate(-.346);ctx.scale(.92,.92)
ctx.shadowColor='#72191880';ctx.shadowBlur=15;ctx.shadowOffsetY=18
leaf(gradient(10,-280,120,170,'#ffed9e','#ffd36e','#ffb140'))
ctx.shadowColor='#0000'
line([-115,491,6,141,0,-225],'#af4120',15)
for(let d of [-1,1]){
 line([0,123,180*d,0],'#c94a24',12)
 line([0,130,116*d,120],'#c94a24',8)
 line([0,36,132*d,-98],'#c94a24',10)
}
ctx.restore()
panel();ctx.lineWidth=9;ctx.strokeStyle='#fff8ba88';ctx.stroke()
writeFileSync('build/icon.png',icon.toBuffer('image/png'))
let buffers=[]
function chunk(id,data){let head=Buffer.alloc(8);head.write(id,0);head.writeUInt32BE(data.length+8,4);return Buffer.concat([head,data])}
for(let [id,n]of Object.entries({icp4:16,icp5:32,icp6:64,ic07:128,ic08:256,ic09:512,ic10:1024,ic11:32,ic12:64,ic13:256,ic14:512})){
 let tile=createCanvas(n,n),p=tile.getContext('2d');p.imageSmoothingQuality='high';p.drawImage(icon,0,0,n,n)
 buffers.push(chunk(id,tile.toBuffer('image/png')))
}
writeFileSync(dir+'Autumn.icns',chunk('icns',Buffer.concat(buffers)))
console.log('Illustrated map and app icon created.',trail.total.toFixed(1),'m guided walk')
