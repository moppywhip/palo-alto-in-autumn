// The gabled house at Ramona and Lincoln. The two transverse gables
// pick up the projecting bays, including the square bay over Lincoln.
import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,abs,hypot,min,max,round,rng,tint} from './palette.js'
import {sash,lathe} from './carpentry.js'
import {sconce,downspout} from './woodwork.js'
import {lincolnRoofs} from '../geo/lincoln.js'
import {roof} from './roof.js'
import {shell,barge,cedarFence,clipped} from './lincolnDetails.js'
import {coursing} from './lincolnPair.js'
import {gardenTree,bush,pots,greens} from './garden.js'
import {strapLeaves} from './straps.js'
import {sign} from './atlas.js'

const white=0xeee9d9,ivory=0xdcd5bc,stone=0x968877,pebble=0x746a57
const cedar=0x844e34,redwood=0x83482c,mahogany=0x623728,eave=0x52342a,threshold=0xac6538
const tar=0x322625,glass=0x92a4a2,ebony=0x181815,roofCol=0x70655e,copper=0xb69556
const brick=0xa36c53,leather=0x684839,gravel=0xc89c75,soil=0x674937
export const tuscanHomes={50608:ramona,50607:studio}

export function garden1057(d){
 // The 23.8 m return at the bend belongs mainly to the broad private
 // canopy, separate from both of the city trees on the parkway.
 for(let t of d.t){
  if(t[0]===90.3&&t[1]===831.4)t.splice(3,6,10.621,3.698,.35,1,0,[8,-18,63,27,129,-76,44])
  if(t[0]===97.2&&t[1]===837.4)t.splice(3,6,13.483,4.527,.35,1,0,[18,66,-68,-41,83,-68,-16])
  if(t[1]===837.4&&[105.4,114.6,123.4].includes(t[0]))t[8][0]=18
  if(t[0]===104&&t[1]===813.5)t.splice(0,9,103.269,814.052,3,14.681,4.639,.459,0,0,[13,-128,101,-146,-93,92,-5])
 }
 d.t.push([98.663,829.799,3,22.728,6.538,.697,0,0,[3,-99,138,-108,132,43,-58]],
  [96.611,814.426,3,13.852,3.869,.313,0,0,[13,-144,64,-16,78,119,-61]],
  [120.937,830.426,3,9.525,4.001,.31,0,0,[16,77,144,86,-97,58,137]])
 if(!d.shrub)return
 const out=[]
 for(let j=0;j<d.shrub.length;j+=3){
  let x=d.shrub[j]/8,z=d.shrub[j+1]/8
  if(x>92.943&&x<125.677&&z>811.381&&z<834.807)continue
  out.push(...d.shrub.slice(j,j+3))
 }
 d.shrub=out
}

function ramona(b,row,l,nav){
 const f=new Frame(b)
 lot(f,l,nav)
 if(nav){
  for(const key of ['1057porch','1057rear','1057garden'])nav.poly(lincolnRoofs[key][0],.058)
  nav.rect(f,100.061,822.832,1.668,2.207,.021)
  return
 }
 let walls=shell(b,50608,l,cedar,ivory,roofCol,.684,M.SHAKE,M.ROOF,pebble)
 let [front,south,,bay,,southBack,back,northBack,,alcove,,north]=walls
 // A dark stepped shingle belt wraps the house below the upstairs sills.
 for(let i of [0,1,3,5,6,7,9,11]){
  const q=walls[i],w=edge(row[4],i).w
  q.box(0,3.933,.025,w+.035,.351,.064,tint(cedar,.829),M.SHAKE)
  if(l){
   q.box(0,3.778,.044,w+.056,.053,.109,mahogany,M.PLANK)
   q.box(0,4.126,.028,w+.059,.057,.074,redwood,M.PLANK)
   coursing(q,w,.769,3.713,cedar,l)
   coursing(q,w,4.201,6.347,cedar,l)
  }
 }
 frontGable(front,l)
 porch(b,f,front,l)
 sideBay(bay,l)
 sideBay(alcove,l,true)
 for(let q of [south,southBack,north,northBack]){
  let narrow=q===northBack
  for(let k=0;k<2;k++)sash(q,0,k?5.192:2.269,.016,narrow?1.074:1.64,k?1.395:1.552,narrow?1:2,white,l,2,glass)
  if(l&&q!==northBack)downspout(q,q===south?-1.625:1.316,.126,6.321,0x6c5041,l,.595)
 }
 sash(back,-1.533,5.219,.017,1.637,1.295,2,ivory,l,2,glass)
 const upstairs=shell(b,'1057rear',l,cedar,ivory,roofCol,.644)
 const garden=shell(b,'1057garden',l,mahogany,white,roofCol,.615)
 for(let q of [upstairs[2],upstairs[3]]){
  sash(q,0,5.218,.012,2.693,1.435,3,white,l,2,glass)
  sash(q,0,2.384,.012,2.251,1.488,3,white,l,2,glass)
 }
 for(let i of [1,2])sash(garden[i],0,2.084,.012,i===1?3.235:4.371,1.69,i===1?4:5,white,l,-2,glass)
 const stack=f.sub(111.422,824.921)
 stack.box(0,8.729,0,.735,2.357,.873,0x974b35,M.BRICK)
 stack.box(0,9.882,0,.872,.172,1.007,0xa05e47,M.BRICK)
 if(l){
  stack.box(0,9.991,0,.809,.059,.931,pebble,M.CONCRETE)
  stack.box(0,10.046,0,.618,.11,.642,0x94462c,M.TILE)
  stack.box(0,10.114,0,.531,.048,.545,tar,M.MATTE)
  for(let x of [112.695,113.751]){
   const p=(u,v,y=0)=>f.p(x+u,8.177-v*.566+y,824.996+v)
   b.quad(p(-.444,.718),p(.444,.718),p(.444,-.718),p(-.444,-.718),0xa3b5b8,M.GLASS)
   for(let k of [-1,1]){
    f.beam(p(-.448,k*.718),p(.448,k*.718),.071,.061,0xaeaaa2,M.METAL)
    f.beam(p(k*.445,-.739),p(k*.445,.739),.069,.065,0xaeaaa2,M.METAL)
   }
  }
 }
}

function frontGable(q,l){
 for(let k of [-1,1])sash(q,k*2.189,5.202,.018,.939,1.53,1,white,l,2,glass)
 const eye=q.sub(.041,.026)
 for(let i of [-1,0,1]){
  let h=i?.699:1.052
  sash(eye,i*.606,6.834+h/2,.004,.512,h,1,white,l,-2,glass,false)
 }
 eye.box(0,6.759,.113,1.983,.09,.208,white,M.PLANK)
 if(!l)return
 barge(q.sub(.037,.622),10.472,6.188,3.04,ivory,l)
 const q2=q.sub(.02,0,0,6.321)
 // The upper rake has a shallow, darker reveal and regular underside tails.
 for(let k of [-1,1])for(let j=1;j<7;j++){
  const x=k*(j*.743+.031)
  q2.box(x,2.639-abs(x)*.57,.284,.106,.16,.596,eave,M.PLANK)
 }
}
function sideBay(q,l,back=false){
 const w=back?4.998:4.738
 for(let k of [-1,1]){
  if(back)sash(q,k*1.146,2.364,.019,.992,1.627,1,white,l,2,glass)
  sash(q,k*1.146,5.207,.019,.93,1.448,1,white,l,2,glass)
 }
 if(!back){
  q.box(0,2.353,.073,4.351,1.956,.181,ivory,M.PLANK)
  sash(q,0,2.328,.166,3.986,1.427,4,white,l,1,glass)
  q.box(0,1.455,.157,4.505,.185,.323,ivory,M.PLANK)
  q.box(0,3.313,.129,4.569,.162,.378,white,M.PLANK)
  if(l)for(let i=0;i<4;i++)for(let j=0;j<12;j++){
   q.box((i-1.5)*.996,1.767+j*.095,.201,.875,.032,.019,ivory,M.PLANK)
  }
 }
 barge(q.sub(0,back?.569:.553),w+1.035,6.354,1.622,ivory,l)
 sash(q,0,6.843,.02,.624,.487,1,ivory,l,-2,glass)
 if(!l)return
 for(let y of [.857,3.695])for(let j=-2;j<=2;j++){
  // Short corbels have circular noses when seen from the side.
  const f=q.sub(j*(w-.552)*.25,.097)
  f.box(0,y,0,.211,.217,.356,mahogany,M.PLANK)
  f.pipe([-.106,y,.172],[.106,y,.172],.111,redwood,M.PLANK,.111,12)
  f.box(0,y+.114,.11,.246,.065,.453,redwood,M.PLANK)
  f.beam([0,y-.345,-.044],[0,y-.066,.151],.109,.108,mahogany,M.PLANK)
 }
 q.box(0,.981,.121,w+.172,.083,.265,redwood,M.PLANK)
 if(l>1)for(let s of [-1,1])q.front(s*.941,.441,.017,.587,.223,sootColor,M.IRON)
}
const sootColor=0x41382f

function porch(b,f,front,l){
 const [,surface]=lincolnRoofs['1057porch']
 roof(b,{1:0,9:[0],10:surface},l,{color:cedar,side:M.SHAKE,trim:white,shingles:roofCol,finish:M.ROOF})
 const q=f.sub(100.917,822.861,pi/2)
 const y=.973
 q.box(0,.536,-1.111,7.964,.806,2.529,stone,M.STONE)
 q.box(0,y-.05,-1.137,8.018,.096,2.646,0x8f7862,M.PLANK)
 q.box(0,3.215,-1.133,8.162,.088,2.608,ivory,M.PLANK)
 q.box(0,3.164,0,8.045,.232,.244,white,M.PLANK)
 for(let x of [-3.691,.988,3.726]){
  q.box(x,1.109,0,.423,.309,.426,0x896046,M.SHAKE)
  q.box(x,1.287,0,.471,.067,.47,white,M.PLANK)
  lathe(q,x,0,1.312,1.77,.157,white,l)
  if(l)q.box(x,1.239,0,.459,.038,.461,ivory,M.PLANK)
 }
 const d=front.sub(-1.238,.04)
 d.box(0,2.071,.012,1.329,2.324,.142,white,M.PLANK)
 d.box(0,2.032,.085,1.095,2.117,.103,ebony,M.PLANK)
 d.front(0,2.529,.151,.722,.633,0x5a6660,M.WINDOW,[0,0,1,1])
 for(let x of [-2.913])sash(front,x,2.284,.015,.693,1.075,1,white,l,2,glass)
 sash(front,1.975,2.057,.016,1.582,2.154,2,white,l,-3,glass)
 if(l){
  q.box(0,3.264,.049,8.172,.085,.282,white,M.PLANK)
  q.box(0,3.041,.043,8.027,.048,.267,ivory,M.PLANK)
  for(let x of [-2.41,2.408])q.box(x,1.032,.153,3.188,.064,.123,ivory,M.PLANK)
  for(let x of [-3.659,3.686])q.box(x,3.159,-1.206,.211,.266,2.398,white,M.PLANK)
  for(let j=0;j<14;j++)q.box(0,y+.002,-2.33+j*.177,7.944,.009,.171,tint(0xbd8053,.869+j%5*.055),M.PLANK)
  for(let k of [-1,1]){
   d.box(k*.398,1.6,.158,.04,.938,.023,tar,M.PLANK)
   d.box(k*.37,2.53,.163,.053,.696,.049,ebony,M.PLANK)
   d.box(0,2.529+k*.331,.166,.803,.054,.043,ebony,M.PLANK)
   q.box(k*3.937,1.128,-1.171,.136,.378,2.454,stone,M.STONE)
  }
  d.front(0,1.566,.159,.733,.813,tint(ebony,1.173),M.PLANK)
  d.box(-.456,1.922,.177,.067,.144,.051,copper,M.METAL)
  d.ball(-.456,1.953,.239,.049,copper,M.METAL)
  d.box(0,2.075,.174,.343,.094,.036,copper,M.METAL)
  d.box(0,2.082,.195,.277,.053,.015,0x86683b,M.METAL)
  d.pipe([-.771,1.976,.021],[-.771,1.976,.092],.039,copper,M.METAL,.033,12)
  sign(d,-.982,2.208,.013,.354,.128,'1057',0xd5ae67,'Serif',611,5)
  d.ball(-.982,2.435,.019,.192,0xb7955b,M.METAL,.105,.018,16)
  d.ball(-.982,2.435,.027,.183,0x3e342b,M.METAL,.096,.016,16)
  sign(d,-.984,2.426,.048,.238,.067,'1904',0xd6b37b,'Serif',563,3)
  // Wicker chairs and a small outdoor rug beside the French windows.
  const sitting=q.sub(2.367,-1.332,0,y+.014)
  sitting.flat(0,.004,.042,1.327,1.952,0xb8a68e,M.FABRIC)
  rattan(sitting.sub(1.031,.047,pi/2),1.334,l)
  rattan(sitting.sub(-1.551,-.613,-1.35),.729,l)
  pots(q,.151,-1.963,rng(321),l,.607,0xc9d990,y)
  pots(q,-2.967,-1.863,rng(741),l,.939,0,y)
  pots(q,3.232,-.331,rng(731),l,.826,0,y)
  const box=q.sub(-.354,-2.113,0,y)
  box.box(0,.18,0,.443,.344,.421,0x48413c,M.PLANK)
  for(let k of [-1,1])box.beam([k*.183,.033,.216],[-k*.183,.325,.216],.032,.026,0x726754,M.PLANK)
  bush(box,0,.299,0,.386,.596,0x2a4c25,rng(137),l)
  q.flat(-1.126,.987,-1.837,1.14,.814,0xbc885d,M.FABRIC)
  // The seams are shallow grooves in a tongue-and-groove
  // ceiling. Use the recess color on the downward face alone.
  if(l===2)for(let i=0;i<38;i++)q.box(0,3.171,-2.417+i*.067,7.727,.004,.006,0xb1a998,M.PLANK,32)
  sconce(front,-3.519,2.516,.077,l)
 }
 // Stained treads and closed risers, with squared stone cheeks.
 for(let j=0;j<6;j++){
  const top=y-j*.139,z=.306+j*.274
  q.box(.075,top*.5+.049,z,1.785,top-.099,.278,redwood,M.PLANK)
  if(l)q.box(.075,top-.026,z+.023,1.851,.052,.308,threshold,M.PLANK)
  if(j===0||j===3||j===5)for(let k of [-1,1]){
   const depth=j===0?.758:j===3?.577:.326
   q.box(.075+k*1.032,top/2+.078,z+(depth-.278)/2,.275,top+.039,depth,stone,M.STONE)
   q.box(.075+k*1.032,top+.112,z+(depth-.278)/2,.323,.063,depth+.075,0xb8ab99,M.CONCRETE)
  }
 }
}


function rattan(q,w,l){
 const taupe=0x805f45,cream=0xe3dcc6,n=w<1?1:2
 q.box(0,.356,0,w,.181,.686,leather,M.PLANK)
 q.box(0,.489,0,w-.041,.126,.701,cream,M.FABRIC)
 q.box(0,.716,-.332,w,.431,.055,taupe,M.PLANK)
 for(let s of [-1,1]){
  let x=s*(w/2-.026)
  for(let z of [-.243,.243])q.beam([x,.025,z*1.176],[x,.317,z],.042,.049,leather,M.PLANK)
  q.box(x,.527,0,.023,.162,.596,taupe,M.PLANK)
  q.beam([x,.659,.31],[x,.718,-.299],.058,.06,leather,M.PLANK)
  q.ball(x,.642,.305,.052,leather,M.PLANK)
  if(l===2)for(let j=0;j<21;j++){
   let z=j*.027-.256
   q.beam([x,.421,z-.037],[x,.648,z+.018],.013,.035,0xa68964,M.PLANK)
   q.beam([x-.003,.415,z+.017],[x-.003,.638,z-.042],.013,.032,0xbb9772,M.PLANK)
  }
 }
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  q.ball(x,.755,-.186,.282,cream,M.FABRIC,.273,.118,16)
  q.ball(x,.724,-.149,.242,0xf7f1db,M.FABRIC,.229,.084,14)
 }
}

function pickets(q,w,l,nav){
 if(nav){nav.rect(q,0,0,w,.149,.029);return}
 const n=Math.ceil(w/2.818),c=round(w/.152)
 for(let y of [.264,.913])q.box(0,y,0,w,.083,.091,white,M.PLANK)
 if(!l){q.front(0,.568,.015,w,.623,ivory,M.FENCE);return}
 for(let j=0;j<=n;j++){
  const x=w*(j/n-.5)
  q.box(x,.567,0,.126,.959,.141,white,M.PLANK)
  q.box(x,1.083,0,.187,.084,.199,white,M.PLANK)
  q.box(x,1.142,0,.151,.039,.158,white,M.PLANK)
 }
 for(let j=0;j<c;j++){
  const x=w*((j+.5)/c-.5)
  if(abs(x-w*(round((x/w+.5)*n)/n-.5))<.069)continue
  q.box(x,.551,.048,.062,.758,.054,white,M.PLANK)
 }
}

function outdoor(q,l){
 const iron=0x463a31
 q.pole(0,0,.146,2.468,.031,leather,M.PLANK,.024,8)
 q.pole(0,0,.861,.072,.769,leather,M.PLANK,.743,20)
 q.pole(0,0,.149,.125,.275,iron,M.METAL,.25,10)
 q.pole(0,0,2.101,.307,1.76,0xd1c3a9,M.FABRIC,.531,8,false)
 q.pole(0,0,2.37,.142,.618,0xbcb19c,M.FABRIC,.063,8,false)
 if(!l)return
 for(let j=0;j<8;j++){
  const f=q.sub(0,0,pi*j/4)
  f.beam([0,2.378,0],[1.759,2.085,0],.028,.041,leather,M.PLANK)
  f.beam([0,1.81,0],[1.003,2.214,0],.027,.027,leather,M.PLANK)
 }
 for(let j=0;j<4;j++){
  const f=q.sub(0,0,pi*j/2+.113).sub(0,1.163,pi,.148)
  f.box(0,.454,0,.532,.058,.519,iron,M.PLANK)
  f.box(0,.503,0,.506,.062,.512,ivory,M.FABRIC)
  f.box(0,.885,-.269,.527,.078,.043,leather,M.PLANK)
  for(let k of [-1,1]){
   f.box(k*.233,.472,-.267,.048,.896,.061,iron,M.PLANK)
   f.box(k*.232,.225,.209,.048,.453,.06,iron,M.PLANK)
  }
  if(l===2)for(let k=-2;k<=2;k++)f.box(k*.079,.654,-.262,.049,.399,.028,iron,M.PLANK)
 }
}
function lot(f,l,nav){
 // Face Ramona across the front path, with the angled leaf of
 // the gate set to the lawn side of the walking line.
 pickets(f.sub(93.609,817.093,pi/2),9.935,l,nav)
 pickets(f.sub(93.609,827.852,pi/2),8.648,l,nav)
 pickets(f.sub(97.668,832.194),7.984,l,nav)
 pickets(f.sub(94.387,823.711,.205),1.437,l,nav)
 cedarFence(f.sub(110.153,833.954),17.593,1.911,l,nav,0x896248,.228)
 cedarFence(f.sub(119.267,830.55,-pi/2),6.505,1.87,l,nav,0x8c6a49,.177)
 cedarFence(f.sub(105.082,811.772),22.493,1.844,l,nav,0x85614b,.336)
 clipped(f,l,nav,[[101.882,833.781,118.853,833.792,2.824,1.491,0x40502e],
  [100.55,818.517,100.531,821.269,1.37,.967,0x365529],
  [100.193,824.313,100.157,826.755,1.297,1.043,0x3c532c],
  [94.368,812.833,99.886,813.291,2.119,1.487,0x344530]])
 const table=f.sub(115.096,830.543,.225)
 if(nav){
  nav.disc(115.096,830.543,1.565)
  nav.disc(97.279,826.882,.102)
  return
 }
 f.flat(96.069,.124,822.789,6.271,1.386,brick,M.BRICKWALK)
 f.flat(115.113,.129,830.519,5.326,4.582,brick,M.HERRINGBONE)
 f.flat(101.413,.116,828.071,8.937,2.229,soil,M.SOIL)
 f.flat(98.809,.117,815.58,9.831,4.585,soil,M.SOIL)
 f.flat(93.452,.117,816.941,1.117,9.917,soil,M.SOIL)
 f.flat(93.453,.117,827.877,1.121,8.554,soil,M.SOIL)
 outdoor(table,l)
 gardenTree(f,97.279,826.882,4.42,2.501,0x425f34,33.176,l)
 if(!l)return
 const r=rng(152.13)
 // A clipped hedge runs through the white pickets. Patches
 // along the front remain open enough to see through the slats.
 for(let j=0;j<33;j++){
  let z=812.391+j*.598
  if(z>821.635&&z<823.929)continue
  let h=.728+.226*cos(.986*j)+r.b(-.153,.189)
  if(j<3)h*=.468
  bush(f,93.362+r.b(-.126,.16),.113,z,r.b(.416,.593),h,greens[j%4?2:3],r,l)
 }
 for(let j=0;j<22;j++){
  const x=99.714+r.b(-.31,.44),z=r.b(826.764,831.618)
  bush(f,x,.116,z,r.b(.467,.861),r.b(.664,1.312),r.pick(greens),r,l)
 }
 for(let j=0;j<19;j++){
  const x=r.b(94.624,102.186),z=r.b(813.464,817.699)
  bush(f,x,.12,z,r.b(.419,1.16),r.b(.652,1.664),r.pick(greens),r,l,j%5?0:0xd9ad92)
 }
 for(let j=0;j<11;j++){
  const z=j<6?821.484-j*.476:824.378+(j-6)*.447
  bush(f,99.553,.114,z,.542,r.b(.703,1.127),0x475b32,r,l)
 }
 for(let j=0;j<17;j++){
  const x=102.433+j*.733
  bush(f,x,.111,r.b(828.214,828.644),r.b(.344,.739),r.b(.236,.771),r.pick(greens),r,l,j%3?0:0xe56141)
 }
 gardenTree(f,117.78,831.472,4.343,1.962,0x657637,27.892,l)
 gardenTree(f,96.316,816.711,3.881,2.17,0x446336,71.333,l)
 pots(f,113.634,832.016,r,l,.831,0xde7146,.131)
 pots(f,116.766,828.951,r,l,.793,0xe3d8be,.131)
 if(l===2)for(let j=0;j<58;j++){
  let x=j<21?98.119+r.b(-.134,1.589):103.074+r.b(.11,8.887)
  let z=j<21?(j<11?821.79-r.b(0,.863):823.917+r.b(0,.982)):828.784+r.b(-.401,.292)
  strapLeaves(f,x,.11,z,r.b(.195,.512),r.b(.348,.914),r.pick(greens),r)
 }
}

function studio(b,row,l,nav){
 if(nav)return
 const f=new Frame(b)
 const [wall,,shed,,east,end,back]=shell(b,50607,l,0x865539,ivory,0x79695d,.284)
 sash(shed,0,1.451,.018,2.076,1.077,3,white,l,2,glass)
 sash(east,0,1.56,.018,2.855,1.138,3,white,l,2,glass)
 sash(wall,-1.922,1.573,.018,1.836,1.221,2,white,l,2,glass)
 sash(back,-1.045,1.527,.018,2.115,1.158,3,ivory,l,1,glass)
 for(let s of [-1,1]){
  end.box(s*.819,1.207,.088,1.597,2.139,.134,mahogany,M.PLANK)
  if(l){
   sash(end,s*.819,1.861,.161,1.361,.585,3,ivory,l,0,glass)
   end.box(s*1.702,1.213,.168,.119,2.214,.117,white,M.PLANK)
   end.box(s*.153,1.155,.185,.059,.26,.072,tar,M.METAL)
   for(let j=0;j<5;j++)end.box((.173+j*.297)*s,.861,.166,.019,1.288,.034,redwood,M.PLANK)
  }
 }
 end.box(.011,2.313,.121,3.548,.098,.211,white,M.PLANK)
 end.front(0,2.916,.046,.671,.282,eave,M.IRON)
 // The parking pad opens sideways onto Lane D East.
 f.flat(122.356,.126,828.343,5.857,11.37,0x938376,M.GRAVEL)
 f.flat(122.201,.127,825.746,5.351,5.483,0xa19986,M.CONCRETE)
 if(!l)return
 sconce(end,-2.046,1.988,.064,l)
 f.box(122.144,.151,833.953,5.376,.087,.169,brick,M.BRICK)
 for(let j=0;j<2;j++)f.box(119.688,.193,829.747+j*2.733,.149,.149,1.536,0x978c7d,M.CONCRETE)
}

