// Covered drive at the end of Grant. The tiled gateway stands over the
// last level stretch. The road drops only after the arch, between a pair
// of plaster retaining walls. Cut limits match the city survey extension.
import {M,pi,rng} from './palette.js'
import {bush,tuft} from './garden.js'
import {archBand} from './millwork.js'
import {extent,local,solid,west} from './calParkFrame.js'
import {ink,white,stucco,lead,stone,shaded,tile,terra} from './calParkSpans.js'

const lip=295.343,end=314.410,north=199.61,south=207.79
const left=200.927,right=207.381,center=(left+right)*.5
// Fit to the low returns in 3DEP, including the slope easing near both
// ends. Interpolate along the same sections for the mesh and the avatar.
const run=[
 [lip,.012],[297.419,.034],[299.59,.027],[300.926,-.009],
 [302.125,-.091],[303.638,-.278],[305.771,-.636],[307.647,-1.079],
 [309.174,-1.512],[310.927,-2.018],[312.061,-2.298],[312.974,-2.472],
 [313.738,-2.546],[end,-2.554]
]
const bed=.152
export const rampGround={
 extent:extent(lip,north,end,south),radius:35,
 grade(x,z){
  const [u,v]=local(x,z)
  if(u<lip||u>end||v<north||v>south)return null
  if(v<left-.164||v>right+.19)return bed
  for(let j=1;j<run.length;j++){
   const [X,Y]=run[j]
   if(u>X)continue
   const [x,y]=run[j-1]
   return y+(u-x)*(Y-y)/(X-x)
  }
 }
}

function drive(f,l,g){
 const wall=0xd6bc89
 for(const [z,Z,h]of [[left-.291,left,1.759],[right,south+.034,1.841]]){
  solid(f,g,296.799,z,end+.097,Z,h,wall,M.STUCCO,-2.727)
  if(!g)f.box(305.651,h+.023,(z+Z)/2,17.794,.093,Z-z+.052,white,M.STUCCO)
 }
 solid(f,g,313.89,left-.009,end+.036,right+.011,1.992,shaded,M.CONCRETE,-2.722)
 if(g)return
 // Inside the city cut, including the narrow shelf on the north side.
 f.flat((end+lip)/2,bed,(north+left)/2,end-lip,left-north,0x786044,M.SOIL)
 for(let i=1;i<run.length;i++){
  const [x,y]=run[i-1],[X,Y]=run[i]
  const p=(a,v,b=0)=>f.p(x+a*(X-x),y+a*(Y-y)+b,v)
  f.b.quad(p(0,right+.029),p(1,right+.029),p(1,left-.033),p(0,left-.033),0xbeb19e,M.CONCRETE)
  if(l&&i<run.length-1){
   const t=.026/(X-x)
   f.b.quad(p(1-t,right,.003),p(1,right,.003),p(1,left,.003),p(1-t,left,.003),0x746c63,M.CONCRETE)
  }
  if(l&&i>1)for(const v of [left+.104,right-.223]){
   f.b.quad(p(0,v+.114,.012),p(1,v+.114,.012),p(1,v,.012),p(0,v,.012),0xcebe94,M.WHITELINE)
  }
 }
 // The shutter closes the private end. The concrete head is set back
 // behind the planter and carries a pair of recessed garage lights.
 const gate=f.sub(313.887,center,west)
 gate.box(0,-1.222,.035,6.447,2.769,.134,ink,M.METAL)
 gate.front(0,-1.245,.113,6.17,2.557,0x645950,M.FLUTED_METAL,[0,0,57,1])
 gate.box(0,.316,.761,6.501,.391,1.604,0xb49b75,M.CONCRETE)
 gate.box(0,1.062,.683,6.499,1.164,1.418,shaded,M.STUCCO)
 gate.box(0,1.663,.692,6.557,.112,1.517,white,M.STUCCO)
 gate.box(0,1.744,.708,6.159,.076,1.116,0x665443,M.SOIL)
 const r=rng(88352)
 for(let j=-4;j<=4;j++)bush(gate,j*.68,1.73,.714,.465,r.b(.772,1.279),r.pick([0x43582d,0x657238,0x6b7d3b]),r,1)
 if(!l)return
 for(let s of [-1,1]){
  gate.box(3.113*s,-1.264,.896,.19,2.676,1.416,wall,M.STUCCO)
  gate.box(2.998*s,-1.814,1.536,.081,1.453,.095,0xe7ad37,M.METAL)
  gate.box(1.829*s,.106,1.202,1.218,.082,.198,lead,M.METAL)
  gate.box(1.829*s,.054,1.201,1.159,.033,.161,0xffdeab,M.GLOW)
 }
 for(const y of [-2.326,-1.937,-.488])gate.box(0,y,.138,6.041,.052,.041,lead,M.METAL)
 for(let j=0;j<6;j++)gate.flat(0,-2.468-j*.0041,1.008-j*.041,5.931,.022,0x493d32,M.IRON)
}

function portal(f,l,g){
 const start=294.723,depth=2.207,w=8.473,top=4.079
 const q=f.sub(start,center,west),span=(right-left)/2,mid=span*.5+w*.25
 for(const s of [-1,1]){
  // Omit the two inward faces above the arch's spring line.
  const z=s*mid
  if(g)g.rect(q,z,-depth/2,w/2-span,depth,.059)
  else q.box(z,top/2-.034,-depth/2,w/2-span,top+.068,depth,stucco,M.STUCCO,s===1?23:27)
 }
 if(g)return
 const rise=.623,spring=2.481,r=(span*span+rise*rise)/(2*rise)
 const n=l?19:8
 const arch=(j,d)=>{
  const x=span*(2*j/n-1)
  return q.p(x,spring+rise-r+Math.sqrt(Math.max(0,r*r-x*x)),d)
 }
 const cap=(j,d)=>q.p(span*(2*j/n-1),top,d)
 for(let i=0;i<n;i++){
  q.b.quad(arch(i,0),arch(i+1,0),cap(i+1,0),cap(i,0),stucco,M.STUCCO)
  q.b.quad(arch(i+1,-depth),arch(i,-depth),cap(i,-depth),cap(i+1,-depth),stucco,M.STUCCO)
  q.b.quad(arch(i+1,0),arch(i,0),arch(i,-depth),arch(i+1,-depth),shaded,M.STUCCO)
 }
 for(let s of [-1,1]){
  const end=s>0?-depth:0
  q.b.quad(q.p(span*s,-.045,end),q.p(span*s,-.045,-depth-end),
   q.p(span*s,spring,-depth-end),q.p(span*s,spring,end),shaded,M.STUCCO)
 }
 // A shallow hip roof with four bullnose courses on the street side.
 const A=w/2+.193,D=depth/2+.182,d=-depth/2,T=top+.146
 const rim=(x,z)=>q.p(x,T,d+z)
 const peak=x=>q.p(x,T+.626,d)
 q.box(0,top+.063,d,w+.291,.147,depth+.287,stone,M.PLANK)
 for(let s of [-1,1]){
  const a=s*A,b=s*(A-D)
  q.b.quad(rim(-a,s*D),rim(a,s*D),peak(b),peak(-b),tile,M.TILE)
  q.b.tri(rim(a,s*D),rim(a,-s*D),peak(b),terra,M.TILE)
  for(let k of [-1,1])q.b.tube(rim(a,k*D),peak(b),.057,.057,terra,M.TILE,6,false)
  if(l)for(let i=0;i<4;i++){
   const t=i*.25,z=d+s*(D*(1-t)+.035)
   q.box(0,T+.626*t,z,2*(A-t*D),.069,.073,i%2?tile:terra,M.TILE)
  }
 }
 q.beam([-A+D,T+.627,d],[A-D,T+.627,d],.127,.159,tile,M.TILE)
 if(!l)return
 archBand(q,0,spring,.096,span*2,rise,.112,white,M.STUCCO,l,n)
 for(let s of [-1,1]){
  q.box((span+.061)*s,spring/2,.042,.119,spring,.107,white,M.STUCCO)
  q.box((span+.419)*s,.154,.052,.76,.301,.146,0xb9a387,M.CONCRETE)
 }
}

function walkGate(q,l,g,w){
 if(g){g.rect(q,0,0,w,.069,.045);return}
 for(let x of [-w/2,w/2])q.box(x,1.012,.012,.053,2.061,.069,ink,M.IRON,31)
 for(let y of [.289,1.682])q.box(0,y,.017,w-.031,.044,.051,ink,M.IRON)
 const top=i=>[w*(i/10-.5),2.039+.338*Math.sin(pi*i/10),.03]
 for(let i=0;i<=10;i++){
  const [x,y]=top(i)
  if(l&&i&&i<10)q.box(x,y*.5,.024,.029,y-.06,.03,ink,M.IRON)
  if(i)q.beam(top(i-1),top(i),.052,.051,ink,M.IRON)
 }
 q.box(w*.276,1.032,.052,.207,.286,.058,0x594936,M.METAL)
 q.disk(w*.262,1.028,.091,.042,.042,stone,M.METAL,8)
}

export function grantRamp(f,l,g){
 drive(f,l,g)
 portal(f,l,g)
 walkGate(f.sub(295.486,198.477,west),l,g,1.327)
 walkGate(f.sub(295.427,208.93,west),l,g,1.137)
 solid(f,g,295.532,194.563,298.479,197.808,3.092,stucco)
 solid(f,g,294.493,199.175,296.252,199.934,2.118,stucco)
 solid(f,g,295.386,209.497,298.773,209.837,2.515,shaded)
 if(g)return
 const p=f.sub(295.526,196.114,west),t=f.sub(294.486,199.553,west)
 p.front(0,1.232,.011,2.608,2.264,lead,M.IRON)
 for(let s of [-1,1]){
  p.box(.647*s,1.226,.055,1.27,2.227,.091,0xd2c5ad,M.METAL,29)
  if(l)p.box(.089*s,1.147,.128,.047,.157,.071,lead,M.METAL)
 }
 p.box(0,3.103,-1.456,3.331,.113,3.043,white,M.STUCCO)
 t.box(0,1.461,.093,.732,.587,.151,0x93795e,M.METAL)
 t.front(0,1.461,.176,.649,.502,0x413b34,M.GLASS)
 if(l){
  t.front(0,1.539,.186,.466,.073,0xc7b793,M.METAL)
  for(let j=0;j<3;j++)t.front(-.053,1.421-.055*j,.187,.336,.019,0xb69776,M.METAL)
  t.box(-.449,1.382,.059,.164,.271,.072,lead,M.METAL)
 }
 const r=rng(22657)
 for(let i=0;i<7;i++)tuft(t,r.b(-.271,.319),.101,r.b(.104,.422),r.b(.274,.556),r.b(.314,.841),r.pick([0x5e6328,0x576123,0x6d7739]),r)
 for(let i=0;i<6;i++)bush(t,.029,1.873,-.286*i-.061,.299,r.b(.33,.619),0x657235,r,1)
}
