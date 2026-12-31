// The scalloped white fence and garden beds on the east side of Emerson.
import {M,pi,cos,sin,rng,tint} from './palette.js'
import {unit} from './mesh.js'
import {bladeId,bladeBank,widthOf} from './leaf.js'
import {wood} from './porchFrame.js'
import {bush,tuft} from './garden.js'
import {strapLeaves} from './straps.js'

const paint=0xedeae1,oak=0xa57349,stalk=0x6c7848
function cappedPost(q,x,l){
 wood(q,x,.621,0,.143,1.061,.146,paint)
 if(!l)return
 wood(q,x,1.154,0,.177,.084,.181,paint)
 wood(q,x,1.201,0,.204,.036,.204,paint)
 // Four faces turn up to a shallow peak.
 const p=i=>q.p(x+.102*(i%4<2?-1:1),1.219,.102*(i%4===0||i%4===3?-1:1))
 for(let i=0;i<4;i++)q.b.tri(p(i),p(i+1),q.p(x,1.27,0),paint,M.PLANK)
}

function pickets(q,a,b,l){
 const w=b-a,n=Math.round(w/.134)
 for(let y of [.304,.802])wood(q,(a+b)/2,y,-.021,w,.093,.072,paint)
 for(let j=1;j<n;j++){
  const x=a+j*w/n,H=.924+.17*(2*j/n-1)**2
  q.box(x,(H+.154)/2,.036,.079,H-.154,.042,paint,M.PLANK,15)
  const tip=z=>q.p(x,H+.046,z),left=z=>q.p(x-.0395,H,z),right=z=>q.p(x+.0395,H,z)
  q.b.tri(left(.057),right(.057),tip(.057),paint,M.PLANK)
  if(!l)continue
  q.b.tri(right(.015),left(.015),tip(.015),paint,M.PLANK)
  q.b.quad(tip(.057),tip(.015),left(.015),left(.057),paint,M.PLANK)
  q.b.quad(right(.057),right(.015),tip(.015),tip(.057),paint,M.PLANK)
 }
}

// The gate is left open at the centre of the brick walk.
export function scallopedFence(q,l,nav){
 for(const run of [[-5.158,-3.011,-.936],[.936,2.878,4.647,6.116]]){
  const a=run[0],b=run[run.length-1]
  if(nav){nav.rect(q,(a+b)/2,0,b-a+.152,.139,.042);continue}
  for(let [j,x]of run.entries()){
   cappedPost(q,x,l)
   if(j)pickets(q,run[j-1],x,l)
  }
 }
}

// Individual blades use the same leaf banks as the surrounding shrubs.
// Their bases are pinned to the canes, which are visible against the paint.
function leaf(q,x,y,z,t,L,r){
 const v=q.sub(x,z,t,y),id=r.pick([38,39,43,44]),u=bladeBank(id)
 const w=L*widthOf(id)/2,k=r.b(-.42,.64),bend=r.b(.078,.247)
 const pt=(s,j)=>v.p(L*j,L*(k*j+bend*Math.sin(pi*j))+w*.226*s,w*s)
 const n=unit(-k*v.u-.181*v.v,1,-k*v.v+.181*v.u)
 for(let j of [0,.5])
  q.b.quad(pt(-1,j),pt(1,j),pt(1,j+.5),pt(-1,j+.5),
    0xa4b575,bladeId(id),n,[u,j,u+1,j+.5],.841+j*.269)
}
export function blossom(f,x,y,z,R,c,r){
 // Two small cupped whorls. Tilt the open face away from the stalk.
 const q=f.sub(x,z,r.b(-1.04,1.04),y)
 const n=unit(-q.v,.772,q.u)
 const p=(a,d,h)=>q.p(R*cos(a)*d,R*(.79*sin(a)*d+.612*h),R*(.79*h-.612*sin(a)*d))
 for(let k of [0,1]){
  const count=k?5:7,s=k?.635:1
  for(let i=0;i<count;i++){
   const t=i*2*pi/count+k*.426,H=r.b(.208,.393)+k*.293
   const a=p(t,.073,.076),b=p(t-.493,s*.787,H),d=p(t+.493,s*.787,H)
   q.b.quad(a,b,p(t,s,H+.087),d,tint(c,r.b(.865,1.168)),M.MATTE,n,null,[.535,.865,1,.92])
  }
 }
 q.ball(0,.011,.019,R*.207,0xdd9f47,M.MATTE,R*.175,R*.234,5)
}

// Saplings and ornamental climbers. One stem through each group of
// shoots so that the leaf clusters follow the direction of the planting.
function creeper(q,x,y,z,h,r,l,bloom=0){
 const n=Math.max(4,Math.ceil(h/.143))
 let a=[x,y,z],theta=r()*pi
 for(let i=1;i<=n;i++){
  const tt=i/n
  const X=x+.066*sin(5.17*tt+theta),Z=z+r.b(-.023,.023)
  const b=[X,y+h*tt,Z]
  q.pipe(a,b,.009,stalk,M.PLANK,.007,4,false)
  a=b
  if(i===1)continue
  for(let s of [-1,1]){
   const t=theta+i*.507+s*pi*.514
   leaf(q,X,a[1],Z,t,r.b(.093,.161),r)
  }
  if(l===2&&bloom&&(i===n||i>n*.43&&r()>.753)){
   const dx=r.b(-.062,.071),k=r.b(.069,.126)
   q.pipe(a,[X+dx,a[1]+k,Z+.031],.004,stalk,M.PLANK,.003,4,false)
   blossom(q,X+dx,a[1]+k,Z+.031,r.b(.035,.058),bloom,r)
  }
 }
}

export function vegetableBed(q,l,nav,i){
 if(nav){nav.rect(q,0,0,1.969,1.473,.035);return}
 wood(q,0,.237,0,1.935,.238,1.498,0x927259)
 q.flat(0,.36,0,1.747,1.359,0x61432a,M.SOIL)
 if(!l)return
 const r=rng(8029+i)
 for(let s of [-1,1]){
  wood(q,0,.367,s*.712,2.01,.071,.109,0xb48659)
  wood(q,s*.952,.369,0,.111,.073,1.425,0xaf855b)
  wood(q,.662*s,.839,.537,.04,.983,.052,oak)
 }
 wood(q,0,1.276,.527,1.435,.049,.047,oak)
 for(let j=-2;j<=2;j++){
  wood(q,j*.224,.813,.516,.009,.92,.01,0xbbb594)
  if((j+i)%3)creeper(q,j*.224,.367,.492,r.b(.54,.911),r,l,i===2?0xcd5823:0)
 }
 for(let j=0;j<8;j++){
  const x=-.682+.458*(j%4)+r.b(-.036,.036),z=(Math.floor(j/4)-1)*.448
  if(i===0)bush(q,x,.353,z,.192,r.b(.138,.362),r.pick([0x516846,0x996654,0x637c41]),r,l)
  else if(i===1&&l===2)strapLeaves(q,x,.361,z,.163,r.b(.196,.339),0x5f7d5e,r)
  else tuft(q,x,.378,z,.294,.325,0x697845,r)
 }
}

export function roseBorder(f,l){
 const r=rng(2401)
 // Low rose canes spill over the masonry edge. Keep one taller plant by
 // the glass porch and leave a clear sightline down the brick walk.
 for(let [x,z,w,h,c]of [[18.641,768.785,.625,1.383,0x4d5b35],
  [18.941,767.715,.429,.574,0x58693e],[18.824,773.25,.399,.542,0x657538],
  [18.721,774.881,.365,.652,0x486538],[10.044,766.998,.792,1.495,0x374d30],
  [9.769,767.852,.677,1.181,0x52613a],[10.723,766.812,.63,1.319,0x495825]]){
   bush(f,x,.138,z,w,h,c,r,l,x>18&&h<1?0xce7968:0)
 }
 if(l!==2)return
 for(let i=0;i<9;i++){
  const x=18.654+r.b(-.152,.169),z=i<4?767.386+i*.429:772.682+(i-4)*.521
  creeper(f.sub(x,z,pi/2),0,.17,0,r.b(.414,.869),r,l,r.pick([0xca502a,0xdab99c,0xd58279]))
  bush(f,x,.157,z,r.b(.192,.291),r.b(.213,.363),0x5f7138,r,l)
 }
 for(let i=0;i<28;i++)tuft(f,r.b(9.346,17.744),.136,r.b(766.552,767.282),.189,r.b(.256,.546),0x686f4c,r)
}

export function trellis(q,l,i){
 const edge=i?1:-1
 const r=rng(3148+i)
 const f=q.sub(1.453*edge,.289)
 for(let x of [-.369,0,.369])wood(f,x,1.473,0,.042,2.64,.038,0x6a432e)
 for(let j=1;j<=11;j++)wood(f,0,.167+.226*j,.03,.862,.046,.034,0x876144)
 if(!l)return
 // Honeysuckle thins out on the southern lattice. Keep the window
 // openings clear where the lattice stops next to the outer casing.
 for(let x of [-.316,-.145,.114,.284]){
  const s=x*edge
  const h=i?.76+s*.496:r.b(1.651,2.783)
  creeper(f,x,.148,.046,h,r,l,i?0:0xd19270)
 }
}

// Overlapping fans of sword-shaped leaves in the long grass at 1035.
// Each blade bows out near its tip. Outer leaves turn straw-coloured.
function fan(f,x,z,h,c,r){
 const phase=r()*pi,[X,Y,Z]=f.p(x,.123,z)
 const b=f.b
 for(let i=-5;i<=5;i++){
  const a=phase+r.b(-.32,.32)+(i<0?pi:0),u=cos(a),v=sin(a)
  const t=Math.abs(i)*.194,s=r.b(.015,.028),curve=h*r.b(.21,.51)*t
  const H=h*r.b(.81,1.086)*(1-.396*t),sweep=r.b(-.111,.111)*h
  const C=t>.681&&r()<.516?0x9b874e:tint(c,r.b(.83,1.176))
  b.space(8,18)
  for(let j=0;j<=3;j++){
   const p=j/3,A=curve*p*(.533+.467*p)+.053*t
   const B=p*p*sweep,w=j===3?.0009:s*(.591+p*.801)
   const y=H*p*(1-.165*t*p*p)
   const rise=H*(1-.495*t*p*p),run=curve*(.533+.934*p)
   for(let k of [-1,1]){
    const pt=[X+u*A-v*(B+k*w),Y+y,Z+v*A+u*(B+k*w)]
    const n=unit(-rise*u-k*.093*v,run+.062,-rise*v+k*.093*u)
    const idx=b.vert(pt,n,tint(C,.764+p*.316),126,k,p,.569+.431*p)
    if(j&&k>0){b.idx(idx-3,idx-2,idx);b.idx(idx-3,idx,idx-1)}
   }
  }
 }
}
export function irisBorder(f,l){
 const r=rng(61789)
 for(let s of [-1,1]){
  // Leave a strip of lawn along the brick walk and broaden the bed
  // where it meets the low shrubs by the steps.
  const p=(x,d)=>[x,787.527+s*d]
  const contour=[p(10.318,1.531),p(11.709,1.229),p(14.368,1.092),
   p(18.297,1.209),p(18.681,3.726),p(16.319,3.88),p(14.823,2.788),
   p(12.256,2.465),p(10.812,2.568)]
  f.b.poly([contour.flat()],.114,0x725a43,M.SOIL)
  for(let j=0;j<32;j++){
   const x=10.981+j*.222+r.b(-.127,.127)
   const z=787.532+s*r.b(1.332,x>15?3.144:2.411)
   const c=r.pick([0x527656,0x778a45,0x4d6c3f,0x788948,0x486d4d])
   if(l===2){
    fan(f,x,z,r.b(.344,.762),c,r)
    fan(f,x+r.b(-.139,.118),z+s*r.b(.04,.221),r.b(.312,.624),c,r)
   }else tuft(f,x,.124,z,.451,r.b(.285,.57),c,r)
   if(!l||j%2)continue
   bush(f,x-.093,.121,z+s*.081,r.b(.149,.319),r.b(.183,.475),
    r.pick([0x6e803b,0x536539,0x67865c]),r,l,j%4?0xc5805d:0)
   if(l===2&&j%6===0){
    const h=r.b(.59,.803)
    f.pipe([x,.131,z],[x-.046,h,z],.006,stalk,M.PLANK,.004,4,false)
    blossom(f.sub(x-.046,z,pi/2),0,h,0,.048,r.pick([0xc96d4c,0xcb8e38,0xac6263]),r)
   }
  }
  const D=787.54+s*3.307
  for(let j=0;j<7;j++){
   const x=r.b(17.366,18.693),z=D+s*(j*.399+.136)
   bush(f,x,.116,z,r.b(.224,.478),r.b(.31,.664),r.pick([0x4e672b,0x465832,0x596439]),r,l,j===2?0xd1b486:0)
  }
 }
}

// The sidewalk is 34 mm above the lawns here. Join it to the walk with
// a short fall. The apron starts just inside the measured sidewalk edge.
export function approach(f,z,w,end,c,m){
 const x0=8.774,x1=9.042,y=.1082,a=.141
 const p=(x,Y,s)=>f.p(x,Y,z+s*w/2)
 const pitch=m===M.HERRINGBONE?1:2.9
 f.b.quad(p(x0,a,1),p(x1,y,1),p(x1,y,-1),p(x0,a,-1),c,m,null,
  [-(x1-x0)/pitch,0,0,w/pitch])
 f.flat((x1+end)/2,y,z,end-x1,w,c,m,[0,0,(end-x1)/pitch,w/pitch])
}
