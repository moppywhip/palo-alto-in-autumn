// Orchard Lane. The driveway wraps the short and long sides of number
// 450. Across the lane the plaza continues to the western NM entrance.
import {M,pi,rng,sin} from '../palette.js'
import {sign} from '../atlas.js'
import {bush} from '../garden.js'
import {streetItem,slat} from '../stanfordMall/walk.js'
import {bays,pod,stop,crossing,arrow} from '../stanfordMall/parking.js'
import {along,angle,point,local,site} from '../stanfordMall/axis.js'
import {ground,onOrchard as pt,orchardFrame} from './orchardPlan.js'
import {install,block,pavement} from './structures.js'
import {r1s} from './r1s.js'
const iron=0x424343,cream=0xe6dfd1,stone=0xa99980
const pi2=pi*.5,q=orchardFrame(null,0),a=q.a-angle
function canopy(p,[w,d,y],l){
 p.box(0,y-.09,d,w+.15,.274,.184,cream,M.METAL)
 p.box(0,y-.171,d*.5,w,.071,d,0xd0cbc4,M.METAL)
 if(l)for(let j=0;j<25;j++){
  p.box(0,y-.266,d*j/25,w,.102,.156,0xeae8e4,M.METAL)
 }
 for(let j=0;j<=10;j++)p.box((j-5)*w/10,y-.207,d*.5,.171,.287,d,cream,M.METAL)
 for(let j of [1,3,5,7,9]){
  let x=(j-5)*w/10
  p.pole(x,d*.814,y-.407,.071,.086,iron,M.METAL)
  p.pole(x,d*.814,y-.414,.013,.077,0xfff7de,M.GLOW)
 }
}
function vines(f,_,l){
 f.box(0,1.948,0,.384,3.9,.399,iron,M.METAL)
 f.box(0,.234,0,.606,.468,.655,stone,M.LIMESTONE)
 for(let s of [-1,1]){
  f.box(s*.251,1.961,0,.063,3.922,.397,cream,M.METAL)
  f.box(s*.271,.73,0,.027,.854,.421,iron,M.METAL)
 }
 if(!l){f.box(0,2.083,0,.625,3.319,.734,0x567042,M.MOSS);return}
 let R=rng(f.x*81.913)
 for(let j=0;j<12;j++)bush(f,R.b(-.123,.123),j*.276+.237,R.b(-.133,.133),R.b(.249,.409),R.b(.35,.604),R.pick([0x567439,0x476134,0x767f3e,0x425638]),R,l)
}
function walk(plan){
 // Right-hand corner points of the Neiman Marcus southwest pavement.
 const E=[-380.938,120.558],F=[-392.401,115.634]
 const e=along(site(null),E,F)
 const A=local(...point(e,0,-2.062)),B=pt(59.213,-8.263)
 const c=along(site(null),A,B)
 const G=(x,z)=>local(...point(c,x,z)),v=c.len/2
 const east=[G(v+1.924,1.572),G(v+1.924,-1.572)]
 const p=ground([[.871,-27.815],[5.328,-27.815],[7.947,-28.312],[22.643,-28.312],
  [22.643,-26.625],[25.673,-26.625],[25.673,-28.312],[46.983,-28.312],
  [49.76,-27.548],[51.336,-25.304],[56.775,-14.087],[57.642,-11.942]])
 p.push(...east,...ground([[55.374,-2.52],[53.682,-1.416],[49.661,-.771],[1.685,3.923],[.402,3.449],[-.157,1.997],[.315,-18.584]]))
 pavement(plan,p,0xc8bda7,.143,M.AGGREGATE)
 plan.incline(q.sub(24.158,-27.469),3.03,1.687,.001,.143,0xbab19a,M.CONCRETE,2)
 plan.incline(c.sub(v+.962,0,-pi2),3.144,1.924,0,.143,0xbfb8a7,M.CONCRETE,2)
 plan.incline(e.sub(0,-1.031),3.126,2.066,0,.146,0xbcb3a6,M.CONCRETE,2)
 crossing(plan,...A,...B,4.267,0,'lines')
 const start=pt(24.158,-28.312)
 crossing(plan,...start,...pt(24.158,-35.845),3.621,0,'lines')
 for(let i=8;i<17;i++){
  if(i===13)continue
  const f=along(site(null),p[i-1],p[i])
  install(plan,f,(q,w,l)=>{
   q.box(0,.079,0,w,.131,.092,0xaa4637,M.WHITELINE)
   q.flat(0,.149,0,w,.166,0xbc4539,M.WHITELINE)
  },f.len,.177+f.len/2)
 }
 // Street-side tree grates and the smaller pair at the back entrance.
 for(let [x,z,h,r]of [[10.406,2.133,7.37,2.867],[39.434,-.849,8.616,3.06],[45.89,-1.574,9.327,3.391],[55.451,-11.44,5.527,1.941],[50.087,-24.777,6.182,2.06],[8.97,-27.235,4.739,1.72]]){
  plan.tree(...pt(x,z),0,h,r,h*.0411)
  install(plan,q.sub(x,z),(b,k,l)=>{
   b.flat(0,.152,0,1.356,1.441,0x584e44,M.METAL)
   if(l)for(let j=-8;j<=8;j++)
    b.flat(j*.075,.156,0,.032,1.247,0x343332,M.METAL)
  },null,1.221)
 }
 for(let [x,z]of [[34.521,-.119],[56.054,-3.952],[55.019,-18.845],[35.179,-27.763]]){
  streetItem(plan,...pt(x,z),a,'light',0,.143)
 }
 for(let [x,z,angle]of [[24.566,-4.268,0],[24.566,-22.076,pi]]){
  const f=q.sub(x,z,angle,.154),w=17.386,d=4.376
  install(plan,f,canopy,[w,d,4.372],10.113)
  for(let i of [-1,0,1]){
   let g=f.sub(i*8.324,3.671)
   block(plan,g,.726,.756)
   install(plan,g,vines,null,.937)
  }
 }
}
function parking(plan){
 // Display and demo area beside the two planters, including a separate
 // electric charger and short steel protection posts.
 const x=16.291,z=-31.677
 let f=q.sub(x,z,.043,.021)
 block(plan,f,5.169,2.069)
 install(plan,f,r1s,{paint:0x18789c,road:true},3.136)
 for(let i of [-1,1])slat(plan,pt(x-3.066,z+i*1.615),pt(x+3.066,z+i*1.615),.093,.011,0xe6e4dc,M.WHITELINE)
 let p=q.sub(16.795,-27.753,pi,.145)
 install(plan,p,(t,k,l)=>{
  t.box(0,.736,0,.311,1.472,.322,0x383c3a,M.METAL)
  t.box(0,1.267,0,.454,.581,.344,0x353434,M.METAL)
  t.box(0,1.627,0,.453,.115,.325,cream,M.METAL)
  for(let i of [-1,1])t.pole(i*.511,0,0,1.032,.068,cream,M.METAL,.071,9)
  if(l){
   t.front(0,1.342,.174,.271,.123,0x252324,M.GLASS)
   sign(t,0,1.524,.174,.276,.079,'RIVIAN',cream,'Sans',720,4)
   for(let i=0;i<18;i++){
    const v=j=>[.248+.148*sin(pi*j/18),1.041-.653*sin(pi*j/18),.188-.022*j]
    t.pipe(v(i),v(i+1),.022,0x232321,M.MATTE)
   }
  }
 },null,.907)
 block(plan,p,1.138,.319)
 for(let [x,z,w] of [[12.467,-29.147,5.377],[33.427,-29.234,8.085]]){
  install(plan,q.sub(x,z),(v,k,l)=>{
   v.box(0,.267,0,w,.534,1.381,0xb6aa91,M.AGGREGATE)
   v.flat(0,.269+.268,0,w-.196,1.221,0x715542,M.SOIL)
   if(l){
    const R=rng(x*56.119)
    for(let j=-w*.456;j<w*.452;j+=.563)bush(v,j,.514,.041,.416,.426,R.pick([0x89833d,0x728c41,0x536936]),R,l,0xa682bd)
   }
  },null,w*.5+1.123)
  block(plan,q.sub(x,z),w,1.371)
 }
 // The 2025 striping is interrupted by two tree islands and a foot
 // crossing. The other half of the double row comes from westLot.
 bays(plan,...pt(17.197,-42.258),a-.036,'o.s.o._s.oo?',{rate:.334})
 bays(plan,...pt(32.783,-31.315),a-.059,'axao?.',{rate:.52})
 for(let [x,z,w,d] of [[9.115,-31.137,1.808,6.101],[49.241,-32.541,3.672,6.341],
    [16.093,-42.836,1.431,5.815],[33.534,-44.17,1.439,5.103],[47.763,-45.173,2.121,6.164]]){
  pod(plan,...pt(x,z),w,d,a-.012)
 }
 for(let [x,z,h]of [[49.142,-32.721,5.72],[47.554,-45.542,6.218],[9.098,-31.867,5.414],[33.575,-44.146,5.503]]){
  plan.tree(...pt(x,z),14,h,1.882,.212)
 }
 for(let i of [11.287,12.389,20.742,21.824,26.372,27.453,28.535,29.616,30.693,31.775]){
  slat(plan,pt(i,-28.588),pt(i-1.242,-33.93),.108,.011,0xd8d7ca,M.WHITELINE)
 }
 slat(plan,pt(1.518,5.896),pt(44.19,1.703),.101,.014,0xf1e9df,M.WHITELINE)
 stop(plan,...pt(5.77,7.84),a-pi2,true,4.638)
 arrow(plan,...pt(18.264,7.76),a)
 arrow(plan,...pt(31.545,2.779),a+pi)
}
export function orchardWalk(plan){
 walk(plan)
 parking(plan)
}
