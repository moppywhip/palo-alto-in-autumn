// Charles' corner house and the Kasson cottage. Both stand on raised
// wood floors. The January street view shows how much disappears behind
// laurels and the two hackberries on Channing.
import {Frame,segment,unit} from './mesh.js'
import {M,pi,rng,sin,cos,tint} from './palette.js'
import {sign} from './atlas.js'
import {sash,profile,lathe,spindles} from './carpentry.js'
import {course,downspout,transomDoor,sconce,hipped} from './woodwork.js'
import {skin,pair,landing,pave,border,cart,curbGate} from './eastHomeParts.js'
import {gardenTree,tuft,pots} from './garden.js'
import {pickets,clippedFir} from './eastHomeLucy.js'
import {parkKip} from './eastHomeKipling.js'

const h=pi/2,linen=0xeee8d9,white=0xf7f0e5,putty=0xc2b291
const navy=0x405365,denim=0x5d7893,steel=0x757f86,clover=0x647444,ever=0x455428
const cream=0xeaeee5,brass=0xbd975a,bronze=0x734939,slate=0x826d5c,wet=0x423731
const base=0x907d6d,iron=0x342f2b,ash=0xaf9d8a,stone=0xbeb29e,asphalt=0x837869
const burgundy=0x7b4438,lime=0x96a44e,soil=0x82704c,clay=0xac6544
const biscuit=0xe3d6b9,umber=0x684837,cedar=0x836f4d,trim=0xeee9df,fir=0x435636
const bleach=0xeae4d3,ashwood=0x83755f,dull=0x6a563e,leaf=0x687432

// Unequal hips. A short span across the end slopes leaves the long
// ridge measured over 451. f lies on the leading edge of the roof.
export function ridgeHip(f,w,d,run,y,H,c,t,l,m=M.ROOF){
 let L=w/2,D=H-y,s=Math.hypot(D,L)/2.42,sz=Math.hypot(D,run)/2.42
 for(let k of pair){
  let z=k>0?0:-d,Z=k>0?-run:-d+run
  let p=f.p(0,H,Z),A=f.p(L,y,z),B=f.p(-L,y,z)
  f.b.tri(A,B,p,c,m,unit(-f.v*D*k,run,f.u*D*k),[L/2.4,0,-L/2.4,0,0,sz])
  let a=f.p(L*k,y,0),b=f.p(L*k,y,-d),u=f.p(0,H,-d+run),v=f.p(0,H,-run)
  let N=unit(D*k*f.u,L,D*k*f.v)
  f.b.tri(a,b,u,c,m,N,[0,0,d/2.4,0,(d-run)/2.4,s])
  f.b.tri(a,u,v,c,m,N,[0,0,(d-run)/2.4,s,run/2.4,s])
  f.box(0,y-.082,z,w+.099,.161,.098,t,M.PLANK)
  f.box(L*k,y-.092,-d/2,.089,.164,d,t,M.PLANK)
  if(l){
   for(let j of pair)f.pipe([j*L,y+.028,z],[0,H+.048,Z],.058,tint(c,1.109),m,.062,6)
   f.box(0,y-.168,z-.172*k,w,.056,.392,tint(t,.811),M.PLANK)
   f.box(k*(L-.163),y-.169,-d/2,.38,.043,d,tint(t,.823),M.PLANK)
  }
 }
 f.pipe([0,H+.051,-run],[0,H+.051,run-d],.081,tint(c,1.092),m,.083,7)
}
function lattice(p,l,w){
 p.box(0,.516,0,w,.909,.132,0x3f3933,M.PLANK)
 if(l){
  for(let d of pair)for(let u=-w/2-.25;u<w/2+.34;u+=l===2?.179:.289){
   let x=Math.max(-w/2,u-.293),X=Math.min(w/2,u+.293)
   if(X-x<.057)continue
   p.beam([x,.55+(x-u)*d,.104],[X,.55+(X-u)*d,.104],.031,.046,tint(linen,.883),M.PLANK)
  }
  for(let y of [.245,.86])p.box(0,y,.142,w,.082,.069,linen,M.PLANK)
 }
}
function geometricRail(q,l,w,y,c){
 const b=y+.117,t=y+.887
 q.box(0,b,0,w,.093,.097,c,M.PLANK)
 q.box(0,t,0,w,.109,.137,c,M.PLANK)
 q.box(0,t+.071,0,w+.071,.049,.165,white,M.PLANK)
 if(!l)return
 let n=Math.max(1,Math.round(w/.409)),step=w/n
 for(let i=0;i<n;i++){
  let x=step*(i+.5)-w/2
  let m=(b+t)/2
  q.box(x-step/2,m,0,.054,.751,.065,c,M.PLANK)
  for(let s of pair)for(let k of pair)q.beam([x,m+s*.351,.006],[x+k*step*.455,m,.006],.033,.057,c,M.PLANK)
  if(l===2){
   q.box(x,m,0,.037,.739,.064,tint(c,.913),M.PLANK)
   q.box(x,m,.021,.093,.093,.066,c,M.PLANK)
   q.box(x,m,.067,.036,.038,.052,navy,M.PLANK)
  }
 }
}
function longSash(q,l,x,b,w,count=1,curtain=0){
 let y=b+1.445,W=w*count
 sash(q,x,y,.044,W,1.766,count,linen,l,1,0x73868f)
 q.box(x,b+2.441,.061,W+.285,.127,.166,white,M.PLANK)
 q.box(x,b+.484,.073,W+.293,.138,.182,linen,M.PLANK)
 if(l){
  q.box(x,b+2.518,.095,W+.351,.046,.231,navy,M.PLANK)
  for(let i=0;i<=count;i++){
   let u=x+(i-count*.5)*w
   q.box(u,b+2.335,.118,.113,.142,.113,navy,M.PLANK)
   q.box(u,b+2.39,.141,.116,.072,.094,linen,M.PLANK)
   q.box(u,b+.426,.123,.122,.169,.177,white,M.PLANK)
  }
 }
 if(l===2&&curtain){
  q.front(x,b+1.971,.083,W-.121,.641,curtain,M.BLINDS,[0,0,1,.582])
  q.box(x,b+1.658,.093,W-.087,.053,.044,white,M.PLANK)
  if(count>1)q.box(x,b+1.44,.121,.093,1.727,.062,linen,M.PLANK)
 }
}
// Splayed sides on a real-corner bay. The two cutbacks and the centre
// pane retain their own casings at both the upper and the lower floor.
function eastlakeBay(f,l,face,wing,run,two=true){
 const b=.934,t=two?7.146:3.956
 let r=[[face/2+wing,-run],[face/2,0],[-face/2,0],[-face/2-wing,-run]]
 skin(f,0,-run*.526,face,run*1.083,.048,t,denim,M.CLAP)
 for(let i=0;i<3;i++){
  let [x,z]=r[i],[X,Z]=r[i+1]
  let [x1,,z1]=f.p(x,0,z),[x2,,z2]=f.p(X,0,Z)
  let p=segment(f.b,x2,z2,x1,z1)
  p.box(0,(t+b)/2,-.112,p.len+.018,t-b,.232,denim,M.CLAP)
  p.box(0,b/2,-.117,p.len+.021,b,.254,0x77818a,M.CLAP)
  p.box(0,b+.047,.046,p.len+.162,.173,.108,linen,M.PLANK)
  if(i!==1)p.box(0,t-.064,.097,p.len+.131,.145,.153,linen,M.PLANK)
  for(let y of two?[b,4.026]:[b]){
   longSash(p,l,0,y,i===1?face-.49:p.len-.396,1,i===0?0xc1b396:0)
   if(l)course(p,0,.006,p.len,y+.208,y+2.823,denim,l,.169)
  }
  if(two){
   p.box(0,4.011,.069,p.len+.084,.163,.162,linen,M.PLANK)
   p.box(0,3.896,.075,p.len+.117,.082,.145,navy,M.PLANK)
  }
  for(let s of pair)p.box(s*(p.len/2-.042),.5*(t+b),.035,.094,t-b,.092,linen,M.PLANK)
 }
 if(!two)hipped(f.sub(0,-.662),face+2*wing+.318,1.78,t-.036,t+.449,slate,linen,l,.174)
}
function charlesEntry(f,l){
 const p=f.sub(.543,-.088)
 skin(f,2.876,-.977,6.812,1.974,.027,1.031,steel,M.CLAP)
 skin(f,5.214,-3.003,2.116,2.189,.029,1.026,steel,M.CLAP)
 f.box(2.875,1.007,-.961,6.875,.15,2.129,base,M.PLANK)
 f.box(5.193,1.005,-2.98,2.23,.142,2.14,base,M.PLANK)
 f.box(2.951,3.824,-1.049,7.119,.137,2.477,linen,M.PLANK)
 f.box(5.272,3.772,-3.017,2.208,.147,2.331,linen,M.PLANK)
 f.box(3.05,3.687,.113,7.134,.162,.193,linen,M.PLANK)
 f.box(6.411,3.649,-2.011,.191,.162,4.191,linen,M.PLANK)
 // a short gable in front of the bay roof, then a much shallower turn
 profile(f.sub(1.626,.104),[[-2.884,3.88],[0,4.889],[2.792,3.88]],2.417,slate,denim,linen,l,M.SHAKE,M.ROOF,.201)
 ridgeHip(f.sub(4.126,.317),5.219,4.748,2.063,3.841,4.788,slate,linen,l)
 f.box(1.646,3.923,.196,5.574,.084,.197,white,M.PLANK)
 if(l){
  for(let i=-5;i<=5;i++){
   let x=i*.225,t=.581-Math.abs(x)*.338
   f.box(x+1.625,4.046+t/2,.139,.056,t,.088,linen,M.PLANK)
  }
 }
 for(let [x,z]of [[-.42,.031],[1.516,.031],[3.859,.031],[6.256,.031],[6.256,-2.071],[6.256,-3.936]]){
  f.box(x,1.509,z,.164,.901,.168,linen,M.PLANK)
  lathe(f,x,z,1.904,1.795,.11,linen,l,true)
  f.box(x,1.929,z,.229,.074,.231,white,M.PLANK)
  if(l)for(let s of pair){
   f.beam([x+s*.038,3.254,z],[x+s*.396,3.653,z],.072,.117,linen,M.PLANK)
   f.box(x+s*.26,3.569,z,.257,.092,.107,linen,M.PLANK)
  }
 }
 const front=f.sub(3.888,.082),turn=f.sub(6.274,-1.978,-h)
 for(let [q,w]of [[front,4.725],[turn,3.941]]){
  geometricRail(q,l,w,1.073,linen)
  lattice(q.sub(0,-.097),l,w)
 }
 landing(p.sub(0,.193),l,1.792,1.72,1.092,6,0xa39882,linen)
 transomDoor(f.sub(.527,-1.832),0,1.083,bronze,linen,l,2)
 f.box(.531,3.463,-1.744,1.224,.361,.108,linen,M.PLANK)
 f.front(.531,3.447,-1.668,1.04,.218,0x493e35,M.WINDOW,[0,0,1,1])
 if(l){
  sign(f,.526,3.462,-1.644,.454,.13,'451',linen,'Fraunces',719,16)
  sconce(f,1.307,2.844,-1.716,l)
  f.box(1.496,2.266,-1.676,.322,.414,.204,navy,M.METAL)
  f.box(1.496,2.469,-1.621,.359,.041,.219,tint(navy,1.317),M.METAL)
  f.flat(.517,1.093,-1.032,1.098,.634,0x734733,M.FABRIC)
 }
 longSash(f.sub(2.856,-1.792),l,0,1.083,.861,2)
}
function charles451(b,r,l,nav){
 const f=new Frame(b,442.149,548.936,.002)
 const R=rng(451),west=f.sub(-4.771,-8.638,h),east=f.sub(4.303,-8.613,-h)
 if(nav){
  nav.rect(f,.548,.939,1.881,1.794,.066)
  nav.rect(f,5.539,-2.004,1.751,4.11,.041)
  nav.rect(f,-5.242,-4.018,1.134,2.227,.046)
  nav.rect(f,-7.374,-8.596,.116,16.233,.056)
  return
 }
 skin(f,-.228,-8.423,9.082,13.272,.031,7.317,denim,M.CLAP)
 skin(f,-.231,-8.434,9.136,13.312,.066,.998,0x788390,M.CLAP)
 skin(f,1.828,-15.971,5.347,2.463,.073,4.062,denim,M.CLAP)
 skin(f,-2.529,-1.929,4.307,.358,.094,7.183,denim,M.CLAP)
 ridgeHip(f.sub(-.241,-1.35),10.518,14.429,2.824,7.213,10.453,0x716d60,linen,l)
 ridgeHip(f.sub(1.812,-14.127),6.417,3.181,1.051,4.041,4.765,0x786556,linen,l)
 // Projecting two-story clipped bay under the west gable.
 const bay=f.sub(-2.628,-.679)
 eastlakeBay(bay,l,1.777,1.173,1.103)
 profile(bay,[[-2.613,7.178],[0,8.877],[2.656,7.178]],3.372,slate,denim,linen,l,M.SHAKE,M.ROOF,.373)
 bay.box(0,7.065,.15,5.198,.152,.332,white,M.PLANK)
 bay.box(0,6.944,.086,4.791,.114,.224,navy,M.PLANK)
 bay.box(0,7.798,.03,.888,.624,.147,linen,M.PLANK)
 bay.front(0,7.798,.125,.724,.49,navy)
 if(l){
  for(let i=0;i<6;i++)bay.box(0,7.601+i*.077,.15,.727,.039,.073,linen,M.PLANK)
  for(let s of pair)for(let j=0;j<3;j++){
   let x=s*(1.914-.262*j)
   bay.box(x,7.125,.162,.116,.147,.124,linen,M.PLANK)
   bay.beam([x,7.104,.1],[x*.81,7.603,.132],.063,.118,linen,M.PLANK)
  }
 }
 longSash(f.sub(1.255,-1.775),l,0,4.038,.987,1,0xb4aa94)
 longSash(f.sub(3.303,-1.779),l,0,4.041,.943)
 charlesEntry(f,l)
 eastlakeBay(west.sub(4.713,.988),l,1.53,.811,.857,false)
 for(let s of pair){
  let q=s>0?east:west
  q.box(0,4.009,.024,13.075,.148,.146,linen,M.PLANK)
  q.box(0,7.133,.058,13.279,.158,.159,linen,M.PLANK)
  q.box(0,1.065,.049,13.24,.143,.109,linen,M.PLANK)
  const xs=s>0?[-3.346,.12,3.417,5.56]:[-4.727,-1.866,1.164,4.473]
  for(let [j,x]of xs.entries()){
   longSash(q,l,x,4.049,j===2?.912:1.027,j===2?2:1)
   if(s>0||x<3)longSash(q,l,x,1.078,j===1?.913:1.038,j===1?2:1)
  }
  for(let v of [-6.241,6.231])downspout(q,v,.113,7.163,white,l,.424)
  if(l===2)for(let i=-9;i<=9;i++){
   q.beam([i*.626,6.851,.074],[i*.626,7.149,.481],.069,.086,linen,M.PLANK)
   q.box(i*.626,7.067,.216,.122,.098,.414,linen,M.PLANK)
  }
 }
 const back=f.sub(1.81,-17.215,pi)
 transomDoor(back.sub(-1.295,.012),0,.418,bronze,linen,l)
 sash(back,1.182,1.846,.02,1.426,1.647,2,linen,l,1)
 pave(f.sub(.535,1.776),1.357,3.767,.15,0xbca887,M.CONCRETE,3)
 f.flat(-4.23,.124,2.323,5.923,5.671,0x5c7538,M.GRASS)
 f.flat(4.583,.128,2.856,6.552,5.014,0x65773d,M.GRASS)
 border(f.sub(-3.652,1.381),l,6.494,1.828,1.205,0x495932,0,45116)
 border(f.sub(4.781,1.119),l,6.355,1.387,1.434,0x4e5a28,0,45118)
 border(f.sub(7.445,-8.211,-h),l,13.631,.911,2.268,ever,0,45119,true)
 pickets(f.sub(-7.361,-8.554,h),l,16.244,.878,white,2.237)
 border(f.sub(-6.721,-8.447,h),l,13.327,.938,.897,0x4f6e31,0,45128)
 if(l){
  clippedFir(f,-6.379,.064,3.281,l,4511)
  pots(f,2.315,.391,R,l,.699,clay)
  for(let i=0;i<14;i++)tuft(f,R.b(1.342,7.587),.128,R.b(1.775,3.022),R.b(.115,.368),R.b(.256,.637),R.pick([0x566629,0x7f953e,0x697334]),R)
 }
}


// Sunburst boards in the three gables. Slightly concave carved fans,
// rather than glazed fanlights, so the individual ribs catch the sun.
function sunburst(q,l,r,small=false){
 let n=small?13:21
 for(let i=0;i<n;i++){
  let a=i*pi/n,b=(i+1)*pi/n
  let pivot=q.p(0,0,.061),u=q.p(r*cos(a),r*sin(a),.071),v=q.p(r*cos(b),r*sin(b),.071)
  q.b.tri(pivot,u,v,i%2?0xe8deca:0xe1d8c4,M.PLANK)
  if(l)q.beam([.126*cos(a),.126*sin(a),.082],[r*cos(a),r*sin(a),.095],small?.015:.033,.033,white,M.PLANK)
 }
 q.ring(0,0,.104,r,r,small?.058:.09,white,M.PLANK,l?24:10)
 q.box(0,-.014,.067,r*2+.363,.068,.19,white,M.PLANK)
 q.arch(0,-.008,.14,.374,.182,white,M.PLANK,10)
 if(small&&l===2)for(let j=0;j<14;j++){
  let a=j*pi/13
  q.disk(.379*cos(a),.379*sin(a),.12,.019,.019,0xb7a88c,M.PLANK,6)
 }
}
// The little hip over the projecting bay is interrupted by a tiny
// triangular fan. It turns back to the lower shed above the porch.
function kassonBay(q,l){
 const t=4.39,c=biscuit
 const f=q.sub(-1.046,.176)
 const pts=[[-1.626,-1.205],[-1.077,-.289],[-.43,0],[.536,0],[1.476,-.911]]
 skin(f,0,-1.22,2.923,.554,.08,t-.102,c,M.CLAP)
 skin(f,-.291,-.516,1.253,.614,.132,t-.078,c,M.CLAP)
 let ridge=f.p(-.196,5.179,-1.149)
 for(let i=1;i<pts.length;i++){
  let [u,v]=pts[i-1],[U,V]=pts[i],A=f.p(u,0,v),B=f.p(U,0,V)
  let p=segment(q.b,A[0],A[2],B[0],B[2])
  p.box(0,t/2,-.087,p.len+.032,t,.198,c,M.CLAP)
  p.box(0,t-.032,.148,p.len+.386,.153,.247,linen,M.PLANK)
  p.box(0,t-.186,.093,p.len+.163,.142,.179,tint(linen,.917),M.PLANK)
  p.box(0,1.283,.064,p.len+.197,.149,.133,trim,M.PLANK)
  let A1=f.p(u*1.113,t+.084,v+.179),B1=f.p(U*1.113,t+.084,V+.179)
  q.b.tri(A1,B1,ridge,0x8b7255,M.ROOF,unit(-p.v,.943,p.u),[0,0,p.len/1.959,0,.5,.714])
  if(i!==2){
   let w=p.len-.249
   sash(p,0,2.755,.042,w,1.616,1,white,l,1,0x859495)
   p.box(0,3.687,.126,w+.254,.103,.154,white,M.PLANK)
  }
  if(l)for(let s of pair)p.box(s*(p.len/2-.044),2.733,.041,.091,2.971,.089,trim,M.PLANK)
 }
 profile(f,[[-.774,t+.024],[0,5.237],[.764,t+.024]],1.014,0x806451,c,0x95735d,l,M.CLAP,M.ROOF,.133)
 sunburst(f.sub(0,.144,0,t+.059),l,.338,true)
}
function kassonEntry(q,l){
 const f=q.sub(-3.697,-.181)
 f.box(0,.616,-1.174,2.458,1.218,2.398,biscuit,M.CLAP)
 f.box(0,1.23,-1.239,2.456,.112,2.681,birch,M.PLANK)
 f.box(0,3.75,-1.104,2.717,.128,2.573,linen,M.PLANK)
 for(let s of pair){
  f.box(1.11*s,2.468,.079,.132,2.549,.132,white,M.PLANK)
  f.box(1.105*s,1.714,.076,.185,.913,.194,linen,M.PLANK)
  f.box(1.102*s,2.166,.069,.244,.093,.247,white,M.PLANK)
  f.box(1.108*s,3.68,.083,.191,.113,.217,white,M.PLANK)
 }
 f.beam([-1.384,3.794,.126],[1.273,4.524,.126],.154,.147,white,M.PLANK)
 f.box(0,3.763,.097,2.481,.123,.157,white,M.PLANK)
 if(l)for(let j=0;j<7;j++){
  let x=j*.294-.883,y=.257+.278*x
  f.box(x,3.767+y/2,.101,.038,y,.061,white,M.PLANK)
 }
 let door=f.sub(0,-2.469,0,1.286)
 door.box(0,1.166,.062,1.258,2.333,.121,linen,M.PLANK)
 door.box(0,1.112,.137,1.053,2.212,.111,white,M.PLANK)
 door.front(0,1.117,.194,.851,1.833,0x4a5351,M.WINDOW,[0,0,1,1])
 door.box(0,2.318,.106,1.401,.112,.172,white,M.PLANK)
 if(l){
  for(let s of pair)door.box(.154*s,1.128,.207,.032,1.811,.027,linen,M.PLANK)
  for(let y of [.665,1.126,1.591])door.box(0,y,.208,.881,.026,.026,linen,M.PLANK)
  door.box(.469,.941,.226,.047,.239,.053,iron,M.METAL)
  door.ball(.462,1.027,.275,.039,brass,M.CHROME)
  door.box(.881,.988,.123,.278,.392,.184,iron,M.METAL)
  door.box(.887,1.185,.151,.319,.068,.203,0x594834,M.METAL)
  sign(door,.862,1.618,.135,.345,.107,'459',bronze,'Fraunces',753,19)
  door.box(-.945,1.576,.091,.31,.186,.092,brass,M.PLANK)
  sign(door,-.945,1.578,.145,.271,.107,'1896',wet,'Fraunces',653,5)
  f.pole(0,-1.748,3.332,.388,.026,iron,M.METAL,.029,7)
  f.pole(0,-1.748,3.198,.224,.079,0xfbe5b7,M.GLOW,.129,7)
  f.pole(0,-1.748,3.424,.069,.131,iron,M.METAL,.083,7)
 }
 landing(f.sub(0,.108),l,1.924,1.888,1.288,7,0xc3a372,white)
 const flank=f.sub(-1.158,-1.168,h)
 spindles(flank,0,0,1.265,2.256,.826,linen,l,false)
 if(l)lattice(flank,l,2.302)
}
const birch=0xccaf8d
function orb(q,l,u,v,w,h,c,R){
 q.pole(u,v,.129,.222,w*.821,0xad7a51,M.BRICK,w*.887,14)
 q.ball(u,.274+h*.46,v,w,c,M.MOSS,h*.517,w*.933,l===2?10:7)
 if(!l)return
 for(let j=0;j<17;j++){
  let a=j*2.3999,d=j/17
  let y=.384+h*.854*d
  let radius=w*(.58+.243*sin(pi*d))
  q.b.spray(q.p(u+radius*sin(a),y,v+radius*cos(a)),q.a-a,R.b(-.166,.172),w*.624,h*.418,R.b(-1,1),tint(c,R.b(.958,1.352)),M.SHRUB,unit(sin(a-q.a),d,cos(a-q.a)),1,j%2)
 }
}
function kassonGarden(q,l,R){
 // White pickets, two separately clipped boxwoods with brick bases,
 // bullnose path beside the asphalt and a gate behind the stairs.
 const drive=q.sub(-6.995,-11.787)
 drive.flat(0,.144,0,2.884,37.68,asphalt,M.ROAD)
 drive.flat(.099,.146,-15.422,4.752,3.061,asphalt,M.ROAD)
 drive.box(1.428,.164,-1.889,.081,.069,30.381,0x918674,M.CONCRETE)
 q.flat(-4.973,.142,3.892,1.595,6.223,asphalt,M.ROAD)
 q.flat(-3.405,.148,4.212,2.055,5.798,0xb57253,M.BRICKWALK)
 q.flat(-1.782,.146,5.117,1.342,3.904,0xc5bcac,M.CONCRETE)
 q.flat(-2.554,.151,6.429,2.167,1.309,0xc3b7a6,M.CONCRETE)
 q.flat(2.393,.131,3.498,8.039,6.888,soil,M.SOIL)
 q.box(.73,.179,6.937,3.037,.13,.147,0x9b7755,M.BRICK)
 border(q.sub(2.279,6.219),l,6.705,1.459,.947,0x485323,0,4598,true)
 border(q.sub(5.72,3.252,-h),l,6.969,.958,1.489,0x48592c,0,4599,true)
 border(q.sub(1.124,1.715),l,4.446,2.211,2.643,0x354f28,0,45019)
 orb(q,l,-6.262,6.516,.501,.927,0x59682d,R)
 orb(q,l,-3.706,5.814,.531,.831,0x637535,R)
 orb(q,l,-.331,6.193,.788,1.056,0x687730,R)
 const gate=q.sub(-6.957,-1.71)
 curbGate(gate,l,3.715,1.487,iron,.14)
 pickets(q.sub(-8.738,6.214),l,.989,.847,white,.993)
 gardenTree(q,3.511,2.447,4.393,1.518,0x727630,45901,l)
 if(l){
  pots(q,-1.694,2.189,R,l,.697,clay)
  pots(q,-.726,3.128,R,l,.571,0x995539)
  for(let j=0;j<9;j++)tuft(q,R.b(-1.343,.931),.146,R.b(2.251,4.113),.296,.422,R.pick([0x79823f,0x859755]),R)
 }
}
function kasson459(b,r,l,nav){
 const q=new Frame(b,459.114,547.375,.0021)
 const R=rng(45915),left=q.sub(-5.009,-5.199,h),right=q.sub(5.146,-6.847,-h),wall=biscuit
 if(nav){
  nav.rect(q,-3.706,.829,2.035,1.982,.079)
  nav.rect(q,-6.957,-1.705,3.713,.099,.062)
  nav.rect(q,-6.263,6.515,.819,.641,.071)
  nav.rect(q,-3.705,5.815,.843,.706,.068)
  nav.rect(q,-.33,6.191,1.203,.883,.084)
  nav.post(q,3.511,2.447,.146)
  return
 }
 skin(q,.073,-7.905,10.148,10.554,.1,4.386,wall,M.CLAP)
 skin(q,1.563,-1.786,7.155,2.158,.106,4.491,wall,M.CLAP)
 skin(q,.512,-14.151,5.843,2.162,.092,3.573,wall,M.CLAP)
 skin(q,2.249,-15.602,3.57,1.758,.082,3.243,wall,M.CLAP)
 q.beam([.508,4.037,-12.961],[.508,3.637,-15.484],.145,6.257,0x88765e,M.ROOF)
 q.beam([2.246,3.553,-14.572],[2.246,3.182,-16.739],.136,3.833,0x817460,M.ROOF)
 const apex=.881
 profile(q.sub(0,-.501),[[-3.296,4.448],[apex,8.533],[5.474,4.323]],12.681,0x9a7055,wall,white,l,M.CLAP,M.ROOF,.324)
 profile(left,[[-4.064,4.159],[0,7.922],[3.811,4.064]],5.214,0x946f56,wall,white,l,M.CLAP,M.ROOF,.402)
 q.beam([-3.228,4.431,-6.876],[-5.792,3.568,-6.876],.164,13.594,0x8f715a,M.ROOF)
 q.beam([-3.299,4.369,.013],[-5.731,3.54,.013],.145,.211,white,M.PLANK)
 q.box(-5.627,3.602,-6.738,.134,.173,13.444,white,M.PLANK)
 q.box(5.465,4.324,-6.8,.144,.183,13.251,white,M.PLANK)
 sunburst(q.sub(apex,-.444,0,6.425),l,1.013)
 sunburst(left.sub(0,.038,0,6.065),l,.965)
 q.box(apex,6.374,-.443,3.623,.094,.117,linen,M.PLANK)
 left.box(0,5.998,.103,3.347,.103,.163,linen,M.PLANK)
 q.box(1.722,1.185,-.664,6.991,.134,.131,trim,M.PLANK)
 for(let s of pair){
  let panel=q.sub(2.818,-.707)
  sash(panel,s*1.069,2.836,.02,1.23,1.761,1,white,l,1)
 }
 kassonBay(q,l)
 kassonEntry(q,l)
 for(let q of [left,right]){
  q.box(0,1.216,.035,6.76,.136,.146,linen,M.PLANK)
  q.box(0,4.252,.102,7.322,.193,.231,white,M.PLANK)
  q.box(0,4.113,.089,7.114,.081,.161,linen,M.PLANK)
 }
 for(let [x,w,h]of [[-4.996,1.277,1.523],[-2.204,1.287,1.704],[1.161,.763,1.117]])sash(left,x,2.873,.042,w,h,1,linen,l,1)
 for(let x of [-4.652,-1.762,1.933,4.864])sash(right,x,2.614,.051,1.357,1.635,1,linen,l,1)
 if(l){
  downspout(left,-3.561,.023,4.08,white,l)
  downspout(right,-5.819,.019,4.17,white,l)
  const back=q.sub(2.253,-16.484,pi)
  transomDoor(back.sub(-.343,.026),0,.28,burgundy,white,l)
  sash(back,.912,1.763,.023,.864,.987,1,linen,l,1)
  cart(left.sub(-7.319,.576,.169),l,0x486049)
 }
 kassonGarden(q,l,R)
}


// Across the back fence each property has a different roof type. The
// western flat roof fronts Kipling. The lower shallow gable lines up
// with the long Kasson driveway and the last wing faces the grass.
function foldingPanels(f,l,w,c){
 f.box(0,1.216,.014,w+.128,2.18,.131,iron,M.PLANK)
 f.box(0,1.173,.077,w,2.06,.068,c,M.PLANK)
 if(l){
  for(let i=-1;i<=1;i++)f.box(w*i*.252,1.165,.136,.062,1.976,.061,tint(c,.88),M.PLANK)
  for(let y of [.194,.961,1.775,2.161])f.box(0,y,.14,w,.073,.058,tint(c,.882),M.PLANK)
  for(let j=0;j<8;j++)f.front((j-3.51)*w/8,1.968,.154,w/8-.068,.243,0x54605c,M.WINDOW,[0,0,1,1])
  for(let s of pair){
   f.box(s*(w*.5+.088),1.271,.082,.116,2.266,.073,linen,M.PLANK)
   f.box(s*.077,1.163,.179,.027,.174,.078,iron,M.METAL)
  }
 }
}
export const charlesCars=[[439.843,520.874,pi+.009,2,0xd1d1c4,.146]]
function charlesGarage(b,r,l,nav){
 const f=new Frame(b,444.392,521.182,h-.01)
 if(nav){parkKip(nav,charlesCars[0]);return}
 skin(f,.047,-2.42,7.487,4.612,.039,2.661,0xb5c0c1,M.CLAP)
 f.box(0,2.774,-2.364,7.893,.163,4.991,linen,M.PLANK)
 f.box(0,2.877,-2.355,7.901,.057,4.973,0xc6b9a4,M.TIN)
 foldingPanels(f.sub(-.014,-.111),l,5.046,0xa8b5b8)
 for(let s of pair){
  sconce(f,s*2.917,1.947,.04,l)
  f.box(s*3.568,1.387,.033,.112,2.589,.117,linen,M.PLANK)
 }
 const apron=new Frame(b,439.298,521.112,h)
 apron.flat(0,.146,0,4.236,10.147,0xb7ab95,M.CONCRETE)
 for(let j=-1;j<2;j++)apron.flat(0,.151,j*2.419,4.236,.026,0x907c68,M.GRAVEL)
 apron.flat(-.015,.149,-4.452,6.072,1.21,0xafa28b,M.CONCRETE)
 if(l){
  let side=f.sub(3.754,-2.28,-h)
  transomDoor(side,0,.148,navy,linen,l,2)
  cart(f.sub(3.126,.597,.047),l,0x3c5665,1.045)
  cart(f.sub(-3.117,.631,-.149),l,0x3e543d,.975)
  border(f.sub(3.721,6.347),l,4.629,1.121,1.817,fir,0,4512)
 }
}
function kassonGarage(b,r,l,nav){
 if(nav)return
 const p=new Frame(b,452.766,522.991,-.0171)
 skin(p,.041,-2.886,5.663,5.807,.03,2.131,0xc4bda7,M.CLAP)
 profile(p,[[-3.028,2.14],[0,2.803],[2.987,2.138]],5.854,0x948571,0xd0c5ad,white,l,M.CLAP,M.ROOF,.245)
 foldingPanels(p,l,4.67,0xc0bdae)
 p.flat(-.151,.14,1.512,5.781,3.024,asphalt,M.ROAD)
 if(l){
  for(let s of pair)downspout(p,2.682*s,.035,2.145,linen,l)
  sconce(p,0,2.492,.061,l)
 }
}
function utilityWing(b,r,l,nav){
 if(nav)return
 const f=new Frame(b,466.307,521.49,-.026)
 skin(f,.018,-3.083,3.794,6.17,.087,2.737,putty,M.CLAP)
 skin(f,-3.431,-3.273,3.211,4.213,.087,2.634,biscuit,M.CLAP)
 profile(f,[[-2.117,2.574],[0,3.582],[2.112,2.574]],6.24,ashwood,putty,white,l,M.CLAP,M.ROOF,.214)
 profile(f.sub(-5.163,-3.271,h),[[-2.179,2.516],[0,3.418],[2.176,2.516]],3.771,slate,biscuit,white,l,M.CLAP,M.ROOF,.138)
 sash(f,.07,1.43,.028,2.164,1.313,2,linen,l,1)
 transomDoor(f.sub(-3.486,-1.158),0,.205,0x60594d,linen,l,2)
}
export const channingWest={50691:charles451,50690:kasson459,50692:charlesGarage,50676:kassonGarage,67241:utilityWing}
