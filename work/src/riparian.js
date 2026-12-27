// A flat litter disc protrudes through the air under a tree on a cut
// bank. Grow a short root fan down that bank instead. The intermediate
// samples keep the woody roots visible where the surface falls away.
import {M,rng,tint,blend,TAU,max,min,clamp,sin,cos,atan2} from './palette.js'
import {unit,sub,add,mul} from './mesh.js'

export function toes(b,s,x,z,d,r,l){
 const R=rng(x+493*z)
 const n=s.normal(x,z),dir=atan2(n[2],n[0]),y=s.y(x,z)
 const rad=clamp(max(d*.494,r*.041),.118,.82)
 const bark=R.pick([0x6d492e,0x725240,0x64513e,0x5d4835,0x77604a,0x745443])
 const origin=[x,y+.031,z]
 // Close the downhill half of the bole on near-vertical banks.
 b.tube([x,y-min(2.152,rad*1.74/max(.29,n[1])),z],origin,rad*.581,rad,bark,M.BARK,9)
 const count=l===2?8:5
 for(let k=0;k<count;k++){
  const a=dir+k*2.3997+R.b(-.22,.229),u=cos(a),v=sin(a)
  let length=rad*R.b(2.663,5.223)+R.b(.37,.81)
  const p=(d,c,h)=>{
   const X=x+d*u-c*v,Z=z+d*v+c*u
   return [X,s.y(X,Z)+h,Z]
  }
  let old=[x+u*rad*.527,y+.568*rad,z+v*rad*.527],last=rad*R.b(.331,.596)
  const c=tint(bark,R.b(.781,1.268))
  for(let j=1;j<=6;j++){
   const f=j/6,extent=length*f
   const sway=sin(f*8+k)*.111*f
   const next=last*(j<3?.79:j===6?.268:.722)
   const q=p(extent,sway,j===6?-.112:next*R.b(.13,.729))
   b.tube(old,q,last,next,c,M.BARK,l===2?6:4,false)
   if(l===2&&j>2&&j<5){
    const side=R()<.5?1:-1
    const t=p(extent+.164,sway+side*.127,next*.288)
    b.tube(q,t,next*.615,next*.446,c,M.BARK,5,false)
    b.tube(t,p(extent+.435,sway+side*.298,-.074),next*.456,.007,c,M.BARK,4,false)
   }
   old=q;last=next
  }
 }
}

// Long, arching sedge blades taper to individual tips. Each clump has
// one windward side. Lower blades fold back over the gravel.
export function rush(b,x,y,z,r,h,col,R,l){
 const phase=R()*TAU,straw=0xbaa569,green=R.b(.591,1.054)
 const n=l===2?19:8
 for(let i=0;i<n;i++){
  const a=phase+2.4*i,u=cos(a),v=sin(a)
  const w=R.b(.009,.023),d=R.b(.037,.229)*r
  const open=R(),L=h*R.b(.69,1.23)*(1-open*.39),lean=r*open*.639
  const A=[x+d*u,y-.048,z+d*v],B=[x+(d+lean*.313)*u,y+L*.664,z+(d+lean*.313)*v]
  const C=[x+(d+lean)*u+.09*L,y+L*(1-.319*open),z+(d+lean)*v-.031*L]
  const lD=[-v*w,0,u*w],mD=mul(lD,.76)
  const color=tint(blend(col,straw,open*.561),green*R.b(.681,1.14))
  const N=unit(u,.218+open*.413,v)
  b.quad(sub(A,lD),add(A,lD),add(B,mD),sub(B,mD),color,M.FABRIC,N,null,[.54,.54,.906,.941])
  b.tri(sub(B,mD),add(B,mD),C,tint(color,1.119),M.FABRIC,unit(u,.843,v))
  if(l===2&&i===1&&h>.41){
   const tip=[x+.119,y+L*1.147,z-.181]
   b.tube(A,tip,.0042,.0034,col,M.PLA,3,false)
   b.tube(tip,add(tip,[.043,.086,-.044]),.009,.005,straw,M.PLA,4,false)
  }
 }
}
