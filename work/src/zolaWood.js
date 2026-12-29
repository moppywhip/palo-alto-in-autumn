// Millwork shared by the three Bryant rooms. Local z points toward
// the viewer, y=0 is the finished floor and x=0 the wall centre.
import {M,pi,TAU,cos,sin,round,ceil,tint,rng} from './palette.js'
import {bottle} from './laneDetails.js'
import {ink,brass} from './zolaTables.js'
import {lathe} from './tableware.js'
export const reed=0x97aba0,dusk=0x243747,teal=0x305148,sky=0x284954,blue=0x303f4b,ivory=0xe6dbcd
export function panels(q,l,w,h,c=teal,d=.055,n=round(w/.604),m=M.MAPLE){
 q.box(0,h*.5,0,w,h,d,c,m)
 if(!l)return
 const v=q.sub(0,d/2)
 for(let [y,h0] of [[.089,.166],[h-.049,.084]])v.box(0,y,.012,w,h0,.031,c,m)
 for(let j=0;j<=n;j++){
  const x=w*(j/n-.5)
  v.box(x,h/2+.037,.019,.055,h-.244,.031,c,m)
  if(l===2&&j<n)for(let s of [-1,1])
   v.box(x+w/(2*n)+s*(w/(2*n)-.036),h/2+.037,.018,.016,h-.242,.017,tint(c,1.077),m)
 }
 v.box(0,h+.018,.029,w+.022,.053,.061,tint(c,1.056),m)
}
export function ribbed(q,l,w,h,c=reed){
 q.front(0,h*.5,0,w,h,c,M.EGGSHELL)
 if(!l)return
 const n=ceil(w/(l===2?.054:.09))
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5),r=.432*w/n
  function pt(t,y){return q.p(x+t*r,y,.002+r*(1-t*t)*.524)}
  let N=l===2?4:2
  for(let j=0;j<N;j++){
   const a=j*2/N-1,b=a+2/N
   q.b.quad(pt(a,0),pt(b,0),pt(b,h),pt(a,h),tint(c,1-.064*(a+b)**2),M.EGGSHELL)
  }
 }
 for(let [v,t,d] of [[.078,.167,.046],[h-.052,.118,.039],[h-.117,.034,.032],[h-.01,.026,.074]])
  q.box(0,v,.018,w,t,d,c,M.MAPLE)
}
export function curtain(q,l,w,h,c=0x866967,edge=0){
 const n=ceil(w*(l===2?32:l?16:6)),a=ceil(w/.111)
 q.pipe([-w*.5-.023,h+.039,0],[w*.5+.023,h+.039,0],.021,brass,M.METAL,.021,7)
 function point(t,u){
  let fold=t*TAU*a,twist=sin(fold+.165*u*cos(t*5))*.042+.011*sin(2*fold+u)
  return q.p((t-.5)*w+.006*cos(fold)*u+edge*u,h*(1-u)+u*(.014+.004*cos(fold)),twist+u*(.038+.017*sin(t*5)))
 }
 for(let j=0;j<n;j++){
  let t=j/n,u=t+1/n,m=l?3:1
  for(let k=0;k<m;k++){
   let y=k/m,v=(k+1)/m
   q.b.quad(point(t,v),point(u,v),point(u,y),point(t,y),tint(c,.95+.107*sin((t+u)*pi*a)),M.FABRIC)
  }
 }
 if(l===2)for(let j=0;j<a;j++)q.pole(w*((j+.5)/a-.5),0,h-.016,.082,.014,brass,M.METAL,.014,7)
}
export function globe(q,l,x,D,top,y,r,c=0xffdaa2){
 q.pole(x,-D,y,top-y,.012,ink,M.METAL,.011,6)
 q.pole(x,-D,top-.041,.043,.098,ink,M.METAL,.106,8)
 q.pole(x,-D,y+r*.68,.07,r*.568,brass,M.METAL,r*.431,10)
 q.ball(x,y,-D,r,c,M.GLOW,r*.95,r,l===2?15:8)
}
export function sconce(q,l,x,y,opt=0){
 const v=q.sub(x,.048,0,y)
 v.disk(0,0,.014,.093,.093,brass,M.METAL,14)
 v.pipe([0,0,0],[0,0,.178],.026,brass,M.METAL,.022,7)
 if(opt){
  v.ball(0,-.041,.165,.074,0xffebc0,M.GLOW,.092,.074,9)
  v.pole(0,.168,.013,.175,.038,brass,M.METAL,.188,12)
  v.pole(0,.168,.185,.01,.19,ink,M.METAL,.183,12)
 }else{
  for(let s of [-1,1]){
   v.pole(0,.141,s*.044,.119*s,.028,brass,M.METAL,.036,9)
   v.pole(0,.141,s*.078,.119*s,.047,0xffdfac,M.GLOW,.064,9)
  }
 }
}
export function can(q,l,x,D,H,w=.544){
 q.box(x,H-.019,-D,w,.047,w,tint(ink,.742),M.METAL)
 if(l===2)for(let i=0;i<6;i++){
  let r=w*(.5-.082*i)-.025
  for(let s of [-1,1]){
   q.box(x+s*r,H-.045,-D,.018,.021,2*r,tint(ink,1.573),M.METAL)
   q.box(x,H-.045,-D+s*r,2*r,.021,.018,tint(ink,1.573),M.METAL)
  }
 }
}
export function books(q,w,h,l,n,k=585){
 const R=rng(k),colors=[0xb15023,0x84403a,0x473829,0x863624,0x368288,0xb17534,0xd0a57d,0x49513f,0x323b37,0x9a7942,0xb27f61]
 q.box(0,h/2,0,w,h,.18,0x4b3426,M.MAPLE)
 if(!l)return
 let count=ceil(w/1.166)
 for(let i=0;i<=count;i++)q.box(w*(i/count-.5),h/2,.129,.056,h,.296,teal,M.MAPLE)
 for(let j=0;j<=n;j++){
  let y=h*j/n
  q.box(0,y,.112,w,.042,.286,teal,M.MAPLE)
  if(j===n)break
  for(let m=0;m<count;m++){
   let x=w*(m/count-.5)+.032,X=x+w/count-.062
   while(x<X-.07){
    let W=R.b(.036,.072),H=(h/n-.047)*R.b(.672,.998),c=R.pick(colors),z=R.b(.158,.179)
    let a=x+W*.5
    q.box(a,y+.022+H*.5,z,W,H,.16,c,M.FABRIC)
    if(l===2){
     q.front(a,y+H*.707,z+.081,W*.652,R.b(.013,.044),R.pick([0xd3b992,0xcfaa6a,0x392a27]))
     if(R()<.492)for(let y0 of [.063,.084])q.front(a,y+y0,z+.081,W*.937,.008,0xbb9962,M.METAL)
    }
    x+=W+.005
   }
  }
 }
}
export function storeWine(q,l,w,h,n,c=teal){
 const frame=tint(c,.764),R=rng(141)
 panels(q,l,w,.657,c,.342,ceil(w/.617))
 q.box(0,(h+.665)*.5,-.103,w,h-.665,.064,0x322a22,M.MAPLE)
 for(let s of [-1,1])q.box(s*w*.5,h*.5,0,.093,h,.437,c,M.MAPLE)
 for(let k=0;k<=n;k++){
  const y=.719+k*(h-.729)/n
  q.box(0,y,.017,w,.036,.373,c,M.MAPLE)
  if(k)q.front(0,y-.029,.087,w-.074,.018,0xffca7f,M.GLOW)
  if(k===n||l!==2)continue
  const N=Math.floor((w-.132)/.128)
  for(let j=0;j<N;j++){
   if(R()<.076)continue
   bottle(q,l,(j-(N-1)*.5)*.128,y+.017,R.b(.026,.093),R.pick([0x383834,0x382f1d,0x302c2a,0x282f22]),R.b(.034,.046),R.b(.285,.332),R.pick([0xd28b49,0xddd5bd,0xcdba9f,0xa6785a]))
  }
 }
 if(!l)return
 for(let i=0;i<3;i++)q.box(w*(i/2-.5),h*.5+.328,.232,.052,h-.638,.046,frame,M.METAL)
 q.front(0,h*.5+.328,.196,w-.041,h-.669,0x460000,78)
 for(let s of [-1,1])q.pole(s*.072,.296,1.259,.373,.012,brass,M.METAL,.012,6)
}
export function runner(q,l,n=5){
 if(!l)return
 for(let i=0;i<n;i++){
  let y=i*.018
  q.pole(0,0,y,.024,.113,ivory,M.GLAZE,.142,13)
  q.pole(0,0,y+.024,.005,.142,0xf8efd7,M.GLAZE,.141,13)
 }
}
export function copper(q,l,r=.146){
 lathe(q,[[r*.627,0],[r,.219],[r,.233],[r-.009,.236],[r-.011,.214],[r*.575,.022],[.001,.022]],0xbc8657,M.CHROME,l?17:11)
 for(let s of [-1,1])q.ring(r*s,.137,.01,.041,.057,.008,brass,M.CHROME,10,0,TAU)
}
