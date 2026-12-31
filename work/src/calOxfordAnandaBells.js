// All four sides of the bell tower are pierced. The three small bells
// over the main door sit deeper in openings in the face of the gable.
import {M,pi,cos,sin,tint} from './palette.js'
import {facet} from './willowApproachCraft.js'

export const ananda=f=>f.sub(-134.902,-231.749,1.81942524)
export const limestone=0xe8e1d3,white=0xf3ecdf,roofTile=0x9a6047
const deep=0x514740,iron=0x40342a,bronze=0xbc9457,sun=0xdabc77

// An opening is [centre, clear width, spring height, rise].
export function arcade(q,l,a,b,base,top,d,holes,c=limestone,ends=false){
 const n=l?14:8
 const pier=(x,X,mask)=>{
  if(X>x)q.box((x+X)/2,(base+top)/2,-d/2,X-x,top-base,d,c,M.STUCCO,mask)
 }
 let j=a
 for(const [x,w,y,h=w/2]of holes){
  pier(j,x-w/2,j===a&&!ends?7:15)
  const p=(k,z,t)=>q.p(x-w*.5*cos(k*pi/n),t?top:y+h*sin(k*pi/n),z)
  for(let i=0;i<n;i++){
   q.b.quad(p(i,0),p(i+1,0),p(i+1,0,true),p(i,0,true),c,M.STUCCO)
   q.b.quad(p(i+1,-d),p(i,-d),p(i,-d,true),p(i+1,-d,true),c,M.STUCCO)
   q.b.quad(p(i,-d),p(i+1,-d),p(i+1,0),p(i,0),tint(c,.823),M.STUCCO)
  }
  j=x+w/2
 }
 pier(j,b,ends?15:11)
}
function cast(q,l,x,y,z,r){
 const n=l?12:8
 q.pole(x,z,y,.164*r,r,bronze,M.METAL,.976*r,n,false)
 q.pole(x,z,y+.164*r,.21*r,.97*r,sun,M.METAL,.76*r,n,false)
 q.pole(x,z,y+.374*r,.954*r,.76*r,bronze,M.METAL,.61*r,n,false)
 q.pole(x,z,y+1.328*r,.278*r,.61*r,sun,M.METAL,.331*r,n,'end')
 q.pole(x,z,y+1.537*r,.642*r,.164*r,iron,M.METAL,.171*r,n,false)
 q.pole(x,z,y+.129*r,.041*r,.843*r,0x6d4c2b,M.METAL,.813*r,n,'start')
 if(l){
  q.pole(x,z,y-.237*r,.371*r,.081*r,iron,M.METAL,.083*r,6,false)
  q.ball(x,y-.19*r,z,.156*r,bronze,M.METAL,.217*r,.158*r,6)
  q.pole(x,z,y+.551*r,.062*r,.765*r,sun,M.METAL,.758*r,10,false)
 }
}
export function treble(q,l){
 const openings=[[-1.387,.826,6.257],[0,1.067,6.668],[1.387,.826,6.257]]
 arcade(q,l,-2.243,2.243,5.351,7.351,.721,openings)
 for(const [x,w]of openings){
  const r=w*.304
  q.box(x,5.672+2.058*r,-.386,w+.074,.124,.139,iron,M.PLANK,51)
  cast(q,l,x,5.672,-.389,r)
 }
 q.front(0,6.351,-.744,4.624,2.051,0x584a3d,M.STUCCO)
}
export function embrasure(q,x,y,z,w,h,d,c=limestone){
 const p=(a,b,v)=>q.p(x+a*(w*.5+v*.156),y+b*(h*.5+v*.149),z+d*v)
 const edge=[[-1,-1],[-1,1],[1,1],[1,-1],[-1,-1]]
 for(let i=0;i<4;i++){
  const a=edge[i],b=edge[i+1]
  q.b.quad(p(...b,0),p(...b,1),p(...a,1),p(...a,0),i===3?white:c,M.STUCCO)
 }
 q.front(x,y,z,w+.01,h+.01,0x483329,M.WINDOW)
 if(w>.52)q.box(x,y,z+.013,.055,h,.036,iron,M.PLANK,29)
}
function finial(q,l){
 const x=0,y=15.776,r=.379,n=l?20:10
 q.pole(x,0,15.103,.914,.053,iron,M.METAL,.054,7)
 const p=a=>[r*cos(a),y+r*sin(a),0]
 for(let i=0;i<n;i++)q.pipe(p(i*2*pi/n),p((i+1)*2*pi/n),.037,deep,M.METAL,.037,5,false)
 if(!l)return
 for(let i=0;i<6;i++)q.pipe([0,y,0],p(pi*i/3),.022,bronze,M.METAL,.021,5,false)
 q.disk(0,y,.046,.079,.079,sun,M.METAL,8)
}
function cap(q,l){
 const s=2.524,y=12.988,H=15.279
 for(let i=0;i<4;i++){
  const f=q.sub(0,0,i*pi/2)
  facet(f,[-s,s,s,s,0,0],(u,v)=>H+(y-H)*v/s,roofTile,M.FRENCH_TILE,.127,white)
  f.beam([-s,y-.072,s],[s,y-.072,s],.152,.145,limestone,M.PLANK)
  f.pipe([0,H+.027,0],[s,y,s],.119,0xa26750,M.FRENCH_TILE,.141,7,'end')
 }
 q.box(0,12.928,0,4.893,.107,4.893,limestone,M.STUCCO,31)
 q.box(0,12.762,0,4.899,.24,4.899,white,M.STUCCO)
 q.box(0,12.562,0,4.645,.202,4.645,limestone,M.STUCCO,15)
 finial(q,l)
}
export function tower(q,l){
 const f=q.sub(2.537,-2.337)
 f.box(0,3.391,0,4.529,6.755,4.529,limestone,M.STUCCO,15)
 f.box(0,8.906,0,4.529,.633,4.529,limestone,M.STUCCO,15)
 f.box(0,9.481,0,4.744,.204,4.744,white,M.STUCCO)
 f.box(0,9.303,0,4.603,.17,4.603,limestone,M.STUCCO,15)
 const s=2.171,d=.373
 for(let j=0;j<4;j++){
  const a=f.sub(0,0,j*pi/2),b=a.sub(0,s)
  // The belfry wall between corner piers stops at their inside faces.
  arcade(b,l,-s+d,s-d,9.552,12.487,d,[[-.797,1.056,11.226],[.797,1.056,11.226]])
  a.box(s-d/2,11.023,s-d/2,d,2.938,d,limestone,M.STUCCO,5)
  for(let x of [-.797,.797]){
   b.box(x,10.919,-.494,1.326,.181,.194,iron,M.PLANK)
   cast(b,l,x,10.082,-.524,.412)
  }
  const v=a.sub(0,2.2645)
  if(j===1)v.front(0,7.679,0,4.529,1.821,limestone,M.STUCCO)
  else{
   for(let k of [-1,1])v.front(k*1.38725,7.679,0,1.7545,1.821,limestone,M.STUCCO)
   embrasure(v,0,7.679,-.313,.708,1.523,.313)
  }
  if(l)for(let x of [-1.545,0,1.545]){
   b.box(x,11.091,.038,x===0?.53:.395,.075,.108,white,M.STUCCO)
  }
 }
 cap(f,l)
}
