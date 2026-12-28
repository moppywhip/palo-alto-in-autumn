// Entry under the bronze screen on Everett. The break between the
// two stair runs has a freestanding cylinder lantern on each side.
import {M,pi,rng,tint,cos,sin} from './palette.js'
import {sign} from './atlas.js'
import {bush,tuft,pots} from './garden.js'
import {pair,border} from './eastHomeParts.js'
import {clippedBed} from './understory.js'
import {pool,gardenChair} from './eastEverettParts.js'
import {cx,lip,lobby,ground,lowFlight,highFlight,driveEdge,gate} from './eastEverett360Plan.js'

const h=pi*.5,iron=0x382f2a,m=M.METAL,tile=0x87837e,oak=0x796350
const moss=0x587444,box=0x3a522d,pale=0xd4ccb6,ash=0x655a50
const soil=0x573b31,stone=0xc2a089,chestnut=0xb98d77
const wall=0x846656,cream=0xf1e8d6,slate=0x68645e

function flight(f,l,values){
 const [z,Z,b,t,n]=values,d=(Z-z)/n,r=(t-b)/n
 const R=rng(n*31)
 for(let j=0;j<n;j++){
  const v=z+(j+.5)*d,y=b+(j+1)*r
  f.box(cx,y-.089,v,3.625,.176,d+.003,0x918b88,M.SLATE,31)
  f.flat(cx,y+.002,v,3.622,d,tint(tile,R.b(.913,1.052)),M.TRAVERTINE)
  if(!l)continue
  f.box(cx,y-.008,v-d*.5,3.612,.021,.019,0xaea69d,M.STONE,29)
  for(let k=-2;k<=2;k++){
   const x=cx+k*.611
   f.sub(x,v-d/2-.003,pi).front(0,y-r*.5,0,.007,r-.006,ash)
   f.flat(x,y+.004,v,.007,d-.011,ash,M.STONE)
  }
 }
}
function rail(f,l,x,z,Z,b,t,twin){
 const A=[x,b+.844,z],B=[x,t+.844,Z]
 f.pipe(A,B,.024,iron,m,.024,7)
 const ends=twin?[z+.269,(z+Z)*.5,Z-.146]:[z+.032,Z-.116]
 for(let v of ends){
  const y=(v-z)/(Z-z)*(t-b)+b
  f.pole(x,v,y-.171,1.029,.023,iron,m)
  if(l)f.pole(x,v,y-.046,.045,.072,iron,m)
 }
 if(twin){
  f.pipe([x+.079,A[1]-.071,z],[x+.079,B[1]-.071,Z],.021,iron,m,.021,8)
  for(let v of ends){
   const y=(v-z)/(Z-z)*(t-b)+b
   f.pole(x+.079,v,y-.154,.946,.021,iron,m)
  }
 }
}
function paperLamp(p,l){
 p.box(0,.681,0,.414,.198,.421,0xa08064,M.STONE)
 p.pole(0,0,.761,.087,.07,iron,m)
 p.pole(0,0,.756,1.372,.036,iron,m)
 p.pole(0,0,.937,1.186,.153,0xd9cbbb,M.FABRIC,.153,l?18:9)
 for(let i=0;i<6;i++){
  const y=.918+i*.243
  p.pole(0,0,y,.031,.164,iron,m,.164,l?18:9)
 }
 if(l===2)for(let i=0;i<29;i++){
  const y=.969+i*.039
  p.pole(0,0,y,.007,.156,0x87755d,m,.156,14,false)
 }
 for(let j=0;j<4;j++)p.pole(cos(j*h)*.157,sin(j*h)*.157,.913,1.241,.011,iron,m,.011,6)
}
function terrace(f,l,x,X,z,Z,top,steps,seed,s=1){
 const xmid=(X+x)*.5,zmid=(Z+z)*.5,w=X-x,d=Z-z,R=rng(seed)
 f.box(xmid,.053+top*.5,zmid,w,top-.113,d,wall,M.SPLITFACE,15)
 f.flat(xmid,top-.065,zmid,w-.168,d-.172,soil,M.SOIL)
 const span=(top-.12)/steps
 for(let i=0;i<steps;i++){
  const y=top-span*(i+.5)
  for(let [u,v,w0,a]of [[xmid,z,w,pi],[x,zmid,d,h],[X,zmid,d,-h]]){
   const q=f.sub(u,v,a)
   let c=tint(i%2?stone:chestnut,R.b(.901,1.068))
   q.box(0,y+(a===pi?.002:0),-.052,w0+.012,span-.008,.155,c,M.SPLITFACE,29)
   if(l===2){
    for(let t=-w0*.5+R.b(.1,.663);t<w0*.5;t+=R.b(.326,.604)){
     q.front(t,y,.029,.006,span-.012,0x73564a,m)
    }
   }
  }
 }
 if(!l)return
 for(let [u,v,W,D]of [[xmid,z,w,.22],[x,zmid+.078,.207,d-.156],[X,zmid+.078,.207,d-.156]]){
  f.box(u,top+.011,v,W+.039,.043,D+.021,0xc5a388,M.AGGREGATE,31)
 }
 if(s===1)clippedBed(f,xmid,zmid,w-.513,.641,box,l,Math.min(1.16,d-.321),seed+34,top-.078)
 if(s===2)for(let j=0;j<4;j++){
  bush(f,x+.373+j*(w-.742)/3,top-.079,zmid,.465,R.b(.462,.731),R.pick([0x52603d,0x526c33,0x3a5b3c]),R,l,j%3?0:0xc76b53)
 }
 if(s===3)for(let j=0;j<7;j++){
  tuft(f,R.b(x+.139,X-.139),top-.059,R.b(z+.14,Z-.14),R.b(.416,.932),R.b(.327,.678),R.pick([0x5b8444,0x647434]),R)
 }
}
function tiled(f,l,z,Z,y){
 const n=Math.max(1,Math.round((Z-z)/.41)),d=(Z-z)/n
 f.box(cx,.056+y*.5,(z+Z)*.5,3.611,y-.112,Z-z,ash,M.STONE,31)
 if(!l)return
 for(let j=0;j<n;j++)for(let i=-2;i<=2;i++){
  const s=tint(tile,.976+(i+j+2)%4*.016)
  f.flat(cx+i*.722,y+.003,z+(j+.5)*d,.718,d-.005,s,M.TRAVERTINE)
 }
}
function steps(f,l){
 tiled(f,l,lip,lowFlight[0],lowFlight[2])
 flight(f,l,lowFlight)
 tiled(f,l,lowFlight[1],highFlight[0],highFlight[2])
 flight(f,l,highFlight)
 tiled(f,l,highFlight[1],lobby,ground)
 for(let s of pair){
  paperLamp(f.sub(cx+s*2.179,-271.388),l)
  rail(f,l,cx+s*1.626,-272.247,-270.994,.202,.518,false)
  if(s===1)rail(f,l,cx+1.189,-269.634,-266.712,.512,ground+.051,true)
 }
}
function foreground(f,l){
 const R=rng(360390)
 // Broad-leaf groundcover at the low wall, then separate irregular
 // clumps of strap leaves and a second row of finer seed heads.
 for(let [x,X,z,Z]of [[257.143,269.611,-273.838,-271.974],[273.461,281.469,-273.964,-271.837]]){
  f.flat((x+X)/2,.129,(z+Z)/2,X-x,Z-z,0x775638,M.SOIL)
  if(!l)continue
  for(let j=0;j<Math.round((X-x)*1.519);j++){
   const u=x+R.b(.214,X-x-.244),v=R.b(z+.184,Z-.19)
   const c=R.pick([0x405934,0x5c723f,0x728548,0x546b53])
   bush(f,u,.119,v,R.b(.267,.592),R.b(.178,.428),c,R,l,j%8===1?0xe2bda6:0)
  }
 }
 if(!l)return
 for(let [u,v]of [[260.128,-273.363],[263.278,-272.749],[265.723,-272.557],[277.554,-272.714],[279.91,-272.569],[281.063,-271.887]]){
  const p=f.sub(u,v)
  for(let j=0;j<(l===2?61:22);j++){
   const a=2.39997*j,t=p.sub(cos(a)*R.b(.022,.39),sin(a)*R.b(.079,.45),a)
   const r=R.b(.11,.451),H=R.b(.18,.84)
   const A=t.p(0,.137,0),B=t.p(-.031,H*.453+.137,r*.42),C=t.p(.023,H*.461+.137,r*.391),D=t.p(-.071,H+.133,r)
   const c=R.pick([0x4e6a30,0x698548,0x748737,0x42532a])
   f.b.tri(A,C,B,c,M.FABRIC)
   f.b.tri(B,C,D,tint(c,1.136),M.FABRIC)
  }
 }
}
export function everettBeds(f,l){
 steps(f,l)
 // The high west hedge curves toward the drive. Keep the inner
 // faces in line with both risers and the lantern shelves.
 terrace(f,l,263.177,269.669,-269.248,-266.787,1.942,9,36)
 terrace(f,l,273.394,277.582,-269.472,-266.784,1.944,9,37)
 terrace(f,l,262.854,269.604,-270.987,-269.267,1.218,5,38,3)
 terrace(f,l,273.437,277.032,-270.958,-269.487,1.264,5,39,2)
 terrace(f,l,266.633,269.651,-272.131,-271.021,.773,3,40,2)
 terrace(f,l,273.439,278.229,-272.116,-270.994,.784,3,41,3)
 border(f.sub(260.128,-269.7),l,4.991,4.743,1.135,box,0,42)
 border(f.sub(279.29,-269.318),l,3.459,3.807,1.012,0x556343,0,43)
 foreground(f,l)
}

function masonryFence(p,l,w,top){
 p.box(0,.129+(top-.137)*.5,0,w,top-.137,.121,oak,M.PLANK)
 if(!l)return
 for(let s of pair)p.box(0,top-.143,.076*s,w-.014,.085,.076,ash,M.PLANK,31)
 const n=Math.ceil(w/2.147),a=w/n
 for(let j=0;j<=n;j++){
  const x=w*(j/n-.5)
  p.box(x,top*.5,0,.143,top+.061,.168,wall,M.PLANK,31)
  if(l===2)for(let k=1;k<9&&j<n;k++)p.box(x+k*a/9,top*.5,.07,.017,top-.148,.031,ash,M.PLANK,29)
 }
}
function grating(f,l){
 const z=-251.716,p=f.sub(gate,z,-h)
 p.box(0,.788,.031,7.394,1.302,.125,0x2d2b27,m,31)
 p.box(0,1.417,.319,7.533,.201,.787,stone,M.CONCRETE)
 p.box(0,2.536,.027,7.554,2.012,.122,shellColor,M.STUCCO,31)
 if(l){
  for(let j=0;j<=28;j++)for(let y of [.385,.708,1.031]){
   const a=p.sub((j-14)*.239+(y===.708?.107:0),.118)
   for(let s of pair)for(let t of pair)a.beam([s*.117,y,.001],[0,y+t*.154,0],.025,.022,slate,m)
  }
  for(let i=-4;i<=4;i++)p.box(i*.897,.773,.162,.047,1.247,.061,iron,m,29)
  p.box(0,.197,.182,7.482,.099,.073,slate,m)
  p.box(0,1.367,.178,.719,.254,.142,pale,m)
  p.front(0,1.36,.254,.676,.199,0x624a35,m)
  sign(p,0,1.357,.26,.531,.091,'PRIVATE',cream,'Sans',627,1.111)
  p.box(0,2.47,.108,5.338,.696,.126,0x887e66,M.GLASS)
  for(let i=-4;i<=4;i++)p.box(i*.688,2.434,.197,.048,.793,.048,trimColor,m,29)
 }
 // Red standpipe and small exhaust grille just beyond the first
 // window on the drive side.
 if(!l)return
 const p0=f.sub(gate,-265.737,-h),red=0xab3827
 p0.box(-1.351,.741,.051,.422,.543,.097,ash,m,29)
 for(let k=0;k<8;k++)p0.box(-1.351,.554+k*.055,.121,.373,.026,.071,trimColor,m,61)
 p0.pipe([-.277,.932,.161],[.277,.932,.161],.067,red,m)
 for(let s of pair){
  const u=s*.176
  p0.pipe([u,.934,.071],[u,.934,.327],.053,red,m)
  p0.disk(u,.934,.337,.069,.069,red,M.GLAZE,11)
  if(l===2)p0.disk(u,.934,.342,.027,.027,iron,m,6)
 }
 p0.pole(0,.159,.771,.239,.043,red,m)
}
const shellColor=0xe0dac7,trimColor=0x939386
export function everettDrive(f,l){
 const x=gate+.008,X=driveEdge,z=-274.134,Z=-226.929
 f.flat((x+X)/2,.152,(z+Z)/2,X-x,Z-z,0x706d68,M.ROAD)
 f.flat(285.514,.155,-244.7,.361,35.504,0x9a9388,M.AGGREGATE)
 f.box(x+.123,.193,-262.949,.292,.097,8.836,pale,M.CONCRETE,31)
 f.box(X-.126,.223,-249.288,.218,.148,44.632,stone,M.AGGREGATE,31)
 for(let j=0;j<6;j++){
  f.flat(284.032,.157,-271.21+7.288*j,4.763,.017,0x5c554e,m)
 }
 masonryFence(f.sub(X,-245.78,h),l,39.472,1.936)
 f.box(X-.051,.418,-263.57,.369,.442,3.696,oak,M.SPLITFACE)
 grating(f,l)
 // Hedge hiding the parked car and the low-deck gate above the grille.
 border(f.sub(285.889,-231.174,h),l,8.125,1.138,1.342,moss,0,570)
 f.box(284.055,.758,-227.016,5.189,1.321,.206,wall,M.SPLITFACE,31)
 const p=f.sub(284.054,-227.055,pi)
 for(let j=0;j<13;j++)p.box(0,1.246+j*.069,.122,5.031,.053,.069,ash,M.PLANK,31)
 if(l===2){
  const R=rng(360)
  for(let i=0;i<36;i++){
   const t=f.sub(R.b(282.981,286.271),R.b(-273.728,-255.119),i*.688,.16)
   const c=R.pick([0x9f7641,0xab7d36,0xbc7834,0x87582b])
   t.b.tri(t.p(.037,0,0),t.p(-.016,.014,.068),t.p(-.079,.004,.007),c,M.MATTE)
  }
 }
}
// The octagonal impression from the lot is the shallow faceted
// conical roof of the cabana. Its open entry faces the pool.
function cabana(p,l){
 const n=16,t=2*pi/n,w=4.277
 for(let j=0;j<n;j++){
  const q=p.sub(0,0,j*t),a=w*sin(t*.5),b=w*cos(t*.5)
  const A=q.p(-a,2.319,b),B=q.p(a,2.319,b),T=q.p(0,2.912,0)
  q.b.tri(A,T,B,j%2?0xe7dec8:0xd8cdb6,M.ROOF)
  q.box(0,2.291,b,2*a+.037,.107,.058,pale,m)
  if(l)q.pipe([a,2.361,b],[0,2.946,0],.021,trimColor,m,.021,5)
  if(j===11||j===12||j===13)continue
  q.box(0,1.198,b-.469,2*a-.134,2.2,.115,cream,M.STUCCO,15)
  if(j%3===0||j===9){
   q.front(0,1.674,b-.393,1.143,.612,0x65756f,M.WINDOW,[0,0,1,1])
   if(l)q.box(0,1.311,b-.388,1.293,.058,.149,trimColor,m)
  }
 }
 p.pole(0,0,2.911,.103,.433,ash,M.ROOF,.394,13)
 for(let k of pair)p.pole(3.856,k*1.231,.154,2.257,.079,iron,m)
}
export function rearCourt(f,l){
 const R=rng(861)
 masonryFence(f.sub(257.082,-244.081,-h),l,52.817,1.992)
 masonryFence(f.sub(271.816,-215.419),l,29.128,2.192)
 masonryFence(f.sub(283.648,-220.981,h),l,10.71,2.146)
 masonryFence(f.sub(259.731,-240.141,pi),l,4.967,1.949)
 border(f.sub(259.359,-254.486,h),l,23.604,3.571,1.181,0x648144,0,442)
 // Two sheltered side patios and planting screens to the pool.
 for(let [x,s] of [[263.009,-1],[279.454,1]]){
  const q=f.sub(x,-237.569)
  q.flat(0,.169,0,5.124,18.91,0xb8a484,M.BRICKWALK)
  q.box(2.456*s,.517,.023,.237,.849,18.822,stone,M.SPLITFACE,31)
  if(l){
   clippedBed(q,1.739*s,0,1.226,1.96,box,l,1.134,682+s)
   for(let j=0;j<9;j++){
    const v=-8.492+j*2.071
    bush(q,1.586*s,.152,v,.935,R.b(.861,1.315),R.pick([0x455834,0x657641,0x495c4b]),R,l,j%4===0?0xebc983:0)
   }
  }
  q.box(0,.652,10.592,4.881,.992,.173,chestnut,M.SPLITFACE)
 }
 const frame=f.sub(274.759,-220.924)
 for(let s of pair){
  frame.box(7.686*s,.171,0,1.948,.197,9.229,0xae8971,M.BRICKWALK,31)
  frame.box(0,.172,3.691*s,13.443,.188,1.957,0xae8971,M.BRICKWALK,31)
 }
 f.flat(270.247,.168,-226.374,20.496,2.582,0xb69074,M.BRICKWALK)
 pool(f.sub(274.759,-220.924,0,.289),l,13.262,5.337,0x58babb,0x578390,0xeddcbb)
 cabana(f.sub(261.549,-220.414),l)
 if(l){
  for(let j=0;j<7;j++)pots(f,267.894+1.348*j,-226.271,R,l,R.b(.587,1.174),j%3?0xc3724c:0,.171)
  for(let j=0;j<4;j++){
   gardenChair(f.sub(270.881+j*1.486,-217.181,pi-.136*j,.268),l,iron,j%2?0xb8b78d:0xdfc896)
  }
  for(let j=0;j<11;j++)bush(f,266.318+j*1.533,.114,-215.747,.786,1.327,0x50613b,R,l)
 }
}
