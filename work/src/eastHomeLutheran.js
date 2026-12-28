// First Lutheran Church. The street frontage turns 0.46 degrees with
// the recorded wall. The bell chamber is open behind paired arches.
// The paving, three steps of the roof and the garden follow Homer.
import {clippedBed} from './understory.js'
import {Frame} from './mesh.js'
import {M,pi,cos,sin,rng,round,min,max,tint} from './palette.js'
import {sign} from './atlas.js'
import {profile,skirt} from './carpentry.js'
import {hipped} from './woodwork.js'
import {vault,letters,grille} from './eastMasonry.js'
import {pair,skin,border,pave} from './eastHomeParts.js'
import {bench} from './props.js'
import {bush,tuft,pots,gardenTree} from './garden.js'
import {cooler,slider} from './eastHomeModern.js'

const stucco=0xf3e9d5,edge=0xf8eddb,shadow=0xcbb99f,cream=0xeee1bc
const clay=0x9a5236,terra=0xb35b3a,umber=0x563520,brown=0x76472d
const steel=0x34332e,copper=0x6c4c2d,gold=0xb88742,amber=0x9c8562
const h=pi*.5,center=.036,step=1.679,landing=1.225
function glass(q,l,w,b,t,n,j,shade=false){
 // Narrow leaded lights in deep bronze frames.
 const y=(b+t)*.5,H=t-b,R=rng(q.x*13.112+q.z)
 q.front(0,y,.013,w+.115,H+.097,0x382d25,M.PLANK)
 q.front(0,y,.027,w,H,shade?0x837e6f:0xa69474,M.WINDOW,[0,0,1,1])
 for(let s of pair){
  q.box(s*(w*.5+.031),y,.057,.073,H+.142,.168,umber,M.PLANK,29)
  q.box(0,y+H*.5*s,.057,w+.167,.081,.176,umber,M.PLANK,29)
 }
 q.box(0,b-.089,.079,w+.245,.096,.242,stucco,M.STONE,29)
 if(!l)return
 for(let i=1;i<n;i++)q.box((i/n-.5)*w,y,.092,.023,H,.049,copper,M.METAL,29)
 for(let i=1;i<j;i++)q.box(0,b+i*H/j,.095,w,i===4?.06:.024,.048,copper,M.METAL,29)
 if(l<2)return
 for(let k=0;k<j;k++)for(let i=0;i<n;i++){
  if(R()<.397)q.front(((i+.5)/n-.5)*w,b+(k+.5)*H/j,.041,w/n-.025,H/j-.025,tint(amber,R.b(.698,1.137)),M.WINDOW,[i/n,k/j,(i+1)/n,(k+1)/j])
 }
}
function oculus(q,l){
 // The circle sits over a shallow square cutout, visible at its corners.
 const y=6.192
 q.front(0,y,.024,1.049,1.092,0x36291e)
 q.disk(0,y,.037,.682,.679,0x493b31,M.GLASS,l?24:14)
 q.ring(0,y,.082,.687,.684,.044,shadow,M.STUCCO,l?26:14,0,pi*2)
 if(!l)return
 for(let k=-4;k<=4;k++){
  let x=k*.146,a=Math.sqrt(.686*.686-x*x)
  q.box(x,y,.078,.037,2*max(.535,a),.068,steel,M.METAL,29)
 }
 for(let k=-2;k<=2;k++){
  let z=k*.201,a=Math.sqrt(.686*.686-z*z)
  q.box(0,y+z,.063,2*a,.021,.046,steel,M.METAL,29)
 }
}
function juliet(q,l){
 // Thin half-oval grating and bent brackets below the bell windows.
 const x=.973,z=.418,n=l?15:7
 const p=(i,y)=>[x*cos(i*pi/n),y,.059+z*sin(i*pi/n)]
 for(let k of [8.287,9.11])for(let j=0;j<n;j++)q.pipe(p(j,k),p(j+1,k),k<9?.026:.022,steel,M.METAL,.023,5,false)
 q.box(0,8.287,.042,1.984,.066,.066,steel,M.METAL)
 for(let j=0;j<=n;j++){
  let [u,,v]=p(j,8.287)
  q.box(u,8.691,v,.021,.849,.023,steel,M.METAL)
  if(l&&v>.13)q.box(u,8.279,v*.5,.026,.037,v,steel,M.METAL)
 }
 if(!l)return
 for(let s of pair){
  q.box(s*.681,8.057,.048,.059,.553,.065,steel,M.METAL)
  q.pipe([s*.681,7.853,.064],[s*.681,8.267,.397],.023,steel,M.METAL,.018,5,false)
  q.sub(s*.681,.158,h).ring(0,8.139,0,.079,.104,.022,steel,M.METAL,7,.328,6.191)
 }
}
function tower(f,l){
 const q=f.sub(-4.133,-1.528),w=3.014,z=1.507
 skin(q,0,0,w,w,.093,8.337,stucco,M.STUCCO)
 skin(q,0,0,w,w,10.943,11.368,stucco,M.STUCCO)
 for(let i=0;i<4;i++){
  const p=q.sub(0,0,i*h).sub(0,z)
  for(let s of pair){
   const x=s*.442
   vault(p,l,x,.764,8.341,10.324,.446,10.946,.244,stucco,M.STUCCO,edge,.046)
   p.box(1.159*s,9.635,-.126,.696,2.637,.254,stucco,M.STUCCO)
   p.box(.831*s,9.199,-.076,.078,1.996,.164,edge,M.STUCCO)
   p.box(.872*s,10.286,-.103,.191,.135,.329,edge,M.STUCCO)
  }
  p.box(0,10.671,-.12,.125,.657,.245,stucco,M.STUCCO)
  p.pole(0,-.111,8.305,1.935,.103,edge,M.STONE,.089,9)
  p.box(0,8.447,-.113,.233,.194,.241,stucco,M.STUCCO)
  p.pole(0,-.113,10.112,.114,.099,edge,M.STONE,.154,9)
  p.box(0,10.271,-.103,.284,.137,.302,edge,M.STUCCO)
  p.box(0,11.305,.015,w+.048,.154,.193,edge,M.STUCCO)
  if(i===0||i===1)juliet(p,l)
  if(i===0||i===1){
   for(let r=0;r<5;r++)for(let j=-1;j<=1;j++){
    p.front(j*.194,5.626+r*.222,.013,.109,.153,0x514535)
    if(l)p.box(j*.194,5.545+r*.222,.034,.147,.037,.092,shadow,M.STUCCO,29)
   }
   if(i===1)glass(p,l,.803,1.798,3.238,3,4)
  }
 }
 // Bronze skirt and crown hanging in the dark central chamber.
 q.box(0,10.462,0,2.971,.222,.283,umber,M.PLANK)
 q.pole(0,0,9.971,.308,.213,0x806446,M.METAL,.105,10)
 q.pole(0,0,9.532,.46,.307,0x947546,M.METAL,.211,11)
 q.pole(0,0,9.379,.158,.462,0x876b43,M.METAL,.304,12)
 q.ball(0,9.265,0,.077,steel,M.METAL,.132,.081,7)
 hipped(q,3.237,3.243,11.412,12.284,clay,cream,l,.122,M.TILE)
 for(let s of pair)for(let t of pair){
  q.pipe([1.633*s,11.435,1.633*t],[0,12.348,0],.086,tint(clay,1.291),M.TILE,.069,6)
 }
 q.pole(0,0,12.272,1.214,.044,steel,M.METAL,.041,7)
 q.box(0,13.262,0,.806,.079,.091,steel,M.METAL)
 q.ball(0,12.319,0,.143,0x805a38,M.METAL,.138,.132,8)
 glass(q.sub(.439,z+.014),l,.684,1.952,3.068,3,4)
 letters(q,1.216,2.573,z+.072,.519,.246,'600',0x372b21,'Sans',706,1.3)
}
function nave(f,l){
 const q=f.sub(0,-1.868),w=10.969,d=22.887
 skin(q,-.026,-d/2,w,d,.068,6.048,stucco,M.STUCCO)
 const eaves=[[-5.474,6.061],[.036,8.336],[5.591,6.529]]
 profile(q,eaves,d,0x98634e,stucco,cream,l,M.STUCCO,M.TILE,.157)
 oculus(q,l)
 // Repeated courses of light, weathered mission tile. The two long
 // eaves are at different heights. The ridge sits over the round window.
 const R=rng(600)
 for(let s of pair){
  let [u,y]=eaves[s>0?2:0]
  q.box(u-s*.086,y-.238,-d*.5,.263,.279,d+.222,edge,M.STUCCO)
  q.box(u-s*.101,y-.435,-d*.5,.193,.122,d+.166,stucco,M.STUCCO)
  q.box(u-s*.101,y-.061,-d*.5,.301,.087,d+.482,clay,M.TILE)
  if(l){
   const n=round(d/.193)
   for(let j=0;j<n;j++){
    let v=.098-(j+.5)*(d+.223)/n,c=tint(clay,R.b(.826,1.277))
    q.pipe([u+s*.067,y+.025,v],[u-s*.41,y+.183,v],.067,c,M.TILE,.046,6,false)
    if(l===2)q.pipe([u+s*.07,y+.012,v],[u+s*.081,y+.012,v],.046,0x513225,M.PLA,.043,6)
   }
   for(let j=0;j<15;j++){
    let t=j/15
    let x=u*(1-t)+.036*t,k=y*(1-t)+8.336*t
    q.pipe([x+s*.011,k+.075,.201],[x-u*.07,k+(8.336-y)*.072+.069,.204],.068,tint(clay,R.b(.91,1.34)),M.TILE,.06,6)
   }
  }
  const side=q.sub(s*(w*.5)-.026,-d*.5,-s*h)
  for(let x of [-8.321,-5.115,-1.901,1.314,4.547,7.74]){
   glass(side.sub(x,.006),l,.884,2.132,5.502,4,9)
   if(l)grille(side,x,.623,.034,.457,.342,0x755f47,1)
  }
  for(let x of [-10.379,-3.584,3.695,10.147]){
   side.pole(x,.064,.111,y-.406,.052,shadow,M.METAL,.046,7)
   if(l)for(let k=1;k<5;k++)side.box(x,k*1.082,.083,.126,.034,.157,edge,M.METAL)
  }
 }
 const rear=q.sub(0,-d,pi)
 glass(rear,l,1.267,2.575,5.528,4,8)
 for(let x of [-3.867,3.867])glass(rear.sub(x,.028),l,.689,2.062,3.761,3,5)
}
function flag(p,l,k){
 // Small green church-year pennants and the multicolored corner flag.
 p.pipe([0,0,0],[0,.339,.813],.014,0x856748,M.METAL,.015,6)
 p.ball(0,.341,.812,.026,gold,M.METAL,.034,.024,6)
 const v=(u,t,d=0)=>p.p(.084*t+.089*t*sin(k*.553+u*6.12)+d,.286*u-.465*t,.082+.698*u-.057*t+.031*t*cos(u*7.832))
 const colors=[0xc65a44,0xd78535,0xffdb6c,0x619652,0x3e6380,0x845a81]
 const n=l?7:4
 for(let i=0;i<n;i++)for(let j=0;j<6;j++){
  const x=i/n,X=(i+1)/n,y=j/6,Y=(j+1)/6,c=k===3?colors[j]:k===2&&i===1?0xeed99c:0x529461
  p.b.quad(v(x,Y),v(X,Y),v(X,y),v(x,y),c,M.FABRIC)
 }
}
function doors(q,l){
 for(let j=-1;j<=1;j++){
  const p=q.sub(j*step+center,-1.788)
  p.box(0,2.456,.056,1.381,2.483,.162,0x503421,M.PLANK,31)
  p.front(0,3.572,.142,1.285,.244,0x61472b,M.WINDOW,[0,0,1,1])
  for(let s of pair){
   let x=.319*s
   p.box(x,2.338,.14,.616,2.196,.098,brown,M.PLANK,31)
   if(!l)continue
   p.box(x,2.341,.206,.474,2.027,.056,umber,M.PLANK,31)
   for(let y of [1.792,2.877]){
    p.box(x,y,.232,.412,.921,.042,brown,M.PLANK,29)
    if(l>1)for(let t of [-1,0,1])p.front(x+t*.104,y,.258,.008,.907,0x473422)
   }
   p.box(.059*s,2.227,.237,.08,.283,.054,0x392b23,M.METAL)
   p.pole(.057*s,.328,2.099,.206,.014,gold,M.METAL,.016,7)
  }
  if(l)p.pole(0,.914,3.946,.116,.159,0xe9d099,M.GLOW,.197,10)
 }
}
function steps(q,l){
 // Seven clay treads. Both interior rails continue to the landing.
 const run=.317,H=(landing-.142)/7
 for(let j=0;j<7;j++){
  let y=landing-j*H,v=(j+.5)*run
  q.box(center,(y+.126)/2,v,5.283,y-.126,run+.004,0x9b462f,M.BRICK,31)
  q.box(center,y-.029,v+.011,5.307,.061,run+.022,tint(terra,j%3===1?.984:1.053),M.TILE)
  if(l>1)for(let k=-7;k<=7;k++)q.flat(center+k*.336,y+.004,v,.013,run-.005,0xdeb596)
 }
 for(let u of [-1.5,-.5,.5,1.5]){
  let x=u*step+center
  const a=[x,2.104,-.084],b=[x,1.153,2.171],n=l?8:4
  q.pipe(a,b,.023,steel,M.METAL,.025,6)
  for(let i=0;i<=n;i++){
   const t=i/n,z=a[2]*(1-t)+b[2]*t,y=a[1]*(1-t)+b[1]*t
   q.pole(x,z,y-1.084,1.109,i===0||i===n?.025:.015,steel,M.METAL,undefined,6)
  }
  if(l)for(let j of [0,1])q.pole(x,j===0?-.052:2.077,j===0?landing-.006:.282,.077,.059,steel,M.METAL,.064,7)
 }
}
function porch(q,l){
 const Q=q.sub(center,0),R=rng(6000)
 q.box(1.443,.667,-.964,8.078,1.104,2.114,stucco,M.STUCCO,31)
 q.flat(center,landing,-.841,5.847,1.676,terra,M.TILE)
 q.box(1.447,4.171,-.873,8.043,.198,1.914,edge,M.STUCCO)
 for(let j=-1;j<=1;j++)vault(Q,l,j*step,1.472,landing+.001,3.143,.783,4.084,.244,stucco,M.STUCCO,edge,.04)
 for(let s of pair){
  const u=.5*s*step
  Q.box(u,3.636,-.113,.214,.987,.243,stucco,M.STUCCO)
  Q.pole(u,-.12,landing,1.857,.106,stucco,M.STONE,.094,9)
  Q.box(u,1.298,-.118,.269,.176,.287,edge,M.STONE)
  Q.pole(u,-.119,1.385,.086,.152,shadow,M.STONE,.102,10)
  Q.pole(u,-.116,3.005,.096,.115,edge,M.STONE,.152,10)
  Q.box(u,3.116,-.091,.297,.093,.313,edge,M.STONE)
 }
 Q.box(3.941,2.093,-.937,3.065,4.017,1.928,stucco,M.STUCCO,31)
 Q.box(-2.517,2.093,-.936,.214,4.026,1.892,stucco,M.STUCCO,31)
 Q.box(2.416,3.146,-.035,.184,.126,.281,edge,M.STONE)
 glass(Q.sub(3.712,.054),l,.871,1.968,3.121,3,4)
 Q.box(2.681,2.093,.081,.227,4.017,.147,edge,M.STUCCO)
 // Low tiles roll over a projecting edge above the arches.
 const v=q.sub(1.459,0)
 skirt(v,0,8.176,4.168,.189,-1.97,.845,clay,cream,l,M.TILE)
 for(let s of pair){
  v.b.tri(v.p(s*4.028,4.124,.066),v.p(s*4.028,4.124,-1.971),v.p(s*4.028,5.018,-1.971),stucco,M.STUCCO,[s*v.u,0,s*v.v])
 }
 if(l){
  for(let j=0;j<43;j++){
   let x=(j-21)*.19
   v.pipe([x,4.206,.221],[x,5.078,-1.954],.069,tint(clay,R.b(.869,1.327)),M.TILE,.053,6)
   v.pipe([x,4.182,.224],[x,4.183,.242],.047,0x553832,M.PLA,.047,6)
   if(l===2)for(let i=1;i<6;i++){
    let y=4.211+i*.143,z=.217-.36*i
    v.pipe([x,y,z],[x,y+.031,z-.068],.074,tint(terra,R.b(.812,1.215)),M.TILE,.069,6,false)
   }
  }
  q.pole(4.702,.154,.166,3.934,.061,shadow,M.METAL,.061,7)
  for(let i=0;i<5;i++)q.box(4.699,.427+i*.817,.16,.153,.038,.136,edge,M.METAL)
 }
 for(let j=-1;j<=2;j++)flag(Q.sub(j*step-.839,.061,0,j===-1?3.263:3.713),l,j+1)
 doors(q,l)
 steps(q,l)
}

function board(q,l){
 const frame=0x584632,green=0x2e7560
 q.box(0,1.276,0,.991,1.407,.124,frame,M.PLANK)
 q.front(0,1.248,.067,.833,1.241,0x293532)
 q.front(0,1.249,.073,.758,1.168,0xe8dfbb,M.PLA)
 q.front(0,1.242,.078,.687,1.078,0xe9ebe3,M.PLA)
 q.box(0,2.141,0,1.181,.319,.171,frame,M.PLANK)
 q.front(0,2.148,.092,1.013,.239,0xe2cd98,M.PLA)
 q.b.tri(q.p(-.643,2.256,.096),q.p(.643,2.256,.096),q.p(0,2.414,.096),frame,M.PLANK)
 sign(q,0,2.191,.097,.927,.102,'First Lutheran Church',0x433b26,'Fraunces',691,.1)
 sign(q,0,2.084,.097,.517,.069,'Palo Alto',0x473926,'Sans',621,2.1)
 q.disk(0,1.478,.084,.236,.233,green,M.PLA,15)
 q.front(0,1.516,.091,.039,.237,0xfff2cf)
 q.front(0,1.562,.092,.143,.035,0xfff2cf)
 q.front(0,.961,.081,.681,.265,0xa6463b)
 for(let s of pair){
  q.box(.547*s,1.175,.002,.104,2.153,.131,frame,M.PLANK,31)
  q.beam([0,2.426,0],[.641*s,2.253,0],.068,.273,0x776653,M.METAL)
 }
 if(l){
  sign(q,0,1.149,.084,.546,.086,'Welcome',0x314556,'Fraunces',622,1.3)
  for(let j=0;j<3;j++)q.front(0,1.031-.058*j,.089,j===1?.339:.452,.011,0xffe7bd)
  q.box(.529,1.232,.083,.029,.118,.038,0x85734d,M.METAL)
 }
}
function hedge(f,l,w,d,t,seed,color=0x3f562a){
 // A sequence of tightly clipped rectangular laurels with rounded crowns.
 if(f.b.growth)return clippedBed(f,0,0,w,t,color,l,d,seed,.144)
 const R=rng(seed)
 f.box(0,.14+t*.442,0,w*.961,t*.832,d*.981,tint(color,.807),M.MOSS,31)
 f.box(0,.14+t*.888,0,w*.891,t*.152,d*.908,tint(color,1.052),M.MOSS,31)
 if(!l)return
 const rows=round(t/.638)+1,n=max(2,round(w/.626))
 for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
  let x=((i+.5)/n-.5)*w,y=.187+j*t/rows
  for(let s of pair){
   bush(f,x,y,.332*d*s,min(.526,w/n*.786),t/rows*1.188,tint(color,R.b(.782,1.232)),R,1)
  }
 }
}
function playhouse(q,l){
 const shell=0xe4bd74,teal=0x43878d,soft=0x43764a
 q.box(0,.766,0,1.369,1.24,1.191,shell,M.CLAP,31)
 profile(q.sub(0,.592),[[-.785,1.358],[0,1.762],[.785,1.358]],1.189,teal,shell,teal,l,M.CLAP,M.PLANK,.103)
 for(let i=0;i<4;i++){
  const p=q.sub(0,0,i*h).sub(0,(i%2?.686:.599))
  let front=i===3,w=front?.552:.411,H=front?1.031:.564
  p.arch(0,front?.154:.622,.022,w,H,front?0x3b4135:soft,M.PLA,9)
  if(l){
   p.box(0,front?.571:.809,.024,.027,front?.587:.499,.039,teal,M.PLA)
   if(!front)p.box(0,.849,.045,.418,.038,.051,teal,M.PLA)
  }
 }
}
function slide(q,l){
 const blue=0x315068,yellow=0xf1b52e
 q.box(0,1.647,0,1.247,.146,1.221,brown,M.PLANK)
 for(let s of pair){
  for(let r of pair)q.pole(s*.582,r*.564,.133,2.902,.038,blue,M.METAL,.043,7)
  q.box(s*.582,2.473,0,.076,.089,1.188,blue,M.METAL)
  if(l)for(let r=-3;r<=3;r++)q.box(s*.582,2.073,r*.129,.031,.746,.031,blue,M.METAL)
  q.pipe([s*.352,.14,-1.657],[s*.352,1.681,-.602],.033,blue,M.METAL,.037,6)
 }
 hipped(q,1.478,1.474,2.984,3.583,0x984b35,brown,l,.069,M.PLANK)
 for(let j=0;j<6;j++)q.box(0,.328+j*.226,-1.478+.156*j,.776,.045,.143,brown,M.PLANK)
 const pts=[[.569,1.704],[.873,1.639],[1.25,1.288],[1.694,.815],[2.098,.447],[2.414,.359],[2.613,.348]]
 for(let i=1;i<pts.length;i++){
  let [a,b]=pts[i-1],[c,d]=pts[i]
  q.beam([0,b,a],[0,d,c],.077,.739,yellow,M.PLA)
  for(let s of pair)q.beam([.331*s,b+.077,a],[.331*s,d+.078,c],.167,.071,yellow,M.PLA)
 }
}
function schoolyard(f,l,nav){
 const fence=f.sub(699.816,474.09)
 const play=f.sub(699.429,467.368,-.31)
 const chute=f.sub(704.457,470.252,2.724)
 if(nav){
  nav.rect(fence,0,0,14.884,.177,.044)
  nav.rect(f,692.378,469.216,.16,9.825,.042)
  nav.rect(f,693.875,464.363,3.126,.176,.046)
  nav.rect(play,0,0,1.398,1.221)
  nav.rect(chute,0,.47,1.305,4.343)
  nav.rect(f,706.381,467.084,1.699,1.145)
  return
 }
 f.flat(699.744,.138,469.129,14.749,9.772,0xaf8153,M.SOIL)
 f.flat(698.375,.144,468.649,9.041,7.351,0xa29972,M.GRASS)
 f.flat(704.178,.145,469.909,4.223,6.374,0xb9976e,M.GRAVEL)
 const west=f.sub(692.378,469.216,h)
 for(let [frame,w] of [[fence,14.803],[west,9.834],[f.sub(693.881,464.394,pi),3.083]]){
  frame.box(0,1.046,0,w,1.789,.147,0x9e8c71,M.STUCCO)
  frame.box(0,1.943,0,w+.062,.067,.193,0x7a6149,M.PLANK)
  if(l){
   let m=round(w/2.184)
   for(let j=0;j<=m;j++)frame.box(w*(j/m-.5),1.054,0,.141,1.881,.254,0x725742,M.PLANK)
  }
 }
 if(l)for(let j=0;j<6;j++){
  const q=west.sub(-1.331+j*.578,-.095,pi)
  q.front(0,1.459,0,.495,.495,0x79654b,M.PLANK)
  q.disk(0,1.458,.017,.161,.163,[0xbd6945,0x527879,0xbf8c38][j%3],M.PLA,8)
  for(let i=0;i<8;i++)q.front(.162*sin(i*pi/4),1.459+.162*cos(i*pi/4),.029,.062,.063,cream)
 }
 if(l)bench(f.sub(706.381,467.084,pi),1.629,l)
 playhouse(play,l)
 slide(chute,l)
}
function hall(f,l){
 // Hall and classrooms along the garden. Each roof has its own
 // parapet, sill datum and side setback.
 for(let [x,z,w,d,t] of [[711.714,456.294,10.791,12.623,5.625],[718.043,458.143,1.986,9.287,4.169],[712.378,464.732,13.218,4.527,6.64],[713.188,470.178,11.899,6.297,6.634]]){
  const q=f.sub(x,z)
  skin(q,0,0,w,d,.102,t,0xe4d8bf,M.STUCCO)
  q.flat(0,t+.023,0,w,d,0xdbd7c8,M.CONCRETE)
  for(let s of pair){
   q.box(s*w/2,t-.043,0,.126,.211,d+.251,cream,M.STUCCO)
   q.box(0,t-.046,s*d/2,w+.146,.193,.144,cream,M.STUCCO)
  }
 }
 const p=f.sub(711.725,449.849,pi-.008)
 p.box(0,5.387,.099,11.393,.615,.342,edge,M.STUCCO)
 p.box(0,5.795,.182,11.613,.196,.395,shadow,M.STUCCO)
 p.box(0,5.966,.125,11.747,.156,.452,cream,M.STUCCO)
 p.box(.416,1.466,.16,2.013,2.674,.353,brown,M.PLANK)
 for(let x of [-3.414,-1.872,2.574,4.051])glass(p.sub(x,.256),l,1.083,1.331,4.585,4,8)
 for(let s of pair){
  glass(p.sub(.421+s*.469,.364),l,.684,1.152,2.576,2,4)
  p.box(.419+s*1.168,2.576,.334,.193,4.977,.326,edge,M.STUCCO,29)
  p.box(.408+s*.102,1.18,.461,.029,.461,.066,copper,M.METAL)
 }
 p.box(.422,2.878,.721,2.873,.177,1.272,cream,M.STUCCO)
 glass(p.sub(.421,.137),l,1.74,3.115,4.432,4,3)
 const rear=f.sub(713.161,473.32,-.008)
 for(let u of [-4.222,-1.517,1.221,3.935])for(let k of [0,1])slider(rear,l,u,1.819+3.072*k,.122,1.775,1.546,2,0xf5e6ce,.43,0x9c9684)
 for(let i=0;i<4;i++)slider(f.sub(719.202,455.266+i*4.821,-h),l,0,2.297,.045,2.219,1.915,3,cream,.34)
 cooler(f.sub(711.788,464.673,0,6.667),l,1.111,1.221,.744)
}
function path(f,l){
 // A broad apron at the foot of the steps. The accessible path arcs
 // around the planted bed to the doorway in the lower hall.
 f.flat(700.653,.147,435.956,5.634,2.736,0xbcb094,M.CONCRETE)
 pave(f.sub(700.427,433.636),2.573,3.906,.155,0xc0b59e,M.CONCRETE,3)
 f.flat(695.041,.144,435.867,6.772,1.513,0xc9bcaa,M.CONCRETE)
 f.flat(709.753,.143,448.199,7.816,3.248,0xbeb39e,M.CONCRETE)
 let v=[700.84,433.134]
 for(let j=1;j<=16;j++){
  const a=j*h/16,r=[700.84+9.989*sin(a),441.586-8.452*cos(a)]
  const w=Math.hypot(r[0]-v[0],r[1]-v[1])
  const q=f.sub((v[0]+r[0])*.5,(v[1]+r[1])*.5,Math.atan2(r[1]-v[1],r[0]-v[0]))
  q.flat(0,.149+.001*(j%2),0,w+.172,1.681,0xc5b598,M.CONCRETE)
  q.box(0,.162,-.858,w+.035,.101,.093,0x908058,M.CONCRETE,31)
  v=r
 }
 f.flat(710.826,.147,444.11,1.684,5.292,0xc9baa4,M.CONCRETE)
 f.flat(710.848,.144,439.172,1.649,15.247,0xbeb09d,M.CONCRETE)
}
function garden(q,f,l,nav){
 const bulletin=f.sub(694.864,437.828,pi-.373)
 if(nav){
  nav.rect(q,center,1.041,5.306,2.465,.046)
  nav.rect(q,3.753,.966,1.988,1.878,.042)
  nav.rect(bulletin,0,0,1.226,.162,.053)
  nav.rect(f,694.178,439.486,1.047,1.735,.026)
  for(let i=0;i<6;i++)nav.rect(f,694.376,441.284+i*3.728,1.456,1.879,.021)
  nav.rect(f,712.666,445.231,1.078,2.18,.048)
  return
 }
 board(bulletin,l)
 hedge(q.sub(3.753,.973),l,2.027,1.793,2.512,60012,0x527034)
 hedge(f.sub(694.178,439.792,h),l,2.325,1.278,3.234,60013,0x32512b)
 for(let i=0;i<6;i++){
  const t=i===0?3.502:3.104-.092*(i%4)
  hedge(f.sub(694.376,441.284+i*3.728,h),l,1.934,1.321,t,60150+i,0x3a522d)
  if(l){
   let u=f.sub(694.038,442.497+i*3.728,h)
   u.pole(0,0,.139,.446,.036,steel,M.METAL,.031,6)
   u.pipe([0,.539,-.037],[0,.403,.143],.068,steel,M.METAL,.084,7)
  }
 }
 path(f,l)
 if(!l)return
 const p=f.sub(705.684,437.967,pi),R=rng(612)
 border(p,l,4.061,2.311,.68,0x699244,0xf47231,60018)
 for(let k=0;k<27;k++)tuft(p,R.b(-1.46,1.744),.148,R.b(.336,1.107),.643,R.b(.464,.819),R.pick([0x789340,0x668635,0x789036]),R)
 border(f.sub(713.646,442.052,h),l,7.82,3.409,1.118,0x55733a,0xe47840,60019)
 border(f.sub(708.407,444.296,h),l,4.359,2.463,.758,0x799844,0xe9947b,60020)
 gardenTree(f,714.416,438.589,4.544,2.751,0xa54c39,60182,l)
 gardenTree(f,708.792,440.857,3.843,1.451,0xb35a38,60183,l)
 bench(f.sub(712.666,445.231,h),2.071,l,0x8c6743,steel)
 pots(f,709.544,448.754,R,l,1.098,0xffbc5d)
 pots(f,713.058,448.791,R,l,1.132,0xc74c45)
}
export function lutheran(b,r,l,nav){
 const f=new Frame(b),q=f.sub(700.682,439.375,pi-.0081)
 garden(q,f,l,nav)
 schoolyard(f,l,nav)
 if(nav)return
 hall(f,l)
 nave(q,l)
 tower(q,l)
 porch(q,l)
}
