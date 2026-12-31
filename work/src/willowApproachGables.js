// The two overlapping gables beyond the blue house. The half-round
// light is above the picture window, beside a raised white stair.
import {Frame} from './mesh.js'
import {M,cos,pi,sin,rng} from './palette.js'
import {bush,pots,tuft} from './garden.js'
import {surveyAprons} from './surveyAprons.js'
import {clearPlanted} from './willowApproachCanopy.js'
import {square,pavement,planting,facet,skirt} from './willowApproachCraft.js'
import {cottage,sash,downpipe,frontDoor,vent} from './willowApproachMillwork.js'

const steps=pavement(),at=b=>new Frame(b,287.45,-652.444,-pi/2),world=new Frame(null)
const grey=0xadaea8,cream=0xf2eedf
const deck=1.143,pitch=.321,rise=.14,lip=.163,depth=1.381
const wallBox=[274.3,-662.658,293.239,-662.581,293.239,-659.965,289.966,-660.193,
 285.293,-659.826,270.127,-659.807,270.12,-663.487,273.293,-663.417]
steps.put(world,wallBox,.152,0xc5b9a5,M.AGGREGATE)
steps.put(world,[290.588,-653.424,293.213,-653.139,293.206,-651.397,290.312,-651.504],lip,0xc5b69f)
for(let i=0;i<6;i++){
 const height=deck-rise*(i+1)
 steps.put(at(null),square(0,depth+(i+.5)*pitch,1.889,pitch),height,0xb1a493,M.CONCRETE,height-rise)
}
steps.put(at(null),square(0,depth/2-.012,2.831,depth+.038),deck,0x9c907f,M.PLANK)
function prepare(data,rec){
 if(rec[11])rec[11]=null
 clearPlanted(data,steps.slabs.map(s=>s.points))
 if(data.k&&data.s)surveyAprons(data,[[295.9549,-661.348,pi/2+.00049,1.562,1.134,.386]],57436)
}
function walls(g,rec){
 g.poly(rec[4])
 const p=at(null)
 for(let s of [-1,1]){
  const [x,,z]=p.p(.907*s,0,depth-.088),[X,,Z]=p.p(.907*s,0,depth+pitch*6)
  g.wall(x,z,X,Z,.052)
  g.rect(p,s*1.31,1.121,.238,.233)
 }
 g.rect(world,285.193,-660.158,1.107,.53)
}
function railings(p,l){
 const t=depth+pitch*6
 for(let s of [-1,1]){
  const x=.907*s,X=1.31*s
  p.box(X,2.196,1.121,.194,2.164,.19,cream,M.PLANK,15)
  p.box(X,1.242,1.121,.243,.217,.238,0xd7d3c4,M.PLANK,31)
  p.box(X,3.195,1.121,.272,.174,.26,cream,M.PLANK,61)
  p.box(X,1.997,.563,.118,.101,1.126,cream,M.PLANK,61)
  for(let [z,y] of [[depth,deck],[t,lip]]){
   p.box(x,y+.442,z,.126,1.094,.129,cream,M.PLANK,31)
   if(l)p.box(x,y+.999,z,.174,.067,.177,0xe4dfd2,M.PLANK)
  }
  for(let y of [.903,.097])p.beam([x,deck+y,depth],[x,lip+y,t],.085,.119,cream,M.PLANK)
  for(let j=0;j<6;j++){
   const y=deck-rise*(j+1)
   p.box(x,y*.5+.066,depth+(j+.5)*pitch,.123,y-.119,pitch-.003,0x979087,M.PLANK,15)
  }
  if(l){
   for(let i=1;i<=11;i++){
    const z=depth+i*pitch/2
    p.box(x,deck+.496-(deck-lip)*i/12,z,.041,.807,.042,cream,M.PLANK,15)
   }
   for(let j=0;j<5;j++)p.box(X,1.583,.136+j*.202,.049,.78,.045,cream,M.PLANK,15)
  }
 }
 const hood=square(0,.646,3.064,1.546),roof=(x,z)=>3.633-.159*z
 facet(p,hood,roof,0x806d55,M.ROOF,.147,0xd1cdbe)
 skirt(p,hood,roof,.147,cream)
 p.box(0,3.237,1.124,2.841,.185,.199,cream,M.PLANK,61)
 if(l){
  p.flat(-.263,deck+.007,.528,.894,.606,0x746349,M.FABRIC)
  for(let j=0;j<6;j++)p.flat(0,deck-rise*(j+1)+.004,depth+(j+.931)*pitch,1.719,.033,0x877669)
 }
}

function fanlight(p,l){
 const q=p.sub(0,.036,0,5.716),n=l===2?21:11
 const r=.791,R=.883
 const a=(up,r,z)=>q.p(cos(up)*r,sin(up)*r,z)
 for(let j=0;j<n;j++){
  const t=pi*j/n,T=pi*(j+1)/n
  q.b.tri(q.p(0,0,0),a(t,r,0),a(T,r,0),0x657778,M.WINDOW)
  q.b.quad(a(t,R,.091),a(T,R,.091),a(T,r,.091),a(t,r,.091),cream,M.PLANK)
  if(!l)continue
  q.b.quad(a(t,R,0),a(T,R,0),a(T,R,.091),a(t,R,.091),0xcecebf,M.PLANK)
  q.b.quad(a(t,r,.091),a(T,r,.091),a(T,r,0),a(t,r,0),0xe5dfd6,M.PLANK)
 }
 if(l)for(let u of [pi/4,pi/2,pi*.75]){
  q.pipe([0,0,.048],[r*cos(u),r*sin(u),.048],.017,cream,M.PLANK,.017,6,false)
 }
 sash(p,l,0,5.114,1.646,1.098,2,cream,.074)
}
function upperGable(b,l){
 const p=new Frame(b,286.972,-657.648,-pi/2+.0032)
 const peak=7.172,eave=6.453,w=1.366
 p.front(0,5.153,0,w*2,2.6,0xb2afa6,M.CLAP)
 b.tri(p.p(-w,eave,0),p.p(w,eave,0),p.p(0,peak,0),0xaaa89f,M.CLAP)
 for(let s of [-1,1]){
  const q=p.sub(s*w,-.848,-s*pi/2)
  q.front(0,5.152,0,1.696,2.601,0xa5a29a,M.CLAP)
  const x=s*(w+.166)
  const top=u=>peak+.137-s*u*(peak-eave)/w
  facet(p,[0,.247,x,.247,x,-1.779,0,-1.779],top,0x796856,M.ROOF,.168,cream)
  b.quad(p.p(x,top(x)-.168,.247),p.p(0,top(0)-.168,.247),p.p(0,top(0),.247),p.p(x,top(x),.247),cream,M.PLANK)
  p.box(x,top(x)-.088,-.765,.086,.196,2.031,cream,M.PLANK)
  p.box(s*1.31,5.069,.034,.111,2.716,.091,cream,M.PLANK,13)
 }
 fanlight(p,l)
 const upper=new Frame(b,285.39,-653.63,-pi/2+.003)
 upper.box(-.061,5.376,-.034,1.605,1.172,.101,0x827663,M.PLANK,61)
 sash(upper,l,-.061,5.376,1.568,1.134,2,cream,.242)
 const side=new Frame(b,279.972,-651.779,.003)
 side.box(-3.312,4.981,-.038,1.482,1.371,.108,0x847964,M.PLANK,61)
 side.box(.261,5.208,-.038,1.609,1.262,.108,0x847964,M.PLANK,61)
 sash(side,l,-3.312,4.981,1.437,1.327,2,cream,.162)
 sash(side,l,.261,5.208,1.578,1.229,2,cream,.513)
}
function greyHouse(b,row,l){
 const q=new Frame(b),f=cottage(b,row,l,grey,M.CLAP,cream,0x786752),p=at(b)
 steps.draw(b)
 frontDoor(f[2],l,-.21,deck,.954,0x654d36,cream,1)
 railings(p,l)
 upperGable(b,l)
 const stack=f[5].sub(-3.055,.022)
 stack.box(0,3.954,0,1.118,7.862,.931,0xc1bfaf,M.CLAP,15)
 stack.box(0,7.916,0,1.201,.134,.992,0xa59a87,M.METAL,31)
 stack.box(0,8.077,0,.663,.212,.579,0x675f54,M.FLUTED_METAL,31)
 stack.box(0,8.201,0,.778,.066,.642,0x534e49,M.METAL,61)
 if(l)for(let y of [1.232,3.644,6.987])stack.box(0,y,0,1.151,.089,.964,0xe4e2d6,M.PLANK)
 const bay=f[4]
 sash(bay,l,.264,2.023,2.91,1.583,1,cream,.099)
 sash(f[5],l,-6.17,2.081,.891,1.659,1,cream,.49,2)
 sash(f[5],l,.01,5.317,1.551,1.197,2,cream,.318)
 sash(f[5],l,5.231,5.339,1.593,1.178,2,cream,.624)
 sash(f[5],l,5.011,1.968,1.775,1.299,2,cream,.481)
 const gate=f[5].sub(.106,.034)
 gate.front(0,1.324,0,3.128,2.37,0x7f7b70)
 for(let s of [-1,1]){
  const x=s*.762
  gate.box(x,1.328,.032,1.506,2.291,.069,0xe1e0d4,M.VERTICAL_SIDING,61)
  if(l){
   gate.box(s*.127,1.036,.114,.052,.324,.096,0x514b44,M.METAL)
   for(let i=-1;i<=1;i++)gate.front(x+i*.443,2.089,.078,.373,.405,0x5a696c,M.WINDOW)
  }
 }
 for(const [i,x,y,w,H] of [[0,-1.281,5.317,1.671,1.26],[0,1.687,5.338,1.399,1.212],
  [0,-1.741,1.811,1.889,1.441],[0,1.443,1.88,1.732,1.429],[1,-4.019,1.913,1.498,1.362],
  [1,-.276,1.839,1.722,1.418],[1,3.69,1.977,1.785,1.293]]){
  sash(f[i],l,x,y,w,H,2,cream,.308)
 }
 vent(f[0],l,-.593,7.283,.791,.47,cream)
 vent(f[4],l,.651,3.367,.511,.206,cream)
 downpipe(f[4],l,-2.696,2.981,0xa29c91)
 downpipe(f[1],l,-6.17,3.14,0xb3aca0)
 downpipe(f[5],l,7.549,6.467,0xb0ab99)
 planting(q,l,290.71,-659.848,290.698,-654.171,7,.641,.729,0x707746,176,0xe2bca0)
 planting(q,l,292.2,-658.473,292.049,-654.755,5,.936,.466,0x6b8742,299)
 planting(q,l,281.439,-650.184,286.291,-650.095,7,.681,.792,0x667c3e,389)
 const r=rng(534)
 for(let j=0;j<5;j++){
  const x=r.b(290.71,291.352),z=r.b(-659.889,-658.949)
  q.pipe([x,.101,z],[x-.14,2.729,z+.126],.026,0x6c5635,M.BARK,.01,6)
  bush(q,x-.169,.567,z+.16,.497,r.b(1.962,3.32),0x658235,r,l?1:0,0xeac7a9)
 }
 if(l){
  pots(p,.826,.638,r,1,.639,0xc3735c,deck-.002)
  for(let j=0;j<26;j++){
   const x=r.b(290.661,292.788),z=r.b(-659.551,-654.122)
   tuft(q,x,.099,z,.714,r.b(.137,.418),r.pick([0x7b853f,0x92a349,0xab984e]),r)
  }
 }
}
function garage(b,row,l){
 const f=cottage(b,row,l,0xb1a690,M.CLAP,0xdfd8c8,0x73604d)
 const p=f[3]
 p.front(.093,1.097,.028,4.126,1.969,0x5d5344)
 for(let i=0;i<4;i++){
  const y=.396+i*.465
  p.box(.093,y,.071,4.01,.453,.101,0xb8b2a0,M.PLANK,61)
  if(l)for(let j=-2;j<=2;j++){
   p.front(.093+j*.781,y,.133,.731,.362,0x918b7c)
   p.front(.093+j*.781,y,.139,.68,.321,0xc6bfaf,M.PLANK)
  }
 }
 p.box(.093,2.089,.082,4.216,.094,.127,cream,M.PLANK,61)
 vent(p,l,.118,2.579,.392,.217,0xdbd5c1)
 frontDoor(f[2],l,3.983,.15,.901,0x776144,cream)
 sash(f[2],l,-1.601,1.406,1.584,.814,2,cream,.824)
 sash(f[1],l,-.045,1.592,1.275,.658,2,cream,.514)
 downpipe(f[0],l,-5.511,2.247,0xb6af9f)
}
export const willowGables=[
 {id:57436,draw:greyHouse,walls,grade:steps.grade,extent:[257,-666,296,-648],prepare},
 {id:57466,draw:garage,walls(g,rec){g.poly(rec[4])}}
]
