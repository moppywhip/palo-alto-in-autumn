import {M,pi,sin,cos,rng,tint} from './palette.js'
import {unit} from './mesh.js'

// Trim the low returns of the vegetation survey in the area being
// replanted. Each clump is stored as three numbers in eighth metres.
/** @param {{shrub?:number[]}} data @param {(x:number,z:number)=>boolean} replace */
export function clearUnderstory(data,replace){
 const a=data.shrub
 if(!a)return
 let n=0
 for(let i=0;i<a.length;i+=3){
  if(replace(a[i]/8,a[i+1]/8))continue
  a[n++]=a[i]
  a[n++]=a[i+1]
  a[n++]=a[i+2]
 }
 a.length=n
}

// A tree fern in a sheltered courtyard. Trace the droop of each frond,
// then split the leaflets towards the tip. The rachis and both halves
// of each leaf share the same sway coordinate.
export function treeFern(f,l,seed){
 const r=rng(seed),b=f.b
 f.pole(0,0,-.062,.929,.146,0x614d31,M.BARK,.127,8)
 for(let i=0;i<15;i++){
  const a=i*2.39996+r.b(-.183,.183),v=sin(a),u=cos(a)
  const index=i/14,c=tint(r.pick([0x93ad40,0x7e9527,0x819b2e,0x92ac53]),1.014-index*.338)
  const d=(.664+sin(.26+index*2.692)*.86)*r.b(.893,1.116)
  const high=r.b(1.158,1.573)-index*.379,drop=.312+index*1.337
  const p=(t,x=0,h=0)=>{
   const along=d*(.614+.386*t)*t
   return [u*along-x*v,.823+high*t-drop*t*t*t+h,v*along+x*u]
  }
  const n=l?7:4
  for(let j=0;j<n;j++){
   const t=j/n
   if(l)f.pipe(p(t),p((j+1)/n),.016-.01*t,0x788239,M.PLANK,.015-.01*t,4,false)
   else f.beam(p(t),p((j+1)/n),.037,.029,0x74812b,M.MOSS)
  }
  const count=l===2?19:l?11:6
  const u0=f.u*u-f.v*v,v0=f.v*u+f.u*v
  for(const s of [-1,1]){
   for(let j=0;j<count;j++){
    const t=.178+j*.812/count,w=(.027+sin(j/count*pi)*.157)*d
    const mid=t+w*.279/d
    const norm=unit((drop*3*t*t-high)*u0-.35*s*v0,1.2,(drop*3*t*t-high)*v0+.35*s*u0)
    const hue=tint(c,1+.104*sin(t*71+s))
    const gap=.377/count
    const base=p(t-gap),end=p(t+gap)
    const b0=p(mid-gap,w*s*.543,-.071*w),b1=p(mid+gap*.87,w*s*.543,-.071*w)
    const tip=p(mid+w*.162/d,s*w,-w*.263)
    if(l===2){
     b.quad(f.p(...base),f.p(...end),f.p(...b1),f.p(...b0),hue,126,norm,[0,t,1,mid])
     b.tri(f.p(...b0),f.p(...b1),f.p(...tip),tint(hue,1.108),126,norm,[0,mid,1,mid,.5,mid])
    }else b.tri(f.p(...base),f.p(...end),f.p(...tip),hue,126,norm,[0,t,1,t,.5,mid])
   }
  }
 }
}
