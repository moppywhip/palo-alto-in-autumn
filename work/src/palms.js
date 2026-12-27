import {Batch,add,sub,normal,unit,mul,up} from './mesh.js'
import {M,pi,sin,cos,tint,blend,rng,clamp,abs,mix,TAU} from './palette.js'
import {limb,circle} from './botany.js'

// The local inventory includes the big split fans on Waverley, three
// windmill palms on Melville, and Phoenix with arching pinnate leaves.
// Shape the crown in tree-local units. The survey scales the height,
// radius, lean and lower shaft diameter independently for each instance.
function blade(b,a,bend,n,width,twist,sag,dry,color,sections){
 let last
 b.space((sections+1)*3,sections*12)
 for(let j=0;j<=sections;j++){
  const t=j/sections
  let u=1-t*t
  const p=add(a,mul(bend,t))
  p[1]-=sag*t*t*(.396+.604*t)
  const w=width*(.069+.931*u)*(.88+.12*sin(8*t))
  let left=normal(bend,n)
  const side=add(mul(left,cos(twist*t)),mul(n,sin(twist*t)))
  const along=unit(...sub(bend,[0,sag*t*(.793+1.812*t),0]))
  const face=normal(side,along)
  let first=b.vi
  for(let edge of [-1,0,1]){
   const U=unit(...add(face,mul(side,(edge||-.5)*.318)))
   const P=add(add(p,mul(side,w*edge)),mul(face,edge?-.142*w:.226*w))
   b.vert(P,U,edge===0?tint(color,1.081):color,dry?M.FABRIC:126,edge,t,.751+.292*t)
  }
  if(j)for(let k=0;k<2;k++){b.idx(last+k,last+k+1,first+k+1);b.idx(last+k,first+k+1,first+k)}
  last=first
 }
}
function pinnate(b,root,i,l,r){
 let t=i/64,a=i*2.39996+r.b(-.153,.182),out=circle(a,1,0),right=circle(a+pi*.5,1,0)
 const run=(2.11+3.691*sin(.163+t*2.589))*r.b(.791,1.056)
 let height=2.449-2.781*t,droop=.491+2.537*t,side=r.b(-.57,.59)
 const at=u=>add(root,add(circle(a,run*u,height*u-droop*u*u*u-.417*t),mul(right,side*u*u)))
 const c=r.pick([0xe4f3df,0xc2d6c8,0xfcf7d2,0xf5ffe2])
 if(l)for(let j=0;j<6;j++)b.tube(at(j/6),at((j+1)/6),.102-.015*j,.088-.015*j,0xaa954f,M.PLANK,5,false)
 if(l<2){
  for(let j=0;j<3;j++){
   const u=j/3,e=(j+1)/3
   const A=mul(right,.401+.538*sin(pi*u)),B=mul(right,.401+.538*sin(pi*e))
   b.quad(sub(at(u),A),add(at(u),A),add(at(e),B),sub(at(e),B),c,M.PALM,up,[0,u,1,e],.913)
  }
  return
 }
 for(let s of [-1,1])for(let j=0;j<46;j++){
  const x=.078+.915*(j+r.b(.057,.945))/46
  let d=(.436+.798*sin(x*pi*.975))*r.b(.73,1.118)
  let bend=add(mul(out,(.17+.59*x)*d),mul(right,s*d*(1-x*.338)))
  bend[1]=r.b(.047,.322)-t*.194
  const dye=tint(c,r.b(.811,1.068))
  blade(b,at(x),bend,up,r.b(.033,.057),r.b(-.671,1.293),r.b(.157,.52)*d,false,dye,3)
 }
}
function fan(b,root,i,l,r,windmill){
 const n=windmill?34:46,dry=i>=n,t=i/n,a=i*2.39996+r.b(-.211,.218)
 const out=circle(a,1,0),across=circle(a+pi*.5,1,0)
 const roll=1.223-t*1.954+r.b(-.196,.154),span=r.b(.809,1.074)
 const len=span*(windmill?2.278:2.914)*(dry?.418:1)
 const petiole=add(root,circle(a,len*cos(roll),1.751*sin(roll)-.476*t))
 const shape=unit(...sub(petiole,root))
 const sky=normal(across,shape)
 const col=r.pick(dry?[0x8c653b,0xab7c40,0x81552c]:[0xe3f6de,0xfbf1bd,0xd6ebe2,0xecf9e3])
 b.tube(root,petiole,.076,.039,dry?0x996b3b:0x919047,M.PLANK,l===2?6:3,false)
 const width=windmill?1.786:1.514,L=span*(dry?1.684:windmill?2.932:2.491)
 const ribs=l===2?(windmill?41:51):l?25:14
 let hinge=petiole
 for(let j=0;j<ribs;j++){
  let phi=(2*(j+.5)/ribs-1)*width
  let length=L*r.b(.876,1.08)*(1-.237*abs(phi)/width)
  const fold=roll+(dry?-.261:.264)+.042*cos(phi*3)
  let dir=add(mul(circle(a,cos(fold),sin(fold)*.532),cos(phi)),mul(across,sin(phi)))
  dir[1]+=dry?-.276:.165-.087*(phi*phi)
  let bend=mul(dir,length),h=windmill?.238:.369
  let n=unit(...add(sky,circle(a,.247,0)))
  let droop=length*r.b(.4,1.126)*(dry?.839:h)
  const dye=tint(col,r.b(.808,1.073))
  // Folds join over the inner fan, then split into individual tapered tips.
  let start=add(petiole,mul(bend,.396)),tip=add(petiole,bend)
  let tangent=normal(dir,n)
  let W=length*width/ribs
  let edge=mul(tangent,W*.558)
  b.tri(hinge,sub(start,edge),add(start,edge),dye,dry?M.FABRIC:126,n,[0,0,-1,.31,1,.31],.887)
  if(l===2)blade(b,start,mul(bend,.604),n,W*.857,r.b(-.291,.473),droop,dry,dye,3)
  else{
   tip[1]-=droop*.747
   b.quad(sub(start,edge),add(start,edge),add(tip,mul(edge,1.316)),sub(tip,mul(edge,1.316)),dye,dry?M.FABRIC:126,n,[0,0,1,1])
  }
 }
}
export function palm(variant,seed,l){
 const b=new Batch(2048),r=rng(seed),windmill=variant===1,date=variant===2
 const a=r()*TAU,drift=r.b(.27,.867),H=date?11.764:11.389
 const N=l===2?54:l?29:13
 const at=t=>circle(a+.29*sin(t*3.7),drift*t*(2-t)+.019*sin(12*t),H*t)
 const core=t=>.358*(1.038+.57*Math.exp(-t*23)-t*.274+t*t*.143)
 const points=[],widths=[]
 for(let i=0;i<=N;i++){
  points.push(at(i/N));widths.push(core(i/N))
 }
 const c=windmill?0x8b6944:date?0x91684b:0x927960
 limb(b,points,widths,c,M.BARK,l===2?14:8,r,.067)
 if(l)for(let i=1;i<N;i++){
  let t=i/N,w=core(t)
  b.tube(at(t-.316/N),at(t),w*1.037,w*1.101,tint(c,r.b(.732,1.046)),M.BARK,l===2?12:6,false)
 }
 if(l===2)for(let i=0;i<(date?367:116);i++){
  let t=r.b(date?.332:.838,1.043),phi=i*2.39996
  const y0=at(t),w=core(t)
  let end=add(y0,circle(phi,w+r.b(.039,.216),r.b(.111,.392)))
  b.tube(add(y0,circle(phi,w*.678,0)),end,.109,.095,tint(c,r.b(.61,1.179)),M.PLANK,5,true)
 }
 let p=at(1)
 for(let i=0;i<(date?65:windmill?40:57);i++){
  let R=rng(seed*7+i*419)
  if(date)pinnate(b,p,i,l,R)
  else fan(b,p,i,l,R,windmill)
 }
 return b
}
