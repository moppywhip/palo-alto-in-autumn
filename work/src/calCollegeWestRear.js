// Low slate return wings behind the three-storey Staunton frontage.
// The ridge runs along the court with a broader west pitch and two
// shallow notches above the service bays on that side.
import {pi,M,rng} from './palette.js'
import {apron,site} from './calAshPlan.js'
import {woodFence} from './calOxfordNorthGardens.js'
import {facet,square} from './willowApproachCraft.js'
import {pane,service,downpipe} from './calAshMasonry.js'
import {bush,tuft} from './garden.js'
import {hedge} from './calYaleLots.js'

const pale=0xe5e4d8,taupe=0xa29f95,slate=0x484f55,stone=0x9d978c,
 sky=0x4a595d,dark=0x44453f,moss=0x4c682c
const path=apron(),turn=apron(),rear=apron()
path.slab(-268.131,-238.323,-247.388,-245.641,0xb7ab99,M.CONCRETE,.148)
path.slab(-256.893,-253.815,-260.05,-247.33,0xbdb3a2,M.CONCRETE,.157)
path.slab(-268.118,-256.756,-258.311,-246.639,0x806040,M.SOIL,.139)
turn.slab(-269.193,-253.826,-261.358,-258.271,0x8d795e,M.AGGREGATE,.149)
turn.slab(-268.821,-256.639,-261.789,-260.76,0x755c44,M.SOIL,.155)
turn.slab(-256.952,-253.816,-273.072,-259.977,0xbeb4a4,M.CONCRETE,.163)
rear.slab(-269.275,-261.591,-281.041,-273.667,0x846643,M.GRAVEL,.143)

for(const [p,u,v]of [[path,-256.579,-252.324],[turn,-256.422,-267.421]]){
 for(let s of [-1,1]){
  const z=v-4.386*s
  p.slab(u-.036,u+.584,z-1.277,z+1.276,0x785c45,M.SOIL,.191)
  p.slab(u+.518,u+.627,z-1.331,z+1.321,0x998476,M.STONE,.223)
  for(let i of [-1,1])p.slab(u-.011,u+.553,z+i*1.272-.047,z+i*1.272+.044,0x998476,M.STONE,.221)
 }
}

const W=-7.478,R=-5.935,E=4.027,h=5.796
function pitch(q,l,j){
 const H=j>0?8.117:8.021,A=W-.426,B=E+.426
 const west=x=>H+.505*x,east=x=>H-.571*x
 const eave=x=>x<0?west(x):east(x)
 const F=h+.309,D=2*h
 const panel=(x,X,z,Z,fn)=>facet(q,[x,z,X,z,X,Z,x,Z],fn,slate,M.SHAKE,.14,pale)
 q.box((R+E)/2,2.455,0,E-R,5.003,D,taupe,M.STUCCO,7)
 q.box(E-.03,5.273,0,.06,.633,D,taupe,M.STUCCO,4)
 q.box(R,3.954,0,.076,2.238,D,taupe,M.STUCCO,8)
 q.box((W+R)/2,1.452,0,R-W,3.011,D,stone,M.STUCCO,12)
 for(let s of [-1,1]){
  const a=q.sub(0,s*h,s>0?0:pi)
  // The thin end wall continues to the rake under both overhangs.
  const points=[[W,2.874],[R,4.897],[0,4.897],[E,4.897]]
  for(let i=0;i<3;i++){
   let [x,y]=points[i],[X]=points[i+1]
   const P=(u,Y)=>a.p(u*s,Y,.008)
   const face=[P(x,y),P(X,y),P(X,eave(X)-.078),P(x,eave(x)-.078)]
   if(s<0)face.reverse()
   q.b.quad(...face,taupe,M.STUCCO)
  }
  a.box((W+R)*s/2,1.433,0,R-W,3.061,.023,stone,M.STUCCO,1)
  for(let x of [A,B])q.beam([0,H-.063,F*s],[x,eave(x)-.071,F*s],.194,.131,pale,M.PLANK)
  for(let x of [-4.451,-.379,2.648]){
   pane(a,l,x*s,1.621,.047,x>1.2?1.164:1.872,1.371,pale,sky,2,2,s>0)
   pane(a,l,x*s,4.291,.049,x< -1.8?1.535:2.05,1.317,pale,sky,2,2,s<0)
  }
  if(l){
   a.box(0,6.029,.023,1.087,.435,.113,pale,M.PLANK,29)
   a.front(0,6.043,.083,.998,.351,sky,M.WINDOW)
   for(let i=0;i<3;i++)a.front(0,5.943+.093*i,.091,.958,.034,stone,M.METAL)
  }
 }
 panel(0,B,-F,F,east)
 panel(R,0,-F,F,west)
 for(let [z,Z]of [[-F,-4.167],[-2.096,2.099],[4.174,F]]){
  panel(A,R,z,Z,west)
  q.box(A,eave(A)-.089,(z+Z)/2,.118,.187,Z-z+.028,pale,M.PLANK)
  const a=Math.max(-h,z),b=Math.min(h,Z)
  q.box((W+R)/2,3.62025,(a+b)/2,R-W,1.3255,b-a,taupe,M.STUCCO,8)
  for(let v of [z,Z])if(Math.abs(v)<h){
   const P=(x,y)=>q.p(x,y,v)
   const side=[P(W,2.878),P(R,2.878),P(R,west(R)-.109),P(W,west(W)-.109)]
   if(v===z)side.reverse()
   q.b.quad(...side,taupe,M.STUCCO)
   q.beam([A,west(A)-.092,v],[R,west(R)-.089,v],.16,.115,pale,M.PLANK)
  }
 }
 for(let s of [-1,1]){
  const z=3.131*s
  q.box((W+R)/2,2.885,z,R-W+.266,.131,2.317,slate,M.SHAKE,31)
  q.box(R-.042,3.632,z,.08,1.391,1.694,pale,M.PLANK)
  pane(q.sub(R-.049,z,pi/2),l,0,3.615,.036,1.535,1.222,pale,sky,2,1,s>0)
 }
 q.box(B,east(B)-.102,0,.108,.185,F*2+.026,pale,M.PLANK)
 q.box(0,H+.018,0,.132,.083,F*2+.066,slate,M.SHAKE)
 if(l)q.pole(-3.899,-j*1.956,west(-3.899)-.081,1.157,.138,stone,M.METAL,.133,8)
}
function gardenFront(q,l,j){
 const a=q.sub(E,0,-pi/2),r=rng(81+j)
 for(let i=0;i<3;i++){
  const x=j*(i*3.512-3.996)
  pane(a,l,x,4.263,.062,i===1?2.639:1.97,1.598,pale,sky,i===1?3:2,1,(i===0)===(j>0))
  if(i===1)service(a,l,x,.057,0x605245)
  else pane(a,l,x+.143*j,1.674,.065,2.109,1.649,pale,sky,2,2,i>0)
 }
 for(let x of [-5.447,5.341])downpipe(a,l,x,5.493,.052,0xbcb7a8)
 a.box(-.379*j,2.679,.559,4.177,.167,1.288,pale,M.PLANK)
 for(let s of [-1,1]){
  const x=-.379*j+s*1.806
  a.beam([x,2.077,.065],[x,2.654,.863],.091,.122,stone,M.PLANK)
  const k=a.sub(x,.425)
  k.pole(0,0,.156,.293,.165,0x92604d,M.GLAZE,.244,8)
  bush(k,0,.412,0,.32,s>0?.573:.771,moss,r,l,s>0?0xf8d7a8:0)
 }
 if(l){
  const lamp=a.sub(.703,.229)
  lamp.box(0,2.029,0,.147,.268,.136,0xffeabd,M.GLOW)
  lamp.box(0,2.174,0,.196,.042,.183,dark,M.METAL)
  for(let s of [-1,1]){
   pane(q.sub(W,3.611*s,pi/2),l,0,1.775,.048,1.532,1.236,pale,sky,2,2,s<0)
   for(let x of [-.843,.913])tuft(a,s*4.366+x,.193,.329,.496,.406,moss,r)
  }
 }
}
function house(f,l,g,j){
 const q=f.sub(j>0?-260.599:-260.443,j>0?-252.324:-267.421)
 if(g)g.rect(q,(W+E)/2,0,E-W,h*2,.05)
 else{pitch(q,l,j);gardenFront(q,l,j)}
 if(j>0){
  woodFence(f,l,g,[-269.229,-245.881],[-269.147,-259.723],1.681)
  hedge(f,g,l,-268.259,-245.112,-260.135,-245.123,.704,1.331,.109)
 }else{
  woodFence(f,l,g,[-269.147,-259.731],[-269.162,-273.243],1.677)
  hedge(f,g,l,-267.518,-261.063,-264.674,-261.07,.533,.784,.158,0xe1b682)
  hedge(f,g,l,-261.173,-261.073,-257.931,-261.076,.668,.686,.158)
 }
}
function shed(f,l,g){
 const q=f.sub(-265.477,-277.183)
 if(g)g.rect(q,0,0,4.066,3.171,.05)
 else{
  q.box(0,1.221,0,4.065,2.497,3.138,0x846850,M.VERTICAL_SIDING,15)
  facet(q,square(0,0,4.341,3.507),(x,z)=>2.558-z*.044,slate,M.SHAKE,.104,pale)
  for(let z of [-1.737,1.737])q.box(0,2.507-z*.044,z,4.371,.101,.092,0xa28d75,M.PLANK)
  for(let x of [-2.157,2.157])q.beam([x,2.578,-1.736],[x,2.427,1.736],.106,.083,stone,M.PLANK)
  for(let x of [-.594,.594])service(q,l,x,1.614,0x75634f)
  pane(q.sub(2.037,0,-pi/2),l,0,1.667,.048,1.521,.564,pale,sky,3,1,false)
 }
 woodFence(f,l,g,[-269.154,-273.244],[-269.167,-285.296],1.69)
 woodFence(f,l,g,[-269.173,-285.286],[-264.956,-284.976],1.756)
}
export const stauntonReturn=[
 site(44459,(f,l)=>house(f,l,null,1),(f,g)=>house(f,0,g,1),path),
 site(44460,(f,l)=>house(f,l,null,-1),(f,g)=>house(f,0,g,-1),turn),
 site(44461,(f,l)=>shed(f,l),(f,g)=>shed(f,0,g),rear)
]
