// Small, original souvenir illustrations for the collage of mismatched
// frames. No people, photographs or images from the reference are copied.
import {cos,sin,pi,rng} from './palette.js'
import {pic} from './atlas.js'
function paper(c){
 const fill=(k,x,y,w,h)=>{c.fillStyle=k;c.fillRect(x,y,w,h)}
 const dot=(k,x,y,w,h=w,t=0)=>{c.fillStyle=k;c.beginPath();c.ellipse(x,y,w,h,t,0,2*pi);c.fill()}
 const shape=(k,...xy)=>{
  c.fillStyle=k;c.beginPath()
  for(let i=0;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1])
  c.fill()
 }
 return {fill,dot,shape}
}
const sepia=['#211a17','#473938','#816555','#be9d78','#ead9ae','#ffefd7']
const sienna=['#241b14','#333e36','#93432a','#b48143','#ebc584','#f4eac1']
const amalfi=['#272532','#344950','#546d78','#d49862','#f0ba77','#f4e8ca']
const red=['#251b16','#5b2f1c','#ab3024','#be802b','#edb268','#ffdf99']
export function family(k){
 return pic('643 Souvenir '+k,138,147,(c,w,h)=>{
  const r=rng(k+864),{fill,dot,shape}=paper(c)
  const p=[sepia,sienna,amalfi,sepia,red][k%5]
  fill(p[0],0,0,w,h)
  const g=c.createRadialGradient(68,53,18,58,71,88)
  g.addColorStop(0,p[4]);g.addColorStop(1,p[1])
  fill(g,0,0,w,h)
  if(k%3===0){
   // Balcony over a harbour, with red tiles climbing into the hills.
   fill(p[2],0,84,140,65)
   dot(p[5],88,25,13)
   for(let j=0;j<4;j++){
    let v=r.b(20,123),y=79+j*4
    shape(p[3-j%2],-15,y+3,-2,v*.36+25,v,y-42+7*j,142,53+j*9,152,y)
   }
   for(let i=0;i<21;i++){
    const x=r.b(-11,143),y=r.b(51,72)+i*.494,s=r.b(7,22)
    fill(r.pick([p[4],p[5],p[3]]),x,y,s,11)
    shape(p[1],x-2,y,x+s*.31,y-s*.347,x+s+2,y)
    for(let j=0;j<2;j++)fill(p[0],x+1+s*.46*j,y+1,1.9,4)
   }
   for(let j=0;j<69;j++)fill(r.pick(p),r.b(0,129),r.b(86,144),r.b(1,11),.8)
   for(let i=0;i<4;i++){
    const x=r.b(2,113),y=r.b(93,131)
    shape(p[1],x-3,y,x+21,y,x+16,y+4,x,y+4)
    shape(p[5],x+2,y-2,x+11,y-22,x+12,y-2)
    fill(p[0],x+12,y-23,1,24)
   }
   for(let x of [6,12,117,128]){
    fill(p[1],x,115,3,42)
    dot(p[0],x+3,r.b(67,106),r.b(3,7),r.b(21,56),r.b(-.14,.13))
   }
  }else if(k%4===1){
   // Carafe, oranges, a stemmed glass, cork and a folded napkin.
   fill(p[1],0,99,w,h-99)
   shape(p[4],1,103,94,111,112,143,-11,126)
   let x=r.b(35,63)
   dot(p[0],x,108,38,6)
   dot(p[0],x,58,16,16)
   fill(p[0],x-6,11,12,41)
   fill(p[1],x-7,12,14,9)
   fill(p[0],x-16,59,32,49)
   fill(p[5],x-13,69,26,26)
   fill(p[1],x-6,74,13,9)
   fill('#eee4bd55',x-12,54,3,51)
   dot(p[0],96,118,17,3)
   dot(p[4],94,116,12,2)
   fill(p[4],92,85,3,31)
   dot(p[4],94,64,17,23)
   dot(p[1],94,65,14,20)
   dot(p[2],94,71,13,10)
   dot(p[5],86,58,2,7,.14)
   for(let j=0;j<3;j++){
    let x=r.b(18,91),y=r.b(104,121)
    dot(p[0],x+4,y+11,18,4)
    dot(r.pick(['#b85a26','#d7861d']),x,y,14)
    dot(p[4],x-4,y-7,5,3,-.6)
    dot('#374416',x+4,y-14,8,3,-.3)
   }
  }else{
   const people=k%4===0?2:1
   for(let j=0;j<people;j++){
    c.save();c.translate(people===2?37+63*j:68,people===2?44:7);c.scale(people===2?.67:1,people===2?.76:1)
    const tilt=r.b(-.116,.126),hair=r.pick([p[0],p[1],p[2]]),s=r.b(.85,1.2)
    c.rotate(tilt)
    dot(p[0],0,145,76,55)
    dot(p[1],-3,140,71,48)
    shape(p[5],-25,89,26,92,-2,148)
    shape(p[0],-22,88,-4,143,-40,108,-31,105,-38,96)
    shape(p[0],24,88,3,146,41,108,31,105,37,98)
    dot(hair,1,49,34*s,41)
    if(k%2===0)for(let i=0;i<29;i++)dot(hair,r.b(-29,29),r.b(14,73),r.b(6,16))
    fill(p[3],-12,75,25,23)
    for(let d of [-1,1])dot(p[3],25*s*d,59,6,10)
    dot(p[3],0,57,27*s,35)
    dot(p[4],-3,57,23*s,33)
    dot(hair,-11,22,24,13,-.56)
    dot(hair,17,26,18,8,.72)
    for(let v of [-1,1]){
     dot(p[2],10*v,51,8,2,v*.164)
     dot(p[5],10*v,56,6,2)
     dot(p[0],10*v,56,2)
     dot(p[3],v*16,68,6,4)
    }
    shape(p[3],0,57,-4,67,3,66)
    dot(p[2],0,75,9,3)
    dot(p[5],0,74,7,1.5)
    if(k%2){
     for(let v of [-1,1])dot(hair,v*6,71,8,2.7,.27*v)
     dot(p[0],3,22,41,5,-.06);dot(p[0],4,14,31,12)
     shape(p[0],-16,97,4,102,-16,108);shape(p[0],15,97,-3,102,14,108)
    }
    c.restore()
   }
  }
  for(let i=0;i<960;i++)fill(i%3?'#f0d8b728':'#23130830',r.b(0,w),r.b(0,h),r.b(.4,2.7),r.b(.3,1.6))
 })
}
export function medallion(){
 return pic('643 woven flowers',246,256,(c,w,h)=>{
  const {fill,dot,shape}=paper(c)
  fill('#5b1e17',0,0,w,h)
  for(let i=-2;i<9;i++)for(let j=-2;j<6;j++){
   c.save();c.translate(i*w/6+j%2*w/12,j*64)
   shape('#301c1e',0,-37,27,0,0,37,-27,0)
   for(let k=0;k<8;k++){
    c.rotate(pi/4)
    dot(k%2?'#b17647':'#932c17',0,16,3,9)
    dot('#6c6938',1,12,2,4)
    dot('#e3ac5c',-2,19,1.4,3)
   }
   dot('#96371a',0,0,8)
   dot('#d1a360',0,0,4)
   c.restore()
  }
  for(let j=0;j<h;j+=2)fill(j%4?'#fdf3ba1e':'#220f1133',0,j,w,1)
 })
}
