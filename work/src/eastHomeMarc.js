// The Marc on Cowper and Forest. The city outline is about three metres
// west of both 3DEP facades. Preserve the street entrance, projecting
// stair enclosures and the planter at the head of the drive.
import {Frame} from './mesh.js'
import {M,pi,cos,sin,round,rng,tint} from './palette.js'
import {letters,grille} from './eastMasonry.js'
import {glazing,entry,room} from './display.js'
import {pair,skin,border} from './eastHomeParts.js'
import {slider,cooler} from './eastHomeModern.js'
import {bench,canopy,chair} from './props.js'
import {bush,tuft} from './garden.js'

const h=pi*.5,panel=0xe6d8be,sand=0xd3c2a2,trim=0xf0e6d0
const shadow=0x9c9077,finish=0xe4dccb,light=0xf4eddf,pebbles=0x8b8a81
const gold=0x826742,iron=0x45443d,silver=0xb7b9b0,dark=0x5a5545
const green=0xaab6a0,ivory=0xe0d1b8,soil=0x7a5136,ash=0x7f705b
const floor=[3.618,6.591,9.537,12.536,15.479,18.443,21.436,24.391,27.368,30.334,33.292,36.192,39.437]
const piers=[[218.804,220.195],[229.648,231.685],[238.019,240.085],[246.38,248.406],[254.715,256.748],[266.144,267.571]]
const footprint=[545.702,270.21,557.041,270.35,557.102,267.532,560.806,267.551,560.92,218.828,554.061,218.82,554.123,216.157,540.434,216.146,540.401,218.717,538.767,218.814,538.623,267.43,545.693,267.501]
export function installMarc(data){
 const r=data.b.find(r=>r[0]===51759)
 if(!r)return
 if(r[4][0]>541&&r[4][0]<543)r[4]=footprint.slice()
 // Its isolated crown starts at 19.35 m. The tree beside the return
 // is a smaller blue-green conifer. A third extraction is the vine
 // above the left planter, rebuilt by entryCourt.
 const palm=data.t.find(t=>t[0]===535.25&&t[1]===271.75)
 if(palm){
  palm[2]=palm[8][0]=7
  palm[5]=.486
  palm[4]=2.914
  palm[9]='Washingtonia robusta'
 }
 const fir=data.t.find(t=>t[0]===528.75&&t[1]===267.25)
 if(fir){
  fir[2]=fir[8][0]=4
  fir[5]=.411
 }
 const vines=data.t.findIndex(t=>t[0]===535.6&&t[1]===258.02)
 if(vines>=0)data.t.splice(vines,1)
}
function divider(q,l,w){
 // The stacked folded panels are interrupted at each concrete slab.
 q.box(0,19.847,-.918,w-.028,32.799,1.993,0xbfac91,M.STUCCO)
 for(let k=0;k<11;k++){
  const y=floor[k],t=floor[k+1],H=t-y
  q.box(0,y+H*.439,.089,w,H-.146,.222,finish,M.CONCRETE,31)
  q.box(0,t-.267,.181,w-.012,.031,.093,shadow,M.METAL,17)
  if(!l)continue
  let n=round(w/.147)
  for(let j=0;j<n;j++){
   const x=((j+.5)/n-.5)*w
   q.front(x,y+H*.438,.204,w/n*.237,H-.169,0xb8aa91,M.STUCCO)
   if(l===2){
    q.front(x,t-.344,.21,w/n*.579,.121,0x463c32)
    q.box(x+.035,y+H*.412,.209,.057,H-.33,.071,trim,M.STUCCO,5)
   }
  }
 }
}
function balconies(q,l,w,n,seed){
 // Full-height patio doors. Each solid low parapet has two or three
 // recessed pebble panels and a narrow slot of air at the bottom.
 const R=rng(seed),s=w/n
 for(let k=0;k<12;k++){
  let y=floor[k],H=floor[k+1]-y,upper=k===11
  let glass=tint(0x93a09b,R.b(.902,1.066)),drop=R()
  q.front(0,y+H*.422,-1.865,w-.374,H-.618,glass,M.WINDOW,[0,0,1,1])
  q.box(0,y+.576,.089,w-.033,.921,.144,panel,M.CONCRETE,31)
  if(!l){
   q.front(0,y+.599,.169,w-.302,.715,pebbles,M.PEBBLE)
   continue
  }
  // Vertical aluminum slider profiles and the lower stationary light.
  for(let v of [.162,1.037,H-.421])q.box(0,y+v,-1.806,w-.345,.048,.083,silver,M.METAL,17)
  const m=n===3?8:6
  for(let j=0;j<=m;j++)q.box((j/m-.5)*(w-.356),y+H*.439,-1.815,.057,H-.52,.079,silver,M.METAL,21)
  if(drop>.37){
   let span=(w-.363)*(drop>.792?.365:.236)
   q.front(-(w-.363-span)/2,y+H*.436,-1.851,span,H-.644,0xbbaf96,M.BLINDS)
  }
  for(let i=0;i<n;i++){
   let x=(i+.5-n*.5)*s
   q.front(x,y+.579,.169,s-.277,.691,tint(pebbles,R.b(.877,1.056)),M.PEBBLE)
   if(l>1){
    q.box(x-s/2+.027,y+.594,.177,.023,.933,.034,0x6f6553,M.METAL,17)
    q.box(x,y+.891,.174,s-.248,.029,.033,tint(sand,.802),M.CONCRETE,17)
   }
  }
  q.box(0,y+1.034,.117,w-.016,.054,.218,light,M.TRAVERTINE,17)
  q.box(0,y+.127,.089,w-.012,.072,.177,trim,M.CONCRETE,17)
  for(let s of pair)q.box((w*.5-.192)*s,y+1.188,-.717,.129,2.383,1.722,sand,M.STUCCO,21)
  if(l===2&&k%5===seed%5){
   const v=q.sub(w*.187,-.903,seed*.631,y+.045)
   chair(v,2,0x7a7b61,iron)
   v.box(0,.503,-.064,.366,.059,.334,0xc4a464,M.FABRIC,31)
   v.box(.623,.318,-.107,.447,.548,.514,0xb39a74,M.TRAVERTINE,31)
   bush(v,.628,.595,-.123,.383,.506,0x647842,rng(seed*37+k),1)
  }
  if(upper)q.box(0,y+2.579,-1.656,w,.484,.382,trim,M.STUCCO)
 }
}
function longFace(f,l,west){
 const x=west?538.978:560.733
 const angle=west?h+.0026:-h+.0019
 for(let j=0;j<piers.length;j++){
  const [a,b]=piers[j]
  const q=f.sub(x,(a+b)*.5,angle)
  divider(q,l,b-a)
  if(j===0)continue
  const lo=piers[j-1][1],hi=a
  balconies(f.sub(x,(lo+hi)*.5,angle),l,hi-lo,j===1||j===5?3:2,501+j+(west?0:5))
 }
 const g=f.sub(x,243.178,angle)
 for(let k=0;k<floor.length;k++){
  const y=floor[k],top=k===12,w=49.032
  g.box(0,y-.121,-.921,w,.242,2.269,trim,M.CONCRETE,63)
  g.box(0,y-.216,.179,w,.078,.181,finish,M.LIMESTONE,17)
  if(l)g.box(0,y-.292,-.014,w,.047,.334,shadow,M.STUCCO,33)
  if(top)g.box(0,y-.147,-.092,w+.054,.405,.634,light,M.CONCRETE)
 }
 // Glazed top floor behind the clear roof overhang.
 for(let j=0;j<6;j++){
  let u=(j-2.5)*8.084
  g.box(u,37.666,-1.393,.161,3.012,.733,finish,M.STUCCO)
  if(l)g.box(u,39.289,.28,.068,.431,.076,shadow,M.METAL)
 }
}
function endFace(f,l,south){
 const q=f.sub(549.824,south?267.54:218.812,south?-.003:pi-.003)
 const c=south?1.579:2.556,w=south?11.342:13.741,p=2.762
 const left=c-w*.5,right=c+w*.5
 const t=south?44.031:44.048
 // The thick edge returns are almost completely blind except for
 // one vertical slot. Deep joint lines divide the precast panels.
 q.box(0,19.866,-.833,21.876,32.908,1.673,panel,M.STUCCO,31)
 q.box(0,37.737,-1.118,21.458,3.169,2.198,0xded5c1,M.STUCCO,31)
 q.box(c,20.967,p*.5,w,41.816,p+.046,finish,M.STUCCO,31)
 q.box(left+2.683,42.895,p*.5,5.566,t-41.717,p+.088,trim,M.STUCCO,31)
 q.box(c,41.813,p*.5,w+.171,.159,p+.154,light,M.STUCCO,31)
 q.box(left+2.668,t-.026,p*.5,5.741,.141,p+.156,light,M.METAL)
 q.box(left+.307,21.037,p+.064,.161,41.429,.111,shadow,M.STUCCO,29)
 for(let x of [left+.493,left+4.032,right-.344]){
  q.front(x,21.038,p+.085,.039,41.494,0x99896e)
  if(l)q.box(x+.047,20.996,p+.096,.059,41.519,.121,trim,M.STUCCO,5)
 }
 const slot=left+5.619
 for(let j=0;j<12;j++){
  let y=floor[j],H=floor[j+1]-y
  q.front(slot,y+H*.423,p+.065,.924,H-.563,0x839294,M.WINDOW,[0,0,1,1])
  q.box(slot,y-.194,p+.054,1.076,.495,.162,0xa0957f,M.STUCCO,17)
  for(let s of pair)q.box(slot+s*.493,y+H*.423,p+.079,.063,H-.48,.121,silver,M.METAL,29)
  for(let [u,v,z] of [[left,right,p+.044],[-10.922,left,.031],[right,10.925,.031]]){
   if(v-u<.4)continue
   q.front((u+v)/2,y-.063,z,v-u,.037,0xaa9a81,M.STUCCO)
  }
 }
 for(let u of [-10.904,10.904]){
  q.box(u,19.663,.024,.155,32.798,.163,trim,M.CONCRETE)
  q.front(u>0?9.121:-8.643,18.976,.03,.041,33.388,shadow)
 }
 // At both ends the loose pebble panels terminate in folded fins.
 for(let u of [-10.264,10.264]){
  for(let j=0;j<7;j++){
   q.box(u+(j-3)*.162,19.821,.101,.105,32.565,.163,trim,M.STUCCO,29)
  }
  q.front(u,37.866,.046,1.41,2.433,0x7f8b86,M.WINDOW,[0,0,1,1])
 }
 for(let s of pair){
  const a=q.sub(s<0?left:right,p*.51,s<0?h:-h)
  for(let y of [11.464,21.561,30.276,39.522])a.front(0,y,.061,2.8,.046,0xa5977e)
  if(l)grille(a,0,40.495,.047,1.94,.979,shadow,1)
 }
}
function building(f,l){
 skin(f,549.829,243.168,17.925,48.743,3.217,39.423,panel,M.STUCCO)
 longFace(f,l,true)
 longFace(f,l,false)
 endFace(f,l,true)
 endFace(f,l,false)
 // Paired roof units and two off-center mechanical boxes.
 for(let x of [542.468,556.784])for(let z of [231.845,254.104]){
  cooler(f.sub(x,z,0,39.441),l,2.519,2.326,.611)
 }
 for(let [x,z,w,d] of [[547.137,218.636,13.624,4.788],[551.378,267.526,11.242,4.974]]){
  f.box(x,40.489,z,w,2.343,d,trim,M.STUCCO,31)
  f.box(x,41.694,z,w+.082,.116,d+.092,light,M.METAL,31)
 }
}

function foyer(q,l){
 // Tangent wing walls beyond the street vestibule. The lobby view ends
 // on a sofa in front of a pale ocher wall, clear of the doors.
 room(q,13.011,3.377,5.812,0xc39e5f,0xd0c7b7,0xeadfcd,.169)
 q.box(0,3.094,-.036,13.021,.663,.335,trim,M.STUCCO)
 q.front(-2.911,1.933,-5.697,2.269,1.348,0xaf9f7d,M.STONE)
 q.box(-2.872,.527,-4.986,3.378,.416,.937,0xe6d7ba,M.FABRIC)
 q.box(-2.873,.924,-5.387,3.384,.628,.154,0xe1d5b9,M.FABRIC)
 for(let s of pair){
  q.box(-2.878+s*1.576,.723,-4.995,.235,.414,.892,trim,M.FABRIC)
  q.box(-2.878+s*2.011,.483,-5.037,.584,.677,.585,brownWood,M.PLANK)
  q.pole(-2.878+s*2.011,-5.037,.808,.412,.054,gold,M.METAL,.048,6)
  q.pole(-2.878+s*2.011,-5.037,1.164,.289,.196,0xffe8bf,M.GLOW,.134,8)
 }
 q.box(2.029,1.728,-4.721,3.551,3.209,.291,0x8b7350,M.PLANK)
 q.front(2.029,1.443,-4.542,2.917,2.318,0x83918c,M.WINDOW,[0,0,1,1])
 q.box(2.217,.266,-.173,2.191,.036,1.942,0x665d48,M.FABRIC)
 entry(q,2.209,.081,1.741,2.796,gold,l,'',true,2.368,.168)
 glazing(q,-2.609,7.811,.222,2.795,6,gold,l,.009,0,.048,.377)
 glazing(q,4.843,3.257,.222,2.794,2,gold,l,.011,0,.051,.39)
 for(let u of [1.087,3.339]){
  const v=q.sub(u,.697,h)
  glazing(v,0,1.357,.186,2.765,1,gold,l,0,0,.051,.354)
  q.box(u,1.509,1.354,.082,2.661,.092,gold,M.METAL)
 }
 q.box(2.209,2.824,.674,2.342,.128,1.479,0xede1bc,M.STUCCO)
 q.pole(2.207,.683,2.678,.096,.197,0xffe1a1,M.GLOW,.207,12)
 if(l)for(let i=0;i<7;i++)q.pole(-5.419+i*1.677,-2.132,3.304,.092,.111,0xffe7b7,M.GLOW,.089,8)
}
const brownWood=0x785137
function flowers(q,x,y,z,r,color,seed){
 const R=rng(seed)
 for(let i=0;i<37;i++){
  const a=2.39996*i,X=r*cos(a),Z=r*sin(a),t=R.b(-.357,.677)
  const s=R.b(.175,.385)
  q.b.spray(q.p(x+X,y+r*t,z+Z),a+q.a-h,-.763,s,.952*s,R.b(-1.15,1.15),tint(color,R.b(.887,1.193)),M.FLOWER,[.81*cos(a+q.a),.586,.81*sin(a+q.a)])
 }
}
function entryCourt(q,l){
 const left=-4.541,right=4.451
 const top=3.62,under=3.035,r=.816
 // Half-radiused edges on both sides of a fascia that flares up
 // into the columns. A light opening nearly bisects the flat canopy.
 const a=left+.643,b=right-.635
 q.box((right+left)*.5,(top+under)*.5,-.303,right-left,top-under,.606,green,M.STUCCO)
 q.box(1.914,3.472,-2.63,4.844,.296,4.226,trim,M.STUCCO)
 q.box(-4.055,3.472,-2.544,.958,.296,4.072,trim,M.STUCCO)
 q.box(-1.958,3.464,-4.032,3.374,.265,1.056,trim,M.STUCCO)
 for(let [s,u] of [[1,b],[-1,a]]){
  let x=u+.321*s
  q.box(x,1.552,-.312,.642,2.99,.621,green,M.STUCCO)
  q.box(x,4.116,-.303,.643,1.002,.605,green,M.STUCCO)
  for(let i=0,n=l?13:6;i<n;i++){
   const P=(j,t,d)=>[u-r*(1-cos(j*h/n))*s,t?r*(1-sin(j*h/n))+top:under-r*(1-sin(j*h/n)),d]
   for(let t=0;t<=1;t++){
    let y=t?top-.016:under+.018
    const [X,Y]=P(i,t,0),[U,V]=P(i+1,t,0)
    q.b.quad(q.p(X,Y,0),q.p(U,V,0),q.p(U,y,0),q.p(X,y,0),green,M.STUCCO,[-q.v,0,q.u])
    q.b.quad(q.p(X,Y,-.592),q.p(U,V,-.592),q.p(U,y,-.592),q.p(X,y,-.592),trim,M.STUCCO,[q.v,0,-q.u])
    q.b.quad(q.p(X,Y,0),q.p(U,V,0),q.p(U,V,-.599),q.p(X,Y,-.599),t?green:0xcab597,M.STUCCO)
   }
  }
 }
 letters(q,1.587,3.334,.021,4.046,.427,'THE  MARC',0xf1f2e9,'Sans',489,12)
 q.flat(2.266,.162,-2.729,3.137,5.576,0xac9883,M.AGGREGATE)
 // Left screen, slatted bench and the flowering vine beside it.
 const R=rng(5010),c=0x777966
 for(let j=0;j<21;j++){
  const x=-4.973+j*.208
  q.box(x,1.292,-1.273,.069,2.236,.149,c,M.METAL)
  if(j===0||j===20)q.box(x,1.338,-1.289,.13,2.457,.194,0x575a48,M.METAL)
 }
 q.box(-2.918,2.46,-1.252,4.481,.071,.118,c,M.METAL)
 q.box(-2.918,.396,-1.252,4.481,.093,.139,c,M.METAL)
 q.box(-2.603,.413,-1.351,4.332,.565,1.314,0xcfb696,M.TRAVERTINE,31)
 bench(q.sub(-3.179,.557,0,.146),2.238,l,brownWood,0x6c4628)
 if(!l)return
 for(let j=0;j<6;j++){
  const x=-4.464+j*.674,u=.31*sin(j*1.461)+x
  q.pipe([x,.639,-.948],[u,1.983,-1.036],.035,brownWood,M.BARK,.017,5)
  bush(q,u,1.548,-.986,.548,R.b(.969,1.633),0x607644,R,l,0xab58b4)
  if(l>1)flowers(q,u,2.449,-.931,.528,0xbb50b2,570+j)
 }
 for(let [x,z] of [[-.637,-2.081],[.102,-2.853],[5.372,-1.12],[5.746,-2.221]]){
  bush(q,x,.162,z,.637,1.041,0x69452e,R,l,0xca4545)
  if(l>1)flowers(q,x,.963,z,.563,0xef5462,x+z)
  for(let j=0;j<5;j++)bush(q,x+cos(j*1.257)*.461,.154,z+sin(j*1.257)*.451,.386,.647,0x587237,R,1,j%2?0xec9abd:0xe3e3bc)
 }
}
function lower(f,l){
 const q=f.sub(538.919,260.318,h)
 skin(f,549.816,236.234,21.225,34.87,.104,3.426,ivory,M.STUCCO)
 skin(f,553.703,260.573,13.241,14.003,.116,3.426,ivory,M.STUCCO)
 skin(f,543.211,267.074,8.389,.583,.124,3.444,panel,M.STUCCO)
 foyer(q,l)
 entryCourt(f.sub(534.391,260.318,h),l)
 const p=f.sub(539.207,218.838,h)
 for(let j=0;j<9;j++){
  const u=1.939+j*3.89
  if(j===1){
   p.box(u,1.696,.058,3.846,3.117,.169,panel,M.STUCCO)
   for(let v of [-.881,.888]){
    p.box(u+v,1.302,.151,1.441,2.353,.116,0xb19675,M.METAL)
    p.front(u+v,1.336,.212,1.267,2.142,0xd9c6ae,M.STUCCO)
   }
   continue
  }
  slider(p,l,u,1.788,.092,3.647,2.811,3,silver,j%3===0?.493:0,0x879999)
  p.box(u-1.929,1.677,.173,.201,3.368,.351,trim,M.STUCCO,29)
 }
 const e=f.sub(560.449,267.49,-h)
 for(let j=0;j<12;j++)slider(e,l,j*4.041+2.024,1.736,.099,3.081,2.274,3,trim,.426)
 for(let s of pair){
  let t=f.sub(549.822,s===1?267.56:218.754,s===1?0:pi)
  for(let u of [-9.017,-6.394,9.297])slider(t,l,u,1.747,.093,2.328,2.823,2,panel,.381)
 }
}
function pickets(q,l,w,c=0x555448){
 const t=1.927,n=round(w/2.29)
 for(let j=0;j<=n;j++){
  q.box(w*(j/n-.5),1.084,0,.106,t,.102,c,M.METAL,31)
 }
 for(let y of [.244,1.882,2.026])q.box(0,y,0,w,.054,.071,c,M.METAL,31)
 if(l){
  let m=round(w/.138)
  for(let j=0;j<m;j++)q.box(w*((j+.5)/m-.5),1.117,.013,.024,1.815,.027,c,M.METAL,31)
 }else q.front(0,1.108,.009,w,1.81,c,M.FENCE)
}
function chaise(q,l,shade){
 const c=0x374451
 q.box(0,.498,.276,.664,.046,1.156,shade,M.FABRIC)
 q.beam([0,.502,-.304],[0,1.083,-.824],.051,.684,shade,M.FABRIC)
 for(let s of pair){
  const x=s*.333
  q.beam([x,.182,.746],[x,.498,.612],.037,.038,c,M.METAL)
  q.beam([x,.184,-.595],[x,.511,-.18],.036,.039,c,M.METAL)
  q.box(x,.493,.256,.048,.069,1.265,c,M.METAL)
  if(!l)continue
  q.pipe([x,.501,-.327],[x,1.113,-.843],.02,c,M.METAL,.021,6)
  q.pipe([x,.513,.182],[x,.657,.061],.018,c,M.METAL,.019,6)
  q.pipe([x,.664,.062],[x,.664,-.426],.018,c,M.METAL,.019,6)
 }
}
function swimming(f,l){
 const q=f.sub(530.329,222.391),X=3.165,Z=6.183
 f.flat(531.112,.131,233.097,16.135,39.916,0xcabbac,M.CONCRETE)
 q.flat(0,.146,0,X*2+.485,Z*2+.476,0x86725c,M.BRICKWALK)
 q.flat(0,.15,0,X*2,Z*2,0x67c5d2,M.TILE)
 q.flat(0,.155,0,X*2-.079,Z*2-.087,0x58b7cc,M.GLASS,[0,0,1,1])
 for(let s of pair){
  q.box(s*(X+.08),.176,0,.144,.073,Z*2+.249,0x8b806e,M.LIMESTONE,31)
  q.box(0,.176,s*(Z+.083),X*2+.372,.074,.157,0x8b806e,M.LIMESTONE,31)
  for(let u of [-2.131,1.892]){
   let v=s*(X+.164)
   q.pipe([v,.172,u],[v,.749,u],.021,silver,M.CHROME,.021,7)
   q.pipe([v,.744,u],[s*(X-.291),.625,u],.021,silver,M.CHROME,.021,7)
   q.pipe([s*(X-.29),.621,u],[s*(X-.288),.145,u],.021,silver,M.CHROME,.021,7)
  }
  for(let i=0;i<5;i++)chaise(q.sub(s*5.037,(i-2)*1.508,s*h),l,i===2?0x58728b:0x435572)
  canopy(q.sub(4.983*s,-.744,0,.144),1.294,2.661,0x647e9a,l,true)
 }
 // Pool-side lawn and the two outdoor dining areas on the Cowper side.
 f.flat(529.771,.138,239.31,8.083,16.897,0x89904d,M.GRASS)
 f.flat(531.029,.139,232.431,11.002,3.458,0xb8aa93,M.CONCRETE)
 if(l){
  const p=f.sub(525.997,229.074,h)
  p.box(0,.698,0,4.832,1.084,.823,0xc5b49a,M.LIMESTONE,31)
  p.box(0,1.282,0,4.962,.153,.916,0xd8cdb6,M.TRAVERTINE)
  p.box(1.627,1.587,0,1.155,.398,.774,silver,M.METAL,31)
  for(let i=0;i<4;i++)chair(p.sub(-1.539+i*.885,-.794,0,.144),l,0x4b5353)
  for(let z of [236.645,242.806]){
   let p=f.sub(535.981,z,.593,.152)
   p.pole(0,0,.018,.68,.074,iron,M.METAL,.055,8)
   p.box(0,.73,0,1.266,.07,.848,0x574a3c,M.PLANK)
   for(let s of pair)for(let k of pair)chair(p.sub(.411*s,.736*k,k===1?pi:0),l,0x765d41)
  }
 }
 // The gate and hedge hide much of the recreation terrace from Cowper.
 pickets(f.sub(523.139,233.473,h),l,40.897)
 pickets(f.sub(531.015,253.896),l,15.989)
 pickets(f.sub(530.949,213.068),l,15.714)
 for(let [x,z,a,w,k] of [[523.811,232.784,h,39.194,5124],[530.17,253.224,0,12.955,5125],[530.08,213.658,0,12.614,5126]]){
  border(f.sub(x,z,a),l,w,1.218,1.866,0x547138,0,k,true)
 }
}
function court(f,l){
 // Cowper porte cochere. Lower the middle of the approach to the
 // sidewalk. The separate return on Forest serves the lower garage.
 const p=[517.779,255.246,534.237,255.388,534.46,260.141,539.046,260.189,539.085,266.841,534.759,266.947,534.652,277.05,529.247,277.176,529.401,264.693,527.147,262.071,517.782,262.067]
 f.b.poly([p],.145,0xb8a994,M.CONCRETE)
 f.flat(528.121,.149,258.728,11.927,6.162,0xcfbfa9,M.CONCRETE)
 f.flat(531.946,.148,269.273,5.314,9.08,0xc8b79f,M.CONCRETE)
 for(let z of [257.345,259.299,261.258])f.flat(527.961,.152,z,11.612,.025,0xa99d87)
 for(let x of [525.599,528.284,531.114,533.789])f.flat(x,.152,258.604,.021,6.059,0xaa9a85)
 for(let z of [264.44,266.811,269.234,271.651])f.flat(531.917,.15,z,5.283,.031,shadow)
 // Low concrete island and evergreen mound.
 f.box(525.167,.291,267.859,6.231,.447,10.306,0xbdb5a7,M.AGGREGATE,31)
 f.flat(525.167,.531,267.859,5.879,9.987,soil,M.SOIL)
 const R=rng(50143)
 for(let [x,z,r] of [[523.983,264.802,1.044],[526.585,264.175,.884],[526.38,271.371,1.119],[523.847,269.919,.971]]){
  f.pole(x,z,.511,.846,.077,0x5d4031,M.BARK,.046,6)
  f.ball(x,1.531,z,r*.891,0x48542d,M.MOSS,r*.775,r*.891,l?17:9)
  if(l)bush(f,x,1.531-r*.752,z,r*1.053,1.783*r,0x546636,R,2)
 }
 for(let [x,z] of [[521.979,263.716],[523.244,254.723]]){
  f.pole(x,z,.159,1.669,.031,iron,M.METAL,.029,7)
  f.box(x,1.632,z,.046,.369,.278,trim,M.METAL,31)
  if(l)f.sub(x,z,h).front(0,1.679,.029,.251,.027,0xa64435)
 }
 // Bougainvillea and sheared hedges below the pebble panels.
 border(f.sub(537.141,267.757),l,4.427,1.472,1.124,0x5e7131,0xc74850,50137)
 border(f.sub(536.782,272.014,h),l,3.434,2.861,1.108,0x73853b,0xda4b63,50138)
 border(f.sub(551.742,271.515),l,17.239,2.114,1.154,0x495c31,0,50139,true)
 if(l){
  for(let j=0;j<13;j++)tuft(f,535.117+R.b(-.11,.743),.123,268.913+j*.331,.671,R.b(.377,.743),0x97a24f,R)
 }
}
export function marc(b,r,l,nav){
 const f=new Frame(b)
 if(nav){
  nav.rect(f,531.021,233.465,15.911,40.951,.051)
  nav.rect(f,525.171,267.874,6.229,10.319,.012)
  for(let [z,d] of [[255.994,.659],[264.452,.634]])nav.rect(f,534.693,z,.59,d,.033)
  nav.rect(f,534.873,257.508,2.963,4.218,.018)
  nav.rect(f,538.173,261.395,1.437,.133,.044)
  nav.rect(f,538.173,263.639,1.437,.133,.044)
  nav.rect(f,551.742,271.515,17.229,2.077,.019)
  for(let [x,z] of [[521.979,263.716],[523.244,254.723]])nav.disc(x,z,.068)
  return
 }
 building(f,l)
 lower(f,l)
 swimming(f,l)
 court(f,l)
}

