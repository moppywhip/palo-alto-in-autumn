// The Weatherly at University Park. The sashes step down in size
// towards the courtyards and the upper floors have a tall overlight.
import {M,tint,rng,pi} from './palette.js'
import {wall} from './eastMasonry.js'
import {reveal} from './millwork.js'
import {pair} from './eastHomeParts.js'

export const shell=0xe8d8b4,base=0xcebd94,sand=0xe5d5b1,trim=0xf9f6e9,brace=0x695243
export const roof=0x726357,ash=0x998777,pale=0xefe7d0,paving=0xb79b7c
export const sill=0xa99377,plinth=0xac9577,umber=0x463b31,glazing=0x667879
const h=pi/2

// Framed doors and windows have recessed glass, thick dividers and
// a separate opening transom. The principal lights are a little wider.
function sash(q,l,R,w,b,t,n=2,clerestory=0,shut,door=false){
 const a=q.sub(0,.049),y=(b+t)/2,H=t-b
 const c=tint(R.pick([glazing,0x686f6a,0x7a877a,0x7d8380]),R.b(.841,1.16))
 const closed=shut??(R()<.36?1:R.b(.018,.373))
 const blinds=R.pick([0xb3a991,0x979d94,0xb1b6a1,0x9c9b8d,0xc4bca9])
 const r=t-clerestory
 q.front(0,y,-.016,w+.028,H+.019,c,M.WINDOW,[0,0,1,1])
 if(!l){
  if(n>1)for(let k=1;k<n;k++)q.front(w*(k/n-.5),y,.05,.13,H,trim,M.PLANK)
  if(clerestory)q.front(0,r,.06,w,.089,trim,M.PLANK)
  return
 }
 const division=n===3?[-.5,-.206,.206,.5]:Array.from({length:n+1},(_,i)=>i/n-.5)
 for(let [i,x] of division.entries()){
  const wide=!i||i===n?.077:door?.143:.102
  a.box(w*x,y,.013,wide,H+.012,.096,trim,M.PLANK,13)
  if(i===n)continue
  const cx=(x+division[i+1])*w/2,span=(division[i+1]-x)*w
  if(closed>.016){
   const drop=closed*(r-b)
   q.front(cx,r-drop*.5,-.008,span-.018,drop,tint(blinds,1+.046*i),M.BLINDS,[0,0,1,closed])
   if(l===2&&drop>.31){
    q.box(cx,r-drop+.009,.013,span-.048,.029,.036,tint(blinds,.815),M.PLANK,29)
    if(closed>.831&&span>.652){
     const n=Math.round(drop/.117)
     for(let i=0;i<n;i++){
      const y=r-(i+.486)*drop/n
      q.front(cx,y,.004,span-.049,drop/n*.842,tint(blinds,.936+i%3*.024),M.PLANK)
      q.front(cx,y-.046,.009,span-.052,.018,tint(blinds,1.304),M.PLANK)
     }
     for(let k of pair)q.front(cx+k*.239*span,r-drop*.5,.013,.021,drop-.067,tint(blinds,.782),M.PLANK)
    }
   }
  }
  if(l===2){
   if(door&&i===1){
    a.box(cx+span*.401,b+.966,.09,.041,.192,.042,brace,M.METAL)
    a.box(cx+span*.401-.053,b+1.041,.123,.112,.032,.034,ash,M.METAL)
   }
   if(!door&&span>.992){
    a.box(cx,(b+r)/2,.049,.026,r-b-.041,.039,trim,M.METAL,13)
   }
  }
 }
 for(let Y of [b,t,...(clerestory?[r]:[])])a.box(0,Y,.024,w+.073,Y===b&&door?.133:.082,.112,trim,M.PLANK,29)
 if(l===2&&!door&&!clerestory&&H>1.27)a.box(0,y+.139,.028,w-.025,.058,.072,trim,M.PLANK,29)
 q.box(0,b-.065,.109,w+.168,.054,.225,pale,M.PLANK,29)
}
// A panel covers one vertical slice of the plaster. Coordinates of
// apertures are measured from the horizontal center of the panel.
export function panel(f,l,w,b,t,holes=[],c=shell){
 let left=-w/2,R=rng(f.x*6.83+f.z*3.41+t)
 for(let [x,W,B,T,...cfg]of holes){
  wall(f,left,x-W/2,b,t,c)
  wall(f,x-W/2,x+W/2,b,B,c)
  wall(f,x-W/2,x+W/2,T,t,c)
  const q=reveal(f,x,W,B,T,.137,base)
  sash(q,l,R,W,B,T,...cfg)
  if(l){
   for(let s of pair)f.box(x+(W+.079)/2*s,(B+T)/2,.008,.08,T-B+.164,.078,pale,M.PLANK,13)
   f.box(x,T+.043,.012,W+.166,.084,.096,trim,M.PLANK,29)
   if(l===2)f.box(x,T+.103,.044,W+.219,.048,.102,trim,M.PLANK,29)
  }
  left=x+W/2
 }
 wall(f,left,w/2,b,t,c)
}
export function rail(q,l,w,y,rise=.905,split=false){
 const u0=-w*.5,u1=w*.5
 for(let z of [y+.092,y+rise])q.box(0,z,.003,w,.117,.119,trim,M.PLANK)
 if(!l){
  q.front(0,y+rise*.5,0,w,rise-.097,0xcec6b7,M.FENCE)
  return
 }
 let n=Math.round(w/.188)
 if(split)n=2*Math.round(n/2)
 for(let a=0;a<n;a++){
  let u=u0+(u1-u0)*(a+.5)/n
  if(split&&Math.abs(u)<.135)continue
  q.box(u,y+rise*.5+.051,0,.088,rise-.178,.075,trim,M.PLANK,15)
 }
 q.box(0,y+rise+.071,0,w+.026,.044,.176,0xf5f0e2,M.PLANK)
 if(split){
  q.box(0,y+rise*.5,0,.217,rise+.168,.221,trim,M.PLANK)
  q.box(0,y+rise+.135,0,.279,.104,.297,trim,M.PLANK)
  if(l===2)q.box(0,y+rise+.211,0,.237,.053,.239,pale,M.PLANK)
 }
}
export function post(q,l,b,t,w=.437,stone=0){
 q.box(0,(b+t)*.5,0,w,t-b,w,sand,M.STUCCO,15)
 if(stone){
  q.box(0,b+stone*.5,0,w+.041,stone,w+.041,plinth,M.SPLITFACE)
  q.box(0,b+stone,0,w+.169,.091,w+.173,0xccae89,M.LIMESTONE)
 }
 q.box(0,t-.13,0,w+.137,.245,w+.137,shell,M.STUCCO,31)
 if(l)q.box(0,t-.237,0,w+.157,.053,w+.158,pale,M.STONE)
}
// The larger portals have low peaked soffits and a shallow reveal around
// both sides of the bridge. Their flat fourth-storey rail sits above them.
export function soffit(q,w,y,t,d=.351){
 const u=w/2,r=y+.229,p=(x,Y,z)=>q.p(x,Y,z)
 for(let s of pair){
  const z=d*.5*s
  for(let side of pair){
   const x=u*side
   q.b.quad(p(x,y,z),p(0,r,z),p(0,t,z),p(x,t,z),shell,M.STUCCO,[-q.v*s,0,q.u*s])
  }
  q.b.quad(p(u*s,y,-d/2),p(u*s,y,d/2),p(0,r,d/2),p(0,r,-d/2),base,M.STUCCO,[0,-1,0])
 }
}
export function pergola(q,l,w,y,d=.928,n=13){
 q.box(0,y-.074,d*.782,w+.055,.171,.101,trim,M.PLANK)
 for(let s of pair){
  const a=q.sub((w*.5-.194)*s,.037)
  a.box(0,y-.515,.064,.127,1.13,.139,pale,M.PLANK)
  a.beam([0,y-.863,.089],[0,y-.09,d*.772],.123,.117,trim,M.PLANK)
  if(l)a.box(0,y-1.054,.088,.168,.102,.177,sill,M.PLANK)
 }
 if(!l)return
 for(let j=0;j<n;j++){
  const x=(j/(n-1)-.5)*(w-.112)
  q.box(x,y+.058,d*.486,.091,.134,d,trim,M.PLANK)
  if(l===2)q.box(x,y+.086,d+.013,.093,.078,.062,pale,M.PLANK,29)
 }
}
// Brown shingled overhang above the lower garden apartments.
export function porchRoof(q,l,w,d,y,t){
 const x=w/2,r=x-d*.74,p=(u,v,z)=>q.p(u,v,z)
 const a=p(-x,y,d),b=p(x,y,d),c=p(r,t,0),e=p(-r,t,0)
 q.b.quad(a,b,c,e,roof,M.ROOF,null,[0,0,w/3.1,d/3.05])
 for(let s of pair){
  q.b.tri(p(x*s,y,d),p(x*s,y,0),p(r*s,t,0),tint(roof,.941),M.ROOF)
  q.beam([x*s,y+.028,d],[r*s,t+.027,0],.079,.108,tint(roof,1.114),M.ROOF)
 }
 q.box(0,y-.064,d*.5,w,.126,d,0xe8dbc5,M.PLANK)
 q.box(0,y+.014,d,w+.057,.128,.112,trim,M.PLANK)
 if(!l)return
 const n=Math.round(w/.65)
 for(let j=0;j<=n;j++)q.box(w*(j/n-.5)*.96,y-.159,d-.113,.103,.14,.373,trim,M.PLANK)
}
// Roof ends, gable brackets and boxed rafters. Slopes are extended to
// meet the outside of the fascia on both the rake and the eave.
export function gable(q,l,w,eave,top,depth,over=.572,out=.77,col=roof){
 const x=w/2,U=x+over,E=eave-(top-eave)*over/x
 q.b.tri(q.p(-x,eave,0),q.p(x,eave,0),q.p(0,top,0),shell,M.STUCCO,[-q.v,0,q.u])
 for(let s of pair){
  const a=q.p(0,top,out),b=q.p(U*s,E,out),c=q.p(U*s,E,-depth),d=q.p(0,top,-depth)
  const az=Math.atan((top-E)/U),n=[q.u*Math.sin(az)*s,Math.cos(az),q.v*Math.sin(az)*s]
  q.b.quad(a,b,c,d,col,M.ROOF,n,[0,0,U/3.03,(depth+out)/3.2])
  q.beam([0,top-.054,out],[U*s,E-.054,out],.211,.144,trim,M.PLANK)
  q.box(U*s,E-.084,(out-depth)*.5,.111,.211,depth+out+.017,trim,M.PLANK)
  q.b.quad(q.p(0,top-.142,out-.042),q.p(U*s,E-.143,out-.042),q.p(U*s,E-.143,-depth),q.p(0,top-.142,-depth),pale,M.PLANK,[0,-1,0])
  if(l){
   const u=s*(x-.271),y=top-(top-eave)*(x-.271)/x-.231
   q.beam([u,y-.639,.047],[u,y-.094,out-.062],.157,.173,brace,M.PLANK)
   q.box(u,y-.362,.012,.179,.866,.183,brace,M.PLANK)
   q.box(u,y-.054,out*.499,.164,.166,out+.212,brace,M.PLANK)
   q.beam([0,top-.105,out-.282],[U*s,E-.104,out-.284],.166,.141,pale,M.PLANK)
   if(l===2){
    q.pipe([u-.119,y-.531,.125],[u+.12,y-.531,.125],.034,0x5b5546,M.METAL,.034,5)
    q.beam([0,top+.016,out-.005],[U*s,E+.017,out-.005],.052,.197,0xb5a585,M.METAL)
   }
  }
 }
 q.box(0,top+.016,(out-depth)*.5,.193,.114,depth+out+.029,0x827364,M.ROOF)
}
export function shade(q,l,w,y,d=.814,n=0){
 q.box(0,y-.099,d*.5,w+.126,.187,d,trim,M.PLANK)
 q.box(0,y-.016,d+.043,w+.217,.114,.141,pale,M.PLANK)
 if(!l)return
 const count=n||Math.round(w/.664)
 for(let j=0;j<count;j++){
  const x=(j+.5)*w/count-w/2
  q.box(x,y-.219,d-.103,.112,.137,.423,trim,M.PLANK)
 }
}
