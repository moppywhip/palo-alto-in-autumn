// The Lucy house and 801 Kipling. Both show a gable to Homer, but one
// has a stucco face and plaster porch and the other brown shingle walls.
import {Frame,unit} from './mesh.js'
import {M,pi,cos,sin,round,tint,rng} from './palette.js'
import {sash,profile,spindles,skirt} from './carpentry.js'
import {hipped,course,sconce,downspout} from './woodwork.js'
import {sign} from './atlas.js'
import {grille} from './eastMasonry.js'
import {timberDoor,casement} from './eastHeritage.js'
import {skin,pair,molding,landing,pave,border,curbGate,chimney,sashCap} from './eastHomeParts.js'
import {bush,pots,gardenTree,tuft} from './garden.js'

const h=pi/2,light=0xeee8d9,cream=0xefe0bc,cedar=0x87513d
const dark=0x5a382b,slate=0x695e52,taupe=0x9b8b71,cocoa=0x594335
export function pickets(f,l,w,t=.827,c=light,posts=2.141){
 f.box(0,.347,0,w,.087,.075,c,M.PLA)
 f.box(0,.125+.696*t,0,w,.076,.073,c,M.PLA)
 let n=round(w/.143),m=round(w/posts)||1
 for(let j=0;j<=m;j++){
  const u=w*(j/m-.5)
  f.box(u,.157+t*.52,0,.134,t+.117,.127,c,M.PLANK)
  if(l){
   f.box(u,.219+t,0,.177,.072,.169,tint(c,1.05),M.PLANK)
   f.pole(u,0,.24+t,.115,.113,c,M.PLA,.023,4)
  }
 }
 if(!l)return
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  f.box(x,.133+t*.435,.058,.081,t*.872,.037,c,M.PLANK,31)
  f.b.tri(f.p(x-.041,.113+t*.873,.077),f.p(x+.041,.113+t*.873,.077),f.p(x,.184+t*.89,.077),c,M.PLA)
 }
}
export function clippedFir(f,x,z,t,l,k=0){
 const q=f.sub(x,z)
 const R=rng(16+k)
 q.pole(0,0,.112,t*.331,.085,0x60452d,M.BARK,.047,6)
 for(let i=0;i<7;i++){
  const u=i/6
  const y=.411+(t-.478)*u,w=(.295+.164*sin(pi*u))*(1-.489*u)
  q.ball(.094*sin(5*u+k),y,.05*cos(4*u),w,0x33472e,M.MOSS,w*1.637,w,6)
  if(l)bush(q,.114*sin(5*u+k),y-w*1.426,.06*cos(4*u),w*1.093,w*3.261,tint(0x3c552f,.883+R()*.442),R,1)
 }
}
export function beamGable(f,l,w,d,y,t,c,trim,body,m=M.STUCCO,over=.751,projection=.824,exposed=5){
 const W=w*.5+over
 profile(f,[[-W,y],[0,t],[W,y]],d,c,body,trim,l,m,M.ROOF,projection)
 f.box(0,t,-d*.5,.108,.121,d+projection*2+.078,tint(c,1.076),M.ROOF)
 for(let s of pair){
  const x=W*s
  f.box(x,y-.055,-d*.5,.123,.191,d+2*projection+.077,trim,M.PLANK)
  f.box((W-.312)*s,y-.101,-d*.5,.796,.087,d+2*projection,trim,M.PLANK)
  if(l){
   let E=f.sub(x,-d*.5,-s*h),n=round(d/.677)
   for(let i=0;i<n;i++)E.box(d*((i+.5)/n-.5),y-.199,-.419,.088,.153,over+.233,tint(trim,.885),M.PLANK)
   E.box(0,y+.022,.063,d+projection*2,.071,.125,tint(trim,.784),M.METAL)
  }
 }
 if(!l)return
 // Projecting purlins cast the five characteristic shadows immediately
 // beneath the gable. The back bargeboard has a shorter row.
 for(let j=0;j<exposed;j++){
  const x=(W*1.731)*(j/(exposed-1)-.5)
  const y0=t-(t-y)*Math.abs(x)/W
  f.box(x,y0-.201,projection*.464,.217,.276,projection+.266,trim,M.PLANK)
  f.box(x,y0-.224,projection+.14,.199,.213,.039,tint(trim,1.14),M.PLANK)
  if(l>1){
   f.box(x,y0-.318,.046,.258,.107,.288,tint(trim,.928),M.PLANK)
   f.box(x,y0-.265,.241,.222,.087,.416,trim,M.PLANK)
   f.beam([x,y0-.415,.078],[x,y0-.261,.516],.144,.141,trim,M.PLANK)
  }
 }
}
function dado(q,l,w,t,c=0xe7dabe){
 q.box(0,t*.5,.021,w,t,.097,c,M.CLAP,29)
 course(q,0,.077,w,.096,t-.066,c,l,.156,.016)
 q.box(0,t-.041,.069,w+.018,.107,.171,dark,M.PLANK)
 q.box(0,t+.021,.083,w+.021,.041,.212,tint(cedar,.7),M.PLANK)
}
function roundedCorners(q,l,w,y,r,c){
 // Plaster spandrels at the heads of the porch openings.
 for(let s of pair){
  let x=s*(w*.5-r),u=y-r
  const N=[-q.v,0,q.u]
  let p=(a,z)=>q.p(x+s*r*cos(a),u+r*sin(a),z)
  for(let i=0,n=l?9:4;i<n;i++){
   let j=i*h/n,k=(i+1)*h/n
   q.b.tri(q.p(w*.5*s,y,0),p(j,0),p(k,0),c,M.STUCCO,N)
   q.b.quad(p(j,0),p(k,0),p(k,-.359),p(j,-.359),tint(c,.803),M.STUCCO)
  }
 }
}
export function lucy460(b,r,l,nav){
 const f=new Frame(b,457.39,435.52,pi+.00624)
 const w=12.823,d=16.314,y=3.322,t=6.491,plaster=0xd5b083,roof=0x655f55
 const paint=0xf1e0c5,beam=0x95654a,terracotta=0x714431
 if(nav){
  nav.rect(f,-4.071,.837,2.211,1.936,.061)
  nav.rect(f,.255,.429,2.418,.884,.062)
  nav.rect(f,4.684,1.016,2.983,1.57,.045)
  nav.rect(f,-6.988,-5.153,.127,8.774,.045)
  return
 }
 skin(f,0,-9.405,w,13.801,.057,y+.028,plaster,M.STUCCO)
 skin(f,2.697,-1.266,7.439,2.544,.114,y+.033,plaster,M.STUCCO)
 skin(f,-3.597,-1.279,5.556,2.655,.109,.731,plaster,M.STUCCO)
 beamGable(f,l,w,d,y,t,roof,beam,plaster,M.STUCCO,.943,.936,7)
 // Single clerestory opening. Paired three-part sash below the ridge,
 // a long beveled sill and the four brackets immediately below it.
 sash(f,0,4.586,.034,1.431,1.053,2,paint,l,2)
 f.box(0,3.978,.102,1.761,.179,.368,paint,M.PLANK)
 for(let x of [-.677,-.392,.392,.677])f.box(x,3.832,.134,.136,.157,.186,paint,M.PLANK)
 // A shallow three-sided oriel beneath its individual brown cap.
 const oriel=f.sub(.612,.713)
 skin(oriel,0,-.371,1.894,.789,0,2.941,plaster,M.STUCCO)
 dado(oriel,l,1.962,1.111)
 for(let s of pair){
  const cant=oriel.sub(1.082*s,-.311,-1.112*s)
  skin(cant,0,-.112,.792,.251,.115,2.898,plaster,M.STUCCO)
  dado(cant,l,.747,1.104)
  sash(cant,0,1.911,.033,.444,1.362,1,paint,l,1)
 }
 sash(oriel,0,1.946,.073,1.069,1.517,1,paint,l,1)
 hipped(oriel.sub(0,-.401),2.792,1.218,2.918,3.164,roof,terracotta,l,.283)
 grille(oriel,-.075,.663,.097,.39,.169,0x453531,l)
 const right=f.sub(2.672,.025)
 dado(right,l,7.481,1.094)
 for(let x of [2.853,4.847])sash(f,x,1.965,.036,1.251,1.58,1,paint,l,1)
 const q=f.sub(-3.764,.029)
 q.box(0,.706,-1.206,5.193,.143,2.666,taupe,M.CONCRETE)
 q.box(0,3.139,-1.224,5.413,.301,2.886,tint(plaster,.916),M.STUCCO)
 for(let s of pair){
  let x=2.298*s
  q.box(x,1.83,-.154,.62,2.421,.436,plaster,M.STUCCO)
  q.box(x,1.148,-.787,.579,1.134,1.777,plaster,M.STUCCO)
 }
 roundedCorners(q.sub(0,.086),l,3.986,3.023,.657,plaster)
 const end=f.sub(-6.332,-1.433,h)
 roundedCorners(end,l,1.925,3.029,.476,plaster)
 timberDoor(q.sub(.336,-2.481),l,1.081,.796,2.996,0x67392c,beam,'460',.417)
 sconce(q,-.619,2.498,-2.339,l)
 casement(q,l,-1.505,1.222,2.641,1.05,2,3,paint,0,-2.487)
 dado(q.sub(1.333,0),l,2.532,1.138)
 dado(q.sub(-2.232,0),l,.842,1.136)
 dado(q.sub(-2.622,-1.305,h),l,2.622,1.136)
 q.box(1.074,1.365,.019,2.067,.664,.185,plaster,M.STUCCO)
 q.box(1.074,1.708,.027,2.157,.077,.239,terracotta,M.PLANK)
 landing(q.sub(-.942,.041),l,1.677,1.362,.813,4,0x978370,0x3b3027)
 pave(q.sub(-.923,1.384),1.794,2.641,.141,0xbbaf95,M.CONCRETE)
 if(l){
  const plaque=q.sub(1.412,.144)
  plaque.box(0,1.411,0,.283,.186,.038,0x3a3027,M.METAL)
  plaque.front(0,1.412,.027,.248,.144,0x927644,M.METAL)
  sign(plaque,0,1.409,.035,.207,.084,'1910',0x2f281f,'Fraunces',640,2)
 }
 for(let s of pair){
  const face=f.sub(s*w/2,-d*.5,-h*s)
  dado(face.sub(.962*s,0),l,14.149,1.094,0xded1ba)
  for(let x of [-5.247,-2.887,.779,3.728,6.282]){
   if(s<0&&x< -4.998)continue
   let short=x===.779
   sash(face,x,short?2.276:1.93,.014,short?1.228:1.842,short?.787:1.494,short?1:2,paint,l,2)
   grille(face,x,.528,.123,.552,.211,dark,l)
  }
  downspout(face,-s*7.692,.064,3.317,beam,l,.641)
 }
 chimney(f.sub(2.102,-7.429),l,.737,.64,4.175,6.862,0xa15a45)
 const back=f.sub(0,-d,pi)
 dado(back,l,w,1.099)
 timberDoor(back.sub(1.895,.106),l,.974,.737,2.856,terracotta,paint)
 landing(back.sub(1.897,.085),l,1.306,1.432,.737,4)
 for(let x of [-4.577,-1.731,4.413])sash(back,x,1.953,.053,1.835,1.466,2,paint,l,1)
 grille(back,0,4.517,.073,1.149,.824,dark,l)
 if(!l)return
 // The two pencil cypresses stand at different depths beside the white wall.
 clippedFir(f,3.875,.962,3.991,l,4601)
 clippedFir(f,5.948,.633,3.408,l,4602)
 border(f.sub(3.233,.947),l,4.367,.957,.431,0x4e652f,0,4603)
 border(f.sub(-2.061,1.219),l,2.49,1.919,.816,0x66793a,0xd9885c,4604)
 border(f.sub(-6.018,1.397,-h),l,2.847,.991,1.753,0x516538,0,4605)
 border(f.sub(6.787,-6.765,h),l,11.477,.782,.945,0x475933,0,4606)
 const R=rng(460)
 for(let j=0;j<13;j++)tuft(f,-2.96+R()*3.661,.12,1.241+R()*.431,.216+R()*.232,.224+R()*.242,0x6f8032,R)
 pots(q,.211,.534,R,l,.817,0xcc7957)
}


function heritageLight(q,l,x,b,t,w,n=2){
 const p=q.sub(x,.032)
 const h=t-b,y=(b+t)/2
 const casing=0xf1eadc
 p.front(0,y,.003,w+.068,h+.076,0x3d3c39)
 p.front(0,y,.021,w,h,0x9eacb1,M.WINDOW,[0,0,1,1])
 for(let s of pair){
  p.box(w*.5*s,y,.056,.074,h+.092,.113,casing,M.PLANK)
  p.box(0,y+h*.5*s,.059,w+.126,.078,.125,casing,M.PLANK)
 }
 if(!l)return
 p.box(0,b-.078,.089,w+.141,.075,.182,tint(casing,.912),M.PLANK)
 p.box(0,b+h*.648,.059,w,.044,.066,casing,M.PLANK)
 for(let i=1;i<n*3;i++){
  let X=w*(i/(n*3)-.5)
  if(i%3===0){
   p.box(X,y,.057,.088,h,.109,casing,M.PLANK)
   for(let s of pair)p.box(X+.052*s,y,.103,.02,h,.031,tint(casing,.918),M.PLANK)
  }else{
   let H=n===1?h*.35:h-.044
   p.box(X,t-H*.5,.053,.024,H,.058,casing,M.PLANK)
  }
 }
}
export function kipling801(b,r,l,nav){
 const f=new Frame(b,441.655,435.88,pi-.032395)
 const w=11.112,d=14.956,y=3.484,t=5.978,brown=0x573d32,paint=0xf2ebe1
 const west=f.sub(w/2,-d/2,-h),east=f.sub(-w/2,-d/2,h)
 if(nav){
  nav.rect(f,-.28,3.189,13.888,.128,.056)
  nav.rect(west,-5.317,1.242,10.678,.136,.067)
  nav.rect(west,5.533,1.239,5.797,.128,.072)
  nav.rect(west,1.309,.461,2.485,1.291,.078)
  nav.rect(f,-7.027,-1.023,.131,8.711,.06)
  return
 }
 skin(f,0,-d*.5,w,d,.014,.791,0x655240,M.STUCCO)
 skin(f,-1.129,-d*.5,w-2.262,d,.761,y+.028,brown,M.SHAKE)
 skin(f,4.42,-3.199,2.262,6.395,.761,y+.028,brown,M.SHAKE)
 skin(f,4.424,-13.446,2.262,3.043,.761,y+.028,brown,M.SHAKE)
 beamGable(f,l,w,d,y,t,0x675953,paint,brown,M.SHAKE,.982,.921,5)
 // Deep shakes, white divided lights and the high bathroom strip facing
 // Homer. The front door and covered steps face the quieter Kipling side.
 heritageLight(f,l,-3.757,1.231,2.846,1.993,2)
 heritageLight(f,l,-.044,1.201,2.841,2.041,2)
 casement(f,l,3.468,2.132,2.837,1.294,3,1,paint)
 heritageLight(f,l,.114,3.967,5.082,.833,1)
 for(let s of pair){
  f.box(s*5.468,2.066,.063,.123,2.694,.133,paint,M.PLANK)
  downspout(f,s*5.344,.041,y-.097,0x75705d,l,.391)
  grille(f,s*3.271,.477,.058,.503,.211,0x392f27,l)
 }
 f.box(0,.869,.034,w+.176,.166,.137,tint(brown,1.089),M.PLANK)
 for(let v of [-4.779,-1.657])heritageLight(west,l,v,1.336,2.794,1.773,2)
 heritageLight(west,l,6.024,1.339,2.8,1.618,2)
 const porch=west.sub(1.673,.039)
 porch.box(0,.836,-1.07,5.584,.167,2.366,0x7a5343,M.PLANK)
 porch.box(0,3.279,-.963,5.481,.151,2.966,0xcfb9a2,M.PLANK)
 porch.box(0,3.099,.073,5.787,.251,.249,paint,M.PLANK)
 for(let x of [-2.551,-1.531,1.58,2.534]){
  porch.box(x,1.964,.056,.236,2.221,.242,paint,M.PLANK)
  porch.box(x,2.947,.064,.329,.101,.341,paint,M.PLANK)
  porch.box(x,1.102,.054,.361,.547,.369,paint,M.PLANK)
 }
 porch.box(2.105,1.288,.136,.918,.777,.229,brown,M.SHAKE)
 porch.box(-2.079,1.28,.136,.919,.79,.231,brown,M.SHAKE)
 for(let x of [-2.117,2.106])porch.box(x,1.719,.135,1.013,.096,.356,paint,M.PLANK)
 const inset=porch.sub(0,-2.288)
 timberDoor(inset.sub(.027,.014),l,1.158,.942,2.999,0x614030,paint,'801',.476)
 for(let s of pair)heritageLight(inset,l,s*1.682,1.222,2.887,.825,1)
 sconce(inset,1.044,2.585,.041,l)
 landing(porch.sub(-.037,.189),l,2.093,1.297,.886,5,0x988575,0x453d31)
 for(let x of [-5.271,-1.926,1.964,4.875])heritageLight(east,l,x,1.458,2.817,1.987,2)
 const back=f.sub(0,-d,pi)
 for(let x of [-3.825,.068])sash(back,x,2.117,.016,1.859,1.374,2,paint,l,3)
 timberDoor(back.sub(3.189,.024),l,1.028,.763,2.83,cedar,paint)
 landing(back.sub(3.185,.088),l,1.408,1.12,.802,4)
 grille(back,0,4.288,.027,1.054,.673,0x3b312b,l)
 chimney(f.sub(-1.002,-4.716),l,.642,.641,4.788,6.392,0x8f563d)
 // The fence turns behind the palm, then splits at the front walk.
 pickets(f.sub(-.105,3.198),l,13.834,.966,paint)
 pickets(west.sub(-5.112,1.241),l,11.146,.974,paint)
 pickets(west.sub(5.838,1.241),l,5.821,.969,paint)
 curbGate(f.sub(-6.795,-2.019),l,2.251,1.946,0xece9d8)
 if(!l)return
 border(f.sub(-2.441,1.071),l,6.339,1.981,.833,0x4a673b,0xdd9679,8011)
 border(f.sub(2.769,1.713),l,2.889,1.88,1.017,0x415b31,0,8012)
 border(west.sub(-3.224,.553),l,5.496,.873,.776,0x59643b,0,8013,true)
 border(west.sub(6.212,.675),l,3.387,.922,.949,0x657238,0xe9b273,8014,true)
 gardenTree(f,2.216,2.284,2.83,1.411,0xad6d42,8015,l)
 if(l===2){
  const R=rng(801)
  pots(porch,1.244,-.143,R,l,.819,0xc2704c,.939)
  pots(porch,-1.732,-.396,R,l,1.106,0xdf8c73,.924)
  for(let j=0;j<14;j++)tuft(f,-5.39+R()*6.137,.156,2.439+R()*.489,.199+R()*.381,.387+R()*.287,0x7a7e41,R)
 }
}

