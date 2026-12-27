import {M,pi,min,max,abs,tint,rng,round} from './palette.js'
import {macFloor} from './macArthurPlan.js'
export const batten=0x956e61,brown=0xa47d70,post=0xf2e6ce,cream=0xe3d5bd,seam=0x6a5146,white=0xf7edd9
export const brass=0xd4a456,iron=0x302d32,cinder=0x31252b,navy=0x293140,gold=0xe4b667
export const cherry=0x713923,hearth=0x91492f,glass=0x6aff27
// Battens are real 35 mm cover strips, interrupted by the door and
// casement openings. The broad panels are slightly different colours.
export function field(q,a,b,y,Y,open,l,col=brown,inside=cream){
 let u=a
 const clear=(x,X,y,Y)=>{
  if(X-x<.006||Y-y<.002)return
  q.box((x+X)/2,(y+Y)/2,-.068,X-x,Y-y,.136,col,M.PLANK,61)
  q.sub(0,-.137,pi).front(-(x+X)/2,(y+Y)/2,0,X-x,Y-y,inside,M.PLANK)
 }
 for(let [x,w,lo,hi] of open){
  clear(u,x-w/2,y,Y)
  clear(x-w/2,x+w/2,y,lo)
  clear(x-w/2,x+w/2,hi,Y)
  u=x+w/2
 }
 clear(u,b,y,Y)
 const R=rng(round((q.z+q.x)*67)+1379),n=round((b-a)/.307)
 for(let i=0;i<n;i++){
  const span=(b-a)/n,x=a+(i+.5)*span
  const slat=(lo,hi)=>{
   if(hi-lo<.031)return
   if(l>1)q.front(x,(lo+hi)/2,.002,span-.028,hi-lo,tint(col,R.b(.965,1.039)),M.PLANK)
  }
  const line=(lo,hi)=>{
   if(hi-lo<.054)return
   q.box(x+span*.5,(lo+hi)/2,.016,.038,hi-lo,.035,tint(batten,R.b(1.015,1.117)),M.PLANK,l?29:1)
   if(l>1)q.front(x+span*.5-.025,(lo+hi)/2,.003,.011,hi-lo,seam)
  }
  const fill=(left,right,make)=>{
   let last=y
   for(let [p,w,lo,hi] of open)if(p-w/2<right+.009&&p+w/2>left-.009){
    if(lo>last)make(last,lo)
    last=max(hi,last)
   }
   make(last,Y)
  }
  fill(x-span*.49,x+span*.49,slat)
  if(i<n-1)fill(x+span*.5-.021,x+span*.5+.021,line)
 }
}
// Recessed glass, paired stiles and true divided lights both inside
// and out, including the paired attic sashes under the front gables.
export function sash(q,x,w,y,Y,l,n=4,r=4,panel=.0,shade=glass){
 const H=Y-y,h=H-panel,cy=y+panel+h/2
 const frame=.083,d=.061
 const sill=y+panel
 if(l>0)q.front(x,cy,-.038,w,h,shade,78)
 else q.front(x,cy,-.038,w,h,0x776766,M.GLASS)
 for(let s of [-1,1]){
  q.box(x+s*(w*.5+.012),(y+Y)/2,-.046,.103,H+.124,.238,post)
  if(l)q.box(x+s*(w*.5-.069),(Y+sill)/2,-.033,.056,h-.034,.109,cream)
 }
 q.box(x,Y+.026,-.046,w+.192,.112,.222,post)
 q.box(x,sill+.012,-.033,w+.182,.071,.302,post)
 if(l>1){
  q.box(x,Y-.039,-.031,w-.068,.036,.144,cream)
  q.box(x,sill-.034,.063,w+.126,.036,.067,cream)
  q.box(x,Y+.081,.063,w+.223,.019,.049,white)
 }
 if(panel){
  q.box(x,y+panel*.5,-.06,w-.025,panel,.164,cream,M.PLANK)
  q.box(x,y+.059,-.047,w+.145,.118,.211,post)
  const m=max(2,round(w/.243))
  for(let j=1;j<m;j++)q.box(x-w/2+w*j/m,y+panel/2,.031,l?.023:.018,panel-.133,.023,post)
 }
 const step=(w-2*frame)/n
 for(let j=1;j<n;j++){
  if(!l&&j!==n/2)continue
  const a=x+(j-n/2)*step,W=j===n/2&&n>2?.068:.029
  q.box(a,cy,-.035,W,h-.048,W+d,post)
  if(l===2&&W>.04)q.box(a,cy,.035,.009,h-.078,.011,cream)
 }
 for(let j=1;j<r;j++){
  if(!l&&j!==r/2)continue
  q.box(x,sill+h*j/r,-.035,w-.1,.033,.078,post)
 }
}
// Front and return bronze lanterns with a recessed frosted face.
export function pendant(q,x,y,z,l,s=1){
 const t=q.sub(x,z,0,y),w=.202*s,h=.292*s
 t.box(0,0,.061*s,w*.814,h*.768,.088*s,iron,M.METAL)
 t.box(0,.201*s,.076*s,.036*s,.07*s,.159*s,iron,M.METAL)
 t.box(0,0,.154*s,w,h,.165*s,0xffc169,M.GLOW)
 for(let d of [-1,1]){
  t.box(0,d*h/2,.157*s,w+.044,.023,.199*s,iron,M.METAL)
  t.box(w*d/2,0,.237*s,.014,h,.018,iron)
  if(l){
   t.box(w*d/2,0,.062*s,.014,h,.018,iron)
   if(d===1)t.box(0,.06*s,.155*s,w+.019,.018,.185*s,iron)
  }
 }
 if(l>1){
  t.pole(0,.154*s,h/2,.044*s,.114*s,iron,M.METAL,.047*s,4)
  t.ball(0,.204*s,.153*s,.024,brass,M.METAL,.022,.024,6)
  t.box(0,.101*s,.241*s,.013,.074*s,.014,iron)
 }
}

