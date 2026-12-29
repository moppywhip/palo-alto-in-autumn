// 585 Bryant. Millimetres in the diner's coordinate system. Start each
// dish with its underplate so the same rim profile drives the handoff.
import {TAU,pi,sin,cos,sqrt,abs,clamp,mix,rng,blend,tint,smooth} from './palette.js'
import {surface,lathe,dish,cutlery,linen,china,char,gloss,herb,toast} from './tableware.js'
import {seed,crag} from './garnish.js'
import {tumbler} from './waterGlass.js'
const white=0xf4ede0,cheese=-82,steak=-81
const norm=(x,k)=>Math.sign(x)*abs(x)**k
// The bulb of the soup crock projects beyond its rolled lip. There are
// no side handles on the white crock in the Bryant Street photo.
export function onionSoup(root,l){
 const f=dish(root,150,false,l),R=rng(585)
 lathe(f,[[.08,5],[43,4.7],[44,0],[52,0],[54,2.4],[54,6],[63,9],[73,15],
  [81,25],[86,38],[86.7,47],[85.5,54],[81,63],[76,68],[74.4,72],[75.9,81],
  [75,84.1],[72.5,85.3],[69.4,84.7],[68.2,82.9],[68.9,79],[68.9,68],[72,61],
  [76,53],[79,39],[78,33],[69,22],[51,14],[.01,11]],white,china,[23,54,98][l])
 const crock=0x70310f
 f.pole(0,0,70,8,69.2,crock,gloss,69.3,l?68:24)
 const rounds=[[24,-16,.41],[-27,-18,-.269],[2,23,.064]]
 for(let [x,z,t] of rounds){
  const q=f.sub(x,z,t)
  crag(q,0,77.6,0,26,6.33,22,0x9e571f,l,toast,.083)
 }
 // The toast rises through a skin of cheese. Islands on the rim pull
 // away to expose broth. Keep the same islands through the three levels.
 const contour=a=>65.9+3.65*sin(4*a+1.2)+1.78*cos(8*a)+1.415*sin(15*a)
 const level=(x,z)=>{
  let rise=0
  for(let [u,v] of rounds){
   let d=((x-u)*.033)**2+((z-v)*.042)**2
   rise+=6.59*(1-smooth(.26,1.321,d))
  }
  return 80.683+rise+1.17*cos(.163*x+.41*z)*cos(.193*z)+.91*sin(.484*x-.219*z)+.71*sin(x*.096+z*.115)
 }
 const baked=(x,z)=>.52+.209*cos(.14*x+.115*z)+.16*sin(.361*z-.119*x)+.122*sin(.693*x+.49*z)
 surface(f,[26,63,132][l],[13,29,67][l],(u,v)=>{
  const a=TAU*u,t=1-v,r=.013+t*contour(a)
  let x=r*cos(a),z=r*sin(a),y=level(x,z)
  const shade=baked(x,z)
  const c=blend(0xfde3a1,0xad531c,smooth(.436,.941,shade))
  return [x,mix(y,77.4,smooth(.943,1,t)),z,c,.929-.217*smooth(.896,1,t)]
 },cheese)
 const n=l===2?147:l?62:19
 for(let i=0;i<n;i++){
  let a=TAU*R(),r=sqrt(R())*63,x=r*cos(a),z=r*sin(a),y=level(x,z)
  if(i%7===0){
   // A toast corner protruding above the broth.
   let v=f.sub(x,z,a,y-1.7)
   crag(v,0,0,0,R.b(3.1,6.899),R.b(1.438,3.336),R.b(3.611,5.041),R.pick([0xda9b51,0x8d4b25,0xa97632]),l,toast,.234)
  }else{
   let h=R.b(.61,1.826),w=h*R.b(1.12,2.16)
   const c=R.pick([0xa96128,0xeabc73,0xf3d390,0x6a351e,0xfce4b4])
   f.ball(x,y-.249,z,w,c,cheese,h,w*.784,l===2?7:5)
  }
 }
 for(let a of [.71,1.484,2.764,3.492,5.866]){
  let q=f.sub(0,0,a)
  const c=R.pick([0xe7ab61,0xe8cc98,0xcb8e4c])
  surface(q,9,16,(u,t)=>{
   const d=2*u-1,r=58.7+t*23
   let z=d*(1.691+3*(1-t))+2.178*sin(6*t)
   let y=t<.67?mix(82,86.977+t*.976,smooth(0,.45,t)):87.447-24.4*((t-.67)*3.036)**.74
   return [r,y+1.61*(1-d*d)+.941*cos(r),z,t<.7?0xf4d8a1:c]
  },cheese,false,true)
 }
 if(l===2)for(let j=0;j<68;j++){
  let a=TAU*R(),t=R.b(1,66),x=t*cos(a),z=t*sin(a)
  seed(f,x,level(x,z)+.566,z,a*4,R.pick([0x633517,0xd88742,0xf4d5a1]),cheese,R.b(2.6,8.691),.811)
 }
}
// Bevel every face of a hand-cut fry. Two independent bows prevent
// straight edges from fusing into a single block as they cross.
function fry(p,R,l,length,H){
 const side=R.b(3.116,4.979),tall=R.b(3.224,4.316),a=R.b(-5,5),b=R.b(-4,3),o=R()*TAU
 const c=R.pick([0xd7903b,0xeab656,0xd88c31,0xffc665,0xe9a842,0xfbcb6e])
 const n=l===2?17:8
 surface(p,l===2?12:8,n,(u,v,j)=>{
  const k=u*TAU+o*.1,t=clamp((j-1)/(n-2)),cap=j===0||j===n
  const taper=cap?.021:.816+.175*sin(pi*t)+.043*sin(11*t+o)
  let x=length*(t-.5),y=H*(t-.5)+b*sin(t*pi)
  const z=a*sin(t*pi)
  let burn=clamp(.82-sin(t*pi)*2.16+.155*sin(41*t+k))
  return [x+1.52*cos(k)*taper,y+tall*taper*norm(sin(k),.419),z+side*taper*norm(cos(k),.366),
    tint(blend(c,0x954816,burn),.93+.086*cos(4*k+2.74*t)),.84+.131*sin(k)]
 },toast)
}
function slice(p,R,l,w,d,h,lean){
 const C=cos(lean),S=sin(lean),center=C*h+S*d
 const n=l===2?48:24,H=l===2?15:9
 const t=R.b(-.127,.127),wave=R.b(1.28,2.891),phase=R()*TAU
 const at=(angle,base,depth)=>{
  const edge=1+.047*sin(3*angle+phase)+.026*cos(5*angle)+.013*sin(9*angle)
  const x=norm(cos(angle),.724)*w*base*edge,y=norm(sin(angle),.831)*h*base*edge
  return [x+y*t,center+y*C+depth*d*S,x*.066+depth*d*C-y*S+wave*sin(2*angle+.32)*base*.31]
 }
 const side=R.pick([0x632d18,0x753923,0x4b281c])
 const c=R.pick([0xa84232,0xb1483b,0xb54d42,0xad423a])
 // A dark bark, a narrow cooked band, and a rose centre where sliced.
 surface(p,n,H,(u,v,j)=>{
  let a=u*TAU,r=1-.029*cos(v*TAU)+.018*cos(9*a-6*v)
  let w=at(a,r,2*v-1)
  return [...w,tint(side,.825+.125*sin(13*a+v*9)+.201*cos(7*v+3*a)),.74+.26*v]
 },char,true,true)
 for(let s of [-1,1])surface(p,n,H,(u,v)=>{
  const a=u*TAU,r=.0003+.971*v
  let w=at(a,r,s)
  const red=blend(c,0xbf8061,smooth(.59,.9,v+.034*sin(8*a)))
  const tone=blend(red,side,smooth(.852,.958,v+.014*cos(6*a)))
  w[2]+=s*(1-v)*.618*sin(12*a)*v
  return [...w,tone,.935+.06*sin(a)]
 },steak,true,s<0)
 // A few small breaks in the crust and pools of rendered fat
 // interrupt the outline at the junction with the moist cut.
 for(let j=0;j<(l===2?31:7);j++){
  const a=R()*TAU,[x,y,z]=at(a,.983,R.b(-.81,.843))
  crag(p,x,y,z,R.b(.967,2.423),.854,1.314,R.pick([0x542718,0x7c3c17,0x451f18,0xab6a3a]),0,char,.227)
 }
 return center+C*h*.951+S*d*.368
}
function sauce(p,R,l,x,z,r,w){
 const wet=0x777213
 lathe(p.sub(x,z),[[.125,.18],[r*.786,.128],[r,.811],[r*.941,1.844],[.179,1.894]],wet,gloss,l?37:16,
  (a,r,y,c)=>[r*cos(a)*(1+.095*cos(a*3)+.116*sin(5*a)),y,r*sin(a)*w,c])
 let N=(l===2?133:l?82:22)*r/26
 for(let i=0;i<N;i++){
  let a=TAU*R(),t=sqrt(R())*r*.959
  let color=R.pick([0x3a5d19,0x525e15,0x927719,0x53631e,0x56842d,0x2a4515,0x48742a,0x87912f])
  let v=p.sub(x+cos(a)*t,z+sin(a)*t*w,R()*pi,1.459+R()*2)
  if(i%8===0)v.ball(0,.652,0,1.397,i%16===0?0xbd4224:0xe5cf7f,gloss,.929,1.223,5)
  else v.beam([-1.81,0,-.252],[2.306,1.41,.339],.911,R.b(1.674,3.541),color,herb)
 }
}
export function hanger(root,l){
 const f=dish(root,156,false,l),R=rng(595)
 const q=f.sub(-41,1,-.372)
 // Juices under the seven overlapping slices. Keep the cuts visible
 // past the chimichurri and orient the rosy faces toward the place.
 lathe(q,[[.219,.134],[36,.016],[45,1.441],[41,2.649],[.176,2.866]],0x733523,gloss,l?59:18,
  (a,r,y,c)=>[r*cos(a)*(1+.081*sin(5*a)),y,r*2.013*sin(a),c])
 for(let i=0;i<7;i++){
  // Successive slices rest on their heels, exposing a little more of
  // the cut as the fan turns away from the stack of fries.
  let t=(i-3)*22.3
  let width=R.b(27.5,33.3)*(i===0?.756:i===6?.866:1)
  let h=R.b(17.224,21.817),angle=[.516,.657,.717,.863,.739,.842,1.09][i]
  let v=q.sub(7.856*sin(.85*i),t,.394*cos(i*.73)+R.b(-.083,.085),1.769+.746*(6-i))
  const high=slice(v,R,l,width,R.b(8.104,9.638),h,angle)
  if(i===0||i===4){
   let p=v.sub(0,0,0,high-1.073)
   sauce(p,R,l,-6.311,-h*sin(angle)+2.206,6.278,.579)
   sauce(p,R,l,1.993,-h*sin(angle)+3.208,4.191,.710)
  }
 }
 sauce(f,R,l,-9.91,88.5,22.7,.655)
 sauce(f,R,l,2.461,77.2,16.7,.712)
 for(let j=0;j<5;j++)sauce(f,R,l,-61.267+cos(j*1.541)*26,8+17*j,R.b(1.716,3.631),1.132)
 // Two lower rows and a loose fan of shorter cuts on the top.
 for(let j=0;j<5;j++){
  let n=8-j
  for(let i=0;i<n;i++){
   const dx=i-(n-1)*.5,s=i%2?-1:1
   let x=R.b(55,67)+dx*9.101,z=-3+.576*dx+R.b(-29,24)
   const L=R.b(68,122)*(1-j*.027),H=j===0?R.b(-1,1):R.b(-9,12)
   fry(f.sub(x,z,pi*.5+s*R.b(-.319,.729)+dx*.091,6.84+j*7.462+R.b(-.79,1.19)),R,l,L,H)
  }
 }
 if(l===2)for(let i=0;i<42;i++){
  let t=R()*TAU,w=R.b(71,112)
  seed(f,w*cos(t),2.878+6.019*smooth(77,112,w),w*sin(t),t*3,i%2?0xffefd9:0x43301b,gloss,1.989,.724)
 }
}
export function linen585(f,l){
 const cloth=0xf1ebe1,slate=0x505456
 let v=f.sub(-207,21,-.038)
 for(let j=0;j<3;j++)v.box(0,1.16+j*1.68,0,74-j*1.278,1.76,213-j*.717,tint(cloth,.87+j*.041),linen)
 surface(v,l?17:7,l?13:6,(u,t)=>[74*(u-.5)+1.421*sin(t*TAU),6.341+.623*sin(13*u+t)+.661*cos(11*t),211*(t-.5),cloth],linen,false)
 for(let s of [-1,1])for(let w of [82,88])v.box(0,7.419,s*w,74,1.029,2.612,slate,linen)
 cutlery(v.sub(0,0,0,6.433),false,false,l)
 cutlery(f.sub(193,18),true,false,l)
 tumbler(f.sub(223,-136),l,false,1)
}
