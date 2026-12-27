// Coast redwood, with a continuous leader, horizontal whorls, nodding
// secondaries and upturned growing tips. A branch is the same curve at
// each distance. The close model also exports joints for needle shoots.
import {M,TAU,pi,sin,cos,max,min,round,clamp,rng,tint,mix} from './palette.js'
import {Batch,normal,unit,dist,sub,add,mul,up} from './mesh.js'
import {limb,circle} from './botany.js'
function shoot(b,p,q,w,roll,c,ao,k,detailed){
 const axis=unit(...sub(q,p)),right=normal(axis,up),n=normal(right,axis)
 let v=add(mul(right,cos(roll)),mul(n,sin(roll))),N=normal(v,axis)
 if(N[1]<0)N=mul(N,-1)
 const a=(k-15)*2
 const d=mul(v,w*.5)
 if(!detailed){
  b.quad(sub(p,d),add(p,d),add(q,d),sub(q,d),c,M.PINE,N,[a,0,a+1,1],[ao*.78,ao*.78,ao,ao])
  return
 }
 let side=p=>max(3.182,p[1])
 let c0=add(mul(add(p,q),.5),circle(roll,.05,-.069*w))
 let last
 b.space(6,12)
 for(let j=0;j<3;j++){
  let m=j===0?p:j===1?c0:q
  let f=normal(v,j?sub(q,c0):sub(c0,p))
  if(f[1]<0)f=mul(f,-1)
  const v0=sub(m,d),v1=add(m,d)
  v0[1]=side(v0);v1[1]=side(v1)
  const color=ao*(.737+j*.1315)
  let h=b.vert(v0,unit(...sub(f,mul(v,.419))),c,28,a,j*.5,color)
  b.vert(v1,unit(...add(f,mul(v,.419))),c,28,a+1,j*.5,color)
  if(j){b.idx(last,last+1,h);b.idx(h,last+1,h+1)}
  last=h
 }
}
// El Palo Alto has a 90 inch bole and a surprisingly narrow crown.
// Its 14 model units are stretched over 33.78 m. Shape the bark here
// before applying the measured lean, so seams, scars and the water
// pipe follow exactly the same deformation as the central leader.
function sentinel(b,lod,core,rad,bark,seed){
 const levels=[-.29,.016,.052,.121,.224,.356,.56,.852,1.15,1.62,2.07,2.468,3.38,4.22,5.44,6.731,7.85,9.11,10.53,11.61,12.174,12.97,13.65,14]
 const n=[23,58,160][lod]
 const R=rng(seed+39)
 const split=(a,y)=>sin(a*7+y*.311)*.031+cos(a*3-.628)*.036+sin(a*18+y*.741)*.012
 const edge=(a,y,r)=>add(core(y),circle(a,rad(y)*(1+split(a,y))+r,0))
 const fissure=(a,y)=>split(a,y)+.024*sin(a*29-y*.713+sin(a*10))+.011*cos(a*67+sin(y*1.7+a*2))
 const point=(a,y)=>add(core(y),circle(a,rad(y)*(1+fissure(a,y)),0))
 b.space((n+1)*levels.length,n*6*(levels.length-1))
 let height=0,prev=levels[0]
 for(let y of levels){
  height+=(y-prev)*2.4;prev=y
  for(let i=0;i<=n;i++){
   const a=TAU*i/n,P=point(a,y)
   const perp=normal(sub(point(a,y+.012),point(a,y-.012)),sub(point(a+.018,y),point(a-.018,y)))
   const c=tint(bark,.907+.128*sin(a*19)+.063*cos(a*53)+.111*cos(a*12-.34*y))
   const j=b.vert(P,perp,c,M.BARK,i/n*5.24,height/1.753+.048*sin(9*a),clamp(.78+.166*y,.503,1))
   if(y!==levels[0]&&i){b.idx(j-n-2,j-1,j);b.idx(j-n-2,j,j-n-1)}
  }
 }
 if(!lod)return
 for(let i=0;i<17;i++){
  const a=(i+R()*.47)*TAU/17,tip=R.b(.73,2.654)
  const root=[edge(a,-.12,R.b(.233,.511)),edge(a+.012,.083,.037),edge(a-.014,.241,-.034),edge(a-.031,tip*.59,-.041),edge(a+.013,tip,-.102)]
  limb(b,root,[.261,.176,.151,.127,.078],tint(bark,R.b(.723,1.217)),M.BARK,lod===2?10:6,R,.154)
 }
 for(let k=0;k<43;k++){
  const a=k*2.399,y=R.b(.564,7.638),r=R.b(.051,.157)
  const y0=y+R.b(-.038,.084)
  const q=edge(a,y0,R.b(.013,.271)),c=tint(bark,R.b(.62,.91))
  b.tube(edge(a,y,-r*1.2),q,r*1.32,r*.72,c,M.BARK,8,true)
  if(lod===2)b.tube(q,add(q,circle(a,.011,.004)),r*.551,r*.564,tint(0xb08765,R.b(.71,1.096)),M.PLANK,8,true)
 }
 // Offset the riser slightly as it clears the lower burls.
 if(lod===2){
  let a=.952
  for(let j=0;j<59;j++){
   const at=k=>edge(a+.136*sin(k*.247),.209*k,.078)
   b.tube(at(j),at(j+1),.019,.019,0x60584a,M.METAL,6)
   if(j%3===2)b.tube(at(j),at(j+.109),.037,.037,0x97866d,M.METAL,7)
  }
 }
}
export function sequoia(seed,lod,elder=false){
 const b=new Batch(9216),r=rng(239*seed)
 const phi=r()*TAU,sway=r.b(.12,.62),W=r.b(.34,.416)
 const core=h=>circle(phi+.16*sin(.69*h),sway*h/14+.074*sin(.717*h),h)
 const radius=elder?h=>.029+1.105*Math.pow(clamp(1-Math.pow(max(h,0)/14,1.37)),.825)+.225*Math.exp(-5*max(h,0)):h=>W*(1.053-.0687*h+.618*Math.exp(-2.803*h)+.117*Math.exp(-h*.431))
 const path=[.016,.121,.298,.537,.943,1.766,2.552,3.882,5.36,7.63,9.218,11.534,13.012,13.772,14]
 const bark=elder?0x734635:r.pick([0x7c503a,0x80553e,0x77513c,0x8d5c41])
 if(elder)sentinel(b,lod,core,radius,bark,seed)
 else limb(b,path.map(core),path.map(radius),bark,M.BARK,[7,11,19][lod],rng(seed+14),.111)
 if(!elder&&lod){
  // Tapered buttress flutes and the scars of shed branches.
  for(let k=0;k<13;k++){
   const s=rng(seed+k*113),a=TAU*(k+s()*.619)/13
   const foot=circle(a,s.b(.581,.952),.034)
   const h=s.b(.833,1.83)
   const mid=add(core(.311),circle(a+.014,.419,0)),end=add(core(h),circle(a,radius(h)*.784,0))
   limb(b,[foot,mid,end],[s.b(.124,.215),.181,.075],tint(bark,s.b(.797,1.074)),M.BARK,lod===2?7:4,s)
  }
  for(let k=0;k<20;k++){
   const s=rng(seed+k*637),y=s.b(.696,6.103),a=k*2.399
   let stop=add(core(y),circle(a,radius(y)+s.b(.013,y<3?.06:.26),s.b(-.125,.117)))
   b.tube(core(y),stop,.054,s.b(.025,.058),tint(bark,s.b(.67,.97)),M.BARK,6,true)
  }
 }
 let tips=[]
 const high=elder?3.751:r.b(4.262,5.391)
 const count=(elder?91:56)+round(r.b(0,14))
 for(let k=0;k<count;k++){
  const s=rng(seed*7654+137*k)
  const m=(k+.667)/count
  let y=mix(high,13.841,m)+.174*sin(m*57.891),a=phi+k*2.3999+s.b(-.209,.314)
  let split=.79+.21*cos(m*36.73+sin(11*m)+phi)
  let pitch=m*.516+s.b(-.167,.147),len=(5.99*Math.pow(1-m,.719)*s.b(.605,1.095)+.216)*mix(split,1,.546)
  if(elder)len*=.769+.36*m+.219*sin(13*m)
  if(k%9===1||k%11===3)len*=.61
  let sag=s.b(.051,.199),arch=s.b(.014,.11),bend=s.b(-.137,.119)
  let radius=(.032+len*.0116)*s.b(.795,1.247)
  const trunk=core(y)
  function branch(t){
   let v=len*t
   const y1=(pitch-sag*(1-t)+arch*t*t*t)*v
   return add(trunk,circle(a+bend*t,v,max(3.703-y,y1)))
  }
  const woody=[trunk,branch(.264),branch(.527),branch(.754),branch(1)]
  if(lod||k%2===0)limb(b,woody,[radius,radius*.731,radius*.492,radius*.293,.008],bark,M.BARK,lod===2?6:3,s,.097)
  let n=round(5+len*2.23)
  const accent=s.b(.809,1.093)
  if(lod===0){
   // Compact at range. Keep greenery on the outer portion of the limbs.
   let t0=branch(.136),end=branch(1.097),w=1.19+.398*len
   shoot(b,t0,end,w,.16,0xf4ffe9,accent,21,false)
   shoot(b,t0,end,w*.807,1.39,0xf4ffe9,accent*.956,22,false)
   continue
  }
  for(let i=0;i<=n;i++){
   const R=rng(seed*386+i*991+k*181)
   let apex=i===n
   let t0=apex?.784:.149+.771*(i+R())/n
   let x=branch(t0)
   let side=i%2?1:-1
   let angle=apex?a:a+side*R.b(.569,1.408)*(1.028-.372*t0)
   let L=apex?.689+len*.182:(.35+.165*len)*R.b(.712,1.21)*(1.179-.374*t0)
   let dip=R.b(-.592,.214)+m*.348
   let v=add(x,circle(angle,L,max(3.467-x[1],L*(dip+.021))))
   let chin=add(x,circle(angle+side*.079,L*.541,max(3.437-x[1],L*(dip*.66-.119))))
   if(lod===2)limb(b,[x,chin,v],[.028,.011,.003],bark,M.BARK,3,R)
   const stretch=clamp(.579+.457*L,.611,1.278)
   let col=tint(0xf6ffea,R.b(.861,1.012))
   let ao=accent*(.717+.229*t0+.171*m)*R.b(.854,1.053)
   let lean=R.b(-.878,1.042)
   // One record and four indexed strips per joint. Orchard replaces
   // these strips with separate lower and upper surfaces while near.
   tips.push(...x,...v,ao)
   for(let j=0;j<(lod===2?4:2);j++){
    const turn=j===0?0:j===1?side*.329:j===2?-.634:.741
    const t=j<2?.085:.356
    const p=add(mul(x,1-t),mul(v,t))
    const to=add(v,circle(angle+turn*1.67,(j<2?.366:.532)*stretch,(R.b(-.32,.373)+turn*.31)*stretch))
    const w=(j===0?1.041:j===1?.893:.609)*stretch*(lod===1?1.274:1)
    shoot(b,p,to,w,lean+j*1.456,col,ao,j%2?21:22,lod===2)
   }
  }
 }
 if(lod===2)b.terminals=new Float32Array(tips)
 return b
}
