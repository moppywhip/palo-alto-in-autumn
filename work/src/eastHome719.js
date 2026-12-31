// 719 Webster. The original full-width gable is still visible in
// front of the two lower pitched dormers. The right-hand extension
// has a low shed and the newer second dwelling has its own hip roof.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {lathe,sash,profile} from './carpentry.js'
import {course,downspout,sconce,hipped,transomDoor} from './woodwork.js'
import {grille} from './eastMasonry.js'
import {pickets} from './eastHomeLucy.js'
import {drive} from './eastHomeModern.js'
import {bush,pots,tuft} from './garden.js'
import {skin,pair,molding,border,landing,sashCap,dentils,pave,cart} from './eastHomeParts.js'
import {sign} from './atlas.js'

const h=pi*.5,roof=0x84776b,sill=0x65756d,linen=0xeeeae0,oak=0x715341
const slate=0x9f9e90,fog=0xc2c4bd,clay=0xc5b6a3,ivory=0xfbf3de,iron=0x564c42
const x0=697.931,z0=329.473
export function install719(d){
 const a=d.b.find(r=>r[0]===55807)
 const b=d.b.find(r=>r[0]===63994)
 if(!a||!b)return
 // Match the stepped footprint and its recessed front porch to the
 // two 3DEP ridges. The pre-addition trace included open front steps.
 a[4]=[709.719,325.606,x0,325.606,x0,329.255,699.333,329.255,699.333,333.289,705.934,333.289,705.934,336.082,713.301,336.082,713.301,329.717,709.719,329.717]
 a[5]=1
 a[6]=9.427
 if(a[11]?.[2]){
  a[11][2][0]=6.021
  a[11][2][3]=[-4.297,16.116]
 }
 b[4]=[716.722,335.682,726.496,335.682,726.496,331.029,727.452,331.029,727.452,324.461,721.642,324.461,721.642,329.674,716.722,329.674]
 b[5]=5
}
function porch(f,l){
 const p=f.sub(1.813,-1.386)
 p.box(0,.417,.708,4.056,.708,1.411,0x807f73,M.CLAP)
 p.box(0,.82,.706,4.149,.147,1.512,slate,M.PLANK)
 p.box(0,3.287,.76,4.076,.192,1.847,0xe1dbc8,M.PLANK)
 // Wainscot returns to the stout corner column.
 skin(p,1.906,.723,.223,1.479,.854,1.728,fog)
 skin(p,.868,1.312,2.117,.193,.853,1.746,fog)
 p.box(.867,1.764,1.312,2.219,.102,.279,linen,M.PLANK)
 p.box(1.908,1.764,.656,.312,.101,1.418,linen,M.PLANK)
 p.box(.867,1.634,1.457,2.161,.067,.077,ivory,M.PLANK,29)
 lathe(p,1.776,1.217,1.746,1.458,.142,linen,l)
 p.box(1.763,3.173,1.223,.356,.081,.354,linen,M.PLANK)
 p.box(-.942,2.036,.037,1.203,2.327,.115,linen,M.PLANK)
 p.box(-.942,1.994,.114,1.034,2.216,.071,oak,M.PLANK)
 p.box(-.942,.917,.146,1.132,.063,.252,slate,M.METAL)
 p.disk(-.943,2.24,.151,.214,.462,0x777c72,M.GLASS,19)
 p.ring(-.943,2.24,.166,.233,.483,.039,ivory,M.PLANK,22,0,pi*2)
 for(let x of [-1.146,-.736]){
  p.box(x,1.368,.162,.337,.619,.034,0x896548,M.PLANK,31)
  p.front(x,1.368,.18,.298,.523,0x755337,M.PLANK)
 }
 p.box(-.556,1.793,.16,.073,.269,.038,0xa78152,M.METAL)
 if(l){
  p.ball(-.557,1.763,.212,.05,0xc0995e,M.CHROME)
  sconce(p,-.174,2.613,.047,l)
  p.box(-.132,2.073,.059,.291,.181,.082,sill,M.METAL)
  sign(p,-.127,2.082,.108,.234,.108,'719',ivory,'Fraunces',560,4)
 }
 sashCap(p,l,.873,.027,1.924,2.842,1.214,1,linen,2)
 p.box(1.22,1.603,.136,.382,.194,.188,0x566061,M.METAL)
 landing(p.sub(-1.057,1.478),l,1.543,1.551,.885,5,clay)
 pave(p.sub(-1.05,3.024),1.515,4.789,.149,0xb1a79b,M.CONCRETE,4)
 if(l){
  pots(p,.136,.763,rng(719),l,.778,0xa35436,.896)
  p.flat(-.92,.901,.53,.893,.483,0x9b7751,M.FABRIC)
 }
}
function gable(f,l){
 // Brown roof cheeks cross the steep white facade. A single continuous
 // line of cedar shingles flares out below the two upper sashes.
 const front=f.sub(0,.054)
 const points=[[-4.355,5.941],[-1.357,7.497],[0,8.906],[1.336,7.512],[4.354,5.956]]
 profile(front,points,11.844,roof,fog,linen,l,M.CLAP,M.ROOF,.394)
 const back=f.sub(0,-11.836,pi)
 for(let q of [front,back]){
  q.box(0,4.942,-.045,7.791,2.178,.091,fog,M.CLAP)
  // Raised central field follows the pre-renovation photo, which
  // shows a narrow raking fascia above two single sash windows.
  const P=(x,y,z)=>q.p(x,y,z)
  const sides=[[-4.147,3.82],[-2.675,5.983],[-1.313,7.469],[0,8.883],[1.313,7.469],[2.675,5.983],[4.147,3.82]]
  for(let j=1;j<sides.length;j++){
   const [a,y]=sides[j-1],[b,t]=sides[j]
   const n=[-q.v,0,q.u]
   q.b.quad(P(a,3.597,.124),P(b,3.597,.124),P(b,t,.124),P(a,y,.124),fog,M.CLAP,n,[a/2.063,0,b/2.063,Math.max(y,t)/2.299])
   q.beam([a,y,.161],[b,t,.161],.093,.137,linen,M.PLANK)
   if(l)q.beam([a,y-.091,.181],[b,t-.091,.181],.044,.084,0xe2ddd0,M.PLANK)
  }
  for(let s of pair)sashCap(q,l,1.073*s,.152,4.377,5.883,.903,1,linen,1,0x899695)
  grille(q,0,7.214,.183,.36,.809,linen,l)
  q.box(0,7.672,.204,.423,.07,.163,linen,M.PLANK)
  if(l===2){
   for(let i=0;i<32;i++){
    const y=3.894+i*.147,w=(y>6?8.805-y:4.065-(y-3.902)*.695)*1.955
    if(w>.037)q.box(0,y,.13,w,.013,.023,0xe0dfd3,M.PLANK,29)
   }
  }
  q.box(0,3.456,.318,8.583,.257,.904,0xe7e1d0,M.PLANK)
  for(let [a,A,y,t] of [[.142,.46,4.18,3.758],[.46,.828,3.758,3.612]]){
   q.b.quad(P(-4.321,y,a),P(-4.321,t,A),P(4.321,t,A),P(4.321,y,a),roof,M.ROOF)
  }
  q.box(0,3.499,.773,8.712,.193,.165,linen,M.PLANK)
  molding(q,l,0,3.34,.604,8.621,linen)
  dentils(q,l,0,3.266,.394,8.383,ivory,.211)
 }
 for(let s of pair){
  const q=f.sub(3.861*s,-5.872,-s*h)
  // The long side dormer has a continuous sill with groups of three.
  skin(q,0,-.063,11.745,.139,3.47,5.992,fog)
  course(q,0,.012,11.66,3.983,5.928,fog,l,.154)
  for(let [x,w,n] of [[-4.135,1.974,3],[-1.228,1.412,2],[1.691,1.106,1],[4.129,1.806,3]])sashCap(q,l,x,.019,4.391,5.842,w,n,linen,1)
  q.box(0,5.901,.229,12.372,.158,.418,linen,M.PLANK)
  for(let x of [-5.844,5.841])q.box(x,4.892,.028,.139,1.973,.092,linen,M.PLANK)
  const P=(x,y,z)=>q.p(x,y,z)
  q.b.quad(P(-6.339,4.162,0),P(-6.339,3.533,.946),P(6.317,3.533,.946),P(6.317,4.162,0),roof,M.ROOF)
  q.box(0,3.434,.686,12.811,.193,.473,linen,M.PLANK)
  q.box(0,3.539,.926,12.853,.122,.131,linen,M.PLANK)
  q.box(0,3.318,.261,12.169,.235,.586,linen,M.PLANK)
  if(l)dentils(q,l,0,3.221,.268,11.858,ivory,.257)
  downspout(q,s*5.284,.011,3.354,linen,l,.261)
 }
}
function annex(f,l){
 skin(f,4.896,-11.644,3.451,7.378,.129,3.81,fog)
 skin(f,1.731,-13.524,4.224,3.592,.119,3.786,fog)
 const p=f.sub(4.691,-11.721)
 hipped(p,4.751,8.151,3.754,4.711,roof,ivory,l,.387)
 hipped(p.sub(-2.284,-1.673),5.116,4.994,3.749,4.523,roof,ivory,l,.341)
 const face=f.sub(5.221,-7.941)
 sashCap(face,l,0,0,1.239,2.941,1.496,2,linen,3)
 const right=f.sub(6.623,-11.612,-h)
 for(let x of [-2.201,.116,2.313])sashCap(right,l,x,.019,1.283,2.849,1.382,2,linen,3)
 const back=f.sub(3.061,-15.342,pi)
 sashCap(back,l,-1.746,.023,1.171,2.972,1.918,2,linen,3)
 transomDoor(back.sub(.645,0),0,.484,sill,ivory,l)
 landing(back.sub(.641,.122),l,1.368,.781,.502,3,clay)
}
function frontYard(f,l){
 const R=rng(719)
 drive(f.sub(-6.417,-22.199),3.186,29.912,0xa1988a)
 f.flat(-5.746,.149,-19.707,4.578,5.461,0x9b968d,M.AGGREGATE)
 f.flat(-1.813,.132,-20.371,4.845,6.871,0xa3a099,M.CONCRETE)
 border(f.sub(-2.167,.813),l,3.682,1.117,.532,0x51613a,0xb07a45,719)
 border(f.sub(2.986,.931),l,2.187,1.284,.651,0x4a622f,0xe6d3b6,791)
 border(f.sub(7.122,-2.13,h),l,11.611,.943,1.19,0x597039,0,790,true)
 pickets(f.sub(5.52,5.589),l,4.624,.864,linen)
 pickets(f.sub(7.876,2.862,h),l,5.526,.869,linen)
 pickets(f.sub(3.219,4.424,h),l,2.289,.874,linen)
 if(!l)return
 for(let i=0;i<24;i++)tuft(f,3.869+R()*2.979,.123,4.882+R()*.534,.289,.451,0x627333,R)
 for(let i=0;i<5;i++)bush(f,5.337+R()*1.443,.144,2.792+R()*1.875,.523,.712+R()*.42,0x617945,R,l)
 cart(f.sub(-3.667,8.492,.093),l,0x233e36,1.098)
 cart(f.sub(.083,8.483,-.062),l,0x436581,1.076)
}
export function webster719(b,r,l,nav){
 const f=new Frame(b,x0,z0,h)
 if(nav){
  nav.rect(f,1.81,-.59,3.981,1.527,.068)
  nav.rect(f,.756,.855,1.553,1.585,.046)
  nav.rect(f,5.522,5.589,4.674,.114,.062)
  nav.rect(f,7.871,2.862,.121,5.547,.054)
  nav.rect(f,3.224,4.424,.117,2.343,.059)
  for(let u of [-3.667,.083])nav.rect(f,u,8.482,.61,.654,.044)
  return
 }
 skin(f,-2.043,-.746,3.654,1.505,.177,3.38,fog)
 skin(f,0,-6.552,7.696,10.361,.135,3.413,fog)
 f.box(-2.042,.436,-.706,3.721,.783,1.444,slate,M.CLAP)
 f.box(-2.042,.864,.029,3.756,.133,.128,linen,M.PLANK)
 course(f,-2.045,.012,3.65,.851,3.344,fog,l,.149)
 const fronts=f.sub(-2.055,.037)
 for(let [x,w] of [[-1.134,.563],[0,1.441],[1.134,.563]])sash(fronts,x,2.198,.064,w,1.461,1,linen,l,x===0?0:1,0x8b958e,false)
 molding(fronts,l,0,3.017,.079,3.227,linen)
 molding(fronts,l,0,1.355,.081,3.199,linen)
 for(let x of [-1.618,1.621])fronts.box(x,2.189,.098,.137,1.616,.132,linen,M.PLANK)
 for(let x of [-3.793,-.266])f.box(x,1.992,.049,.117,2.811,.093,ivory,M.PLANK)
 const north=f.sub(-3.853,-5.817,h)
 const south=f.sub(3.849,-4.639,-h)
 for(let x of [-4.511,-1.546,1.772,4.293])sashCap(north,l,x,.032,1.398,2.979,1.238,2,linen,1)
 for(let x of [-1.973,.973])sashCap(south,l,x,.029,1.389,2.956,1.722,2,linen,1)
 const rear=f.sub(-2.236,-11.729,pi)
 sashCap(rear,l,0,.029,1.41,2.93,1.954,2,linen,1)
 porch(f,l)
 gable(f,l)
 annex(f,l)
 frontYard(f,l)
}


// The secondary home at the end of the drive has a cross hip above
// a single-height strip wrapping around the Webster side.
export function webster723(b,r,l,nav){
 const f=new Frame(b)
 if(nav){
  nav.rect(f,721.119,327.814,1.132,1.734,.057)
  for(let z of [325.957,329.143])nav.rect(f,719.137,z,.374,.363,.036)
  return
 }
 const shell=0xd8d2bd,cap=0x675e51,edge=0xf4e8cf
 const a=f.sub(722.681,330.06)
 skin(a,.087,.274,7.851,9.012,3.308,5.788,shell)
 skin(a,-1.092,2.604,9.802,5.971,.123,3.511,tint(shell,.973))
 skin(a,1.907,-2.341,5.747,6.614,.137,3.534,tint(shell,.989))
 hipped(a,8.711,10.611,5.753,8.234,cap,edge,l,.49)
 hipped(a.sub(-1.044,.874),5.383,5.773,5.744,7.285,cap,edge,l,.453)
 for(let z of [325.957,329.143]){
  f.box(719.137,1.703,z,.198,3.192,.213,edge,M.PLANK)
  f.box(719.137,.498,z,.374,.831,.363,shell,M.CLAP)
 }
 f.box(720.67,3.271,327.748,3.969,.153,4.218,edge,M.PLANK)
 const front=f.sub(716.698,332.668,h)
 const wing=f.sub(721.566,326.986,h)
 const upper=f.sub(718.756,330.212,h)
 const sides=[[-h,726.704,330.296,8.886],[0,722.785,334.879,7.838],[pi,722.755,325.785,7.811]]
 hipped(f.sub(721.421,332.817),10.971,7.073,3.308,4.418,cap,edge,l,.517)
 hipped(f.sub(724.632,327.277),6.997,6.776,3.329,4.495,cap,edge,l,.478)
 for(let [a,x,z,w] of sides){
  const q=f.sub(x,z,a)
  q.box(0,5.711,.079,w+.296,.198,.278,edge,M.PLANK)
  for(let s of pair){
   sashCap(q,l,s*.262*w,.049,4.216,5.414,1.542,2,edge,2)
   q.box(s*.49*w,4.529,.043,.146,2.416,.105,edge,M.PLANK)
   if(a===-h)sashCap(q,l,s*.241*w,.191,1.043,2.921,1.66,2,edge,2)
  }
 }
 for(let u of [-2.916,.352,2.688])sashCap(upper,l,u,.049,4.358,5.477,1.367,2,edge,2)
 for(let s of pair){
  sashCap(front,l,s*1.568,.057,1.069,2.75,2.135,3,edge,3)
  downspout(front,s*2.816,.051,3.231,edge,l,.298)
 }
 course(front,0,.041,5.919,.242,3.222,shell,l,.161)
 sashCap(wing,l,-1.643,.106,1.354,2.633,1.432,2,edge,1)
 transomDoor(wing.sub(.808,0),.068,.547,sill,edge,l)
 landing(wing.sub(.815,.191),l,1.535,.882,.574,3,clay)
 sconce(wing,1.697,2.244,.143,l)
 if(l){
  wing.box(1.725,1.668,.121,.403,.231,.129,iron,M.PLANK,31)
  sign(wing,1.725,1.672,.192,.319,.136,'723',linen,'Fraunces',645,6)
 }
 border(f.sub(715.762,332.954,h),l,5.731,1.039,.738,0x486131,0xd48a5d,723)
 border(f.sub(728.112,332.437,h),l,6.172,1.107,1.483,0x4b5f37,0,724,true)
}

