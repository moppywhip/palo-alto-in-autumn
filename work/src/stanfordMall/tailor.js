// Half a dozen of the stores on this part of Garden Walk use former
// twenty-foot bays. Each has its own entrance, display, walls and floor
// plan. The helpers here express wall racks as measured millwork runs.
import {M,pi,TAU,sin,cos,rng,tint} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {rodd,frame,everlane,meem,beard,T} from './courtPlan.js'
import {fitOut,entryPair,casement,roomShell} from './lease.js'
import {wall,rail,boards,brass,milk,glow,black,chrome,letters} from './shopfront.js'
import {panel,sconce} from './fabric.js'
import {litShop,rowLamps,portal,awning,blade} from './boutique.js'
import {goods,shelf,lantern,runwayArt} from './atelier.js'
import {desk,casework,globe,display,rounded} from './retail.js'
import {boxRug,riser,mirror,fitting} from './fittings.js'
import {leafPot,ring} from './salon.js'
import {form,handbag,stack} from './merch.js'
import {crock} from './ddHome.js'

const P=pi/2,ink=0x252622,brushed=0x6b6558,cream=0xf4ecdc,plaster=0xe4dccc,brf=0x303c32,indigo=0x394453
const dark=0x584438,walnut=0x7d5736,tan=0xc7a16d,honey=0x99724e,stone=0xc4bbaa,copper=0x89613c,shell=0xe8d6b6
export function runs(u,items,s,from,to,types,base=0){
 let n=types.length
 for(let j=0;j<n;j++){
  const [k,l=base+j]=Array.isArray(types[j])?types[j]:[types[j]]
  let d=k==='art'?.321:k==='glass'?.21:k==='rail'?.675:k==='wall'?.68:.714
  let x=d*.5+.194
  items.push([s>0?u.w-x:x,-from-(j+.5)*(to-from)/n,(to-from)/n-.176,d,s*P,k,l%5])
 }
}
export function showrooms(plan,entries){
 for(let [u,draw,items,guests,mat,c,L]of entries){
  fitOut(plan,u,draw,items,guests,L||rowLamps(u,u.w<6.622?[u.w*.5]:[2.018,u.w-2.017],-2.311,u.d-1.818,4.714,u.w<6.622?3.984:3.613,.913),mat,c)
 }
}
export function ticket(q,l,z,x,w,label,c=ink,trim=brass,h=4.127){
 q.box(x,2.618,z,w,.436,.093,c,M.METAL)
 if(l)for(let s of [-1,1])q.pole(x+s*(w*.5-.142),z,2.819,h-2.815,.011,trim,M.METAL)
 sign(q,x,2.615,z+.059,w*.866,.18,label,milk,'Sans',632,2)
}
export function library(p,l,w,d,h,wood,metal,k=0){
 const R=rng(p.x*3929+p.z*5)
 const tones=[0xa36b39,0x59534a,0xe6ddcf,0xc5b8a5,0x424e59,0xa2624b,0xe2b18e,0xb68865]
 const n=Math.ceil(w/.934)
 p.box(0,h*.5,-d*.448,w,h,.047,tint(wood,.762),M.MAPLE)
 for(let j=0;j<=n;j++)p.box(w*(j/n-.5),h*.5,0,.037,h,d,wood,M.MAPLE)
 for(let i=0;i<4;i++){
  const y=.217+i*(h-.228)/4
  p.box(0,y,0,w,.052,d,wood,M.MAPLE)
  if(!l)continue
  p.box(0,y-.028,d*.377,w-.047,.026,.076,glow,M.GLOW)
  for(let j=0;j<n;j++){
   const t=p.sub(w*((j+.5)/n-.5),.029,0,y+.027)
   const c=R.pick(tones),a=R()
   if(a<.23)handbag(t,c,l,1.312,2)
   else if(a<.486)crock(t,c,l,1.434)
   else if(a<.862){
    const m=l===2?7:3
    for(let b=0;b<m;b++){
     let h1=R.b(.206,.53)
     t.box((b-(m-1)*.5)*.08,h1*.5,0,.078,h1,.231,R.pick(tones),M.MAPLE)
     if(l===2)t.box((b-(m-1)*.5)*.08,h1*.723,.12,.067,.025,.011,metal,M.METAL)
    }
   }else{
    t.box(0,.248,0,.316,.493,.08,metal,M.METAL)
    t.box(0,.256,.041,.281,.441,.013,k?0x92333a:cream,M.FABRIC)
   }
  }
 }
 p.box(0,h,0,w,.063,d,wood,M.MAPLE)
}
const moss=[0x556147,0x7f8059,0x802c2b,0x946f4d,0x292c2e,0xa6987c,0x515246,0xdac7ab]
const twill=[0x403d35,0x314754,0x6b5f4f,0xe3e3cc,0xad9c7b,0x76523e,0x433f3b]
const blue=[0x334862,0x20282c,0x657b99,0x90a5b4,0x364769,0x555c61,0xb4c7cb]
const sherpa=[0xdbcca8,0xe9dfcb,0x7e7751,0x664132,0x2c2e30,0x823019]
const shades=[0x7b8599,0xe6dabe,0xdbb79a,0x978c80,0xc67d60,0xaf8f87,0x8e7061,0x5c5950]
const british=[0xd63b29,0xc4ab96,0x4a5562,0xf4e7d5,0xced3d6,0x94816a,0x262729]
const stripes=[0x394152,0xc2aa7a,0x536576,0x713b32,0xc69c88,0xc48672,0xdcd4ca]
const rug={wood:0x714428,trim:0xb18f5c,base:0xc1a582,ink:cream,finish:walnut,drape:brf,brand:'RODD & GUNN',tones:moss,pairs:[moss,twill,blue,sherpa]}
const lodge=[
 [1.034,-1.189,1.363,1.227,0,'window',2],[5.064,-1.117,1.334,.982,0,'window',3],
 [3.151,-4.921,2.329,.943,.015,'shirts',0],[3.036,-9.229,2.198,1.032,0,'table',1],
 [3.143,-13.236,2.914,.713,P,'rail',2],[2.076,-16.809,3.466,.884,0,'shop'],
 [2.21,-19.275,3.732,.634,0,'books'],[5.343,-17.136,1.42,.463,P,'pot'],
 [3.293,-23.027,1.682,.244,0,'dress'],[5.046,-23.027,1.68,.256,0,'dress']]
runs(rodd,lodge,-1,2.224,15.831,['bay','stack','wall','glass'])
runs(rodd,lodge,1,2.349,15.879,['wall','bay','mix','bay'],1)
function pointer(){
 return pic('ssc:gundog',241,99,(g,w,h)=>{
  g.fillStyle='#fff9eb'
  g.beginPath();g.moveTo(14,18);g.lineTo(64,37);g.lineTo(128,31);g.lineTo(157,14);g.lineTo(171,10);g.lineTo(206,15);g.lineTo(226,19)
  g.lineTo(224,28);g.lineTo(193,38);g.lineTo(177,43);g.lineTo(150,59);g.lineTo(170,74);g.lineTo(169,82);g.lineTo(143,71)
  g.lineTo(138,62);g.lineTo(130,81);g.lineTo(138,86);g.lineTo(117,86);g.lineTo(125,59);g.lineTo(84,48);g.lineTo(60,62);g.lineTo(49,82)
  g.lineTo(56,86);g.lineTo(34,86);g.lineTo(49,66);g.lineTo(54,45);g.closePath();g.fill()
 })
}
function tailor(q,l,u){
 const {w}=u
 portal(q,l,u,T,0x615342,M.PLANK,brushed,3.367,.294,1,.364,2.697,-.143,true,0)
 boards(q,.057,w-.052,3.384,T-3.398,.186,l,copper,.131,M.PLANK,.156)
 q.box(w*.5,4.277,.183,w-.308,1.446,.157,brf,M.METAL)
 q.front(w*.5,4.511,.269,1.417,.576,cream,M.SIGN,pointer())
 sign(q,w*.5,3.932,.267,4.071,.422,'RODD & GUNN',cream,'Serif',574,3,true)
 blade(q,l,w-.286,3.649,.382,brf,'R&G',cream)
 for(let x of [.19,w-.186])sconce(q,l,x,2.556,.138,.467,brass)
 litShop(q,l,u,3.991,0xb4a48d,M.STUCCO,brushed,2,15,dark)
 if(!l)return
 goods(q,l,lodge,rug,(f,w,d,k)=>{
  if(k!=='books')return false
  library(f,l,w,d,2.944,walnut,brass)
  return true
 })
 boxRug(q.sub(3.143,-4.815),3.633,3.289,0x803426,0xc49864)
 for(let z of [-4.903,-9.416,-15.272,-18.938])lantern(q,l,3.067,z,2.683,3.973,.491,brass)
 for(let i=0;i<6;i++){
  let z=-2.925-i*3.66
  q.box(3.092,3.707,z,w-.236,.183,.196,dark,M.PLANK)
  q.box(3.091,3.613,z,w-.194,.047,.193,copper,M.METAL)
 }
}
const mono={wood:0xd0c5b3,trim:0x383939,base:0xc7bdab,finish:0x948976,ink:ink,drape:0xbdb6a7,brand:'FRAME',tones:blue,pairs:[blue,shades,twill],skirt:1}
const fr=[
 [1.08,-1.048,1.263,1.317,0,'window',2],[4.996,-1.132,1.418,1.252,0,'window',3],
 [3.012,-5.688,1.788,1.361,0,'stacked'],[3.082,-9.078,2.529,.719,P,'rail'],
 [3.178,-12.391,1.82,.922,.023,'low'],[2.137,-15.89,3.417,.859,0,'shop'],
 [2.174,-18.719,3.614,.718,0,'stack'],[5.549,-17.171,2.222,.198,P,'glass'],
 [5.06,-21.982,1.676,.248,0,'dress'],[3.214,-21.982,1.691,.248,0,'dress']]
runs(frame,fr,1,2.674,15.187,['wall','rail','wall'])
runs(frame,fr,-1,2.486,14.737,['wall','stack','glass','bay'],1)
function frames(q,l,u){
 const {w}=u
 portal(q,l,u,T,cream,M.LIMESTONE,ink,3.542,.133,1,.17,0,-.166,false,0)
 rail(q,0,w,3.489,.483,.073,ink,.064)
 letters(q,w*.5,4.298,.088,3.386,.548,'FRAME',ink,'Sans',547,6,false,.052)
 litShop(q,l,u,4.016,cream,M.STUCCO,brushed,2,15,stone)
 if(!l)return
 goods(q,l,fr,mono,(p,w,d,k)=>{
  if(k!=='stacked')return false
  const R=rng(633)
  for(let i=0;i<3;i++){
   const f=p.sub((i-1)*.537,.093*cos(i*2))
   const h=.526+i*.193
   f.box(0,h*.5,0,.51,h,.887,[stone,0xbda58b,0xc4bdb4][i],M.TRAVERTINE)
   stack(f.sub(0,0,-.087,h),blue[i*2],l,R,4)
  }
  return true
 })
 q.box(3.119,2.682,-18.312,3.191,1.07,.053,cream,M.STUCCO)
 sign(q,3.119,2.731,-18.275,2.372,.211,'FRAME',black,'Sans',644,5)
}
const simple={wood:0xc7a472,trim:0x3a3931,base:0xc5bba3,finish:0xf1ead8,ink:ink,drape:0x917c64,brand:'EVERLANE',tones:shades,pairs:[shades,sherpa,blue,moss],skirt:1}
const ever=[
 [1.887,-1.234,2.511,1.519,0,'window',1],[7.421,-1.297,2.609,1.391,0,'window',2],
 [4.566,-5.251,3.395,1.237,.011,'shirts'],[3.292,-8.806,2.672,.763,-P,'rail',1],[6.352,-8.642,2.977,.736,P,'rail',2],
 [4.529,-12.615,3.564,1.419,0,'table',1],[4.17,-15.849,4.651,.691,0,'rail',3],
 [2.877,-19.711,4.701,.806,0,'shop'],[6.985,-19.924,2.553,.798,0,'low'],
 [2.849,-22.081,4.494,.77,0,'stack'],[8.232,-21.396,1.012,.824,0,'pot'],
 [5.077,-24.74,1.517,.249,0,'dress'],[6.627,-24.742,1.494,.25,0,'dress'],[8.162,-24.742,1.472,.249,0,'dress']]
runs(everlane,ever,1,2.326,18.391,['wall','mix','bay','glass'],1)
runs(everlane,ever,-1,2.351,17.889,['bay','wall','stack','wall','bag'])
function capsule(q,l,u){
 const {w,d}=u
 portal(q,l,u,T,0xf3eede,M.STUCCO,chrome,3.689,.262,2,.123,0,-.173,false,0)
 for(let x of [.319,w-.288])q.box(x,1.841,.029,.045,3.694,.424,chrome,M.CHROME)
 letters(q,w*.5,4.212,.111,4.068,.451,'EVERLANE',ink,'Sans',569,7,false,.051)
 awning(q,l,w*.5,w-.219,3.116,1.437,0xd5ccbb)
 litShop(q,l,u,4.431,0xf8f6ec,M.STUCCO,cream,3,15,shell)
 if(!l)return
 goods(q,l,ever,simple)
 for(let x of [1.542,4.513,7.597]){
  q.box(x,3.788,-d*.5,.104,.062,d-.873,0xb4ae9c,M.METAL)
  q.box(x,3.749,-d*.5,.087,.039,d-1.012,glow,M.GLOW)
  for(let i=1;i<7;i++)q.pole(x,-i*3.737,3.809,.652,.01,chrome,M.CHROME)
 }
 ticket(q,l,-19.73,2.961,2.428,'Checkout',dark,honey,4.436)
}
const edit={wood:0x896448,trim:0x675c4f,base:0xe8dbbc,finish:0xded4c6,ink:cream,drape:0x352b24,brand:'ME+EM',tones:british,pairs:[british,blue,moss],skirt:1}
const change=[
 [.999,-1.149,1.383,.912,0,'edit'],[5.131,-1.198,1.332,1.042,0,'edit',1],
 [3.172,-5.653,1.953,1.118,0,'table',2],[3.196,-9.233,2.362,.683,-P,'rail'],
 [3.112,-12.765,2.048,1.139,0,'low'],[2.189,-16.844,3.559,.849,0,'shop'],[2.168,-19.267,3.581,.588,0,'books'],
 [5.333,-18.997,2.377,.434,P,'pot'],[5.566,-15.131,1.979,.276,P,'glass'],
 [1.237,-24.382,1.869,.32,0,'dress'],[4.926,-24.387,1.871,.339,0,'dress'],
 [3.099,-24.432,1.721,.209,0,'glass'],[3.093,-21.813,.841,.579,0,'flowers']]
runs(meem,change,-1,2.493,15.827,['wall','bay','bag','wall'],1)
runs(meem,change,1,2.454,13.802,['wall','wall','mix'],2)
function city(q,l,u){
 let {w,d}=u
 portal(q,l,u,T,0xe2d4bd,M.LIMESTONE,ink,3.276,.303,1,.228,0,-.037,false,0)
 for(let x of [.17,w-.18,u.entry-u.width*.5-.064,u.entry+u.width*.5+.064]){
  q.box(x,1.681,-.142,.166,3.363,.482,ink,M.METAL)
  if(l)q.box(x,1.64,-.627,.13,3.272,.553,ink,M.METAL)
 }
 for(let x of [1.063,w-1.067])wall(q,x-.922,x+.922,0,.304,ink,M.METAL,.419,.085)
 letters(q,w*.5,4.091,.123,2.499,.608,'ME+EM',ink,'Sans',684,1,false,.066)
 const a=q.sub(w-.166,.113,-P)
 a.box(.511,3.99,0,1.219,.439,.048,plaster,M.METAL)
 for(let s of [-1,1])sign(a.sub(.511,0,s>0?0:pi),0,3.994,.033,1.047,.198,'ME+EM',ink,'Sans',687,2)
 litShop(q,l,u,3.92,0xe9dfcf,M.STUCCO,dark,2,15,walnut)
 if(!l)return
 goods(q,l,change,edit,(p,w,d,k,j)=>{
  if(k==='edit'){
   for(let s of [-1,1])form(p.sub(s*.298,s*.249+.087,s*.137,.116),l,british[j*3+(s+1)*.5],j!==1,s===1?.936:1.013)
  }else if(k==='books')library(p,l,w,d,3.03,0x775638,brass)
  else if(k==='flowers'){
   p.box(0,.514,0,.43,1.036,.439,ink,M.METAL)
   crock(p.sub(0,0,0,1.037),cream,l,1.287)
   for(let i=0;i<13;i++){
    let x=sin(4*i)*.198,z=cos(i*2.468)*.145
    p.pipe([0,1.327,0],[x,1.641+.087*sin(i),z],.006,0x486342,M.MATTE)
    p.ball(x,1.64+.087*sin(i),z,.078,i%2?milk:0xc7d7a8,M.FABRIC,.096,.079,6)
   }
  }else return false
  return true
 })
 for(let r of [-7.477,-13.623,-16.911]){
  let p=q.sub(3.117,r)
  p.box(0,3.815,0,w-.191,.053,.059,ink,M.METAL)
  for(let i=0;i<7;i++)p.pole((i-3)*.806,0,3.681,.133,.04,ink,M.METAL)
 }
}
const hudson={wood:0x694a34,trim:0xbc944d,base:0xbf9e79,finish:0xd7c7ad,ink:cream,drape:0x676c5e,brand:'VERONICA BEARD',tones:stripes,pairs:[stripes,blue,british,sherpa],skirt:1}
const prep=[
 [1.533,-1.237,2.131,1.219,0,'window',2],[6.503,-1.271,2.102,1.281,0,'window',1],
 [4.036,-5.576,3.431,1.327,.036,'shirts'],[4.196,-9.376,3.263,.753,-P,'rail',2],
 [3.732,-13.133,2.667,1.296,.193,'low'],[6.551,-14.964,.737,.698,0,'pot'],
 [2.639,-18.229,3.897,.976,0,'shop'],[2.795,-20.911,4.246,.586,0,'books'],
 [7.461,-19.094,2.717,.318,P,'glass'],
 [3.177,-24.763,1.701,.303,0,'dress'],[4.934,-24.761,1.699,.304,0,'dress'],[6.72,-24.72,1.721,.314,0,'dress']]
runs(beard,prep,-1,2.62,16.791,['bay','bag','wall','art'])
runs(beard,prep,1,2.697,13.947,['wall','stack','bay'],2)
function iconic(q,l,u){
 const {w}=u
 portal(q,l,u,T,0xe9e4d5,M.BRICK,ink,3.511,.362,2,.351,2.731,-.071,false,0)
 rail(q,.077,w-.074,3.66,.517,.112,0xefead9,.087,M.LIMESTONE)
 letters(q,w*.5,4.294,.089,5.796,.485,'VERONICA BEARD',ink,'Sans',618,4,false)
 for(let x of [1.662,6.341])awning(q,l,x,2.719,2.991,.91,0x343532)
 litShop(q,l,u,4.179,0xe4dbc5,M.STUCCO,dark,2,15,walnut)
 if(!l)return
 goods(q,l,prep,hudson,(p,w,d,k)=>{
  if(k!=='books')return false
  library(p,l,w,d,2.887,honey,brass,1)
  return true
 })
 for(let [x,z,w,d]of [[4.011,-5.206,4.719,3.196],[4.03,-13.286,4.818,3.717]]){
  let t=q.sub(x,z)
  boxRug(t,w,d,0x8e4d3d,0xab895f)
  for(let s of [-1,1])for(let i=0;i<8;i++)t.sub((i-3.5)*.45,s*d*.425,.785).flat(0,.017,0,.238,.239,i%2?0x526368:0xdcbd84,M.FABRIC)
 }
 for(let z of [-4.698,-8.033,-13.117,-17.968]){
  let t=q.sub(4.037,z)
  t.pole(0,0,2.723,1.486,.023,brass,M.METAL)
  for(let i=0;i<7;i++){
   let c=t.sub(0,0,i*TAU/7)
   c.pipe([0,2.657,.026],[0,2.881,.441],.014,brass,M.CHROME)
   c.pole(0,.44,2.874,.237,.111,glow,M.GLOW,.083,11)
  }
 }
}
export function tailorShops(plan){
 showrooms(plan,[
  [rodd,tailor,lodge,[[2.054,-17.917,.324,25,brf],[1.768,-15.754,2.92,29],[4.465,-7.531,-1.665,31],[1.626,-6.429,1.451,21]],M.STRIP_OAK,0x976b46],
  [frame,frames,fr,[[2.032,-17.099,.184,23,ink],[1.719,-14.883,3.083,21],[4.548,-8.623,-1.241,33],[2.157,-3.387,1.857,35]],M.CUT_STONE,0xcfc7b6],
  [everlane,capsule,ever,[[2.073,-20.821,.214,31,indigo],[3.224,-18.579,3.141,24],[5.032,-14.227,.343,22],[7.498,-9.572,-1.618,26],[1.633,-9.002,1.213,33],[6.401,-3.783,3.089,36]],M.STRIP_OAK,0xcbb592],
  [meem,city,change,[[1.823,-17.943,.189,22,ink],[4.571,-15.757,2.943,26],[1.541,-5.017,1.474,31],[4.491,-11.086,-1.763,24]],M.STRIP_OAK,0xc7b69a],
  [beard,iconic,prep,[[2.343,-19.342,.091,23,dark],[4.171,-17.184,2.88,25],[1.873,-9.741,1.619,28],[6.432,-5.81,-1.847,30],[5.994,-14.103,-.387,36]],M.PARQUET,0xb38b66]
 ])
}
