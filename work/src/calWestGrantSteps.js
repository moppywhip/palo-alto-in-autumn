// Exterior stair on the Sherman side of the Linkage plaza. The six
// illuminated risers lead to a planted landing. The longer flight turns
// back along the wall of the offices, leaving a straight walk underneath
// the bridge connecting the two glazed wings.
import {M,pi} from './palette.js'
import {glass} from './display.js'
import {sign} from './atlas.js'
import {guard,sash} from './calBirchJoinery.js'
import {starFloor} from './calWestGrantStarPlan.js'
const cement=0xa7a399,edge=0xccc7b7,steel=0xb5b5ac,glassTone=0xb1c7bf,post=0x656865
const low=1.129,high=4.521
const lower={x:-142.736,z:124.051,a:0,length:1.974,width:1.726,y:starFloor,Y:low,count:6}
const upper={x:-137.414,z:125.126,a:pi/2,length:6.619,width:1.901,y:low,Y:high,count:21}
const pad=[
 [-140.762,123.188,-136.464,125.126,low],
 [-138.749,131.745,-136.463,133.531,high]
]
function stairs(f,l,g,t){
 const {length:d,width:w,count:n,y,Y}=t
 const height=(Y-y)/n,k=d/n,r=w*.5,short=t===lower
 if(g){
  for(let z of [-r,r]){
   if(!short&&z===r)guard(g,f,0,z,d-.043,z,.047)
   else guard(g,f,.073,z,d,z,.051)
  }
  return
 }
 // A single continuous side wall closes the lower edges of each tread.
 for(let i=0;i<n;i++){
  const h=y+(i+1)*height,x=(i+.5)*k
  f.box(x,(h+.087)/2,0,k,h-.087,w,cement,M.CONCRETE,27)
  f.box(x-.029,h-.015,0,k-.043,.029,w-.023,edge,M.STONE,8)
  f.box(x-k*.5+.011,h-.016,0,.036,.029,w-.022,edge,M.STONE,9)
  if(short||l===2){
   const q=f.sub(x-k*.5-.011,0,pi/2,h-height*.51)
   q.box(0,0,0,.351,.061,.021,post,M.METAL)
   q.front(0,0,.014,.259,.021,0xffdda3,M.GLOW)
  }
 }
 for(let s of [-1,1]){
  const z=s*(r-.012)
  const a=h=>[.017,y+height+h,z],b=h=>[d,Y+h,z]
  const panel=h=>[f.p(...a(h)),f.p(...b(h))]
  if(!short){
   const [A,B]=panel(.023),[C,D]=panel(1.044)
   f.b.quad(A,B,D,C,glassTone,M.GLASS)
   f.beam(a(.061),b(.061),.083,.076,post,M.METAL)
   for(let j=0;j<5;j++){
    const t=j*.25
    f.box(.017+(d-.018)*t,y+height+(Y-y-height)*t+.572,z,.021,1.001,.047,steel,M.METAL)
   }
  }
  f.pipe(a(1.043),b(1.043),.023,steel,M.CHROME,.024,7)
  for(let j of [.026,d-.016]){
   const end=j>1?Y:y+height
   f.pole(j,z,end-.125,1.165,.027,steel,M.CHROME,.024,7,false)
  }
 }
}
function stepPad(f,l,g){
 const x=-140.762,X=-136.464,z=123.188,Z=125.126
 if(g){
  guard(g,f,x,z,X,z,.042)
  guard(g,f,X,z,X,Z,.042)
  guard(g,f,x,Z,-138.363,Z,.039)
  guard(g,f,x,Z-.191,x,Z,.041)
  guard(g,f,-136.461,131.733,-136.461,133.53,.046)
  guard(g,f,-136.461,133.527,-138.683,133.527,.043)
  guard(g,f,-138.56,131.61,-138.56,133.527,.053)
  guard(g,f,-138.363,131.745,-138.649,131.745,.047)
  return
 }
 for(let [a,b,A,B,h]of pad){
  f.box((a+A)/2,(h+.074)/2,(b+B)/2,A-a-.004,h-.074,B-b-.004,0x9d998e,M.CONCRETE,31)
 }
 const horizontal=(x,z,a,d,y)=>{
  const q=f.sub(x,z,a,y)
  q.pipe([0,1.041,0],[d,1.041,0],.023,steel,M.CHROME,.023,7)
  const n=Math.ceil(d/1.105)
  for(let i=0;i<n;i++)q.pole(.017+d*i/n,0,-.02,1.063,.019,steel,M.METAL,.019,6,false)
  if(y===high){
   q.box(d*.5,.524,0,d,.953,.026,glassTone,M.GLASS)
   glass(q,d*.5,d,.038,1.033,.02,.209)
  }
 }
 horizontal(x,z,0,X-x,low)
 horizontal(X,z,pi/2,Z-z,low)
 horizontal(x,Z,0,2.396,low)
 horizontal(-136.471,131.741,pi/2,1.772,high)
 horizontal(-136.47,133.514,pi,2.079,high)
 const door=f.sub(-138.467,132.631,-pi/2,high)
 door.box(0,1.444,.074,1.913,2.922,.161,post,M.METAL)
 door.front(0,1.349,.159,1.693,2.624,0x384e4b,M.WINDOW)
 sash(door.sub(0,.199),l,[-.855,.216,.854],{sill:.05,base:0,head:2.634,transom:2.177,doors:[0],clear:true})
 if(l)sign(door,-.33,2.427,.279,.543,.127,'201',edge,'Sans',715,5)
}
export function stepGrade(x,z){
 for(let [a,b,A,B,h]of pad)if(x>=a&&x<=A&&z>=b&&z<=B)return h
 for(let {x:a,z:b,a:turn,y,Y,width:w,length:d,count:n}of [lower,upper]){
  const u=turn?z-b:x-a,v=Math.abs(turn?x-a:z-b)
  if(u<0||u>d||v>w*.5)continue
  return y+Math.min(n,1+Math.floor(n*u/d))*(Y-y)/n
 }
 return null
}
export function stepSite(f,l,g){
 for(let t of [lower,upper])stairs(f.sub(t.x,t.z,t.a),l,g,t)
 stepPad(f,l,g)
}
