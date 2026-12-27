// Waverley Surgery Center. A deep shadow joint runs between the folded
// bronze cap, the white concrete frame and the ochre aggregate panels.
// The two public nameplates face different streets.
import {Frame} from './mesh.js'
import {M,pi,rng,abs,clamp,tint,ceil} from './palette.js'
import {sign} from './atlas.js'
import {pair} from './eastHomeParts.js'
import {cooler} from './eastHomeModern.js'
import {garage400,garage400Grade,deck,soffit} from './eastForest400Drive.js'
import {corner400} from './eastForest400Corner.js'

const h=pi/2,w=357.821,e=386.864,n=295.011,s=323.442,X=(w+e)/2,Z=(n+s)/2
const start=293.053,top=297.413,stairX=360.758,stairW=3.536,doorZ=299.398
const reveal=0x433931,bronze=0x584a42,lead=0x5e5145,shadow=0x615647
const frame=0xeae4d4,panels=0xbf987b,slate=0x3d3934,brown=0x6f5143
const rail=0x4a453c,stucco=0xbaa587,stone=0xcbbaa4,dark=0x313635
const amber=0xffe2b8,ink=0x403a35,white=0xf2e9d6,topBand=4.984
const peak=5.978
export function level400(x,z){
 if(x<350.248||x>388.122||z<292.896||z>336.462)return null
 if(z<doorZ+.211&&abs(x-stairX)<stairW*.5+.074){
  return .144+(deck-.144)*clamp((z-start)/(top-start))
 }
 return garage400Grade(x,z)
}
function posts(f,x,l,tall=true){
 const a=f.sub(x,0)
 const high=tall?5.862:5.404
 a.box(0,(high+1.981)*.5,.194,.376,high-1.981,.516,frame,M.STUCCO,29)
 a.box(0,5.077,.323,.419,.289,.381,frame,M.STUCCO,29)
 if(l){
  a.box(0,1.993,.176,.462,.202,.443,0xdfd5bf,M.STONE,45)
  if(tall)a.box(0,5.86,.215,.412,.058,.556,0xc4bbab,M.METAL,61)
 }
}
// Front of the frame is offset from the panel face. At a few joints
// a separate, narrow strip of glass extends the height of the bay.
function skin(q,l,width,divisions,slits,label){
 const f=q.sub(-width/2,0),R=rng(width+q.x)
 let last=0
 function panel(a,b){
  if(b-a<.001)return
  const base=deck+.171,t=topBand-.127
  f.front((a+b)/2,(base+t)/2,0,b-a,t-base,tint(panels,R.b(.97,1.027)),M.PEBBLE)
 }
 f.front(width/2,3.539,-.148,width,3.211,shadow,M.PLANK)
 for(let [x,w]of slits){
  const left=x-w*.5,right=x+w*.5
  panel(last,left)
  f.front(x,3.549,-.066,w,2.727,0x655e50,M.WINDOW,[0,0,1,1])
  for(let u of [left,right])f.box(u,3.558,-.016,.066,2.683,.159,bronze,M.METAL,29)
  f.box(x,3.346,-.035,w,.041,.137,lead,M.METAL)
  if(l)for(let t of [2.333,4.721])f.box(x,t,.003,w,.04,.169,bronze,M.METAL)
  last=right
 }
 panel(last,width)
 f.box(width*.5,2.014,.012,width+.035,.536,.518,frame,M.STUCCO,29)
 f.box(width*.5,4.911,.035,width+.058,.178,.376,frame,M.STUCCO,61)
 f.box(width*.5,5.028,.094,width+.092,.126,.472,reveal,M.PLANK,61)
 for(let x of divisions)posts(f,x,l)
 if(!label)return
 const [x,y,w,h]=label,letters=f.sub(x,.013)
 // Slightly offset shadow under the individual pin-mounted letters.
 if(l)sign(letters,.011,y-.012,.031,w,h,'WAVERLEY SURGERY CENTER',0x453b32,'Sans',550,3)
 sign(letters,0,y,.037,w,h,'WAVERLEY SURGERY CENTER',0xe6e0c8,'Sans',550,3)
}
function parapet(f,l,w){
 f.box(0,5.269,.061,w,.353,.536,frame,M.STUCCO,47)
 f.box(0,5.696,-.046,w-.055,.613,.244,brown,M.METAL,13)
 f.box(0,6.008,-.031,w+.014,.07,.307,0x554338,M.METAL,29)
 if(l){
  let count=ceil(w/.746),step=(w-.134)/count
  const R=rng(f.x+f.z)
  for(let j=0;j<count;j++){
   const x=(j+.5-count/2)*step
   f.front(x,5.716,.081,step-.028,.532,tint(0x755747,R.b(.896,1.11)),M.METAL)
   if(l===2)f.box(x-step*.5,5.717,.099,.024,.552,.033,bronze,M.METAL,13)
  }
  f.box(0,5.434,.111,w,.041,.246,lead,M.METAL,61)
 }
}
function exterior(f,l){
 const forest=f.sub((363.883+e)/2,n,pi)
 // Local x on Forest increases towards Waverley.
 skin(forest,l,e-363.883,[5.245,13.256,22.954],[[21.951,.881]],[17.762,4.012,4.516,.381])
 skin(f.sub(w,Z,h,.008),l,s-n,[7.038,26.103],
  [[5.994,.734],[7.927,.742],[18.044,.739],[21.636,.734],[24.849,1.11],[27.199,.667]],
  [13.208,3.657,4.417,.369])
 skin(f.sub(e,Z,-h,.008),l,s-n,[5.315,16.695],[[4.579,.756],[22.353,.871]])
 skin(f.sub(X,s),l,e-w,[2.863,11.068,19.129,26.621],[[1.75,.731],[4.231,1.442],[20.559,1.547]])
 // Flat soffit leaves the stairs open from the sidewalk to the doors.
 f.flat(X,peak,Z,e-w,s-n,0xe5e1d1,M.CONCRETE)
 f.box(X,5.338,Z,e-w-.002,.331,s-n-.005,frame,M.STUCCO,32)
 f.box(X,(deck+soffit)/2,(top+s)/2,e-w,deck-soffit,s-top,frame,M.AGGREGATE,61)
 f.box((363.867+e)/2,(deck+soffit)/2,(n+top)/2,e-363.867,deck-soffit,top-n,frame,M.AGGREGATE,63)
 for(let [q,L]of [[f.sub(X,n,pi),e-w+.492],[f.sub(X,s),e-w+.465],[f.sub(w,Z,h,.009),s-n+.472],[f.sub(e,Z,-h,.009),s-n+.444]])parapet(q,l,L)
 const shaft=f.sub(359.033,314.662)
 shaft.box(0,4.285,0,3.627,4.615,2.713,frame,M.STUCCO,31)
 shaft.box(-.234,5.995,0,3.614,1.152,2.729,frame,M.STUCCO,47)
 shaft.box(-.18,6.621,0,3.852,.119,2.807,lead,M.METAL,31)
 if(l){
  for(let [x,z,w,d,t]of [[364.744,304.51,1.875,1.22,.873],[368.969,302.602,1.521,1.497,1.14],
   [375.537,304.873,1.894,1.366,1.182],[375.483,308.224,1.392,1.468,1.092],
   [366.592,311.84,1.475,1.623,.954],[369.181,314.49,1.804,1.567,1.166],
   [379.608,305.355,1.153,1.544,.728],[379.767,309.707,1.369,1.16,.613]]){
   cooler(f.sub(x,z,0,peak+.041),l,w,d,t)
  }
  for(let [x,z,W,D]of [[370.679,297.934,4.535,.792],[372.781,303.277,.848,10.913],[374.12,308.199,2.227,.751]]){
   const p=f.sub(x,z,0,peak+(W<D?.029:.011))
   p.box(0,.201,0,W,.397,D,0xa9afab,M.METAL,31)
   p.box(0,.391,0,W+.034,.038,D+.036,0xc6c5bf,M.METAL,31)
  }
  for(let [x,z]of [[376.655,316.452],[383.171,304.497],[362.618,317.902]]){
   f.pole(x,z,peak,.61,.148,lead,M.METAL,.151,10)
   f.pole(x,z,peak+.551,.092,.244,0x6b6962,M.METAL,.081,10)
  }
 }
}
function portal(f,l){
 const q=f.sub(stairX,doorZ,pi,deck+.009)
 q.front(0,1.482,0,5.907,3.023,0x34413e,M.GLASS,[0,0,1,1])
 // Recessed entry is screened by the two concrete returns. The core
 // behind the reception doors is closed.
 for(let [x,z,d,xs]of [[363.796,(n+doorZ)/2,doorZ-n,1],[357.945,(n+doorZ)/2,doorZ-n,-1]]){
  f.sub(x,z,xs*h).front(0,3.52,0,d,3.368,stucco,M.PEBBLE)
 }
 q.box(0,3.051,1.945,5.783,.033,3.902,0xddcfb6,M.STUCCO,32)
 q.box(0,2.229,.089,5.932,.122,.163,bronze,M.METAL)
 for(let s of pair){
  const face=q.sub(s*1.953,.131)
  face.front(0,1.017,0,1.69,1.825,0x55665f,M.WINDOW,[0,0,1,1])
  for(let x of [.986,1.927,2.838])q.box(s*x,1.501,.151,.086,2.997,.128,bronze,M.METAL,13)
  const door=q.sub(s*.493,.188)
  door.box(0,1.107,0,.965,2.192,.059,0x413b32,M.METAL)
  door.front(0,1.123,.034,.838,1.946,0x586460,M.GLASS)
  door.box(0,.103,.029,.901,.18,.033,0x98846c,M.METAL)
  if(!l)continue
  door.box(-s*.411,1.09,.143,.046,.554,.044,0xb09770,M.METAL)
  for(let y of [.836,1.324])door.box(-s*.413,y,.096,.042,.039,.14,0xb09770,M.METAL)
  if(s===1){
   door.front(0,1.631,.054,.304,.426,white)
   for(let j=0;j<11;j++)door.front(0,1.785-j*.031,.059,j%4===2?.131:.236,j===0?.023:.008,ink)
  }else{
   door.front(.071,1.555,.053,.247,.117,0xede2ca)
   door.front(.071,1.593,.06,.194,.021,0x5e7667)
   for(let k=0;k<3;k++)door.front(.071,1.563-k*.018,.059,.133,.006,ink)
  }
  for(let z of [1.006,2.863])q.pole(s*1.445,z,2.983,.069,.132,amber,M.GLOW,.126,10)
 }
 q.box(0,2.615,.117,1.697,.637,.073,slate,M.METAL)
 sign(q,0,2.614,.164,.576,.328,'400',white,'Sans',577,5)
 q.flat(0,.003,.856,2.421,.859,0x504844,M.FABRIC)
 if(!l)return
 for(let x of [-1.162,1.167])q.box(x,.023,.812,.037,.025,.883,bronze,M.METAL,31)
}

function stairs(f,l){
 const R=rng(400),n=12,h=(deck-.144)/n,d=(top-start)/n
 const q=f.sub(stairX,start)
 for(let i=0;i<n;i++){
  const y=.144+(i+1)*h,z=d*(i+.5)
  q.box(0,y-.116,z,stairW,.232,d,stone,M.AGGREGATE,16+2)
  q.box(0,y-.069,z-d*.5,stairW-.016,.126,.016,tint(stucco,R.b(.893,.968)),M.CONCRETE,2)
  if(l)q.flat(0,y+.003,z-d*.388,stairW-.043,.058,0x595146,M.PLA)
 }
 for(let u of pair){
  const x=u*(stairW/2-.108)
  q.box(u*(stairW/2+.535),1.086,d*6,1.047,2.028,d*12,frame,M.STUCCO,29+2)
  const base=q.sub(u*(stairW*.5+.087),0)
  base.box(0,1.058,d*6,.184,1.979,d*11.856,0xc5b490,M.AGGREGATE)
  base.flat(0,2.056,d*6,.223,d*12.041,stone,M.STONE)
  if(l){
   for(let j=0;j<5;j++){
    const z=.17+d*2.75*j,y=.144+(z/d+.724)*h
    q.pole(x,z,y-.112,.987,.031,rail,M.METAL,.032,7)
    q.pole(x,z,y-.066,.066,.071,rail,M.METAL,.069,8)
   }
   for(let y of [.516,.995]){
    q.pipe([x,y+.144,-.168],[x,y+.144,.115],.036,rail,M.METAL,.036,8)
    q.pipe([x,y+.144,.115],[x,y+deck,d*11.867],.036,rail,M.METAL,.036,8)
    q.pipe([x,y+deck,d*11.867],[x,y+deck,d*12+.464],.036,rail,M.METAL,.036,8)
   }
   q.pole(x,-.168,.652,.491,.036,rail,M.METAL)
   q.pole(x,d*12+.464,deck+.512,.486,.036,rail,M.METAL)
  }
 }
}
function nav(f,g){
 for(let s of pair){
  g.rect(f,stairX+s*2.252,294.194,.948,2.432,.037)
  g.wall(stairX+s*1.665,292.894,stairX+s*1.665,297.171,.058)
 }
 // The first bay is occupied by the stair and entry lobby. An opening
 // to that vestibule in the garage collision core is used upstairs only.
 g.wall(358.874,299.117,362.672,299.117,.063)
}
export function forest400(b,r,l,g){
 const f=new Frame(b)
 garage400(f,l,g)
 corner400(f,l,g)
 if(g){nav(f,g);return}
 exterior(f,l)
 portal(f,l)
 stairs(f,l)
}
