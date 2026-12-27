import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'
const ice=0xd9dbd1,denim=0x354675,hard=0xc79575,creamery=0xd2c5ad,white=0xf3efe4,um=0xb8a991
const pc=b=>new Frame(b,-65.037,407.75,-1.569)
function safeCrown(q,w,h,l,n){
 q.box(0,(h+4.183)/2,-.143,w+.019,h-4.153,.281,0xc0b19f,M.STUCCO)
 q.box(0,4.396,.074,w+.057,.137,.44,0xdbd0b9,M.STONE)
 q.box(0,4.605,.131,w+.39,.227,.488,0xad6849,M.STUCCO)
 q.box(0,4.774,.157,w+.483,.079,.573,0xd58661,M.PLANK)
 q.box(0,4.903,.128,w+.348,.13,.469,0x9e593f,M.STUCCO)
 q.box(0,h-2.509,.023,w+.041,.131,.306,white,M.STUCCO)
 q.box(0,h-.557,.007,w+.173,.088,.469,white,M.STUCCO)
 q.box(0,h-.324,.117,w+.393,.387,.524,0xb96448,M.STUCCO)
 cap(q,w+.423,h,0xce7152,M.STUCCO,.763)
 const u=w/n
 for(let k=0;k<n;k++){
  const x=(k+.5)*u-w/2
  let v=q.sub(x,0)
  v.front(0,h-1.524,.006,u-.052,1.868,!k||k===n-1?denim:0xc7b89e,M.STUCCO)
  v.disk(0,h-1.536,.039,.621,.621,0xe9e0cc,M.STONE,22)
  v.ring(0,h-1.536,.059,.495,.495,.065,0xbcb39e,M.STUCCO,22,0,2*pi)
  if(l){
   v.disk(0,h-1.536,.081,.453,.453,white,M.STUCCO,18)
   v.disk(-.048,h-1.535,.116,.377,.383,0xd0cbbd,M.STUCCO,19)
  }
  q.box(x-u/2,h-1.561,.055,.179,1.954,.132,white,M.STUCCO)
  if(k%2===0)q.box(x-u/2,(h+2.316)*.5,.065,.167,h-7.629,.149,white,M.STUCCO)
 }
 q.box(w/2,h-1.557,.074,.183,1.918,.162,white,M.STUCCO)
}
function safeBay(q,w,l,name,wide=false){
 pane(q,0,w,.216,4.025,max(1,round(w/1.207)),0xbec7c2,23,l,.056,2.792)
 if(wide)door(q,0,.179,1.974,2.828,ice,l,'',true)
 q.box(0,3.069,.232,w+.047,.641,.323,denim,M.METAL)
 if(l&&w>2.982)q.ring(0,3.693,.119,.291,.291,.035,ice,M.METAL,16,0,pi*2)
 if(l&&name)sign(q,0,3.057,.407,w*.78,.469,name,white,'Georgia',605,1)
}
function coffeeBar(q,l){
 const w=4.694,walnut=0x694631
 room(q,w,4.093,6.921,0xad8c6a,0x8e7258,0xeaddd1)
 if(l){
  counter(q.sub(0,-4.914),4.268,1.284,.947,walnut,um)
  tracklights(q,0,-4.902,3.541,4.475,4,l)
  for(let i=0;i<3;i++){
   let v=q.sub((i-1)*1.343,-6.684)
   v.box(0,2.303,0,1.286,1.217,.108,iron,M.METAL)
   let title=['COFFEE','ESPRESSO','TEA'][i]
   sign(v,0,2.702,.074,1.023,.133,title,cream,'Serif',620,6)
   if(l===2)for(let k=0;k<8;k++){
    v.front(-.146,2.536-k*.106,.079,.704-(k%3)*.088,.018,white,M.PLANK)
    v.front(.426,2.538-k*.106,.079,.117,.019,white,M.PLANK)
   }
   const d=q.sub((i-1)*1.478,-2.707)
   d.pole(0,0,2.791,1.22,.009,iron,M.METAL)
   d.pole(0,0,2.645,.174,.158,0x473934,M.METAL,.043)
   d.ball(0,2.643,0,.087,0xffdcbc,M.GLOW)
  }
  tablet(q,.956,-4.593,1.306,l)
  q.box(-.511,1.538,-4.793,1.351,.528,.511,silver,M.CHROME)
  q.box(-.526,1.58,-4.529,1.275,.363,.041,bronze,M.METAL)
  for(let i=-3;i<=2;i++){
   q.pole(i*.17-.398,-4.662,1.82,.081,.043,white,M.STONE,.054,9)
   q.pole(i*.17-.398,-4.662,1.874,.096,.044,white,M.STONE,.054,9)
  }
  for(let i=0;i<4;i++){
   let m=q.sub(-1.898,-.768-i*.941)
   m.box(0,1.899,-.335,.267,2.016,.146,walnut,M.PLANK)
   for(let j=0;j<3;j++){
    let y=1.016+j*.452
    m.box(0,y,0,.702,.048,.742,walnut,M.PLANK)
    if(l===2)for(let k=0;k<3;k++){
     const x=.174*(k-1)
     m.box(x,y+.138,.271,.146,.241,.113,[0x3b3839,0x345449,0x75523c][i%3],M.MATTE)
     m.box(x,y+.137,.333,.097,.071,.011,cream,M.MATTE)
    }
   }
  }
 }
 glazing(q,0,w,2.676,4.027,4,ice,l,.028)
 for(let d of [-1,1]){
  glazing(q,d*1.785,1.12,.216,2.677,1,ice,l,.027,0,.064)
  q.disk(d*1.726,1.648,.053,.201,.201,0x875031,M.MATTE,19)
  if(l)sign(q,d*1.726,1.661,.055,.338,.119,'Peet’s',white,'Georgia',620,0)
 }
 entry(q,0,.05,2.429,2.671,ice,l,'',true,2.428,.166)
 q.box(0,3.037,.213,w+.096,.739,.41,denim,M.METAL)
 if(l){
  q.ring(0,3.722,.14,.305,.305,.035,white,M.CHROME,22,0,pi*2)
  q.box(-1.566,3.041,.438,.37,.363,.027,white,M.METAL)
  sign(q,-1.565,3.049,.458,.295,.339,'P',denim,'Georgia',675,0)
  sign(q,.324,3.031,.432,3.027,.557,'Peet’s Coffee',white,'Georgia',580,0,false,true)
  sign(q,0,2.529,.147,.416,.142,'153',white,'Sans',550,3)
 }
}
function scored(q,x,w,l){
 if(w<.008)return
 q.box(x,2.156,-.162,w+.018,4.344,.338,creamery,M.STUCCO)
 if(l)for(let j=0;j<9;j++)q.front(x,.49+j*.433,.015,w,.019,0x857665,M.STUCCO)
}
export function safe(b,r,l){
 // Late 1940s warehouse front on High. The circular frieze wraps
 // around the entire building, including the setback at the parking lot.
 const h=14.834
 b.poly([r[4]],h,0xa49c92,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  safeCrown(q,w,h,l,[7,8,3,5,4,4][i])
  let windows
  if(i===1)windows=[[-13.1,3.311],[-3.2,3.772],[6.588,4.311,'garage'],[13.075,3.715,'Peet’s Coffee'],[17.109,1.713]]
  else if(i===2)windows=[[-4.633,1.461],[3.399,3.004]]
  else if(i===3)windows=[[-9.86,1.54],[-4.96,4.693,'bar'],[3.084,3.613,'',true],[7.962,3.754]]
  else if(i===4)windows=[[-6.858,3.403],[-1.883,3.482],[3.698,3.616,'',true],[7.693,2.435]]
  else if(i===5)windows=[[-4.196,2.931],[1.496,3.491],[5.536,1.75]]
  else windows=[]
  let last=-w/2
  for(let [x,u,name,wide]of windows){
   let left=x-u/2
   scored(q,(last+left)/2,left-last,l)
   let v=q.sub(x,0)
   if(name==='garage'){
    v=reveal(q,x,u,.146,4.344,2.569,creamery)
    v.box(0,2.26,-.043,u,4.371,.072,0x635d52,M.METAL)
    if(l)for(let j=0;j<26;j++)v.box(0,.286+j*.156,0,u,.022,.031,0x4e4c46,M.METAL)
    q.box(x,4.177,.012,u,.366,.323,creamery,M.STUCCO)
    q.disk(x+u/2+.506,1.709,.061,.412,.571,0x222422,M.METAL,16)
    if(l){
     sign(q,x+u/2+.51,1.817,.069,.652,.136,'STORAGE',white)
     sign(q,x+u/2+.51,1.624,.069,.591,.123,'326-SAFE',white)
    }
   }else if(name==='bar'){
    coffeeBar(v,l)
    q.box(x,4.194,-.029,u,.334,.298,creamery,M.STUCCO)
   }else{
    q.front(x,2.016,.019,u,4.117,creamery,M.STUCCO)
    safeBay(v,u,l,name,wide)
    q.box(x,4.194,-.085,u,.334,.199,creamery,M.STUCCO)
   }
   last=x+u/2
  }
  scored(q,(last+w/2)/2,w/2-last,l)
  if(i===1&&l){
   let v=q.sub(6.372,.779,pi/2)
   v.box(0,7.418,0,1.336,4.061,.148,0x35312e,M.METAL)
   for(let d of [-1,1]){
    let face=v.sub(0,.078*d,d<0?pi:0)
    for(let [j,k]of [...'STORAGE'].entries())sign(face,0,8.903-j*.487,.002,.604,.479,k,white,'Sans',645,2)
   }
  }
 })
}
export const highSouth={51682:life,51674:safe,51605:pitchedOffice,59374:high831,51614:wilbur,51606:station,51607:service,66088:service}
export function highPatrons(dine,stand){
 stand(pc(null).sub(-1.613,.977,-1.234),27)
 stand(pc(null).sub(1.318,-3.353,-.512,.165),29)
}


const pebbled=0xceb896,charcoal=0x413e35
export function pitchedOffice(b,r,l){
 const h=3.655
 b.poly([r[4]],h,0xa9a298,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  q.front(0,h/2,-.018,w+.034,h,pebbled,M.STUCCO)
  if(i<3||i===5){
   if(w>7){
    strip(q,.097,1.063,w-.991,1.683,charcoal,l,1.391)
    if(i===0)door(q,-4.556,.261,1.258,2.863,charcoal,l)
   }
   cap(q,w,h,um)
   if(i===0)q.box(0,4.307,-.216,w,1.579,.435,pebbled,M.STUCCO)
   return
  }
  if(i===3){
   // The side on Homer has a low roof with a much smaller gable at 152.
   let v=q.sub(5.141,0)
   pane(v,0,5.171,.359,3.179,4,charcoal,23,l,.049)
   v.box(0,3.252,.163,5.475,.119,.471,charcoal,M.METAL)
   for(let j=0;j<3;j++)v.front(-1.933+j*1.277,1.706,.107,1.193,2.596,0xaeb6b2,M.GLASS)
   let t=q.sub(-5.274,.086)
   b.tri(t.p(-2.407,h,0),t.p(2.407,h,0),t.p(0,5.628,0),pebbled,M.STUCCO)
   for(let d of [-1,1]){
    t.beam([0,5.692,.122],[d*2.589,3.599,.122],.119,.237,0x82705f,M.PLANK)
    t.beam([0,5.671,-1.867],[d*2.585,3.582,-1.867],.106,3.977,0x605348,M.ROOF)
   }
   for(let x of [-.851,0,.851])pane(t,x,.413,3.189,4.094,1,charcoal,23,l,.113)
   pane(t,0,.408,4.622,5.084,1,charcoal,23,l,.103)
   door(t,0,.223,1.326,2.627,charcoal,l)
   if(l)sign(t,0,2.433,.33,.441,.176,'152',white)
   return
  }
  // The primary gable faces High, with 815 on the adjoining half.
  let v=q.sub(-7.289,0)
  const a=8.977,D=15.553
  b.tri(v.p(-a,h,0),v.p(a,h,0),v.p(0,8.918,0),pebbled,M.STUCCO)
  b.tri(v.p(a,h,-D),v.p(-a,h,-D),v.p(0,8.918,-D),pebbled,M.STUCCO)
  for(let d of [-1,1]){
   let A=v.p(d*9.194,3.643,.421),B=v.p(d*9.194,3.643,-D),T=v.p(0,9.126,.421),U=v.p(0,9.126,-D)
   if(d<0)b.quad(A,T,U,B,0x605347,M.ROOF)
   else b.quad(T,A,B,U,0x605347,M.ROOF)
   v.beam([0,9.082,.432],[d*9.156,3.609,.432],.152,.177,0x675a4d,M.PLANK)
   v.beam([0,8.678,.172],[d*a,3.344,.172],.123,.162,0xb7a288,M.STUCCO)
   v.box(d*4.234,3.825,.183,2.783,.404,.414,0xbeaa8c,M.STUCCO)
  }
  v.box(0,6.939,.189,6.631,.166,.483,0xbca890,M.STUCCO)
  v.box(0,3.487,.086,5.731,.273,.267,0xc4ae90,M.STUCCO)
  for(let x of [-.911,0,.911])pane(v,x,.551,5.037,6.731,1,charcoal,23,l,.041,5.843,.042)
  v.front(0,7.849,.026,.791,1.088,bronze,M.PLANK)
  if(l)for(let k=0;k<10;k++)v.box(0,7.419+k*.093,.064,.814,.033,.144,0x7f6d5b,M.PLANK)
  pane(v,-6.382,4.817,.221,3.157,3,charcoal,23,l,.06)
  door(v,-2.634,.016,2.723,3.136,charcoal,l,'',true)
  if(l)sign(v,-3.407,2.627,.151,.548,.179,'801',white)
  pane(v,3.611,2.787,.289,3.142,3,charcoal,23,l,.053)
  v.box(3.117,3.179,.11,2.686,.204,.298,0xbaa08a,M.STUCCO)
  v.pipe([0,.161,.196],[0,2.674,.196],.055,bronze,M.METAL)
  v.pipe([0,2.663,.196],[1.883,2.663,.196],.065,bronze,M.METAL)
  let u=q.sub(8.964,0)
  u.box(0,4.363,-.172,14.626,1.533,.331,pebbled,M.STUCCO)
  cap(u,14.666,5.069,um)
  u.beam([0,4.581,.001],[0,3.339,1.106],.138,14.737,0x8a7961,M.METAL)
  u.box(0,3.382,1.134,14.719,.177,.141,bronze,M.METAL)
  if(l)for(let i=0;i<27;i++)u.beam([(i-13)*.555,4.597,.001],[(i-13)*.555,3.371,1.146],.077,.047,bronze,M.METAL)
  grating(u,4.633,3.432,.231,2.814,4,charcoal,23,l,.062,4,.087,0x7e8582)
  if(l)for(let i=0;i<4;i++)for(let j=0;j<4;j++)u.front(4.633+(i-1.5)*.858,.551+j*.645,.148,.777,.572,0xbec5c1,M.GLASS)
  pane(u,-1.935,9.064,.365,2.957,7,bronze,23,l,.031,2.397)
  door(u,-6.063,.127,1.17,2.832,bronze,l)
  if(l){
   sign(u,-6.063,2.543,.293,.539,.186,'815',white)
   for(let x of [-3.896,-1.112,1.483])bush(u,x,.997,.428,.492,.837,0x466043,rng(x*12),l)
  }
 })
}
export function high831(b,r,l){
 const h=5.954,c=0xbcb5a5
 shell(b,[r[0],r[1],h,r[3],r[4]],l,c,M.AGGREGATE,'W')
 perimeter(b,r,(q,w,i,e)=>{
  if(abs(e.dz)<=abs(e.dx)||e.dz<=0)return
  q.front(0,h/2,.011,w+.014,h,c,M.AGGREGATE)
  cap(q,w,h,0xd3cbbc)
  if(i===0){
   q.box(0,4.997,.412,w+.096,1.614,1.084,c,M.CONCRETE)
   q.box(0,4.674,.949,w-.193,.059,.039,0x88857b,M.METAL)
   for(let d of [-1,1]){
    let v=q.sub(d*5.194,0)
    v.front(0,2.181,.043,3.874,3.978,0xb5bebd,M.GLASS)
    v.box(0,2.133,.057,.032,3.987,.069,0x7a7c76,M.METAL)
    for(let s of [-1,1])v.box(2.148*s,2.139,.312,.392,4.142,.657,c,M.CONCRETE)
    grating(q,d*1.876,1.861,.719,3.536,2,steelTrim,23,l,.077,4)
   }
   door(q,0,.146,1.473,2.66,steelTrim,l)
   if(l)sign(q,0,3.271,.167,1.171,.394,'831',white,'Sans',480,4)
  }else if(w>5.921){
   strip(q,0,.813,w-.958,2.17,0x7b7e75,l,1.485)
   if(i===2&&l){
    door(q,1.903,.198,1.124,2.859,iron,l)
    sign(q,1.929,2.57,.387,.413,.188,'849',white)
   }
  }
 })
}
const steelTrim=0xb6b9b5


function redTileFascia(q,w,h,l){
 q.box(0,h-.094,.063,w+.218,.187,.367,0x744633,M.ROOF)
 if(l){
  const n=round(w/.226)
  for(let k=0;k<n;k++){
   const x=w*((k+.5)/n-.5)
   q.pipe([x,h-.068,.261],[x,h+.146,-.331],.083,k%3?0xab563d:0xc86d4f,M.TILE,.104,6)
  }
 }
}
function mission744(q,w,l){
 // Four stepped openings and a miniature blind arcade under the red tile cap.
 q.front(0,3.071,-.039,w,6.157,white,M.STUCCO)
 redTileFascia(q,w,6.17,l)
 const n=24
 if(l)for(let k=0;k<n;k++){
  const x=w*((k+.5)/n-.5)
  q.arch(x,5.136,.011,.558,.583,0xc6c0ae,M.STUCCO)
  q.arch(x,5.114,.022,.461,.495,0xe0ded5,M.STUCCO)
  q.box(x-.271,5.256,.06,.138,.067,.179,white,M.STONE)
 }
 for(let k=0;k<4;k++){
  const v=q.sub(w*((k+.5)/4-.5),0),span=w/4-.386
  v.front(0,1.751,.022,span,3.055,0xa49a8d,M.CONCRETE)
  grating(v,0,span-.089,k===0?.167:.736,3.064,k===0?4:6,ice,23,l,.04,5,.041,0xaaa997)
  v.box(0,3.188,.091,span-.17,.079,.174,um,M.STONE)
  for(let d of [-1,1]){
   v.box(d*(span/2-.051),3.079,.088,.148,.326,.208,white,M.STUCCO)
   v.box(d*(span/2-.091),3.171,.064,.293,.229,.173,white,M.STUCCO)
  }
  if(k>=2)door(v,span*.277,.142,1.216,2.968,ice,l,'',false,23,false,.359)
  if(k===2&&l)sign(v,span*.277,2.612,.239,.753,.192,'744',white)
  if(k&&l)v.box(-w*.126,2.953,.159,.095,.331,.154,iron,M.METAL)
 }
}
export function wilbur(b,r,l){
 const taupe=0x837a6f
 let court=new Frame(b,-106.314,383.546)
 court.flat(6.702,.113,-15.379,13.831,30.804,0x858485,M.ROAD)
 court.flat(3.676,.111,13.196,18.275,26.781,0xb1ada4,M.CONCRETE)
 court.flat(-3.919,.117,24.967,16.308,5.739,0xb3b0a8,M.CONCRETE)
 if(l)for(let i=0;i<11;i++)court.flat(3.492,.12,-i*2.918-1.171,5.921,.082,0xe0d8b6,M.WHITELINE)
 b.poly([r[4]],4.592,0x938779,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  if(i===14){mission744(q,w,l);return}
  if([6,7,8,9].includes(i)){
   // The glass drum is segmented on the county footprint. Follow
   // those facets around the above-roof parapet in exactly the same order.
   grating(q,0,w+.039,.207,6.075,1,silver,23,l,0,3,.047,0xb6bcb4)
   q.box(0,6.964,-.037,w+.047,1.829,.176,0xb9b19f,M.STUCCO)
   cap(q,w,7.924,0xb7b09b)
   q.front(0,1.191,.029,w-.046,.701,0x9aa8a2,M.GLASS)
   return
  }
  const h=i===13||i===15?6.16:4.632
  q.front(0,h*.5,-.013,w+.057,h,taupe,M.STUCCO)
  cap(q,w,h,i===13||i===15?white:taupe,M.METAL,.144)
  if(i===3||i===4){
   pane(q,0,w-.199,.186,3.147,3,iron,23,l,.054)
   q.box(0,3.15,.638,w+.286,.129,1.322,0x58534b,M.METAL)
   if(i===4){
    door(q,0,.116,1.441,2.997,iron,l)
    if(l){
     sign(q,0,3.761,.074,1.753,.381,'WILBUR',white,'Georgia',650,1)
     sign(q,0,3.409,.073,1.741,.172,'PROPERTIES',white,'Sans',600,4)
     sign(q,0,2.596,.244,.445,.156,'790',white)
    }
   }
   return
  }
  if(w>3.154){
   const n=ceil(w/6.849)
   for(let k=0;k<n;k++){
    let W=w/n,x=W*(k+.5-n/2),side=i===5||i===10||i===23
    pane(q,x,W-.341,.747,3.117,round(W/1.547),ice,23,l,.033,2.687,.041)
    if(side)q.front(x,1.712,.121,W-.391,.634,0xbdc4bd,M.GLASS)
    if(i===23&&k===n-1){
     door(q,x,.151,1.218,3.068,ice,l)
     if(l)sign(q,x,2.588,.262,.679,.198,'111',white)
    }
    if(i===12&&l)q.box(x,3.358,.306,W-.291,.187,.73,taupe,M.METAL)
   }
  }
 })
 b.poly([[-95.81,395.64,-93.72,394.82,-93.03,392.64,-93.72,390.99,-95.71,390.1,-97.774,393.044]],7.926,0x766656,M.GRAVEL)
}

const adobe=0xe4dfd1,seaGlass=0x71838a
function barrelGable(q,width,y,rise,depth,l){
 const w=width/2,b=q.b
 b.tri(q.p(-w,y,0),q.p(w,y,0),q.p(0,y+rise,0),adobe,M.STUCCO)
 q.disk(0,y+rise*.478,.052,.273,.273,seaGlass,M.METAL,14)
 q.disk(0,y+rise*.478,.066,.182,.182,0x44585b,M.GLASS,12)
 for(let d of [-1,1]){
  q.beam([d*(w+.284),y-.083,-depth/2],[0,y+rise+.073,-depth/2],.143,depth+.457,0x944c37,M.ROOF)
  q.beam([d*(w+.264),y-.226,.128],[0,y+rise-.018,.128],.171,.193,0xbd6747,M.TILE)
  if(l)for(let i=0;i<round(depth/.251);i++){
   let z=.19-i*.251
   q.pipe([d*(w+.295),y-.061,z],[0,y+rise+.119,z],.079,i%3?0xb95e47:0xcf7b56,M.TILE,.097,l===2?6:4)
  }
 }
}
export function station(b,r,l){
 const yard=new Frame(b,-146.708,400.804)
 yard.flat(-.326,.111,-2.984,34.213,28.369,0x8c8a85,M.ROAD)
 yard.flat(-7.543,.113,8.792,18.51,4.826,0xaca9a2,M.CONCRETE)
 yard.flat(-9.653,.114,3.435,7.813,6.353,0xb2afaa,M.CONCRETE)
 if(l){
  for(let k=0;k<5;k++)yard.flat(6.593,.116,-5.04+k*3.831,5.637,.096,0xc9c2ad,M.WHITELINE)
  for(let k=0;k<3;k++)yard.flat(-11.151+k*3.255,.116,-7.557,.076,5.487,0xb6b09e,M.WHITELINE)
  for(let i=0;i<3;i++){
   const u=yard.sub(-8.331+i*3.111,8.626,.121*i)
   u.flat(0,.117,0,.023,4.515,0x746f6b,M.CONCRETE)
  }
 }

 // A drive-through roof projects past the old office, toward the corner.
 const h=3.271,v=new Frame(b,-152.236,409.031)
 b.poly([r[4]],h,0x9c9282,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  q.front(0,h*.5,-.028,w+.069,h,adobe,M.STUCCO)
  if(i===6){
   door(q,0,.035,1.116,2.568,seaGlass,l)
   if(l)sign(q,0,2.323,.147,.483,.136,'799',white)
  }else if(w>=3.028){
   let side=i===1||i===3
   grating(q,0,side?w-1.467:w-1.193,.949,2.623,side?5:3,seaGlass,23,l,.039,2,.064)
   q.box(0,.876,.096,w-1.104,.117,.238,seaGlass,M.PLANK)
   
  }
 })
 barrelGable(v,10.209,h,1.512,10.114,l)
 const hq=new Frame(b,-157.392,404.014,pi/2)
 barrelGable(hq,10.149,h,1.287,5.129,l)
 for(let i=0;i<2;i++){
  let p=v.sub(-4.491+i*3.586,-.709)
  p.box(0,1.641,0,.339,3.236,.348,adobe,M.STUCCO)
  p.box(0,2.963,0,.514,.341,.553,adobe,M.STUCCO)
  p.box(0,.379,0,.423,.495,.472,seaGlass,M.STONE)
 }
 v.box(-2.718,3.071,-2.492,4.946,.405,4.934,adobe,M.STUCCO)
 if(l)for(let d of [-1,1])v.box(-2.669+d*1.147,2.857,-2.287,.174,.038,.863,0xffefd9,M.GLOW)
}
export function service(b,r,l){
 const side=r[0]===51607
 let h=side?3.986:4.258
 b.poly([r[4]],h,0x89847c,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  q.front(0,h/2,0,w+.025,h,adobe,M.STUCCO)
  if((side?i===3:i===0)){
   const n=side?3:5,u=w/n
   redTileFascia(q,w,h,l)
   for(let k=0;k<n;k++){
    let f=q.sub(u*((k+.5)-n*.5),0)
    f.arch(0,.137,.051,3.731,3.155,0x41464a,M.PLANK,21)
    f.arch(0,.152,.075,3.497,3.01,0xa6aaab,M.METAL,21)
    if(l)for(let j=0;j<13;j++){
     let y=.298+j*.223
     f.box(0,y,.087,y<1.36?3.453:3.417*Math.sqrt(max(.04,1-((y-1.413)/1.772)**2)),.026,.021,seaGlass,M.METAL)
    }
   }
  }else if(!side&&i===3){
   barrelGable(q,w-.494,h,1.023,4.111,l)
   q.box(0,1.446,.049,1.382,2.714,.129,seaGlass,M.METAL)
   q.box(0,1.397,.136,1.111,2.551,.068,0x674530,M.PLANK)
   for(let side of [-1,1])for(let span of [1.306,2.206]){
    q.arch(side*span,.392,.035,.587,2.641,seaGlass,M.METAL)
    q.arch(side*span,.471,.042,.437,2.496,0xb5bfc1,M.GLASS)
   }
   if(l)q.pole(.395,.22,1.057,.49,.024,silver,M.CHROME)
   if(l){
    sign(q,0,3.921,.076,w-1.365,.427,'PALO ALTO BIMMER',0x305079,'Sans',770,0)
    sign(q,0,3.461,.076,3.551,.244,'Independent BMW Service',0x344c65,'Sans',670,0)
   }
  }else if(w<9&&w>4){
   grating(q,0,w*.654,.836,2.566,4,seaGlass,23,l,.028,3)
   q.box(0,2.734,.346,w*.736,.176,.736,0x71929c,M.METAL)
  }
 })
}
export function garageWalls(g){
 const f=new Frame(null,-152.236,409.031)
 g.rect(new Frame(null,-77.264,301.128),0,0,1.057,16.439)
 for(let i=0;i<2;i++)g.post(f,-4.491+i*3.586,-.709,.239)
}


const goldWash=0xe8d4a4,sand=0xb79a71
function corbel(q,x,y,l){
 let v=q.sub(x,.064,0,y)
 const vertices=[[-.432,-.438],[.432,-.438],[.432,.438],[-.432,.438]]
 for(let i=0;i<4;i++){
  let [a,c]=vertices[i],[e,d]=vertices[(i+1)%4]
  v.b.quad(v.p(a,c,0),v.p(e,d,0),v.p(e*.511,d*.491,.197),v.p(a*.511,c*.491,.197),[0x755338,0xab875c,0xf2dabf,0xa88a62][i],M.STUCCO)
 }
 v.front(0,0,.201,.463,.446,sand,M.STUCCO)
}
function gymCrest(q,w,h,l){
 const steps=[[-6.758,h],[-6.758,h+.16],[-5.405,h+.575],[-3.942,h+.575],[-2.667,h+1.164],[2.665,h+1.164],[4.173,h+.583],[5.581,h+.583],[6.991,h+.206],[6.991,h]]
 for(let i=1;i<steps.length;i++){
  let [x,y]=steps[i-1],[X,Y]=steps[i]
  if(X-x>.015)q.b.quad(q.p(x,h-.09,0),q.p(X,h-.09,0),q.p(X,Y,0),q.p(x,y,0),goldWash,M.STUCCO)
  q.beam([x,y,0],[X,Y,0],.089,.31,cream,M.STONE)
 }
 corbel(q,0,h+.192,l)
}
function gymFloor(v,u,l){
 const cedar=0x996f46,black=0x272b2d
 room(v,u,4.2,6.287,0xa99375,0x373835,0x6b6358,.167)
 if(l){
  // Wood plank back, two racks of free weights and the tall squat stands.
  for(let j=0;j<16;j++)v.box(0,.284+j*.251,-6.187,u,.242,.076,tint(cedar,j%3===0?1.22:j%4===0?.844:1),M.PLANK)
  for(let a of [-1,1]){
   let rack=v.sub(a*1.098,-2.19)
   rack.box(0,.209,0,.143,.089,1.136,black,M.METAL)
   rack.box(0,1.589,0,.098,2.784,.098,black,M.METAL)
   rack.beam([0,.264,-.49],[0,.998,0],.057,.057,black,M.METAL)
   if(l>1)for(let j=1;j<20;j++)rack.disk(0,.511+j*.091,.054,.013,.013,0x0b1112,M.MATTE,5)
   rack.pipe([a*.061,1.585,0],[a*.431,1.585,0],.191,black,M.MATTE,.182,11)
   rack.pipe([a*.311,1.585,0],[a*.422,1.585,0],.169,0x354c57,M.MATTE,.181,11)
  }
  v.pipe([-1.698,1.585,-2.19],[1.698,1.585,-2.19],.023,silver,M.CHROME)
  v.pipe([-1.104,2.939,-2.19],[1.104,2.939,-2.19],.027,black,M.METAL)
  let bench=v.sub(0,-2.019,.074)
  bench.box(0,.595,0,.409,.137,1.567,black,M.MATTE)
  for(let e of [-1,1])bench.box(0,.361,.532*e,.35,.397,.089,silver,M.METAL)
  if(l>1)for(let j=0;j<2;j++){
   let shelf=v.sub(0,-5.752,0,.548+j*.448)
   shelf.box(0,0,0,u-.445,.078,.35,black,M.METAL)
   for(let k=-3;k<=3;k++){
    let r=shelf.sub(k*.537,.131)
    r.pipe([-.14,.157,0],[.14,.157,0],.032,silver,M.CHROME)
    for(let d of [-1,1])r.pipe([d*.131,.157,0],[d*.191,.157,0],.123,black,M.MATTE,.127,6)
   }
  }
  tracklights(v,0,-1.141,3.957,u-.773,3,l)
  v.box(0,3.816,-4.863,3.047,.047,.102,0xffe8c2,M.GLOW)
 }
}
function gymWindows(v,u,l,fitness,open){
 if(open){
  const z=reveal(v,0,u,.155,3.634,1.671,goldWash)
  z.box(0,1.781,-.034,u+.011,3.712,.085,0xbea675,M.STUCCO)
  grating(z,.898,1.849,.86,3.156,3,bronze,23,l,.057,4)
  door(z,-.755,.057,1.36,3.112,0x885834,l,'',false,23,false,.714)
  if(l)sign(z,-.747,1.857,.281,.937,.178,'FUNCTIONAL',white,'Sans',700,2)
  if(l)sign(z,-.747,1.648,.282,.834,.123,'LIFESTYLES',white,'Sans',580,3)
  z.box(0,3.572,.895,.231,.053,.237,0xfbeda5,M.GLOW)
  return
 }
 const bot=1.287,top=3.626
 v.box(0,bot/2,-.117,u+.017,bot,.244,goldWash,M.STUCCO)
 if(fitness){
  gymFloor(v,u,l)
  glazing(v,0,u,bot,top,7,bronze,l,-.089,0,.036,.478)
  if(l)for(let j=1;j<5;j++)v.box(0,bot+j*(top-bot)/5,-.057,u,.032,.065,bronze,M.METAL)
 }else grating(v,0,u,bot,top,7,bronze,23,l,-.111,5,.037)
 v.box(0,bot-.059,-.051,u+.097,.089,.364,sand,M.STONE)
}
function life(b,r,l){
 const h=5.474
 b.poly([r[4]],h-.073,0x94826c,M.GRAVEL)
 const court=new Frame(b,-77.457,313.982)
 court.flat(6.379,.117,-10.271,13.179,20.865,0xafada8,M.CONCRETE)
 const hedge=new Frame(b,-77.264,301.128),R=rng(707)
 hedge.box(0,.88,0,.967,1.608,16.313,0x596140,M.SHRUB)
 if(l)for(let j=0;j<16;j++){
  let z=j-7.585
  bush(hedge,.051,1.486,z,.652,.62,0x506533,R,l)
  bush(hedge,-.331,.131,z,.418,1.564,0x596f34,R,l)
 }
 if(l)for(let d of [-1,1]){
  hedge.pole(0,d*6.011,.112,2.096,.076,0x65513b,M.BARK)
  for(let j=0;j<4;j++)bush(hedge,0,1.543+.435*j,d*6.011,.839-j*.078,.964,0x426030,R,l)
 }
 perimeter(b,r,(q,w,i)=>{
  if(i===1){
   let n=9,u=w/n,W=u-.419
   q.box(0,(h+3.611)/2,-.161,w+.016,h-3.611,.32,goldWash,M.STUCCO)
   q.box(0,4.574,.081,w+.078,.244,.246,sand,M.STUCCO)
   q.box(0,h-.059,.031,w+.07,.092,.241,cream,M.STONE)
   for(let k=0;k<n;k++){
    let x=u*((k+.5)-n/2),v=q.sub(x,0)
    v.box(-u/2,1.84,-.148,u-W,3.698,.329,goldWash,M.STUCCO)
    gymWindows(v,W,l,k===2||k===6,k===1||k===7)
    if(k===1||k===7){
     gymCrest(v,u,h,l)
     v.box(u/2,2.616,.061,.664,.349,.119,0x886649,M.METAL)
     if(l)sign(v,u/2,2.62,.125,.539,.219,k===1?'707':'705',white,'Serif',520,2)
    }
   }
   q.box(w*.5,1.828,-.132,.421,3.667,.317,goldWash,M.STUCCO)
   return
  }
  q.front(0,h/2,-.012,w+.049,h,goldWash,M.STUCCO)
  cap(q,w,h,0xd8c49e)
  if(i===0||i===4){
   const n=i===0?4:5,u=w/n
   q.b.tri(q.p(-w*.441,h,.061),q.p(w*.441,h,.061),q.p(0,h+1.969,.061),goldWash,M.STUCCO)
   for(let d of [-1,1])q.beam([0,h+1.977,-.028],[w*.443*d,h,-.028],.175,.473,0x915641,M.TILE)
   for(let k=0;k<n;k++){
    let v=q.sub(u*((k+.5)-n/2),0)
    if(k<3||i===4)shade(v,0,3.764,u-.327,.031,1.213,0x8e7661,l,'','Sans',0,.817,.13)
    pane(v,0,u-.394,.554,2.846,3,ice,23,l,.022,2.337)
    v.box(0,.412,.029,u-.338,.176,.136,0x594331,M.TILE)
    if(k===2){
     door(v,-.414,.131,1.037,2.687,ice,l)
     v.box(u*.48,2.371,.038,.641,.296,.103,0x493e35,M.METAL)
     if(l)sign(v,u*.48,2.376,.103,.546,.178,i===0?'703':'162',white)
    }
   }
  }else if(i!==2){
   let n=round(w/5.091),u=w/n
   for(let k=0;k<n;k++){
    let x=u*((k+.5)-n/2)
    if(i===3&&(k===1||k===6)){
     door(q,x,.023,1.34,2.74,bronze,l)
     canopy(q,x,2.953,2.137,.025,1.044,bronze,l)
    }else grating(q,x,u-.841,1.299,3.525,5,bronze,23,l,.023,4)
   }
  }
 })
}

