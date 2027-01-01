// White cottage between the Staunton apartments and Oxford. A low
// open porch and the little fanlights sit back behind a strip of lawn.
import {pi,M,cos,sin,rng} from './palette.js'
import {ash,apron,site,bollard,wall} from './calAshPlan.js'
import {facet,square} from './willowApproachCraft.js'
import {lot,row,hedge,tarmac} from './calYaleLots.js'
import {pane,downpipe} from './calAshMasonry.js'
import {woodFence} from './calOxfordNorthGardens.js'
import {bush,tuft} from './garden.js'

const cottage=f=>f.sub(-243.961,-279.822,-pi/2)
const cream=0xe8e1d6,linen=0xf5efe1,slate=0x6b6961,shadow=0x4f4c41
const glass=0x525857,roof=4.136,rim=3.047
const f=ash(null),q=cottage(f),p=apron(),u=-1.058
const deck=.823,step=.304,rise=(deck-.167)/4,start=1.503
const car=lot(row(-241.263,-275.442,0,0,pi+.005,[[10,10]],4.813,false))
p.put(f,[-261.792,-276.652,-244.095,-276.577,-238.238,-277.013,
 -238.261,-273.738,-261.819,-273.692],tarmac,0xbdb3a4,M.CONCRETE)
p.put(f,[-244.117,-276.726,-238.269,-277.052,-238.234,-284.767,
 -244.169,-284.715],.151,0x6b884f,M.GRASS)
p.put(q,square(u,3.236,1.273,5.104),.167,0xc0baa8,M.CONCRETE)
p.put(q,square(-1.659,-.624,3.321,1.822),deck,0xd9cdba,M.CONCRETE)
for(let i=0;i<4;i++)p.put(q,square(u,start-(i+.5)*step,1.397,step),.167+(i+1)*rise,linen,M.PLANK,.167+i*rise,2)
p.slab(-260.994,-244.067,-284.997,-283.114,0x97785b,M.GRAVEL,.14)
p.slab(-255.538,-242.194,-273.632,-271.885,0x856846,M.SOIL,.155)

function fanlight(q,l,x){
 q.arch(x,1.264,.062,1.041,1.667,linen,M.PLANK)
 q.arch(x,1.354,.079,.887,1.478,0x594641,M.WINDOW)
 q.box(x,1.299,.129,1.123,.098,.211,linen,M.PLANK)
 q.box(x,1.894,.116,.043,1.088,.054,cream,M.PLANK,13)
 if(!l)return
 for(let y of [1.897,2.392])q.front(x,y,.145,.887,.041,cream,M.PLANK)
 q.ring(x,2.389,.139,.429,.429,.061,linen,M.PLANK)
 for(let a of [pi/4,pi/2,pi*.75])
  q.beam([x,2.388,.138+a*.003],[x+.439*cos(a),2.389+.439*sin(a),.138+a*.003],.023,.022,linen,M.PLANK)
}
function front(q,l){
 for(let x of [.911,2.304])fanlight(q,l,x)
 q.box(-1.672,1.921,-1.622,3.35,2.436,.218,cream,M.CLAP,29)
 q.box(-1.627,3.023,-.342,3.437,.127,2.314,linen,M.PLANK,47)
 q.box(-1.039,1.923,-1.486,1.107,2.152,.134,linen,M.PLANK,29)
 q.box(-1.038,1.889,-1.397,.973,2.103,.127,0x594736,M.PLANK,29)
 q.box(-1.022,2.327,-1.306,.568,.879,.069,0x414034,M.METAL,29)
 q.front(-1.021,2.309,-1.264,.491,.779,glass,M.WINDOW)
 q.ball(-.671,1.853,-1.299,.056,0x926c45,M.METAL,.048,.075,6)
 pane(q,l,-2.292,2.106,-1.464,.862,1.337,linen,glass,2,2,true)
 for(let x of [-3.136,-1.805,-.324])q.box(x,1.923,.211,.124,2.213,.137,linen,M.PLANK,15)
 q.box(-2.418,1.63,.231,1.487,.088,.127,linen,M.PLANK)
 q.box(-2.418,.951,.201,1.37,.072,.086,linen,M.PLANK,31)
 if(l)for(let i=0;i<=6;i++){
  const x=-2.996+.181*i
  q.box(x,1.287,.24,.068,.616,.062,cream,M.PLANK,15)
  q.pole(x,.239,1.211,.174,.055,linen,M.PLANK,.035,6,false)
 }
 for(let s of [-1,1]){
  const x=u+.733*s
  q.box(x,.67,start-.013,.091,.989,.094,linen,M.PLANK,31)
  q.beam([x,1.139,start],[x,1.675,.176],.069,.096,linen,M.PLANK)
  if(l)for(let i=1;i<7;i++){
   const t=i/7
   q.box(x,.753+t*.551,start-1.313*t,.031,.713,.05,linen,M.PLANK,13)
  }
 }
 if(l){
  const post=q.sub(-1.749,-1.314)
  post.box(0,2.572,0,.191,.244,.164,0xf2e2b9,M.GLOW)
  post.pole(0,.013,2.672,.146,.183,shadow,M.METAL,.052,6)
  q.box(-2.491,.452,.295,.571,.21,.051,0x4d4a48,M.METAL,29)
  for(let i=0;i<4;i++)q.front(-2.491,.391+i*.042,.324,.528,.018,0x2e2b2a,M.MATTE)
 }
}
function house(q,l){
 const w=3.307,d=16.738
 q.box(0,1.472,-(d+1.573)/2,2*w,3.261,d-1.573,cream,M.CLAP,15)
 q.box(w*.5,1.532,-.783,w,3.184,1.636,cream,M.CLAP,11)
 q.box(-1.613,.416,-.664,3.319,.79,1.889,cream,M.STUCCO,15)
 for(let s of [-1,1]){
  const side=q.sub(w*s,-d/2,-s*pi/2)
  for(let x of [-6.402,-3.613,.091,3.85,5.293])
   pane(side,l,x,2.035,.051,x===.091?1.694:.942,1.24,linen,glass,2,2,s<0)
  downpipe(side,l,s*5.984,3.123,.106,0xbeb6a5)
  const X=s*3.684,a=.674,b=-d-.278
  facet(q,[0,a,X,a,X,b,0,b],x=>roof-(roof-rim)*x/X,slate,M.SHAKE,.123,cream)
  q.box(X,rim-.089,(a+b)/2,.095,.169,a-b+.047,linen,M.PLANK)
  for(let z of [a,b])q.beam([0,roof-.066,z+s*.004],[X,rim-.077,z+s*.004],.171,.109,linen,M.PLANK)
 }
 q.box(0,roof+.008,-d*.493,.089,.072,d+1.094,slate,M.SHAKE)
 for(let a of [q.sub(0,.429),q.sub(0,-d-.048,pi)]){
  a.b.tri(a.p(-w,3.05,0),a.p(w,3.05,0),a.p(0,roof-.063,0),cream,M.CLAP)
  a.box(0,3.057,-.216,w*2,.149,.489,linen,M.PLANK)
  a.disk(0,3.431,.041,.128,.123,linen,M.PLANK,10)
  a.disk(0,3.431,.053,.09,.089,shadow,M.METAL,9)
 }
 const b=q.sub(0,-d,pi)
 for(let x of [-1.881,1.711])pane(b,l,x,2.076,.025,1.477,1.352,linen,glass,2,3,x>0)
 front(q,l)
}
function garden(f,l,g){
 woodFence(f,l,g,[-261.714,-276.903],[-261.761,-273.598],1.76,0x775644,0x9e7c57)
 woodFence(f,l,g,[-261.749,-273.539],[-244.522,-273.523],1.423,0x84654b,0xac8667)
 woodFence(f,l,g,[-264.97,-284.968],[-240.049,-284.791],1.673,0x75513c,0x946a52)
 hedge(f,g,l,-244.003,-272.754,-239.603,-272.658,1.214,2.411,.173)
 hedge(f,g,l,-243.247,-281.922,-243.283,-282.855,.751,.493,.149,0xdda8b2)
 if(g){
  car.block(g)
  bollard(g,f,-242.491,-280.661,.134)
  return
 }
 const r=rng(44428),k=f.sub(-242.491,-280.661,-.493,.155)
 k.pipe([0,-.07,0],[-.212,2.151,-.045],.083,0x694535,M.BARK,.044,7)
 for(let s of [-1,1]){
  k.pipe([-.108,.868,-.013],[.63*s,2.31,.228*s],.06,0x63412d,M.BARK,.029,7)
  bush(k,.47*s,1.468,.17*s,.893,1.342,s>0?0x415030:0x37432a,r,l,0xca8f85)
 }
 bush(k,-.188,1.851,.024,.916,1.326,0x495335,r,l)
 if(!l)return
 for(let i=0;i<7;i++)tuft(f,-242.842+i*.649,.136,-283.984,.452,.343,0x6b8342,r)
 for(let j=0;j<4;j++)f.flat(-239.678-1.142*j,.153,-275.161,.026,2.81,0x897f77,M.CONCRETE)
}
function bungalow(f,l,g){
 const q=cottage(f)
 if(g){
  g.rect(q,0,-9.21,6.632,15.337,.051)
  g.rect(q,1.648,-.779,3.298,1.577,.054)
  wall(g,q,-3.13,-1.662,-3.13,.201,.082)
  wall(g,q,-3.169,.221,-1.788,.221,.063)
  for(let s of [-1,1])wall(g,q,u+.733*s,.211,u+.733*s,start,.051)
 }else house(q,l)
 garden(f,l,g)
}
export const cottageHome={...site(44428,bungalow,(f,g)=>bungalow(f,0,g),p),extra:car.add}
