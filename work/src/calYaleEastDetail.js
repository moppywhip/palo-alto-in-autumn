import {M,pi} from './palette.js'
import {ring,span,square} from './willowApproachCraft.js'
import {pic,textFit} from './atlas.js'
import {bollard} from './calAshPlan.js'

// El Camino bends slightly at Cambridge. Keep all west faces on their
// individual surveys. The remaining walls run straight back to the alley.
export function envelope(f,points,h,c,m=M.STUCCO,roof=0x938e80,b=.022,openEdge=-1){
 const [x,z,X,Z]=points
 for(let i=2;i<points.length;i+=2){
  if(i===openEdge)continue
  const j=(i+2)%points.length
  const q=span(f,points[i],points[i+1],points[j],points[j+1])
  q.front(0,(h+b)/2,0,q.len,h-b,c,m)
 }
 if(roof)f.b.poly([ring(f,points)],h,roof,M.ROOF)
 return span(f,x,z,X,Z)
}
export const outlineFace=(f,p)=>span(f,...p.slice(0,4))
export function kerb(f,l,x,z,X,Z,col=0xb95343){
 const q=span(f,x,z,X,Z)
 q.flat(0,.144,.079,q.len,.139,col,M.MATTE)
 if(l)for(let j=1;j<q.len/2.237;j++)
  q.flat(j*2.237-q.len/2,.147,.079,.018,.142,0x7e6152,M.MATTE)
}
export function sidewalkPanel(p,q,x,X,z,Z,y=.147,c=0xbdb6aa,m=M.CONCRETE){
 p.put(q,square((x+X)/2,(z+Z)/2,X-x,Z-z),y,c,m)
}
const silver=0xb6b6ac,dull=0x929389,grey=0x656964,paper=0xf7f3e7
export function parkingPole(f,l,g,x,z,a=-pi*.5,light=false){
 if(g)return bollard(g,f,x,z,light?.106:.051)
 const q=f.sub(x,z,a,.136)
 const r=light?.096:.038
 q.pole(0,0,-.023,light?8.358:2.686,r,silver,M.METAL,light?.063:r,l?9:6)
 if(light){
  const v=f.sub(x,z,pi,.139)
  v.pipe([0,8.148,0],[1.711,9.46,0],.054,silver,M.METAL,.045,6,false)
  v.pipe([1.698,9.45,0],[3.273,9.699,0],.046,silver,M.METAL,.042,6,false)
  v.box(3.301,9.665,0,.617,.127,.242,dull,M.METAL)
  v.box(3.376,9.592,0,.424,.051,.193,0xffefcb,M.GLOW,47)
  v.pole(0,0,0,.106,.162,dull,M.METAL,.143,9)
 }
 q.box(0,2.399,r+.024,.349,.512,.041,paper,M.METAL)
 if(!l)return
 const plate=pic('El Camino parking hours',91,126,(ctx,w,h)=>{
  ctx.fillStyle='#f6f2e8';ctx.fillRect(0,0,w,h)
  ctx.strokeStyle='#a3312e';ctx.lineWidth=3;ctx.strokeRect(3,3,w-6,h-6)
  for(let [s,y,t]of [['NO',25,31],['PARKING',57,25],['ANY',88,21],['TIME',108,21]])
   textFit(ctx,s,w/2,y,81,t,'Narrow',740,'#952e2e')
 })
 q.front(0,2.399,r+.049,.328,.491,paper,M.SIGN,plate)
 for(let h of [2.203,2.573])q.pole(0,0,h,.04,r+.012,grey,M.METAL,r+.012,6,false)
}
export function aggregateBin(f,l,g,x,z){
 if(g)return bollard(g,f,x,z,.302)
 const q=f.sub(x,z,pi*.5,.139),n=l?13:8
 q.pole(0,0,0,.756,.292,0xb3a18a,M.PEBBLE,.314,n,'end')
 q.pole(0,0,.744,.092,.324,0xc5b094,M.AGGREGATE,.303,n,'end')
 q.pole(0,0,.837,.078,.281,paper,M.MATTE,.276,n,'end')
 q.pole(0,0,.906,.113,.266,0xe6e2d9,M.MATTE,.191,n,'end')
 q.pole(0,0,1.019,.044,.186,0xdedfd6,M.MATTE,.123,n,'end')
 if(l)for(let side of [-1,1])q.sub(0,0,side*pi/2).front(0,.92,.271,.228,.149,0x443e36,M.MATTE)
}
