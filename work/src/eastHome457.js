// The two low stucco ranges and their covered spaces at 457–481
// Forest. Two different hip profiles meet across the narrow drive.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,rng,tint} from './palette.js'
import {surveyAprons} from './surveyAprons.js'
import {sign} from './atlas.js'
import {hipped,downspout} from './woodwork.js'
import {slider,rail} from './eastHomeModern.js'
import {pair,border,cart} from './eastHomeParts.js'
import {openings,grille} from './eastMasonry.js'
import {bush,pots,tuft} from './garden.js'

const h=pi*.5,peach=0xe8cda5,shell=0xf0d9b4,ivory=0xf1e9d7,shoe=0xb8a98c
const iron=0x313335,clay=0xb26542,soil=0x664328,roof=0x959386
const garage=[
 [51724,464.427,237.237,-h,9.029,6.939,3,2.371,3.728],
 [51722,477.576,228.269,h,20.976,6.965,7,2.443,3.878]
]
export const courtCars=[]
for(let [,x,z,a,w,,n] of garage){
 const f=new Frame(null,x,z,a)
 const R=rng(x)
 for(let j=0;j<n;j++){
  if(n===7&&j===2||n===3&&j===1)continue
  const k=R.pick([0,2,3,4,6,8,10,11])
  const q=f.sub((j+.499)*w/n+R.b(-.124,.138),-3.208+R.b(-.149,.163),R.b(-.028,.031)+h+(R()<.251?pi:0))
  courtCars.push([q.x,q.z,q.a,k,R.pick([0xd5d7d3,0x415b69,0x78574e,0x473637,0x9dacab,0x333832,0xc4b9a2,0xeceadf]),.149])
 }
}
export function survey457(data){
 if(data.k&&data.s&&data.b.some(a=>a[0]===51725))surveyAprons(data,[[469.432,277.242,pi-.002439,2.197,1.439,.377]],51725)
}
function blade(q,l,x,b,c){
 q.box(x,b+.731,.073,.061,1.504,.078,c,M.METAL,31)
 if(l>1)q.box(x,b+.774,.124,.021,.186,.032,tint(c,.627),M.METAL)
}
function lights(q,l,x,z,y,w,k,n=3){
 const R=rng(k)
 if(n===3){
  // Three separate horizontal sliders. Many of the two outer lights
  // are screened. The inner one picks up the curtain or blind.
  const p=q.sub(x,z),W=w/3
  for(let i=0;i<3;i++){
   const drop=i===1?R.b(.236,.989):R()<.793?0:R.b(.022,.358)
   slider(p,l,(i-1)*W,y,.017,W-.049,1.442,1,ivory,drop,i===1?0x969c98:0x686a65)
   if(l&&i!==1)p.front((i-1)*W,y-.243,.101,W-.093,.035,0xadb1a8)
  }
  if(l)p.box(0,y-.761,.109,w+.112,.042,.158,tint(white,.936),M.STUCCO,23)
 }else slider(q,l,x,y,z,w,n===1?.842:1.421,n,ivory,R.b(.173,.936),0x839196)
}
const white=0xf2ecda
function door(q,l,w,r){
 q.front(0,1.491,.026,w,2.504,0xcab291,M.STUCCO)
 q.box(0,1.389,.065,1.057,2.162,.094,0x9a8a70,M.PLANK)
 q.box(0,1.377,.125,.934,2.132,.083,white,M.PLANK)
 q.front(0,1.801,.17,.281,.049,0x9c8e7d)
 q.box(.357,1.291,.219,.049,.432,.076,0x907055,M.METAL)
 if(!l)return
 for(let s of pair)q.box(s*.492,1.415,.164,.081,2.223,.086,white,M.PLANK)
 q.box(0,2.485,.161,1.059,.086,.084,white,M.PLANK)
 q.pole(.391,.237,1.429,.082,.045,iron,M.METAL,.043,6)
 q.box(-.4,1.946,.176,.072,.069,.047,iron,M.METAL)
 q.box(.753,1.653,.131,.211,.292,.127,0xffe4a1,M.GLOW)
 for(let s of pair)q.box(.752,1.664+s*.148,.126,.267,.046,.158,iron,M.METAL)
 if(l===2){
  q.front(-.688,1.572,.084,.333,.211,ivory)
  for(let j=0;j<3;j++)q.front(-.688,1.611-.043*j,.09,.211-.034*j,.013,0x624334)
  q.flat(0,.38,.384,.828,.435,r.pick([0x6a4b34,0x513729,0x734732]),M.FABRIC)
 }
}
function side(q,l,w,n,entryHeight,seed){
 const R=rng(seed),module=w/n,cut=2.202
 const cuts=Array.from({length:n},(_,j)=>[module*(j+.5)-cut*.5,module*(j+.5)+cut*.5,.288,2.762,.921])
 const bays=openings(q,w,.093,entryHeight,peach,M.STUCCO,cuts,.922)
 for(let j=0;j<n;j++){
  const center=module*(j+.5),p=q.sub(center,0)
  const gap=module*.5-cut*.5
  for(let s of pair)for(let k=0;k<2;k++){
   let wide=gap>3.56,span=wide?2.946:2.073
   lights(p,l,s*(cut*.5+gap*.5),.012,1.623+k*2.487,span,seed+j*5+s*3+k,wide?3:2)
  }
  const b=bays[j]
  lights(p,l,0,.025,4.122,1.784,seed*5+j,2)
  door(b,l,cut,R)
  p.box(0,.251,-.051,cut+.014,.231,1.732,0xc5b9a5,M.CONCRETE)
  rail(p.sub(-cut*.45,.353,-h),l,.973,.343,.802,iron,6)
  rail(p.sub(-.414,.819),l,1.244,.341,.798,iron,7)
  if(l){
   p.box(.674,.216,.926,.963,.119,.327,0xb2a492,M.CONCRETE)
   p.box(.672,.169,1.151,.999,.076,.203,0xbfb19e,M.CONCRETE)
   p.pole(-.102,-.47,2.664,.104,.115,0xffe7bd,M.GLOW,.137,8)
   pots(p,-.801,.262,R,l,.745,j?0xec8162:0xd38fad,.366)
  }
  for(let s of pair){
   const g=p.sub(s*(cut+gap)*.5,.453)
   const f=gap-.035
   g.flat(0,.158,0,f,.881,soil,M.SOIL)
   g.box(0,.189,.473,f,.139,.131,clay,M.BRICK,31)
   if(!l)continue
   for(let i=0,m=Math.round(gap/.439);i<m;i++){
    let x=(i+.5)*f/m-f*.5,z=R.b(-.213,.248)
    tuft(g,x,.168,z,.608,R.b(.321,.637),tint(0x789943,R.b(.769,1.148)),R)
    if(i%2)continue
    const Y=R.b(.45,.77)
    g.pole(x,z,.164,Y,.008,0x6f803a,M.PLA,.009,5)
    const c=R.pick([0x785fa3,0x8b75bd,0xd7caec])
    if(l===2)for(let j=0;j<5;j++){
     let a=j*1.257
     g.ball(x+cos(a)*.044,Y+.177+sin(a*3)*.022,z+sin(a)*.044,.039,c,M.FABRIC,.051,.038,5)
    }else g.ball(x,Y+.187,z,.077,c,M.FABRIC,.063,.078,5)
   }
  }
 }
}
function rear(q,l,w,t,n,seed){
 wallFace(q,w,t)
 for(let j=0;j<n;j++){
  let x=w*(j+.5)/n
  for(let k=0;k<2;k++){
   const y=1.558+k*2.476
   let bath=j%3===2
   lights(q,l,x,.04,y+(bath?.463:0),bath?.714:2.073,seed+j+k*38,bath?1:2)
   if(!k&&l&&j%2)grille(q,x,.442,.053,1.126,.267,shoe,l>1?1:0)
  }
 }
 for(let s of pair)downspout(q,s<0?.25:w-.25,.084,t,shoe,l,.163)
}
function wallFace(q,w,t){
 q.front(w*.5,(t+.096)*.5,0,w,t-.096,peach,M.STUCCO)
 q.box(w*.5,.248,.023,w,.274,.073,shoe,M.STUCCO,17)
}
function streetLight(q,l,x,y,w,n,seed){
 // Three separate lights on the left at 473. The central shade
 // hangs far down on the ground floor and higher upstairs.
 const R=rng(seed),W=w/n
 for(let i=0;i<n;i++){
  const a=x+(i-(n-1)*.5)*W
  const shade=n===3&&i===1?(y<3?.995:.641):R.b(.131,.462)
  slider(q,l,a,y,.052,W-.029,1.487,1,ivory,shade,n===3&&i===1?0xaaa99e:0x677675)
  if(l){
   q.box(a,y-.033,.148,W-.071,.058,.034,shoe,M.METAL)
   q.box(a,y-.006,.164,W-.078,.041,.031,ivory,M.METAL)
  }
 }
 q.box(x,y-.79,.109,w+.088,.081,.205,ivory,M.PLANK)
}
function street(q,l,w,t,large){
 wallFace(q,w,t)
 for(let k=0;k<2;k++){
  const y=1.627+k*2.519
  if(large){
   streetLight(q,l,2.497,y,3.293,3,473+k)
   streetLight(q,l,6.527,y,1.989,2,480+k)
  }else{
   streetLight(q,l,1.403,y,1.231,1,457+k)
   streetLight(q,l,4.973,y,2.603,2,464+k)
  }
 }
 for(let x of [.117,w-.118])downspout(q,x,.086,t,shoe,l,.173)
 if(l){
  const x=large?1.004:6.346
  sign(q,x,2.779,.022,1.014,.161,large?'473 – 481':'457 – 471',0x674d36,'Sans',574,2.5)
  for(let x of [1.229,w-2.129])grille(q,x,.455,.059,.613,.213,shoe,l===2?1:0)
 }
 const bed=q.sub(w*.5,.632),R=rng(large?473:457)
 bed.flat(0,.152,0,w-.128,1.013,soil,M.SOIL)
 bed.box(0,.184,.498,w-.073,.111,.123,clay,M.BRICK,29)
 if(!l)return
 for(let j=0;j<14;j++){
  let x=R.b(-w*.462,w*.467)
  tuft(bed,x,.143,R.b(-.295,.296),.527,R.b(.257,.583),R.pick([0x77833d,0x456e57,0x537650]),R)
 }
 // Low clusters of blue-green rosettes on both sides of the drive.
 for(let j=0;j<12;j++){
  let x=(w*.367+R.b(-.683,.612))*(large?-1:1)
  bush(bed,x,.173,R.b(.061,.459),R.b(.26,.424),R.b(.194,.359),R.pick([0x47756a,0x749684,0x577766]),R,l,0)
 }
 if(!large){
  const p=q.sub(w,0,-h)
  p.box(.846,1.251,.083,.792,.551,.14,0x928f88,M.METAL)
  p.box(.846,1.261,.162,.687,.453,.051,0xa39d92,M.METAL)
  for(let x of [1.128,3.552]){
   p.box(x,2.433,.141,.142,.233,.184,iron,M.METAL)
   p.pole(x,.258,2.374,.184,.069,0xffe0ab,M.GLOW,.084,6)
   p.pole(x,.258,2.553,.116,.121,iron,M.METAL,.034,6)
  }
 }
}
function driveCourt(f,l){
 // The alley opens into the parking area beyond the shorter east wing.
 const lot=[467.344,275.736,467.261,238.151,459.92,238.128,459.901,233.078,464.492,233.088,464.482,228.338,477.496,228.378,477.588,246.821,481.619,246.839,481.672,253.149,472.766,253.081,471.531,254.313,471.49,275.718]
 f.b.poly([lot],.147,0x6b6b68,M.ROAD)
 f.flat(469.432,.152,274.337,4.447,2.789,0xbcb5a5,M.CONCRETE)
 for(let x of [467.352,471.465])f.flat(x,.157,274.33,.046,2.732,0x796c55,M.CONCRETE)
 f.flat(470.231,.153,239.914,11.875,.051,0x4e4d48,M.ROAD)
 f.flat(469.446,.165,275.174,4.212,.035,0x8d887e,M.CONCRETE)
 f.box(476.917,.225,253.302,10.774,.224,.151,shoe,M.CONCRETE,31)
 f.box(471.642,.224,254.239,.194,.231,1.783,shoe,M.CONCRETE,31)
 border(f.sub(477.019,254.267),l,7.181,1.694,.527,0x6e843e,0x9c68a7,4717)
 if(l){
  f.box(469.799,.155,251.863,.678,.013,.454,iron,M.METAL)
  for(let j=0;j<11;j++)f.flat(469.511+j*.056,.163,251.874,.028,.347,metalGray,M.METAL)
  for(let j=0;j<3;j++)cart(f.sub(481.11,250.032+.947*j,h),l,[0x305845,0x3b6182,0x4f514f][j])
  const R=rng(4572)
  for(let j=0;j<5;j++){
   const x=474.338+j*1.272
   bush(f,x,.14,255.017,.517,.751,0x6f813b,R,l,j%2?0xef8eb4:0x994b6e)
  }
 }
}
const metalGray=0x7e807d
function vents(f,l,x,z,y,n){
 if(!l)return
 for(let j=0;j<n;j++){
  const d=z+j*(n>4?3.732:3.151)
  f.pole(x,d,y-.228,.497,.079,metalGray,M.METAL,.078,7)
  f.pole(x,d,y+.238,.042,.151,shoe,M.METAL,.036,8)
 }
}
export function court457(b,r,l,nav){
 const f=new Frame(b),A=459.411,B=466.792,a=241.781,z=271.759,t=5.326
 if(nav){
  for(let j=0;j<3;j++)nav.rect(f,B+.418,z-(j+.5)*(z-a)/3,.849,2.248,.032)
  nav.rect(f,476.844,253.275,10.804,.146,.048)
  nav.rect(f,481.107,250.931,.807,2.711,.029)
  return
 }
 street(f.sub(A,z),l,B-A,t,false)
 side(f.sub(B,z,-h),l,z-a,3,t,457)
 rear(f.sub(A,a,h),l,z-a,t,8,45811)
 rear(f.sub(B,a,pi),l,B-A,t,2,45812)
 hipped(f.sub((A+B)*.5,(a+z)*.5),8.081,30.631,t,6.792,roof,ivory,l,.321)
 vents(f,l,462.462,245.476,6.469,6)
 driveCourt(f,l)
}
export function court473(b,r,l,nav){
 const f=new Frame(b),A=472.117,B=482.081,a=256.168,z=271.629,t=5.658
 if(nav){
  for(let j=0;j<2;j++)nav.rect(f,A-.431,a+(j+.5)*(z-a)/2,.848,2.226,.033)
  return
 }
 street(f.sub(A,z),l,B-A,t,true)
 side(f.sub(A,a,h),l,z-a,2,t,473)
 rear(f.sub(B,z,-h),l,z-a,t,5,47866)
 rear(f.sub(B,a,pi),l,B-A,t,3,47867)
 hipped(f.sub((A+B)*.5,(a+z)*.5),10.588,16.406,t,8.176,0xafac9f,ivory,l,.366)
 vents(f,l,476.44,260.524,7.89,3)
}
export function courtCover(b,r,l,nav){
 if(nav)return
 const [,x,z,a,w,d,n,t,top]=garage.find(g=>g[0]===r[0])
 const f=new Frame(b,x,z,a)
 f.flat(w*.5,.139,-d/2,w+.174,d+.189,0xa9a49a,M.CONCRETE)
 f.box(w*.5,1.271,-d,w,t-.169,.138,shell,M.STUCCO,31)
 f.box(w*.5,t-.144,0,w+.161,.241,.143,ivory,M.PLANK)
 for(let v of [0,w])f.box(v,1.271,-d*.501,.108,t-.129,d,shell,M.STUCCO,31)
 hipped(f.sub(w*.5,-d*.501),w+.375,d+.309,t,top,roof,ivory,l,.255)
 const R=rng(x+z)
 for(let i=0;i<n;i++){
  let span=w/n,u=span*(i+.5)
  f.box(u,1.909,-d+.347,span-.119,.623,.699,0xb2a17d,M.PLANK,31)
  if(l){
   f.box(u,.193,-d+.896,1.551,.141,.224,shoe,M.CONCRETE,31)
   f.flat(i*span,.145,-d*.424,.071,d*.833,0xe4dccd)
   f.box(u,t-.185,-2.181,.087,.129,4.42,0xc8bb9f,M.PLANK,31)
   f.box(u,2.057,-4.021,.859,.098,.163,0xf4e0b4,M.GLOW,31)
   if(i%2)f.box(u,.473,-d+.428,1.056,.689,.732,R.pick([0x4e5555,0x616a6f,0x8a6747]),M.PLANK)
  }
  for(let s of pair){
   let X=u+s*span*.5
   if(i&&s<0)continue
   f.box(X,1.189,.02,.159,t-.166,.173,ivory,M.PLANK,31)
   f.box(X,.274,.016,.269,.331,.263,shoe,M.CONCRETE,31)
   if(l)f.beam([X,t-.752,0],[X,t-.091,-.731],.105,.108,white,M.PLANK)
  }
 }
}
