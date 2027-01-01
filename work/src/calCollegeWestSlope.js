// The drive passes beneath two open decks. The first 4 m follow the
// returns on the public scan. The steeper part disappears in shadow.
import {M,pi} from './palette.js'
import {apron,wall,atAsh} from './calAshPlan.js'
import {hedge} from './calYaleLots.js'

export const center=-259.786,knee=2.632,edge=-241.189
export const rampFrame=f=>f.sub(edge,center,-pi/2)
const deep=-253.789,start=-238.292,grille=-250.916
const street=.139,first=-242.149,breakY=-.351,base=-1.862
const concrete=0x8e877b,white=0xe4e2d7,steel=0x64615b,iron=0x393935
const p=apron()
for(let s of [-1,1]){
 const z=(a)=>center+s*a
 p.slab(-253.801,-238.322,z(knee),z(11.983),0xb3a99b,M.CONCRETE,.153)
 p.slab(-241.104,-238.546,z(4.411),z(10.184),0x735640,M.SOIL,.178)
}
// Local heights do not continue into either public curb transition.
const slope=u=>u>=first?street+(u-start)*(breakY-street)/(first-start):
 u>=grille?breakY+(u-first)*(base-breakY)/(grille-first):base
const steps=4,landing=.707,step=.276,head=-238.838
const rise=(landing-.153)/steps
export const drivePave={
 ...p,
 grade(x,z){
  const [u,v]=atAsh(x,z),a=Math.abs(v-center)
  if(a<knee&&u>=deep&&u<=start)return slope(u)
  if(a>10.253&&a<11.824&&u<=head&&u>=edge-.158)
   return Math.min(landing,.153+(head-u+step/2)*rise/step)
  return p.grade(x,z)
 }
}
function gate(f,l){
 const q=f.sub(grille,center,-pi/2,base),w=knee*2-.158
 q.box(0,2.377,.013,w,.153,.236,iron,M.METAL)
 for(let x of [-2.43,0,2.437]){
  q.box(x,1.191,.019,.104,2.357,.173,iron,M.IRON,15)
  if(!x)q.box(-.039,.794,.108,.18,.36,.083,0x222323,M.METAL)
 }
 for(let y of [.153,1.955])q.box(0,y,.051,w,.097,.036,steel,M.METAL)
 const n=l?32:16
 for(let i=1;i<n;i++){
  const x=w*(i/n-.5)
  q.box(x,1.218,-.025,.026,2.257,.041,steel,M.METAL,15)
 }
 if(!l)return
 const p=q.sub(0,-1.28)
 p.box(0,2.189,0,w,.112,.149,steel,M.STUCCO)
 for(let x of [-1.131,1.131])p.box(x,2.099,0,.771,.074,.153,0xfaeac3,M.GLOW)
 p.box(-1.219,.438,-1.342,1.234,.93,.847,0x4c493b,M.MATTE,31)
 p.box(-1.219,.877,-1.344,1.272,.115,.871,0x282c26,M.MATTE)
 q.box(0,.023,.265,w,.049,.264,steel,M.METAL,31)
 for(let i=-11;i<=11;i++)q.flat(i*.192,.051,.266,.087,.231,iron,M.MATTE)
}
function descent(f,l,g){
 const n=center-knee,z=center+knee
 if(g){
  wall(g,f,grille,n,grille,z,.119)
  wall(g,f,deep,n,deep,z,.066)
  for(let v of [n,z])wall(g,f,start-.083,v,deep,v,.076)
  return
 }
 const q=rampFrame(f)
 const p=(x,v,y=.001)=>f.p(x,slope(x)+y,v)
 for(let [a,b]of [[deep,grille],[grille,first],[first,start]]){
  f.b.quad(p(a,z),p(b,z),p(b,n),p(a,n),concrete,M.CONCRETE)
  if(l&&b!==grille){
   const count=Math.round((b-a)*1.38)
   for(let i=1;i<count;i++){
    const x=a+(b-a)*i/count
    f.b.quad(p(x,z,.003),p(x+.019,z,.003),p(x+.019,n,.003),p(x,n,.003),0x79736b,M.CONCRETE)
   }
  }
 }
 f.box(deep-.013,-.239,center,.154,3.465,2*knee+.072,steel,M.CONCRETE,12)
 for(let v of [n,z]){
  f.box((deep+edge)/2,.284,v,edge-deep+.052,4.596,.183,0x6f6b61,M.STUCCO,3)
  f.box((start+edge)/2,-.254,v,start-edge-.083,2.763,.168,0x928c7e,M.CLAP,31)
  f.box((start+edge)/2,1.151,v,start-edge-.069,.101,.197,white,M.PLANK)
  for(let u of [start-.109,edge+.061])f.box(u,.562,v,.117,1.088,.173,white,M.PLANK,15)
 }
 q.box(0,2.579,-4.251,knee*2+.175,.317,8.591,concrete,M.CONCRETE,35)
 q.box(0,1.554,-10.663,knee*2+.081,.412,4.089,0x706c60,M.CONCRETE)
 q.box(0,2.029,-8.708,knee*2+.06,1.037,.124,steel,M.METAL,3)
 if(l){
  for(let z of [-1.121,-3.246,-5.931]){
   q.box(0,2.298,z,5.114,.306,.194,concrete,M.CONCRETE,47)
   for(let s of [-1,1])q.box(s*1.299,2.098,z,1.267,.083,.181,0xf3ddb3,M.GLOW)
  }
 }
 gate(f,l)
}
function entrance(f,l,g,s){
 const v=center+s*11.033,end=head-steps*step,half=.736
 for(let i of [-1,1]){
  const z=v+i*half
  if(g){
   wall(g,f,head,z,edge,z,.063)
   continue
  }
  f.box((edge+end)/2,.831,z,end-edge+.242,1.686,.151,0x8e8e82,M.CLAP,31)
  f.box((edge+end)/2,1.72,z,end-edge+.274,.123,.188,white,M.PLANK)
  f.beam([head,1.136,z],[end,1.72,z],.093,.155,white,M.PLANK)
  f.box(head,.598,z,.139,1.194,.168,white,M.PLANK,31)
  for(let d of [-1,1]){
   const P=(x,y)=>f.p(x,y,z+d*.057)
   const rail=[P(end,.12),P(head,.12),P(head,1.133),P(end,1.717)]
   if(d<0)rail.reverse()
   f.b.quad(...rail,0x908e80,M.CLAP)
  }
 }
 if(g)return
 f.box((edge+end)/2,landing-.282,v,end-edge,.564,half*2,concrete,M.CONCRETE,23)
 for(let i=0;i<steps;i++){
  const y=.153+rise*(i+1),x=head-(i+.5)*step
  f.box(x,y/2,v,step,y,half*2-.021,0xb6b4aa,M.CONCRETE,20)
  f.box(x+step*.5-.008,y-.012,v,.038,.024,half*2-.032,white,M.CONCRETE,6)
 }
}
export function rampAndSteps(f,l,g){
 descent(f,l,g)
 for(let s of [-1,1]){
  hedge(f,g,l,-239.61,center+s*4.631,-239.64,center+s*9.251,1.828,1.279)
  entrance(f,l,g,s)
 }
}
