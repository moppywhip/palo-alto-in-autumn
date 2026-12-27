import {sin,cos,pi,TAU,abs,tint,round,hypot,M,max,min} from './palette.js'
import {plaster,cream,wall} from './clay.js'
export const timber=0x704234,darkWood=0x482722,iron=0x39302a,adobe=0xc19663,stone=0xe8c597

// Spandrels with a curved soffit and a back face, open below the spring.
export function vault(f,x,y,z,w,h,depth,col=plaster,seg=17,r=w*.5){
 const p=(t,Z)=>f.p(x+w*.5*cos(t),y+r*sin(t),Z)
 for(let j=0;j<seg;j++){
  let a=pi*j/seg,t=pi*(j+1)/seg
  let x1=x+w*.5*cos(a),x2=x+w*.5*cos(t)
  f.b.quad(p(t,z),p(a,z),f.p(x1,y+h,z),f.p(x2,y+h,z),col,M.STUCCO)
  f.b.quad(p(a,z-depth),p(t,z-depth),f.p(x2,y+h,z-depth),f.p(x1,y+h,z-depth),col,M.STUCCO)
  f.b.quad(p(a,z-depth),p(a,z),p(t,z),p(t,z-depth),tint(col,.825),M.STUCCO)
 }
}
export function archedMoulding(f,x,y,z,r,width,depth,c,l=1){
 const seg=l>1?29:15
 f.ring(x,y,z,r,r,width,c,M.STUCCO,seg)
 for(let i=0;i<seg;i++)for(let t of [r,r+width]){
  let p=(k,h)=>f.p(x+t*cos(k*pi/seg),y+t*sin(k*pi/seg),h)
  f.b.quad(p(i,z),p(i+1,z),p(i+1,z-depth),p(i,z-depth),tint(c,.836),M.STUCCO)
 }
}
export function schoolPane(f,x,y,w,h,l,wood=timber,split=2,guillotine=4){
 const q=f.sub(x,0,0,y),u=w/2,v=h/2
 q.front(0,0,.009,w+.129,h+.139,0x523f31,M.STUCCO)
 q.front(0,0,.034,w,h,0x352729,M.PLANK)
 q.front(0,0,.042,w-.09,h-.104,0x838688,M.GLASS,[0,0,1,1])
 if(!l)return
 for(let k of [-1,1]){
  q.box(k*(u+.03),0,.065,.071,h+.182,.147,plaster,M.STUCCO,31)
  q.box(0,k*(v+.034),.05,w+.137,.085,.161,k<0?cream:plaster,M.STUCCO,31)
  q.front(0,k*(v-.033),.067,w,.081,wood,M.PLANK)
  q.box(k*(u-.037),0,.066,.08,h,.054,wood,M.PLANK,31)
 }
 for(let i=1;i<split;i++)q.box(w*(i/split-.5),0,.067,.05,h,.067,wood,M.PLANK,31)
 q.box(0,.029,.076,w,.075,.077,darkWood,M.PLANK,31)
 if(l<2)return
 for(let j=1;j<guillotine;j++){
  if(j*2===guillotine)continue
  q.front(0,h*(j/guillotine-.5),.074,w,.024,wood)
 }
 for(let i=0;i<split;i++)q.front(w*((i+.5)/split-.5),0,.074,.02,h,wood)
}
export function ironwork(f,w,h,l,k=iron){
 const L=w*.5
 const n=max(1,round(w/2.112)),count=round(w/n/.142)
 for(let i=0;i<=n;i++){
  const x=i*w/n-L
  f.box(x,h*.49,0,.052,h+.08,.052,k,M.METAL)
  if(l)f.ball(x,h+.03,0,.042,k,M.METAL,.058,.042,6)
  if(i===n||!l)continue
  for(let j=1;j<count;j++){
   let X=x+w/n*j/count
   f.box(X,h*.53,0,.017,h*.941,.019,k,M.METAL)
   if(l>1&&h>1.06){
    f.box(X,h+.021,0,.036,.036,.027,k,M.METAL)
    f.b.tri(f.p(X-.023,h+.039,.006),f.p(X+.023,h+.039,.006),f.p(X,h+.116,.006),k,M.METAL)
    if(j%2)f.ring(X+w/n*.5/count,h-.174,.011,.061,.061,.012,k,M.METAL,9,0,TAU)
   }
  }
 }
 for(let v of [.081,h-.274,h-.061])f.box(0,v,0,w,.031,.038,k,M.METAL)
}
export function castStone(f,x,z,base,top,r,c=stone,l=1){
 const h=top-base
 f.pole(x,z,base,h,r,c,M.STUCCO,r*.839,l?14:8)
 for(let d of [0,1]){
  const y=d?top:base
  f.box(x,y,z,3.38*r,.061,3.38*r,c,M.STONE)
  f.pole(x,z,y+(d?-.124:.028),.104,r*(d?.98:1.42),c,M.STUCCO,r*(d?1.42:1.07),12)
  if(l){
   f.pole(x,z,y+(d?-.162:.123),.041,r*1.26,cream,M.STUCCO,r*1.31,13)
   f.box(x,y+(d?.035:-.035),z,3.51*r,.057,3.51*r,cream,M.STUCCO)
  }
 }
}
export function crest(f,x,y,z,r,l,c=0xac7442){
 f.disk(x,y,z,r,r,c,M.STUCCO,26)
 f.ring(x,y,z+.012,r*.936,r*.936,r*.13,stone,M.STONE,27,0,TAU)
 if(l){
  f.disk(x,y,z+.018,r*.772,r*.772,0x835535,M.STUCCO)
  for(let i=0;i<8;i++){
   let a=TAU*i/8,u=cos(a)*r,v=sin(a)*r
   f.beam([x+.194*u,y+.194*v,z+.034],[x+.644*u,y+.644*v,z+.034],r*.112,.034,c,M.STONE)
   f.disk(x+.646*u,y+.646*v,z+.069,r*.119,r*.119,stone,M.STUCCO,7)
  }
  f.disk(x,y,z+.058,r*.244,r*.244,stone,M.STONE,10)
 }
}

