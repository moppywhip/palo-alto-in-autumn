// Features of early University houses that survive on converted offices.
// Local +z is always toward the street, with y=0 at the road surface.
import {clippedBed} from './understory.js'
import {unit} from './mesh.js'
import {M,pi,tint,ceil,round,min,rng} from './palette.js'
import {paper,pane} from './millwork.js'
import {bush,tuft,greens} from './garden.js'
import {sign} from './atlas.js'
import {sides} from './eastMasonry.js'

export const darkWood=0x4e392d,ash=0x756b5b,slate=0x52534f,bark=0x73523b
const brick=0xa85e40
export function hipped(q,w,d,y,t,l,roof=slate,trim=paper,m=M.ROOF,spread=.096,eave=.41){
 const x=w/2,z=d/2,r=min(x,z)-spread,u=x-r,v=z-r,h=t-y
 const p=(s,X,Z)=>q.p(X,s?t:y,Z)
 for(let s of sides){
  q.b.quad(p(0,-x,s*z),p(0,x,s*z),p(1,u,s*v),p(1,-u,s*v),roof,m,unit(-s*q.v*h,r,s*q.u*h),[0,0,w/2.87,r/2.84])
  q.b.quad(p(0,s*x,z),p(0,s*x,-z),p(1,s*u,-v),p(1,s*u,v),roof,m,unit(s*q.u*h,r,s*q.v*h),[0,0,d/2.87,r/2.84])
  for(let k of sides){
   const a=[s*x,y+.037,k*z],b=[s*u,t+.036,k*v]
   q.beam(a,b,.067,.152,tint(roof,1.149),m)
   if(l===2&&m===M.TILE)q.pipe(a,b,.085,tint(roof,1.255),m,.091,8)
  }
  for(let j=0;j<2;j++){
   let f=q.sub(j?s*x:0,j?0:s*z,j?-s*pi/2:s<0?pi:0)
   const L=j?d:w
   f.box(0,y-.109,-.055,L,.196,.128,trim,M.PLANK)
   f.box(0,y-.009,.011,L+.044,.079,.049,tint(roof,1.135),M.METAL)
   f.box(0,y-.186,-eave/2,L,.066,eave+.103,tint(trim,.791),M.PLANK)
   if(!l)continue
   let n=round(L/(m===M.TILE?.237:.52))
   for(let i=0;i<n;i++){
    let X=L*((i+.5)/n-.5)
    if(m===M.TILE){
     f.pipe([X,y-.004,.052],[X,y+.083,-.198],.094,tint(brick,.89+i%7*.044),M.TILE,.089,6)
     if(l===2)f.pipe([X,y-.006,.056],[X,y,.024],.059,0x543021,M.STONE,.059,6)
    }else if(eave>.23)f.box(X,y-.231,-eave/2-.029,.067,.109,eave*.882,tint(trim,.888),M.PLANK)
   }
  }
 }
 q.flat(0,t,0,2*u,2*v,tint(roof,.936),m)
}
export function casement(f,l,x,b,t,w,n,h,trim,shade=0,z=.002,c=0x82796a){
 let p=f.sub(x,z)
 p.front(0,(b+t)/2,0,w+.112,t-b+.115,0x433b36)
 pane(p,0,w,b,t,n,trim,23,l,.016,0,.049,c)
 p.box(0,b-.056,.071,w+.205,.101,.214,tint(trim,.913),M.PLANK)
 if(!l)return
 p.box(0,t+.066,.043,w+.164,.139,.127,trim,M.PLANK)
 for(let s of sides)p.box(s*(w/2+.036),(b+t)/2,.044,.068,t-b+.129,.147,trim,M.PLANK)
 if(shade>.04){
  const drop=shade*(t-b)
  p.front(0,t-drop/2,.045,w-.045,drop,tint(paper,.844),M.FABRIC)
  if(l>1)for(let j=0;j<drop-.025;j+=.069)p.front(0,t-.019-j,.047,w-.045,.008,0x958d82)
 }
 for(let j=1;j<h;j++){
  let y=b+(t-b)*j/h
  p.box(0,y,.06,w,h===2?.071:.032,.083,trim,M.PLANK)
 }
 if(l===2&&h>=3)for(let j=0;j<n;j++)p.box(w*((j+.5)/n-.5),(b+t)/2,.058,.028,t-b,.078,tint(trim,1.058),M.PLANK)
}
export function timberDoor(f,l,w,b,t,col,trim,num='',top=.42){
 const h=t-b,m=(b+t)/2,X=w/2
 f.box(0,m,-.057,w+.146,h+.071,.179,darkWood,M.PLANK)
 f.box(0,m,.036,w,h,.068,col,M.PLANK)
 f.box(0,t+.059,.036,w+.239,.119,.17,trim,M.PLANK)
 f.box(0,b+.038,.042,w-.087,.081,.117,tint(ash,.807),M.METAL)
 for(let s of sides)f.box(s*(X+.042),m,.041,.084,h+.099,.161,trim,M.PLANK)
 const paneW=w*.752,paneY=t-h*top-.107
 pane(f,0,paneW,paneY,t-.131,2,tint(col,1.251),23,l,.071,t-.461,.041,0x8b8070)
 if(l){
  f.pole(X-.098,.15,b+.879,.267,.021,0xcb9658,M.CHROME,.019,8)
  f.box(X-.097,b+.965,.098,.102,.248,.061,0x8c6331,M.METAL)
  for(let s of sides){
   let x=s*.207*w
   f.box(x,(paneY+b)/2,.074,w*.378,paneY-b-.236,.038,tint(col,.764),M.PLANK)
   f.box(x,(paneY+b)/2,.104,w*.304,paneY-b-.305,.039,tint(col,1.166),M.PLANK)
  }
 }
 if(num)sign(f,0,t-.224,.141,.393,.118,num,paper,'Fraunces',654,4)
}
export function portico(f,l,w,b,t,c,m=M.PLANK){
 let p=(s,X,Z)=>f.p(X,s?t:b,Z)
 for(let s of sides){
  const x=w*s/2
  f.b.quad(p(0,x,.053),p(1,0,.053),p(1,0,-1.517),p(0,x,-1.517),c,m,unit(s*f.u*(t-b),w/2,s*f.v*(t-b)))
  f.beam([x,b,.106],[0,t,.106],.095,.139,paper,M.PLANK)
 }
 f.b.tri(p(0,-w/2,.044),p(0,w/2,.044),p(1,0,.044),c,m)
 f.box(0,b-.011,.064,w+.063,.099,.159,paper,M.PLANK)
 f.box(0,b-.067,-.671,w,.134,1.541,tint(paper,.917),M.PLANK)
}
// Pair clipped shrubs with looser tufts and individual flowering plants.
// The bed stays low enough for small house numbers to remain visible.
export function clipped(f,l,w,h,d,seed,bloom=0,formal=false){
 let R=rng(seed),n=ceil(w/.621)
 f.flat(0,.141,0,w,d,0x72533a,M.SOIL)
 if(formal&&f.b.growth){
  clippedBed(f,0,0,w,h*(bloom?.877:1),0x526b32,l,d*.935,seed,.141)
  if(!bloom)return
 }else if(formal){
  f.box(0,.162+h*.427,0,w,.856*h,d*.79,0x3d532c,M.MOSS)
  f.box(0,.136+h*.933,0,w-.057,.126*h,d*.748,0x587433,M.MOSS)
 }
 if(!l)return
 const c=R.pick(greens)
 for(let i=0;i<n;i++){
  let u=w*((i+.5)/n-.5),z=R.b(-.129,.127)
  let y=formal?h*.331:0
  bush(f,u,.155+y,z+.061,min(.709,.641*d),h*R.b(.839,1.16)-y,tint(c,R.b(.798,1.107)),R,l,bloom&&R()>.323?bloom:0)
  if(!formal)tuft(f,u+.142,.14,z+d*.338,.593,R.b(.257,.659),R.pick(greens),R)
 }
}
export function paving(f,w,d,start=0,c=0xc1ad95,m=M.CONCRETE,y=.154){
 let n=ceil(d/1.362)
 f.flat(0,y-.009,start+d/2,w,d,0x7d7266,M.CONCRETE)
 for(let i=0;i<n;i++){
  f.flat(0,y,start+d*(i+.5)/n,w-.021,d/n-.018,tint(c,.943+i%3*.038),m)
 }
}
