// Osborne house on the northwest corner of Lincoln and Bryant. The
// recesses are in the wall polygon, with a continuous roof above them.
// The three short attic hips share no fascia with the street eaves.
import {lincolnRoofs} from '../geo/lincoln.js'
import {Frame} from './mesh.js'
import {M,pi,rng,tint,round} from './palette.js'
import {shell,clipped,cedarFence} from './lincolnDetails.js'
import {sash,spindles} from './carpentry.js'
import {course,transomDoor,sconce,downspout} from './woodwork.js'
import {bush,pots,greens,bed} from './garden.js'
import {strapLeaves} from './straps.js'

const shingle=0x82604a,roof=0x77695e,fascia=0x504433,cypress=0x55604a,reed=0x878867
const alabaster=0xded4b8,casing=0xcabf9e,timber=0x855236,loam=0x6c5040,deck=0x9f8165
const stone=0x837464,soot=0x382f27,brick=0x94563d,tin=0x72503b,glass=0x779199
const floor=1.141,gate=817.794
export const osborneHomes={50663:house}
export function osborneYard(d){
 if(!d.shrub)return
 const keep=[]
 for(let i=0;i<d.shrub.length;i+=3){
  const x=d.shrub[i]/8,z=d.shrub[i+1]/8
  if(x>128.52&&x<161.779&&z>808.011&&z<834.968)continue
  keep.push(...d.shrub.slice(i,i+3))
 }
 d.shrub=keep
}

function pier(f,x,z,l){
 // Wide plinths, with a tapered upper post and two shallow collars.
 const q=f.sub(x,z)
 q.box(0,1.329,0,.402,1.267,.402,shingle,M.SHAKE)
 q.box(0,1.986,0,.466,.088,.466,casing,M.PLANK)
 q.box(0,3.674,0,.247,.189,.247,casing,M.PLANK)
 q.pole(0,0,2.017,1.598,.158,alabaster,M.PLANK,.124,8)
 if(!l)return
 q.box(0,1.911,0,.427,.074,.427,cypress,M.PLANK)
 q.box(0,2.051,0,.349,.047,.349,reed,M.PLANK)
 for(let [y,r] of [[2.11,.328],[2.151,.313],[3.531,.253],[3.574,.296],[3.629,.357]]){
  q.box(0,y,0,r,.041,r,tint(casing,1.064),M.PLANK)
 }
 for(let s of [-1,1]){
  q.box(s*.198,1.524,0,.024,.723,.415,tint(shingle,.81),M.PLANK)
  q.box(0,1.52,.203*s,.391,.714,.019,tint(shingle,.944),M.SHAKE)
 }
}
function cornice(q,w,l){
 q.box(0,3.833,0,w+.094,.247,.317,reed,M.PLANK)
 if(!l)return
 for(let [h,d,y,c] of [[.083,.376,3.757,cypress],[.047,.356,3.945,casing],[.043,.393,3.961,reed]])
  q.box(0,y,0,w+.126,h,d,c,M.PLANK)
 const n=round(w/.464)
 for(let j=0;j<n;j++){
  const x=w*((j+.5)/n-.5)
  q.beam([x,4.033,-.391],[x,3.813,.953],.146,.083,fascia,M.PLANK)
  if(l===2)q.box(x,3.838,.911,.106,.094,.167,reed,M.PLANK)
 }
}
function deckBase(q,w,d,l){
 q.box(0,.561,0,w,1.006,d,stone,M.STONE)
 q.box(0,1.084,0,w+.078,.102,d+.068,fascia,M.PLANK)
 if(!l)return
 const count=round(w/.113)
 for(let j=0;j<count;j++){
  const x=w*((j+.5)/count-.5)
  q.flat(x,floor,0,w/count-.003,d-.009,tint(deck,1+.032*(j%3)),M.PLANK)
 }
}
function skirt(q,w,l){
 q.box(0,.61,.037,w,.837,.083,soot,M.PLANK)
 if(!l)return
 const n=round(w/.076)
 for(let j=0;j<n;j++)q.box(w*((j+.5)/n-.5),.638,.084,.048,.841,.035,shingle,M.PLANK)
 for(const y of [.191,1.011])q.box(0,y,.109,w+.016,.128,.036,cypress,M.PLANK)
 for(let i=-1;i<=1;i++)q.box(i*(w*.5-.041),.596,.107,.089,.794,.06,reed,M.PLANK)
}
function steps(q,l){
 for(let i=0;i<6;i++){
  const h=floor-.168*i
  q.box(0,h*.5+.005,i*.283+.137,2.148,h-.125,.285,timber,M.PLANK)
  q.box(0,h-.032,i*.283+.153,2.195,.055,.305,tint(deck,1.064),M.PLANK)
  if(l)q.front(0,h-.086,i*.283+.283,2.127,.053,tint(timber,.873),M.PLANK)
 }
 for(let d of [-1,1]){
  let x=d*1.137
  q.box(x,.677,1.596,.183,1.137,.199,reed,M.PLANK)
  q.box(x,1.229,1.596,.24,.077,.25,alabaster,M.PLANK)
  q.beam([x,1.99,-.031],[x,1.093,1.579],.084,.104,casing,M.PLANK)
  q.beam([x,1.89,-.031],[x,.993,1.579],.115,.073,cypress,M.PLANK)
  if(!l)continue
  q.beam([x,1.133,.018],[x,.261,1.597],.18,.115,reed,M.PLANK)
  for(let j=0;j<10;j++)q.box(x,1.497-.084*j,.081+j*.151,.05,.735,.055,tint(casing,.949),M.PLANK)
 }
}
function veranda(f,l){
 const east=157.102,south=824.521
 deckBase(f.sub(155.773,816.911),2.652,9.633,l)
 deckBase(f.sub(152.208,823.172),9.802,2.743,l)
 skirt(f.sub(east,816.914,-pi/2),9.651,l)
 skirt(f.sub(152.201,south),9.805,l)
 f.box(155.897,4.031,816.887,2.919,.14,9.638,0xb7a883,M.PLANK)
 f.box(152.15,4.049,823.262,10.06,.168,3.046,0xb7a883,M.PLANK)
 const X=156.906,Z=824.302
 const posts=[812.342,gate-1.141,gate+1.141,821.837,Z]
 for(const z of posts)pier(f,X,z,l)
 for(const x of [147.548,150.501,153.666])pier(f,x,Z,l)
 const fence=(q,w)=>{
  spindles(q,0,0,floor,w-.339,.823,casing,l,false)
  q.box(0,1.986,0,w-.369,.061,.168,cypress,M.PLANK)
 }
 for(let j of [1,3,4]){
  let a=posts[j-1],b=posts[j]
  fence(f.sub(X,(a+b)/2,-pi/2),b-a)
 }
 const xs=[147.548,150.501,153.666,X]
 for(let j=0;j<3;j++)fence(f.sub((xs[j]+xs[j+1])/2,Z),xs[j+1]-xs[j])
 fence(f.sub(147.548,823.512,-pi/2),1.594)
 fence(f.sub(155.679,812.342),2.452)
 cornice(f.sub(X,818.333,-pi/2),12.148,l)
 cornice(f.sub(151.914,Z),9.492,l)
 steps(f.sub(157.136,gate,-pi/2),l)
 const doorway=f.sub(154.451,gate,-pi/2)
 transomDoor(doorway,.024,floor,timber,casing,l,4)
 for(let x of [-.877,.877]){
  sash(doorway,x,2.436,.039,.318,1.712,1,cypress,l,-2,glass,false)
  sconce(doorway,x*1.436,2.756,.043,l)
 }
 if(!l)return
 // Plank ceiling, pendant, a woven mat and the porch swing.
 const r=rng(1052)
 for(let j=-17;j<=17;j++)doorway.box(j*.275,3.946,1.136,.017,.037,2.456,tint(reed,r.b(.966,1.133)),M.PLANK)
 doorway.pole(0,1.313,3.442,.545,.011,tin,M.METAL)
 doorway.box(0,3.409,1.313,.214,.051,.214,soot,M.IRON)
 doorway.box(0,3.282,1.313,.173,.216,.173,0xe3b277,M.GLOW)
 for(let a of [-1,1])for(let d of [-1,1])doorway.box(a*.086,3.287,1.313+d*.086,.017,.227,.017,soot,M.METAL)
 doorway.box(0,3.164,1.313,.202,.032,.202,soot,M.METAL)
 doorway.flat(0,floor+.007,.485,1.183,.603,0x755336,M.FABRIC)
 for(let d of [-1,1])doorway.flat(0,floor+.009,.485+d*.211,1.163,.014,soot,M.FABRIC)
 swing(f.sub(151.767,822.458),l)
 pots(f,156.622,816.211,r,l,.97,0xefaf51,floor)
 pots(f,156.336,819.64,r,l,.811,0xc75235,floor)
}


function swing(q,l){
 q.box(0,1.585,0,1.812,.081,.625,timber,M.PLANK)
 q.box(0,1.683,-.019,1.727,.129,.538,0xb9ab88,M.FABRIC)
 for(let j=0;j<9;j++){
  const x=(j-4)*.187
  q.beam([x,1.579,-.28],[x,2.172,-.401],.151,.046,timber,M.PLANK)
 }
 q.box(0,2.168,-.409,1.799,.087,.06,0x714031,M.PLANK)
 for(let x of [-.859,.859]){
  q.box(x,1.761,.226,.053,.418,.062,timber,M.PLANK)
  q.box(x,1.956,0,.139,.056,.692,deck,M.PLANK)
  for(let d of [-1,1]){
   q.pipe([x,1.577,.279*d],[x,2.452,0],.009,soot,M.IRON)
  }
  q.pole(x,0,2.445,1.536,.009,soot,M.IRON)
  if(l===2)q.ball(x*.784,1.879,-.144,.183,x>0?0xab592f:0x687a5c,M.FABRIC,.177,.121,10)
 }
}
function attic(f,l,key,base,axis,mid,w,h){
 const walls=shell(f.b,key,l,shingle,fascia,roof,base,M.SHAKE,M.ROOF,null)
 const q=walls[axis]
 sash(q,0,mid,.026,w,h,3,alabaster,l,2,glass)
 if(!l)return
 // Dark triangular cheeks and the deep, plain head moulding.
 q.box(0,mid+h*.5+.099,.078,w+.325,.079,.151,cypress,M.PLANK)
 q.box(0,mid-h*.5-.093,.073,w+.272,.079,.146,reed,M.PLANK)
 for(let d of [-1,1])q.box(d*(w*.5+.133),mid,.024,.077,h+.214,.062,cypress,M.PLANK)
}
function stack(f,x,z,y,l){
 f.box(x,y-.69,z,.758,1.376,.613,brick,M.BRICK)
 f.box(x,y-.041,z,.861,.101,.721,0x966353,M.BRICK)
 f.box(x,y+.031,z,.899,.051,.738,stone,M.STONE)
 if(!l)return
 for(let d of [-1,1]){
  f.pole(x+d*.18,z,y+.048,.139,.133,loam,M.METAL,.127,9)
  f.pole(x+d*.18,z,y+.181,.053,.176,soot,M.METAL,.073,9)
 }
}
function house(b,row,l,nav){
 const f=new Frame(b)
 garden(f,l,nav)
 if(nav){
  nav.poly(lincolnRoofs['1052lane'][0],.061)
  nav.rect(f,155.791,818.32,2.832,12.43,.068)
  nav.rect(f,150.93,823.157,7.479,2.775,.045)
  nav.rect(f,158.012,gate,1.773,2.469,.062)
  return
 }
 const [west,side,,,east,north]=shell(b,50663,l,shingle,fascia,roof,.834)
 const south=f.sub(150.867,821.768)
 for(const [x,w,count] of [[-5.311,1.718,2],[-1.513,2.436,3],[2.928,2.247,3],[5.864,1.12,1]])
  sash(side,x,2.476,.023,w,x< -5?1.032:1.477,count,casing,l,3,glass)
 for(let x of [-5.44,-1.424,2.738,6.313])
  sash(north,x,2.478,.042,x<5?2.487:1.483,1.319,x<5?3:2,casing,l,3,glass)
 for(let x of [-1.715,1.757])sash(south,x,2.535,.021,2.316,1.648,3,alabaster,l,3,glass)
 sash(east,2.151,2.556,.027,2.91,1.66,3,alabaster,l,3,glass)
 sash(east,-3.465,2.551,.027,1.357,1.656,2,alabaster,l,3,glass)
 sash(west,.873,2.441,.033,2.412,1.109,3,casing,l,3,glass)
 sash(west,-3.702,2.454,.032,1.178,1.164,2,casing,l,3,glass)
 transomDoor(west.sub(3.887,.027),0,.321,cypress,casing,l,3)
 west.box(3.887,.201,.316,1.259,.256,.625,stone,M.CONCRETE)
 veranda(f,l)
 attic(f,l,'1052east',4.595,2,5.231,1.913,.741)
 attic(f,l,'1052south',4.618,1,5.209,1.795,.76)
 attic(f,l,'1052north',4.653,3,5.207,1.845,.703)
 stack(f,141.381,817.228,7.772,l)
 stack(f,150.221,817.178,7.834,l)
 garage(f,l)
 if(!l)return
 for(const [q,w]of [[west,10.681],[side,14.271],[south,7.094],[north,21.42],[east,9.641]]){
  course(q,0,0,w,.892,3.924,shingle,l,.169,.009)
  q.box(0,3.68,.034,w+.037,.111,.082,cypress,M.PLANK)
  for(let d of [-1,1])q.box(d*(w*.5-.041),2.336,.035,.088,2.937,.077,reed,M.PLANK)
 }
 downspout(side,-6.794,.05,3.916,tin,l,.697)
 downspout(north,10.311,.052,3.942,tin,l,.739)
 downspout(f.sub(157.139,821.82,-pi/2),-2.48,.012,3.787,tin,l,.793)
}
function garage(f,l){
 const [,front,east]=shell(f.b,'1052lane',l,shingle,fascia,0x696158,.286)
 const q=f.sub(133.46,830.128)
 q.box(0,1.304,.031,5.785,2.418,.081,cypress,M.PLANK)
 q.box(0,2.553,.071,5.939,.124,.155,reed,M.PLANK)
 for(const x of [-2.793,0,2.793]){
  q.box(x,1.313,.098,.134,2.389,.148,alabaster,M.PLANK)
  sconce(q,x,1.959,.16,l)
 }
 for(let x of [-1.392,1.392]){
  const p=q.sub(x,.079)
  p.box(0,1.298,.016,2.573,2.315,.077,0x647159,M.PLANK)
  for(let k=-2;k<=2;k++){
   const a=.469*k
   p.front(a,2.073,.073,.414,.335,glass,M.WINDOW,[0,0,1,1])
   if(!l)continue
   for(let d of [-1,1]){
    p.box(a,2.073+.187*d,.078,.489,.038,.051,reed,M.PLANK)
    p.box(a+.218*d,2.073,.082,.037,.361,.046,reed,M.PLANK)
   }
  }
  if(!l)continue
  for(let k=-7;k<=7;k++)p.box(k*.156,1.049,.064,.136,1.406,.038,cypress,M.PLANK)
  for(let k of [-1,1]){
   p.beam([k*1.194,1.765,.129],[0,.299,.129],.085,.052,0x738066,M.PLANK)
   p.box(k*.107,1.151,.162,.027,.255,.035,soot,M.METAL)
  }
 }
 if(!l)return
 for(let i=0;i<5;i++){
  const w=1.212-.164*i
  front.box(-.172,2.76+.082*i,.068,w,.069,.143,casing,M.PLANK)
 }
 sash(east,.073,1.659,.024,1.98,.836,3,casing,l,2,glass)
}


function garden(f,l,nav){
 const hedge=0x526831
 // Hedge ends on either side of the Bryant path. Turn the corner with
 // a broader shrub, leave the small gate to the side garden unplanted.
 clipped(f,l,nav,[
  [160.552,808.603,160.628,814.579,1.986,1.31,hedge],
  [160.573,819.172,160.628,825.722,1.801,1.243,0x536731],
  [160.538,825.818,160.596,832.469,1.818,1.13,0x48672b],
  [159.711,833.229,154.542,833.328,1.86,1.576,hedge],
  [154.431,833.327,149.242,833.336,1.757,1.282,0x617039],
  [147.861,833.405,136.657,833.379,1.71,1.476,0x5d672f],
  [137.229,831.984,137.257,830.168,1.776,.981,hedge],
  [129.474,824.274,129.447,830.759,1.129,.771,0x556332],
  [129.509,811.283,129.481,819.236,1.967,1.081,hedge]
 ])
 cedarFence(f.sub(146.381,809.018),26.782,1.771,l,nav,0x83634d,.284)
 cedarFence(f.sub(129.631,821.942,pi/2),3.328,1.569,l,nav,shingle,.264)
 if(nav)return
 const r=rng(73105)
 f.flat(133.44,.119,832.328,6.302,4.844,stone,M.CONCRETE)
 for(let j=0;j<4;j++)for(let k=0;k<3;k++){
  f.flat(131.1+1.57*j,.123,830.921+1.525*k,1.552,1.503,tint(0xada08e,r.b(.956,1.047)),M.CONCRETE)
 }
 const walk=f.sub(158.755,gate,-pi/2)
 walk.flat(0,.12,1.714,1.657,3.473,loam,M.SOIL)
 for(let j=0;j<6;j++)walk.flat(0,.127,.324+.577*j,1.552,.56,tint(0xb4a18b,r.b(.95,1.061)),M.CONCRETE)
 f.flat(164.56,.127,gate-1.064,1.537,1.274,0xb5a491,M.CONCRETE)
 f.flat(151.135,.112,828.499,17.803,6.917,0x747d3f,M.GRASS)
 f.flat(148.532,.122,829.754,1.042,9.93,0x9a7964,M.GRAVEL)
 for(let j=0;j<13;j++)f.flat(148.538+.029*r(),.125,825.211+j*.753,.815,.558,tint(stone,r.b(.956,1.261)),M.STONE)
 if(!l)return
 for(let d of [-1,1]){
  const q=walk.sub(1.003*d,1.881)
  q.box(0,.681,0,.142,1.167,.146,shingle,M.PLANK)
  q.box(0,1.287,0,.193,.079,.195,casing,M.PLANK)
  q.box(0,1.378,0,.124,.121,.117,0xdec897,M.GLOW)
  q.pole(0,0,1.44,.083,.142,soot,M.METAL,.036,4)
 }
 for(let j=0;j<18;j++){
  const x=j<9?159.155+r.b(-.71,.489):r.b(139.473,146.931)
  const z=j<5?811.379+j*.99:j<9?820.002+(j-5)*1.274:r.b(824.44,826.436)
  bush(f,x,.124,z,r.b(.501,1.142),r.b(.561,1.641),r.pick(greens),r,l,j%4===0?0xc45641:0)
 }
 bed(f,152.774,.127,825.466,6.427,.963,l,r,0xffe4ab)
 for(const [x,z] of [[159.991,832.612],[153.812,830.213],[157.733,829.929],[150.941,831.965],[137.987,828.607]]){
  bush(f,x,.121,z,r.b(.482,.902),r.b(1.061,1.873),r.pick(greens),r,l,r.pick([0xce6a48,0xdec795,0]))
 }
 for(let n=0;n<33;n++){
  const x=r.b(136.546,160.827)
  if(x>147.812&&x<149.302)continue
  strapLeaves(f,x,.137,r.b(834.094,834.363),r.b(.146,.331),r.b(.202,.614),r.pick(greens),r)
 }
}
