// Clay barrel tile. In local coordinates z follows the ridge. U is the
// tile number across the pitch, V the course, measured uphill from the eave.
import {sin,cos,pi,hypot,round,min,max,tint,M,rng} from './palette.js'
import {unit} from './mesh.js'
export const plaster=0xf3e5cd,wall=0xebdbc2,cream=0xffefd6,cap=0xb35a3a
export function slope(q,x,z,X,Z,y,Y,d,side,detail,c=cap,end=0){
 const b=q.b
 const width=hypot(X-x,Y-y),n=max(2,round(d/.225)),rows=max(1,round(width/.375)),dz=d/n
 const normal=unit(q.u*side*(Y-y),Math.abs(X-x),q.v*side*(Y-y))
 const get=(u,t,h=0)=>q.p(x+(X-x)*t,y+(Y-y)*t+h,z+d*u+(Z-z)*t)
 const m=127
 b.quad(get(0,0),get(1,0),get(1,1),get(0,1),c,m,normal,[0,0,n,rows])
 if(!detail)return
 b.quad(get(0,0,-.111),get(1,0,-.111),get(1,0),get(0,0),0x693d2c,M.PLANK)
 b.quad(get(0,0,-.111),get(1,0,-.111),get(1,1,-.111),get(0,1,-.111),0x684432,M.PLANK,[0,-1,0])
 for(let r of [0,1]){
  let v=z+r*d,w=Z+r*d
  q.beam([x,y-.025,v],[X,Y-.025,w],.134,.091,0x904c32,M.TILE)
  q.pipe([x,y+.014,v],[X,Y+.014,w],.085,tint(c,.92),M.TILE,.089,6)
 }
 if(detail<2)return
 const rand=rng(q.x*.49+q.z*.013+x)
 for(let i=0;i<n;i++){
  // A scalloped eave with a lip of real geometry. The continuous,
  // ribbed field above it is shaded analytically at all distances.
  let u=(i+.5)/n,hue=tint(c,rand.b(.843,1.168))
  let a=q.sub(x,z+d*u),h=.059
  let len=.163+rand()*.038
  let t=side*len
  let f=a.sub(t,0,side>0?-pi/2:pi/2,y-.064)
  f.arch(0,-.012,0,.154,.087,0x4b2822,M.STUCCO,6)
  for(let i=0;i<5;i++){
   let p=(j,o)=>f.p(.082*cos(j*pi/5),h*sin(j*pi/5)+o*.068,-o*len)
   b.quad(p(i,0),p(i+1,0),p(i+1,1),p(i,1),hue,M.STUCCO)
  }
 }
}
export function pitched(q,w,d,base,peak,l,c=cap,side=plaster,over=.229,front=.201,closed=true){
 const a=w*.5,r=d*.5
 const y=base-over*(peak-base)/a
 for(let k of [-1,1]){
  slope(q,k*(a+over),-r-front,0,-r-front,y,peak,d+2*front,k,l,c)
  if(closed){
   const g=q.sub(0,k*r,k<0?pi:0)
   g.b.tri(g.p(-a,base-.005,0),g.p(a,base-.005,0),g.p(0,peak-.031,0),side,M.STUCCO,[-g.v,0,g.u],[0,0,w/2.4,0,a/2.4,(peak-base)/2.4])
   if(l)for(let t of [-1,1]){
    g.beam([0,peak-.109,.013],[t*(a+.011),base-.108,.013],.178,.076,0xb8876a,M.STUCCO)
    g.beam([0,peak-.191,.019],[t*(a+.111),base-.227,.019],.089,.08,side,M.STUCCO)
   }
  }
 }
 if(l)q.pipe([0,peak+.012,-r-front],[0,peak+.012,r+front],.114,tint(c,1.041),M.TILE,.114,7)
}

