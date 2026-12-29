// Standard glazed assemblies used in the shallow retail units. Tenant
// modules select pier widths, lights, sill height and door placement.
// Individual sign artwork and window merchandising are added in situ.
import {M,pi,rng,tint,cos,sin,TAU} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {milk,brass,black,chrome,glow,wall,rail,openPair,letters} from './shopfront.js'
import {address,casement,roomShell,entryPair} from './lease.js'
import {panel,sconce} from './fabric.js'
import {runway,casework,globe} from './retail.js'
import {leafPot} from './salon.js'
import {ring} from './salon.js'
export function portal(q,l,u,H,c,m,metal,h=3.114,leg=.241,n=1,sill=.163,bar=0,z=-.109,kick=true,beam=.904){
 const {w,entry:x,width:a}=u,A=x-a*.5,B=x+a*.5
 const t=Math.min(leg,.636*Math.min(A,w-B))
 for(let [v,V]of [[0,t],[w-t,w]]){
  wall(q,v,V,0,h,c,m,.301,.033)
  if(kick)wall(q,v,V,0,.297,tint(c,.806),m,.319,.046)
 }
 for(let [v,V]of [[t,A],[B,w-t]]){
  casement(q,l,v,V,sill,h,n,metal,z,.123,bar,.308,n>2?.047:.059)
  if(sill>.051)wall(q,v,V,0,sill,c,m,.242,.016)
  rail(q,v,V,sill,.191,.064,metal,z+.018)
 }
 entryPair(q,l,u,h,metal,z-.051,metal,kick,Math.min(2.66,h-.035))
 panel(q,l,0,w,h,H,c,m,beam>0?Math.max(2.115,w/3):0,.041,.251)
 if(beam>0)rail(q,0,w,h+.056,.348,.131,metal,-.041)
 if(beam>.001&&H-h>beam+.157)rail(q,.008,w-.008,h+beam,.273,.058,tint(c,.873),-.047,m)
 if(l)address(q,l,x,h-.221,z+.065,Math.min(.632,a*.387),u.number,metal<0x818181?milk:black)
}
export function boxSign(q,l,x,y,z,w,h,str,ink,stock,serif=false){
 q.box(x,y,z,w,h,.129,stock,M.METAL)
 for(let s of [-1,1])q.box(x,y+s*(h*.5-.023),z+.017,w+.014,.028,.143,tint(stock,.71),M.METAL)
 sign(q,x,y,z+.077,w*.89,h*.593,str,ink,serif?'Serif':'Sans',serif?512:722,4,true,true)
}
export function blade(q,l,x,y,r,stock,str,ink,deep=.745){
 q.box(x,y+r+.13,deep*.58,.068,.064,deep+.196,0x393838,M.METAL)
 q.box(x,y+.008,deep*.474,.051,.048,deep*.886,0x393838,M.METAL)
 for(let s of [-1,1]){
  const t=q.sub(x+s*.055,deep,-s*pi/2)
  t.disk(0,y,0,r,r,stock,M.METAL,l?21:10)
  if(l){
   ring(t,0,y,.012,r*.913,ink,M.METAL,.012,18)
   sign(t,0,y,.029,r*1.742,r*.777,str,ink,'Sans',750,2)
  }
 }
 if(l)for(let j=0;j<14;j++){
  let a=j*TAU/14,b=(j+1)*TAU/14,t=q.sub(x,deep,pi*.5)
  t.beam([r*cos(a),y+r*sin(a),0],[r*cos(b),y+r*sin(b),0],.045,.118,stock,M.METAL)
 }
}
export function litShop(q,l,u,H,c=0xf5eee6,m=M.STUCCO,trim=black,lights=2,flags=15,base=null){
 roomShell(q,u,H,c,m,flags,base)
 if(!l)return
 const {w,d}=u
 for(let j=0;j<lights;j++){
  let x=(j+.5)*w/lights
  runway(q,l,x,-.626,x,.828-d,H-.202,Math.round(d*.586),trim)
 }
}
export function beams(q,w,z,h,b,stone,metal){
 for(let s of [-1,1]){
  const x=s<0?.146:w-.146
  q.box(x,h*.493,z,.266,h,.311,stone,M.STUCCO)
  q.box(x,.17,z,.321,.341,.369,metal,M.METAL)
 }
 q.box(w*.5,h-b*.5,z,w-.291,b,.309,stone,M.STUCCO)
 q.box(w*.5,h-b-.043,z,w-.291,.037,.333,metal,M.METAL)
}
export function rowLamps(u,xs,from=-2.781,to=u.d-1.984,pitch=4.667,r=3.514,power=.878){
 let n=Math.max(2,Math.ceil((to+from)/pitch)+1),out=[]
 for(let x of xs)for(let i=0;i<n;i++)out.push([x,from-i*(from+to)/(n-1),r,power])
 return out
}
export function awning(q,l,x,w,y,depth,c,lettering='',ink=milk,trim=black){
 const a=-w*.5,b=w*.5
 let f=q.sub(x,0,0,y),r=.429*depth
 const pts=[[a,r,0],[b,r,0],[b,0,depth],[a,0,depth]]
 f.b.quad(...pts.map(p=>f.p(...p)),c,M.FABRIC)
 f.b.quad(...pts.slice().reverse().map(([X,Y,Z])=>f.p(X,Y-.026,Z)),tint(c,.771),M.FABRIC)
 f.box(0,-.088,depth,w,.201,.043,c,M.FABRIC)
 if(lettering)sign(f,0,-.088,depth+.029,w*.718,.151,lettering,ink,'Sans',619,5)
 if(!l)return
 for(let X of [a,b]){
  f.beam([X,r,.011],[X,.009,depth],.045,.04,trim,M.METAL)
  f.pipe([X,-.157,.011],[X,-.113,depth],.014,trim,M.METAL,.014,5)
 }
}
