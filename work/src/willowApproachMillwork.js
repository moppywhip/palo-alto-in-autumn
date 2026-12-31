// The small houses use Palo Alto's measured roof faces and wall knots.
// Lay a continuous fascia round each cut profile and case the openings at
// their individual widths. All positions below are in a wall's own frame.
import {Frame,edge} from './mesh.js'
import {M,rng,abs,min,max,round,tint,hypot} from './palette.js'
import {roof,wall,roofProfile,clearance} from './roof.js'
import {span,panes} from './willowApproachCraft.js'

export function face(b,rec,index){
 const e=edge(rec[4],index),f=new Frame(b,e.cx,e.cz,e.a)
 f.width=e.w
 f.heights=roofProfile(rec,index,e.w)
 return f
}

function eaves(b,rec,l,pal){
 const [x,z,P,planes,,drip]=rec[10],q=new Frame(b,x,z,rec[9][0])
 const v=i=>[P[i*3]*.001,P[i*3+2]*.001,P[i*3+1]*.001]
 const start=b.ii
 roof(b,rec,0,pal)
 // The same triangulation in reverse gives the soffits, including
 // sloped porch returns. Use the roof coordinates as stored in the mesh.
 const stop=b.ii
 function under(i){
  const j=b.i[i]*5
  return [b.v[j],b.v[j+1]-.156,b.v[j+2]]
 }
 for(let i=start;i<stop;i+=3)b.tri(under(i+2),under(i+1),under(i),tint(pal.trim,.67),M.PLANK)
 const seen=new Map()
 if(l)for(const [dx,dz,...loops] of planes){
  if(abs(dx)+abs(dz)>3900)continue
  for(const p of loops)for(let i=0,j=p.length-1;i<p.length;j=i,i++){
   const a=p[j],d=p[i],key=min(a,d)*1024+max(a,d)
   const prev=seen.get(key)
   if(!prev){seen.set(key,[dx,dz]);continue}
   const [x,y,z]=v(a),[X,Y,Z]=v(d),len=hypot(X-x,Z-z)
   if(len<.61||hypot(prev[0]-dx,prev[1]-dz)<145)continue
   const t=.081/len
   q.beam([x+(X-x)*t,y+.017+(Y-y)*t,z+(Z-z)*t],
     [X-(X-x)*t,Y+.017-(Y-y)*t,Z-(Z-z)*t],.062,.177,tint(pal.shingles,1.128),M.ROOF)
  }
 }
 for(let i=0,j=drip.length-1;i<drip.length;j=i,i++){
  const [x,y,z]=v(drip[j]),[X,Y,Z]=v(drip[i]),len=hypot(X-x,Z-z)
  if(len<.005||abs(Y-y)>3*len)continue
  b.quad(q.p(x,y-.157,z),q.p(X,Y-.157,Z),q.p(X,Y,Z),q.p(x,y,z),pal.trim,M.PLANK)
  if(!l||len<.213)continue
  const g=span(q,x,z,X,Z),slope=(Y-y)/len
  if(abs(slope)<.056&&len>1.212){
   const H=(y+Y)/2
   g.beam([-len/2+.079,y-.039,.031],[len/2-.079,Y-.039,.031],.108,.116,tint(pal.trim,.872),M.METAL)
   if(l===2){
    const n=round(len/1.039)
    for(let k=0;k<n;k++){
     const u=len*((k+.5)/n-.5)
     g.box(u,H-.053+slope*u,.038,.038,.134,.125,tint(pal.trim,.783),M.METAL,61)
    }
   }
  }else{
   g.beam([-len/2+.049,y-.043+.049*slope,.023],[len/2-.049,Y-.043-.049*slope,.023],.05,.104,tint(pal.shingles,.87),M.METAL)
  }
 }
}
// Vertical siding has a signed material ID and no legacy roof texture
// scale. Lay out its UVs directly along each surveyed wall profile.
function boards(f,color){
 const b=f.b,n=[-f.v,0,f.u],base=.306
 for(let i=1;i<f.heights.length;i++){
  const [x,y]=f.heights[i-1],[X,Y]=f.heights[i]
  if(X-x<.00015)continue
  const k=b.vi
  b.space(4,6)
  for(let [u,v]of [[x,base],[X,base],[X,Y-.058],[x,y-.058]]){
   b.vert(f.p(u,v,0),n,color,M.VERTICAL_SIDING,u/1.354,v/1.354,v===base?.842:.777)
  }
  b.idx(k,k+1,k+2)
  b.idx(k,k+2,k+3)
 }
 f.front(0,base*.5,0,f.width,base,0x877567,M.STONE)
}
export function cottage(b,rec,l,color,side,trim,shingles,skip=[]){
 const faces=[]
 for(let i=0;i<rec[4].length/2;i++){
  const f=face(b,rec,i)
  faces.push(f)
  if(skip.includes(i))continue
  if(side===M.VERTICAL_SIDING)boards(f,color)
  else wall(f,f.heights,.306,color,side,0x877567)
  if(l&&f.width>1.607){
   f.box(0,.317,.024,f.width-.169,.092,.071,tint(color,.916),M.PLANK,61)
   for(let s of [-1,1]){
    const X=s*(f.width*.5-.062),h=clearance(f.heights,X,.106)-.061
    f.box(X,(h+.341)*.5,.029,.093,h-.341,.074,tint(trim,.954),M.PLANK,13)
   }
  }
 }
 eaves(b,rec,l,{color,side,trim,shingles,finish:M.ROOF,chimney:false})
 return faces
}

export function sash(f,l,x,y,w,h,n,trim,draw=.21,mode=0){
 const p=f.sub(x,0,0,y),j=.082
 if(mode===1){
  // Wide fixed centre light flanked by opening casements.
  const wing=w*.232
  for(let s of [-1,1])panes(p,(w-wing)*s*.5,0,wing-.013,h,1,l,trim,draw,.077,.058)
  panes(p,0,0,w-wing*2-.011,h,1,l,trim,draw?min(1,draw+.159):0,.087,.061)
 }else panes(p,0,0,w,h,n,l,trim,draw,.087,.059)
 p.box(0,-h*.5-.035,.057,w+.268,.081,.201,tint(trim,.939),M.PLANK,61)
 if(!l)return
 for(let s of [-1,1])p.box(s*(w+j)*.5,.006,.031,j-.004,h+.028,.079,trim,M.PLANK,61)
 p.box(0,h*.5+.041,.038,w+.171,.101,.096,trim,M.PLANK,61)
 if(mode===2){
  p.box(0,.072,.116,w-.044,.053,.058,trim,M.PLANK,61)
  for(let i=0;i<n;i++){
   const a=w/n
   p.front((i+.5-n/2)*a,.263,.064,.027,h/2-.187,tint(trim,.886))
   if(l===2)p.front((i+.5-n/2)*a,h*.301,.072,a-.101,.026,tint(trim,.898))
  }
 }
 if(l===2){
  p.box(0,h*.5+.097,.063,w+.254,.032,.154,tint(trim,1.039),M.PLANK,61)
  p.box(0,-h*.5-.112,.041,w+.107,.087,.083,tint(trim,.844),M.PLANK,61)
  for(let s of [-1,1])p.box(s*(w*.5-.061),.021,.104,.023,.13,.022,0xa49375,M.METAL,61)
 }
}
export function vent(p,l,x,y,w,h,t){
 const q=p.sub(x,.013,0,y)
 q.front(0,0,0,w+.104,h+.104,t)
 q.front(0,0,.008,w,h,0x524b43)
 const n=round(h/.066)
 if(l)for(let j=0;j<n;j++)q.box(0,h*((j+.5)/n-.5),.046,w+.008,.031,.077,tint(t,.803),M.PLANK,61)
}
export function frontDoor(f,l,x,y,w,c,t,glazing=0){
 const q=f.sub(x,0,0,y)
 q.front(0,1.052,.011,w+.226,2.193,0x423c35)
 q.box(0,1.064,.047,w,2.103,.093,c,M.PLANK,61)
 for(let s of [-1,1])q.box(s*(w*.5+.069),1.096,.048,.117,2.182,.114,t,M.PLANK,61)
 q.box(0,2.2,.054,w+.298,.128,.134,t,M.PLANK,61)
 if(glazing){
  q.front(0,1.507,.101,w-.19,.913,t)
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)q.front(i*(w-.219)/3,1.503+j*.292,.11,(w-.301)/3,.261,0x44575d,M.WINDOW)
 }
 if(!l)return
 for(let s of [-1,1]){
  const size=w*.5-.14,X=s*w*.228
  for(let [Y,H] of glazing?[[.573,.774]]:[[.592,.848],[1.533,.819]]){
   q.front(X,Y,.099,size,H,tint(c,.82))
   q.box(X,Y,.111,size-.053,H-.073,.044,tint(c,1.089),M.PLANK,61)
  }
 }
 q.box(-.369,.991,.125,.083,.346,.048,0x8f7753,M.METAL,61)
 q.ball(-.369,.984,.176,.051,0xc4aa5e,M.METAL)
 q.box(0,.018,.069,w+.166,.023,.27,0x82705a,M.METAL,29)
 q.box(.823,1.743,.077,.127,.281,.145,0x684d38,M.METAL,61)
 q.box(.823,1.759,.168,.181,.183,.172,0xf0dcac,M.GLOW,61)
 q.box(.823,1.857,.161,.201,.039,.227,0x4e443d,M.METAL,61)
}
export function downpipe(f,l,x,h,c){
 if(!l)return
 f.pole(x,.109,.209,h-.483,.044,c,M.METAL,.044,6,false)
 f.pipe([x,.235,.109],[x,.153,.286],.044,c,M.METAL,.043,6,'end')
 f.pipe([x,h-.291,.109],[x,h-.147,.316],.045,c,M.METAL,.046,6,false)
 if(l===2)for(let y of [.61,h-.578])f.box(x,y,.089,.113,.039,.138,tint(c,.867),M.METAL,61)
}
export function gardenFence(p,l,h,c,slatted=false){
 const n=max(1,round(p.len/1.873)),w=p.len/n
 for(let j=0;j<=n;j++){
  const x=(j-n*.5)*w
  p.box(x,h*.5+.137,0,.112,h+.093,.125,tint(c,.821),M.PLANK,31)
  if(l===2)p.box(x,h+.192,0,.15,.048,.147,tint(c,1.025),M.PLANK)
 }
 const r=rng(p.x+p.z)
 for(let j=0;j<n;j++){
  const X=(j+.5-n*.5)*w,W=w-.113
  if(!slatted||!l)p.box(X,h*.5+.132,0,W,h-.053,.065,c,slatted?M.FENCE:M.VERTICAL_SIDING,51)
  else{
   const posts=round(W/.156),pitch=W/posts
   for(let k=0;k<posts;k++)p.box(X+(k+.5-posts/2)*pitch,h*.5+.153,.046,
    pitch*.692,h-.122,.031,tint(c,r.b(.847,1.113)),M.PLANK,31)
  }
  for(let y of [.288,h-.06])p.box(X,y,-.058,W,.096,.189,tint(c,.935),M.PLANK,59)
 }
}
