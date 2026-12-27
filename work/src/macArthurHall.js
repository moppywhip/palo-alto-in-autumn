// Interior of the original transverse reception hall. Work in the same
// axes as the dormer cuts, with the gallery deliberately overhanging the
// hearths. The public room runs from the open front door to two doors
// at the rear. The solid side doors lead to non-public rooms.
import {M,pi,TAU,abs,max,min,tint,rng,sin,cos} from './palette.js'
import {post,cream,white,brown,batten,seam,iron,brass,cinder,glass,pendant,sash,field,cherry} from './macArthurMillwork.js'
import {macFloor as F,posts,naves,front,back,exit,hall} from './macArthurPlan.js'
import {sign,pic} from './atlas.js'
const ivory=0xfcf2dc,sand=0xd1b699,paint=0xfff4e3,flue=0x9e5839
const black=0x25211e,bronzework=0x936d3c,newel=0xe4d5ba,rail=0x5a3a28
const axis=1.06
const lines=[-4.921,6.584]
function truss(q,x,l){
 const g=q.sub(x,0)
 g.box(0,3.852,.924,.174,.227,16.78,white,M.PLANK)
 for(let [i,z]of lines.entries()){
  const d=i?1:-1
  g.box(0,2.379,z,.16,3.223,.173,white)
  g.box(0,1.123,z,.23,.701,.224,cream,M.PLANK)
  g.box(0,1.485,z,.257,.066,.252,ivory)
  g.box(0,3.642,z,.249,.143,.251,post)
  g.box(0,3.73,z,.293,.108,.304,white)
  g.beam([0,6.644,axis],[0,4.009,axis+7.743*d],.245,.184,white,M.PLANK)
  for(let u of [1.483,3.069,4.693,6.206,7.551]){
   const v=axis+d*u,top=6.661-.338*u
   g.box(0,(3.91+top)*.5,v,.137,top-3.91,.114,ivory,M.PLANK)
  }
  g.beam([0,3.924,axis+3.041*d],[0,5.425,axis+3.041*d],.097,.119,post)
  g.beam([0,3.941,axis+4.552*d],[0,5.842,axis+1.722*d],.13,.136,paint,M.PLANK)
  g.beam([0,3.917,axis+d*.17],[0,5.784,axis+d*1.705],.127,.175,white)
  for(let s of [-1,1]){
   g.box(.114*s,3.833,axis+6.234*d,.052,.332,.094,cream)
   if(l)g.pipe([.132*s,3.813,axis+6.234*d],[.17*s,3.813,axis+6.234*d],.023,brass,M.METAL,.022,6)
  }
 }
 g.box(0,5.201,axis,.169,2.649,.185,white)
 g.box(0,3.777,axis,.229,.303,.245,ivory)
}
function rafters(q,l){
 q.box(0,6.596,axis,23.672,.333,.243,post,M.PLANK)
 for(let d of [-1,1]){
  const z=axis+d*5.548
  q.box(0,4.854,z,23.497,.224,.152,ivory,M.PLANK)
  q.box(0,3.828,z,23.717,.248,.165,post,M.PLANK)
  for(let j=-17;j<=17;j++){
   const x=.665*j
   if(l||j%2===0){
    const u=naves.some(t=>abs(t-x)<1.99)?4.95:0
    q.beam([x,6.791-.338*u,axis+d*u],[x,3.814,axis+d*8.774],.129,.086,ivory,M.PLANK)
   }
   q.box(x,4.349,z,.077,.933,.086,white)
  }
  for(let x of naves){
   q.box(x,5.087,axis+d*4.947,3.953,.145,.117,post)
   for(let s of [-1,1]){
    const u=x+s*1.944
    q.beam([u,6.391,axis+1.043*d],[u,5.041,axis+5.071*d],.161,.11,ivory)
    q.beam([u,6.422,axis+1.043*d],[u,6.134,axis+5.06*d],.128,.147,post)
   }
  }
  if(!l)continue
  // Long narrow supply ducts under the two eaves.
  const u=d>0?8.794:-6.795
  q.pipe([-11.674,3.624,u],[11.683,3.624,u],.143,cream,M.METAL,.144,12)
  for(let i=-3;i<=3;i++){
   q.box(i*3.371,3.626,u-.117*d,.778,.241,.097,post,M.METAL)
   q.box(i*3.371,3.626,u-.173*d,.682,.188,.035,0x775e4a,M.METAL)
   for(let j=-2;j<=2;j++)q.box(i*3.371,3.626+j*.037,u-.198*d,.666,.015,.022,cream)
   q.box(i*3.371-1.413,3.626,u,.023,.303,.29,ivory)
  }
 }
 for(let x of posts)truss(q,x,l)
}
function chandelier(f,l,wide){
 const r=wide?.79:.598,N=wide?10:8,h=wide?3.671:3.439
 f.pole(0,0,h-.241,3.06,.021,black,M.METAL,.018,7)
 for(let [a,H,R,c]of [[-.172,.11,.039,brass],[-.064,.186,.068,bronzework],[.124,.067,.094,brass],[.185,.15,.072,bronzework],[.375,.061,.052,brass]]){
  f.pole(0,0,h+a,H,R,c,M.METAL,R*.814,l?9:6)
 }
 f.ball(0,h-.242,0,.063,brass,M.METAL,.104,.065,7)
 for(let j=0;j<N;j++){
  const t=f.sub(0,0,TAU*j/N, h)
  const Y=j%2?.416:.142,V=j%2?r*.692:r
  const branches=[[.052,.142],[V*.298,.172],[V*.598,Y-.156],[V*.86,Y-.13],[V,Y-.028],[V,Y+.084]]
  if(l){
   for(let i=1;i<branches.length;i++){
    const [x,y]=branches[i-1],[X,T]=branches[i]
    t.pipe([x,y,0],[X,T,0],.0127,bronzework,M.METAL,.011,5)
   }
  }else t.pipe([0,0,0],[V,Y,0],.016,brass,M.METAL,.012,4)
  t.pole(V,0,Y+.086,.042,.041,bronzework,M.METAL,.068,l?9:6)
  t.pole(V,0,Y+.128,.114,.031,post,M.MATTE,.026,7)
  t.ball(V,Y+.262,0,.032,0xffdfa5,M.GLOW,.071,.031,7)
  if(l===2){
   t.ball(V*.597,Y-.187,0,.021,brass,M.METAL,.039,.022,5)
   t.ball(V,Y+.318,0,.019,0xffdeb5,M.GLOW,.038,.012,5)
  }
 }
}
function trackLights(q,l){
 for(let x of [-8.131,-3.59,3.59,8.131]){
  q.box(x,4.286,.811,.063,.052,8.792,cream,M.METAL)
  for(let j=-3;j<=3;j++){
   const f=q.sub(x,.811+1.374*j,j%2?.68:-.26)
   f.pipe([0,4.269,0],[.031,4.155,.091],.057,cream,M.METAL,.079,9)
   f.pipe([.031,4.155,.091],[.033,4.121,.112],.067,0xffdf97,M.GLOW,.063,10)
  }
  for(let z of [-3.309,5.062])q.pole(x,z,4.296,1.136,.012,iron,M.METAL,.014,5)
 }
}
function canvas(q,x,y,z,w,h,seed,l){
 q.box(x,y,z,w+.09,h+.091,.074,0x653e26,M.PLANK)
 q.box(x,y,z+.045,w+.039,h+.036,.043,brass,M.METAL)
 const img=pic('MacArthur landscape '+seed,240,182,(c,a,b)=>{
  const R=rng(54961+seed)
  const colors=seed===1?['#d3af7f','#f2d49c','#d17d46','#86462d','#543329']:['#738b95','#e3be89','#967c58','#797439','#3f422f']
  const g=c.createLinearGradient(0,0,0,b)
  g.addColorStop(0,colors[0]);g.addColorStop(.49,colors[1]);g.addColorStop(1,colors[2])
  c.fillStyle=g;c.fillRect(0,0,a,b)
  for(let i=0;i<3;i++){
   c.beginPath();c.moveTo(0,b)
   for(let k=0;k<=240;k+=4)c.lineTo(k,68+27*i+17*sin(.031*k+.81*i)+R.b(-1.8,2))
   c.lineTo(a,b);c.fillStyle=colors[2+i];c.fill()
  }
  for(let i=0;i<11;i++){
   let X=R.b(8,226),Y=R.b(33,130)
   c.fillStyle=R.pick([colors[3],colors[4]])
   c.fillRect(X,Y,R.b(2,4),157-Y)
   for(let j=0;j<36;j++){
    c.beginPath();c.arc(X+R.b(-16,17),Y+R.b(-16,19),R.b(3,8),0,TAU);c.fill()
   }
  }
 })
 sign(q,x,y,z+.068,w-.024,h-.022,img)
}
// Twin brick hearths under the white galleries. The rear logs and low
// ember glow sit behind the soot-dark surround, below a projecting cap.
function fireplace(q,l,west){
 const f=q.sub(0,.077),B=F+.157
 f.box(0,F+.076,.977,3.482,.151,1.941,0x884229,M.BRICK)
 f.box(0,1.999,.491,3.127,2.406,1.137,flue,M.BRICK)
 f.box(0,1.707,1.082,3.177,1.64,.191,0xa45a3d,M.BRICK)
 f.box(0,2.668,1.171,3.493,.246,.531,0x91422a,M.BRICK)
 f.box(0,2.816,1.177,3.595,.093,.587,0x6a3422,M.PLANK)
 f.box(0,1.516,1.19,1.935,1.183,.079,0x2b201e,M.BRICK)
 f.box(0,1.529,1.258,1.742,1.147,.089,0x1e1614)
 f.box(0,2.188,1.192,2.183,.172,.133,0x853f2b,M.BRICK)
 f.box(0,2.391,1.213,2.726,.143,.167,0xb3603f,M.BRICK)
 f.box(0,1.066,1.537,1.593,.115,.366,0x48271f)
 f.box(0,F+.139,1.964,3.519,.12,.152,0xad6043,M.BRICK)
 for(let d of [-1,1]){
  f.box(1.035*d,1.508,1.193,.206,1.215,.135,flue,M.BRICK)
  f.box(1.417*d,1.715,1.181,.142,1.951,.337,0xa05335,M.BRICK)
  f.pole(d*.774,1.835,.976,1.041,.035,iron,M.METAL)
  f.ball(.774*d,2.072,1.834,.047,brass,M.METAL)
  f.pole(d*1.214,1.252,2.863,.239,.082,brass,M.METAL,.039,8)
  f.pole(d*1.214,1.252,3.097,.197,.028,post)
  f.ball(d*1.214,3.319,1.252,.023,0xffd78c,M.GLOW,.051,.021,6)
 }
 if(l){
  const R=rng(west?5819:287)
  for(let i=-9;i<=9;i++){
   const x=.067*i
   f.pipe([x-.08,1.077,1.473],[x+.09,1.193,1.662],.048,0x302320,M.BARK,.058,7)
   f.ball(x,1.169,1.55,.048,0xfa5721,M.GLOW,.019,.047,5)
   f.ball(x,1.213,1.54,.035,0xf4882c,M.GLOW,R.b(.068,.176),.039,5)
  }
  for(let i=-12;i<=12;i++)f.box(i*.061,1.491,1.811,.009,.917,.009,iron,M.METAL)
  for(let y of [1.052,1.918])f.box(0,y,1.826,1.548,.031,.047,iron,M.METAL)
 }
 canvas(f,0,3.215,1.062,1.068,.611,west?1:2,l)
}
function gallery(q,d,l){
 const f=q.sub(d*hall,axis,d*pi/2)
 // f +z points into the room.
 f.box(0,2.18,.061,16.682,2.822,.08,cream,M.PLANK)
 f.box(0,3.591,1.361,16.89,.221,2.593,cream,M.PLANK)
 f.box(0,3.663,2.671,16.973,.228,.157,post)
 f.box(0,4.505,2.667,16.951,.119,.165,white)
 f.box(0,4.156,.204,16.899,1.171,.294,sand,M.PLANK)
 for(let s of [-1,1]){
  const x=s*4.695
  f.box(x,1.927,.141,1.126,2.292,.077,0x8c705d,M.PLANK)
  for(let j of [-1,1]){
   f.box(x+.59*j,1.948,.164,.111,2.324,.119,ivory)
   f.box(x,1.993+.64*j,.183,.875,.891,.029,0xa18470,M.PLANK)
  }
  f.box(x,3.101,.164,1.291,.116,.133,ivory)
  f.ball(x+.398,1.934,.214,.042,brass,M.METAL)
  f.box(x+s*.881,2.273,.173,.177,.198,.04,iron)
  sign(f,x+s*.881,2.273,.196,.155,.092,'PRIVATE',post,'Sans',600,3)
  canvas(f,s*2.862,2.436,.191,1.151,.955,s*d>0?1:2,l)
  f.box(s*8.252,4.396,.167,.118,1.296,.238,post)
 }
 for(let i=-7;i<=7;i++){
  f.box(1.129*i,4.139,2.679,.086,.767,.08,post)
  f.box(i*1.129,3.437,1.276,.077,.12,2.549,post)
  if(l&&i<7)for(let j=1;j<=5;j++)f.box((i+j/6)*1.129,4.146,2.68,.038,.749,.043,post)
 }
 fireplace(f,l,d<0)
}

function gardenDoors(q,l){
 const f=q.sub(0,back,pi)
 const lights=[[-9.748,1.743,F,3.092],[-exit,1.627,F,3.091],[exit,1.627,F,3.091],[9.748,1.743,F,3.092]]
 field(f,-hall,hall,F-.05,3.983,lights,l,brown,post)
 for(let i=-3;i<=3;i++){
  const x=1.362*i
  f.box(x,1.922,.079,1.271,2.161,.167,0x77513a,M.PLANK)
  for(let h of [1.313,2.347])f.box(x,h,.193,1.039,.814,.071,0x916643,M.PLANK)
 }
 f.box(0,3.241,0,23.658,.161,.296,cream)
 for(let d of [-1,1]){
  sash(f,d*9.748,1.743,F,3.092,l,6,4,.576)
  const a=f.sub(d*exit,0,0,F)
  for(let s of [-1,1]){
   a.box(s*.827,1.144,-.057,.119,2.357,.219,post)
   const t=a.sub(s*.781,.004,-s*1.816).sub(-s*.363,0)
   sash(t,0,.668,.049,2.207,l,2,4,.513)
   t.pipe([-s*.277,.89,.087],[-s*.277,1.171,.087],.018,brass,M.METAL)
   t.pipe([-s*.277,.89,-.151],[-s*.277,1.171,-.151],.018,brass,M.METAL)
  }
  a.box(0,2.301,-.066,1.812,.138,.284,post)
  a.box(0,.02,-.046,1.573,.04,.314,brass,M.METAL)
  a.box(0,2.527,-.194,.421,.201,.092,0x22573a)
  sign(q,d*exit,3.294,back+.242,.379,.172,'EXIT',0xc6f3d2,'Sans',700,4,true)
  pendant(f,d*8.463,2.479,.047,l)
 }
}
function entrance(q,l){
 const z=7.172
 q.box(0,3.291,z,5.127,.144,.223,white)
 q.box(0,4.031,z,5.133,.146,.225,paint)
 for(let j=-4;j<=4;j++){
  q.box(.581*j,3.662,z,.059,.711,.102,white)
  if(j!==4)q.front((j+.5)*.581,3.652,z,.531,.611,0x49ff00,78)
 }
 for(let d of [-1,1]){
  q.box(d*2.352,2.098,z,.183,2.636,.202,paint)
  q.box(d*2.352,2.229,8.203,.093,2.879,2.131,cream,M.PLANK)
  q.box(d*2.352,3.634,8.17,.223,.147,2.236,ivory)
  for(let j of [0,1,2])q.box(d*2.352,2.234,7.517+.654*j,.147,2.92,.086,ivory)
  for(let [y,h]of [[F+.105,.144],[F+.711,.061]])q.box(d*7.339,y,9.282,8.421,h,.069,cream)
 }
 q.box(0,3.273,front-.227,.406,.179,.095,0x22573a)
 sign(q.sub(0,front-.283,pi),0,3.273,0,.362,.157,'EXIT',0xd3ffe1,'Sans',700,4,true)
 q.flat(0,F+.009,8.603,2.051,1.374,0x4f3933,M.FABRIC)
 const podium=q.sub(1.357,7.084,-.065,F)
 podium.box(0,.548,0,.822,1.066,.616,0x7f4f32,M.PLANK)
 podium.box(0,1.097,0,.931,.063,.699,cherry,M.PLANK)
 for(let d of [-1,1])podium.box(.35*d,.561,.325,.049,.937,.051,cherry)
 podium.box(0,.524,.313,.624,.816,.017,0x935f38,M.PLANK)
 podium.box(0,.061,0,.866,.103,.66,cherry)
 podium.box(0,.903,.334,.713,.019,.024,brass,M.METAL)
 podium.box(0,.134,.334,.713,.019,.024,brass,M.METAL)
 if(l){
  podium.box(-.132,1.144,-.011,.407,.022,.316,cinder)
  for(let s of [-1,1])podium.box(-.132+s*.092,1.161,-.03,.174,.011,.251,post)
  podium.box(.287,1.162,.169,.184,.068,.171,cream)
  podium.box(.297,1.205,.179,.189,.029,.168,0x7f351b,M.PLANK)
  podium.box(.283,1.176,-.149,.162,.114,.105,brass,M.METAL)
  podium.front(.283,1.309,-.167,.163,.199,post)
  sign(podium,.283,1.318,-.163,.14,.041,'MENU',black,'Georgia',600,2)
 }
}
export function hallWalls(g,q){
 for(let d of [-1,1]){
  g.wall(q.x+2.352*d,q.z+6.527,q.x+2.352*d,q.z+9.479,.091)
  for(let s of [-1,1])g.wall(q.x+exit*d+s*.752,q.z+back,q.x+exit*d+s*1.031,q.z+back-.778,.043)
 }
 g.rect(q.sub(1.357,7.084,-.065),0,0,.94,.701,.036)
}
export function hallWork(q,l){
 q.box(0,.418,.992,23.806,.72,16.966,0xa07450,M.PLANK)
 for(let d of [-1,1]){
  q.flat(d*5.943,F+.006,.814,6.914,11.295,d<0?0x6d4735:0x5a4934,M.FABRIC)
  gallery(q,d,l)
 }
 rafters(q,l)
 entrance(q,l)
 gardenDoors(q,l)
 if(l)trackLights(q,l)
 for(let x of [-6.017,0,6.017]){
  chandelier(q.sub(x,1.462),l,true)
  if(l&&x)for(let z of [-3.109,5.409])chandelier(q.sub(x,z),l,false)
 }
}
