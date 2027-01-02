// Tabletop objects are made in millimetres. Keep the actor local until
// upload so a fork tine carries the same precision in both dining rooms.
import {M,TAU,sin,cos,tint} from './palette.js'
import {Frame,sub,normal} from './mesh.js'
import {tumbler} from './waterGlass.js'
// Baked bread, toasted crumb, fruit, greenery, glaze and griddle marks.
// The Metal surface pass reads these signed bytes as unsigned values.
export const brioche=-126,toast=-125,gloss=-124,herb=-123,china=-122,char=-121,dough=-120,linen=-119,sugared=-118
export function surface(f,N,H,fn,m,closed=true,reverse=false){
 const b=f.b,width=closed?N:N+1,rows=[],at=b.vi
 b.space((H+1)*width,N*H*6)
 for(let j=0;j<=H;j++){
  const line=[]
  for(let k=0;k<width;k++){
   const [x,y,z,c,o=1]=fn(k/N,j/H,j,k)
   line.push([f.p(x,y,z),c,o])
  }
  rows.push(line)
 }
 for(let j=0;j<=H;j++)for(let k=0;k<width;k++){
  const a=rows[j],left=k===0?(closed?N-1:0):k-1,right=(k+1===width?(closed?0:k):k+1)
  const u=sub(a[right][0],a[left][0]),v=sub(rows[j===H?j:j+1][k][0],rows[j?j-1:0][k][0])
  const n=reverse?normal(u,v):normal(v,u)
  // A shared projection in metres carries pores and glaze continuously
  // across each ring, including the angular seam. The food surface pass
  // can then filter its sub-millimetre grain using screen derivatives.
  const [p,c,o]=a[k],food=(m>=brioche&&m<=sugared)||m===-82||m===-81
  const i=b.vert(p,n,c,m,food?p[0]+.423*p[1]:0,food?p[2]+.677*p[1]:0,o)
  if(k===N||j===H)continue
  const l=at+j*width+(k+1)%width
  if(reverse){b.idx(i,l,i+width);b.idx(l,l+width,i+width)}
  else{b.idx(i,i+width,l);b.idx(l,i+width,l+width)}
 }
}
export function lathe(f,profile,c,m=china,n=28,warp){
 surface(f,n,profile.length-1,(u,t,j,k)=>{
  const a=TAU*u,[r,y,w=c,o=1]=profile[j]
  if(warp)return warp(a,r,y,w,o,j,k)
  return [cos(a)*r,y,sin(a)*r,w,o]
 },m)
}
export function dish(f,r,green,l,contact){
 const ivory=green?0xeae4cd:0xf8f3e7
 const rim=green?0x456b62:0xae916b
 const profile=[[.1,2.7],[r*.556,2.5],[r*.561,.25],[r*.6,.25],[r*.616,2.4],[r*.73,4.4],
   [r*.829,7.3],[r-8,17.5],[r-3,18.83],[r,20.48,rim],[r-.53,22.15,rim],[r-2,22.82,ivory],[r-6,22.5],
   [r-11,21.23],[r*.84,14.23],[r*.77,11.74],[r*.72,10.67],[r*.615,10.12],[r*.51,10,ivory,.841],[.03,10,ivory,.751]]
 // For food whose footprint is off-centre, sample the shadow inside the
 // flat part of the dish too. The tint rides with it through the handoff.
 if(contact){
  const count=[3,8,17][l]
  profile.splice(-1,0,...Array.from({length:count-1},(_,i)=>[r*.51*(count-1-i)/count,10,ivory,.854]))
 }
 lathe(f,profile,ivory,china,[24,48,96][l],contact?((a,s,y,c,o,j)=>{
  const x=s*cos(a),z=s*sin(a)
  return [x,y,z,c,j<=11?o:o*contact(x,z)]
 }):undefined)
 if(green&&l>0)lathe(f,[[r-7.91,22.24],[r-8.92,22.03]],0x5d8271,china,l===2?96:48)
 return f.sub(0,0,0,10.2)
}
// Bake a millimetre-scale piece into a table in the city batch. Apply
// rotation before translation to preserve fork tips and narrow rims.
export function atTable(f,draw,scale=.001){
 const b=f.b,first=b.vi
 draw(new Frame(b,0,0,f.a))
 for(let j=first;j<b.vi;j++){
  const i=5*j,x=b.v[i]*scale,y=b.v[i+1]*scale,z=b.v[i+2]*scale
  b.v[i]=f.x+x;b.v[i+1]=f.y+y;b.v[i+2]=f.z+z
  b.v[i+3]=x+.541*y;b.v[i+4]=z+.317*y
 }
}
export function cutlery(f,knife,gold,l){
 const silver=gold?0xc4a472:0xc2c6c5,steel=gold?0xe3c28b:0xe8e6de
 const shaft=knife?[[99,1,2.55],[98,6,3],[96,8,3.25],[74,8.81,4.52],[39,7.3,4.84],[1,6.42,5.24],[-17,6.8,4.86]]:
  [[96,1,2.51],[94,6,2.81],[89,8.16,3.12],[64,7.65,3.82],[33,5.67,4.49],[-5,3.84,6.14],[-38,3.91,9.28],[-52,10.8,9.65],[-61,11.4,8.15]]
 surface(f,l?12:6,shaft.length-1,(u,t,j)=>{
  const [z,r,h]=shaft[j]
  return [r*cos(TAU*u),h+(knife?2.39:1.78)*sin(TAU*u),z,cos(TAU*u)<-.35?steel:silver]
 },M.CHROME)
 if(knife){
  // Slightly curved blade and the rounded tip of a table knife.
  const edge=[[-16,6.91],[-35,8.12],[-92,8.15],[-104,7.72],[-111,6.94],[-116,5.1],[-119,.73]]
  surface(f,8,edge.length-1,(u,t,j)=>{
   const [z,w]=edge[j]
   return [-1.33+w*cos(TAU*u),4.31+1.21*sin(TAU*u),z,cos(TAU*u)<-.33?steel:silver]
  },M.CHROME)
  if(l===2)for(let j=0;j<23;j++)f.box(-9.4,4.74,-54-j*2.065,.716,.433,.87,0x94794b,M.METAL)
 }else for(let d of [-1.5,-.5,.5,1.5]){
  let x=d*6.04,y=7.67
  for(let j=0;j<4;j++){
   const h=[6.27,6.21,6.67,7.33][j],X=x*.975,z=-60.7-j*9.343
   f.pipe([x,y,z],[X,h,z-9.343],1.735-j*.218,j===3?steel:silver,M.CHROME,j===3?.49:1.57-j*.178,l?7:4)
   x=X;y=h
  }
 }
}
export function setting(f,wild,l){
 const cloth=wild?0xfffcf0:0xf7eee0
 const q=f.sub(-208,21,-.049)
 // Folded linen with a doubled hem and two contrasting woven stripes.
 const wrap=(u,t)=>{
  const x=u*75-37.5,y=5+1.55*sin(u*9+t*2)+.73*sin(21*u+t)+.82*sin(9.2*t-u)
  return [x+2.6*cos(t*4),y+.49*cos(7.5*u-3*t),t*214-107+3*sin(u*4)]
 }
 surface(q,l?18:5,l?18:4,(u,t)=>[...wrap(u,t),cloth],linen,false)
 for(let k=0;k<2;k++)q.box(0,1.47+k*1.18,0,74,1.86,211,tint(cloth,.897+k*.056),linen)
 for(let j of [0,1])surface(q,16,1,(u,t)=>{
  const a=wrap(u,.879+j*.027+t*(j?.008:.018));a[1]+=.38
  return [...a,wild?0xddc9a9:0x61686b]
 },linen,false)
 cutlery(q.sub(5,-3,-.024,6.94),false,false,l)
 cutlery(f.sub(193,19,.013),true,false,l)
 tumbler(f.sub(223,-136),l,wild,1)
}
