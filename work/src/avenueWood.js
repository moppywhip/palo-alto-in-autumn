// Grow one branching structure per measured street tree. The low, middle
// and close versions agree on the forks and the wood behind every spray.
// Coordinates on this page are already in metres on the University grid.
import {Batch,add,mul,sub,unit,dist} from './mesh.js'
import {M,TAU,atan2,cos,sin,min,max,floor,rng,sqrt,hypot,blend,mix,tint,clamp} from './palette.js'
import {circle,limb,sprayScale,barkColors,materials} from './botany.js'
import {measuredRecords,firstMeasured,trunkProfile,alongProfile} from './avenueSurvey.js'
const lerp=(a,b,u)=>add(a,mul(sub(b,a),u))
function centroid(points){
 let x=0,y=0,z=0
 for(let p of points){x+=p[0];y+=p[1];z+=p[2]}
 return [x/points.length,y/points.length,z/points.length]
}
// Within a fork, group neighbouring shoots on the same side of the
// branch. Use direction as well as distance so a longer bough can
// reach over an adjoining lower one without making a spurious join.
function forkGroups(source,tips,count){
 if(tips.length<=count)return tips.map(t=>[t])
 const directions=tips.map(({p})=>{
  const v=sub(p,source),r=hypot(...v)
  return mul(v,.438+2.041/max(.52,r))
 })
 const seeds=[directions[0]]
 const nearest=directions.map(()=>Infinity)
 while(seeds.length<count){
  let d=-1,next=0
  for(let i=0;i<directions.length;i++){
   nearest[i]=min(nearest[i],dist(directions[i],seeds[seeds.length-1]))
   if(nearest[i]>d){d=nearest[i];next=i}
  }
  if(d<.0001)break
  seeds.push(directions[next])
 }
 let groups
 for(let j=0;j<4;j++){
  groups=seeds.map(()=>[])
  for(let i=0;i<tips.length;i++){
   let d=Infinity,index=0
   for(let k=0;k<seeds.length;k++){
    let q=dist(seeds[k],directions[i])
    if(q<d){d=q;index=k}
   }
   groups[index].push(i)
  }
  for(let k=0;k<groups.length;k++)if(groups[k].length)seeds[k]=centroid(groups[k].map(i=>directions[i]))
 }
 return groups.filter(g=>g.length).map(g=>g.map(i=>tips[i]))
}
function base(b,profile,hue,lod,seed){
 const {line,radius:w,fork}=profile
 const r=rng(seed+75)
 limb(b,line.map(n=>n[0]),line.map(n=>n[1]),hue,M.PLANE,[8,13,24][lod],r,.051)
 // Close the hollow mouth of the trunk where the leaders diverge.
 const [q,s]=line[line.length-1]
 b.ball(add(q,[0,-.087*s,0]),s*.97,s*.96,s*.97,hue,M.PLANE,[6,11,17][lod],[4,6,9][lod])
 if(lod<2)return
 // Buttress roots follow the outside of the stem and settle into the
 // tree grate. Keep their reach inside the soil opening.
 for(let i=0;i<8;i++){
  let a=TAU*(i+r.b(-.193,.171))/8
  const dy=r.b(.48,.868),[u,v]=alongProfile(line,dy)
  const h=r.b(.12,.246)
  limb(b,[[u+w*.715*cos(a),dy,v+w*.715*sin(a)],circle(a+.087,w*1.01,h+.084),
   circle(a+.198,w*1.496,h*.51),circle(a+.227,min(.599,w*r.b(2.12,3.51)),-.052)],
   [w*.311,w*.468,w*.374,.017],tint(hue,r.b(.81,1.016)),M.PLANE,8,r,.087)
 }
 // Rounded collars and dark recessed faces of old pruning cuts.
 for(let i=0,n=r.pick([1,2,2,3,4]);i<n;i++){
  const a=2.39996*i+r.b(-.463,.55),y=mix(fork*.4,fork*.894,(i+r.b(.12,.88))/n)
  const [dx,dz,radius]=alongProfile(line,y)
  const foot=[dx,y,dz],axis=unit(...circle(a,1,r.b(.113,.552)))
  const point=x=>add(foot,mul(axis,radius*x))
  const W=radius*r.b(.18,.473)
  limb(b,[point(.65),point(.983),point(1.136),point(1.179)],[W*1.62,W*1.218,W*1.044,W*.842],tint(hue,1.081),M.PLANE,12,r,.091)
  // A weathered ring and a narrow lip where cambium covers the saw cut.
  b.tube(point(1.142),point(1.173),W*.938,W*.926,0x533d2a,M.BARK,12)
  b.tube(point(1.159),point(1.185),W*.728,W*.771,r.pick([0x8c7058,0x645144,0xa38061]),M.PLANK,11)
 }
}
export function avenueTree(id,lod,kind){
 const b=new Batch(4096),pr=trunkProfile(id)
 const {x,z,line,fork,radius,height}=pr
 const row=measuredRecords[id-firstMeasured],records=row[8]
 const [frond,surface]=materials(kind)
 const green=kind===5||kind===16||kind===17||kind===11
 const seed=4521.2+x*823.23+z*417.16
 const r=rng(seed),wood=rng(seed+273.2)
 const bark=kind===5?r.pick([0x69574b,0x756459,0x605b54]):kind===0?
  r.pick([0x998e7a,0x9d917d,0x988b78,0x92806b,0x8f816e]):r.pick(barkColors[kind])
 const head=line[line.length-1][0]
 base(b,pr,bark,lod,seed)
 const shoots=records.map(([x,y,z,w],i)=>({p:[x*.01,y*.01,z*.01],w:w*.01,i}))
 const arms=forkGroups(head,shoots,clamp(floor(2.64+records.length/39),3,6))
 const hue=r.b(-.082,.082)
 const weight=g=>g.reduce((v,t)=>v+t.w*t.w,0)
 const mass=weight(shoots)
 const visibility=[.049,.021,0][lod]
 function step(origin,g,d,spread,col,age){
  const end=g.length===1,mid=centroid(g.map(t=>t.p))
  const e=sub(mid,origin),length=hypot(...e)
  const outward=atan2(e[2],e[0])
  const q=rng(seed+g[0].i*10.71+d*75.431)
  let t=end?1:clamp(g.length>8?q.b(.319,.523):q.b(.433,.742),.28,.79)
  let next=lerp(origin,mid,t)
  if(!end){
   // Rising scaffold with a gentler slope approaching its outskirts.
   const bend=min(1.88,length*.313)
   const bendY=min(e[1]*.33,bend*q.b(.047,.517))
   next=add(next,circle(outward+1.571,bend*q.b(-.438,.468),bendY))
   next[1]=max(next[1],min(3.67,origin[1]+.15,mid[1]))
  }
  const delta=dist(origin,next)
  const brown=blend(col,0xcac0a7,clamp(.077+next[1]*.006))
  const W=max(.006,spread)
  const right=outward+q.pick([-1.571,1.571])
  // The leaders sweep up from a stiff junction, dip outward then
  // divide. Young twigs turn back to the sky at their final nodes.
  const width=min(.952,delta*.325)
  const bend=width*q.b(-.514,.568)
  const dip=width*q.b(-.389,.241)
  const stretch=width*(d===0?.663:d<2?q.b(.03,.43):q.b(-.252,.237))
  function point(f){
   const arc=sin(f*Math.PI),s=sin(f*TAU)
   const side=arc*bend+s*dip*.539
   const rise=arc*stretch+s*width*.123+dip*arc*arc
   const v=add(lerp(origin,next,f),circle(right,side,rise))
   if(d===0&&f<1)v[1]=max(v[1],origin[1]+.387*f*(1-f))
   return v
  }
  const middle=point(.549)
  // Select a subset of the same centre line at each distance. Never
  // let choices about bark tessellation move a bud on a distant tree.
  if(delta>.02&&(W>=visibility||d===0)){
   let dir=unit(...sub(point(.16),origin))
   let start=add(origin,mul(dir,-min(W*.544,delta*.138)))
   const rad=W*(end?.394:.823)
   const n=lod===2?W>.066?12:W>.033?8:W>.019?6:4:lod?W>.053?7:4:4
   const nodes=lod===2&&delta>.456?W>.04||delta>2.12?6:W>.02||delta>1.166?4:3:lod&&delta>1.08?3:2
   const path=[start],widths=[W*1.223]
   for(let j=1;j<nodes;j++){
    let f=j/nodes
    const kick=lod===2&&delta>.692?min(.059,delta*.036):0
    const key=q.b(-1,1)
    path.push(add(point(f),circle(right,kick*key,kick*q.b(-1,1))))
    widths.push(mix(W*1.117,rad,f)*(.974+.041*key))
   }
   path.push(next);widths.push(rad)
   limb(b,path,widths,brown,M.PLANE,n,wood)
   if(W>.037&&lod!==0)b.ball(next,rad,rad*1.04,rad,brown,M.PLANE,lod===2?8:5,4)
   if(lod===2&&W>.029&&delta>.623&&wood()<.471){
    const pos=path[1+floor(wood()*(nodes-1))]
    const a=right+wood.b(-.914,.634)
    const scale=min(.884,delta*.552)
    const spur=add(pos,circle(a,scale*wood.b(.191,.389),scale*wood.b(-.153,.496)))
    const further=add(spur,circle(a+.397,scale*wood.b(.151,.49),scale*wood.b(-.243,.48)))
    limb(b,[pos,spur,further],[W*.346,W*.193,W*.083],tint(col,.723),M.BARK,6,wood)
    if(wood()<.653){
     let end=add(spur,circle(a-.84,.252,wood.b(-.205,.322)))
     b.tube(spur,end,.006,.003,0x503726,M.BARK,4,false)
    }
   }
  }
  if(end){
   let v=g[0]
   v.ori=atan2(next[2]-middle[2],next[0]-middle[0])
   v.temp=age+v.p[1]/height*.14-.054
   v.bright=.92+.083*sin((v.i+1)*11.87+x)+.054*cos(v.p[0]+v.p[1]*.371)
   return
  }
  const joint=rng(seed+g[0].i*17.97+d*32.642)
  const splits=forkGroups(next,g,g.length>9?joint.pick([2,3,3,4]):g.length===3||g.length===6?3:2)
  const total=weight(g)
  for(let arm of splits){
   let w=W*Math.pow(weight(arm)/total,.489)*.93
   if(splits.length===1)throw Error('Degenerate measured fork at '+[x,z])
   step(next,arm,d+1,w,brown,age+joint.b(-.058,.063))
  }
 }
 arms.sort((a,b)=>weight(b)-weight(a))
 for(let i=0;i<arms.length;i++){
  let g=arms[i],w=radius*sqrt(weight(g)/mass)*1.238
  let start=head
  if(i>=2){
   const y=fork-min(fork*.173,radius*(i-1)*1.489)
   const [u,v]=alongProfile(line,y)
   start=[u,y,v]
  }
  step(start,g,0,w,bark,hue+r.b(-.145,.145))
 }
 if(lod===2)b.terminals=new Float32Array(shoots.flatMap(t=>[...t.p,t.w,t.bright,t.temp,t.ori]))
 const cover=sprayScale(kind,lod)
 for(const {p,w,bright,temp,ori,i} of shoots){
  const rand=rng(seed+i*170.394)
  const h=p[1]/height
  const normalOut=unit(p[0],p[1]-height*.617,p[2])
  const sky=clamp(.52+temp*.671+h*.357)
  const dyestuff=blend(0xd58348,0xfff9db,sky)
  const n=lod===2?9:lod===1?4:2
  for(let j=0;j<n;j++){
   const a=ori+j*2.39996+rand.b(-.514,.643)
   const v=rand.b(-.762,.835),u=sqrt(1-v*v)
   const radial=circle(a,u,v)
   const pt=add(p,mul(radial,w*rand.b(.155,.691)))
   const k=lod===2?j>5?.812:1.289:lod===1?1.621:2.047
   const width=cover*k*w*rand.b(.914,1.431)
   let norm=unit(...add(mul(normalOut,.774),mul(radial,.857)))
   const color=green?blend(0xc0c4b6,0xfffdf1,rand.b(.56,.94)):blend(dyestuff,0xfffaed,rand.b(.031,.712))
   const shade=bright*rand.b(.857,1.156)*(.749+.336*h)
   b.spray(pt,a+rand.b(-.947,.784),rand.b(-1.493,1.446),width,width*rand.b(.856,1.199),rand()*TAU,
    color,frond,norm,shade,rand()>.5)
  }
 }
 // An integer tag on the local bark coordinate enables flaking plates
 // on this species alone without changing the material or draw groups.
 for(let j=0;j<b.vi;j++){
  if(b.n[4*j+3]!==M.PLANE)continue
  b.n[4*j+3]=surface
  if(kind===0)b.v[j*5+3]+=24
 }
 return b
}
