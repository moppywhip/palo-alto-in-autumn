// Bungalows on the west side of Emerson. Photo notes and occluded
// parts in references/lincoln.md. All measurements are in metres.
import {lincolnRoofs} from '../geo/lincoln.js'
import {Frame} from './mesh.js'
import {M,pi,tint,abs,rng} from './palette.js'
import {sash,spindles,stairs} from './carpentry.js'
import {transomDoor,sconce,downspout} from './woodwork.js'
import {shell,barge,cedarFence,clipped} from './lincolnDetails.js'
import {roof} from './roof.js'
import {strapLeaves} from './straps.js'
import {bush,greens,tuft} from './garden.js'
import {sign} from './atlas.js'
import {cushion} from './upholstery.js'

const chalk=0xf6f2e8,swatch=0xcdba95,flax=0xd2bf9a,slate=0x625c58
const lilac=0x85828d,grape=0x615b65,iron=0x393a38,metal=0x908981,timber=0x8f4c2a
const window=0x809291,smoke=0x474246,linen=0xeee4d3,pine=0x526451
const walk=0xa1998c,ceramic=0x717a84,soil=0x724737
const board=(f,x,y,z,w,h,d,c=chalk)=>f.box(x,y,z,w,h,d,c,M.PLANK)
const cast=(f,x,y,z,w,h,d,c=swatch)=>f.box(x,y,z,w,h,d,c,M.STUCCO)

export const porchHomes={50511:bungalow,50540:garage40,50543:frontWing,50544:garage80}
export function porchYards(d){
 if(!d.shrub)return
 let keep=[]
 for(let j=0;j<d.shrub.length;j+=3){
  const x=d.shrub[j]/8,z=d.shrub[j+1]/8
  if(x> -41.086&&x< -9.086&&z>773.269&&z<803.433)continue
  keep.push(...d.shrub.slice(j,j+3))
 }
 d.shrub=keep
}

function pitchedLight(f,x,z,y,s,l,w=.486,d=.655){
 const q=f.sub(x,z,-pi/2),p=(u,v,k=0)=>q.p(u,y-s*v+k,v)
 q.b.quad(p(-w,d),p(w,d),p(w,-d),p(-w,-d),window,M.GLASS)
 for(let i of [-1,1]){
  q.b.quad(p(-w,i*d,-.178),p(w,i*d,-.178),p(w,i*d),p(-w,i*d),metal,M.METAL)
  q.b.quad(p(i*w,-d,-.178),p(i*w,d,-.178),p(i*w,d),p(i*w,-d),metal,M.METAL)
  if(l){
   q.beam([-w,y-s*d*i,d*i],[w,y-s*d*i,d*i],.056,.044,chalk,M.METAL)
   q.beam([w*i,y+s*d,-d],[w*i,y-s*d,d],.061,.043,chalk,M.METAL)
  }
 }
}
function flue(f,x,z,y,r,l){
 f.pole(x,z,y-.263,.632,r,iron,M.METAL,r,10)
 if(!l)return
 f.pole(x,z,y+.349,.055,r*1.41,metal,M.METAL,r*1.42,10)
 f.pole(x,z,y+.391,.18,r*.819,smoke,M.IRON,r*.795,10)
 f.pole(x,z,y+.556,.087,r*1.578,iron,M.METAL,r*.644,10)
}
function leaded(q,x,width,l,count=12,y=2.258){
 const f=q.sub(x,.023),h=1.294,t=y+h*.5
 f.front(0,y,.014,width,h,window,M.WINDOW,[0,0,1,1])
 for(let s of [-1,1]){
  board(f,0,y+s*(h*.5+.024),.081,width+.145,.086,.142)
  board(f,s*(width*.5+.026),y,.064,.087,h+.087,.104)
 }
 board(f,0,y-h*.5-.107,.113,width+.244,.054,.204)
 if(!l)return
 for(let v of [t-.174,t-.342])board(f,0,v,.068,width,.024,.047,linen)
 if(l===2){
  for(let j=1;j<count;j++)board(f,width*(j/count-.5),t-.174,.063,.016,.334,.033)
  for(let s of [-1,1])board(f,s*(width*.5-.038),y,.056,.032,h,.029)
 }
}
function fourLights(f,x,l){
 const q=f.sub(x,.025)
 q.box(0,1.927,.036,1.143,2.138,.075,lilac,M.MATTE)
 for(let s of [-1,1])board(q,s*.59,1.885,.076,.069,2.189,.134)
 board(q,0,2.991,.079,1.243,.077,.136)
 board(q,0,.901,.126,1.229,.069,.206,grape)
 if(!l)return
 for(let s of [-1,1])for(let k of [-1,1]){
  let a=.127*s,y=2.353+k*.132
  board(q,a,y,.096,.242,.25,.056,0xaca39c)
  q.front(a,y,.127,.187,.198,window,M.WINDOW,[0,0,1,1])
 }
 q.box(-.468,1.823,.091,.077,.243,.049,0x998567,M.METAL)
 q.ball(-.468,1.764,.145,.048,0xc6b190,M.METAL,.048,.057,8)
 for(let s of [-1,1])q.pole(.552,.114,1.866+s*.723,.136,.017,iron,M.METAL)
 board(q,0,1.781,.079,.288,.072,.012,grape)
 q.box(0,1.786,.094,.268,.054,.019,0xc0ac86,M.METAL)
}

// Slatted seat facing Emerson. Two cushions, four short lengths of
// chain up to the junctions and two vertical runs to the porch ceiling.
function swing(q,l){
 board(q,0,1.345,0,1.573,.081,.568,timber)
 if(!l){board(q,0,1.568,-.237,1.55,.481,.088,timber);return}
 for(let j=0;j<12;j++){
  const x=(j-5.5)*.128
  q.beam([x,1.304,-.19],[x,1.796,-.324],.105,.049,tint(timber,1+j%4*.051),M.PLANK)
 }
 board(q,0,1.799,-.312,1.604,.061,.069,timber)
 for(let s of [-1,1]){
  const x=s*.746
  board(q,x,1.454,.191,.064,.244,.064,timber)
  board(q,x,1.59,0,.129,.042,.606,timber)
  for(let d of [-1,1])q.pipe([x,1.32,.229*d],[x,2.023,0],.007,iron,M.IRON,.007,5)
  q.pole(x,0,2.011,1.183,.008,iron,M.IRON,.008,5)
  q.pole(x,0,3.127,.054,.049,iron,M.METAL,.049,7)
 }
 if(l===2){
  for(let j=0;j<7;j++)board(q,0,1.391,.072*j-.209,1.417,.022,.061,tint(timber,1.19))
  // Pair of loose cushions, one leaning against the other.
  for(let [x,c,a]of [[-.368,0x374767,-.17],[.071,0xe1d8b9,.063]]){
   let v=q.sub(x,-.084,a)
   cushion(v,2,0,1.619,.016,.45,.399,.16,c,-1,-.274,a,.072,.044)
   v.ball(0,1.62,.136,.018,tint(c,.851),M.FABRIC,.018,.011,7)
  }
 }
}

const deck40=.907
function bungalowSteps(q,l){
 // The white handrails are metal pipe. The two solid cheek walls
 // stop below the lower rail. Follow the outer step back to the porch.
 for(let s of [-1,1]){
  cast(q,s*1.309,.419,.607,.311,.742,1.267)
  board(q,s*1.309,.811,.613,.385,.074,1.328)
  if(l)board(q,s*1.309,.763,.614,.344,.051,1.311,linen)
  if(l){
   const x=1.127*s
   q.pole(x,1.061,.227,.973,.019,chalk,M.METAL,.019,8)
   q.pole(x,.153,.852,.837,.019,chalk,M.METAL,.019,8)
   q.pipe([x,1.198,1.096],[x,1.697,.162],.025,chalk,M.METAL)
   q.pipe([x,1.697,.162],[x,1.697,-.236],.025,chalk,M.METAL)
   q.pole(x,-.236,.879,.835,.024,chalk,M.METAL)
   q.pole(x,-.236,.9,.032,.062,chalk,M.METAL)
   q.ball(x,1.197,1.081,.029,chalk,M.METAL)
   q.ball(x,1.695,.161,.028,chalk,M.METAL)
  }
 }
 if(!l){board(q,0,.48,.608,2.31,.823,1.274,lilac);return}
 for(let j=0;j<5;j++){
  let y=.132+(5-j)*(deck40-.132)/5
  q.box(0,(y+.058)*.5,.145+j*.257,2.312,y-.058,.261,0x7f818d,M.CONCRETE)
  q.box(0,y-.022,.147+j*.257,2.334,.054,.308,0x989aa4,M.CONCRETE)
 }
}
function porchGable(q,l){
 const p=(x,y,k=0)=>q.p(x,y,2.632+k)
 const top=x=>5.155-(x<0?.472:.495)*abs(x)
 const opening=x=>3.185-.116*abs(x/2.23)**1.48-.215*Math.max(0,(abs(x)-2.057)/.195)**2
 // A shallow segmental arch with rounded spandrels below the plaster.
 // The beam returns to the rear on both sides of the opening.
 const xs=l?[-2.257,-2.24,-2.2,-2.144,-2.091,-1.93,-1.48,-.84,0,.84,1.48,1.93,2.091,2.144,2.2,2.24,2.257]:[-2.257,-2.113,0,2.113,2.257]
 for(let i=1;i<xs.length;i++){
  const x=xs[i-1],X=xs[i],y=opening(x),Y=opening(X)
  // The four vertices have different elevations. Project the stucco
  // in wall space so the finish runs continuously through the arch.
  const b=q.b,k=b.vi
  b.space(4,6)
  for(let [a,h] of [[x,y],[X,Y],[X,top(X)],[x,top(x)]])
   b.vert(p(a,h),[-q.v,0,q.u],swatch,M.STUCCO,a/2.4,h/2.4,.958)
  b.idx(k,k+1,k+2);b.idx(k,k+2,k+3)
  if(l)q.b.quad(p(x,y),p(x,y,-.454),p(X,Y,-.454),p(X,Y),flax,M.STUCCO)
 }
 for(let s of [-1,1]){
  const x=2.257*s,X=2.846*s
  q.b.quad(p(x,2.986),p(X,2.986),p(X,top(X)),p(x,top(x)),swatch,M.STUCCO,[-q.v,0,q.u])
  q.b.quad(p(X,2.986,-2.65),p(X,2.986),p(X,top(X)),p(X,top(X),-2.65),swatch,M.STUCCO)
  cast(q,s*2.514,1.602,2.327,.574,2.868,.599)
  board(q,s*2.514,2.982,2.327,.709,.139,.716)
  board(q,s*2.514,3.071,2.327,.658,.043,.667,linen)
  let d=s>0?4.746:4.257
  let pitch=s>0?.495:.472
  let a=5.192
  const end=a-d*pitch
  q.beam([0,a,3.518],[d*s,end,3.518],.134,.127,chalk,M.PLANK)
  q.beam([0,a-.239,3.486],[d*s,end-.239,3.486],.091,.121,chalk,M.PLANK)
  q.beam([0,a-.139,3.445],[d*s,end-.139,3.445],.139,.106,flax,M.STUCCO)
  if(l){
   for(let x of [.261,2.987,d-.317]){
    const y=a-x*pitch
    board(q,s*x,y-.358,2.869,.186,.128,1.46)
    board(q,s*x,y-.168,3.504,.137,.248,.153)
   }
   for(let j=0;j<6;j++){
    let z=.26+j*.494
    board(q,s*2.971,3.126,z,.562,.139,.119)
   }
  }
 }
}
function openPorch(q,l){
 cast(q,0,.485,1.301,5.594,.798,2.602,swatch)
 board(q,0,deck40-.033,1.108,5.456,.068,2.202,ceramic)
 board(q,0,deck40-.034,2.338,2.339,.066,.365,ceramic)
 board(q,0,3.216,1.124,5.464,.085,2.248,0xe7ddcd)
 porchGable(q,l)
 for(let s of [-1,1]){
  cast(q,s*1.735,1.201,2.346,1.105,.657,.443)
  board(q,s*1.733,1.546,2.346,1.183,.072,.529)
  if(l){
   board(q,s*1.735,1.487,2.351,1.156,.039,.483,linen)
   board(q,s*2.467,3.093,1.095,.664,.201,2.099,flax)
  }
 }
 bungalowSteps(q.sub(0,2.483),l)
 swing(q.sub(-1.287,1.116,-.024),l)
 fourLights(q,.916,l)
 leaded(q,-1.664,1.796,l,13)
 leaded(q,3.211,1.795,l,13)
 if(!l)return
 q.pole(.857,1.238,3.127,.077,.174,iron,M.METAL,.164,12)
 q.pole(.857,1.238,3.097,.048,.127,0xffdb8b,M.GLOW,.127,12)
 q.pole(.857,1.238,3.078,.027,.112,timber,M.METAL,.141,12)
 for(let j=0;j<4;j++){
  let x=1.395+.142*j
  q.box(x,1.29,2.583,.139,.147,.04,linen,M.GLAZE)
  sign(q,x,1.293,2.612,.103,.108,'1040'[j],0x3c4b5c,'Serif',650,0)
 }
 board(q,.921,.922,.536,1.024,.023,.591,0x6a5946)
}
function bungalow(b,row,l,nav){
 const f=new Frame(b),q=f.sub(-16.224,778.878,-pi/2)
 yard40(f,l,nav)
 if(nav){
  nav.rect(q,0,1.332,5.643,2.671,.046)
  nav.rect(q,0,3.138,2.908,1.338,.027)
  return
 }
 const [,north,,,rear,,,south]=shell(b,50511,l,swatch,chalk,slate,.656,M.STUCCO,M.ROOF,swatch)
 openPorch(q,l)
 for(let [i,side] of [[-1,north],[1,south]]){
  const a=side.sub(i*(-22.866-side.x),0)
  sash(a,0,4.92,.023,1.788,1.29,2,chalk,l,2,window)
  for(let x of [-3.61,-1.449,1.463,3.849])sash(a,x,2.132,.033,1.278,1.273,1,chalk,l,3,window)
  barge(a.sub(0,.553),13.707,3.369,3.327,chalk,l)
  if(l)for(let x of [-5.078,-1.923,2.361,5.072])a.front(x,.494,.018,.357,.133,iron,M.IRON)
 }
 sash(rear,.22,1.732,.015,1.936,.969,3,chalk,l,1,window)
 sash(f.sub(-29.37,781.443,pi/2),0,5.243,.036,1.615,.984,2,chalk,l,1,window)
 // Paired flashes on the right of the street gable, repeated to the
 // left of it in the aerial. Small vent stack nearer the right rake.
 for(let z of [776.413,777.11,781.431,782.127]){
  let x=-21.788
  pitchedLight(f,x,z,7.249-.481*(x+24)-.002*(z-781)+.159,.481,l,.319,.56)
 }
 for(let [x,z] of [[-21.735,775.144],[-21.114,780.261]])flue(f,x,z,7.249-.481*(x+24),.076,l)
 downspout(q,-4.378,.193,3.262,linen,l)
 downspout(q,4.186,.268,3.082,linen,l)
}


function paving(f,x,X,z,d,l,flag=walk,score=1.429){
 const w=X-x,mid=(X+x)*.5
 f.flat(mid,.122,z,w,d,flag,M.CONCRETE)
 if(!l)return
 let N=Math.max(1,Math.round(w/score))
 for(let i=1;i<N;i++)f.flat(x+w*i/N,.125,z,.008,d-.01,0x6b5c53,M.MATTE)
 if(d>2)f.flat(mid,.126,z,w,.011,0x7d6b5c,M.MATTE)
}
function yard40(f,l,nav){
 // The short drive is at the far edge of the south bed, beyond the
 // lattice gate. The low garden at the foot of the steps splays out
 // to a single narrow walk with a score down the centre.
 cedarFence(f.sub(-16.432,785.873,-pi/2),3.621,1.773,l,nav,chalk,.27)
 cedarFence(f.sub(-28.813,773.538),22.819,1.718,l,nav,0x906747)
 cedarFence(f.sub(-24.112,788.091),19.632,1.726,l,nav,0x865c3c)
 cedarFence(f.sub(-40.629,777.958,-pi/2),9.866,1.476,l,nav,0x80573c)
 clipped(f,l,nav,[[-9.822,773.904,-14.769,773.91,1.757,.921,0x535929],
  [-9.814,774.406,-9.824,776.021,1.571,.881,0x647235],
  [-13.983,787.919,-9.874,787.833,1.634,1.098,0x626f32]])
 if(nav){
  for(let [x,z,r] of [[-12.824,781.921,.317],[-14.332,783.884,.51],[-11.657,775.637,.469]])nav.disc(x,z,r)
  return
 }
 const R=rng(1040.081)
 paving(f,-12.02,-8.716,778.888,1.387,l,0xb1a9a1)
 paving(f,-13.163,-12.02,778.887,2.588,l,0xb7b1a7)
 paving(f,-16.455,-8.973,785.397,3.346,l,0x908980,1.772)
 paving(f,-16.117,-12.324,782.561,.882,l,0x988e80)
 f.flat(-11.05,.1182,776.003,3.851,3.477,soil,M.SOIL)
 f.flat(-11.238,.118,781.891,4.112,2.817,soil,M.SOIL)
 for(let [x,z,r,h,c,flowers] of [[-9.894,777.445,.498,.567,0x72753c],[-10.418,776.814,.517,.469,0x516324],
  [-11.578,775.684,1.005,2.512,0x535d27],[-12.259,776.917,.731,1.159,0x434725],
  [-11.418,777.058,.763,1.027,0xb1b6a5,0xe9dbcc],[-12.17,775.245,1.064,1.876,0x6d7033],
  [-12.756,781.647,.748,.932,pine],[-12.611,782.172,.447,.814,0x69814e],
  [-14.332,783.858,1.157,1.65,0x525f2a],[-10.431,782.322,.58,.613,0x71704a,0x8a78a9],
  [-9.825,781.587,.429,.455,0x727548,0x9884bd],[-11.245,781.156,.449,.434,0x60814a,0xf8e9db]]){
   bush(f,x,.115,z,r,h,c,R,l,flowers)
 }
 if(!l)return
 f.ball(-9.788,.268,780.146,.25,0x9a9588,M.STONE,.179,.344,7)
 f.ball(-10.057,.211,780.367,.121,0x796b5c,M.STONE,.132,.142,6)
 for(let i=0;i<19;i++){
  const x=R.b(-12.488,-9.291),z=R.b(780.559,783.205)
  bush(f,x,.118,z,R.b(.166,.299),R.b(.193,.407),R.pick(greens),R,l,i%2?0xf6ebe9:0xafa0dc)
 }
 if(l===2)for(let i=0;i<27;i++){
  const x=R.b(-12.158,-9.212),z=R.b(775.532,777.979)
  strapLeaves(f,x,.113,z,R.b(.21,.368),R.b(.322,.693),R.pick([0x5b622e,0x8a9849,0xa7ac8b,0xa5a494]),R)
 }
}

function vehicleDoors(q,l,color,width,h,n){
 const a=q.sub(0,.02)
 const d=width/n,y=.165+h
 board(a,0,y+.081,.049,width+.326,.161,.135,color)
 a.front(0,.143+h/2,.018,width,h+.077,smoke)
 for(let k=0;k<=n;k++)board(a,d*(k-n/2),.128+h/2,.071,.134,h+.114,.144,color)
 for(let k=0;k<n;k++){
  const f=a.sub(d*(k+.5-n/2),.018)
  board(f,0,.151+h/2,.045,d-.14,h,.081,tint(color,.866))
  if(!l)continue
  for(let v=1;v<4;v++)board(f,0,.151+h*v/4,.092,d-.157,.039,.033,color)
  for(let s of [-1,1]){
   const x=s*(d-.182)*.25,w=(d-.439)*.493
   for(let j=0;j<3;j++){
    board(f,x,.151+h*(j+.5)/4,.089,w,h/4-.097,.036,color)
    board(f,x,.151+h*(j+.5)/4,.105,w-.084,h/4-.184,.042,tint(color,.931))
   }
   f.front(x,.151+h*.872,.095,w,h/4-.104,window,M.WINDOW)
   for(let j=-1;j<=1;j++)board(f,x+j*w/4,.151+h*.872,.116,.018,h/4-.083,.026,color)
  }
  if(l===2)board(f,0,.844,.137,.203,.043,.039,iron)
 }
}
function garage40(b,row,l,nav){
 if(nav)return
 const [lane,side,back]=shell(b,50540,l,swatch,chalk,slate,.236,M.STUCCO)
 vehicleDoors(lane,l,linen,4.274,1.989,2)
 sash(side,0,1.723,.044,1.734,.61,3,chalk,l,0,window)
 sash(back,.86,1.486,.018,1.393,1.224,2,chalk,l,2,window)
 if(l){
  barge(lane.sub(.422,.326),5.368,2.562,1.024,chalk,l)
  downspout(lane,2.606,.04,2.582,linen,l,.257)
  sconce(lane,-2.297,1.891,.107,l)
 }
 paving(new Frame(b),-42.048,-40.654,785.816,4.494,l,0x998f7b)
}
function garage80(b,row,l,nav){
 if(nav)return
 const [lane,side,drive,back]=shell(b,50544,l,0x989785,linen,slate,.324,M.CLAP)
 vehicleDoors(drive,l,linen,3.878,2.239,1)
 sash(lane,0,1.703,.046,2.431,.67,4,linen,l,0,window)
 sash(back,2.031,1.496,.038,2.203,1.017,3,linen,l,2,window)
 if(l){
  sconce(drive,2.077,1.762,.034,l)
  for(let x of [-2.194,2.194])downspout(lane,x,.031,2.606,ceramic,l)
  sash(side,-2.012,1.621,.039,1.4,.986,2,linen,l,3,window)
 }
}

// At 1080 a small gabled cover projects from the right-hand half
// of the wing. Its ridge is about two metres north of the larger one.
function stepGable(q,l){
 const floor=.848
 const [,survey]=lincolnRoofs['1080porch']
 roof(q.b,{9:[0],10:survey},l,{color:pine,side:M.CLAP,trim:linen,shingles:slate,finish:M.ROOF})
 const e=q.sub(0,2.328)
 const p=(x,y)=>e.p(x,y,0)
 e.b.tri(p(-1.789,2.993),p(1.777,2.993),p(0,3.819),pine,M.CLAP,[-e.v,0,e.u],[0,0,1.54,0,.77,.357])
 barge(q.sub(0,2.793),4.423,3.013,.897,linen,l)
 board(e,0,2.917,-.168,3.617,.203,.385,linen)
 board(q,0,3.051,1.127,3.411,.107,2.288,0xcac0a1)
 q.box(0,.451,1.147,3.578,.771,2.342,0x925a46,M.BRICK)
 board(q,0,.817,1.193,3.69,.077,2.411,0x997458)
 const fence=(f,w)=>spindles(f,0,0,floor,w,.746,linen,l,false)
 for(let s of [-1,1]){
  let x=s*1.546
  board(q,x,2.956,1.15,.236,.235,2.237,linen)
  board(q,x,1.794,2.164,.187,2.081,.192,linen)
  board(q,x,1.182,2.164,.288,.684,.278,linen)
  board(q,x,1.497,2.164,.332,.067,.333,flax)
  board(q,x,2.757,2.164,.275,.117,.263,flax)
  fence(q.sub(x,.968,pi/2),1.812)
  fence(q.sub(1.252*s,2.156),.454)
  if(l){
   q.beam([x,2.193,2.127],[x,2.827,1.462],.113,.09,linen,M.PLANK)
   q.beam([x,2.465,2.165],[.959*s,2.861,2.165],.106,.104,linen,M.PLANK)
  }
 }
 if(l){
  for(let j=-2;j<=2;j++)board(e,0,3.377+j*.053,.028,.471,.023,.057,flax)
  sconce(q,1.089,2.29,.106,l)
  board(e,0,2.917,.054,.464,.169,.06,pine)
  sign(e,0,2.919,.087,.396,.119,'1080',linen,'Serif',624,4)
 }
 stairs(q.sub(0,2.332),1.934,floor,l,linen,true,.252,0x9b907c)
 transomDoor(q.sub(.016,0),.043,.811,0x7b3b30,linen,l,4)
}
function frontWing(b,row,l,nav){
 const f=new Frame(b),entry=f.sub(-15.881,792.328,-pi/2)
 yard80(f,l,nav)
 if(nav){
  nav.rect(entry,0,1.176,3.65,2.421,.066)
  nav.rect(entry,0,2.971,2.169,1.328,.035)
  nav.poly(lincolnRoofs['1080rear'][0],.071)
  return
 }
 const [front,,,,,,rear]=shell(b,50543,l,0x899489,linen,slate,.533,M.CLAP)
 const [gable,edge]=shell(b,'1080rear',l,pine,linen,slate,.411,M.CLAP)
 stepGable(entry,l)
 const wing=f.sub(-15.881,794.154,-pi/2)
 barge(wing.sub(0,.622),8.321,2.767,1.862,linen,l)
 board(wing,0,2.791,.059,7.247,.148,.182,linen)
 board(wing,0,2.879,.087,7.361,.043,.201,flax)
 sash(wing,-1.945,1.871,.028,2.426,1.423,3,linen,l,3,window)
 sash(wing,0,3.619,.019,.924,.666,2,linen,l,0,window)
 for(let x of [-3.673,-3.289,-.657])board(wing,x,1.619,.067,.103,2.136,.156,linen)
 for(let i of [-1,1]){
  const a=f.sub(-23.858,i<0?789.925:798.496,i<0?pi:0)
  sash(a,0,5.154,.023,1.881,1.36,2,linen,l,2,window)
  board(a,0,4.277,.075,8.285,.136,.162,linen)
  for(let x of [-2.571,.116,2.614])sash(a,x,1.886,.023,1.557,1.489,2,linen,l,1,window)
  barge(a.sub(0,.548),9.641,4.643,2.357,linen,l)
 }
 sash(rear,0,4.039,.029,2.511,1.119,3,linen,l,2,window)
 sash(rear,.736,1.742,.029,1.672,1.16,2,linen,l,2,window)
 sash(gable,0,1.542,.016,1.513,1.18,2,linen,l,2,window)
 sash(edge,.018,1.529,.024,1.416,.897,2,linen,l,1,window)
 downspout(front,-3.597,.147,2.68,ceramic,l)
 for(let z of [791.862,796.391])pitchedLight(f,-20.954,z,7.075-.48*3.046+.005*(z-796)+.174,.48,l,.601,.333)
 flue(f,-22.805,793.813,6.454,.085,l)
}
function yard80(f,l,nav){
 // The hedge returns west just before the inset walk on the north
 // side. A broad lawn continues from the steps down to the drive.
 cedarFence(f.sub(-40.614,793.314,pi/2),9.727,1.603,l,nav,0x79583f,.204)
 clipped(f,l,nav,[[-9.758,789.274,-17.381,789.327,1.706,.834,0x7a8043],
  [-15.316,794.521,-15.31,797.698,.763,.676,0x4c5e2b]])
 if(nav)return
 paving(f,-30.679,-8.866,800.746,3.209,l,0x89847a,1.386)
 paving(f,-12.489,-8.914,792.411,1.399,l,0xbeb5a3)
 f.flat(-14.781,.1185,794.693,1.759,1.824,soil,M.SOIL)
 f.flat(-14.871,.1187,790.095,2.149,1.093,0x886744,M.SOIL)
 const R=rng(1080.99)
 if(!l)return
 for(let i=0;i<14;i++){
  let x=-27.193+i*.886,z=798.685
  bush(f,x,.122,z,.392,R.b(.426,.948),R.pick(greens),R,l,i%2?0xe5d0ac:0)
 }
 for(let [x,z] of [[-14.221,790.093],[-14.629,794.534],[-13.751,794.952]])bush(f,x,.115,z,.594,1.127,pine,R,l,0xa8abcd)
 if(l===2){
  for(let j=0;j<33;j++){
   let x=R.b(-15.594,-14.073),z=R.b(794.009,795.558)
   strapLeaves(f,x,.117,z,R.b(.149,.368),R.b(.226,.497),R.pick(greens),R)
  }
  for(let j=0;j<23;j++){
   let x=R.b(-15.612,-13.824),z=R.b(789.776,790.265)
   tuft(f,x,.118,z,.272,R.b(.371,.639),R.pick(greens),R)
  }
 }
}
