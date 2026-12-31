import {unit} from './mesh.js'
import {M,pi,sin,cos,rng,tint} from './palette.js'

const both=[-1,1]

// The two Oregon corners have broad dry bunchgrasses. Each arc starts
// below the mulch and reaches its high point before the tip curls over.
// The narrow inner leaves stay upright inside the fan.
export function bunch(f,l,x,z,w,h,c){
 const R=rng(Math.round(7331*x+13821*z))
 const n=l===2?12:l?7:4
 const rot=R.b(0,2*pi)
 for(let j=0;j<n;j++){
  const a=rot+2*pi*j/n+R.b(-.198,.198),u=cos(a),v=sin(a)
  const radius=w*R.b(.721,.967),height=h*R.b(.648,.923)
  const normal=unit(u,1.129,v),color=tint(c,R.b(.853,1.137))
  const root=R.b(.092,.219),drift=R.b(-.136,.136)
  const band=(r,y,k)=>both.map(t=>{
   const d=(k*t+drift*r)*w
   return f.p(x+u*r*radius-v*d,y,z+v*r*radius+u*d)
  })
  const middle=band(.483,.118+.676*height,l===2?.211:.259)
  const tip=band(1,.118+R.b(.186,.688)*height,l===2?.158:.209)
  const spread=(p,q,b,t,light)=>f.b.quad(p[1],p[0],q[0],q[1],color,M.WEED,normal,
   j%2?[1,b,0,t]:[0,b,1,t],light)
  spread(band(root,.047,.166),middle,0,.51,[.47,.47,.907,.907])
  if(l===2){
   const bow=band(.716,.118+height*.842,.236)
   spread(middle,bow,.51,.698,.932)
   spread(bow,tip,.698,1,1.036)
  }else spread(middle,tip,.51,1,.991)
  if(j%2===0){
   const length=h*R.b(.934,1.178)
   f.b.spray(f.p(x+.129*u*w,.081+.42*length,z+.129*v*w),a-pi/2,.253,
    w*.624,length,R.b(-.11,.11),tint(color,1.05),M.WEED,normal,.921,j%4===0)
  }
 }
}

// Keep the short border plants grounded even when the length varies.
export function sedge(f,x,z,w,h,c,R){
 for(let j=0;j<4;j++){
  const length=h*R.b(.86,1.25),roll=R.b(-.14,.14)
  f.b.spray(f.p(x,.036+length*.483,z),j*.82,.16,w,length,roll,c,M.WEED,
   unit(cos(j),.88,sin(j)),R.b(.82,1))
 }
}
