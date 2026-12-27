// The two tall west fronts at the old 1984 court. The stair lights are
// trapezoids. Their lower rail descends with the stair, while all six
// heads stay level. There are three panes and a half round above them.
import {M,tint,pi,rng,cos,sin,ceil,round} from './palette.js'
import {sign} from './atlas.js'
import {pair,skin,pave,border} from './eastHomeParts.js'
import {profile} from './carpentry.js'
import {slider,boxDoor} from './eastHomeModern.js'
import {sconce,downspout} from './woodwork.js'
import {parkKip} from './eastHomeKipling.js'
import {gardenTree,bush,tuft,pots} from './garden.js'

const h=pi/2,stucco=0xcfcdbc,stone=0xb6af9b,shade=0x68655a,soffit=0xc2b8a7,sand=0xbcaf9f
const white=0xf4f1e6,trim=0xede9df,black=0x343635,roof=0x625b54,lead=0x4c4948
const oak=0x7d6252,cedar=0x7e604a,ash=0xb3987f,mahogany=0x7c4733,steel=0x524c44
const glass=0x738188,blinds=0xbab6aa,cream=0xe8e2cf,brick=0xae5d40,mortar=0xba9376
const iron=0x584d40,accent=0x766552,stem=0x634038,soil=0x795540,ginger=0xa99374
const cork=0x6e5843,fir=0x3c5427,willow=0x435f32,fern=0x708047,straw=0x92813b
const lemon=0xb59a3c,leaf=0x5d753a,lime=0x9baa5d,plum=0x6d3138,brown=0x978268,rust=0x9d5742
export const condoCars=[
 [523.426,586.347,.042,1,0xb62e28,.148],
 [523.779,603.711,pi+.008,6,0xb0b4ae,.148]
]
export function fittedGarage(q,l,w=2.711,c=white,t=2.286){
 // Very flat, unglazed doors in the real photographs.
 q.box(0,.118+t*.5,.047,w+.176,t+.147,.124,0x676861,M.STUCCO)
 q.box(0,.127+t*.5,.113,w,t,.066,c,M.METAL)
 if(!l)return
 for(let s of pair)q.box(s*(w*.5+.088),.111+t*.5,.169,.118,t+.158,.091,trim,M.STUCCO)
 q.box(0,.168+t,.136,w+.317,.123,.159,trim,M.PLANK)
 q.box(0,.155,.138,w,.028,.061,0x706d61,M.METAL)
 for(let j=1;j<4;j++){
  let y=.126+t*j*.25
  q.front(0,y,.149,w-.019,.018,tint(c,.641),M.METAL)
  if(l===2)q.front(0,y+.017,.15,w-.018,.012,tint(c,1.093),M.METAL)
 }
}
function stairs(q,l,s){
 const r=q.sub(5.348*s,.087)
 for(let i=0;i<3;i++){
  const X=(i-1)*1.034*s,W=.846*s,x=X-W*.5,z=X+W*.5
  const H=5.447,B=4.319-i*.742,A=B-.631
  const point=(u,v)=>r.p(u,v,.026)
  r.b.quad(point(x,B),point(z,A),point(z,H),point(x,H),[0x758183,0x6c7777,0x646e73][i],M.WINDOW,[-r.v,0,r.u],[0,0,1,1])
  r.beam([x,B,.048],[z,A,.048],.088,.082,trim,M.METAL)
  r.box(X,H,.041,.927,.084,.081,trim,M.METAL)
  r.box(x,(B+H)*.5,.042,.086,H-B+.048,.064,trim,M.METAL)
  r.box(z,(A+H)*.5,.042,.083,H-A+.073,.074,trim,M.METAL)
  if(l){
   r.box(X,H-.069,.037,.776,.024,.046,shade,M.METAL)
   r.beam([x,B+.057,.038],[z,A+.057,.038],.034,.048,soffit,M.METAL)
   r.box(X,H+.05,.016,.962,.041,.114,white,M.STUCCO)
  }
 }
}
function tripartite(f,l,y,w,t,blind,arch=false){
 const n=3
 f.box(0,y,.028,w+.148,t+.141,.119,trim,M.METAL)
 f.front(0,y,.113,w,t,glass,M.WINDOW,[0,0,1,1])
 for(let i=0;i<n;i++){
  let x=w*((i+.5)/n-.5)
  if(l&&blind){
   let depth=Math.min(.956,blind+(i%2===0?.193:.061)),H=t*depth
   f.front(x,y+(t-H)*.5,.127,w/n-.086,H,blinds,M.BLINDS,[0,0,1,H*.779])
   if(l===2)for(let j=0,k=ceil(H/.109);j<k;j++)f.box(x,y+t*.5-(j+.5)*H/k,.144,w/n-.111,.017,.025,cream,M.PLANK)
  }
  if(i)f.box(x-w/(2*n),y,.133,.091,t,.061,white,M.METAL)
 }
 for(let s of pair){
  f.box(w*.5*s,y,.109,.069,t+.101,.104,white,M.METAL)
  f.box(0,y+t*.5*s,.108,w+.132,.077,.094,white,M.METAL)
 }
 if(arch){
  let y0=y+t*.5+.033,r=w/6
  f.arch(0,y0-.028,.107,r*2,.067+r,0x62727b,M.GLASS,14)
  f.ring(0,y0+.029,.126,r,r,.066,white,M.PLANK,14)
  if(l)f.ring(0,y0+.031,.115,r+.071,r+.071,.036,soffit,M.STUCCO,14)
  f.box(0,y0,.111,w/3+.052,.057,.125,trim,M.METAL)
 }
 if(l)f.box(0,y-t*.5-.068,.126,w+.21,.069,.156,trim,M.PLANK)
}
function projecting(q,l,x,w,lo,hi,reach,aux,blind){
 const f=q.sub(x,reach)
 skin(f,0,-reach*.501,w,reach+.049,lo,hi,stucco,M.STUCCO)
 f.box(0,lo-.051,-reach*.482,w,.117,reach+.052,soffit,M.STUCCO)
 profile(f,[[-w*.52,hi],[0,hi+.688*w*.52],[w*.52,hi]],reach+.283,roof,stucco,trim,l,M.STUCCO,M.ROOF,.143)
 if(!aux){
  tripartite(f,l,4.325,w-.594,1.653,blind)
  for(let j=0;j<5;j++){
   let u=(j*.25-.5)*(w-.214)
   f.box(u,lo-.156,-reach*.5,.137,.196,reach+.101,trim,M.PLANK)
   if(l)f.box(u,lo-.186,.059,.122,.095,.017,tint(cream,.697),M.PLANK)
  }
 }
 tripartite(f,l,7.779,w-.578,1.431,blind?.086:0,aux)
 if(l){
  let s=w*.517
  for(let k of pair){
   f.beam([s*k,hi-.221,.135],[0,hi+.668*s-.179,.136],.106,.207,white,M.STUCCO)
   f.beam([s*k,hi-.281,.087],[0,hi+.668*s-.24,.085],.042,.179,tint(soffit,.813),M.STUCCO)
  }
 }
}
function skylight(q,l,x,z,y,s){
 const f=q.sub(x,z,0,y)
 let p=(u,v,d)=>f.p(u,d+s*u*.646,v)
 let c=[[-.617,-.599],[.617,-.599],[.617,.606],[-.617,.606]]
 f.b.quad(...c.map(([a,b])=>p(a,b,.016)),0x566268,M.GLASS)
 if(!l)return
 for(let [u,v] of c){
  f.box(u,u*s*.646-.018,v,.066,.169,.076,lead,M.METAL)
 }
 for(let k of pair){
  f.beam([-.637,-s*.412+.047,.603*k],[.637,s*.412+.047,.603*k],.152,.09,lead,M.METAL)
  f.box(.609*k,k*s*.393+.046,.001,.082,.15,1.284,lead,M.METAL)
 }
}
function highPair(q,l,n,depth){
 skin(q,0,-depth*.5,15.831,depth,.093,7.957,stucco,M.STUCCO)
 profile(q,[[-8.254,7.793],[-4.039,10.55],[.004,7.991],[3.994,10.572],[8.276,7.751]],depth,roof,stucco,white,l,M.STUCCO,M.ROOF,.219)
 for(let s of pair){
  const address=n+(s>0?2:0)
  fittedGarage(q.sub(s*1.679,.018),l,2.934,trim)
  projecting(q,l,1.849*s,3.081,3.073,8.794,.759,false,address===909?.768:address===911?.112:address===903?.368:.652)
  projecting(q,l,6.358*s,2.869,6.084,8.679,.787,true,false)
  stairs(q,l,s)
  q.box(s*5.531,1.186,.048,1.797,2.183,.123,shade,M.STUCCO)
  boxDoor(q.sub(s*5.581,.066,0,.153),l,address>905?0x6a5744:0x4e5350,false)
  q.box(s*5.617,2.389,.311,2.078,.16,.637,stucco,M.STUCCO)
  q.box(s*5.632,2.476,.323,2.114,.056,.697,lead,M.METAL)
  q.front(s*4.971,1.493,.142,.18,1.317,glass,M.WINDOW,[0,0,1,1])
  q.box(s*4.64,1.273,.203,.159,2.314,.343,stucco,M.STUCCO)
  if(l){
   sign(q,s*6.634,1.709,.127,.309,.134,String(address),iron,'Sans',589,3)
   sconce(q,s*4.323,1.919,.094,l)
   let p=q.sub(s*5.615,.764)
   p.box(0,.165,0,1.964,.125,1.529,stone,M.CONCRETE)
   p.box(0,.24,.039,.946,.031,.483,ginger,M.FABRIC)
   pots(p,s*.773,-.01,rng(60312+address),l,.817,0x912d46,.231)
  }
  let p=q.sub(s*7.949,-depth*.5,-s*h)
  p.box(-.881,5.186,.253,1.256,6.673,.431,tint(stucco,1.074),M.STUCCO)
  p.box(-.873,8.551,.234,1.413,.134,.598,cream,M.STONE)
  p.box(-.871,8.687,.245,1.014,.182,.359,steel,M.METAL)
  p.box(-.872,8.799,.243,1.154,.079,.427,lead,M.METAL)
  for(let x of [-3.223,2.347]){
   slider(p,l,x,4.422,.038,x>0?1.948:1.135,1.453,2,trim,x>0?-.313:.413)
   slider(p,l,x,6.859,.038,x>0?1.692:1.046,1.244,2,trim,.264)
   slider(p,l,x,1.36,.036,1.342,1.259,2,trim,.921)
  }
  if(l)for(let x of [-3.91,3.894])downspout(p,x,.062,7.761,cream,l,.26)
  skylight(q,l,2.063*s,-depth*.779,9.334,s)
  skylight(q,l,5.579*s,-depth*.466,9.575,-s)
 }
 q.box(0,4.368,.11,.137,7.451,.212,tint(stucco,1.042),M.STUCCO)
 if(l){
  q.box(.015,1.836,.239,.112,.145,.06,lead,M.METAL)
  q.front(.016,1.837,.281,.066,.084,0x648979,M.GLOW)
  // Isolated switches beside each garage, and a coiled charging lead.
  for(let s of pair){
   let v=3.417*s
   q.box(v,1.23,.086,.116,.216,.119,soffit,M.PLANK)
   q.box(v,1.238,.178,.094,.186,.079,iron,M.METAL)
   if(l===2)for(let j=0;j<4;j++)q.box(v,1.188+j*.029,.223,.063,.008,.009,trim,M.METAL)
  }
  if(n===909){
   q.box(3.793,1.364,.129,.239,.393,.193,white,M.METAL)
   q.front(3.795,1.402,.238,.148,.157,black,M.GLASS)
   q.front(3.795,1.456,.242,.064,.013,0x77b898,M.GLOW)
   for(let j=0;j<3;j++)q.ring(3.8,1.025,.241+j*.013,.142+j*.018,.314,.024,black,M.METAL,24,0,2*pi)
  }
 }
}
// A slight arch is sawn through both leaves of the gate. Rails and
// stiles are proud of the tongue-and-groove backing on the street side.
export function cedarGate(q,l,w,H=1.259,c=cedar,gate=false,feet=1.641){
 const n=gate?2:Math.max(1,round(w/feet)),T=H+.119
 const R=rng(w*813+H*941)
 function top(x){return T+(gate?.314*(1-(x*2/w)**2):0)}
 for(let j=0;j<=n;j++){
  let x=(j/n-.5)*w,y=top(x)
  q.box(x,y*.5+.05,0,.122,y-.025,.129,tint(c,1.149),M.PLANK)
  if(l)q.box(x,y+.032,0,.142,.067,.144,tint(ash,.874),M.PLANK)
 }
 for(let j=0;j<n;j++){
  let u=w*(j/n-.5),m=round(w/n/.129),d=(w/n-.095)/m
  let middle=u+w/(2*n)
  if(l){
   for(let i=0;i<m;i++){
    let x=u+.051+(i+.5)*d,y=top(x)
    q.box(x,(y+.184)*.5,.039,d-.006,y-.179,.034,tint(c,R.b(.733,1.164)),M.PLANK)
   }
   q.box(middle,.284,.111,w/n-.062,.129,.052,tint(c,1.183),M.PLANK)
   q.box(middle,.657,.085,w/n-.077,.037,.039,tint(c,.77),M.PLANK)
  }else q.box(middle,(T+.138)*.5,.04,w/n,T-.124,.052,c,M.PLANK)
  let k=gate?4:1
  for(let i=0;i<k;i++){
   let x=u+i*w/(n*k),z=x+w/(n*k)
   q.beam([x,top(x)-.047,.112],[z,top(z)-.047,.112],.081,.129,tint(c,1.148),M.PLANK)
  }
  if(gate){
   q.box(middle,.659,.134,w/n-.082,.089,.044,tint(c,1.105),M.PLANK)
   q.box(middle,.233,.143,w/n-.054,.192,.039,0x9b9786,M.METAL)
   let x=u+(j?1:0)*w/n
   for(let y of [.49,1.117])q.box(x+(j?-.128:.128),y,.168,.209,.043,.032,steel,M.METAL)
  }
 }
 if(gate&&l){
  q.box(-.117,1.17,.117,.141,.211,.174,steel,M.METAL)
  q.box(-.048,1.189,.238,.229,.036,.037,0x80704d,M.METAL)
  q.ball(-.049,1.084,.22,.041,ginger,M.METAL,.041,.061,7)
 }
}
function cordyline(q,l,x,z,h,R){
 if(!l)return
 const f=q.sub(x,z,0,.127)
 for(let i=0,n=l===2?32:16;i<n;i++){
  let a=i*2.3999,W=R.b(.043,.068),r=R.b(.133,.728)*h,H=h*R.b(.798,1.143)
  let p=(u,v,k)=>f.p(u*cos(a)-v*sin(a),k,u*sin(a)+v*cos(a))
  let c=R.pick([0x8c4234,0x8f4b3e,0xb66d45,0x87413a,0x7a5135,0xd19660])
  let stem=p(.062,0,.025),L=p(r*.462,W,H*.488),C=p(r*.442,0,H*.499),B=p(r*.462,-W,H*.488)
  let end=p(r,0,H*(.937-.479*r*r))
  f.b.quad(stem,L,end,C,c,M.LEAF)
  f.b.quad(stem,B,end,C,tint(c,.689),M.LEAF)
 }
}


function gardenCourt(q,l,s,address){
 const angle=-s*h,P=q.sub(5.785*s,3.911)
 // Double-leaf arched gate at the driveway with a square return towards
 // the footpath. Individual long and short boards catch different light.
 cedarGate(P.sub(-.645*s,0),l,1.704,1.351,oak,true)
 cedarGate(P.sub(1.032*s,0),l,1.686,1.261,oak)
 cedarGate(P.sub(-1.518*s,-1.882,-angle),l,3.893,1.301,oak)
 cedarGate(P.sub(1.956*s,-1.926,angle),l,3.93,1.274,oak)
 P.flat(.199,.128,-1.981,3.362,3.885,soil,M.SOIL)
 P.flat(-.578*s,.143,-1.693,1.37,3.646,sand,M.AGGREGATE)
 for(let j=0;j<4;j++)P.flat(-.583*s,.149,-.361-j*.87,1.341,.836,tint(sand,1.01-j*.026),M.CONCRETE)
 P.flat(-.577*s,.144,.768,1.763,1.663,0x9f9888,M.AGGREGATE)
 P.flat(1.758*s,.126,1.079,2.757,2.047,soil,M.SOIL)
 if(!l)return
 let R=rng(1017+address)
 let color=s>0?plum:0x823724
 gardenTree(P,1.007*s,-1.607,address===911?4.705:4.035,s>0?1.891:1.476,color,11861+address,l,0,true)
 border(P.sub(.954*s,-.322),l,1.558,.569,1.461,willow,0,address+1137,true)
 bush(P,.899*s,.145,-2.54,.816,1.508,R.pick([fir,willow]),R,l)
 if(s>0){
  // The little clipped tree by the gate is substantially lighter than
  // the rest of the foundation hollies.
  let u=-1.812*s
  P.pipe([u,.127,-.801],[u+.051,1.408,-.813],.079,oak,M.BARK,.04,7)
  bush(P,u+.012,1.204,-.802,.702,.931,leaf,R,l)
 }
 for(let [x,z,h] of [[.464,.417,.781],[1.331,.487,.633],[2.223,.516,.779],[2.36,1.451,.531]])cordyline(P,l,x*s,z,h*R.b(.87,1.217),R)
 for(let i=0;i<8;i++)tuft(P,s*R.b(.46,2.849),.116,R.b(.265,1.895),R.b(.192,.494),R.b(.14,.26),R.pick([straw,fern,leaf]),R)
 if(l===2)for(let j=0;j<22;j++)P.box(s*R.b(.567,2.906),.145,R.b(.213,1.743),R.b(.032,.14),.012,R.b(.019,.063),R.pick([brown,oak,cork]),M.BARK)
}
function paths(q,l,n){
 const length=n===903?5.386:5.726
 q.flat(.033,.116,2.749,16.248,5.518,soil,M.SOIL)
 // Two adjacent single-car drives separate at the gate posts.
 for(let s of pair){
  const p=q.sub(2.188*s,.021)
  pave(p,4.411,length,.15,tint(0xb6afa0,s>0?1:.978),M.AGGREGATE,2)
  p.flat(-2.175*s,.153,length*.5,.024,length,0x756f63,M.CONCRETE)
  p.flat(0,.154,.259,4.418,.238,0xa19b8c,M.CONCRETE)
  gardenCourt(q,l,s,n+(s>0?2:0))
  const side=q.sub(8.747*s,-1.138)
  pave(side,1.583,length+1.182,.141,sand,M.AGGREGATE,4)
  for(let j of pair)side.flat(j*.844,.146,length*.5+.557,.177,length+1.181,brick,M.BRICKWALK)
 }
 // The flagstone strip turns in to the side of 911. Low timber fence
 // and gate separate the private patio from the shared garden.
 for(let [s,w] of [[-1,n===909?1.204:3.22],[1,n===909?4.071:1.514]]){
  let p=q.sub(s*(7.931+w*.5),-1.209)
  cedarGate(p,l,w,1.439,cedar)
  if(l&&w>2){
   let R=rng(n+s*9)
   border(p.sub(1.192*s,.646,-s*h),l,2.036,1.084,1.164,leaf,0,9910+n+s)
   border(p.sub(-.716*s,-1.257),l,1.981,.866,.973,fir,0,3130+n+s)
   if(n===909&&s>0){
    gardenTree(p,1.188,4.386,4.564,1.728,0xa45336,9112,l,0,true)
    for(let j=0;j<16;j++)tuft(p,R.b(.083,1.34),.121,R.b(1.284,5.803),R.b(.113,.441),R.b(.231,.426),R.pick([straw,leaf,willow]),R)
   }
  }
 }
}
function frontPairNav(nav,q,n,depth){
 parkKip(nav,condoCars[n===909?1:0])
 for(let s of pair){
  nav.rect(q,s*5.961,3.936,3.56,.187,.048)
  nav.rect(q,s*4.229,1.864,.161,3.944,.038)
  nav.rect(q,s*7.711,1.923,.116,4.022,.041)
  nav.rect(q,s*5.551,.481,1.872,.91,.032)
  nav.rect(q,s*8.041,-depth/2+s*.894,.189,1.201,.042)
  let w=n===909?s>0?4.071:1.204:s>0?1.514:3.22
  nav.rect(q,s*(7.931+w*.5),-1.209,w,.123,.024)
  nav.post(q,s*6.836,2.301,.197)
 }
 if(n===909)nav.post(q,11.11,3.162,.139)
 else nav.rect(q,6.186,-9.294,3.479,1.621,.027)
}
// The grooved rainwater pipe and steel stair on the rear wall drop all
// the way from the laundry level to the common court.
function fireStair(p,l){
 const c=0x74685a,g=white
 for(let j=0;j<2;j++){
  const b=.16+j*2.863,t=b+2.863,sgn=j?1:-1
  let q=p.sub(0,.775+j*.32)
  for(let k of pair){
   let z=.396*k
   q.beam([1.19*sgn,t-.099,z],[-1.193*sgn,b-.024,z],.162,.084,c,M.METAL)
   q.beam([1.192*sgn,t+.901,z],[-1.209*sgn,b+.879,z],.048,.05,g,M.METAL)
   if(l)for(let i=0;i<16;i++){
    let x=(i/15-.5)*2.381*sgn
    q.box(x,b+.393+i*2.863/15,z,.032,1.161,.035,g,M.METAL)
   }
  }
  for(let i=0;i<15;i++){
   let x=((i+.5)/15-.5)*2.392*sgn
   q.box(x,b-.013+i*2.863/15,.018,.189,.084,.772,c,M.METAL)
  }
  q.box(sgn*1.447,t-.067,-.116,.593,.148,1.13+j*.537,cream,M.CONCRETE)
  q.box(sgn*1.459,t+.932,.467,.632,.047,.071,g,M.METAL)
  if(l)for(let i=0;i<5;i++)q.box(sgn*(1.156+i*.139),t+.411,.471,.038,1.085,.032,trim,M.METAL)
  q.box(sgn*1.728,t*.5,.401,.082,t,.094,c,M.METAL)
  if(j)boxDoor(p.sub(.903,.051,0,t),l,0x7e6c59,true)
 }
}
function rearPair(q,l,n,d){
 let f=q.sub(0,-d,pi)
 for(let s of pair){
  for(let y of [1.558,4.182,6.958]){
   for(let j of [1.226,4.826,6.854]){
    if(n===903&&s<0&&j>4.7)continue
    slider(f,l,j*s,y,.05,j===1.226?1.888:1.374,1.231,2,trim,.376)
   }
  }
  if(l)downspout(f,7.754*s,.014,7.704,trim,l,.291)
 }
 if(n===903)fireStair(f.sub(-6.201,.049),l)
}
export function twinWest(root,l,nav,n){
 const q=root.sub(0,0,h),d=n===909?8.388:8.461
 if(nav)return frontPairNav(nav,q,n,d)
 highPair(q,l,n,d)
 rearPair(q,l,n,d)
 paths(q,l,n)
}

