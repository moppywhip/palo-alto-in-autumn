// Three profiles of silk lantern. Unwrap the painted panels by arc
// length around the conical frame. The drum also has a painted soffit.
import {M,TAU,sin,cos,rng} from '../palette.js'
import {pic} from '../atlas.js'
import {lamp} from '../stanfordMall/retail.js'
import {install} from './structures.js'
import {mezze as u} from './eePlan.js'

const rim=0x33291e,paper=0xffe9b2,glow=0xffe9ad
function paperArt(k){
 return pic('Zaytinya • lantern '+k,k===3?268:496,268,(g,w,h)=>{
  const R=rng(2488+k)
  g.fillStyle='#f2d5a0';g.fillRect(0,0,w,h)
  for(let i=0;i<190;i++){
   g.fillStyle=R.pick(['#e8ca917d','#bc9f6947','#f8ebcb53'])
   g.fillRect(R()*w,0,R.b(.6,1.42),h)
  }
  g.lineJoin='round';g.lineCap='round'
  function path(stroke,fill,n,draw){
   g.beginPath();draw()
   if(fill){g.fillStyle=fill;g.fill()}
   if(stroke){g.strokeStyle=stroke;g.lineWidth=n;g.stroke()}
  }
  const ink='#382932'
  if(k===2){
   for(let j=0;j<2;j++){
    g.save();g.translate(j*248+13,6)
    path(ink,'#918189',4,()=>{
     g.moveTo(36,46);g.bezierCurveTo(40,2,95,13,94,52)
     g.bezierCurveTo(64,137,204,106,219,199)
     g.lineTo(192,187);g.lineTo(197,203);g.lineTo(155,180)
     g.bezierCurveTo(45,201,75,53,47,54);g.closePath()
    })
    path(ink,'#a9a2a1',3.4,()=>{
     g.moveTo(104,119);g.bezierCurveTo(199,96,191,161,212,181)
     g.bezierCurveTo(195,155,119,181,104,119)
    })
    path(ink,'#956340',3,()=>{g.moveTo(38,42);g.lineTo(11,57);g.lineTo(46,53);g.closePath()})
    path(null,ink,0,()=>g.arc(52,37,5,0,TAU))
    for(let i=0;i<2;i++){
     const x=109+i*28
     path(ink,null,3.3,()=>{g.moveTo(x,167);g.lineTo(x-6,216);g.lineTo(x-27,228);g.moveTo(x-6,216);g.lineTo(x-16,230)})
    }
    g.restore()
   }
  }else if(k===3){
   for(let j=0;j<3;j++){
    g.save();g.translate(134,134);g.rotate(j*TAU/3)
    for(let m of [-1,1])path(ink,m<0?'#8a9c80':'#b17a50',2.9,()=>{
     g.moveTo(1,-45)
     g.bezierCurveTo(8*m,-92,57*m,-74,58*m,-116)
     g.bezierCurveTo(43*m,-85,78*m,-61,1,-45)
    })
    path(ink,'#74637e',3,()=>{g.moveTo(0,-31);g.bezierCurveTo(-51,-94,15,-92,21,-121);g.bezierCurveTo(14,-78,32,-88,0,-31)})
    g.restore()
   }
  }else{
   for(let i=0;i<6;i++)path(i===3?'#996837':ink,null,3.8,()=>{
    for(let x=0;x<=w;x+=2){
     const y=7+i*53+sin(x*TAU/w*3+.16*i)*13
     if(!x)g.moveTo(x,y);else g.lineTo(x,y)
    }
   })
  }
 })
}
function shade(f,[k,b,r,h,H],l){
 const n=l===2?22:l?14:9
 const P=(a,x,y)=>f.p(x*sin(a),y+b,x*cos(a))
 const profile=k===0?[[.19,0],[1,.38],[1,1]]:k===1?[[.431,0],[1,.494],[.72,.819],[.275,1]]:[[.469,0],[1,.824],[.723,1]]
 const [A,B,X,Y]=paperArt(k===2?2:1),[U,V,S,T]=paperArt(3)
 f.pole(0,0,b+h,H-b-h,.009,rim,M.METAL,.008,5)
 f.pole(0,0,b+h-.052,.096,.066,rim,M.METAL,.059,7)
 const C=P(0,0,0),uv=(x,y)=>[(U+S)*.5+.49*(S-U)*x,(V+T)*.5+.49*(T-V)*y]
 for(let j=0;j<n;j++){
  const a=j*TAU/n,t=(j+1)*TAU/n
  for(let m=0;m<profile.length;m++){
   const [x,y]=profile[m]
   const p=P(a,r*x,h*y),q=P(t,r*x,h*y)
   if(!m)f.b.tri(C,q,p,paper,M.GLOW)
   if(k||m)f.b.tube(p,q,.012,.012,rim,M.METAL,5,false)
   if(!m)continue
   const [v,w]=profile[m-1],s=P(a,r*v,h*w),z=P(t,r*v,h*w)
   if(!k&&m===1){
    const m0=uv(v*sin(a),v*cos(a)),m1=uv(v*sin(t),v*cos(t)),m2=uv(x*sin(t),x*cos(t)),m3=uv(x*sin(a),x*cos(a))
    f.b.tri(s,z,q,paper,M.LIT,null,[...m0,...m1,...m2])
    f.b.tri(s,q,p,paper,M.LIT,null,[...m0,...m2,...m3])
   }else{
    const cap=k===2&&m===2
    f.b.quad(s,z,q,p,cap?rim:paper,cap?M.METAL:M.LIT,null,
      [A+(X-A)*j/n,B+(Y-B)*w,A+(X-A)*(j+1)/n,B+(Y-B)*y])
   }
   if(k&&!(j%4)&&l===2)f.b.tube(s,p,.004,.004,rim,M.METAL,4,false)
  }
 }
 f.pole(0,0,b-.016,.024,profile[0][0]*r*.901,glow,M.GLOW,profile[0][0]*r*.901,n)
}
export function pendants(plan,H){
 const rnd=rng(13242)
 for(let [z,n] of [[-4.43,4],[-6.136,7],[-9.145,6],[-12.672,7]]){
  for(let i=0;i<n;i++){
   const x=2.068+i*2.913,k=i%3===0?0:i%3===2?2:1
   for(let [a,b,j]of [[0,0,k],[.788,.254,(k+1)%3],[-.626,-.619,1]]){
    if(j===0&&b<0)continue
    const near=(X,Z,r)=>Math.hypot(X-x-a,Z-z-b)<r
    if([4.007,10.646,17.285].some(t=>near(t,-8.886,1.55))||
       [0,1,2,3].some(i=>near(4.003+5.763*i,-5.058,.856)))continue
    const r=j===0?.482:j===1?.208:.29
    const h=j===0?.281:j===1?.401:.619
    const y=rnd.b(2.727,3.344)+(j===1?.223:0)
    install(plan,u.q.sub(x+a,z+b,rnd()*TAU),shade,[j,y,r,h,H],r+.212)
   }
   lamp(plan,u.q,x,z,3.058,.894)
  }
 }
}
