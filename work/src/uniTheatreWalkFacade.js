// Fluted white piers, Greek fret, perforated stucco screens and the
// central stonework. The front parapet stands above the lower lobby roof.
import {M,pi,TAU,sin,cos,tint} from './palette.js'
import {T} from './mesh.js'
import {stageWall} from './uniTheatreWalkPlan.js'

const stucco=0xefece4,stone=0xe2dcd2,white=0xfaf7ed,shade=0xbeb6ab
const sides=[-1,1],m=M.STUCCO,S=M.LIMESTONE

function fret(q,l,w,y){
 q.box(0,y,.234,w,.374,.176,stone,m,61)
 if(!l)return
 const a=[[-.471,.14],[-.471,-.114],[-.197,-.114],[-.197,.052],[-.364,.052],[-.364,-.028]]
 for(let j=-1;j<=1;j++){
  const p=q.sub(j*w/3,.316)
  const t=a.map(([u,h])=>[(u+.348)*w*2.162/3,y+h,0])
  for(let i=1;i<t.length;i++)p.beam(t[i-1],t[i],.032,.036,white,S)
 }
 for(let s of sides)q.box(0,y+s*.145,.317,w,.034,.042,white,S)
}

function pier(q,l,w,b,t,n,inner=false){
 q.box(0,(b+t)/2,.086,w,t-b,.331,stucco,m)
 const low=inner?b:.718,high=t-.496
 const dx=(w-.139)/n
 if(!inner){
  q.box(0,.256,.136,w+.047,.623,.458,stone,S)
  q.box(0,.598,.157,w+.065,.051,.488,white,S)
  q.box(0,.66,.135,w+.046,.084,.432,stucco,S)
 }
 if(l){
  const N=l===2?9:5
  for(let i=0;i<n;i++){
   const a=q.sub((i+.5-n/2)*dx,.254)
   const p=(j,y)=>{
    const v=j*pi/N
    return a.p(-dx*.422*cos(v),y,.037*(1-sin(v)))
   }
   for(let j=1;j<=N;j++){
    a.b.quad(p(j-1,low),p(j,low),p(j,high),p(j-1,high),tint(stone,1.037-.13*sin((j-.5)*pi/N)),m)
   }
   a.box(-dx*.463,(high+low)*.5,.022,dx*.081,high-low,.037,white,S,29)
  }
 }
 q.box(0,high,.182,w+.046,.077,.311,white,S)
 if(inner){
  for(let i=-1;i<=1;i++){
   q.disk(i*.203,high+.224,.344,.143,.139,stone,S,19)
   q.ring(i*.203,high+.224,.351,.063,.063,.027,white,S,18,0,TAU)
   if(l)q.ring(i*.203,high+.224,.356,.038,.038,.016,shade,S,18,0,TAU)
  }
 }else fret(q,l,w,high+.199)
 for(let [dy,h,W,d,col]of [[-.104,.079,.036,.357,stone],[-.038,.057,.077,.412,white],[.024,.079,.048,.351,stucco]]){
  q.box(0,t+dy,.155,w+W,h,d,col,S)
 }
}

// A single fan-shaped void cut into a face of cast plaster. The little
// reveals catch light on one side and expose the darker wall behind.
const rim=Array.from({length:10},(_,j)=>new T.Vector2(.424*cos(j*pi/9),.021+.406*sin(j*pi/9)))
rim.push(new T.Vector2(0,-.418))
const square=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([x,y])=>new T.Vector2(x,y))
const faces=T.ShapeUtils.triangulateShape(square,[rim]),points=square.concat(rim)
function screen(q,l,w,h){
 q.box(0,0,.056,w+.085,h+.072,.116,0x89847b,m,61)
 const dh=h/6,dw=w/5
 if(!l){
  q.front(0,0,.16,w,h,stone,M.FENCE,[0,0,.437,.423])
  return
 }
 for(let j=0;j<6;j++){
  const n=j%2?4:5,y=dh*(j-2.5)
  for(let i=0;i<n;i++){
   const x=(i-(n-1)*.5)*dw
   const p=(i,z=.242)=>q.p(x+points[i].x*dw,y+points[i].y*dh,z)
   for(let [a,b,c]of faces)q.b.tri(p(a),p(b),p(c),stucco,m,[-q.v,0,q.u])
   for(let a=4;a<points.length;a++){
    const b=a===points.length-1?4:a+1
    q.b.quad(p(a),p(b),p(b,.108),p(a,.108),stone,m)
   }
  }
  if(j%2)for(let s of sides)q.front(s*(w/2-dw/4),y,.242,dw/2,dh,stucco,m)
 }
 for(let s of sides){
  q.box(0,s*h*.5,.191,w+.067,.077,.177,white,S,61)
  q.box(s*w*.5,0,.187,.041,h,.153,white,S,61)
 }
}

function crown(f,l){
 const n=l?32:10
 const profile=i=>{
  const u=i*2/n-1
  return [1.281*u,10.624+.336*cos(pi*u)+.068*cos(3*pi*u)]
 }
 for(let i=1;i<=n;i++){
  const [x,y]=profile(i-1),[X,Y]=profile(i)
  const p=(x,y,z)=>f.p(x,y,z)
  f.b.quad(p(x,9.341,.211),p(X,9.341,.211),p(X,Y,.211),p(x,y,.211),stucco,m)
  f.b.quad(p(X,9.341,-.189),p(x,9.341,-.189),p(x,y,-.189),p(X,Y,-.189),stone,m)
  f.b.quad(p(x,y,.211),p(X,Y,.211),p(X,Y,-.189),p(x,y,-.189),white,S)
  f.beam([x,y,.239],[X,Y,.239],.096,.137,white,S)
 }
 const y=10.12
 f.disk(0,y,.265,.571,.571,shade,S,30)
 for(let [r,d,z,c]of [[.503,.081,.292,white],[.482,.028,.316,stone],[.416,.05,.344,white],[.389,.022,.359,shade]]){
  f.ring(0,y,z,r,r,d,c,S,36,0,TAU)
 }
 f.disk(0,y,.337,.39,.39,stucco,S,32)
 if(l){
  for(let j=0;j<25;j++){
   const a=TAU*j/25,x=.495*cos(a),v=y+.495*sin(a)
   f.disk(x,v,.351,.028,.028,white,S,7)
  }
  for(let s of sides){
   const q=f.sub(s*.581,.267)
   for(let [x,h,r]of [[.035,10.544,.172],[.251,10.422,.117],[.006,9.929,.076]]){
    q.disk(s*x,h,.044,r,r,stone,S,16)
    q.ring(s*x,h,.062,r*.773,r*.773,r*.248,white,S,17,0,TAU)
    q.ring(s*x,h,.071,r*.287,r*.287,r*.189,white,S,14,0,TAU)
   }
  }
 }
}
function plasterFront(f,l){
 f.box(0,6.301,-.156,7.587,6.299,.355,stucco,m)
 for(let s of sides){
  pier(f.sub(s*3.389,.018),l,.827,0,9.926,4)
  screen(f.sub(s*2.102,0,0,8.476),l,1.682,1.726)
  pier(f.sub(s*.879,.017),l,.688,6.834,10.486,4,true)
  for(let i=0;i<5;i++){
   const x=s*(1.363+i*.331)
   f.box(x,9.516,-.002,.186,.317,.247,stucco,m)
  }
  f.box(s*2.037,9.371,.038,1.914,.115,.28,white,S)
 }
 f.box(0,3.182,.029,6.172,.162,.245,stucco,m)
 f.box(0,9.675,0,2.477,.598,.39,stucco,m)
 f.box(0,10.269,.041,2.548,.116,.524,white,S)
 crown(f,l)
}

function roof(f){
 // On the city returns the canopy sits at 3.5–6.8 m. The narrow
 // clerestory behind it rises toward the existing auditorium block.
 const p=(x,d,y)=>f.p(x,y,-d),r=3.774
 const sections=[[.148,7.22,7.563],[6.18,7.872,8.712],[13.82,8.041,8.692],[24.827,7.644,8.652]]
 for(let j=1;j<sections.length;j++){
  const [d,y,h]=sections[j-1],[D,Y,H]=sections[j]
  f.b.quad(p(-r,d,y),p(r,d,h),p(r,D,H),p(-r,D,Y),0x9e8f82,M.GRAVEL)
  for(let s of sides){
   const a=s<0?y:h,b=s<0?Y:H
   f.b.quad(p(s*r,d,6.241),p(s*r,D,6.241),p(s*r,D,b),p(s*r,d,a),stone,m)
   f.beam([r*s,a,-d],[r*s,b,-D],.129,.104,0xb3a79c,S)
  }
 }
 // Close both upper side returns of the recessed entrance. The lower
 // right wall remains open at the passage between the two addresses.
 for(let s of sides)f.box(s*3.756,5.161,-2.082,.077,4.123,4.272,stucco,m)
 const end=24.849
 f.box(0,6.458,-(end+30.667)/2,7.562,12.916,30.667-end,stone,m)
 f.box(0,12.918,-27.718,7.593,.122,5.952,shade,S)
 f.box(0,3.593,-(end+stageWall)/2,7.537,7.245,end-stageWall,stone,m)
}
export function facade(f,l){
 roof(f)
 plasterFront(f,l)
}
