// The University entrance. The two square towers with chamfered
// corners, pierced gables, corbel table and blade-shaped niches are
// separate from the ticket frames and street level passage.
import {M,pi,cos,sin,hypot,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {glass} from './display.js'
import {marquee} from './varsityDeco.js'
import {atGate,atEntry,half,entryZ,portalZ,pierX} from './varsityPlan.js'

export const lime=0xebe2cc,stone=0xe5dac3,cream=0xf9efda
const grey=0x827562,tan=0xc2ad8b,bronze=0x544237,tile=0xad6b4a
const metal=M.METAL,ivory=M.LIMESTONE,sides=[-1,1]
// An elliptical opening under a flat cornice. With no back it doubles
// as a blind arch cut into the face of the front and rear parapets.
export function spandrel(f,l,r,y,h,top,d,col=lime,back=true){
 const n=l===2?18:l?12:6
 const p=(j,z,t=false)=>f.p(-r*cos(j*pi/n),t?top:y+h*sin(j*pi/n),z)
 for(let i=0;i<n;i++){
  f.b.quad(p(i,0),p(i+1,0),p(i+1,0,true),p(i,0,true),col,M.STUCCO)
  f.b.quad(p(i+1,0),p(i,0),p(i,-d),p(i+1,-d),tint(col,.894),M.STUCCO)
  if(back)f.b.quad(p(i+1,-d),p(i,-d),p(i,-d,true),p(i+1,-d,true),col,M.STUCCO)
 }
}
export function niche(f,l,w,b,t,d=.087,c=0x4e4033){
 const r=w*.5
 f.arch(0,b,-d,w,t-b,c,M.STUCCO,l?12:6)
 if(!l)return
 for(let s of sides)f.sub(s*r,-d/2,s*pi/2).front(0,(t+b-r)/2,0,d,t-b-r,stone,M.STUCCO)
 f.ring(0,t-r,0,r,r,.035,cream,ivory,12)
 const n=l===2?13:7,p=(i,z)=>f.p(r*cos(i*pi/n),t-r+r*sin(i*pi/n),z)
 for(let i=0;i<n;i++)f.b.quad(p(i,0),p(i+1,0),p(i+1,-d),p(i,-d),stone,M.STUCCO)
 f.box(0,b-.032,-d*.31,w+.084,.058,d+.091,stone,ivory)
}
// Scalloped Mission gable. A sequence of curved lobes and short steps
// carries the cornice from the center crest down to either tower.
export function scrollTop(q,l,w,b,h,d,back=false){
 const shape=[[0,1],[.045,.995],[.082,.978],[.113,.947],[.137,.908],[.147,.872],[.147,.84],
  [.209,.84],[.224,.83],[.225,.803],[.259,.782],[.303,.771],[.341,.772],
  [.394,.795],[.451,.801],[.504,.789],[.557,.753],[.579,.733],[.616,.687],
  [.627,.665],[.667,.665],[.671,.636],[.696,.636],[.708,.54],[.732,.498],
  [.764,.455],[.801,.428],[.838,.416],[.893,.421],[.904,.37],[.944,.368],
  [.945,.322],[1,.321]]
 const path=shape.map(([x,y])=>[x*w,b+y*h])
 const at=(i,s,z,y)=>q.p(path[i][0]*s,y??path[i][1],z)
 for(let s of sides)for(let i=1;i<path.length;i++){
  const [x,y]=path[i-1],[X,Y]=path[i]
  if(x!==X){
   q.b.quad(at(i-1,s,0,b),at(i,s,0,b),at(i,s,0),at(i-1,s,0),lime,M.STUCCO,[-q.v,0,q.u])
   q.b.quad(at(i,s,-d,b),at(i-1,s,-d,b),at(i-1,s,-d),at(i,s,-d),stone,M.STUCCO,[q.v,0,-q.u])
  }
  q.b.quad(at(i-1,s,0),at(i,s,0),at(i,s,-d),at(i-1,s,-d),stone,ivory)
  const len=hypot(X-x,Y-y),u=(Y-y)/len*.113,r=(X-x)/len*.113
  const edge=(j,t,k)=>q.p(s*(path[j][0]+u*t),path[j][1]-r*t,k)
  q.b.quad(edge(i-1,0,.092),edge(i,0,.092),edge(i,1,.092),edge(i-1,1,.092),cream,ivory,[-q.v,0,q.u])
  q.b.quad(edge(i-1,0,-d-.035),edge(i,0,-d-.035),edge(i,0,.093),edge(i-1,0,.093),cream,ivory)
  if(l){
   q.b.quad(edge(i,1,.092),edge(i-1,1,.092),edge(i-1,1,-.003),edge(i,1,-.003),tan,ivory)
   q.pipe([x*s,y-.139,.034],[X*s,Y-.139,.034],back?.026:.034,stone,ivory,back?.027:.036,6,false)
  }
 }
}
function corbelTable(q,l,w){
 const n=12,step=w/n
 for(let j=0;j<n;j++){
  const u=step*(j+.5)-w/2,t=q.sub(u,.177)
  spandrel(t,l,step*.328,8.022,.184,8.462,.167,cream,false)
  for(let s of sides){
   const x=s*step*.411
   t.front(x,8.252,0,.175*step,.413,cream,ivory)
   t.box(x,7.91,-.078,.172*step,.273,.156,cream,ivory,13)
  }
  t.box(-step*.5,7.782,-.047,.215,.084,.307,stone,ivory)
 }
 q.box(0,8.461,.076,w+.057,.096,.377,tan,ivory)
 q.box(0,8.538,.109,w+.105,.123,.422,cream,ivory)
}
function urn(q,l){
 // The capital panels have a small bowl, fluting and leaf sprays,
 // repeated up each face. Two central diamonds catch the grazing sun.
 q.box(0,0,0,.286,1.374,.062,stone,ivory,29)
 for(let s of sides){
  q.box(s*.135,0,.033,.027,1.386,.061,cream,ivory)
  q.box(0,s*.735,.043,.379,.102,.133,cream,ivory)
 }
 if(l<2)return
 for(let k=0;k<3;k++){
  const v=q.sub(0,.048,0,(k-1)*.426)
  v.pole(0,0,-.177,.046,.074,cream,ivory,.047,7)
  v.pole(0,0,-.133,.053,.041,stone,ivory,.059,6)
  v.pole(0,0,-.082,.063,.061,cream,ivory,.102,8)
  v.pole(0,0,-.014,.017,.107,cream,ivory,.111,8)
  for(let s of [-1,0,1]){
   v.pipe([0,.013,0],[s*.065,.111,0],.018,cream,ivory,.035,5,false)
   v.ball(s*.069,.117,.018,.033,cream,ivory,.046,.027,5)
  }
 }
}
function tower(q,l){
 // Chamfered corners, with exterior pilasters and the tall dark slots
 // visible in front of the pitched roof, behind the upper parapet.
 q.box(0,7.389,-.369,1.506,1.963,1.057,lime,M.STUCCO)
 q.box(0,9.313,-.381,1.392,1.658,1.219,lime,M.STUCCO)
 for(let s of sides){
  q.box(s*.771,7.36,-.263,.156,1.733,.789,cream,ivory)
  q.box(s*.693,9.294,-.342,.17,1.418,1.063,stone,ivory)
 }
 for(let [y,w,h,d,c]of [[6.425,1.635,.119,1.153,tan],[6.534,1.719,.133,1.245,cream],
  [8.354,1.664,.103,1.352,stone],[8.446,1.802,.114,1.451,cream],[8.548,1.668,.091,1.353,tan],
  [10.097,1.679,.137,1.376,stone],[10.215,1.765,.119,1.448,cream],[10.317,1.648,.098,1.356,stone]]){
  q.box(0,y,-.334,w,h,d,c,ivory)
 }
 for(let j of [-1,0,1]){
  const f=j?q.sub(j*.753,-.233,-j*pi/2):q.sub(0,.174)
  niche(f.sub(0,.058),l,.307,6.739,8.194,.046,0x382c26)
  niche(f.sub(0,.143),l,.418,8.751,9.925,.045,0x352d26)
  if(j===0){
   for(let x of [-.433,.433])urn(f.sub(x,.012,0,7.416),l)
  }else{
   urn(f.sub(-j*.267,.024,0,7.418),l)
  }
 }
}
function cases(q,l,s){
 const y=1.497,c=0x503f34
 q.box(0,y,.049,1.098,1.761,.114,c,M.METAL)
 q.front(0,y,.116,1.005,1.667,0xb8a085,M.METAL)
 q.front(0,y,.122,.933,1.622,0x341f22,M.MATTE)
 q.front(0,y,.127,.877,1.546,s<0?0xaa8264:0x974542,M.FABRIC)
 if(!l)return
 for(let u of sides){
  q.box(u*.449,y,.136,.018,1.568,.027,0x917959,metal)
  q.box(0,y+u*.782,.139,.895,.018,.026,0x91694c,metal)
  for(let a of [-.67,-.423,.403,.68])q.disk(u*.389,y+a,.147,.012,.012,0xe5dbba,metal,7)
 }
 glass(q,0,.913,y-.818,y+.818,.155,.173)
 if(s<0){
  sign(q,-.018,2.683,.037,.461,.176,'456',0x352f27,'Sans',600,3,false,true)
  q.pipe([0,3.163,0],[0,3.163,.144],.135,c,metal,.124,12)
  q.disk(0,3.163,.149,.108,.108,0xfbe4b4,M.GLOW,14)
  q.pipe([.043,.439,.014],[.043,.439,.181],.084,0x9e392b,metal,.073,9)
  q.disk(.043,.439,.188,.052,.052,0xb84029,metal,10)
 }
}
function dado(q,l,w){
 q.front(0,.414,.009,w,.556,0x846e54,ivory)
 if(l){
  const N=Math.max(1,Math.round(w/.129)),r=rng(w*13)
  for(let j=0;j<N;j++)for(let i=0;i<4;i++)q.front(w*((j+.5)/N-.5),.221+.135*i,.017,w/N-.006,.128,
   tint(r.pick([0xb4997e,0xad9173,0x9a8164,0xc2aa8f]),r.b(.91,1.076)),ivory)
 }
}
function ticketFront(f,l){
 const span=3.032,w=half-span
 for(let s of sides){
  const q=f.sub(s*(span+w/2),0)
  q.box(0,3.478,-.477,w,6.825,.954,lime,M.STUCCO,31)
  dado(q,l,w)
  cases(q,l,s)
  const t=f.sub(s*span,-.515,s*pi/2)
  dado(t,l,.948)
  const ret=f.sub(s*3.804,-.978,pi)
  ret.front(0,.413,0,1.586,.532,0x80674d,M.LIMESTONE)
  ret.box(0,.727,.015,1.591,.076,.081,stone,ivory)
  ret.box(0,3.197,.049,1.566,.086,.197,cream,ivory)
  const q1=f.sub(s*2.993,-.857)
  q1.box(0,1.723,0,.138,3.14,.317,0x463d34,metal)
  for(let j=0;j<5;j++)q1.box(s*(.017+j*.039),1.834,-.173-j*.021,.021,3.346,.031,0x72685a,metal)
  q1.box(0,1.775,.19,.094,3.223,.038,0x8a8479,metal)
 }
 f.box(0,3.313,-.435,2*span,.417,.871,0x392f28,metal,51)
 f.box(0,3.077,-.917,6.297,.277,.38,0xe6dbc9,metal)
 f.box(0,4.959,-.441,2*span,3.028,.882,lime,M.STUCCO,3)
 f.box(0,7.213,-.654,half*2,2.387,1.282,lime,M.STUCCO,15)
}
export function varsityGate(b,l){
 const f=atGate(b),depth=entryZ-portalZ
 ticketFront(f,l)
 scrollTop(f.sub(0,-.097),l,3.569,8.242,4.202,.436)
 corbelTable(f,l,6.593)
 for(let j=-2;j<=2;j++){
  const base=[10.486,9.484,8.57][Math.abs(j)]
  niche(f.sub(j*1.115,.006),l,.324,base,base+1.487,.085,0x3f342e)
 }
 for(let s of sides)tower(f.sub(s*4.003,.167),l)
 // The roof over the ticket area runs perpendicular to the storefronts.
 for(let s of sides){
  const y=7.785,Y=11.071,x=s*4.718,d=.283,D=depth-.127
  b.quad(f.p(0,Y,-d),f.p(x,y,-d),f.p(x,y,-D),f.p(0,Y,-D),tile,M.TILE)
  b.tri(f.p(0,Y,-d),f.p(x,y,-d),f.p(0,y,-d),stone,M.STUCCO,[-f.v,0,f.u])
  b.tri(f.p(0,Y,-D),f.p(x,y,-D),f.p(0,y,-D),stone,M.STUCCO,[f.v,0,-f.u])
  const side=f.sub(s*half,-depth*.5,-s*pi/2)
  side.front(0,6.393,0,depth,2.991,lime,M.STUCCO)
  if(l)for(let j=0;j<21;j++){
   const a=(j+.5)/21
   f.pipe([x*a,Y+(y-Y)*a,-d],[x*a,Y+(y-Y)*a,-D],.062,tint(tile,.911+.11*cos(j)),M.STUCCO,.064,7)
  }
 }
 f.pipe([0,11.106,-.145],[0,11.106,.137-depth],.097,tile,M.TILE,.097,9)
 const t=atEntry(b)
 // A rolled curtain over the old opening sits within a black rail.
 const inside=f.sub(0,-1.046,pi)
 inside.box(0,3.285,.029,6.164,.329,.166,0xe4dbc9,metal)
 inside.box(0,3.474,.064,6.284,.108,.183,0x4b473e,metal)
 inside.box(0,3.622,.033,6.663,.164,.209,stone,ivory)
 if(l)for(let j=0;j<6;j++)inside.box(0,3.169+j*.047,.115,5.929,.007,.008,0xc5b6a4,metal)
 // The projecting interior lintel is a single real arch with a deep
 // reveal. A smaller scalloped parapet faces the courtyard.
 spandrel(t.sub(0,.182),l,pierX-.185,4.201,2.349,8.531,.418,lime)
 const w=half-pierX+.185
 for(let s of sides)t.box(s*(half-w*.5),5.977,-.027,w,5.109,.417,lime,M.STUCCO)
 scrollTop(t.sub(0,.172),l,3.737,8.421,3.416,.386,true)
 t.box(0,8.449,.205,9.753,.146,.483,stone,ivory)
 t.box(0,8.566,.186,9.769,.127,.497,cream,ivory)
 for(let s of sides){
  const q=t.sub(s*3.284,.219)
  niche(q.sub(0,0),l,.463,5.413,7.697,.026,grey)
  if(l)q.box(0,5.344,.041,.706,.141,.307,stone,ivory)
 }
 niche(t.sub(0,.252),l,.361,9.359,10.906,.055,0x59473d)
 f.flat(0,6.686,-depth*.5,9.55,depth-.458,0xc4a77f,M.PLANK)
 if(l)for(let j=0;j<8;j++)f.box(0,6.549,-1.111-j*.509,9.513,.239,.126,0x644733,M.PLANK)
 marquee(f,l)
}
