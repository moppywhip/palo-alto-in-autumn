// The yellow house above Channing. The corner bay looks up Cowper past
// the end of the porch, which has its own square balustrade above.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {chair} from './props.js'
import {profile,sash,spindles} from './carpentry.js'
import {hipped,downspout,course,sconce,transomDoor} from './woodwork.js'
import {skin,pair,landing,pave,cart,curbGate,border,chimney} from './eastHomeParts.js'
import {gardenTree,tuft,pots} from './garden.js'
import {parkKip} from './eastHomeKipling.js'

const h=pi/2,parchment=0xe8d7a2,ivory=0xf6f3e7,white=0xf4f0df,shale=0x796e63
const cream=0xe4ddc5,steps=0x555950,base=0x998770,brass=0xb59765,oldGold=0xa99571
const gloss=0xeae3d6,trim=0xeae6d5,pine=0x41552d,putty=0xe6dfcb,slate=0x4c5151
const black=0x292a29,dark=0x4b433c,metal=0x5e5348,oak=0x654b2c,green=0x344329
const bark=0x715636,grass=0x747c37,grave=0xbca787,tile=0xb89d79,willow=0x567035
const rose=0xc37569,earth=0x735340,bronze=0x614c2d

// Sash below a broad flat sill. The division between the two sizes
// of screen sits slightly above the center on this block.
export function highSash(f,l,x,y,w,t,n,c,glass=0x657675,slip=.153,shade=0,cap=c){
 const q=f.sub(x,.031,0,y)
 if(!l){sash(q,0,0,.062,w,t,n,c,l,1,glass);return}
 q.box(0,0,.009,w+.177,t+.156,.109,cap,M.PLANK,31)
 q.front(0,0,.084,w,t,glass,M.WINDOW,[0,0,1,1])
 q.box(0,-t/2-.097,.086,w+.251,.061,.172,cap,M.PLANK)
 for(let j=0;j<=n;j++){
  let u=w*(j/n-.5)
  q.box(u,0,.107,j&&j<n?.108:.067,t+.061,.081,c,M.PLANK,31)
  if(j<n&&shade){
   q.front(u+w*.5/n,(1-shade)*.5*t,.088,w/n-.078,t*shade,0xc3b7a0,M.BLINDS,[0,0,1,shade])
   if(l===2)q.box(u+w*.5/n,t*(.5-shade),.105,w/n-.079,.037,.021,tint(cap,.809),M.PLANK)
  }
 }
 for(let s of pair)q.box(0,t*s*.5,.118,w,.049,.072,c,M.PLANK)
 q.box(0,t*slip,.119,w,.059,.054,c,M.PLANK)
 if(l===2)q.front(0,t*slip-.041,.144,w-.017,.014,tint(c,.591))
}
export function cutBay(f,l,points,walls,y0,y1,c,seal=true,back=-.67){
 // Segment frames keep the side windows normal to each cut face.
 const out=[]
 for(let i=0;i+1<points.length;i++){
  const [x,z]=points[i],[X,Z]=points[i+1]
  const mid=f.sub((x+X)/2,(z+Z)/2,Math.atan2(Z-z,X-x))
  const width=Math.hypot(X-x,Z-z)
  mid.len=width
  mid.box(0,(y0+y1)/2,-.082,width+.009,y1-y0,.164,c,walls)
  if(seal){
   f.b.tri(f.p(0,y1,back),f.p(x,y1,z),f.p(X,y1,Z),c,walls)
   f.b.tri(f.p(0,y0,back),f.p(X,y0,Z),f.p(x,y0,z),tint(c,.762),walls)
  }
  out.push(mid)
 }
 return out
}
export function basement(f,l,x,length,z,y,c=base){
 const q=f.sub(x,z)
 q.box(0,y*.489,-.069,length,y*.969,.191,c,M.STUCCO)
 q.box(0,y-.056,.013,length+.042,.098,.134,tint(c,1.144),M.PLANK)
 q.box(0,y+.015,.036,length+.056,.047,.127,tint(c,1.282),M.PLANK)
 if(!l)return
 const N=Math.max(1,Math.round(length/3.4))
 for(let j=0;j<N;j++){
  const x=length*((j+.573)/N-.5)
  q.box(x,y*.583,.049,.459,.179,.057,tint(c,.693),M.METAL,31)
  q.front(x,y*.583,.084,.426,.146,black,M.GRAVEL)
  if(l===2)for(let i of pair)q.box(x+i*.068,y*.583,.089,.014,.133,.017,metal,M.METAL)
 }
}
export function newel(f,l,x,z,base,y,t,w=.171,fine=true){
 let q=f.sub(x,z)
 q.box(0,(base+y)/2,0,w,y-base,w,t,M.PLANK)
 q.box(0,y-.038,0,w+.049,.048,w+.049,t,M.PLANK)
 if(!l)return
 q.box(0,y+.014,0,w+.067,.065,w+.067,t,M.PLANK)
 q.box(0,y+.05,0,w-.018,.025,w-.018,tint(t,1.038),M.PLANK)
 if(!fine)return
 q.box(0,y-.183,0,w+.031,.045,w+.031,t,M.PLANK)
 q.box(0,base+.131,0,w+.026,.182,w+.026,t,M.PLANK)
}
export function slopingRail(q,l,x,w,y,t,depth,c,h=.73){
 q.beam([x,y+h,0],[x,t+h,depth],.076,.114,c,M.PLANK)
 q.beam([x,y+.148,0],[x,t+.148,depth],.06,.089,c,M.PLANK)
 if(!l)return
 const n=Math.max(2,Math.round(depth/.162))
 for(let i=1;i<n;i++){
  const k=i/n
  q.box(x,y+(t-y)*k+h*.5+.061,k*depth,w,h-.138,w,c,M.PLANK)
 }
}
function emmaCorner(f,l){
 // The chamfer faces the crossing. Its tall sash turn from the front
 // to the north wall in three equal groups.
 const bay=f.sub(3.34,.052)
 const p=[[-1.988,-.722],[-1.514,.036],[-.233,.036],[.946,-1.069],[.946,-2.432],[.392,-2.876]]
 const walls=cutBay(bay,l,p,M.CLAP,.717,5.99,parchment,true,-1.721)
 for(let [j,q]of walls.entries()){
  q.box(0,.77,.042,q.len+.051,.153,.218,trim,M.PLANK)
  q.box(0,.873,.009,q.len+.053,.102,.156,white,M.PLANK)
  q.box(0,5.844,.019,q.len+.035,.137,.146,trim,M.PLANK)
  if(j===0||j===4){course(q,0,0,q.len,.966,5.747,parchment,l,.141);continue}
  q.box(0,1.498,.024,q.len+.052,.206,.131,white,M.PLANK)
  q.box(0,3.154,.024,q.len+.066,.142,.147,white,M.PLANK)
  q.box(0,4.007,.024,q.len+.056,.123,.116,white,M.PLANK)
  q.box(0,5.688,.037,q.len+.053,.138,.128,white,M.PLANK)
  for(let y of [2.315,4.858])highSash(q,l,0,y,q.len-.315,1.529,1,ivory,0x566264,.059)
  for(let s of pair)q.box(s*(q.len/2-.093),3.586,.073,.175,4.352,.116,white,M.PLANK)
  course(q,0,0,q.len,3.261,3.937,parchment,l,.143)
 }
 if(l){
  const center=walls[2]
  center.box(0,5.846,.089,.131,.187,.302,ivory,M.PLANK)
  center.box(0,5.756,.084,.102,.064,.25,trim,M.PLANK)
 }
}
function emmaDoor(q,l){
 let d=q.sub(0,-.563,0,.93)
 d.box(0,1.138,.043,1.33,2.29,.124,white,M.PLANK)
 d.box(0,1.062,.127,1.088,2.157,.084,black,M.PLANK)
 d.box(0,2.185,.118,1.318,.123,.133,trim,M.PLANK)
 if(l){
  for(let s of pair){
   d.box(.579*s,1.107,.194,.063,2.173,.062,trim,M.PLANK)
   d.box(.207*s,.568,.173,.326,.79,.05,tint(slate,.761),M.PLANK)
  }
  d.box(0,1.559,.174,.807,.9,.079,black,M.PLANK)
  d.front(0,1.57,.229,.726,.804,0x53625c,M.WINDOW,[0,0,1,1])
  d.box(.426,.911,.238,.088,.229,.048,oldGold,M.METAL)
  d.ball(.425,.931,.306,.044,brass,M.METAL,.049,.049,7)
  d.box(0,.027,.22,1.098,.064,.21,brass,M.METAL)
  sconce(d,-.879,1.639,.066,l)
 }
 for(let s of pair){
  const x=1.65*s
  highSash(q.sub(x,-.591),l,0,2.453,1.095,.879,1,dark,0x586765,.407,0,white)
  q.box(x,2.99,-.476,1.341,.077,.133,cream,M.PLANK)
 }
}
function emmaPortico(q,l){
 q.box(0,.453,.656,5.394,.839,2.561,base,M.STUCCO)
 q.box(0,.887,.662,5.479,.106,2.617,steps,M.PLANK)
 const beam=0xede5cf
 q.box(0,3.575,.796,5.938,.348,2.78,beam,M.PLANK)
 q.box(0,3.765,.803,6.046,.058,2.877,white,M.PLANK)
 q.box(0,3.346,.801,5.824,.122,2.735,trim,M.PLANK)
 q.box(0,3.703,.836,6.044,.07,2.934,cream,M.PLANK)
 q.box(0,3.782,.818,5.961,.05,2.914,slate,M.ROOF)
 emmaDoor(q,l)
 for(let s of pair){
  const x=s*2.24
  q.box(x,2.058,1.694,.379,2.284,.379,white,M.PLANK)
  q.box(x,3.261,1.694,.634,.11,.634,trim,M.PLANK)
  q.box(x,3.174,1.694,.459,.131,.459,ivory,M.PLANK)
  q.box(x,1.002,1.694,.444,.168,.444,ivory,M.PLANK)
  if(l){
   q.box(x,3.111,1.694,.495,.067,.495,trim,M.PLANK)
   q.box(x,1.12,1.694,.421,.062,.421,trim,M.PLANK)
  }
  spindles(q.sub(x,.604,-s*h),0,0,.957,2.175,.685,trim,l,false)
  spindles(q,s*1.751,1.712,.94,1.026,.691,trim,l,false)
  newel(q,l,s*2.353,2.034,3.742,4.282,white,.241,false)
  spindles(q.sub(s*2.354,.768,-s*h),0,0,3.76,2.447,.457,trim,l,false)
  newel(q,l,s*1.279,1.943,.817,1.743,cream,.249,false)
  newel(q,l,s*1.25,3.436,.112,1.041,white,.158,false)
  slopingRail(q.sub(0,1.942),l,s*1.253,.056,.918,.154,1.494,white,.792)
 }
 for(let x of [-1.119,1.119])spindles(q,x,2.041,3.737,2.282,.461,trim,l,false)
 newel(q,l,0,2.039,3.75,4.239,white,.166,false)
 landing(q.sub(0,1.991),l,2.534,1.561,.938,5,steps)
 if(!l)return
 chair(q.sub(-1.731,.286,.283,.946),l,0xa09374,metal)
 q.pole(-1.213,1.229,.953,.456,.033,metal,M.METAL)
 q.pole(-1.213,1.229,1.41,.043,.274,oak,M.PLANK,.274,14)
 q.pole(-1.196,1.312,1.455,.125,.044,gloss,M.STONE,.047,8)
 for(let i of pair){
  const z=1.831
  q.pole(i*1.612,z,1.611,.066,.179,0xe0d9c8,M.STONE,.094,9)
  q.pole(i*1.612,z,1.677,.277,.083,0xd2c4a8,M.STONE,.215,12)
  q.pole(i*1.612,z,1.954,.052,.221,cream,M.STONE,.214,11)
  q.pole(i*1.612,z,2.007,.019,.171,earth,M.SOIL)
 }
 q.box(1.528,1.324,1.847,.399,.681,.108,ivory,M.PLANK)
 q.box(1.529,1.66,1.866,.443,.069,.148,cream,M.PLANK)
 sign(q,1.533,1.369,1.911,.328,.134,'904',black,'Fraunces',658,1)
 const R=rng(904)
 pots(q,1.054,-.047,R,l,1.082,0xa55c57,.951)
 pots(q,-.876,-.069,R,l,1.036,0x5c7947,.95)
}


function emmaYard(q,l){
 const R=rng(9043)
 q.flat(.927,.121,2.968,11.783,5.592,grass,M.GRASS)
 q.flat(6.433,.124,-7.826,5.475,18.441,0x748348,M.GRASS)
 pave(q.sub(-1.577,3.332),2.055,2.512,.146,0xc5b299,M.CONCRETE,2)
 pave(q.sub(3.632,-10.267,-h),.919,5.751,.147,0xb6a78c,M.CONCRETE,5)
 border(q.sub(-4.398,2.968),l,3.168,2.176,2.227,green,0,9049)
 border(q.sub(2.911,1.303),l,3.384,1.859,.547,pine,0,9048)
 border(q.sub(.877,2.931),l,1.791,1.126,.644,willow,0,9041)
 border(q.sub(2.359,.593),l,1.214,.633,.751,green,0,9045)
 border(q.sub(5.034,-2.601,-h),l,2.551,1.286,.927,pine,0,9047)
 border(q.sub(7.317,-11.858,-h),l,2.831,2.073,2.176,pine,rose,9044)
 if(!l)return
 for(let i=0;i<42;i++){
  let x=R.b(1.243,5.875),z=R.b(.719,2.668)
  if(i<18){x=R.b(4.76,5.481);z=R.b(-5.136,-2.409)}
  tuft(q,x,.136,z,R.b(.131,.281),R.b(.178,.471),R.pick([0x6d7838,0x616934,0x4b602d]),R)
 }
 gardenTree(q,6.223,-16.16,3.971,1.487,0xa87e36,90414,l)
 pots(q,4.875,-5.279,R,l,.851,0xbd624d)
}
function emma904(b,r,l,nav){
 const q=new Frame(b,497.154,581.725,-h-.0124)
 const a=q.sub(-1.576,.006)
 if(nav){
  nav.rect(a,0,2.648,2.613,1.786,.063)
  nav.rect(q,4.362,-7.665,1.554,2.754,.051)
  nav.rect(q,5.843,-12.424,5.445,.148,.068)
  return
 }
 skin(q,.025,-6.72,8.619,7.451,.055,5.952,parchment)
 skin(q,3.572,-5.869,1.539,8.799,.094,5.99,parchment)
 // Cut the back corners out of the block rather than carrying the
 // siding through the glazing.
 skin(q,-.576,-5.489,7.315,9.801,.047,5.991,parchment)
 skin(q,.07,-5.374,8.602,9.771,.072,.744,base,M.STUCCO)
 skin(q,3.191,-1.535,1.339,2.607,.117,.798,base,M.STUCCO)
 emmaCorner(q,l)
 const north=q.sub(4.363,-5.656,-h)
 const south=q.sub(-4.297,-5.614,h)
 basement(north,l,1.062,6.691,.009,.716)
 basement(south,l,0,9.344,.032,.741)
 for(let [x,w,y,t]of [[-2.508,.697,4.579,1.229],[.143,.767,4.678,1.372],[2.857,.804,4.731,1.498],[-2.093,.789,2.508,.604]]){
  highSash(north,l,x,y,w,t,1,white,0x6f8076,.042)
 }
 course(north,1.189,0,6.674,.973,5.761,parchment,l,.137)
 const side=north.sub(2.343,.701)
 skin(side,0,-.409,2.73,.803,.596,3.66,parchment)
 side.box(0,3.517,-.169,2.915,.172,1.143,cream,M.PLANK)
 side.box(0,3.668,-.176,3.022,.132,1.236,white,M.PLANK)
 side.box(0,3.741,-.176,3.151,.047,1.393,shale,M.ROOF)
 side.box(0,.742,-.129,2.949,.167,1.08,white,M.PLANK)
 highSash(side,l,0,2.285,1.985,1.499,2,white,0x717d73,.088)
 for(let s of pair)highSash(side.sub(s*1.353,-.386,-s*h),l,0,2.279,.469,1.481,1,white,0x737872,.074)
 downspout(north,-.917,.043,5.994,ivory,l,.54)
 for(let x of [-3.166,-.432,2.552]){
  highSash(south,l,x,2.309,1.062,1.466,1,white)
  highSash(south,l,x+.205,4.814,1.041,1.549,1,white)
 }
 const front=q.sub(0,-.596)
 course(front,-1.182,.024,6.163,.923,5.72,parchment,l,.151)
 highSash(front,l,.438,4.796,.868,1.544,1,ivory,0x53605a,.081)
 highSash(front,l,-3.424,4.733,.889,1.519,1,ivory,0x667673,.077)
 for(let x of [-4.183,1.488])front.box(x,3.42,.062,.109,5.019,.083,white,M.PLANK)
 emmaPortico(a,l)
 const rear=q.sub(.083,-10.266,pi)
 for(let x of [-3.082,-1.359])for(let y of [2.397,4.555])highSash(rear,l,x,y,.954,1.401,1,white,0x756961,.117,.377)
 const service=q.sub(-2.054,-12.626,pi)
 skin(service,0,-1.212,4.387,2.421,.106,5.823,parchment)
 service.beam([0,5.761,.172],[0,6.234,-2.816],.147,5.037,shale,M.ROOF)
 service.box(0,5.654,.173,5.036,.167,.178,white,M.PLANK)
 highSash(service,l,1.039,2.117,1.314,1.207,2,white)
 highSash(service,l,.211,4.623,2.721,1.043,3,white)
 transomDoor(service.sub(-.996,.046),0,.663,slate,white,l)
 landing(service.sub(-.991,.104),l,1.354,1.054,.686,4,steps)
 if(l)chimney(q.sub(2.801,-7.294),l,.656,.745,5.195,8.124,0x835a4e)
 hipped(q.sub(.063,-5.147),10.164,11.226,6.086,8.912,shale,white,l,.081)
 q.box(.073,5.904,-5.179,9.371,.207,10.116,cream,M.PLANK)
 // The dormer carries two short windows facing Cowper and its own hip.
 const dorm=q.sub(0,-1.388)
 skin(dorm,0,-1.712,2.364,3.441,6.614,8.171,parchment)
 hipped(dorm.sub(0,-1.431),2.943,3.652,8.149,8.797,shale,ivory,l,.136)
 highSash(dorm,l,0,7.358,1.473,1.04,2,white,0x596562,.057)
 for(let s of pair)dorm.box(s*1.119,7.423,.063,.126,1.275,.082,trim,M.PLANK)
 if(l){
  downspout(front,-4.245,.033,6.043,cream,l,.574)
  for(let i of pair){
   q.box(4.353*i,3.433,-10.166,.181,5.136,.164,cream,M.PLANK)
  }
  course(dorm,0,.018,2.351,6.733,8.027,parchment,l,.118)
 }
 curbGate(q.sub(5.863,-12.424),l,5.423,1.441,oak)
 emmaYard(q,l)
}
export function overheadPanels(q,l,w,t,c,tall=false,cols=6,rows=4){
 q.box(0,.139+t/2,.046,w+.153,t+.102,.092,dark,M.PLANK)
 q.box(0,.119+t/2,.105,w-.061,t-.077,.073,c,M.PLANK)
 if(!l)return
 for(let s of pair)q.box(s*(w/2+.102),.122+t/2,.128,.109,t+.116,.164,tint(c,1.093),M.PLANK)
 q.box(0,t+.242,.117,w+.336,.131,.166,tint(c,1.085),M.PLANK)
 for(let j=0;j<rows;j++){
  let y=.154+t*(j+.451)/rows
  for(let i=0;i<cols;i++){
   let x=(w-.126)*((i+.5)/cols-.5)
   q.front(x,y,.157,w/cols-.106,t/rows-.137,tint(c,.682),M.PLANK)
   if(tall&&j===rows-1){
    q.front(x,y,.169,w/cols-.164,t/rows-.188,0x6e7571,M.WINDOW,[0,0,1,1])
    q.box(x,y,.176,.024,t/rows-.133,.024,c,M.PLANK)
   }else if(l===2)q.box(x,y,.159,w/cols-.134,t/rows-.17,.031,tint(c,.972),M.PLANK)
  }
 }
 for(let j=1;j<rows;j++)q.front(0,.131+t*j/rows,.178,w-.022,.014,tint(c,.694))
}
export const emmaCar=[[475.408,576.482,-h-.023,0,0xc3c5bf,.146]]
function rear904(b,r,l,nav){
 const q=new Frame(b,476.358,579.946,pi-.011)
 if(nav){
  parkKip(nav,emmaCar[0])
  return
 }
 skin(q,0,-3.105,6.411,6.117,.057,2.348,parchment)
 profile(q,[[-3.54,2.412],[0,3.625],[3.663,2.435]],6.362,shale,parchment,trim,l,M.CLAP,M.ROOF,.19)
 overheadPanels(q,l,4.895,1.998,ivory,true,7)
 q.box(0,2.424,.116,5.837,.153,.151,trim,M.PLANK)
 for(let s of pair){
  const x=s*2.936
  sconce(q,x,1.934,.079,l)
  downspout(q,x+s*.197,.117,2.466,trim,l,.242)
 }
 pave(q,5.724,7.913,.146,0xaca395,M.CONCRETE,4)
 q.flat(3.287,.139,3.929,1.185,7.793,earth,M.SOIL)
 border(q.sub(3.279,3.483,-h),l,6.631,.885,.92,pine,0,904544)
 q.flat(-4.441,.141,2.047,2.96,4.101,bark,M.SOIL)
 border(q.sub(-4.489,.491),l,1.953,1.046,1.682,green,0,904542)
 if(l){
  cart(q.sub(-3.507,.748,.103),l,0x394b4c)
  pots(q,-3.726,3.476,rng(9045),l,.974,rose)
 }
}
export const cowperCorner={50721:emma904,50752:rear904}

