// Original two-tone sporting prints, drawn into the same filtered atlas
// as the lettering. Keep the grain fixed to the sheet as the eye moves.
import {M,pi,rng,sin,cos} from '../palette.js'
import {pic} from '../atlas.js'

const ink='#28221e',umber='#544532',pale='#efe4cc',ochre='#97785a',white='#fff4dc'
export function sportPrint(n){
 return pic('Saddle album '+n,224,268,(g,w,h)=>{
  const rand=rng(31+n*1.397)
  const sky=g.createLinearGradient(0,4,10,221)
  sky.addColorStop(0,n%2?'#8d8475':'#b4a286')
  sky.addColorStop(.7,'#f1e5d2')
  sky.addColorStop(1,ochre)
  g.fillStyle=sky;g.fillRect(0,0,w,h)
  const dot=(c,x,y,a,b=a,s=0)=>{
   g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,s,0,pi*2);g.fill()
  }
  const line=(c,r,...points)=>{
   g.beginPath();g.strokeStyle=c;g.lineWidth=r;g.lineCap='round'
   for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1])
   g.stroke()
  }
  const poly=(c,...points)=>{
   g.beginPath();g.fillStyle=c
   for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1])
   g.closePath();g.fill()
  }
  function field(y){
   for(let i=0;i<2;i++){
    g.globalAlpha=.31+i*.21
    g.fillStyle=umber
    for(let j=0;j<224;j++){
     const t=y+i*21-27+12*sin(.035*j+.9*n+i)+4*sin(.109*j)+4*rand()
     g.fillRect(j,t,1.2,h-t)
    }
   }
   g.globalAlpha=1
   g.fillStyle=n%2?'#b6a489':'#967e61'
   g.fillRect(0,y+13,w,h)
   for(let j=0;j<90;j++)dot(j%4?ochre:umber,224*rand(),y+17+rand()*127,14*rand(),.76)
  }
  function oak(x,y,t){
   const c=n%3?ink:umber
   for(let k=0;k<6;k++){
    const d=x+(rand()-.5)*t
    line(c,3.7,x,y,x-t*.03,y-.317*t,d,y-.763*t)
    for(let i=0;i<40;i++){
     const a=rand()*pi*2,r=.246*rand()*t
     dot(i%3?c:umber,d+r*cos(a),y-.75*t+.84*r*sin(a),1+rand()*t*.119,.046*t)
    }
   }
  }
  function rider(x,y,k,dir,color,s){
   g.save();g.translate(x,y);g.scale(k*dir,k)
   dot(umber,0,53,58,3.2,.046)
   const leg=(x,y,a,b,d)=>{line(c,5.7,x,y,a,b);line(c,3.1,a,b,d,49,d+4,52);line(ink,3.6,d,52,d+6,52)}
   const c=color?ink:umber
   leg(-27,2,-34,27,-46+9*sin(n))
   leg(29,2,45-14*s,24,39)
   for(let i=0;i<12;i++)line(ink,1.8,-28,-7,-46-i,-1+i*.74,-62+1.6*i,18+rand()*18)
   dot(c,-23,0,19,17)
   dot(c,5,1,32,16)
   dot(c,29,-3,13,16,-.14)
   leg(-23,9,-16-7*s,29,-16+7*s)
   leg(22,6,35+14*s,19,27+14*s)
   poly(c,9,1,27,-26,40,-32,49,-23,33,-3)
   dot(c,46,-23,17,8,.621)
   dot(c,58,-15,6,5,.582)
   poly(c,39,-29,40,-40,47,-29)
   line(ink,5,20,-10,30,-25,40,-31)
   dot(pale,48,-24,1.48)
   line(ochre,2,55,-21,51,-14)
   line(white,1.2,54,-15,28,-11,15,-30)
   poly(pale,-15,-13,15,-14,14,3,-10,7)
   poly(ink,-16,-12,17,-12,14,-7,-13,-6)
   if(s){
    line(white,8,-5,-16,13,-8,8,3)
    line(ink,6,9,-5,4,9,11,9)
    poly(color?white:ink,-13,-19,-6,-43,8,-45,9,-21,-4,-14)
    line(umber,5,4,-41,12,-32,25,-28)
    dot(umber,5,-50,6.7,8)
    dot(ink,4,-54,8,4.9)
    line(ink,2,9,-53,15,-53)
    line(ink,2,-3,-37,-20,-74)
    line(umber,4,-28,-71,-16,-77)
    if(s===2)line(ink,2,-4,-37,6,-29,6,-39)
   }
   g.restore()
  }
  function sail(x,y,k,dir){
   g.save();g.translate(x,y);g.scale(k*dir,k)
   poly(ink,-46,-2,50,-4,31,5,-32,6)
   line(ink,1.8,0,-3,0,-109)
   poly(white,-3,-102,-7,-9,-46,-12)
   poly(pale,3,-90,42,-10,5,-9)
   line(umber,1,0,-108,-45,-4)
   poly(umber,1,-103,18,-99,0,-95)
   for(let i=0;i<22;i++)dot(i%4?white:ink,rand()*40-20,9+i*1.3,2+rand()*14,.74)
   g.restore()
  }
  if(n%5===3){
   field(146)
   for(let i=0;i<140;i++)dot(i%3?umber:white,224*rand(),163+rand()*121,rand()*24,.61)
   sail(177,177,.642,-1)
   sail(76,208,1.24,1)
  }else if(n%5===1){
   field(142)
   oak(32,168,106)
   oak(168,164,79)
   for(let j=1;j<=2;j++)line(white,4.5,0,183+14*j,224,173+10*j)
   for(let i=0;i<4;i++)line(pale,6,16+i*66,174-i*4,16+i*66,220-i*3)
   rider(93,155,.622,1,1,0)
  }else{
   field(136)
   for(let i=0;i<8;i++)oak((i-1)*39,148+6*sin(i),18+rand()*22)
   if(n%5===4){
    rider(195,141,.787,-1,0,1)
    rider(73,152,1.32,1,1,2)
   }else if(n%5===2){
    rider(55,131,.526,-1,0,2)
    rider(136,149,1.131,-1,1,1)
   }else{
    oak(203,166,142)
    rider(105,163,1.614,n%2?-1:1,1,0)
   }
  }
  g.globalAlpha=.199
  for(let i=0;i<2800;i++){
   g.fillStyle=i%2?white:ink
   g.fillRect(rand()*w,rand()*h,1.7,1.63)
  }
  g.globalAlpha=1
 })
}
export function album(f,x,y,z,w,h,n,l){
 const trim=n%2?0x6f3922:0x1f1b18
 f.box(x,y,z,w,h,.058,trim,M.MAPLE)
 f.front(x,y,z+.034,w-.054,h-.054,0xfbf1db,M.MATTE)
 f.front(x,y,z+.039,w-.154,h-.153,0xffffff,M.SIGN,sportPrint(n))
 if(l)for(let t of [-1,1])f.box(x+.5*t*(w-.047),y,z+.031,.014,h-.015,.018,0xbaa170,M.METAL)
}
