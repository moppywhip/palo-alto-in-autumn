// The red awning runs from Ash up to a sheltered landing at the rear.
// Use the same 6.48 m flight for all views and the walking surface.
import {M,pi,sin,cos,tint} from './palette.js'
import {sign} from './atlas.js'
import {service,pane,ink,aluminum} from './calAshMasonry.js'
import {wall} from './calAshPlan.js'

const y=.147,top=4.366,n=24,step=.27,riser=(top-y)/n,red=0x92383a
const a=-10.417,b=a-n*step,end=-20.152,front=39.956,back=38.401,mid=(front+back)/2
const steel=0x655849,tread=0xc2a882,stone=0xc0a589
const x=i=>a-step*i,h=i=>y+i*riser
export function stairFloor(path){
 for(let i=0;i<n;i++)path.slab(x(i+1),x(i),back,front,stone,M.CONCRETE,h(i+1))
 path.slab(end,b,back,front,stone,M.CONCRETE,top)
}
export function stairRails(f,g){
 wall(g,f,a,front,end,front,.046)
 wall(g,f,end,front,end,back,.049)
 wall(g,f,a,back,end,back,.041)
}
function arch(q,l,k,X,B,u,U,z0,z1){
 const m=l===2?9:5
 const point=(x,h,i,r=0)=>[x,h+2.677+r+.474*sin(i*pi/m),mid-(z1-z0)/2*cos(i*pi/m)]
 const world=(x,h,i)=>q.p(...point(x,h,i))
 for(let i=0;i<m;i++){
  q.b.quad(world(k,u,i),world(k,u,i+1),world(X,U,i+1),world(X,U,i),tint(red,1+.049*cos(5*i)),M.FABRIC)
  if(l===2)for(let j=0;j<=B;j++){
   const t=j/B,p=i=>point(k+(X-k)*t,u+(U-u)*t,i,.006)
   q.pipe(p(i),p(i+1),.011,0x743134,M.METAL,.011,4,false)
  }
 }
}
function rail(f,l,k,X,u,U){
 const m=Math.ceil((k-X)/1.321)
 const p=(t,s)=>[k+(X-k)*t,u+(U-u)*t+s,front]
 for(let i=0;i<=m;i++){
  const t=i/m
  f.pipe(p(t,-.16),p(t,2.66),.031,steel,M.METAL,.03,5,false)
 }
 for(let s of [.103,1.051,2.676])f.pipe(p(0,s),p(1,s),.03,steel,M.METAL,.03,5,false)
 if(l===2)for(let i=1;i<m*8;i++)if(i%8)f.pipe(p(i/m/8,.113),p(i/m/8,1.045),.013,steel,M.METAL,.013,4,false)
}
export function backStair(f,l){
 for(let z of [back+.121,front-.119])f.beam([a,.098,z],[b,top-.134,z],.139,.219,steel,M.METAL)
 for(let i=0;i<n;i++){
  f.box(x(i+.5),h(i+1)-.038,mid,step+.021,.076,front-back,tread,M.CONCRETE,63)
  if(l===2)f.box(x(i),h(i+1)-.029,mid,.041,.056,front-back-.069,steel,M.METAL,31)
 }
 f.box((end+b)/2,top-.106,mid,b-end,.212,front-back,stone,M.CONCRETE)
 f.box((end+b)/2,top*.5,mid-.174,b-end-.103,top-.038,front-back-.494,0xd5c199,M.STUCCO,13)
 f.box(b+1.401,1.107,mid+.016,2.79,2.104,1.004,0xb69d79,M.STUCCO,13)
 arch(f,l,b,a,7,top,y,back,front)
 arch(f,l,end,b-.008,3,top+.038,top+.038,back-.131,front+.131)
 if(!l)return
 rail(f,l,a,b,y,top)
 rail(f,l,b-.074,end,top,top)
 for(let h of [.103,1.051])f.pipe([end,top+h,front],[end,top+h,back],.03,steel,M.METAL,.03,6,false)
 f.pipe([end,top,back+.024],[end,top+2.678,back+.024],.035,steel,M.METAL,.035,6,false)
 if(l===2)for(let i=1;i<11;i++)f.pole(end,back+i*(front-back)/11,top+.109,.936,.013,steel,M.METAL,.013,4,false)
 const p=f.sub(-18.296,back+.095,0,top-.142)
 service(p,l,0,.078,0x624541,1.214,2.273)
 pane(p,l,0,1.644,.129,.811,1.127,aluminum,0x38454b)
 p.box(1.075,1.737,.061,.374,.191,.074,ink,M.METAL,31)
 sign(p,1.075,1.738,.104,.301,.116,'411',0xf9e4b6,'Sans',620,2)
 service(f,l,-18.455,39.746,0x7b634b,1.946)
}
