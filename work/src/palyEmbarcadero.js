// North side of the performing arts center. Distances along the low
// wing run from the outside corner towards the east service drive.
// A covered walk and a lower tile shed have distinct setbacks.
import {campus} from './schoolFrame.js'
import {pi,cos,sin,rng,M} from './palette.js'
import {slope} from './clay.js'
import {gardenTree,greens,bush,tuft} from './garden.js'
import {strapLeaves} from './straps.js'
import {village} from './villagePlan.js'
import {serviceDrive} from './losTrancosPlan.js'

const finish=0xf1dfc4,plinth=0xd1b995,white=0xffedd0,trim=0xe4ceb2
const cedar=0x683a26,rail=0x453128,bronze=0x755745,iron=0x342f2c
const axis=-.965,W=-153.38,D=-63.56
const north=b=>campus(b).sub(W,D,axis)
const hallCoord=(u,v)=>[W+cos(axis)*u-sin(axis)*v,D+sin(axis)*u+cos(axis)*v]
// The edge of the low foyer roof lies several metres inside the
// municipal roof outline. The rounded wall meets the arcade at bay 1.
const arc=[[1.857,3.496],[-.834,7.39],[-2.663,11.832],[-3.751,16.429],[-4.11,21.271],[-3.318,26.359],[-1.642,31.003]]
export const northArc=arc.flatMap(p=>hallCoord(...p))
export const northRoof=[-115.029,-97.181,-126.414,-97.181,...hallCoord(42.334,2.617),...hallCoord(22.801,2.617),...hallCoord(22.801,3.314)]
export const northShell=[...arc.slice().reverse().flatMap(p=>hallCoord(...p)),
 ...hallCoord(1.99,5.241),...hallCoord(21.829,5.241),...hallCoord(21.829,1.224),...hallCoord(43.469,1.224),-127.789,-99.973,-115.937,-99.973,-115.937,-99.109]
const piers=[1.857,6.361,10.852,15.435,19.952]
const saplings=[[4.372,1.525,3.845,1.051],[10.249,1.372,4.372,1.182],[15.441,1.495,4.282,1.261]]
const verge=[[225.09,148.091,3.772,1.608],[239.24,149.842,3.978,1.678]]
export function artsNorthWalls(g){
 const f=north(null)
 for(const x of piers)g.rect(f,x,3.478,.569,.589,.042)
 for(const [x,z]of saplings)g.post(f,x,z,.173)
 for(const [x,z]of verge)g.post(village(null),x,z,.183)
 g.rect(f,1.85,4.361,.417,1.872,.028)
 g.rect(f,20.9,3.44,1.686,.397,.038)
 g.rect(f,23.892,1.25,3.797,.586,.081)
}

function sconce(f,x,y,z,l){
 const q=f.sub(x,z,0,y)
 q.box(0,0,.037,.217,.356,.077,bronze,M.METAL)
 q.box(0,.051,.119,.216,.227,.134,0xf5e6bf,M.GLOW)
 q.box(0,.18,.101,.291,.077,.214,rail,M.METAL)
 if(l===2){
  for(let s of [-1,1])q.box(.11*s,.051,.134,.017,.227,.153,rail,M.METAL)
  q.box(0,-.081,.109,.266,.034,.212,bronze,M.METAL)
 }
}
function leaf(q,l,paired,glass){
 const width=paired?2.135:1.164,h=2.341
 q.box(0,1.347,.018,width,h+.09,.102,bronze,M.METAL)
 q.box(0,.162,.094,width,.036,.223,plinth,M.STONE)
 for(let i=0;i<1+paired;i++){
  const x=paired?(i-.5)*(width-.092)*.5:0
  const t=q.sub(x,.072),a=(width-.106)/(1+paired)
  t.front(0,1.337,.002,a-.016,h,0x8f755f,M.METAL)
  if(glass){
   t.box(0,1.603,.014,a-.18,1.54,.02,rail,M.METAL)
   t.front(0,1.61,.027,a-.241,1.464,0x46504c,M.GLASS)
  }
  if(!l)continue
  t.box(0,.302,.019,a-.055,.244,.012,0x9b846b,M.METAL)
  if(glass)t.box(0,1.134,.042,a,.158,.024,bronze,M.METAL)
  const c=(i||!paired?-1:1)*(a*.5-.128)
  t.box(c,1.185,.063,.081,.25,.041,rail,M.METAL)
  t.pipe([c,1.246,.074],[c,1.246,.147],.022,0xb7aa8a,M.METAL)
  t.pipe([c,1.245,.139],[c+(i||!paired?.132:-.132),1.245,.139],.019,0xb7aa8a,M.METAL)
  if(l===2)for(let y of [.42,1.36,2.159])t.pole((i||!paired?1:-1)*a*.487,.009,y,.134,.018,rail,M.METAL)
 }
}
function court(t,l){
 // Five separate column returns in the point cloud. Continue the
 // bronze exit doors and the darker lintels from the front of house.
 const j=(piers[0]+22.09)*.5,n=22.09-piers[0]+.401
 t.box(j,5.649,3.415,n,1.503,.468,finish,M.STUCCO)
 t.box(j,6.373,3.364,n+.03,.08,.599,trim,M.STONE)
 t.box(j,4.925,4.553,n,.163,2.538,trim,M.STUCCO)
 t.box(j,4.867,3.41,n-.084,.091,.473,plinth,M.STONE)
 t.box(1.866,2.483,4.491,.399,4.961,2.096,finish,M.STUCCO,31)
 t.box(j+.096,2.56,5.372,n-.019,5.103,.264,finish,M.STUCCO,31)
 t.box(j+.067,.311,5.212,n-.101,.352,.102,plinth,M.STONE)
 t.box(j+.076,.523,5.206,n-.132,.045,.11,trim,M.STONE)
 for(let i=0;i<piers.length;i++){
  const x=piers[i],p=t.sub(x,3.457,pi)
  p.box(0,2.486,0,.492,4.857,.546,finish,M.STUCCO,31)
  p.box(0,.341,0,.579,.424,.613,plinth,M.STUCCO,31)
  p.box(0,4.759,0,.556,.163,.635,white,M.STONE)
  if(l===2)p.box(0,.564,0,.582,.057,.624,trim,M.STONE)
  if(i===piers.length-1)continue
  const u=piers[i+1],w=u-x,c=t.sub((x+u)*.5,5.234,pi)
  if(i===0||i===3)leaf(c.sub(0,.057),l,true,true)
  else {
   c.front(0,2.694,.011,w-.142,.024,0xb79d7b,M.STUCCO)
   if(l)for(let k=0;k<2;k++)c.front(-w*.5+k*w*.5,2.663,.01,.017,4.302,0xc1a789,M.STUCCO)
  }
  if(l){
   sconce(c,0,3.069,.021,l)
   c.pole(0,1.036,4.765,.124,.129,bronze,M.METAL)
   c.pole(0,1.036,4.749,.037,.101,0xf2dfb2,M.GLOW)
   c.front(w*.497,2.692,.031,.013,4.264,0xbfaa8d,M.STUCCO)
  }
 }
 t.box(20.891,2.45,3.466,1.743,4.847,.291,finish,M.STUCCO,31)
 t.box(21.985,2.426,3.56,.4,4.906,3.896,finish,M.STUCCO,31)
}

// Rain handling on a small, one-sided barrel tile roof.
function apron(q,w,y,Y,run,l){
 slope(q.sub(0,0,pi*.5),.881,-w*.5,-run,-w*.5,y,Y,w,1,l,0x9e5238)
 q.box(0,y-.157,.828,w+.017,.213,.089,cedar,M.PLANK)
 q.box(0,y-.201,.924,w+.03,.123,.123,bronze,M.METAL)
 q.box(0,y-.116,.978,w+.042,.049,.051,rail,M.METAL)
 if(!l)return
 const n=Math.round(w/.623)
 for(let i=0;i<=n;i++){
  const a=(w-.29)*(i/n-.5)
  q.beam([a,y-.309,.866],[a,y+.077,-.193],.126,.128,cedar,M.PLANK)
 }
 for(const s of [-1,1]){
  const x=s*(w*.5-.625)
  q.pipe([x,.138,.115],[x,y-.532,.115],.063,bronze,M.METAL)
  q.pipe([x,y-.534,.115],[x,y-.264,.889],.063,bronze,M.METAL)
  if(l===2)for(let t of [.37,1.862,3.319,y-.66]){
   q.pole(x,.115,t,.064,.075,rail,M.METAL)
   q.box(x,t+.028,.041,.243,.035,.072,bronze,M.METAL)
  }
 }
}
function plaster(q,w,h,l){
 q.box(0,h*.5,-.157,w,h,.314,finish,M.STUCCO,31)
 q.box(0,.321,-.018,w+.011,.389,.123,plinth,M.STUCCO,31)
 q.box(0,.533,.014,w+.015,.061,.094,trim,M.STONE)
 if(l){
  q.front(0,3.161,.008,w,.018,0xc9b298,M.STUCCO)
  q.front(0,3.184,.008,w,.017,white,M.STUCCO)
  let bays=Math.round(w/4.49)
  for(let i=1;i<bays;i++)q.front(w*(i/bays-.5),h/2+.227,.012,.018,h-.663,0xcab18c,M.STUCCO)
 }
}
function stores(t,l){
 const q=t.sub(32.821,1.251,pi)
 plaster(q,21.227,5.936,l)
 // Short return against the glazed part of the lobby.
 const r=t.sub(22.188,3.117,pi*.5)
 r.box(0,2.969,-.148,3.873,5.938,.296,finish,M.STUCCO,31)
 for(let d of [-1,1]){
  const x=d*10.472
  const panel=q.sub(x,0,d===1?-pi/2:pi/2)
  const a=panel.p(0,5.912,.149),b=panel.p(d*4.521,5.912,.149),c=panel.p(d*4.521,7.373,.149)
  panel.b.tri(a,b,c,finish,M.STUCCO,[-panel.v,0,panel.u])
  panel.box(d*2.256,5.455,.062,4.534,.963,.187,finish,M.STUCCO)
 }
 // Returns below the low eave include a run of dark panels and a
 // narrow break immediately before the long stretch of light plaster.
 for(let i=0;i<3;i++){
  const p=q.sub(7.337+1.21*i,.051)
  p.box(0,1.639,.013,1.173,2.743,.128,bronze,M.METAL)
  p.front(0,1.659,.083,1.036,2.587,0x493a30,M.METAL)
  if(l)for(let j=0;j<24;j++){
   const y=.433+j*.105
   p.box(0,y,.104,1.014,.051,.044,0x725b4a,M.METAL)
   if(l===2)p.box(0,y+.025,.129,1.016,.017,.012,0x8b7461,M.METAL)
  }
 }
 leaf(q.sub(4.218,.048),l,false,false)
 for(let x of [5.452,1.915,-2.547,-7.026]){
  if(l)sconce(q,x,3.358,.009,l)
 }
 apron(q,21.851,5.618,7.426,4.351,l)
 for(let j=0;j<2;j++){
  let x=2.5-11.716*j
  q.box(x,4.907,.039,.287,.253,.149,trim,M.STUCCO)
  if(l)for(let i=0;i<4;i++)q.front(x,4.833+i*.055,.119,.172,.029,bronze,M.METAL)
 }
}
// The higher triangular roof on the service return dies into the fly
// tower. The two eaves have different lengths as the grids are skew.
function gable(b,l){
 const q=campus(b).sub(-121.806,-99.973,pi),w=11.84,h=7.761,H=10.026
 plaster(q,w,h,l)
 const e=w*.5+.345,E=h-.345*(H-h)*2/w
 const back=x=>((-121.806-x-W)*cos(axis)+(-99.973-D)*sin(axis)-42.009)/sin(axis)
 const p=(x,y,z)=>q.p(x,y,z)
 q.b.tri(p(-w*.5,h-.026,0),p(w*.5,h-.026,0),p(0,H,0),finish,M.STUCCO,[-q.v,0,q.u],[0,0,6,0,3,1])
 for(let s of [-1,1]){
  const x=s*e,d=back(x),y=back(0),r=back(s*w*.5)
  // Small local coordinates maintain tile alignment along both slopes.
  const A=p(x,E,.381),B=p(x,E,d),C=p(0,H,y),D0=p(0,H,.381)
  const m=Math.round((.381-d)/.225)
  const col=s>0?0xa25135:0xa95a41
  const k=(H-E)/e,inv=1/Math.sqrt(k*k+1)
  b.quad(A,B,C,D0,col,127,[q.u*s*k*inv,inv,q.v*s*k*inv],[0,0,m,17])
  q.box(s*w*.5,h*.5,.5*r,.171,h,-r,finish,M.STUCCO,31)
  q.beam([0,H-.088,.319],[x,E-.089,.319],.142,.176,cedar,M.PLANK)
  q.box(x,E-.126,(.387+d)*.5,.164,.173,.392-d,cedar,M.PLANK)
  if(l){
   q.pipe([0,H+.03,.342],[x,E+.016,.342],.093,0x97533b,M.TILE)
   q.beam([0,H-.258,.036],[x,E-.253,.036],.142,.115,trim,M.STUCCO)
   q.box(.39*x,(h+3.553)*.5,.024,.171,h-3.553,.093,plinth,M.STUCCO)
   for(let i=0;i<m;i++){
    const z=.381-(.381-d)*(i+.5)/m
    q.pipe([x,E-.053,z],[x-s*.212,E+.022,z],.081,0xa4593c,M.STUCCO,.08,6)
   }
  }
 }
 q.pipe([0,H+.032,.414],[0,H+.032,back(0)],.1,0x9d4d31,M.TILE)
 q.box(0,7.441,.041,1.119,1.331,.143,trim,M.STONE)
 q.front(0,7.441,.116,.883,1.168,iron,M.METAL)
 if(l)for(let i=0;i<15;i++)q.box(0,6.938+i*.072,.124,.871,.039,.062,bronze,M.METAL)
 leaf(q.sub(0,.051),l,true,true)
 q.box(0,2.855,.391,2.788,.139,.899,cedar,M.PLANK)
 for(let i of [-1,1]){
  sconce(q,i*1.586,2.584,.008,l)
  if(l)q.pipe([i*1.142,2.874,.805],[i*1.142,3.294,-.041],.016,iron,M.METAL)
 }
 const east=campus(b).sub(-107.69,-99.109,pi)
 plaster(east,16.732,5.7,l)
 apron(east,16.94,5.441,7.117,4.25,l)
 for(let x of [-3.477,4.027]){
  const f=east.sub(x,.059)
  leaf(f,l,false,false)
  f.box(0,2.751,.352,1.949,.123,.762,cedar,M.PLANK)
  if(l){
   f.box(0,2.671,.282,.553,.039,.211,0xffe3ad,M.GLOW)
   for(let s of [-1,1])f.pipe([s*.872,2.771,.714],[s*.872,3.231,-.096],.015,iron,M.METAL)
  }
 }
}

export function northElevation(b,l){
 const t=north(b)
 court(t,l)
 stores(t,l)
 gable(b,l)
 embankment(t,l)
}

function embankment(t,l){
 const r=rng(-128.341),b=t.b,q=village(b)
 // A small grove in the gap between the drive and the arcade.
 const tree=(p,[x,z,h,w],i)=>{
  const c=i%3===2?0x909435:i%3?0xb37832:0x7d8f36
  gardenTree(p,x,z,h,w,c,17.32-x+z,l,0,i===1)
 }
 for(const [i,a] of saplings.entries()){
  tree(t,a,i)
  const [x,z]=a,f=t.sub(x,z)
  f.box(0,.139,0,1.762,.071,1.43,0xc4b294,M.STONE,31)
  f.flat(0,.178,0,1.598,1.289,0x674932,M.SOIL)
  if(!l)continue
  for(let j=0;j<9;j++){
   const u=r.b(-.636,.636),v=r.b(-.529,.529)
   if(l===2&&j===1)strapLeaves(f,u,.181,v,.375,.401,greens[6],r)
   else tuft(f,u,.179,v,.181,r.b(.111,.217),r.pick(greens),r,l)
  }
 }
 for(const [i,a]of verge.entries())tree(q,a,2-i)
 // Discontinuous planted edge along the back of the painted curb.
 const upper=serviceDrive.slice(2,-1).map(([x,z])=>[x,z-.146])
 const bank=[[213.02,147.291],[223.03,147.294],[235.24,147.915],[244.653,148.504],
  [248.691,148.82],[251.001,149.243],[253.024,151.782],[255.324,155.001],...upper.slice().reverse()]
 b.poly([bank.flatMap(([x,z])=>{let p=q.sub(x,z);return [p.x,p.z]})],.154,0x8c8248,M.GRASS)
 for(let i=2;i<serviceDrive.length;i++){
  let [x,z,d]=serviceDrive[i-1],[X,Z,D]=serviceDrive[i]
  for(const side of [0,1]){
   if(!side&&i>=serviceDrive.length-1)continue
   if(side&&i===2)continue
   const a=side?d:z,v=side?D:Z
   const u=(x+X)*.5,b=(a+v)*.5,A=Math.atan2(v-a,X-x)
   const f=q.sub(u,b,A),len=Math.hypot(X-x,v-a)
   f.box(0,.151,0,len+.079,.141,.169,side?0xab3c31:0xc5bbab,M.CONCRETE,31)
   f.box(0,.163,side?-.151:.151,len+.007,.016,.141,0xb6ab9a,M.CONCRETE,31)
   if(l&&side)for(let j=0;j<len-.1;j+=3.462){
    let p=-len/2+j+.046
    f.flat(p,.226,0,.029,.169,0x734c3b,M.CONCRETE)
    f.flat(p+.018,.175,-.156,.018,.129,0x82735c,M.CONCRETE)
   }
  }
  if(!l||i<3||i>=serviceDrive.length-1)continue
  for(let j=0;j<X-x;j+=.448){
   const u=j/(X-x),d=Z-z
   const w=x+j,v=z+d*u-r.b(.347,.69)
   if(w>251.9&&w<254.235)continue
   if(j>.27&&j<.636)strapLeaves(q,w,.138,v,r.b(.413,.777),r.b(.627,.876),greens[0],r)
   else bush(q,w,.138,v,r.b(.292,.479),r.b(.256,.583),r.pick(greens),r,l)
   if(l===2)tuft(q,w+.156,.155,v-.534,.302,r.b(.284,.423),r.pick(greens),r,l)
  }
 }
}
