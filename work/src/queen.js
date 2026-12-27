// Queen palms have pinnate, drooping leaflets. The feathery tips and
// the old frond scars on the tapering trunk make them quite different
// from the upright palmate fans in the avenue tree collection.
import {M,TAU,pi,sin,cos,sqrt,mix,rng,tint,blend} from './palette.js'
import {unit} from './mesh.js'
export function queen(f,height,span,diam,seed,l){
 let r=rng(seed+71),b=f.b,d=diam/2,lean=r.b(-.468,.434),off=r.b(-.295,.221)
 let stem=t=>[lean*t*(1.53-.53*t),.182+t*height,off*t*t]
 let radius=t=>d*(1.63-.66*Math.min(1,t*3.9)-.192*t+.065*cos(t*16))
 let n=l===2?Math.ceil(height*5.53):9
 for(let j=0;j<n;j++){
  let t=j/n,u=(j+1)/n,col=tint(j<2?0x776251:0x8b7f6f,r.b(.88,1.16))
  f.pipe(stem(t),stem(u),radius(t),col,M.BARK,radius(u),l?10:7,false)
  if(l===2)f.pipe(stem(u-.15/n),stem(u),radius(u-.15/n)*1.031,tint(col,.7),M.BARK,radius(u)*1.118,10,false)
 }
 let tip=stem(1)
 for(let i=0;i<(l?28:19);i++){
  let R=rng(31*seed+i*137),fraction=i/27
  let a=i*2.39996+R.b(-.253,.264),u=cos(a),v=sin(a)
  let extent=span*R.b(.74,1.089)*(.232+1.441*sin(.27+2.516*fraction)*.542)
  let reach=span*(1.371-1.116*fraction+R.b(-.23,.21))
  let back=span*R.b(-.157,.149),bend=span*(.47+.62*fraction)
  let hue=tint(blend(0x5d7629,0xb4a545,R()*.72),R.b(.698,1.21))
  if(i>24)hue=R.pick([0x876f39,0xae8c44,0x966732])
  let curve=t=>{
   let d=t*extent*(.829+.171*t)
   return [tip[0]+u*d-v*back*t*t,tip[1]+reach*t-bend*t*t*t-fraction*.569,tip[2]+v*d+u*back*t*t]
  }
  if(l)for(let j=0;j<6;j++)f.pipe(curve(j/6),curve((j+1)/6),(.049-.0068*j),0x937a3e,M.METAL,.0422-.0068*j,4,false)
  if(l>1){
   const n=R.b(32,42)|0
   b.space(n*16,n*36)
   for(let s of [-1,1])for(let j=0;j<n;j++){
    let t=.167+.809*(j+.5+R.b(-.43,.414))/n
    let [x,y,z]=curve(t),w=R.b(.015,.044)
    let L=R.b(.159,.281)*span*(.787+.283*sin(t*pi*2-.886))
    let droop=L*R.b(.654,1.473),twist=R.b(-1.158,.622)
    let c=tint(hue,R.b(.81,1.193)),lift=R.b(-.418,.34)
    for(let k=0;k<4;k++){
     let p=k/3,d=(.57*t+.16)*p*L,F=L*p*(1-.33*p)*s
     let theta=a+twist*p,hf=w*(1-.977*p*p)
     let Y=y+lift*L*p-droop*p*p
     for(let edge of [-1,1]){
      let X=x+u*d-v*F+edge*hf*cos(theta),Z=z+v*d+u*F+edge*hf*sin(theta)
      let N=unit(-v*s*1.246*p,.771-p*.691+edge*.13,u*s*1.246*p)
      let world=unit(f.u*N[0]-f.v*N[2],N[1],f.v*N[0]+f.u*N[2])
      let h=b.vert(f.p(X,Y,Z),world,c,126,edge,p,.73+.284*p)
      if(k&&edge>0){b.idx(h-3,h-2,h);b.idx(h-3,h,h-1)}
     }
    }
   }
  }else{
   let p=(t,s)=>{let [x,y,z]=curve(t),w=s*span*.107;return f.p(x-v*w,y-Math.abs(w)*.546,z+u*w)}
   for(let j=0;j<4;j++)for(let k of [-1,1])b.quad(p(j/4,0),p(j/4,k),p((j+1)/4,k),p((j+1)/4,0),hue,M.PALM,null,[0,0,1,1])
  }
 }
 if(l)for(let k=0;k<38;k++){
  let t=k*2.39996,c=r.pick([0x705324,0x946131,0x614426])
  let X=tip[0]+d*cos(t),Z=tip[2]+d*sin(t),Y=tip[1]-r.b(.237,.915)
  f.pipe([X,Y,Z],[X+.143*cos(t),Y+.215,Z+.143*sin(t)],.113,c,M.PLANK,.049,5)
 }
}

