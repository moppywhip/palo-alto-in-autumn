import {M,pi,min,ceil,tint,rng} from '../palette.js'
import {glazing,glass} from '../display.js'
import {sign} from '../atlas.js'
import {point,footprint} from './axis.js'

export const charcoal=0x26292b,chrome=0xc1bfaf,black=0x191c1c,milk=0xf8f2e2
export const brass=0xb89854,glow=0xffeac0,stone=0xaaa28e
export function slab(f,p,y,h,c,m=M.STONE,back=c,underside=c){
 // A horizontal slab with its own soffit and exposed edge. Avoid a set
 // of overlapping flats at roof level when two parapets share an edge.
 const ring=footprint(f,p)
 f.b.poly([ring],y+h+f.y,c,m)
 const b=f.b,k=b.vi,j=b.ii
 b.poly([ring],y+f.y,underside,m)
 for(let i=4*k;i<b.vi*4;i+=4)b.n[i+1]=-126
 for(let i=j;i<b.ii;i+=3){
  const t=b.i[i];b.i[i]=b.i[i+2];b.i[i+2]=t
 }
 for(let i=0;i<p.length;i++){
  const [x,z]=p[i],[a,d]=p[(i+1)%p.length]
  b.quad(f.p(x,y,z),f.p(a,y,d),f.p(a,y+h,d),f.p(x,y+h,z),back,m)
 }
}
export function span(g,q,x,X,z=0,depth=.128){
 g.rect(q,(x+X)*.5,z,X-x,depth)
}
export function barrier(g,q,p,r=.1){
 for(let j=1;j<p.length;j++)g.wall(...point(q,...p[j-1]),...point(q,...p[j]),r)
}
export function wall(q,a,b,y,h,c,m=M.STUCCO,d=.198,z=0){
 q.box((a+b)*.5,y+h*.5,z-d*.5,b-a,h,d,c,m)
}
export function rail(q,a,b,y,d,h,c,z=0,m=M.METAL){
 q.box((a+b)*.5,y,z,b-a,h,d,c,m)
}
export function boards(q,a,b,y,h,d,l,c,z=0,m=M.PLANK,width=.144){
 if(!l)return wall(q,a,b,y,h,c,m,d,z)
 const n=ceil((b-a)/(l===1?3*width:width)),r=rng(q.x*1.16+q.z*13.1+a)
 const step=(b-a)/n
 wall(q,a,b,y,h,tint(c,.53),M.PLA,d*.69,z-.026)
 for(let i=0;i<n;i++){
  const x=a+(i+.5)*step
  q.box(x,y+h*.5,z-.016+r.b(-.003,.004),step-.004,h,.032,tint(c,r.b(.864,1.111)),m,15)
 }
}
export function openPair(q,u,z,width,top,c,l,{split=2.42,silver=chrome,transom,brassKick=false,sliding=false}={}){
 // Operable half-open doors have a real opening between the two leaves.
 // Maintain the navigation width without asking the player to walk
 // through a closed pane, including from inside the store.
 const f=q.sub(u,z),r=width*.5
 for(let side of [-1,1]){
  f.box(side*r,top*.5,0,.084,top,.127,c,M.METAL)
  const w=r-.085
  const h=split-.103
  const Q=sliding?f.sub(side*(r-.02),-.06,side>0?0:pi):f.sub(side*(r-.069),.008,pi/2+side*.092)
  for(let y of [.101,h-.015])Q.box(w*.5,y,0,w+.051,.087,.067,c,M.METAL)
  for(let x of [0,w])Q.box(x,h*.5,0,.064,h,.078,c,M.METAL)
  glass(Q,w*.5,w-.064,.137,h-.061,.003,.376)
  if(!l)continue
  Q.box(w*.5,.158,.002,w-.077,.152,.065,brassKick?silver:c,M.METAL)
  for(let k of [-1,1]){
   for(let Y of [.882,1.382])Q.pipe([w-.139,Y,.026*k],[w-.139,Y,.126*k],.018,silver,M.CHROME)
   Q.pole(w-.139,k*.126,.827,.624,.019,silver,M.CHROME,.019,8)
  }
  if(l===2){
   Q.box(w*.5,h-.104,-.038,w*.432,.072,.072,c,M.METAL)
   Q.box(w-.129,.982,-.003,.063,.082,.095,silver,M.METAL)
   Q.box(w*.638,1.373,.006,.092,.094,.014,0xe7daca,M.MATTE)
  }
 }
 f.box(0,.012,0,width+.081,.028,.235,silver,M.METAL)
 f.box(0,split-.044,0,width,.131,.142,c,M.METAL)
 if(top>split+.05)glazing(f,0,width,split+.027,top,2,c,l,0,0,.041,.415)
 if(transom&&l)sign(f,0,(split+top)/2,.028,width*.47,min(.249,top-split-.051),transom,milk,'Sans',550,10)
}
export function canopy(q,a,b,d,y,c,soffit,l,{h=.154,n=5,lights=true,slats=false,roof=0xe3dfcb}={}){
 const w=b-a
 q.box((a+b)/2,y-.036,d*.5-.069,w,.058,d-.022,soffit,M.PLANK)
 rail(q,a-.04,b+.04,y,.094,h,c,d)
 rail(q,a,b,y,.121,h*.81,c,.029)
 for(let x of [a,b])q.box(x,y,d*.5,.088,h,d,c,M.METAL)
 if(l){
  rail(q,a,b,y+h*.5+.007,.099,.014,roof,d)
  for(let j=1;j<n;j++)q.box(a+w*j/n,y-.059,d*.5,.059,h*.968,d-.131,c,M.METAL)
  if(l===2&&slats)for(let j=.074;j<d-.072;j+=.148)rail(q,a+.038,b-.038,y-.072,.018,.026,tint(soffit,.56),j,M.PLANK)
  if(lights)for(let j=0;j<n;j++){
   const x=a+(j+.5)*w/n,z=d*.59
   q.pole(x,z,y-.164,.089,.082,c,M.METAL)
   q.pole(x,z,y-.17,.007,.062,glow,M.GLOW)
  }
 }
}
export function soffitLamp(q,x,y,z,l,c=black,r=.063){
 q.pole(x,z,y-.081,.085,r,c,M.METAL)
 q.pole(x,z,y-.087,.008,r*.79,glow,M.GLOW)
 if(l===2)q.pole(x,z,y-.089,.012,r*.378,0xfff8da,M.GLOW)
}
export function letters(f,x,y,z,w,h,text,c,font='Sans',weight=400,spacing=4,illum=true,deep=.048,hi=true){
 const q=f.sub(x,z,0,y)
 sign(q,0,-.009,.001,w,h,text,tint(c,.381),font,weight,spacing,false,hi)
 sign(q,0,0,deep,w,h,text,c,font,weight,spacing,illum,hi)
}
export function rows(q,n,from,to,fn){
 const width=(to-from)/n
 for(let i=0;i<n;i++)fn(q,from+(i+.5)*width,width,i)
}
export function vents(q,u,z,xw,d,l){
 let f=q.sub(u,z)
 f.box(0,.312,0,xw,.619,d,0xadaaa1,M.METAL,31)
 f.box(0,.658,0,xw+.087,.137,d+.087,0xe1d9cc,M.METAL,31)
 if(!l)return
 const r=.353*min(xw,d)
 f.pole(0,0,.731,.049,r,0x66675f,M.METAL,r,10)
 f.pole(0,0,.785,.012,r*.91,0x373937,M.METAL,r*.91,10)
 for(let i=0;i<4;i++)f.sub(0,0,pi*i/4).box(0,.802,0,r*1.84,.023,.037,0xb8b9ae,M.METAL)
 for(let s of [-1,1])for(let j=0;j<4;j++)f.box(0,.14+j*.12,d*.5*s,xw*.77,.051,.044,0x77756b,M.METAL)
}
