// The planted passage toward the garage, and the pocket garden on the
// Cowper side of the access drive. All planting positions are in world axes.
import {Frame} from './mesh.js'
import {M,pi,cos,sin,tint,rng} from './palette.js'
import {bush,tuft} from './garden.js'
import {clippedBed} from './understory.js'
import {sign} from './atlas.js'
import {
 driveWest,driveEast,oldGate,parkSeats,service,beds,streetTree,treePlanters
} from './accelPlan.js'

const metal=0x65635a,black=0x353530,iron=0x464943,bronze=0x76634b,cream=0xe5d9c1
const limestone=0xd4c09e,sand=0xbda782,sidewalk=0xc2b4a0,soil=0x76573a
const sides=[-1,1]
function paving(q,l,x,z,X,Z,y,c,n,m){
 const u=(x+X)*.5,v=(z+Z)*.5,w=X-x,h=Z-z
 q.flat(u,y,v,w,h,c,M.CONCRETE)
 if(!l)return
 for(let i=1;i<n;i++)q.flat(x+w*i/n,y+.001,v,.013,h,tint(c,.817),M.CONCRETE)
 for(let j=1;j<m;j++)q.flat(u,y+.0016,z+h*j/m,w,.011,tint(c,.837),M.CONCRETE)
}
function yarrow(p,l,R){
 const stem=0x78893d
 if(l!==2)return
 for(let j=0;j<6;j++){
  const x=R.b(-.116,.131),z=R.b(-.141,.144),h=R.b(.456,.717)
  p.pipe([0,.015,0],[x,h,z],.004,stem,M.FABRIC,.002,4)
  const c=R.pick([0xefcb3d,0xffde61,0xe4b033,0xfad748])
  p.ball(x,h+.003,z,.038,c,M.FABRIC,.018,.036,5)
  for(let s of sides)p.ball(x+.029*s,h-.005,z+s*.023,.025,tint(c,1.05),M.FABRIC,.017,.025,4)
 }
}
function garden(p,l,w,d,k,seed){
 const R=rng(seed),h=k===2?.584:k===3?.718:.449
 p.box(0,.154,0,w,.041,d,soil,M.SOIL)
 for(let s of sides){
  p.box(s*(w/2-.038),.187,0,.076,.115,d,0x9e9481,M.CONCRETE)
  p.box(0,.191,s*(d/2-.038),w-.153,.115,.076,0x938877,M.CONCRETE)
 }
 if(!l||!k)return
 if(k===3){
  const v=d>w?p.sub(0,0,pi/2):p
  clippedBed(v,0,0,Math.max(w,d)-.21,h,0x486335,l,Math.min(w,d)-.221,seed,.186)
  return
 }
 const n=Math.max(1,Math.floor(d*w*(k===1?1.387:1.542)))
 const col=Math.max(1,Math.round(Math.sqrt(w*n/d))),rows=Math.ceil(n/col)
 for(let i=0;i<n;i++){
  let x=w*((i%col+.5+R.b(-.137,.131))/col-.5)
  let z=d*((Math.floor(i/col)+.5+R.b(-.13,.127))/rows-.5)
  const a=R()
  const grass=R.pick([0x66793e,0x958f47,0x74824a,0x888851,0x8a974f])
  if(k===2||a>.758){
   let tone=R.pick([0x405f44,0x4c6745,0x405c45,0x677e5a,0x777633])
   bush(p,x,.182,z,R.b(.334,.559),h*R.b(.862,1.238),tone,R,l)
  }
  if(k===1){
   tuft(p,x,.163,z,R.b(.511,.881),R.b(.423,.747),grass,R)
   if(i%9===1)yarrow(p.sub(x,z,0,.185),l,R)
   if(l===2)for(let j=0;j<3;j++){
    const u=x+R.b(-.224,.177),v=z+R.b(-.166,.256),a=R.b(-.125,.169)
    const k=R.b(.265,.697)
    p.pipe([u,.169,v],[u+a,k,v+.028],.004,grass,M.FABRIC,.002,3)
    p.pipe([u+a,k,v+.028],[u+a*1.2,k+.166,v+.036],.012,0xc5ad69,M.FABRIC,.003,4)
   }
  }else if(a<.42)tuft(p,x,.174,z,.567,.547,grass,R)
 }
}
function island(b,l){
 const q=new Frame(b,...streetTree)
 q.box(0,.069,0,1.646,.176,1.924,0xbdb198,M.CONCRETE)
 const c=0x987158
 for(let s of sides){
  q.box(s*.761,.196,0,.122,.159,1.938,c,M.BRICK)
  q.box(0,.19,s*.886,1.406,.162,.154,c,M.BRICK)
 }
 q.flat(0,.184,0,1.399,1.612,soil,M.SOIL)
 const R=rng(655)
 if(l)for(let i=0;i<12;i++){
  let a=i*pi/6
  bush(q,.548*cos(a),.197,.656*sin(a),.336,R.b(.531,.688),R.pick([0x39552c,0x47582b,0x446a37]),R,l)
 }
}
function seat(p,l,k){
 const c=k?0x976344:0x936446
 for(let s of sides){
  const v=p.sub(s*1.213,0)
  v.box(0,.196,-.02,.091,.39,.483,metal,M.METAL)
  v.box(0,.041,-.02,.158,.083,.544,black,M.METAL)
  if(l){
   v.pipe([0,.186,-.021],[0,.613,-.299],.022,iron,M.METAL)
   v.pipe([0,.63,-.263],[0,.63,.21],.025,metal,M.METAL)
   v.pole(0,.205,.396,.234,.026,metal,M.METAL)
  }
 }
 if(l){
  for(let j=0;j<6;j++)p.box(0,.431+.004*cos(j),.221-j*.087,2.845,.066,.081,tint(c,1+.097*cos(j*1.79)),M.PLANK)
  p.box(0,.367,0,2.716,.061,.374,iron,M.METAL)
  for(let j=0;j<4;j++)p.box(0,.579+j*.097,-.242-j*.017,2.817,.085,.054,tint(c,1-.072*sin(j*1.28)),M.PLANK)
  for(let x of [-1.211,.001,1.211])p.beam([x,.312,-.19],[x,.928,-.333],.037,.074,iron,M.METAL)
  if(l===2)for(let s of sides)for(let j=0;j<6;j++)p.pole(s*1.189,.221-j*.087,.462+.004*cos(j),.004,.007,bronze,M.METAL,.007,6)
 }else{
  p.box(0,.438,0,2.831,.073,.512,c,M.MAPLE)
  p.box(0,.727,-.288,2.822,.397,.055,c,M.MAPLE)
 }
}
function court(q,l){
 paving(q,l,519.611,34.473,542.876,47.147,.151,sidewalk,17,9)
 paving(q,l,519.338,47.147,544.913,49.901,.152,0xb2aba0,18,2)
 for(let [x,z]of treePlanters){
  const p=q.sub(x,z)
  p.flat(0,.155,0,.912,.912,0x5c5946,M.SOIL)
  if(l){
   for(let j=-5;j<=5;j++){
    const d=Math.abs(j)<=2?.273:.876
    p.flat(j*.082,.158,.438-d*.5,.058,d,metal,M.METAL)
    if(d<.4)p.flat(j*.082,.158,-.438+d*.5,.058,d,metal,M.METAL)
   }
  }
 }
 parkSeats(q.b,(p,i)=>seat(p,l,i))
 if(!l)return
 for(let x of [525.629,541.974]){
  const v=q.sub(x,46.565)
  v.box(0,.604,0,.17,.891,.174,iron,M.METAL)
  v.box(0,1.052,0,.189,.07,.193,metal,M.METAL)
  v.box(0,.981,0,.174,.058,.169,0xe7c993,M.GLOW)
 }
}
function drainage(q,l){
 q.flat(0,.164,0,6.481,.32,black,M.METAL)
 if(l)for(let i=-29;i<=29;i++)q.flat(i*.108,.166,0,.074,.291,0x62625b,M.METAL)
}
function controls(q,l){
 q.box(0,.203,0,.724,.198,2.063,0xbdb19a,M.CONCRETE)
 q.box(0,.797,.197,.278,1.048,.239,metal,M.METAL)
 q.box(0,1.19,.269,.326,.387,.211,black,M.METAL)
 if(l){
  q.front(0,1.219,.381,.226,.151,0x7d909a,M.GLAZE)
  q.front(0,1.084,.382,.12,.009,0x98db6d,M.GLOW)
  q.box(0,1.395,.29,.369,.059,.283,metal,M.METAL)
 }
 for(let s of sides){
  q.pole(0,.749*s,.285,.917,.074,0xcda738,M.METAL,.071,9)
  q.pole(0,.749*s,.977,.071,.077,0x302e28,M.METAL,.077,9)
 }
}
function drive(q,l){
 const a=driveWest,b=driveEast,w=b-a,center=(a+b)*.5
 paving(q,l,a,oldGate-.131,b,50.578,.158,0x978e81,4,7)
 const wall=q.sub(center,oldGate)
 wall.box(0,2.112,-.226,w+.116,4.127,.41,0x292c2b,M.METAL)
 wall.box(0,1.504,-.005,w-.213,2.751,.153,0x222526,M.METAL)
 wall.box(0,3.414,.727,w+.102,1.292,1.773,0x645b4d,M.METAL)
 wall.box(0,2.975,1.623,w-.182,.238,.126,iron,M.METAL)
 if(l){
  for(let j=0;j<21;j++)wall.front(0,.248+j*.119,.077,w-.254,.041,0x524c42,M.METAL)
  for(let i=0;i<12;i++)wall.front(w*((i+.5)/12-.5),1.503,.091,.037,2.617,0x4b4a42,M.METAL)
  for(let s of sides){
   const f=wall.sub(s*1.849,0)
   f.front(0,2.977,1.691,.573,.034,0xffcd61,M.GLOW)
   f.box(0,2.596,.916,.931,.044,.131,cream,M.GLOW)
  }
 }
 for(let [x,u]of [[a,-1],[b,1]]){
  const p=q.sub(x+.137*u,41.415)
  p.box(0,.787,0,.277,1.321,9.013,limestone,M.LIMESTONE)
  p.box(0,1.511,0,.311,.164,9.071,sand,M.LIMESTONE)
  p.box(0,2.041,-2.596,.243,1.167,4.29,limestone,M.LIMESTONE)
  p.box(0,2.646,-2.619,.314,.118,4.31,sand,M.LIMESTONE)
  p.box(0,1.286,4.539,.288,2.326,.217,limestone,M.LIMESTONE)
  if(l)for(let j=0;j<3;j++){
   const v=p.sub(-u*.165,j*2.83-2.646,u*pi/2)
   v.front(0,.641,0,.237,.129,black,M.METAL)
   v.front(0,.623,.003,.164,.044,0xffcf85,M.GLOW)
  }
 }
 const P=q.sub(542.829,41.872)
 P.box(0,1.337,0,.189,2.465,8.245,limestone,M.LIMESTONE)
 P.box(0,2.581,0,.237,.119,8.288,sand,M.LIMESTONE)
 P.box(.939,.507,4.366,1.991,.752,.536,limestone,M.LIMESTONE)
 P.box(.961,.916,4.369,2.041,.101,.561,sand,M.LIMESTONE)
 P.box(.006,1.423,4.114,.271,.29,.148,iron,M.METAL)
 sign(P,.013,1.432,4.196,.204,.076,'500',cream,'Sans',674,1)
 controls(q.sub(545.391,39.132),l)
 controls(q.sub(550.667,39.112),l)
 drainage(q.sub(center,43.691),l)
 if(l){
  for(let j=0;j<2;j++){
   const t=q.sub(center+(j?1.641:-1.641),46.329,j?pi:0)
   t.flat(0,.161,-.018,.129,1.917,0xe0d6bd,M.WHITELINE)
   for(let s of sides)t.sub(0,.89,pi/4*s).flat(-.269*s,.161+s*.0005,0,.664,.148,0xe1dac4,M.WHITELINE)
  }
 }
}
function serviceYard(q,l){
 const [a,b,c,d]=service,w=c-a,h=d-b,r=q.sub((a+c)*.5,d)
 r.box(0,1.456,-h*.5,w,2.876,h,0xb29d82,M.LIMESTONE)
 r.box(0,2.953,-h*.5,w+.118,.136,h+.117,0x827a68,M.METAL)
 for(let j=0;j<3;j++){
  const v=r.sub((j-1)*w/3,0)
  v.box(0,1.412,.063,w/3-.161,2.457,.098,metal,M.METAL)
  for(let s of sides){
   v.front(s*.621,1.482,.116,1.143,2.246,0x474a46,M.METAL)
   v.box(s*.095,1.316,.18,.037,.317,.038,iron,M.CHROME)
  }
  if(l){
   for(let k=0;k<18;k++)v.front(0,.45+.118*k,.122,2.327,.046,metal,M.METAL)
   v.box(0,2.589,.266,.395,.072,.131,0xffebc9,M.GLOW)
   v.front(0,1.968,.131,.292,.194,cream,M.STONE)
   v.front(0,2.006,.134,.223,.046,0xb85437,M.METAL)
  }
 }
 if(l)for(let i=0;i<23;i++){
  const x=w*((i+.5)/23-.5)
  r.box(x,3.086,-h+1.223,.157,.17,2.781,0xa49985,M.METAL)
 }
 const t=r.sub(w/2,-h*.5,-pi/2)
 t.box(0,1.626,.093,4.653,2.226,.122,0x9a927f,M.METAL)
 if(l)for(let i=0;i<24;i++)t.front(0,.648+i*.079,.161,4.392,.047,0x717269,M.METAL)
}
export function court500(b,l){
 const q=new Frame(b)
 island(b,l)
 court(q,l)
 drive(q,l)
 serviceYard(q,l)
 paving(q,l,562.151,11.54,567.021,40.989,.155,0xbdb4a7,4,20)
 paving(q,l,562.361,40.989,567.019,48.51,.157,0xaba59a,4,6)
 paving(q,l,551.239,38.863,562.361,48.513,.153,0xbeb8aa,9,7)
 for(let [i,[x,z,X,Z,k]]of beds.entries())garden(q.sub((x+X)*.5,(z+Z)*.5),l,X-x,Z-z,k,508+i*1357)
}
