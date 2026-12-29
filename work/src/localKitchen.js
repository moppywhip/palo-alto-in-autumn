// Local Union 271. The burger is plated with a side leaf, tomato and
// crinkle-cut pickles. The brunch plate follows the berry toast photo.
import {M,TAU,pi,sin,cos,rng,smooth,blend,tint,abs,min,max,sqrt,mix} from './palette.js'
import {Frame} from './mesh.js'
import {dish,lathe,surface,brioche,toast,gloss,char,herb,china,sugared} from './tableware.js'
import {rocket,crag,seed} from './garnish.js'
function potato(f,R,l){
 // Red and gold potatoes with one skin edge and several griddled faces.
 const w=R.b(11,17),d=R.b(9,15),h=R.b(9,14),n=l===2?8:5
 const color=R.pick([0xe68d34,0xe9a14c,0xd87d26,0xdd873b])
 const a=R.b(-.5,.5),b=R.b(-.29,.29)
 const round=x=>Math.sign(x)*Math.pow(abs(x),.56)
 const corners=Array.from({length:n},()=>R.b(.855,1.15))
 const levels=[[.045,-1],[.79,-.968],[1,-.68],[1,.41],[.862,.889],[.573,.98],[.043,1]]
 surface(f,n,6,(u,t,j,k)=>{
  let v=TAU*u,[r,y]=levels[j],x=w*round(cos(v))*r*corners[k],z=d*round(sin(v))*r
  return [x,h+h*y+a*x+b*z,z,tint(j===2||j<5&&k<3?0x873618:j===5&&k%3===1?0xae5524:color,R.b(.821,1.08)),.76+.24*t]
 },toast)
 if(l===2)for(let k=0;k<5;k++){
  const x=R.b(-.6,.6)*w,z=R.b(-.6,.6)*d
  seed(f,x,h*1.974+a*x+b*z,z,R()*pi,k%2?0x853721:0x523c1e,char,2,.533)
 }
}
function pickle(f,l){
 const n=l===2?56:22
 lathe(f,[[.125,.5],[15,.5],[17,1.3],[17.92,3.12],[17,5.34],[15.4,5.43]],0x84851f,herb,n,
   (a,r,y,c)=>[r*cos(a),y+1.13*sin(r*cos(a)*1.187),r*sin(a),c])
 surface(f,l===2?30:12,l===2?20:10,(u,v)=>{
  const x=(2*u-1)*15.52
  const z=(2*v-1)*sqrt(max(1,15.58**2-x*x))
  return [x,5.54+1.13*sin(x*1.187),z,sin(x*1.187)<-.25?0xacaa27:0xd0bd39]
 },gloss,false)
 if(l)for(let j=0;j<7;j++){
  let x=6*cos(j*.897)
  seed(f,x,5.731+1.13*sin(x*1.187),6*sin(j*.897),j*.897,0xe6d56b,gloss)
 }
}
function salad(f,l){
 for(let k=0;k<4;k++){
  let p=f.sub(10,0,1.01+k*1.129,4+k*1.16)
  rocket(p,52+k*2,21,11,3.5,0x7da024,l,0)
 }
 const g=f.sub(0,4,0,13.8)
 lathe(g,[[.21,0],[30,.21],[34.9,1],[35.35,5.25],[33,7.2],[27,7.28],[.2,7.35]],0xd74d2f,gloss,l?44:16)
 for(let j=0;j<5;j++){
  const t=g.sub(0,0,TAU*j/5,7.43)
  t.ball(20,0,0,6,0xb63315,gloss,.95,10,10)
  for(let k=-1;k<2;k++)seed(t,18,1.19,k*4,.3*k,0xf9a859,gloss)
 }
 pickle(g.sub(-9,-8,.426,8),l)
 pickle(g.sub(9,12,.845,14),l)
}
// Thin ribbons of caramelized onion curl over the Gruyère and under
// the rocket. Loose ends drape down over the patty on the serving side.
function onions(f,l){
 const r=rng(1317)
 for(let j=0;j<13;j++){
  const start=j*2.39996,arc=r.b(.746,1.613)
  const edge=r.b(55,61),y=r.b(48.81,52.116)
  const c=r.pick([0xab5422,0xde8c3d,0xb65b24,0xbc662b,0x86411c])
  const width=r.b(1.847,3.747),roll=r.b(-1.386,1.262)
  surface(f,l===2?8:4,l===2?24:l?12:6,(u,v)=>{
   const a=start+arc*v
   const channel=sin(8.273*v+start)*1.866
   const outside=smooth(.216,.914,v)
   const path=edge-13.772+16.429*outside+channel
   const sag=10.136*smooth(.703,1,v)
   const twist=channel*.37+roll+.652*v
   const thin=.304+.696*smooth(0,.142,v)*smooth(1,.841,v)
   const w=width*thin*cos(TAU*u),d=1.517*thin*sin(TAU*u)
   const x=path+w*cos(twist)-d*sin(twist)
   const h=y+d*cos(twist)+w*sin(twist)+1.636*cos(a*5)-sag
   const toast=.936+.145*cos(a*3.235)+.236*sin(TAU*u)
   return [x*cos(a),h,x*sin(a),tint(c,toast),.741+.242*outside]
  },gloss,true,true)
 }
}
function bun(f,R,l){
 // The light seam and darker crown follow the same uneven outline.
 const n=l===2?68:l?37:16
 let base=[[.1,.5],[47,.5],[56,3],[59,8],[60,14],[58,18],[53,20],[.2,20]]
 lathe(f,base,0xb16631,brioche,n,(a,r,y,c,o,j)=>[r*cos(a),y+1.284*sin(a*8)*r/61,r*sin(a),j===4?0xd48a4a:j>4?0xecad57:c,.764+.211*j/6])
 lathe(f,[[.1,18],[57,17],[62,19],[64,25],[62,33],[62,41],[60,45],[.1,46]],0x62301b,char,n,
 (a,r,y,c,o,j)=>{
  const q=r*(1+.044*sin(9*a)+R.b(-.03,.02))
  return [cos(a)*q,y+R.b(-2.4,1.24),sin(a)*q,tint(c,R.b(.637,1.43)),.766+.197*sin(a)*sin(a)]
 })
 if(l)for(let j=0;j<(l===2?148:56);j++){
  const a=R()*TAU,y=R.b(21,42),r=R.b(58.2,62.7)
  crag(f,r*cos(a),y,r*sin(a),R.b(1.67,5.53),R.b(1.64,5.55),R.b(1.671,5.431),R.pick([0x442114,0x4a220e,0x643418,0x743617,0x864326]),0,char,.207)
 }
 // Melt a square slice of Gruyère over the ridged patty.
 surface(f,l===2?36:19,13,(u,t)=>{
  const x=112*(u-.5),z=111*(t-.5),r=Math.hypot(x,z)
  const drape=smooth(47,78,r)
  return [x*(1-drape*.118),48-18*drape+1.93*sin(x*.27+z*.218),z*(1-drape*.13),0xffce67,.952]
 },gloss,false)
 for(let j=0;j<7;j++){
  const a=TAU*(j+.112)/7
  crag(f,60.3*cos(a),40.6,60.3*sin(a),4.4,3.56+j%3*1.48,5.4,0xf1b343,1,gloss,.088)
 }
 onions(f,l)
 const greens=[0x4d7b20,0x70911e,0x4e6819,0x76972d,0x38621e,0x2e5914]
 for(let j=0;j<(l===2?39:21);j++){
  const g=f.sub(0,0,j*2.4,49+j%6*1.91)
  const v=g.sub(24,0,R.b(-.71,.71))
  rocket(v,R.b(38,61),R.b(7,15),R.b(-15,7),R.b(4,10),R.pick(greens),l===2?2:0)
 }
 const aioli=f.sub(0,-2,0,56)
 lathe(aioli,[[.1,-.63],[51,-1],[59,1],[59,4],[.1,7]],0xf8e3af,gloss,n,
 (a,r,h,c)=>[r*cos(a),h-6*max(0,cos(7*a))**5,r*sin(a),c])
 const top=f.sub(-.61,-1.3,0,57)
 let profile=[[.1,1],[55,1,0xe49540],[60,2,0xf9c56e],[63,5,0xf0b563],[64,10,0xebac5f],[63.5,15],
  [61,22],[57,27],[53,30],[48,33],[42,35],[37,36.5],[31,37.72],[24,38.54],[17,39.125],[10,39.2],[3,38.71],[.05,38.34]]
 lathe(top,profile,0xcb722c,brioche,n,(a,r,y,c,o,j)=>{
  const q=r*(1+.008*cos(3*a)+.014*sin(5*a+y*.037)+.006*sin(12*a))
  const d=max(0,sin(a*5+.34*y))**9
  const H=y+1.1*sin(3*a)*r/64-.72*d
  return [q*cos(a),H,q*sin(a),tint(c,.983+.027*cos(6*a)+.035*sin(a*4+y*.591)),.789+.226*smooth(1,10,y)]
 })
 if(l===2)for(let j=0;j<71;j++){
  let a=R()*TAU,r=R.b(9,57)
  let i=7
  while(profile[i+1][0]>r)i++
  const t=(r-profile[i][0])/(profile[i+1][0]-profile[i][0]),h=mix(profile[i][1],profile[i+1][1],t)
  seed(top,cos(a)*r,h+1.08*sin(3*a)*r/64,sin(a)*r,a+1,R.pick([0x844114,0xea9741,0xaa5921]),brioche,1.35,.49)
 }
 // Bamboo cocktail pick and its red cellophane frill.
 f.pipe([0,72,-1],[2.54,134,-4],1.013,0xc28b4d,toast,.82,9)
 for(let j=0;j<12;j++)f.pipe([2.4,124,-3.64],[2+R.b(-3,3.1),R.b(135,143),R.b(-7,-1.2)],.887,j%2?0xd73216:0xf44b2a,gloss,.39,4)
}
export function burger(root,l){
 const f=dish(root,156,false,l),R=rng(2711)
 for(let j=0;j<14;j++){
  const a=pi+(j%5-2)*.274+(j>4?.077:0),r=j<5?91.8:j<10?113:97
  const h=j<5?2.47:j<10?4.67:19.1
  potato(f.sub(cos(a)*r,sin(a)*r,R()*pi,h),R,l)
 }
 salad(f.sub(90,-1,.119,1),l)
 bun(f.sub(-2,1,.023,0),R,l)
}


export function berry(f,R,l){
 const r=R.b(6.2,9.34)
 const crop=R.pick([0x373351,0x312e43,0x475174,0x3b425f,0x34354d,0x292738])
 const q=f.sub(0,0,R()*TAU,r*.83)
 lathe(q,[[.02,-.91],[.6,-.84],[.91,-.463],[1,.04],[.948,.46],[.73,.75],[.42,.78],
   [.334,.857,0x4c4d64],[.22,.72,0x231a2a],[.019,.68,0x1a1928]],crop,herb,[6,9,16][l],(a,x,y,c,o,j)=>{
  let d=j===7?.157*sin(5*a):.014*sin(a*6)
  return [r*x*cos(a),r*(y+d+cos(a)*x*.16),r*x*sin(a),tint(c,j<4?.87:j===5?1.19:1),.794+.222*smooth(-.71,.35,y)]
 })
 if(l===2)for(let k=0;k<7;k++){
  let a=R()*TAU
  const x=R.b(.5,.87)
  q.ball(x*r*cos(a),r*(sqrt(1-x*x)+.16*x*cos(a)-.05),x*r*sin(a),.491,0xf3ebe3,china,.364,.423,4)
 }
}
export function strawberry(f,R,l){
 const w=R.b(12.16,17.292),d=R.b(17.87,22.29),angle=R.b(-.15,.179)
 const p=(a,r)=>[r*w*cos(a)*(1-.379*sin(a)),r*d*sin(a)]
 const profile=[[.03,0],[.82,.01],[.984,1.8],[1,3.21],[.981,5.55],[.877,6.44],[.797,6.639],[.518,6.86],[.283,6.92],[.037,7.054]]
 const inner=[0xc71d10,0xb61f18,0xcf2113,0xdd2318,0xe83619,0xfa5330,0xf97955,0xff9678,0xffbd9b,0xffdbb1]
 lathe(f,profile,0,gloss,[9,18,32][l],(a,r,y,c,o,j)=>{
  const [x,z]=p(a,r)
  return [x,y+angle*x+z*.055,z,tint(inner[j],R.b(.936,1.04)-.076*cos(9*a)),.763+.225*smooth(0,5,y)]
 })
 if(l===2)for(let j=0;j<19;j++){
  const a=j*TAU/19+R.b(-.087,.076),[x,z]=p(a,j%3?.956:1)
  seed(f,x,(j%3?5.72:3.29)+angle*x+z*.055,z,a+.9,0xffb345,gloss,1.52,.416)
 }
}
function slice(g,pts,height,R,l){
 const X=pts.reduce((a,p)=>a+p[0]/3,0),Z=pts.reduce((a,p)=>a+p[1]/3,0)
 const rim=[]
 for(let j=0;j<3;j++){
  const a=pts[(j+2)%3],b=pts[j],c=pts[(j+1)%3]
  const point=(u,v)=>[0,1].map(k=>b[k]+u*(a[k]-b[k])+v*(c[k]-b[k]))
  // Round the three corners and give the long sides a slight crown.
  for(let k=0;k<=5;k++){
   const t=k/5;rim.push(point(.096*(1-t)**2,.096*t*t))
  }
  for(let k=1;k<(l?10:4);k++)rim.push(point(-.026*sin(k*pi/(l?10:4)),mix(.096,.904,k/(l?10:4))))
 }
 const profile=[[.02,0],[.965,0],[1,3.278],[1.012,18.431],[.986,23.526],[.929,26.241],
  [.875,26.219],[.783,26.085],[.661,26.124],[.472,26.035],[.22,26.215],[.001,26.178]]
 surface(g,rim.length,profile.length-1,(u,v,j,k)=>{
  let [x,z]=rim[k],[r,y]=profile[j]
  x=mix(X,x,r);z=mix(Z,z,r)
  const c=j<4?0x87370f:j===4?0x9d4815:j===5?0xdd7a24:j===6?0xe59f45:0xc4722a
  return [x,height(x,z)+y+R.b(-.923,.9),z,tint(c,R.b(.745,1.207)),j<3?.678:.987]
 },sugared)
 if(l)for(let j=0;j<(l===2?156:41);j++){
  const [u,v]=R.pick(rim),r=sqrt(R())*.926
  const x=mix(X,u,r),z=mix(Z,v,r),h=height(x,z)+26.29
  const sugar=j%7!==6
  seed(g,x,h,z,R()*pi,sugar?0xfff4da:0x80390f,sugar?china:toast,sugar?R.b(.57,1.857):3.45,sugar?.554:1.2)
 }
 return (x,z)=>{
  for(let j=0;j<3;j++){
   const [a,b]=pts[j],[c,d]=pts[(j+1)%3]
   if((x-a)*(d-b)>(z-b)*(c-a))return 0
  }
  return height(x,z)+26.104
 }
}
export function frenchToast(root,l){
 const g=dish(root,151,false,l),R=rng(4401)
 const layers=[
  slice(g,[[-109,-49],[1,68],[-82,86]],(x,z)=>3.98-.014*z,R,l),
  slice(g,[[-26,-92],[95,-66],[84,44]],(x,z)=>7.41+.038*x,R,l),
  slice(g,[[-106,17],[-53,-114],[9,73]],(x,z)=>20+.158*z,R,l),
  slice(g,[[-63,26],[1,-108],[31,86]],(x,z)=>33.87+.037*z-.113*x,R,l),
  slice(g,[[28,-101],[109,21],[12,39]],(x,z)=>38.88-.082*x+.019*z,R,l)
 ]
 const top=(x,z)=>max(2,...layers.map(h=>h(x,z)))
 const berries=[[-105,8],[-87,-27],[-84,44],[-58,-65],[-51,63],[-29,78],[4,67],[9,27],[38,-3],
  [35,-57],[68,-27],[93,-44],[-7,-87],[-27,-34],[-93,75],[91,51],[-36,-102]]
 for(let [x,z] of berries)strawberry(g.sub(x,z,R()*TAU,top(x,z)-.72),R,l)
 for(let [x,z,h=0] of [[-100,53],[-102,-56],[-85,5],[-78,96],[-72,-77],[-72,84],[-54,21],[-42,8],[-51,2],[-43,31],
   [-28,3],[-31,22],[-14,30],[-20,15,9],[-31,11,10],[-44,19,15],[-32,-13],[-28,-45,4],[-20,-29],[-6,-41],[-16,-7],
   [72,-59],[73,-33,4],[56,-11,3],[45,-20],[67,11],[91,-5],[98,24],[16,-46],[37,-86],[-49,97],[3,100],[-119,29]]){
  const v=top(x,z)
  berry(g.sub(x,z,0,v+h-.402),R,l)
 }
 // Stainless ramekin of maple syrup, with rolled rim and a darker pool.
 const q=g.sub(54,80,.52,2.1)
 const n=[12,24,48][l]
 lathe(q,[[.1,.32],[25,.32],[27.14,1.41],[32.63,35.67],[34.26,37],[34.61,38.52],[33.35,39.42],
   [31.63,38.13],[29.33,27.41],[24.7,3.52],[1,2.34]],0xe8e1d8,M.CHROME,n)
 lathe(q,[[30.43,31.02],[29,30.18],[26,29.67],[24,29.43,0x752311],[11,29.28],[.12,29.21]],0x591808,gloss,n)
}


// Use the same dishes on the tables within arm’s reach. The kitchen
// works in millimetres in a dish-local frame. Rotate before converting
// so that the packed normals are also correct in the static room batch.
export function cover(p,food,angle){
 const b=p.b,begin=b.vi
 food(new Frame(b,0,0,p.a+angle),0)
 for(let i=5*begin;i<b.vi*5;i+=5){
  const x=b.v[i]*.000874,y=b.v[i+1]*.000874,z=b.v[i+2]*.000874
  b.v[i]=p.x+x;b.v[i+1]=p.y+y;b.v[i+2]=p.z+z
  b.v[i+3]=x+.541*y;b.v[i+4]=z+.317*y
 }
}
