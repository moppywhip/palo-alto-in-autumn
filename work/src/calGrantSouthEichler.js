// 425 and 455 Grant. The broad full-depth balconies on one axis are
// quite different from the steel Juliet rails and blank end piers on
// the other. Each slab is modelled separately around the open court.
import {M,pi,tint,rng} from './palette.js'
import {ring,perimeter} from './willowApproachCraft.js'
import {panel,edge,site,ventilator,sash} from './calBirchJoinery.js'
import {T} from './mesh.js'
import {cal} from './calBirchPlan.js'
import {at425,at455} from './calGrantSouthPlan.js'
import {yards} from './calGrantSouthCourts.js'

const stucco=0xd0b393,trim=0xbab09b,edgeMetal=0x625953,brown=0x54483d,iron=0x393530
const glass=[0x464b48,0x56594d,0x484949,0x4c524e,0x5b6262,0x606357]
const curtain=[0xb3a28c,0xb1a591,0x968975,0x938873,0xb1ae9d,0xa1907a]
function sliders(q,l,r,x,X,y,H,n,half){
 const u=(x+X)/2,w=X-x,h=H-y,b=half?.751:0
 panel(q,x,X,y,H,0,0xaa9170)
 for(let i=0;i<n;i++){
  const a=x+w*i/n,A=x+w*(i+1)/n,m=(a+A)/2
  const c=r.pick(glass),k=r.pick([0,0,.247,.893,.731,1]),shade=r.pick(curtain)
  panel(q,a+.024,A-.024,y+b+.036,H-.062,.017,c,M.WINDOW)
  if(k){
   const len=(A-a-.062)*k
   const left=i*2<n?a+.031:A-.031-len
   panel(q,left,left+len,y+b+.061,H-.091,.024,shade,M.BLINDS)
  }
  if(!l)continue
  q.box(a+.004,y+(h+b)/2,.038,.044,h-b,.058,trim,M.METAL,13)
  if(l===2&&i===1)q.box(a+.052,y+1.062,.097,.016,.193,.046,edgeMetal,M.METAL)
  if(half&&l===2)q.front(m,y+b+.039,.066,A-a,.045,trim,M.METAL)
 }
 if(l){
  q.box(X-.016,y+(h+b)/2,.032,.042,h-b,.041,trim,M.METAL,13)
  q.box(u,H-.046,.047,w,.083,.09,trim,M.METAL,33)
  q.box(u,y+b+.032,.039,w,.067,.103,0xaaa08a,M.METAL,17)
 }
}
function railing(q,l,x,X,y,z,d){
 const n=Math.ceil((X-x)/1.239),w=X-x
 q.box((x+X)/2,y+.961,z,w+.01,.041,.05,iron,M.METAL)
 q.front((x+X)/2,y+.076,z+.013,w,.024,brown,M.METAL)
 for(let i=0;i<=n;i++){
  const u=x+w*i/n
  q.box(u,y+.451,z,.034,.991,.037,brown,M.METAL,13)
  if(!l||i===n)continue
  const g=l===2?9:4
  for(let j=1;j<g;j++)q.front(u+w*j/(n*g),y+.501,z+.006,.013,.867,iron,M.METAL)
 }
 if(d>0)for(let a of [x,X])q.box(a,y+.955,z-d/2,.036,.029,d,iron,M.METAL,15)
}
function balcony(q,l,r,a,A,d,y,top,kind){
 const w=A-a,x=(a+A)/2
 const deep=kind==='loggia',open=kind==='deck'
 const floor=deep?0xc7ac90:edgeMetal
 const h=top-y,door=w<5.21
 q.box(x,y-.116,-d*.487,w,.231,d*1.075,floor,M.STUCCO,49)
 const n=door?1:Math.max(2,Math.round(w/5.867))
 const f=q.sub(0,-d)
 for(let i=0;i<n;i++){
  const b=a+w*i/n,B=a+w*(i+1)/n,v=B-b
  if(deep){
   const cut=b+v*.384
   sliders(f,l,r,b+.174,cut,y,top,2,true)
   sliders(f,l,r,cut+.213,B-.263,y,top,3,false)
   panel(f,b,b+.174,y,top,.004,stucco)
   panel(f,cut,cut+.213,y,top,.007,stucco)
   panel(f,B-.263,B,y,top,.007,stucco)
  }else sliders(f,l,r,b,B,y,top,v>4.02?4:3,false)
  if(i){
   q.box(b,y+h/2,-d*.481,.088,h,d*.931,0xb89d7f,M.STUCCO,13)
  }
 }
 if(deep){
  q.box(x,y+.346,-.039,w,.711,.149,stucco,M.STUCCO,17)
  q.box(x,y+.732,-.039,w+.013,.062,.156,brown,M.METAL,29)
 }else{
  railing(q,l,a+.052,A-.052,y,-.021,d-.057)
  if(open)q.box(a+.061,y+.349,-d*.51,.105,.724,d*.973,0xb28c6b,M.STUCCO,29)
 }
 if(!l)return
 const xx=a+.389+w*.127
 if(w>2.3&&r()<.534){
  const sign=r()<.5?-1:1,p=q.sub(x+sign*(w/2-.407),-.221,0,y)
  p.pole(0,0,-.011,.291,.091,0x88533a,M.MATTE,.146,8)
  p.pole(0,0,.232,.053,.154,0xc6926c,M.MATTE,.151,8)
  p.ball(0,.374,0,.195,0x49552d,M.SHRUB,.213,.179,l===2?6:4)
 }
 if((deep||open)&&l===2&&d>1.2){
  q.box(xx,y+.375,-.699,.562,.071,.497,brown,M.PLANK)
  for(let s of [-1,1])for(let t of [-1,1])q.box(xx+.227*s,y+.192,-.699+.182*t,.026,.407,.027,brown,M.METAL,13)
  q.box(xx,y+.606,-.911,.544,.452,.042,0x9e7753,M.PLANK)
 }
}
function face(q,l,id,j,w,base,H){
 const step=(H-base-.184)/3
 const a=-w/2,A=w/2,r=rng(id*289+j)
 const slabs=(x,X,depth,kind)=>{
  const dark=tint(stucco,.764),pad=.084
  panel(q,x,x+pad,base-.234,H-.178,0,stucco)
  panel(q,X-pad,X,base-.234,H-.178,0,stucco)
  x+=pad;X-=pad
  edge(q,x,0,x,-depth,base-.231,H-.178,dark)
  edge(q,X,-depth,X,0,base-.231,H-.178,dark)
  for(let k=0;k<3;k++)balcony(q,l,r,x,X,depth,base+step*k,base+step*(k+1)-.231,kind)
  q.box((x+X)/2,H-.197,-depth*.501,X-x,.031,depth,0x8b7662,M.PLANK,32)
 }
 const plain=(x,X,solid=false)=>{
  panel(q,x,X,solid?.106:base-.234,H,0,stucco)
  if(l)q.front((x+X)/2,H-.053,.008,X-x,.106,tint(stucco,.947),M.STUCCO)
 }
 if(j===4||j===14){
  const end=j===4?a+2.861:a
  if(j===4)panel(q,a,end,.121,H,-.386,0x4b4033)
  slabs(end,A,1.689,'loggia')
 }else if([2,6,12,16].includes(j)){
  const gap=w*.479
  if(j===6||j===16){
   plain(a,A-gap,true)
   slabs(A-gap,A,.674,'rail')
  }else{
   slabs(a,a+gap,.674,'rail')
   plain(a+gap,A,true)
  }
 }else if(j===9||j===19){
  const p=[a,a+w*.157,a+w*.338,a+w*.469,a+w*.641,a+w*.755,a+w*.891,A]
  for(let i=0;i<7;i++){
   if(i%2)plain(p[i],p[i+1])
   else if(i===0||i===6)slabs(p[i],p[i+1],1.785,'deck')
   else slabs(p[i],p[i+1],.531,'rail')
  }
 }else{
  plain(a,A,j===1||j===7||j===11||j===17)
  return
 }
 q.front(0,H-.098,.016,w,.196,edgeMetal,M.METAL)
}

function court(q,l,plan,base,H){
 const p=plan.court
 q.b.poly([ring(q,p)],base+.011,0xa3917c,M.CONCRETE)
 perimeter(q,p,(frame,j)=>{
  const a=frame.sub(0,0,pi),w=frame.len,h=(H-.173-base)/3
  const n=j%2?4:2,r=rng(plan.id+241*j)
  for(let k=0;k<3;k++){
   const y=base+k*h
   for(let i=0;i<n;i++){
    const x=w*(i/n-.5),X=x+w/n
    panel(a,x,x+.21,y,y+h,0,0xb69d82)
    sliders(a,l?1:0,r,x+.21,X,y,y+h,3,true)
   }
   a.box(0,y-.024,.341,j%2?w-1.493:w-.142,.146,.746,tint(stucco,.813),M.STUCCO,49)
   railing(a,0,-w*.445,w*.445,y+.077,.632,0)
  }
  panel(a,-w/2,w/2,H-.172,H+.011,0,edgeMetal,M.METAL)
 })
 // A single canopy in the court is visible in both the orthophoto
 // and high returns, through the open centre of the roof.
 const potted=q.sub(-4.912,.137,0,base)
 potted.box(0,.214,0,1.204,.437,1.374,0xa47551,M.STONE,31)
 potted.pole(0,0,.408,2.361,.097,0x634e3f,M.BARK,.062,7)
 potted.ball(.019,2.767,-.137,1.177,0x9f803d,M.RED,1.074,.927,7)
}
function well(q,l,p,H){
 const [u,v]=[5.713,(p.outer[9]+p.outer[11])/2],h=p.high
 q.box(u,(h+H)/2,-11.863,2.806,h-H+.138,4.731,0xc5aa86,M.STUCCO,31)
 q.box(u,h-.013,-11.863,2.857,.119,4.763,brown,M.METAL,31)
 ventilator(q,l,7.079,H,-5.806,1.572,1.765,p.id===43211?.861:1.026)
 const t=q.sub(u,v,pi)
 t.front(0,(h+1.53)/2,.091,2.693,h-1.608,0x352e28,M.FLUTED_METAL)
 const count=l?9:6
 for(let i=0;i<count;i++){
  const x=2.638*(i/(count-1)-.5)
  t.box(x,(h+1.54)/2,.206,.088,h-1.593,.299,i===0||i===count-1?stucco:edgeMetal,M.METAL,29)
 }
 sash(t.sub(0,.173),l,[-1.159,-.799,.149,1.128],{sill:.689,head:1.895,doors:[1],frame:iron,transom:0,base:.15})
 if(l===2){
  t.box(.778,1.263,.303,.277,.434,.086,brown,M.METAL,61)
  for(let i=0;i<4;i++)t.front(.778,1.139+i*.053,.349,.193,.033,trim,M.METAL)
 }
}
function solar(q,l,y){
 // The dark collectors on the east side of 455 are split into three
 // groups. The narrow aluminium rails follow the collectors' pitch.
 for(let [a,b,n]of [[-12.41,4.863,13],[5.266,8.904,3],[9.41,13.219,3]]){
  for(let side of [-1,1])q.box((a+b)/2,y+.127,8.991+side*1.147,b-a,.306,.064,edgeMetal,M.METAL,31)
  for(let i=0;i<n;i++){
   const w=(b-a)/n,x=a+(i+.5)*w
   q.box(x,y+.298,8.991,w-.028,.127,2.492,0x4c4d53,M.METAL)
   q.flat(x,y+.367,8.991,w-.107,2.389,0x243040,M.WINDOW)
   if(l===2)for(let j=1;j<=3;j++)q.flat(x,y+.371,8.991+.598*(j-2),w-.109,.019,trim,M.METAL)
  }
 }
}
function undercroft(q,l,plan,base){
 const H=base-.241
 const center=plan.id===43211?.12:.033
 q.box(0,(H+.081)/2,0,23.482,H-.081,20.191,0x4a4136,M.STUCCO,15)
 for(let side of [-1,1]){
  const edge=q.sub(14.484*side,center,side>0?-pi/2:pi/2)
  for(let [i,x]of [-12.218,-7.735,-3.116,3.165,7.829,12.354].entries()){
   edge.pole(x,0,.08,H-.048,.217,stucco,M.STONE,.216,8,false)
   edge.box(x,H-.177,0,.607,.346,.597,0xb79c7d,M.STUCCO,47)
   if(l&&i%2)edge.front(x,H-.446,.221,.113,.241,0xc0a26c,M.METAL)
  }
  for(let [a,b]of [[-14.416,-2.942],[2.977,14.498]]){
   panel(edge,a,b,.091,H,-.204,0x302d27)
   if(l){
    const w=b-a
    for(let i=0;i<3;i++)edge.front(a+(i+.5)*w/3,H-.42,-.192,w*.272,.483,0x54493e,M.FLUTED_METAL)
   }
  }
  const face=q.sub(0,12.789*side,side>0?0:pi)
  for(let x of [-13.964,-7.219,-2.739,2.641,7.303,13.961]){
   face.pole(x,0,.078,H-.037,.173,0xbb9d79,M.STUCCO,.207,8,false)
   face.box(x,H-.113,0,.54,.268,.458,0xbba385,M.STUCCO,47)
  }
  panel(face,-14.367,14.367,.078,H,-.747,0x35302a)
  for(let x of [-10.725,10.827])face.box(x,(H+.088)/2,1.827,6.693,H-.088,2.828,0xc1a78b,M.STUCCO,13)
 }
}
function draw(q,l,p){
 const H=p.roof,base=p.id===43211?1.723:1.839
 q.b.poly([ring(q,p.outer),ring(q,p.court)],H,0xc8bba1,M.ROOF)
 const [outer,courtPts]=[p.outer,p.court].map(r=>{
  const pts=[]
  for(let j=0;j<r.length;j+=2)pts.push(new T.Vector2(r[j],r[j+1]))
  return pts
 })
 const triangles=T.ShapeUtils.triangulateShape(outer,[courtPts]),verts=[...outer,...courtPts].map(p=>q.p(p.x,base-.234,p.y))
 for(let [a,b,c]of triangles)q.b.tri(verts[a],verts[b],verts[c],0x7d6c57,M.STUCCO)
 perimeter(q,p.outer,(a,j)=>face(a.sub(0,0,pi),l,p.id,j,a.len,base,H))
 undercroft(q,l,p,base)
 court(q,l,p,base,H)
 well(q,l,p,H)
 if(p.id===43210)solar(q,l,H)
}
function building(p){
 const surroundings=yards[p.id]
 const frame=f=>f.sub(p.x,p.z,p.yaw)
 function render(b,r,l){
  const f=cal(b)
  draw(frame(f),l,p)
  surroundings.draw(f,l)
 }
 function block(g,f){
  const q=frame(f)
  g.poly(ring(q,p.outer))
  surroundings.block(g,f)
 }
 return site(p.id,render,block,surroundings.grade,surroundings.extent)
}
export const eichlers=[building(at425),building(at455)]
