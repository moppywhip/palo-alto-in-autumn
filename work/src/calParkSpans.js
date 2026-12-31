// Repeated construction details of the Palo Alto Central complex.
// A canvas canopy has a cylindrical center and quarter-dome ends. The
// green corner canopy continues around the outside of the optician’s shop.
import {M,pi,sin,cos,tint} from './palette.js'
import {glass} from './calParkFrame.js'
import {sign} from './atlas.js'
import {archBand} from './millwork.js'
export const stucco=0xe5d8bc,white=0xece1ca,shaded=0xc4b195,plinth=0xb59f84
export const lead=0x625449,ink=0x352f2c,stone=0xad9981,brass=0xc49f65
export const tile=0x975c41,terra=0xa06149,eaves=0x674838
export const blue=0x25416a,teal=0x146148,wine=0x873842

function curve(f,l,x,y,r,d,c,s){
 const m=l===2?6:4,n=l?7:4
 const angle=j=>(s===1?j:m-j)*pi/2/m
 const p=(i,j)=>f.p(x+s*d*sin(angle(j))*sin(i*pi/2/n),y+r*cos(i*pi/2/n),d*sin(i*pi/2/n)*cos(angle(j)))
 for(let j=0;j<m;j++){
  const cc=tint(c,1-j%2*.072)
  for(let i=0;i<n;i++){
   if(!i)f.b.tri(p(i,j),p(i+1,j),p(i+1,j+1),cc,M.FABRIC)
   else f.b.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),cc,M.FABRIC)
  }
  const v=angle(j),w=angle(j+1)
  f.b.quad(f.p(x+s*d*sin(v),y-.107,d*cos(v)),f.p(x+s*d*sin(w),y-.107,d*cos(w)),p(n,j+1),p(n,j),cc,M.FABRIC)
 }
}
// x and w locate the full hem. y is its lower spring line.
export function awning(f,l,x,w,y,c,r=1.002,d=1.047,ends=3){
 const n=l?7:4
 d=Math.min(d,w*.437)
 const A=x-w/2+(ends&1?d:0),B=x+w/2-(ends&2?d:0)
 const p=(u,i,b=0)=>f.p(u,y+(r+b)*cos(i*pi/2/n),(d+b)*sin(i*pi/2/n))
 for(let i=0;i<n;i++){
  f.b.quad(p(A,i+1),p(B,i+1),p(B,i),p(A,i),tint(c,.977+.036*i/n),M.FABRIC)
 }
 f.box((A+B)/2,y-.048,d,B-A,.109,.035,c,M.FABRIC)
 if(ends&1)curve(f,l,A,y,r,d,c,-1)
 if(ends&2)curve(f,l,B,y,r,d,c,1)
 if(!l)return
 const m=Math.max(2,Math.ceil((B-A)/.694))
 for(let j=0;j<=m;j++){
  const u=A+(B-A)*j/m
  for(let i=0;i<n;i++){
   f.b.quad(p(u-.009,i+1,.007),p(u+.009,i+1,.007),p(u+.009,i,.007),p(u-.009,i,.007),tint(c,1.147),M.FABRIC)
  }
 }
 f.box((A+B)/2,y+.046,d-.068,B-A,.034,.031,lead,M.METAL)
 for(let x of [A,B])f.box(x,y+.037,d/2,.028,.032,d,lead,M.METAL)
}

export function darkWindow(f,l,x,y,w,h=1.368,n=2,m=M.GLASS){
 glass(f,l,x,y,.008,w,h,n,ink,0x75777a,m,.048)
 if(l){
  f.box(x,y-h/2-.074,.113,w+.147,.046,.19,white,M.STUCCO)
  for(let s of [-1,1])f.box(x+s*(w+.112)/2,y,.043,.107,h+.119,.121,stucco,M.STUCCO)
 }
}
export function chimney(f,x,z,y,h){
 f.box(x,y+h/2,z,1.246,h,.723,stucco,M.STUCCO,31)
 f.box(x,y+h+.019,z,1.335,.093,.82,white,M.CONCRETE)
 for(let s of [-1,1]){
  f.pole(x+s*.278,z,y+h+.015,.211,.162,ink,M.METAL,.162,7)
  f.pole(x+s*.278,z,y+h+.19,.081,.193,lead,M.METAL,.183,7)
 }
}
export function drain(f,x,h){
 f.box(x,h*.5,.12,.079,h,.111,plinth,M.METAL)
 for(let y of [.682,3.841,6.613,h-.286]){
  if(y>=h)continue
  f.box(x,y,.133,.104,.085,.147,stone,M.METAL)
 }
 f.box(x,h,.141,.332,.237,.273,plinth,M.METAL)
 f.box(x,h+.123,.155,.389,.059,.302,white,M.CONCRETE)
}

// Spanish tile cap and a real arched tunnel. Each gate stands a short
// distance behind the jambs, so the front of the passage stays accessible.
export function gardenGate(q,l,g,w,number='',r=1.061,base=1.899){
 const spring=base,top=spring+r+.781,d=1.642,pier=w/2-r
 for(let s of [-1,1]){
  const u=s*(r+pier/2)
  if(g)g.rect(q,u,-d/2,pier,d,.049)
  else q.box(u,top*.5,-d/2,pier,top,d,stucco,M.STUCCO,31)
 }
 if(g){g.rect(q,0,-1.104,r*2,.106,.037);return}
 const n=l?16:8
 const arch=(i,z)=>q.p(-r*cos(i*pi/n),spring+r*sin(i*pi/n),z)
 const cap=(i,z)=>q.p(-r*cos(i*pi/n),top,z)
 for(let i=0;i<n;i++){
  q.b.quad(arch(i,0),arch(i+1,0),cap(i+1,0),cap(i,0),stucco,M.STUCCO)
  q.b.quad(arch(i+1,-d),arch(i,-d),cap(i,-d),cap(i+1,-d),white,M.STUCCO)
  q.b.quad(arch(i+1,0),arch(i,0),arch(i,-d),arch(i+1,-d),shaded,M.STUCCO)
 }
 archBand(q,0,spring,.109,r*2,r,.142,white,M.STUCCO,l,n)
 for(let s of [-1,1]){
  q.box(s*(r+.067),spring*.5,.053,.142,spring,.121,white,M.STUCCO)
  q.box(s*(r+.081),spring,.039,.247,.094,.172,stone,M.STONE)
 }
 q.box(0,top,-d/2,w+.089,.164,d+.282,lead,M.PLANK)
 for(let s of [-1,1]){
  const p=(x,t)=>q.p(x,top+.081+t*.429,-d/2+s*(1.123-t*1.123))
  q.b.quad(p(-s*(w/2+.12),0),p(s*(w/2+.12),0),p(s*(w/2+.12),1),p(-s*(w/2+.12),1),tile,M.FRENCH_TILE)
 }
 q.beam([-w/2-.128,top+.516,-d/2],[w/2+.128,top+.516,-d/2],.118,.182,terra,M.FRENCH_TILE)
 if(number)sign(q,0,top-.329,.044,1.304,.164,number,ink,'Serif',620,2)
 const gate=q.sub(0,-1.1)
 for(let x of [-r+.041,0,r-.041])gate.box(x,1.035,0,.061,1.976,.065,ink,M.IRON)
 for(let y of [.219,.974,1.915])gate.box(0,y,0,r*2-.061,.042,.061,ink,M.IRON)
 for(let j=0;j<=16;j++){
  const x=r*(j/8-1),h=spring+Math.sqrt(Math.max(0,r*r-x*x))
  gate.box(x,(h+.173)*.5,0,.029,h-.204,.036,ink,M.IRON)
 }
 for(let i=0;i<n;i++){
  const p=j=>[-(r-.117)*cos(j*pi/n),spring+(r-.117)*sin(j*pi/n),0]
  gate.pipe(p(i),p(i+1),.027,ink,M.IRON,.027,5)
 }
 if(l)gate.box(-.138,1.024,.066,.159,.322,.048,brass,M.METAL)
}
