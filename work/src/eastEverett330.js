// Lytton Gardens IV on Everett. The ground floor extends to an
// arcaded porch below a long planter-topped balcony. The upper two
// floors pull back in separate steps around the west end.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {hipped,downspout,sconce} from './woodwork.js'
import {canopy} from './props.js'
import {spindles} from './carpentry.js'
import {pair,skin} from './eastHomeParts.js'
import {highSash} from './eastHomeEmma.js'
import {ridgeHip} from './eastHomeCharles.js'
import {pots,bush} from './garden.js'
import {everettYards} from './eastEverettYard.js'

const cream=0xefe9d8,ivory=0xf5f2e9,plaster=0xddcaa5,cork=0xc6ad85,cedar=0xb59877,stoop=0xbeb49f
const gold=0x947044,frame=0xab9884,gray=0xa8a299,shingle=0x655d52,teak=0x6e5340,coal=0x383937,glass=0x77898c
const h=pi/2,floor=.226,deck=3.038,third=5.791,eave=8.438,entry=235.689

function window330(q,l,y,w=1.788,n=2,k=0,t=1.496){
 const R=rng(k+331)
 const c=R.pick([glass,0x798480,0x647673,0x779295])
 highSash(q,l,0,y,w,t,n,ivory,c,.184,R()<.197?.895:R.b(.018,.406),cream)
 if(!l)return
 for(let s of pair)q.box((w/2+.108)*s,y,.067,.078,t+.137,.114,cream,M.PLANK,29)
 q.box(0,y+t*.5+.096,.106,w+.343,.081,.152,ivory,M.PLANK)
 if(l===2){
  for(let j=0;j<n;j++){
   const x=(j+.5)*w/n-w/2
   q.box(x,y+.34*t,.194,.024,.278*t,.024,cream,M.PLANK,29)
   for(let s of pair)q.box(x+s*w/n*.401,y+.203*t,.178,.037,.053,.041,ivory,M.METAL,29)
  }
  q.box(0,y-.506*t-.132,.109,w+.348,.042,.102,tint(cream,.806),M.PLANK)
 }
}
function deckDoors(q,l,y,k){
 window330(q,l,y+1.149,2.341,3,k,2.079)
 if(!l)return
 q.box(0,y+.119,.126,2.566,.109,.143,cream,M.METAL)
 q.box(.316,y+.917,.216,.053,.237,.076,gold,M.METAL)
 q.box(.362,y+.988,.263,.143,.046,.041,frame,M.METAL)
}
function sideBand(q,w,l,top=eave){
 for(let y of [deck,third,top]){
  if(y>top+.028)continue
  q.box(0,y-.148,.034,w+.043,.178,.094,tint(cork,1.061),M.CLAP,29)
  if(l)q.box(0,y-.046,.063,w+.024,.049,.124,cream,M.PLANK,29)
 }
 q.box(0,.327,.042,w,.452,.092,cedar,M.STUCCO,29)
}
function storyRow(q,l,w,n,k,levels=3){
 const m=w/n
 sideBand(q,w,l,levels===3?eave:5.907)
 for(let j=0;j<n;j++){
  const t=q.sub(-w*.5+(j+.5)*m,0)
  for(let i=0;i<levels;i++){
   let y=[1.668,4.396,7.097][i]
   window330(t,l,y,m>3.706?2.327:1.736,m>3.706?3:2,k+10*j+i)
  }
 }
 if(l>1)for(let s of pair)downspout(q,(w/2-.172)*s,.106,levels===3?eave:5.852,cream,l,.289)
}
// An inset rail, capped posts and short braces remain legible
// from the public walk. The smaller upper balconies have returns.
function railing(q,l,w,y,count,H=.941){
 for(let j=0;j<=count;j++){
  const x=(j/count-.5)*w
  q.box(x,y+H*.484,0,.104,H+.098,.101,cream,M.PLANK,31)
  if(l)q.box(x,y+H+.042,0,.147,.072,.145,ivory,M.PLANK)
 }
 if(l)for(let j=0;j<count;j++){
  const x=((j+.5)/count-.5)*w
  spindles(q,x,0,y,w/count-.083,H,ivory,l,false)
 }
 else q.box(0,y+H-.02,0,w,.095,.129,cream,M.PLANK)
}
function balcony(q,l,w,d,y,k){
 q.box(0,y-.142,d*.5,w+.117,.267,d+.056,plaster,M.STUCCO)
 q.box(0,y-.132,d+.01,w+.206,.181,.129,cream,M.PLANK,31)
 railing(q.sub(0,d),l,w,y,2)
 for(let s of pair){
  const end=q.sub(w*.5*s,d*.5,h)
  if(l){
   spindles(end,0,0,y,d-.097,.964,cream,l,false)
   q.beam([w*.365*s,y-.89,.027],[w*.365*s,y-.276,d-.187],.148,.157,cedar,M.PLANK)
  }
 }
 if(l===2&&k%2===0){
  const R=rng(k+127)
  pots(q,w*.383,d*.583,R,l,.717,k%3?0xcc868c:0xf5d0a8,y+.01)
 }
}
function support(q,l,y,t){
 q.box(0,(y+t)/2,0,.196,t-y,.193,plaster,M.STUCCO,31)
 if(!l)return
 for(let s of pair)q.box(s*.102,(y+t)/2,.093,.041,t-y,.057,cream,M.PLANK,29)
 q.box(0,y+.188,0,.24,.326,.252,cedar,M.STONE,31)
 q.box(0,y+.374,0,.265,.061,.271,cream,M.PLANK)
 q.box(0,t-.151,0,.282,.277,.271,cork,M.STUCCO)
 q.box(0,t-.258,0,.296,.076,.284,ivory,M.PLANK)
 q.box(0,t-.06,0,.373,.108,.369,cream,M.PLANK)
}
function attic(q,l,w,tip){
 // The lifted section across the eaves is a hipped vent.
 q.box(0,9.049,-1.46,w,1.618,2.982,cork,M.CLAP,31)
 q.box(0,9.133,.059,w-.341,.69,.102,cream,M.PLANK,31)
 q.front(0,9.132,.116,w-.487,.542,coal)
 if(l)for(let i=-3;i<=3;i++){
  q.box(0,9.132+i*.075,.133,w-.553,.037,.064,gray,M.METAL,29)
 }
 for(let s of pair)q.box(s*w*.167,9.125,.148,.102,.704,.071,cream,M.PLANK)
 hipped(q.sub(0,-1.873),w+.472,4.091,9.92,tip,shingle,ivory,l,.098)
}
function entrance(q,l){
 // Two dark glazed leaves behind the broad transom. Sconces and
 // the round accessible opener sit just under the balcony.
 q.box(0,1.439,.061,2.721,2.649,.186,cream,M.PLANK,31)
 q.box(0,1.413,.171,2.547,2.418,.081,frame,M.METAL,31)
 for(let s of pair){
  const p=q.sub(.618*s,.231)
  p.box(0,1.341,0,1.217,2.199,.064,cream,M.METAL,29)
  p.front(0,1.819,.038,1.102,1.091,0x5e6c70,M.WINDOW,[0,0,1,1])
  p.front(0,.727,.039,1.112,.747,0x506064,M.WINDOW,[0,0,1,1])
  if(l){
   p.box(-.501*s,1.211,.067,.067,.327,.082,gold,M.METAL,29)
   p.box(-.501*s,1.211,.136,.026,.266,.039,gray,M.CHROME)
   sconce(q,s*1.627,2.147,.064,l)
  }
 }
 q.box(0,2.531,.254,2.611,.218,.107,ivory,M.METAL)
 sign(q,0,2.53,.314,.472,.167,'330',teak,'Sans',653,5)
 q.flat(0,floor+.017,.613,2.471,.727,0x584331,M.FABRIC)
 if(!l)return
 q.box(1.612,1.266,.109,.172,.372,.139,frame,M.METAL)
 q.disk(1.612,1.249,.182,.063,.063,0x4d6486,M.METAL,9)
 q.box(-1.612,1.375,.104,.242,.531,.116,coal,M.METAL)
 for(let j=0;j<4;j++)for(let i=-1;i<=1;i++)q.box(-1.612+.053*i,1.401-.049*j,.171,.031,.029,.024,gray,M.METAL)
}

function bow(q,l,w,y,k){
 // The third floor steps out on a shallow segment. Post spacing
 // follows the curve so the rails have continuous returns.
 const count=l?10:4,H=.903
 function point(t){return [(t-.5)*w,.347+2.392*t*(1-t)]}
 for(let j=0;j<count;j++){
  const [a,b]=point(j/count),[A,B]=point((j+1)/count)
  const p=q.sub((a+A)*.5,(b+B)*.5,Math.atan2(B-b,A-a),y)
  const d=Math.hypot(A-a,B-b)
  q.b.quad(q.p(a,y,b),q.p(A,y,B),q.p(A,y,0),q.p(a,y,0),stoop,M.STONE)
  q.b.quad(q.p(a,y-.267,0),q.p(A,y-.267,0),q.p(A,y-.267,B),q.p(a,y-.267,b),plaster,M.STUCCO)
  p.front(0,-.142,.004,d+.008,.283,cream,M.PLANK)
  p.front(0,-.051,.016,d+.009,.062,ivory,M.PLANK)
  p.box(0,H,.01,d+.016,.041,.103,ivory,M.PLANK)
  if(l){
   p.box(0,.084,.015,d,.063,.086,cream,M.PLANK)
   p.box(0,H-.071,.017,d,.044,.075,ivory,M.PLANK)
   const m=Math.round(d/.127)
   for(let i=0;i<m;i++)p.box(((i+.5)/m-.5)*d,H*.524,.004,.039,H-.084,.047,ivory,M.PLANK)
  }
 }
 for(let j=0;j<=4;j++){
  let [x,z]=point(j/4)
  q.box(x,y+.474,z,.091,.965,.087,cream,M.PLANK)
  q.box(x,y+.965,z,.14,.061,.141,ivory,M.PLANK)
 }
 for(let s of pair){
  let p=q.sub(w*.5*s,.171,h)
  p.box(0,y-.142,0,.362,.266,.078,cream,M.PLANK)
  if(l)spindles(p,0,0,y,.322,H,cream,l,false)
 }
 if(l===2){
  const R=rng(k)
  for(let s of pair)pots(q,s*(w*.5-.703),.346,R,l,.552,k%2?0xc54c37:0xffd696,y+.011)
 }
}
function hangingFlag(q,l){
 // A short pole mounted to the upper rail, fabric hanging in folds.
 q.pipe([0,3.858,.045],[0,5.574,.552],.022,frame,M.METAL,.019,7)
 q.ball(0,5.593,.559,.054,gold,M.METAL,.062,.054)
 if(!l)return
 const v=(x,y,d=0)=>q.p(.059*x+.077*Math.sin(15*x+.64*y)+d,5.52-.772*x-1.005*y,.532-.208*x+.247*y+.024*Math.sin(15*x+1.039*y))
 for(let j=0;j<13;j++){
  const x=j/13,X=(j+1)/13
  for(let i=0;i<5;i++){
   const y=i*.2,Y=y+.2
   const c=i<2&&j<7?0x304466:j%2?ivory:0xb3453c
   q.b.quad(v(x,Y),v(X,Y),v(X,y),v(x,y),c,M.FABRIC)
  }
 }
}
function everettPorch(f,l,g){
 const z=-270.578,p=f.sub(entry,z,pi)
 const columns=[225.825,228.772,231.421,234.209,237.169,239.929,242.676,245.375]
 if(g){
  for(let x of columns)g.rect(f,x,z,.334,.364,.031)
  for(let x of [234.236,237.136])g.rect(f,x,-269.445,.144,2.233,.034)
  g.rect(f,230.012,z,8.398,.32,.093)
  g.rect(f,241.288,z,8.184,.32,.092)
  return
 }
 const sn=columns[0],en=columns.at(-1),m=(sn+en)*.5,w=en-sn
 const q=f.sub(m,z,pi)
 q.box(0,deck-.127,-2.565,w+.369,.283,5.474,cork,M.STUCCO,63)
 q.box(0,deck-.119,.188,w+.446,.147,.155,cream,M.PLANK)
 q.box(0,deck-.248,.16,w+.253,.114,.085,cedar,M.PLANK)
 q.box(0,deck+.014,.193,w+.374,.059,.192,ivory,M.PLANK)
 q.flat(0,floor-.053,-1.511,w+.225,3.244,stoop,M.CONCRETE)
 for(let x of columns)support(f.sub(x,z,pi),l,.115,deck-.226)
 for(let [x,X]of [[sn,234.132],[237.242,en]]){
  const p=f.sub((x+X)*.5,z,pi)
  p.box(0,.398,0,X-x,.498,.235,cork,M.CLAP,31)
  p.box(0,.692,0,X-x+.051,.102,.268,cream,M.PLANK,31)
  p.box(0,.241,.129,X-x,.158,.115,cedar,M.STUCCO,29)
 }
 // The center opening in the low porch wall aligns with the path.
 for(let s of pair){
  const x=entry+1.451*s
  f.box(x,.399,z+1.479,.161,.578,2.972,cork,M.CLAP,31)
  f.box(x,.684,z+1.56,.241,.094,2.928,cream,M.PLANK)
 }
 const y=deck+.053
 for(let j=0;j+1<columns.length;j++){
  const L=columns[j],R=columns[j+1]
  if(l)spindles(f,(L+R)*.5,z-.058,y,R-L-.095,.956,ivory,l,false)
  else f.box((L+R)*.5,y+.958,z-.058,R-L,.076,.111,ivory,M.PLANK)
 }
 for(let x of columns){
  f.box(x,3.55,z-.038,.123,1.036,.129,cream,M.PLANK,31)
  if(l)f.box(x,4.079,z-.038,.18,.066,.181,ivory,M.PLANK)
 }
 railing(f.sub(sn,z+2.31,h),l,4.599,y,2)
 railing(f.sub(en,z+1.592,h),l,3.159,y,1)
 entrance(f.sub(entry,-267.408,pi),l)
 p.box(0,.158,-1.515,2.753,.136,3.109,stoop,M.CONCRETE)
 if(!l)return
 for(let x of [227.019,229.889,233.432,240.293,242.954,244.814]){
  const t=f.sub(x,z+.456,pi)
  const R=rng(x)
  t.box(0,3.313,0,.979,.471,.511,teak,M.PLANK)
  t.box(0,3.566,0,1.047,.067,.568,cedar,M.PLANK)
  const c=R.pick([0xba4d3e,0xf9f1cc,0xc27b91])
  for(let i=-1;i<=1;i++)bush(t,i*.278,3.536,0,.206,R.b(.236,.493),0x586636,R,l,c)
 }
 hangingFlag(f.sub(239.953,z-.139,pi),l)
 canopy(f.sub(236.46,-268.996,0,deck+.024),1.34,2.225,0x675447,l,false)
 const u=f.sub(232.743,z,pi-.819)
 u.pole(0,0,3.592,.87,.024,frame,M.METAL)
 u.ball(0,4.612,0,.288,0x85817b,M.METAL,.327,.068)
 u.pipe([0,4.508,.028],[0,4.524,.261],.014,coal,M.METAL)
 u.ball(0,4.514,.249,.042,coal,M.METAL)
}
function north(f,l){
 const z=-267.408
 // West two-storey wing. Its upper wall is two metres behind the
 // ground-floor line. The change of depth is visible from the drive.
 for(let x of [227.731,231.201,239.679,243.443,247.996])window330(f.sub(x,z,pi),l,1.676,x>245?2.803:2.597,3,x+328,1.67)
 for(let x of [228.682,231.497])window330(f.sub(x,-265.291,pi),l,4.357,2.007,2,x+324)
 for(let x of [235.952,239.241,242.342,245.363,248.476]){
  let q=f.sub(x,z,pi)
  if(x>238&&x<246)deckDoors(q,l,deck+.054,x)
  else window330(q,l,4.449,2.014,2,x+219)
  if(x===242.342)deckDoors(q,l,third,x+331)
  else window330(q,l,7.227,1.907,2,x+613)
 }
 let p=f.sub(242.242,z,pi)
 bow(p,l,5.41,third,149)
 attic(f.sub(242.193,-267.23,pi),l,4.195,10.942)
 for(let x of [234.491,249.954])downspout(f.sub(x,z,pi),0,.092,eave,cream,l,.302)
}

function mass(f,x,z,X,Z,t,y=.097,c=plaster){
 skin(f,.5*(x+X),.5*(z+Z),X-x,Z-z,y,t,c,M.STUCCO)
}
function wings(f){
 mass(f,234.228,-267.408,250.214,-235.824,eave-.119)
 mass(f,226.378,-267.408,234.227,-248.554,2.863)
 mass(f,226.817,-265.291,234.282,-248.923,5.741,2.826)
 mass(f,229.067,-248.569,234.314,-243.107,5.807)
 mass(f,237.952,-235.842,246.537,-231.41,8.297)
 mass(f,216.324,-231.437,250.221,-215.542,8.248)
}
function roofscape(f,l){
 const c=shingle,t=cream
 ridgeHip(f.sub(242.233,-268.34,pi),17.601,33.183,8.778,eave,11.827,c,t,l)
 f.box(242.238,8.313,-251.77,17.567,.194,33.178,cream,M.PLANK)
 // Link between the long north hip and the east-west roof.
 hipped(f.sub(242.241,-233.833),9.83,20.7,8.33,10.151,c,t,l,.344)
 // West extension falls another storey toward the parking row.
 hipped(f.sub(231.671,-256.825),11.274,18.297,5.822,8.026,shingle,t,l,.533)
 f.beam([224.994,4.742,-253.642],[228.462,6.173,-253.642],.136,10.213,c,M.ROOF)
 f.box(225.048,4.691,-253.647,.127,.152,10.281,cream,M.PLANK)
 f.box(226.323,4.751,-253.644,2.343,.099,10.178,cream,M.PLANK)
 for(let s of pair)f.beam([225,4.687,-253.642+s*5.107],[228.46,6.116,-253.642+s*5.107],.146,.119,cream,M.PLANK)
 f.box(230.946,5.88,-245.632,5.479,.198,5.935,c,M.ROOF)
 f.box(230.951,5.769,-245.624,5.583,.146,5.979,t,M.PLANK)
 // Parallel peaks, with lower ridge in between above the south wing.
 ridgeHip(f.sub(251.086,-223.569,-h),17.724,35.741,8.832,8.412,11.158,c,t,l)
 for(let x of [224.46,242.189]){
  hipped(f.sub(x,-223.541),17.352,17.536,8.379,11.814,0x685f51,t,l,.063)
  attic(f.sub(x,-215.361),l,4.139,10.917)
 }
 attic(f.sub(224.426,-231.742,pi),l,4.125,10.849)
 attic(f.sub(249.572,-255.001,-h),l,4.024,10.931)
 attic(f.sub(249.976,-243.91,-h),l,3.821,10.863)
 if(!l)return
 for(let [x,z,Y]of [[230.646,-254.74,7.91],[243.372,-223.884,11.59],[224.691,-221.027,10.79],[239.461,-257.146,10.883],[239.404,-248.926,10.866],[225.707,-226.663,10.67]]){
  f.pole(x,z,Y-.773,1.141,.111,gray,M.METAL,.106,8)
  f.pole(x,z,Y+.284,.137,.168,frame,M.METAL,.119,8)
  f.pole(x,z,Y+.421,.073,.207,gray,M.METAL,.222,8)
 }
}
function wingWindows(f,l){
 // The bays facing the city lot step out under the two dormers.
 for(let [z,a]of [[-215.542,0],[-231.437,pi]]){
  const back=z>-230
  const end=back?249.218:237.827,w=end-216.412
  sideBand(f.sub(end-w*.5,z,a),w,l)
  let list=[218.24,221.295,224.437,227.519,230.704,233.738,236.34]
  if(back)list.push(239.21,242.22,245.346,248.487)
  for(let x of list){
   const q=f.sub(x,z,a),key=x+z*1.117
   const top=x===224.437||x===242.22
   window330(q,l,1.66,1.937,2,key)
   if(top){
    deckDoors(q,l,deck,key+211)
    deckDoors(q,l,third,key+711)
    balcony(q,l,4.389,1.139,deck,key<0?1:2)
    bow(q,l,5.121,third,key)
   }else for(let i=0;i<2;i++)window330(q,l,4.431+2.761*i,2.043,2,key+i+3)
  }
 }
 storyRow(f.sub(216.324,-223.4895,h),l,15.851,4,502)
 storyRow(f.sub(250.221,-223.4895,-h),l,15.817,4,149)
 storyRow(f.sub(250.214,-251.616,-h),l,31.492,9,333)
 for(let z of [-255.228,-244.033]){
  const p=f.sub(250.214,z,-h)
  for(let y of [deck,third])balcony(p,l,4.373,1.258,y,Math.round(y)+282)
 }
 const west=f.sub(234.228,-239.515,h)
 for(let x of [-1.687,1.627])for(let y of [1.609,4.351,7.114])window330(west.sub(x,0),l,y,2.032,2,x+y)
 for(let z of [-264.161,-260.271,-256.63,-252.869,-249.234,-245.711])window330(f.sub(234.228,z,h),l,7.154,1.82,2,z)
 for(let x of [237.952,246.537]){
  const q=f.sub(x,-233.599,x<240?h:-h)
  for(let y of [1.732,4.454,7.205])window330(q,l,y,1.79,2,x+y)
 }
 for(let x of [235.921,248.363])for(let y of [1.684,4.43,7.043])window330(f.sub(x,-235.824),l,y,1.705,2,x+y)
 for(let x of [230.535,232.887])for(let y of [1.646,4.353])window330(f.sub(x,-243.107),l,y,1.532,2,x+y)
}
function parkingWall(f,l){
 const base=f.sub(226.378,-258.002,h)
 sideBand(base,18.831,l,2.79)
 for(let z of [-265.252,-261.431,-257.501,-253.482,-250.556]){
  const first=f.sub(226.378,z,h),second=f.sub(226.817,z+.151,h)
  window330(first,l,1.58,z>-252?1.67:2.663,z>-252?2:3,z,1.481)
  if(z<-265)continue
  if(z<-258.6||z>-253.9)window330(second,l,4.352,2.009,2,z+357)
  else window330(second,l,3.967,2.119,2,z+388,1.129)
 }
 for(let z of [-260.421,-253.361])downspout(f.sub(226.817,z,h),0,.537,5.553,cream,l,.233)
 for(let y of [1.667,4.311])window330(f.sub(229.067,-245.837,h),l,y,2.9,3,y+81)
}
export function everett330(b,r,l,g){
 const f=new Frame(b)
 everettPorch(f,l,g)
 everettYards(f,l,g)
 if(g)return
 wings(f)
 roofscape(f,l)
 north(f,l)
 parkingWall(f,l)
 wingWindows(f,l)
}
