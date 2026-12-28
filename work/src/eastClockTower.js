// 200, 220 and 228 Hamilton. The six regular bays are nested between
// the taller open clock and the smaller double-width office entrance.
import {Frame} from './mesh.js'
import {M,pi,tint} from './palette.js'
import {reveal} from './millwork.js'
import {sephoraBase} from './eastSephora.js'
import {gray,buff,pale,zinc,satin,dark,h,pair,blocks,tower,vee} from './eastClock.js'

const sill=5.628,head=7.949,deck=8.764,eave=12.271,ridge=14.553
const copper=0x8a8277
const main=0xdcc4ab
const slate=0x50595e
const ash=0x907d65
const glass=[0x778889,0x758790,0x839293,0x69828b]
function sash(f,l,w,b,y,n,k,transom=0,room=false){
 const H=y-b,m=b+H*.5
 f.front(0,m,.016,w,H,glass[k%4],room?M.WINDOW:M.GLASS,[0,0,1,1])
 if(!l){
  for(let j=1;j<n;j++)f.front(w*(j/n-.5),m,.029,.066,H,zinc,M.METAL)
  return
 }
 for(let t of [b,y])f.box(0,t,.057,w,.065,.112,zinc,M.METAL,29)
 for(let j=0;j<=n;j++){
  const x=w*(j/n-.5),edge=!j||j===n
  f.box(x,m,.062,edge?.079:.047,H,.117,zinc,M.METAL,29)
  if(l===2)f.front(x,m,.124,.023,H,tint(satin,1.167),M.METAL)
 }
 if(l)for(let s of pair)f.box(w*s*.472,(b+(transom||y))*.5,.061,.037,(transom||y)-b,.124,slate,M.METAL,29)
 if(transom){
  f.box(0,transom,.081,w,.097,.148,slate,M.METAL,29)
  if(l)f.box(0,transom+.027,.159,w+.027,.034,.029,satin,M.METAL,29)
 }
}
function sillCourse(q,l,w,y){
 q.box(0,y,-.055,w,.127,.292,pale,M.LIMESTONE,49)
 if(l)q.box(0,y-.099,.046,w,.051,.147,tint(main,.851),M.LIMESTONE,49)
}
function bracket(q,l){
 q.box(0,11.871,.041,.194,.781,.114,ash,M.PLANK)
 q.box(0,12.224,.417,.132,.128,.989,copper,M.PLANK)
 q.beam([0,11.582,.051],[0,12.201,.856],.11,.108,0x827260,M.PLANK)
 if(!l)return
 q.box(0,11.577,.119,.125,.221,.182,zinc,M.METAL)
 q.box(0,11.829,.093,.163,.284,.137,0x6a5948,M.METAL)
 q.box(0,12.127,.733,.151,.114,.138,satin,M.METAL)
 if(l===2)for(let y of [11.547,11.627])q.disk(0,y,.215,.019,.019,0x5c5144,M.METAL,7)
}
function row(q,l,w,n,k=0){
 // Second-floor lights sit behind deep masonry reveals. The strip
 // above them is the open gallery in front of the third-floor windows.
 blocks(q,l,-w/2,w/2,3.651,sill,main,[3.896,4.628,5.634],2*n)
 sillCourse(q,l,w,sill-.034)
 const v=q.sub(0,-1.029)
 blocks(v,l,-w/2,w/2,10.671,12.387,main,[11.412],2*n)
 v.front(0,8.914,.006,w,.524,0x91897b,M.STUCCO)
 q.flat(0,deck,-.596,w,1.482,0x887e6e,M.AGGREGATE)
 q.box(0,deck-.131,-.822,w,.249,1.792,0xafa28d,M.STUCCO,49)
 q.box(0,10.675,-.508,w,.123,1.113,0x6c5b4b,M.PLANK,49)
 q.box(0,12.306,.083,w,.141,1.879,0xa0917e,M.PLANK,49)
 q.box(0,12.373,.96,w,.167,.176,0x76766c,M.METAL,49)
 q.box(0,12.439,1.026,w,.061,.129,0x988f80,M.METAL,49)
 blocks(q,l,-w/2,w/2,head,deck-.241,main,[8.077],2*n)
 blocks(q,l,-w/2,w/2,10.719,eave,main,[11.412],n*2)
 const pitch=w/n,U=Math.min(pitch*.588,2.313)
 const cut=Math.min(pitch*.492,1.964)
 for(let i=0;i<n;i++){
  const x=(i+.5)*pitch-w/2,b=q.sub(x,0)
  for(let s of pair){
   blocks(b,l,s<0?-pitch/2:U/2,s<0?-U/2:pitch/2,sill,head,main,[6.884])
   blocks(b,l,s<0?-pitch/2:cut/2,s<0?-cut/2:pitch/2,deck-.013,9.947,main,[9.743])
   blocks(b.sub(0,-.394),l,s<0?-pitch/2:cut/2,s<0?-cut/2:pitch/2,9.947,10.722,buff)
   b.sub(cut*.5*s,-.164,s*h).front(0,9.349,.004,.332,1.233,main,M.LIMESTONE)
   b.box(s*(pitch+cut)*.25,9.989,-.081,(pitch-cut)/2,.079,.288,0xdac9b5,M.LIMESTONE,49)
  }
  const w2=reveal(b,0,U,sill,head,.264,pale,M.LIMESTONE)
  sash(w2,l,U-.029,sill+.058,head-.037,4,i+k,7.531,true)
  b.box(0,head+.038,.026,U+.151,.068,.183,pale,M.LIMESTONE)
  b.box(0,sill+.044,-.032,U+.047,.083,.161,0xbfae98,M.LIMESTONE)
  sash(v.sub(x,0),l,pitch-.033,9.092,10.71,3,i+k+2,0,true)
  vee(b,l,cut-.041,deck+.126,.547,1.085,-.144,0xa7a9a4)
  if(l)b.flat(0,deck+.146,-.382,cut,.704,0x89847d,M.AGGREGATE)
  if(l)for(let j of pair)bracket(b.sub(j*pitch*.25,0),l)
 }
}
function eastGable(f,l){
 const A=41.175,B=47.46,x=44.238,base=4.538,top=13.402
 const q=f.sub(x,151.717,pi)
 const R=1.816
 for(let [a,b]of [[x-B,-R],[R,x-A]]){
  blocks(q,l,a,b,base,top,gray,[5.902,7.212,8.576,9.949,11.277,12.778])
 }
 const v=f.sub(A,154.224,h)
 blocks(v,l,-2.507,2.507,4.504,top,gray,[5.91,7.225,8.544,9.947,11.276,12.775],3)
 for(let k=0;k<2;k++){
  const y=k?8.684:4.537,t=k?11.44:7.436
  const r=reveal(q,0,R*2,y,t,.309,gray,M.LIMESTONE)
  for(let s of pair)sash(r.sub(.916*s,0),l,1.711,y+.027,t-.058,2,1+k,t-.537,true)
  r.box(0,(y+t)/2,.173,.159,t-y,.382,0x747572,M.METAL)
 }
 blocks(q,l,-R,R,11.44,top,gray,[12.778],2)
 q.front(0,8.06,-.196,R*2,1.248,0x8c9896,M.GLASS)
 for(let x of [-R,0,R])q.box(x,8.061,-.125,.093,1.249,.237,dark,M.METAL,29)
 for(let y of [7.496,8.638])q.box(0,y,-.087,3.638,.122,.231,slate,M.METAL)
 vee(q,l,3.544,4.574,.569,1.063,-.088)
 q.box(-.08,13.396,-2.426,6.42,.091,5.066,zinc,M.METAL,61)
}
function lane(f,l){
 const q=f.sub(28.332,174.48)
 const w=38.244
 if(l<2){
  q.front(0,eave*.5,0,w,eave,main,M.LIMESTONE)
  for(let k=0;k<3;k++)for(let i=-4;i<=4;i++)q.front(4.126*i,[2.013,6.43,10.237][k],.059,2.767,2.186,0x655d50,M.GLASS)
  f.sub(47.454,163.058,-h).front(0,6.191,0,22.843,12.395,buff,M.LIMESTONE)
  return
 }
 const windows=[[-16.272,2.884],[-12.255,2.914],[-8.214,2.603],[-4.122,2.326],[.038,3.083],[4.087,2.926],[8.209,2.745],[12.413,2.848],[16.363,2.841]]
 for(let k of [0,1,2]){
  const low=k===0?.051:k===1?4.559:8.565,high=[4.559,8.565,eave][k]
  const b=k===0?1.138:low+.687,t=high-.971
  blocks(q,l,-w/2,w/2,low,b,main,[],18)
  blocks(q,l,-w/2,w/2,t,high,main,[high-.24],18)
  let left=-w*.5
  for(let [x,u]of windows){
   const door=k===0&&(x===-8.214||x===8.209)
   blocks(q,l,left,x-u/2,b,t,main,[])
   const c=q.sub(x,0)
   if(door){
    c.front(0,2.478,0,u,t-b,main,M.LIMESTONE)
    c.box(0,1.443,.081,1.632,2.713,.237,0x51483e,M.METAL)
    for(let s of pair)c.box(s*.386,1.421,.176,.746,2.56,.103,0x867b69,M.METAL)
    c.box(0,2.963,.183,1.947,.131,.642,0xbdb39e,M.METAL)
    if(l)c.box(-.199,1.331,.262,.208,.056,.096,satin,M.METAL)
   }else{
    const r=reveal(c,0,u,b,t,.149,buff,M.LIMESTONE)
    sash(r,l,u-.017,b+.015,t-.016,k===0?2:3,k+2,0,true)
    c.box(0,b-.018,.023,u+.12,.098,.186,pale,M.LIMESTONE)
   }
   left=x+u/2
  }
  blocks(q,l,left,w*.5,b,t,main)
 }
 const east=f.sub(47.454,163.058,-h)
 blocks(east,l,-11.421,11.421,.036,12.338,buff,[4.617,8.466],9)
 blocks(east,l,6.372,11.411,12.338,13.362,gray)
 if(l)for(let x of [-18.618,-2.051,18.499]){
  q.pole(x,.091,.09,12.294,.064,0x776d5e,M.METAL,.066,7)
  for(let y=1.33;y<11;y+=2.161)q.box(x,y,.081,.183,.039,.196,zinc,M.METAL)
 }
}

// The low hipped roof folds around a flat well, with a large screened
// group of condensers stepped back from the smaller office tower.
function roof(f,l){
 const X=9.21,Y=47.454,Z=152.188,D=174.48
 f.flat((X+Y)/2,12.982,(Z+D)/2,Y-X-4.291,D-Z-4.634,0x958c7e,M.GRAVEL)
 const pitch=(q,W,L,R,b=12.404,t=ridge)=>{
  const a=q.p(-W/2,b,.931),B=q.p(W/2,b,.931)
  const c=q.p(W/2-R,t,-3.596),d=q.p(-W/2+L,t,-3.596)
  q.b.quad(a,B,c,d,0x96816b,M.ROOF)
  q.sub((L-R)*.5,-3.593,pi).front(0,(12.71+t)*.5,0,W-L-R,t-12.71,0x8b8070,M.METAL)
  if(l){
   q.box((L-R)*.5,t-.032-(L&&R?.012:0),-3.591,W-L-R+.122,.151,.151,copper,M.METAL)
   for(let i=1,N=Math.round(W/.857);i<N;i++){
    const x=W*(i/N-.5)
    q.beam([x,b+.029,.942],[x+L-(L+R)*i/N,t+.019,-3.589],.037,.046,0xae997f,M.METAL)
   }
  }
 }
 pitch(f.sub((15.209+41.511)/2,Z,pi),26.302,0,0)
 pitch(f.sub(X,(158.148+D+.931)/2,h),D+.931-158.148,0,4.527)
 pitch(f.sub((X-.931+Y)/2,D),Y-X+.931,4.527,3.674)
 pitch(f.sub(Y,(156.624+D+.931)/2,-h),D+.931-156.624,4.527,0)
 f.box(44.296,12.916,154.417,6.236,.244,4.823,0x8e8a83,M.METAL)
 f.box(36.936,13.535,162.936,18.856,1.519,12.527,0x837c73,M.METAL,29)
 for(let [x,z,a,w]of [[36.988,156.794,pi,18.973],[36.981,169.137,0,18.975],[27.51,162.953,h,12.416],[46.404,162.966,-h,12.389]]){
  const q=f.sub(x,z,a)
  q.box(0,15.133+(a===h||a===-h?.014:0),0,w,1.862,.169,0x938779,M.METAL,49)
  if(l)for(let k=0;k<7;k++)q.box(0,14.499+.244*k+(a===h||a===-h?.014:0),.087,w,.093,.063,tint(copper,.762),M.METAL,49)
 }
 if(l)for(let [x,z,w]of [[38.443,159.851,8.959],[38.463,165.419,8.911],[30.404,166.707,2.984]]){
  f.box(x,14.979,z,w,1.784,2.349,0x999486,M.METAL,29)
  for(let k=0;k<Math.floor(w/1.47);k++)f.pole(x-w/2+.785+1.47*k,z,15.868,.061,.584,0x59564e,M.METAL,.569,10)
 }
}
export function sephora(b,r,l){
 const f=new Frame(b)
 sephoraBase(f,l)
 tower(f,l)
 row(f.sub(28.2435,152.188,pi),l,25.863,6)
 row(f.sub(9.21,166.385,h),l,16.19,4,1)
 eastGable(f,l)
 lane(f,l)
 roof(f,l)
}
