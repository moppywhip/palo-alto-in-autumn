// 483 Forest. The numbered green hood actually faces Cowper,
// one bay past the oblique seam between the apartment blocks.
import {Frame,segment} from './mesh.js'
import {M,pi,rng,sin,cos,tint} from './palette.js'
import {sign} from './atlas.js'
import {wall,openings} from './eastMasonry.js'
import {entry,room} from './display.js'
import {border,pair,pave,skin} from './eastHomeParts.js'
import {slider,touchpad,cooler} from './eastHomeModern.js'
import {bush,tuft,pots} from './garden.js'
const h=pi*.5
const bone=0xe5e0d4,white=0xf2eee4,groove=0xb9ae9a,buff=0xdacfb9
const maple=0xba8651,walnut=0x423831,gun=0x41413b,metal=0x99978d
const awning=0x164c43
function lantern(q,l,x,y,z){
 q.box(x,y,z+.069,.249,.478,.149,walnut,M.METAL)
 q.box(x,y,z+.128,.179,.404,.177,0xffdf9b,M.GLOW)
 if(l)for(let s of pair){
  q.box(x,y+s*.201,z+.141,.22,.051,.204,gun,M.METAL)
  q.box(x+s*.091,y,z+.223,.024,.388,.028,gun,M.METAL)
 }
}
function castSash(q,l,w,b,t,n=4){
 const R=rng(102+q.z+31*b),d=w/n
 q.front(0,(t+b)*.5,-.007,w,t-b,walnut)
 for(let j=0;j<n;j++){
  const x=((j+.5)/n-.5)*w
  const c=R.pick([0x756858,0x766555,0x605546,0x7f7568])
  q.front(x,(t+b)*.5,.005,d-.075,t-b-.072,c,M.WINDOW,[0,0,1,1])
  if(!l)continue
  // Every narrow sash is top-hung with the lower edge kicked out.
  const z=R.b(.046,.227)
  q.b.quad(q.p(x-d*.453,b+.052,z),q.p(x+d*.453,b+.052,z),q.p(x+d*.453,t-.037,.029),q.p(x-d*.453,t-.037,.029),0x776a63,M.GLASS,[-q.v,.134,q.u],[0,0,1,1])
  q.box(x,b+.075,z,d-.055,.054,.058,metal,M.METAL)
  q.box(x,t-.033,.029,d-.04,.047,.064,gun,M.METAL)
  for(let s of pair)q.beam([x+s*d*.458,b+.055,z],[x+s*d*.458,t-.035,.026],.037,.028,gun,M.METAL)
 }
 q.box(0,b-.041,.101,w+.035,.081,.231,white,M.CONCRETE)
}
function eastBands(q,l){
 const levels=[.113,3.418,6.274,9.179]
 for(let j=0;j<3;j++){
  let b=levels[j],t=levels[j+1],top=j===2
  let a=b+(j===0?1.229:1.296),A=a+.691
  const P=openings(q,24.137,b,t,bone,M.STUCCO,[
   [.044,4.103,b+.978,t-.254,1.971],
   [8.474,12.587,a,top?A+.384:A,top?.36:.199],
   [15.468,19.737,b+.89,t-.276,2.092],
   [21.433,23.043,b+1.131,b+1.967,.213]])
  castSash(P[1],l,P[1].w,a,A)
  castSash(P[3],l,P[3].w,P[3].s,P[3].h,2)
  if(top)P[1].front(0,A+.192,.013,P[1].w,.389,0xb4a189,M.STUCCO)
  for(let p of [P[0],P[2]]){
   p.front(0,(t+b)*.5,.009,p.w+.037,t-b,groove,M.STUCCO)
   slider(p,l,0,b+1.237,.046,p.w-.411,2.285,3,walnut,j?0:.48)
   p.box(0,p.s+.031,.99,p.w,.091,2.023,0xc8baa4,M.CONCRETE)
   if(l)pots(p,-p.w*.37,1.372,rng(104+p.x*7*j+p.z),l,.808,0,b+.119)
  }
  if(j)q.front(12.112,b-.02,.013,23.947,.017,0xc4bcaa)
 }
 for(let x of [4.127,7.373,14.231,19.752]){
  q.front(x,4.668,.009,.016,9.041,groove)
  if(l&&x===7.373){
   q.box(x-.043,1.676,.017,.055,3.085,.079,tint(bone,.913),M.STUCCO,29)
   q.box(x+.062,3.192,.04,.265,.057,.073,groove,M.METAL)
  }
 }
 lantern(q,l,6.868,1.821,.033)
}
function canopy(q,l){
 const x=-1.802,w=2.507,d=2.422,T=3.402,B=2.381
 q.beam([x,T,0],[x,B,d],.051,w,awning,M.FABRIC)
 q.box(x,B-.067,d,w,.169,.06,awning,M.FABRIC)
 sign(q,x,B-.069,d+.034,1.313,.092,'483 FOREST',0xffedbd,'Sans',621,2.2)
 for(let s of pair){
  let X=x+s*w*.501
  q.b.tri(q.p(X,T,0),q.p(X,B,d),q.p(X,B-.122,0),awning,M.FABRIC)
  q.pipe([X,B-.087,.021],[X,B-.079,d],.014,gun,M.METAL,.014,6)
 }
 if(!l)return
 for(let j=-2;j<3;j++){
  let X=x+j*w/6
  q.pipe([X,T-.032,0],[X,B-.036,d],.014,gun,M.METAL,.015,5)
 }
 q.box(x,T+.047,.019,w+.103,.094,.114,gun,M.METAL)
}
function stairGlass(q,l){
 // A narrow glazed stair rises above the awning, divided from
 // the apartment openings by a setback of almost two metres.
 const p=q.sub(-1.834,-1.253)
 room(p,2.894,9.94,2.708,maple,buff,buff,.136)
 p.front(0,5.311,-2.635,2.958,9.325,maple,M.PLANK)
 p.front(-.337,1.607,-2.173,1.32,2.903,0x825e3d,M.PLANK)
 p.front(-.338,1.677,-2.153,.996,1.137,0x554736)
 p.box(-.338,1.646,-2.129,.721,.953,.056,0xb58c56,M.TRAVERTINE)
 p.box(-.323,.182,-1.047,1.304,.032,1.781,0x7d694e,M.FABRIC)
 for(let y of [3.359,6.328,9.223]){
  p.box(.003,y,-1.351,2.982,.167,2.817,0xca9e74,M.STUCCO)
  p.pole(.103,-1.462,y-.166,.112,.315,0xffd893,M.GLOW,.316,8)
  if(l)for(let j=0;j<8;j++)p.box((j-3.5)*.361,y-.844+j*.186,-2.201,.384,.188,.761,0xb78a54,M.PLANK,31)
 }
 wall(p,.361,1.888,.128,9.701,bone,M.STUCCO,.088)
 wall(p,-1.657,-1.012,.131,9.787,bone,M.STUCCO,.068)
 entry(p,-.326,.106,1.324,2.778,walnut,l,'',false,2.162,.161)
 p.front(-.323,5.993,.057,1.333,6.461,0xa8804d,M.GLASS,[0,0,1,1])
 for(let y of [2.762,3.354,5.602,6.338,8.562,9.226])p.box(-.343,y,.109,1.352,.057,.078,gun,M.METAL)
 for(let x of [-1.023,.344])p.box(x,5.617,.137,.059,7.379,.068,gun,M.METAL)
 p.front(.223,9.504,.116,2.433,.435,0xc0763e,M.GLASS,[0,0,1,1])
 p.front(.222,9.921,.137,2.592,.439,bone,M.STUCCO)
 canopy(q.sub(0,-.254),l)
 lantern(q,l,-3.311,1.821,.691)
 touchpad(q.sub(-3.195,.751),l)
 // The large wall at the return has only two horizontal joints.
 q.box(-6.972,5.229,.157,6.976,10.283,1.143,bone,M.STUCCO)
 const a=q.sub(-3.508,.729,-.471)
 a.box(.363,5.245,-.09,.783,10.251,.194,bone,M.STUCCO)
 q.box(-2.848,5.184,-.432,.099,10.191,1.733,bone,M.STUCCO)
 for(let y of [3.447,6.418,9.242]){
  q.front(-6.948,y,.736,6.923,.018,groove)
  a.front(.359,y,.016,.716,.018,groove)
 }
}
function returns(f,l){
 // Dark slider groups along the Forest patios. The opening at each
 // end has a separate screen wall and a slightly angled return.
 const s=f.sub(489.068,266.784,.032)
 for(let [x,w,z] of [[1.687,3.369,0],[4.674,2.59,1.812]]){
  const q=s.sub(x,z)
  q.box(0,5.19,-.42,w,10.168,.88,bone,M.STUCCO)
  for(let j=0;j<3;j++){
   let y=.298+3.118*j
   if(x>2)castSash(q.sub(0,.047),l,1.776,y+1.22,y+1.934,2)
   else{
    slider(q,l,0,y+1.272,.097,2.92,2.381,3,gun,j===1?.492:0)
    q.box(0,y+.034,1.025,w,.212,2.099,groove,M.CONCRETE)
    q.box(0,y+.574,1.912,w,1.118,.197,bone,M.STUCCO)
    for(let k of pair)q.box(k*(w/2-.101),y+.574,1.021,.201,1.106,1.849,bone,M.STUCCO)
    if(l)pots(q,.938,1.156,rng(483+j),l,1.153,0xcb7562,y+.146)
   }
  }
 }
 const p=segment(f.b,495.041,268.701,498.878,266.608)
 p.box(0,5.192,-.139,p.len+.082,10.202,.287,bone,M.STUCCO)
 for(let j=0;j<3;j++){
  let y=.261+3.166*j
  p.front(0,y+.058,.014,p.len,.016,groove)
  castSash(p.sub(0,.028),l,2.764,y+1.177,y+1.886,3)
 }
 skin(f,493.004,265.713,7.021,1.998,.092,10.218,bone,M.STUCCO)
 skin(f,493.712,267.198,2.675,1.944,.112,10.091,bone,M.STUCCO)
 for(let j=0;j<2;j++){
  let q=f.sub(j?488.743:489.251,j?237.599:255.511,h)
  let w=j?10.656:22.957,t=j?9.16:10.31
  q.box(0,t*.5,-.141,w,t,.273,bone,M.STUCCO)
  for(let i=0,n=j?2:4;i<n;i++)for(let k=0;k<3;k++){
   let x=((i+.5)/n-.5)*w
   let y=.359+k*(j?2.84:3.18)
   if(!(k||i))continue
   if(i&1)slider(q,l,x,y+1.268,.052,3.957,2.29,3,gun,k===1?.396:.11)
   else castSash(q.sub(x,.02),l,3.129,y+1.223,y+1.921)
  }
 }
 const n=f.sub(493.38,232.221,pi)
 n.box(0,4.62,-.617,9.784,9.121,1.211,bone,M.STUCCO)
 for(let x of [-3.798,3.68])for(let y of [1.436,4.231,7.329])castSash(n.sub(x,.049),l,1.391,y,y+.84,2)
}
function mass(f,l){
 // North roof sits about one metre under the south roof and steps
 // along a diagonal from Cowper to the back alley.
 const a=[488.57,232.142,498.202,232.161,498.195,256.293,496.932,256.272,488.706,242.292]
 const b=[488.652,242.254,497.061,256.254,498.891,259.871,498.923,266.635,495.076,268.754,492.391,268.783,492.408,266.921,489.027,266.789]
 for(let [p,y] of [[a,9.156],[b,10.318]]){
  f.b.poly([p],y,0xbeb6a4,M.ROOF)
  for(let j=0;j<p.length;j+=2){
   let k=(j+2)%p.length
   const q=segment(f.b,p[j],p[j+1],p[k],p[k+1])
   q.box(0,y-.169,0,q.len+.046,.358,.141,bone,M.STUCCO)
   q.box(0,y+.029,0,q.len+.098,.059,.172,0xb2aa98,M.METAL)
  }
 }
 const x=segment(f.b,488.573,242.212,497.207,256.233)
 x.box(0,9.527,0,x.len,1.337,.197,bone,M.STUCCO)
 skin(f,491.726,249.756,5.317,32.257,.095,9.144,bone,M.STUCCO)
 for(let [x,z,y] of [[494.083,240.378,9.162],[495.413,264.591,10.335]])cooler(f.sub(x,z,.041,y),l,1.354,1.982,.6)
}
function entranceGarden(q,l){
 const R=rng(4837)
 pave(q.sub(-1.741,-.731),1.886,6.732,.158,0xb4aea1,M.CONCRETE,4)
 q.flat(-1.741,.169,-.196,1.461,1.001,0x6f6355,M.FABRIC)
 for(let s of pair){
  let x=-1.732+s*1.025
  q.box(x,.363,2.237,.217,.514,4.448,white,M.STUCCO)
  q.box(x,.647,2.238,.247,.081,4.504,white,M.CONCRETE)
 }
 // Small walled planting island below the exceptionally deep slot.
 q.box(1.611,.99,2.621,4.514,1.653,.171,bone,M.STUCCO)
 q.box(3.805,.99,1.367,.209,1.656,2.544,bone,M.STUCCO)
 q.box(1.596,1.849,2.61,4.551,.072,.223,buff,M.CONCRETE)
 q.flat(1.588,.939,1.474,4.3,2.031,0x49372f,M.SOIL)
 for(let j=0;j<4;j++)bush(q,j+.013,.906,1.308,.708,1.295,0x5d692c,R,l)
 for(let [x,w,z] of [[-6.826,7.928,4.354],[1.61,4.608,4.037],[15.003,18.989,4.036]]){
  border(q.sub(x,z),l,w,2.518,.44,0x5d703a,0,48371+x)
 }
 border(q.sub(10.592,1.889),l,4.484,1.225,1.466,0x475d2e,0,48374,true)
 border(q.sub(-6.637,2.372),l,6.276,1.093,.997,0x4b632f,0,48375)
 border(q.sub(17.337,2.04),l,6.933,1.431,1.387,0x506531,0,48376)
 pave(q.sub(4.586,.04),.752,5.836,.146,0xa59d8c)
 if(!l)return
 for(let [x,z,w] of [[.77,3.604,1.302],[2.987,3.672,1.088],[5.98,1.546,.884],[14.877,1.149,1.332],[-4.144,3.199,1.044]]){
  for(let j=0;j<3;j++)tuft(q,x+.162*sin(j*2.094),.155,z+.185*cos(j*2.094),w,.618,tint(0x68834b,R.b(.82,1.11)),R)
 }
 for(let j=0;j<3;j++){
  const x=5.251+j*.264,z=4.396+j*.259,y=.346+j*.123
  q.pole(x,z,.134,y,.04,metal,M.METAL,.04,6)
  q.pole(x,z,.116+y,.142,.071,gun,M.METAL,.066,8)
  q.box(x,.252+y,z,.199,.049,.106,0x594a33,M.METAL)
 }
}
export function install483(data){
 const r=data.b.find(r=>r[0]===51721)
 // The city outline spans the void beneath the green entrance awning.
 // Bring this diagonal back to the face of the actual glass door.
 if(!r||r[4].length!==34)return
 r[4].splice(30,0,498.516,259.127,496.991,259.089,496.987,257.758,497.684,257.742)
 r[5]=20
 r[7]=r[7].map(v=>v>=15?v+4:v)
}
export function forest483(b,r,l,nav){
 const f=new Frame(b),q=f.sub(498.172,256.266,-h)
 if(nav){
  nav.rect(q,1.519,1.386,4.824,2.606,.029)
  nav.rect(q,-2.729,2.234,.218,4.42,.017)
  nav.rect(q,-.73,2.234,.216,4.42,.017)
  nav.rect(q,10.581,1.889,4.52,1.218,.017)
  nav.rect(q,17.337,2.04,6.976,1.432,.023)
  nav.rect(f,490.657,267.86,3.397,2.012,.014)
  return
 }
 mass(f,l)
 returns(f,l)
 stairGlass(q,l)
 eastBands(q,l)
 entranceGarden(q,l)
 const a=f.sub(494.935,271.162)
 border(a,l,10.693,1.245,1.193,0x446431,0,48368)
 border(a.sub(-2.516,-1.044),l,4.917,1.29,.694,0x667542,0xd89062,48369)
}
