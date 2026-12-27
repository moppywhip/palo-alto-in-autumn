// 818–820 and 828–830 Cowper, built as twins, with different later
// shutters, windows, yards and doors. The 3DEP profile rises only
// about half a metre above the dark tail courses on all four sides.
import {Frame,unit} from './mesh.js'
import {M,pi,sin,cos,max,round,abs,rng,tint} from './palette.js'
import {sash,skirt} from './carpentry.js'
import {hipped,downspout,sconce} from './woodwork.js'
import {sign} from './atlas.js'
import {vault,grille,ceilingLamp} from './eastMasonry.js'
import {timberDoor} from './eastHeritage.js'
import {skin,pair,molding,landing,pave,border,curbGate,chimney} from './eastHomeParts.js'
import {drive,slider} from './eastHomeModern.js'
import {ionic} from './eastHomeHomer.js'
import {bush,pots,gardenTree,tuft} from './garden.js'
const h=pi/2,dark=0x423629,iron=0x454139,grey=0x666758,edge=0x615744
const red=0x8b3228,olive=0x4b5140,walnut=0x563e31,brick=0x914d3a
function hood(q,l,w,c,p){
 // Decorative timber tails are cut twice on the underside.
 const n=round(w/.503)
 q.box(0,6.547,.334,w+.091,.12,.891,p,M.PLANK)
 q.box(0,6.687,.858,w+.037,.211,.096,c,M.PLANK)
 q.box(0,6.712,.929,w+.067,.094,.106,tint(c,1.18),M.METAL)
 q.box(0,6.156,.061,w,.162,.133,tint(p,.877),M.STUCCO)
 if(!l)return
 for(let j=0;j<n;j++){
  const x=((j+.5)/n-.5)*w
  q.box(x,6.451,.459,.137,.249,.812,c,M.PLANK)
  if(l>1){
   q.box(x,6.322,.314,.145,.096,.593,c,M.PLANK)
   q.beam([x,6.192,.031],[x,6.311,.491],.097,.144,tint(c,.826),M.PLANK)
   q.box(x,6.442,.861,.119,.133,.082,tint(c,1.28),M.PLANK)
  }
 }
}
function multi(q,l,w,n,sashColor,slat=false,blind=0,b=1.116,t=2.716){
 let y=(b+t)*.5,H=t-b
 q.front(0,y,.028,w+.24,H+.239,dark,M.PLA)
 q.front(0,y,.042,w+.13,H+.126,sashColor,M.PLANK)
 q.front(0,y,.055,w,H,0x909b96,M.WINDOW,[0,0,1,1])
 for(let s of pair){
  q.box(s*(w*.5+.034),y,.101,.116,H+.231,.144,sashColor,M.PLANK)
  q.box(0,y+H*.5*s,.096,w+.187,.103,.127,sashColor,M.PLANK)
 }
 q.box(0,b-.135,.107,w+.381,.13,.224,tint(sashColor,.854),M.PLANK)
 q.box(0,t+.125,.068,w+.27,.078,.139,tint(sashColor,1.181),M.PLANK)
 if(!l)return
 if(blind>0){
  q.front(0,b+H*.309,.069,w-.089,H*.571,blind,M.BLINDS)
  q.box(0,b+.573*H,.078,w-.082,.038,.067,tint(blind,.854),M.PLANK)
 }
 for(let j=1;j<n;j++)q.box(w*(j/n-.5),y,.099,.07,H,.116,sashColor,M.PLANK)
 for(let j=1;j<n*3;j++)if(j%3)q.box(w*(j/(n*3)-.5),t-.178*H,.091,.032,.339*H,.071,sashColor,M.PLANK)
 for(let t0 of [.657,.821])q.box(0,b+H*t0,.106,w,t0<.7?.072:.027,.066,sashColor,M.PLANK)
 if(slat)for(let s of pair){
  let u=s*(w*.5+.293)
  q.box(u,y,.082,.342,H+.128,.139,sashColor,M.PLANK)
  if(l===2){
   let N=round(H/.071)
   for(let j=0;j<N;j++)q.box(u,b+(j+.461)*H/N,.164,.269,.052,.057,tint(sashColor,1.069),M.PLANK)
  }
 }
}
function tilePorch(q,l,south,color){
 // The landing is under a barrel tile canopy. The fanlight leads
 // into the little recessed entrance beneath a full plaster arch.
 const col=south?0x827963:0x777561
 const y=3.107,t=3.683,d=2.043,w=6.868
 const a=south?0x7e3f2b:0x944936
 skirt(q,0,w,y,d,-.059,t-y,a,dark,l,M.TILE)
 q.box(0,3.038,.788,w-.116,.17,1.976,walnut,M.PLANK)
 q.box(0,2.903,1.551,w-.433,.232,.263,walnut,M.PLANK)
 q.box(0,2.896,1.596,w-.524,.115,.288,tint(walnut,1.093),M.PLANK)
 const R=rng(south?828:818)
 if(l){
  const n=round(w/.183)
  for(let j=0;j<n;j++){
   const u=w*((j+.5)/n-.5)
   q.pipe([u,y+.025,d+.096],[u,t+.039,-.027],.061,tint(a,R.b(.824,1.351)),M.TILE,.059,6)
   if(l===2){
    for(let i=0;i<5;i++){
     const k=i*.2
     q.pipe([u,y+.032+k*(t-y),d+.085-k*d],[u,y+.052+k*(t-y),d+.005-k*d],.071,tint(a,R.b(.931,1.28)),M.TILE,.068,6)
    }
    q.disk(u,y+.026,d+.105,.042,.036,0x3f2d23,M.PLA,7)
   }
  }
 }
 for(let s of pair){
  const x=2.419*s
  ionic(q,l,x,1.488,.831,1.965,.184,col)
  q.box(x,.648,1.484,.764,.941,.848,color,M.STUCCO)
  q.box(x,1.093,1.486,.842,.136,.901,tint(color,.893),M.STONE)
  q.box(x,.649,.821,.653,.921,1.694,color,M.STUCCO)
  q.box(x,1.137,.826,.683,.123,1.744,tint(color,.918),M.STONE)
  if(l)q.box(x,2.794,1.516,.613,.121,.491,col,M.PLANK)
 }
 const entry=vault(q,l,-.796,2.207,.729,2.095,.818,3.414,.87,color,M.STUCCO,tint(color,.877),.142)
 entry.front(0,1.88,-.009,2.247,2.563,0x392d25,M.PLANK)
 timberDoor(entry.sub(.022,.033),l,1.366,.759,2.809,south?red:0x963828,0x654033,'',.08)
 for(let s of pair)entry.front(.88*s,1.836,.039,.274,2.131,0x331f1b,M.GLASS)
 entry.ring(.015,2.313,.16,.231,.23,.042,0xb2905b,M.METAL,13,0,2*pi)
 entry.disk(.014,2.314,.162,.231,.217,0x774d2c,M.METAL,11)
 sign(entry,.015,2.305,.184,.369,.151,south?'828':'818',0xffdfaf,'Fraunces',665,2)
 q.box(0,.391,.876,4.717,.676,1.771,color,M.STUCCO)
 q.box(-.296,.731,.896,4.041,.051,1.829,0xae9e85,M.STONE)
 sconce(q,-2.367,2.273,.078,l)
 ceilingLamp(q,-.72,3.077,.741,.344,.208)
 landing(q.sub(-.617,1.824),l,2.521,1.279,.781,4,0xbab09c,0x4f4a3e)
 q.box(.788,.592,1.969,.465,.621,.667,color,M.STUCCO)
 for(let j=0;j<2;j++){
  const x=j?1.12:.667
  q.box(x,1.295,.189,.346,.278,.149,iron,M.METAL)
  q.front(x,1.323,.268,.214,.067,0xb99b68,M.METAL)
  if(l===2)sign(q,x,1.333,.273,.193,.064,String((south?828:818)+j*2),dark,'Narrow',648,2)
 }
}


export function twinFlats(b,r,l,nav){
 const south=r[0]===55811
 const f=south?new Frame(b,495.962,484.515,-h-.00172):new Frame(b,495.888,468.972,-h+.02162)
 const w=south?11.591:11.106,d=south?17.641:17.628
 const paint=south?0xf0d9a7:0xe7d09f,trim=south?0x5e6359:0x5c5c4a
 const e=south?.609:.681
 if(nav){
  nav.rect(f,e,.965,5.472,2.171,.078)
  nav.rect(f,e-.763,2.513,2.593,1.467,.058)
  nav.rect(f,-3.956,3.862,3.441,1.213,.053)
  nav.rect(f,3.872,3.876,3.917,1.167,.056)
  nav.rect(f,-2.487,-18.683,1.816,2.163,.061)
  return
 }
 skin(f,0,-(d+.995)*.5,w,d-.966,.057,6.661,paint,M.STUCCO)
 skin(f,0,-.577,w,1.152,3.337,6.651,paint,M.STUCCO)
 for(let s of pair){
  let left=s<0?-w*.5:e-.796+1.095,right=s<0?e-.796-1.095:w*.5
  skin(f,(left+right)/2,-.504,right-left,1.018,.018,3.362,paint,M.STUCCO)
 }
 hipped(f.sub(0,-d/2),w+1.797,d+1.91,6.715,south?7.296:7.192,0x958775,trim,0,.118)
 hood(f,l,w+1.782,walnut,paint)
 const back=f.sub(0,-d,pi)
 hood(back,l,w+1.782,walnut,paint)
 const band=tint(paint,.921)
 molding(f,l,0,3.463,.019,w+.079,band)
 f.box(0,.281,.046,w+.019,.429,.092,tint(paint,.83),M.STUCCO)
 tilePorch(f.sub(e,.041),l,south,paint)
 // Divided-light double-hungs. The upper central opening of 818 was
 // changed to a metal sash by the time of the inventory visit.
 multi(f.sub(-3.792,.023),l,1.893,2,trim,!south,0)
 multi(f.sub(4.381,.024),l,1.317,2,trim,false,0,1.563,2.536)
 for(let j=0;j<3;j++){
  const x=[-3.769,-.123,3.551][j]
  if(!south&&j===1){
   f.front(x,4.807,.042,1.957,1.721,trim)
   slider(f,l,x,4.823,.064,1.716,1.464,2,0xaaa68a,.184)
   f.box(x,3.909,.145,2.052,.112,.203,trim,M.PLANK)
  }else{
   const wide=south||j!==1
   multi(f.sub(x,.029),l,wide?2.41:1.744,wide?2:1,trim,!south&&j!==1,j===1?0x898575:0,3.977,5.587)
  }
 }
 for(let x of [-4.047,3.951])grille(f,x,.497,.099,.488,.219,0x514436,l)
 for(let s of pair){
  const side=f.sub(s*w*.5,-d/2,-s*h)
  const span=d+1.757
  hood(side,l,span,walnut,paint)
  molding(side,l,0,3.479,.016,d+.055,band)
  side.box(0,.284,.041,d+.01,.457,.098,tint(paint,.808),M.STUCCO)
  for(let j=0;j<5;j++){
   let x=s*(-6.817+j*3.406)
   let n=j===1||j===4?1:2
   for(let k=0;k<2;k++){
    if(!k&&j===1&&s===-1){timberDoor(side.sub(x,.051),l,1.025,.389,2.544,iron,trim);continue}
    if(n===1)sash(side,x,2.157+2.881*k,.021,.99,1.038,1,trim,l,2)
    else multi(side.sub(x,.018),l,1.846,n,trim,false,0,1.128+2.876*k,2.683+2.876*k)
   }
   grille(side,x,.539,.094,.422,.254,iron,l)
  }
  downspout(side,-s*7.981,.124,6.731,trim,l,.591)
 }
 for(let x of [-3.969,-1.467,1.508,4.118])sash(back,x,4.772,.022,1.914,1.475,2,trim,l,2)
 for(let x of [-1.473,-3.816])sash(back,x,2.056,.019,1.744,1.477,2,trim,l,1)
 timberDoor(back.sub(2.526,.114),l,.968,.818,2.804,trim,trim)
 landing(back.sub(2.522,.106),l,1.688,1.749,.812,4,0xab9e88,iron)
 chimney(f.sub(-3.791,-11.533),l,.996,.764,5.249,7.711,tint(paint,.851))
 chimney(f.sub(3.991,-7.955),l,.659,.752,5.733,7.515,tint(paint,.813))
 pave(f.sub(e-.615,3.114),1.953,4.537,.144,south?0xb3a994:0xb39e8a,M.CONCRETE)
 if(!south)drive(f.sub(-7.531,-20.566),2.981,28.457,0xad9d87)
 else drive(f.sub(-7.312,-17.226),2.626,24.865,0x9e8971)
 if(!l)return
 for(let s of pair){
  const x=s*3.626
  border(f.sub(x,3.796),l,4.438,1.067,.924,south?0x486735:0x456034,0,south?8281+s:8181+s,true)
  border(f.sub(x,1.356),l,3.377,1.341,1.314,south?0x465f36:0x556536,south?0:0xebae67,8297+s,true)
  border(f.sub(s*5.334,4.497,h),l,4.492,.878,.926,south?0x4a632e:0x526e39,0,8184+s,true)
 }
 if(south){
  // This walk is enclosed by a second run of privet near the sidewalk.
  for(let s of pair)border(f.sub(s*3.348,6.644),l,4.238,.898,.723,0x526737,0,8289+s,true)
  gardenTree(f,3.878,2.883,2.941,1.382,0xa66d32,8286,l)
 }else{
  gardenTree(f,-4.76,2.801,3.511,1.283,0x94703c,8186,l)
  gardenTree(f,4.807,1.689,3.149,1.311,0x77572f,8187,l)
 }
 if(l>1){
  const R=rng(south?828:818)
  for(let x of [-1.598,1.763])pots(f,x,2.934,R,l,.89,0xdd8e68)
  for(let i=0;i<24;i++){
   let s=i%2===0?1:-1
   tuft(f,s*(1.226+R()*3.974),.13,3.369+R()*.882,.229+R()*.416,.376+R()*.412,0x667331,R)
  }
 }
}

