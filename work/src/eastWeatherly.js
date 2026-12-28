// 315 Homer. The four large gables correspond to four quite different
// wings of the building. Roof heights follow the county survey, including
// the fourth floor over the middle apartments and about half the west court.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {wall} from './eastMasonry.js'
import {downspout,sconce} from './woodwork.js'
import {pots} from './garden.js'
import {pair} from './eastHomeParts.js'
import {shell,base,trim,roof,pale,umber,plinth,panel,rail,post,soffit,pergola,porchRoof,gable,shade} from './eastWeatherlyWood.js'
import {weatherlyDrive,gardens315,porch} from './eastWeatherlyDrive.js'
import {courtyard,frontGardens} from './eastWeatherlyCourts.js'

const h=pi/2,lo=.081,first=3.263,second=6.331,third=9.366,attic=11.891
const levels=[lo,first,second,third,attic]
const eastX=238.441,westX=193.363,rightX=227.557,leftX=204.71
const lower=0xdfcda8,crete=0xb7a58d,tile=0xc2a48a

// Small terrace with bracket pairs at the feet of the solid cheeks.
function projection(q,l,w,b,t){
 const v=1.063
 q.box(0,b-.15,v*.5,w,.291,v,shell,M.STUCCO)
 q.box(0,b+.041,v-.107,w,.421,.232,shell,M.STUCCO)
 q.flat(0,b+.007,v/2,w-.452,v-.155,tile,M.STONE)
 for(let s of pair){
  const p=q.sub((w/2-.207)*s,0)
  p.box(0,b+.341,v*.598,.416,.73,v*.805,shell,M.STUCCO)
  p.box(0,b+.783,v-.207,.419,.43,.42,shell,M.STUCCO)
  p.box(0,b+.989,v-.207,.521,.087,.513,pale,M.LIMESTONE)
  if(!l)continue
  p.box(0,b-.993,.142,.224,1.338,.244,base,M.PLANK)
  p.beam([0,b-1.39,.174],[0,b-.38,.842],.204,.224,tint(base,.962),M.PLANK)
  p.box(0,b-.378,.493,.213,.212,1.128,trim,M.PLANK)
  p.box(0,b-1.614,.14,.284,.102,.286,plinth,M.PLANK)
  p.box(0,b+.037,v+.033,.124,.097,.086,0xb19d7e,M.STONE)
  if(l===2)p.disk(0,b+.037,v+.081,.035,.034,umber,M.METAL,7)
 }
 rail(q.sub(0,v-.113),l,w-.791,b+.181,.724)
 if(l&&t>11)pots(q,-.875,.469,rng(q.x),l,.713,0xdf8176,b+.009)
}
function frontGable(f,l,x,X,z,extra,side){
 const w=X-x,m=(x+X)/2,p=f.sub(m,z),off=extra?side*.254:side*.627
 const W=extra?3.415:3.231
 const e=extra?attic:9.231,t=extra?13.516:11.328
 const b=extra?third:second
 panel(p,l,w,lo,first,[[off,W,.794,2.788,3,0,side>0?1:.66]])
 if(extra)panel(p,l,w,first,second,[
  [off-1.256,.894,3.916,5.835,1,0,.092],[off,1.032,3.916,5.835,1,0,side===1?.406:.184],[off+1.256,.894,3.916,5.835,1,0,.123]
 ])
 panel(p,l,w,extra?second:first,b,[[off,2.548,b-2.188,b-.799,3,0,extra?.184:.773]])
 panel(p,l,w,b,e,[[off,2.688,b+.072,e-.18,3,.563,.091,true]])
 const q=p.sub(off,0)
 if(side===1&&!extra)porchRoof(p,l,w+.063,1.388,2.816,3.521)
 else pergola(q,l,W+.67,2.996,.819,15)
 projection(q,l,3.618,b,t)
 // The junction boxes beside the downspouts stand off the plaster.
 for(let s of pair){
  if(side===s&&!extra)continue
  const u=(w/2-.118)*s
  downspout(p,u,.012,e-.034,0xd8cba8,l,.207)
  if(l===2)p.box(u,.919,.078,.185,.309,.151,base,M.METAL)
 }
 p.box(0,b-.136,.027,w-.036,.093,.061,base,M.STUCCO,29)
 p.box(0,.387,.013,w,.624,.067,plinth,M.SPLITFACE,29)
 const d=extra?8.573:8.131
 gable(p,l,w,e,t,d,.576,.727)
 if(side>0&&extra)sign(p,3.545,4.04,.058,.834,.399,'315',umber,'Sans',599,1.14)
}
function center(f,l){
 // The fourth floor steps behind the ribbon of exposed rafters.
 const w=6.169,p=f.sub(216.1925,407.579)
 for(let j=0;j<4;j++){
  const Y=levels[j],T=levels[j+1]
  panel(p,l,w,Y,T,[[-1.503,2.38,j?Y+.232:.561,T-.393,3,.412,j===1?.87:.245,true],[1.544,2.437,j?Y+.415:.695,T-.414,3,.416,j===3?1:.256]])
 }
 for(let s of pair){
  const q=p.sub(s*w/2,.942,s*h)
  wall(q,-.942,.942,lo,attic,shell)
 }
 porchRoof(p,l,w+.018,2.527,2.856,3.641)
 post(p.sub(0,2.172),l,.227,2.769,.413,.58)
 p.box(0,second-.112,.929,w,.248,1.884,base,M.STUCCO)
 p.box(0,third-.103,.999,w,.264,2.034,shell,M.STUCCO)
 rail(p.sub(0,1.786),l,w-.031,second,.948,true)
 p.box(0,third+.146,1.933,w-.012,.411,.166,shell,M.STUCCO)
 if(l)for(let i=-5;i<=5;i++)p.box(i*.539,third-.163,2.087,.144,.151,.239,trim,M.PLANK)
 shade(p,l,w,attic-.023,.942,10)
 p.box(0,attic+.014,-2.653,w+.335,.123,5.56,roof,M.ROOF)
 for(let s of pair){
  sconce(p,s*.086,1.991,.087,l)
  if(l)pots(p,2.119*s,.626,rng(555+s),l,.732,0xee9657,second+.018)
 }
}
// At each end, a single bay turns the corner behind a square post.
// Unlike the upper loggias the street level is under a solid roof.
function turn(f,l,east){
 const x=east?245.967:184.446,X=east?249.185:186.83,w=X-x,z=east?409.137:409.232
 const s=east?1:-1,p=f.sub((x+X)/2,z-1.934),a=w*.5-.215
 for(let j=0;j<3;j++){
  const Y=levels[j],T=levels[j+1]
  panel(p,l,w,Y,T,[[0,w-.752,j?Y+.158:.569,T-.399,2,.339,.274,true]])
  if(j){
   p.box(0,Y-.09,.96,w,.192,1.949,shell,M.STUCCO)
   rail(p.sub(-s*.171,1.841),l,w-.371,Y+.037,.913)
   rail(p.sub(s*(w/2-.129),.84,-s*h),l,1.643,Y+.037,.914)
  }
 }
 post(p.sub(a*s,1.721),l,.189,third,.426,.777)
 p.sub(-w*s/2,.967,-s*h).front(0,(third+lo)*.5,0,1.934,third-lo,base,M.STUCCO)
 soffit(p.sub(-s*.118,1.713),w-.319,5.728,second-.149,.393)
 shade(p,l,w+.106,third,2.419,4)
 for(let y of [1.873,4.997,8.116])sconce(p,-s*(w/2-.193),y,0,l)
 if(!east)porchRoof(p,l,w+.742,3.062,2.911,3.749)
}
function south(f,l){
 frontGable(f,l,186.83,westX,409.232,false,-1)
 frontGable(f,l,leftX,213.108,409.463,true,-1)
 frontGable(f,l,219.277,rightX,409.463,true,1)
 frontGable(f,l,eastX,245.967,409.137,false,1)
 center(f,l)
 turn(f,l,true)
 turn(f,l,false)
}

// Three-bay walkways are a signature of the Weatherly. Openings
// through this wall reveal a shaded colonnade behind the entry gate.
function bridge(q,l,w){
 const dp=1.722,bay=w/3
 for(let j=0;j<3;j++){
  const Y=levels[j+1]
  q.box(0,Y-.098,-dp*.51,w,.223,dp,lower,M.STUCCO)
  for(let i=-1;i<=1;i++){
   const k=q.sub(bay*i,-.181)
   if(j!==2)soffit(k,bay-.407,Y-.719,Y-.206,.361)
   rail(k,l,bay-.446,Y+.019,.951)
  }
 }
 for(let i=0;i<4;i++){
  const x=w*(i/3-.5),p=q.sub(x,-.246)
  post(p,l,porch,third+.189,.463,.737)
  if(i)post(p.sub(0,0),l,third+.164,third+1.102,.384)
  if(!l)continue
  for(let y of [2.08,5.245,8.236])sconce(p,0,y,.237,l)
 }
 for(let j=0;j<4;j++){
  const Y=levels[j],T=levels[j+1]
  panel(q.sub(0,-dp-.443),l,w,Y,T,[-1,0,1].map(i=>[bay*i,i===0?1.959:1.718,(j?Y:porch)+.123,T-.58,2,.427,i===0?.22:1,true]),0xcfbc9a)
 }
 q.box(-w*.169,third+1.097,-.124,bay*2,.068,.219,pale,M.STONE)
 shade(q.sub(w*.161,-dp-.443),l,bay*2,attic-.451,2.717)
 const b=q.sub(0,-dp-.443)
 for(let i=-1;i<=1;i++)if(l){
  pots(b,i*bay+.749,.778,rng(93+i),l,.885,0xf8d5b7,porch)
  if(i)pots(b,i*bay-.867,1.533,rng(133+i),l,.591,0xeed3ca,second+.028)
 }
}
// Central colonnades look toward each other across the gardens.
function courtWalls(f,l,G){
 const {l:x,r:X,z:Z,bridge:z}=G,w=X-x,deep=Z-z,W=deep/2
 const left=x<210
 bridge(f.sub((x+X)/2,z),l,w)
 for(let s of pair){
  const tall=left?s>0:s<0
  const end=s<0?x:X
  const q=f.sub(end,(z+Z)*.5,s*h)
  const face=tall?attic:third
  const sideZ=tall?409.463:left?409.232:409.137
  for(let k=0;k<(tall?4:3);k++){
   const y=levels[k],T=levels[k+1]
   const n=deep>13?4:3,u=deep/n
   const cuts=[]
   for(let j=0;j<n;j++){
    const short=k===1&&j%2
    const wid=short?1.612:k&&tall?2.609:2.481
    const low=k===0?.826:y+(short?.928:.408)
    cuts.push([u*(j+.5)-W,wid,low,T-.483,short?2:3,k===2?.396:0,(k+j)%4===1?.782:.197])
   }
   panel(q,l,deep,y,T,cuts)
  }
  if(Z<sideZ)wall(f.sub(end,(Z+sideZ)/2,s*h),-(sideZ-Z)*.5,(sideZ-Z)*.5,lo,face,shell)
  downspout(q,s*(W-.124),.037,face-.114,pale,l,.214)
  q.box(0,face-.092,.234,deep,.199,.514,pale,M.PLANK)
  shade(q,l,deep,face+.159,.697)
  // Projecting decks run up to the bridge on the first two levels.
  const length=(left?5.18:6.009)+(tall?.548:0),d=1.461
  const balcony=q.sub(-s*(W-length*.5),0)
  for(let j=1;j<=2;j++){
   const H=levels[j]
   balcony.box(0,H-.073,d*.5,length-.022,.221,d,base,M.STUCCO)
   rail(balcony.sub(0,d-.123),l,length-.127,H+.063,.941,true)
   rail(balcony.sub(s*(length/2-.116),.707,-s*h),l,d-.201,H+.048,.961)
  }
  post(balcony.sub(s*(length*.5-.202),d-.178),l,porch,second,.432,.667)
  for(let y of [first,second])sconce(balcony,s*(length*.5-.252),y-.573,.066,l)
 }
}

// Bryant Street has three gable ends with a small slot of window
// in the stair tower. The east wall of the garage is partly open
// below its low stone deck.
function bryant(f,l){
 const outer=182.61,cut=184.446,corner=395.317
 const tower=f.sub(outer,(383.642+corner)/2,h)
 const w=corner-383.642
 for(let k=0;k<3;k++){
  const y=levels[k],T=levels[k+1]
  panel(tower,l,w,y,T,[
   [-3.162,2.212,k?y+.718:.648,T-.547,2,k===2?.43:0],
   [.474,2.268,k?y+.431:.537,T-.531,2,0,k===1?1:.23],
   [4.264,k===2?1.683:.84,y+.438,T-.51,k===2?2:1,.16,k===1?.06:.236]
  ])
 }
 gable(tower.sub(-.116,0),l,w-.137,third,11.771,12.391,.562,.828)
 downspout(tower,-w*.5+.14,.029,third-.059,pale,l,.361)
 // Above the corner porch a boxed bay gives way to a single upper
 // terrace. Only that terrace has balusters.
 const terrace=tower.sub(-2.64,0)
 porchRoof(terrace,l,5.966,2.039,2.731,3.613)
 const box=terrace.sub(0,.842)
 panel(box,l,4.968,3.193,second,[[0,3.085,3.858,5.562,3,0,.882]])
 for(let s of pair){
  const a=terrace.sub(2.484*s,.421,-s*h)
  wall(a,-.421,.421,3.196,second,shell)
  post(terrace.sub(2.406*s,.776),l,.101,2.612,.34,.61)
 }
 terrace.box(0,second-.083,.684,5.417,.231,1.377,base,M.STUCCO)
 terrace.box(0,second+.161,1.241,5.413,.465,.281,shell,M.STUCCO)
 rail(terrace.sub(0,1.251),l,5.109,second+.32,.754)
 for(let s of pair){
  rail(terrace.sub(s*2.543,.545,s*h),l,1.137,second+.299,.752)
  post(terrace.sub(s*2.549,1.219),l,second,second+1.189,.354)
 }
 gable(terrace.sub(0,.682),l,5.466,9.274,10.873,4.181,.626,.836)
 pergola(tower.sub(.475,0),l,2.721,2.932,.796,8)
 wall(f.sub((outer+cut)/2,corner),-(cut-outer)*.5,(cut-outer)*.5,lo,third,shell)
 const q=f.sub(cut,(407.298+corner)*.5,h),W=407.298-corner
 for(let k=0;k<3;k++){
  const t=levels[k+1],rear=k===2
  panel(q,l,W,levels[k],t,[
   [-4.496,.664,k===1?3.817:k===2?6.881:1.584,t-.657,1,0,.22],
   [-1.607,2.708,k===1?4.229:k===2?6.764:1.094,t-.504,3,rear?.437:0,k===0?1:.221],
   [.842,.671,k===1?4.704:k===2?7.518:1.638,t-.651,1,0,1],
   [3.905,2.606,k===1?4.063:k===2?6.815:.619,t-.425,3,rear?.452:0,k===0?.054:.33]
  ])
 }
 const a=q.sub(-1.607,0),b=q.sub(3.905,0)
 gable(a,l,4.568,third,10.836,3.461,.39,.773)
 gable(b,l,5.312,third,11.166,4.387,.473,.818)
 pergola(a,l,3.417,2.913,.885,12)
 porchRoof(b,l,4.596,2.009,2.688,3.576)
 for(let s of pair)post(b.sub(1.889*s,1.698),l,.233,2.621,.34,.512)
 q.box(0,second-.083,.018,W,.084,.087,base,M.STUCCO,29)
 downspout(q,.062,.018,third-.233,pale,l,.485)
}
// Less visible sides retain the measured changes of roof height and
// paired concrete patios. Strike the same sill lines as on the street.
function strip(q,l,w,n,levelsCount=3){
 const R=rng(q.z*.03+q.x),m=w/n
 for(let j=0;j<levelsCount;j++){
  const holes=[]
  for(let i=0;i<n;i++){
   const narrow=(i*2+j)%7===3||n>3&&i%5===3
   const adjust=(i%3-1)*.084*m
   const u=narrow?m*.32:Math.min(i%2?2.671:2.141,m*.634)
   const pos=m*(i+.5)-w/2+adjust
   const sill=j?levels[j]+(narrow?1.027:.632):narrow?1.237:.802
   holes.push([pos,u,sill,levels[j+1]-.465,narrow?1:u>2.18?3:2,j===levelsCount-1&&!narrow?.43:0,R()<.344?1:R.b(.06,.432)])
  }
  panel(q,l===2?1:0,w,levels[j],levels[j+1],holes)
 }
 const t=levels[levelsCount]
 shade(q,l>1?1:0,w,t+.121,.529)
 q.box(0,.457,.028,w,.716,.066,plinth,M.SPLITFACE,29)
 q.box(0,t-3.13,.013,w,.075,.073,base,M.STUCCO,29)
 if(w>8)for(let s of pair)downspout(q,(w*.5-.127)*s,.013,t-.128,trim,l,.189)
}
function sides(f,l){
 const north=(a,b,z,n,levels=3)=>strip(f.sub((a+b)*.5,z,pi),l,b-a,n,levels)
 const east=(a,b,x,n)=>strip(f.sub(x,(a+b)*.5,-h),l,b-a,n)
 north(182.61,204.71,383.642,6)
 for(let x of [188.882,201.572,215.971]){
  const q=f.sub(x,383.642,pi)
  porchRoof(q,l,5.139,1.825,2.923,3.526)
  post(q.sub(-2.109,1.494),l,.153,2.831,.29,.511)
  post(q.sub(2.109,1.494),l,.153,2.834,.29,.511)
 }
 north(204.71,218.215,383.642,3,4)
 north(218.215,253.283,373.383,9)
 strip(f.sub(218.215,378.5125,h),l,10.259,3)
 east(373.383,394.93,253.283,5)
 east(394.93,397.039,251.081,1)
 east(397.039,407.203,249.185,2)
 for(let [x,z,w]of [[252.182,394.93,2.202],[250.133,397.039,1.896]])wall(f.sub(x,z),-w/2,w/2,lo,third,shell)
 // Exposed service balconies over the descent and rear side path.
 for(let [x,z,A,w] of [[250.156,397.039,0,1.847],[253.283,384.321,-h,4.371],[218.215,378.514,h,5.723]]){
  const p=f.sub(x,z,A)
  for(let k=1;k<=2;k++){
   const y=levels[k]
   p.box(0,y-.159,.596,w,.341,1.223,lower,M.STUCCO)
   rail(p.sub(0,1.152),l,w-.141,y+.019,.936)
   for(let s of pair)rail(p.sub(s*(w*.5-.078),.618,s*h),l,1.152,y+.036,.943)
  }
 }
}
function rooftop(f,l){
 // Flat mechanical wells sit behind the taller ornamented rooflines.
 const flush=(x,z,X,Z,y)=>f.flat((x+X)/2,y,(z+Z)/2,X-x,Z-z,0x8a8071,M.ROOF)
 flush(182.51,383.503,204.71,395.481,third+.011)
 flush(184.344,395.481,193.514,409.247,third-.013)
 flush(193.514,395.481,204.71,396.92,third-.016)
 flush(204.71,383.593,227.598,401.439,attic+.091)
 flush(218.215,373.28,253.31,383.604,third+.071)
 flush(227.626,383.601,253.399,385.281,third-.011)
 flush(238.372,385.246,253.373,394.949,third+.079)
 flush(238.35,394.942,249.196,409.19,third-.024)
 // A tall screen masks the group of air conditioners on the street side.
 const q=f.sub(216.548,396.361)
 for(let s of pair){
  q.box(s*4.653,12.359,0,.175,.877,7.71,0xdfcea7,M.STUCCO,15)
  q.box(0,12.346,3.755*s,9.365,.917,.198,shell,M.STUCCO,15)
 }
 for(let [x,z,a,w,e,t,d]of [
  [210.189,383.642,pi,9.41,attic,13.426,17.361],
  [228.801,373.383,pi,6.779,third,11.269,10.449],
  [249.767,373.383,pi,6.973,third,10.87,11.175],
  [253.283,390.83,-h,7.186,third,13.311,7.825]
 ])gable(f.sub(x,z,a),l?1:0,w,e,t,d,.379,.619)
 // Continuous pitched strips cover the private side corridors.
 for(let [x,z,a,w,e,t,d]of [
  [205.457,388.754,-h,10.248,9.387,11.615,20.998],
  [220.248,379.039,h,10.761,9.422,11.28,28.392],
  [244.303,400.426,0,11.731,9.452,12.105,17.32],
  [189.189,400.673,0,9.344,9.511,11.305,12.187],
  [216.067,403.344,pi,22.955,11.973,13.597,3.859]
 ]){
  gable(f.sub(x,z,a),0,w,e,t,d,.169,.099)
 }
 if(!l)return
 for(let [x,z,y,n,m]of [[198.216,392.593,9.39,3,2],[216.377,396.241,12.047,4,3],[241.604,386.706,9.543,2,2]]){
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const X=x+(i+.5-n*.5)*1.524,Z=z+(j+.5-m*.5)*1.396
   f.box(X,y+.364,Z,1.111,.748,1.046,0x867f74,M.METAL,31)
   f.box(X,y+.741,Z,1.16,.079,1.097,crete,M.METAL,31)
   f.pole(X,Z,y+.773,.063,.387,0x4d4942,M.METAL,.395,10)
  }
 }
}
export function weatherly315(b,r,l,g){
 const f=new Frame(b)
 weatherlyDrive(f,l,g)
 frontGardens(f,l,g)
 for(let gate of gardens315)courtyard(f,l,g,gate)
 if(g)return
 south(f,l)
 bryant(f,l)
 sides(f,l)
 rooftop(f,l)
 for(let G of gardens315)courtWalls(f,l,G)
}
