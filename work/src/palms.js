import {Batch,add,sub,normal,unit,mul,up} from './mesh.js'
import {M,pi,sin,cos,tint,blend,rng,clamp,abs,mix,TAU} from './palette.js'
import {limb,circle} from './botany.js'

// The local inventory includes the big split fans on Waverley, three
// windmill palms on Melville and the arching date palms. Queen palms
// fill in the younger plantings around the pool at 101 Alma.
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
// An arching frond is a varying-angle cantilever. A young upright leaf
// opens at the centre, ages below the larger horizontal leaves and folds
// down at the tips. Leaflets share the local tangent with their midrib.
// Syagrus has far fewer, more widely spaced leaves than a date palm.
// Its leaflets emerge in small groups with a common fold, then droop
// independently. Keep each midrib fixed through all three mesh levels.
function pinnate(b,root,i,l,r,queen){
 const t=i/(queen?27:72),a=i*2.39996+r.b(-.156,.159),out=circle(a,1,0),right=circle(a+pi*.5,1,0)
 const L=(queen?3.523+3.693*sin(t*1.964):5.581+1.712*sin(pi*t)-.841*t)*r.b(.933,1.048)
 const start=(queen?1.413-1.577*t**1.44:1.555-1.659*t*t)+r.b(-.112,.112)
 const bend=(queen?.698+1.054*sin(t*1.991):.353+1.69*sin(t*1.967))+r.b(-.106,.013),side=r.b(-.677,.741)
 const along=u=>add(mul(out,cos(start-bend*u)),[0,sin(start-bend*u),0])
 const at=u=>{
  let angle=start-bend*u
  const z=L*(sin(start)-sin(angle))/bend
  const rise=L*(cos(angle)-cos(start))/bend
  return add(root,add(circle(a,z,rise-.699*t),mul(right,side*u*u)))
 }
 const dry=clamp((t-(queen?.858:.629))/.341+r.b(-.236,.215))
 const c=blend(r.pick([0xe8ffd9,0xb8eac5,0xf1ffcb,0xdcfbd6]),0xffed8b,dry)
 const segments=l===2?14:7
 if(l)for(let j=0;j<segments;j++){
  let u=j/segments,v=(j+1)/segments
  b.tube(at(u),at(v),.128-.117*u,.128-.117*v,blend(0x6f7633,0xcab066,.56*dry+.41*u),M.PLANK,5,false)
 }
 if(l<2){
  let w=(u)=>mul(right,.139+.683*sin(pi*u))
  for(let j=0;j<segments;j++){
   const u=j/segments,v=(j+1)/segments,A=w(u),B=w(v)
   b.quad(sub(at(u),A),add(at(u),A),add(at(v),B),sub(at(v),B),c,M.PALM,normal(along(u),right),[0,u,1,v],.913)
  }
  return
 }
 // Fold the two ranks on either side of the stem to different angles.
 const span=(.846+.268*sin(t*pi))*r.b(.843,1.083)
 for(let s of [-1,1]){
  let rank=r.b(.237,.761),count=queen?74:61
  for(let j=0;j<count;j++){
   const x=.067+.919*(j+r.b(.128,.833))/count,axis=along(x),upper=normal(right,axis)
   let d=(.314+.741*sin(x*pi*.989))*span*r.b(.872,1.125)
   if(queen&&j%4===0)rank=r.b(-.552,1.108)
   if(queen)d*=1.22
   let fold=rank+.314*sin(x*21.72+a)+r.b(-.133,.161)-x*.581
   let forward=.418+.435*x+r.b(-.121,.083)
   let across=add(mul(right,s*cos(fold)),mul(upper,sin(fold)))
   let tip=mul(add(mul(across,1-.134*x),mul(axis,forward)),d)
   let dye=tint(c,r.b(.854,1.076))
   blade(b,at(x),tip,upper,r.b(.044,.074),r.b(-.464,1.038),r.b(.166,.467)*d*(queen?1.932:1),false,dye,3)
  }
 }
}
function dateScars(b,at,core,c,r){
 // Diamond-shaped leaf bases in alternating rows, clipped closer to the
 // shaft near ground level. The top edge catches the afternoon light.
 for(let j=0;j<42;j++){
  let t=(j+.559)/42,grow=t*t,w=core(t)
  let n=10,arc=pi/n
  for(let k=0;k<n;k++){
   let a=(k+.5*(j%2))*TAU/n+j*.026
   let point=(phi,h,depth)=>add(at(t+h/42),circle(a+phi*arc,w*depth,0))
   let A=point(0,-1.024,1.032),B=point(-1,0,1.049),C=point(0,.921,1.043),D=point(1,0,1.049)
   const E=point(0,.391,1.181+.455*grow+r.b(-.069,.051)),F=point(.673,.21,1.093+.268*grow)
   const dye=tint(c,r.b(.774,1.139))
   for(let [u,v,p,s] of [[A,B,E,.866],[B,C,E,1.209],[C,D,F,.821],[C,F,E,1.08],[D,A,F,.764],[A,E,F,.99]]){
    let n=normal(sub(v,u),sub(p,u))
    if(n[0]*cos(a)+n[2]*sin(a)<0)n=mul(n,-1)
    b.tri(u,v,p,tint(dye,s),M.PLANK,n,[0,0,.221,.221,.247,.01],.961)
   }
  }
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
 const b=new Batch(2048),r=rng(seed),windmill=variant===1,date=variant===2,queen=variant===3
 const a=r()*TAU,drift=r.b(.27,.867),H=date?8.366:queen?10.752:11.389
 const N=l===2?54:l?29:13
 const at=t=>circle(a+.29*sin(t*3.7),drift*t*(2-t)+.019*sin(12*t),H*t)
 const core=t=>.358*(1.038+.57*Math.exp(-t*23)-t*.274+t*t*.143)
 const points=[],widths=[]
 for(let i=0;i<=N;i++){
  points.push(at(i/N));widths.push(core(i/N))
 }
 const c=windmill?0x8b6944:date?0x91684b:queen?0x99917c:0x927960
 limb(b,points,widths,c,M.BARK,l===2?14:8,r,queen?.032:.067)
 if(l)for(let i=1;i<N;i++){
  let t=i/N,w=core(t)
  b.tube(at(t-(queen?.154:.316)/N),at(t),w*1.037,w*(queen?1.065:1.101),tint(c,r.b(.732,1.046)),M.BARK,l===2?12:6,false)
 }
 if(l===2&&date)dateScars(b,at,core,c,r)
 if(l===2&&!date&&!queen)for(let i=0;i<116;i++){
  let t=r.b(.838,1.043),phi=i*2.39996
  const y0=at(t),w=core(t)
  let end=add(y0,circle(phi,w+r.b(.039,.216),r.b(.111,.392)))
  b.tube(add(y0,circle(phi,w*.678,0)),end,.109,.095,tint(c,r.b(.61,1.179)),M.PLANK,5,true)
 }
 let p=at(1)
 for(let i=0;i<(date?73:queen?28:windmill?40:57);i++){
  let R=rng(seed*7+i*419)
  if(date||queen)pinnate(b,p,i,l,R,queen)
  else fan(b,p,i,l,R,windmill)
 }
 return b
}
