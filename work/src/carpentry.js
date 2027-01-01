// Domestic joinery, with dimensions in metres. Adjacent sash share a casing.
// Level 2 builds the glazing bars, sill, stops and projecting drip cap.
import {paneCorners} from './sashLight.js'
import {Frame,unit} from './mesh.js'
import {M,pi,TAU,cos,sin,hypot,atan2,abs,max,min,clamp,floor,round,rng,tint,blend,cream,coal,gold} from './palette.js'
export const ivory=0xeee9d9
export function sash(f,x,y,z,w,h,count,trim,l,panes=1,glaze=0x9babae,sill=true){
 if(w<.18||h<.33)return
 const q=f.sub(x,z,0,y)
 const edge=min(.087,w*.073,h*.091),xs=w/2,ys=h/2
 if(!l){
  q.front(0,0,.046,w+.14,h+.14,trim)
  // The distant glass clears a simplified casing. Keep the lamp
  // anchored to the same room as the recessed pane at both closer levels.
  q.front(0,0,.059,w,h,glaze,M.WINDOW,paneCorners(q.p(0,0,.019),w,h))
  return
 }
 const pitch=w/count
 q.front(0,0,.012,w+.08,h+.08,0x483e30,M.PLANK)
 q.front(0,0,.019,w,h,glaze,M.WINDOW,[0,0,1,1])
 for(let d of [-1,1]){
  q.box((xs+.021)*d,0,.057,edge,h+.128,.118,trim,M.PLANK,29)
  q.box(0,(ys+.021)*d,.068,w+.143,edge,.133,trim,M.PLANK,29)
 }
 if(sill){
  q.box(0,-ys-.072,.096,w+.209,.065,.191,trim,M.PLANK,31)
  q.box(0,ys+.086,.077,w+.196,.061,.17,trim,M.PLANK,31)
 }
 for(let i=1;i<count;i++)q.box(pitch*i-xs,0,.069,.092,h,.101,trim,M.PLANK,29)
 if(l===1){
  if(panes)q.front(0,.046,.092,w,.048,trim)
  return
 }
 // Double hung windows, prairie top lights, or full height divided panes.
 for(let i=0;i<count;i++){
  let t=q.sub(-xs+pitch*(i+.5),.039)
  const y0=panes===1?.038:panes<0?-ys:ys*.144
  for(let d of [-1,1]){
   t.box((pitch*.5-.041)*d,0,.022,.033,h-.062,.043,trim,M.PLANK,29)
   t.front(0,(ys-.041)*d,.044,pitch-.077,.038,trim)
  }
  if(panes>0){
   // Stop inside each stile. Full-width rails share end caps where
   // two sashes meet, even when their front faces look continuous.
   t.box(0,y0,.034,pitch-.069,.056,.058,trim,M.PLANK,29)
   t.front(0,y0-.037,.042,pitch-.077,.021,tint(trim,.61))
  }
  let nx=abs(panes),ny=panes<0?min(6,round(h/max(.26,pitch/nx))):panes<2?1:2
  if(nx>1){
   for(let j=1;j<nx;j++)t.front((j/nx-.5)*(pitch-.102),(ys+y0)*.5,.015,.021,ys-y0-.036,trim)
   for(let j=1;j<ny;j++)t.front(0,y0+(ys-y0)*j/ny,.014,pitch-.088,.024,trim)
  }
 }
}
export function spindles(f,x,z,y,w,h,c,l,turned=true){
 if(w<.18)return
 let q=f.sub(x,z,0,y)
 q.box(0,h-.056,0,w,.071,.113,c,M.PLANK)
 q.box(0,.111,0,w,.061,.085,c,M.PLANK)
 q.box(0,h-.008,0,w+.025,.043,.139,c,M.PLANK)
 const count=max(1,round(w/(turned?.16:.135)))
 for(let i=0;i<count;i++){
  let u=w*((i+.5)/count-.5)
  q.box(u,h*.51+.026,0,.043,h-.188,.046,c,M.PLANK)
  if(turned&&l===2){
   q.pole(u,0,.189,h*.154,.036,c,M.PLANK,.056,6,false)
   q.pole(u,0,.188+h*.154,h*.336,.056,c,M.PLANK,.024,6,false)
   q.pole(u,0,h*.76,.068,.041,c,M.PLANK,.044,6,false)
  }
 }
}
export function lathe(f,x,z,y,h,rad,c,l,flute=false){
 const q=f.sub(x,z,0,y)
 if(!l){q.box(0,h*.5,0,rad*1.7,h,rad*1.7,c);return}
 let rings=[[0,1.31],[.064,1.31],[.084,1.14],[.111,1.12],[.122,.94],[.823,.72],[.839,.963],[.864,.96],[.879,.756],[.911,.792],[.946,1.181],[.968,1.19]]
 if(flute&&l===2)rings.splice(5,0,[.213,.876],[.245,1.028],[.261,1.028],[.289,.919],[.331,.653],[.403,.739],[.423,.938],[.438,.921],[.465,.728])
 for(let i=1;i<rings.length;i++){
  const [lo,r]=rings[i-1],[hi,R]=rings[i]
  q.pole(0,0,lo*h,(hi-lo)*h,r*rad,c,M.PLANK,R*rad,l===2?10:6,false)
 }
 q.box(0,h*.984,0,rad*2.57,h*.034,rad*2.57,c,M.PLANK)
 q.box(0,h*.024,0,rad*2.56,h*.048,rad*2.56,c,M.PLANK)
}
export function stairs(q,w,top,l,trim,rails=true,d=.295,concrete=0xa49a88){
 const h=top-.139,n=max(1,round(h/.16)),run=n*d
 if(!l){
  q.box(0,top*.5,run*.5,w,top,run,concrete,M.STONE)
  return
 }
 for(let j=1;j<=n;j++){
  let height=j*h/n
  q.box(0,.14+height*.5,run-(j-.5)*d,w,height,d+.006,concrete,M.CONCRETE,29)
  q.box(0,.122+height,run-(j-.5)*d+.017,w+.017,.049,d+.039,tint(concrete,1.17),M.STONE,31)
 }
 if(rails)for(let s of [-1,1]){
  let x=s*(w*.5+.034)
  q.box(x,.565,run-.062,.192,.871,.189,trim,M.PLANK)
  q.box(x,.981,run-.062,.239,.061,.244,trim,M.PLANK)
  q.beam([x,.937,run-.009],[x,top+.784,-.09],.079,.118,trim,M.PLANK)
  q.beam([x,.319,run-.018],[x,top+.123,-.09],.175,.164,trim,M.PLANK)
  if(l===2){
   q.pole(x,run-.062,1.007,.102,.08,trim,M.PLANK,.051,8)
   for(let j=1;j<n;j++)q.box(x,.561+j*h/n,run-(j+.29)*d,.045,.716,.049,trim,M.PLANK)
  }
 }
}
export function pediment(f,x,y,z,w,h,d,trim,side,roof,l,mat=M.CLAP){
 const q=f.sub(x,z,0,y),X=w*.5
 q.b.tri(q.p(-X,0,0),q.p(X,0,0),q.p(0,h,0),side,mat,[-q.v,0,q.u],[0,0,w/2.3,0,X/2.3,h/2.3])
 for(let s of [-1,1]){
  const N=unit(q.u*h*s,X,q.v*h*s)
  q.b.quad(q.p(s*X,0,.117),q.p(s*X,0,-d),q.p(0,h,-d),q.p(0,h,.117),roof,M.ROOF,N,[0,0,d/2.33,hypot(X,h)/2.41])
  q.beam([0,h,.111],[s*(X+.051),0,.111],.139,.176,trim,M.PLANK)
  if(l){
   q.beam([0,h-.144,.083],[s*(X-.165),-.069,.083],.064,.112,trim,M.PLANK)
   q.beam([0,h+.083,.136],[s*(X+.131),.038,.136],.044,.236,trim,M.PLANK)
  }
 }
 q.box(0,-.064,.054,w,.159,.217,trim,M.PLANK)
 if(l)q.box(0,.021,.076,w+.119,.047,.264,trim,M.PLANK)
}
export function skirt(f,x,w,y,front,back,rise,c,trim,l,m=M.ROOF){
 let d=front-back
 const side1=f.p(x-w*.5,y,front),side2=f.p(x+w*.5,y,front)
 f.b.quad(side1,side2,f.p(x+w*.5,y+rise,back),f.p(x-w*.5,y+rise,back),c,m,unit(-f.v*rise,d,f.u*rise))
 f.box(x,y-.059,front-.119,w,.157,.283,trim,M.PLANK)
 if(l)for(let s of [-1,1])f.beam([x+s*w*.5,y-.048,front],[x+s*w*.5,y+rise-.048,back],.109,.133,trim,M.PLANK)
}
// Extrude a measured roof profile parallel to its ridge. The two changes
// of slope are retained on gambrel roofs, even at the far level of detail.
export function profile(f,points,depth,roof,wall,trim,l,cladding=M.SHAKE,m=M.ROOF,over=.246){
 const low=Math.min(...points.map(p=>p[1]))
 for(let j=1;j<points.length;j++){
  let [u,h]=points[j-1],[v,k]=points[j]
  const N=unit(f.u*(h-k),v-u,f.v*(h-k))
  let len=hypot(k-h,v-u)
  f.b.quad(f.p(u,h,over),f.p(u,h,-depth-over),f.p(v,k,-depth-over),f.p(v,k,over),roof,m,N,[0,0,(depth+2*over)/2.485,len/2.302])
  for(let [z,side]of [[0,1],[-depth,-1]]){
   let normal=[-f.v*side,0,f.u*side]
   if(k>low+.008||h>low+.008){
    let a=f.p(u,low-.036,z),b=f.p(v,low-.036,z),c=f.p(v,k,z),d=f.p(u,h,z)
    f.b.tri(a,b,c,wall,cladding,normal,[u/2.2,low/2.2,v/2.2,low/2.2,v/2.2,k/2.2])
    f.b.tri(a,c,d,wall,cladding,normal,[u/2.2,low/2.2,v/2.2,k/2.2,u/2.2,h/2.2])
   }
   let d=z+side*over
   f.beam([u,h-.039,d],[v,k-.039,d],.137,.125,trim,M.PLANK)
   f.b.quad(f.p(u,h-.088,z),f.p(u,h-.088,d),f.p(v,k-.088,d),f.p(v,k-.088,z),trim,M.PLANK)
   if(l)f.beam([u,h+.03,d],[v,k+.03,d],.054,.196,trim,M.PLANK)
  }
 }
 for(let [u,y] of [points[0],points.at(-1)])f.box(u,y-.097,-depth*.5,.165,.201,depth+2*over+.061,trim,M.PLANK)
 if(l)for(let [u,y] of points.slice(1,-1))f.box(u,y,-depth*.5,.116,.073,depth+2*over+.018,tint(roof,1.109),m)
}
