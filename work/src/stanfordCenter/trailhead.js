// Reconstruct both elevations of 650A. The asymmetric ridge rises
// over the display beside the doors, a little right of centre.
import {M,pi,sin,cos,tint} from '../palette.js'
import {glazing} from '../display.js'
import {entryPair} from '../stanfordMall/lease.js'
import {letters,soffitLamp} from '../stanfordMall/shopfront.js'
import {leafPot} from '../stanfordMall/salon.js'
import {peak as u,courtDoor} from './circlePlan.js'
import {pane,sides} from './promenade.js'
import {install} from './structures.js'
import {edge} from './leases.js'

const carbon=0x242628,graphite=0x383a3b,clad=0x323537,alpine=0xe8e9dc
const reveal=0xf0cca3,black=0x171917,ice=0xeeffff
const P=pi/2,R=7.97
function badge(q,x,h,z,k,c,l){
 const f=q.sub(x,z,0,h),n=l===2?36:20
 const p=t=>[k*cos(t),k*sin(t),.009]
 for(let i=0;i<n;i++)f.pipe(p(2*pi*i/n),p(2*pi*(i+1)/n),.098*k,c,M.GLOW,.097*k,5,false)
 // Angular face and swept horns in relief.
 const point=([a,b])=>f.p(a*k,k*b,.016)
 for(let a of sides){
  f.b.quad(point([0,.25]),point([a*.299,.199]),point([a*.109,-.487]),point([0,-.631]),c,M.GLOW)
  let prev=[a*.181,.185]
  for(let b of [[.283,.537],[.51,.703],[.835,.542],[.576,.541],[.445,.348]]){
   const v=[a*b[0],b[1]]
   f.pipe([...prev.map(x=>x*k),.029],[...v.map(x=>x*k),.029],k*.079,c,M.GLOW,k*.071,5)
   prev=v
  }
  f.pipe([.166*a*k,.072*k,0],[.579*a*k,.162*k,.025],.093*k,c,M.GLOW,.024*k,6)
 }
}
export function mark(f,x,y,z,k,l){
 badge(f,x-3.401*k,y,z,.524*k,ice,l)
 if(l)letters(f,x+.574*k,y,z,6.18*k,.782*k,'Backcountry',alpine,'Sans',621,0,true,.021)
}
function sconce(q,x,y,l){
 q.box(x,y,.042,.191,.994,.139,carbon,M.METAL)
 if(l)q.box(x,y,.131,.064,.862,.069,alpine,M.GLOW)
}
const L=8.046,T=17.259,U=20.727,bottom=3.771,crown=5.082
function folded(f,a,b,A,B,i,l){
 const p=(x,y,z)=>f.p(x,y,z)
 const slope=x=>A+(B-A)*(x-a)/(b-a)
 const outer=(x,y)=>p(x,y,.045)
 f.b.quad(outer(a,A),outer(b,B),outer(b,R),outer(a,R),clad,M.METAL)
 f.b.quad(outer(a,A),p(a,A,-1.38),p(b,B,-1.38),outer(b,B),reveal,M.MAPLE)
 f.beam([a,A,.035],[b,B,.035],.117,.263,carbon,M.METAL)
 let jamb=i?b:a
 f.box(jamb,slope(jamb)*.5,-.681,.081,slope(jamb),1.429,reveal,M.MAPLE)
 if(l)for(let j=0;j<4;j++)soffitLamp(f,a+(j+.536)*(b-a)/4,slope(a+(j+.536)*(b-a)/4),-.563,l,carbon)
 if(i){
  f.box(a,A*.5,-1.292,.103,A,.213,black,M.METAL)
 }
 const W=u.width,E=u.entry
 const spans=i?[a,(a+b)*.5,b]:[a,9.935,11.714,E-W/2,E+W/2,b]
 for(let j=1;j<spans.length;j++){
  let x=spans[j-1],X=spans[j],y=slope(x),Y=slope(X)
  let h=3.272,z=-1.301
  if(!i&&j===4)entryPair(f,l,u,h,black,z,black,false,2.533)
  else glazing(f,(x+X)*.5,X-x,0,h,1,black,l,z,0,.06,.311)
  f.b.quad(p(x,h,z),p(X,h,z),p(X,Y,z),p(x,y,z),71<<16,78,null,[0,0,1,1])
  f.box(x,(h+y)/2,z,.059,y-h,.116,black,M.METAL)
  f.beam([x,y-.028,z],[X,Y-.028,z],.057,.13,black,M.METAL)
  f.box((x+X)/2,h,z,X-x,.086,.134,black,M.METAL)
 }
}
function street(f,t,l){
 const w=u.w
 for(let [x,X]of [[0,L],[U,w]]){
  const a=x?22.151:1.034,b=x?28.568:7.288
  for(let [p,n]of [[x,a],[b,X]])pane(f,p,n,R,clad,.045,0,.305,M.METAL)
  pane(f,a,b,R,clad,.045,3.397,.305,M.METAL)
  glazing(f,(a+b)*.5,b-a,.083,3.411,4,carbon,l,-.151,0,.059,.266)
  f.box((a+b)*.5,.043,-.057,b-a,.088,.419,carbon,M.AGGREGATE)
  f.box((a+b)*.5,3.376,-.047,b-a,.133,.339,black,M.METAL)
  sconce(f,(a+x)*.5,2.194,l)
  sconce(f,(b+X)*.5,2.194,l)
 }
 folded(f,L,T,bottom,crown,0,l)
 folded(f,T,U,crown,bottom,1,l)
 if(l)for(let j=1;j<29;j++){
  const y=j*.2731
  const a=L+(T-L)*(y-bottom)/(crown-bottom),b=U+(T-U)*(y-bottom)/(crown-bottom)
  for(let [x,X]of y>crown?[[0,w]]:y>bottom?[[0,a],[b,w]]:y<3.44?
   [[0,1.034],[7.288,L],[U,22.151],[28.568,w]]:[[0,L],[U,w]]){
   f.box((x+X)/2,y,.049,X-x,.014,.021,tint(graphite,.567),M.METAL)
   if(X-x>4.561){
    const k=x+((j*17)%13+1)*(X-x)/15
    f.box(k,y-.129,.05,.013,.231,.025,carbon,M.METAL)
   }
  }
 }
 f.box(w/2,R,-.139,w,.085,.412,graphite,M.METAL)
 mark(f,11.897,5.963,.135,.954,l)
}
function returnDoor(f,w,l){
 const left=1.485,right=w-1.171,H=3.326
 for(let [a,b]of [[0,left],[right,w]]){
  pane(f,a,b,R,clad,.061,0,.313,M.FLUTED_METAL)
  f.box(a===0?b:a,H/2,-.54,.117,H,1.191,reveal,M.MAPLE)
 }
 pane(f,left,right,R,clad,.061,H,.305,M.FLUTED_METAL)
 f.box((left+right)/2,H,-.516,right-left,.083,1.062,reveal,M.MAPLE)
 for(let x of [.871,w-.673])sconce(f,x,2.357,l)
 for(let x of [2.523,3.984,5.917])soffitLamp(f,x,H,-.555,l,carbon)
 mark(f,w*.531,4.686,.075,.515,l)
 let {entry:x,width:d}=courtDoor
 for(let [a,b]of [[left,x-d*.5],[x+d*.5,right]])glazing(f,(a+b)/2,b-a,.021,H,a===left?2:1,carbon,l,-1.031,2.659,.047,.288)
 entryPair(f,l,courtDoor,H,carbon,-1.031,black,false,2.66)
 f.box(w*.5,R,-.102,w,.062,.258,carbon,M.METAL)
}
export function twoDoors(plan){
 const rear=edge(u.q,u.p,8)
 install(plan,u.q.sub(u.w*.5,0),(f,t,l)=>street(f.sub(-u.w*.5,0),t,l),null,16.21)
 install(plan,rear,returnDoor,rear.len,8.726)
 plan.nav.push(g=>{
  for(let x of [L,U])g.rect(u.q,x,-.681,.081,1.429)
  for(let x of [1.485,rear.len-1.171])g.rect(rear,x,-.54,.117,1.191)
  for(let [a,b]of [[0,L],[U,u.w]])g.rect(u.q,(a+b)/2,-.062,b-a,.163)
  for(let [a,b]of [[0,1.485],[rear.len-1.171,rear.len]])g.rect(rear,(a+b)/2,-.07,b-a,.199)
 })
 for(let [x,z,h]of [[2.316,1.861,.741],[3.489,2.733,.461],[2.395,2.989,.651]]){
  const q=rear.sub(x,z,.183)
  install(plan,q,(p,t,l)=>{
   p.box(0,h/2,0,.814,h,.719,0xd7c8b3,M.AGGREGATE)
   p.box(0,h,0,.712,.024,.641,0x594131,M.SOIL)
   if(l)leafPot(p.sub(0,0,0,h-.204),l,1.115,0x705e49)
  },null,1.391)
  plan.nav.push(g=>g.rect(q,0,0,.814,.719))
 }
}
