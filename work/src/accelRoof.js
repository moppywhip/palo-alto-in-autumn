// Sunshades, portal and service roof. Visible from the President's terrace.
import {M,pi,rng} from './palette.js'
import {Frame} from './mesh.js'
import {gardenTree,bush} from './garden.js'
import {chair} from './props.js'
import {pane} from './millwork.js'

const stone=0xd6c5a5,steel=0x949083,zinc=0xb6aea4,pewter=0xc6c5b9,slate=0x555d5e
const cream=0xeee5cc,wood=0x937051,gray=0x827968,grass=0x8a883e
const sides=[-1,1],level=13.498
function overlook(f,l,d){
 f.box(d/2,.12,0,d,.164,.091,steel,M.METAL)
 f.box(d/2,1.176,0,d,.065,.065,pewter,M.METAL)
 const n=Math.ceil(d/1.624)
 for(let i=0;i<n;i++){
  const p=f.sub(d*(i+.5)/n,.008)
  p.front(0,.677,0,d/n-.033,.938,0x9db8bb,M.GLAZE,null,.356)
  p.box(d*.5/n,.628,0,.038,1.104,.044,zinc,M.CHROME)
 }
}
function terrace(f,l){
 const R=rng(6925)
 for(let [x,z]of [[523.928,19.34],[523.876,26.124],[523.728,29.772],[554.996,16.263],[554.762,20.146]]){
  const p=f.sub(x,z,R.b(-.141,.144))
  p.box(0,.725,0,1.657,.093,.921,cream,M.STONE)
  for(let s of sides)p.box(s*.617,.353,0,.077,.664,.718,slate,M.METAL)
  if(l)for(let s of sides)for(let t of sides){
   const v=p.sub(.441*s+R.b(-.071,.073),.787*t,t===-1?0:pi)
   chair(v,l,pewter,gray)
  }
 }
 for(let [x,z]of [[522.438,15.144],[522.462,23.432],[522.477,31.041],[557.032,14.426]]){
  const p=f.sub(x,z)
  p.box(0,.432,0,.842,.794,.875,gray,M.LIMESTONE)
  p.box(0,.845,0,.776,.032,.811,0x6b5747,M.SOIL)
  gardenTree(p.sub(.01,.02,0,.783),0,0,R.b(1.063,1.706),1.09,0x7b8432,x*z,Math.min(l,1))
 }
 const bed=f.sub(542.446,14.297)
 bed.box(0,.298,0,14.826,.457,1.04,0x927c65,M.PLANK)
 if(l)for(let j=0;j<21;j++)bush(bed,(j-10)*.697,.482,0,.416,.741,j%2?0x606a3f:0x747b4b,R,1)
 f.box(551.442,.087,17.892,12.271,.057,9.782,grass,M.GRASS)
 for(let j=0;j<2;j++){
  const q=f.sub(549.341,16.918+j*3.714)
  q.box(0,.121,0,5.686,.064,3.553,0x816045,M.PLANK)
  for(let s of sides){
   q.box(s*1.933,.504,0,.929,.701,2.387,slate,M.PLANK)
   q.box(s*1.889,.858,0,.863,.131,2.273,pewter,M.FABRIC)
   q.box(s*2.342,.842,0,.124,.54,2.366,cream,M.FABRIC)
  }
  q.box(0,.33,0,1.583,.344,1.11,wood,M.MAPLE)
 }
}
function panel(p,l,width,d){
 p.box(0,.083,0,width,.144,d,0xd2d0ca,M.METAL)
 if(!l){
  p.flat(0,.156,0,width-.112,d-.158,slate,M.GLASS)
  return
 }
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){
  const q=p.sub(width*((i+.5)*.25-.5),d*((j+.5)/3-.5))
  q.flat(0,.157,0,width/4-.101,d/3-.105,0x484f5a,M.GLAZE)
  if(l===2)for(let k=-2;k<3;k++)q.flat(k*width/24,.16,0,.016,d/3-.121,0xa9a8a6,M.METAL)
 }
}
function plant(f,l){
 const y=3.012
 const r=f.sub(545.223,28.197)
 r.box(0,1.341,0,23.488,2.667,8.643,pewter,M.METAL)
 for(let s of sides){
  const p=r.sub(0,4.267*s,s>0?0:pi)
  p.box(0,y-.268,.011,23.407,.724,.143,zinc,M.METAL)
  p.box(0,y+.066,.072,23.566,.085,.232,pewter,M.METAL)
  if(l){
   for(let k=0;k<15;k++)p.box(0,.36+.162*k,.119,23.251,.104,.072,steel,M.METAL)
   for(let k=-5;k<=5;k++)p.box(k*2.223,1.525,.18,.068,2.966,.117,cream,M.METAL)
  }
  panel(r.sub(s*9.972,0,0,y-.101),l,4.836,6.733)
 }
 for(let j=-2;j<3;j++){
  const p=r.sub(j*2.694,0,0,2.678)
  p.box(0,.386,0,2.279,.591,3.516,0x9e9889,M.METAL)
  for(let k=0;k<2;k++){
   const t=p.sub(0,(k-.5)*1.747)
   t.pole(0,0,.62,.106,.634,slate,M.METAL,.612,10)
   if(l){
    for(let a=0;a<4;a++)t.sub(0,0,a*pi/4).box(0,.739+a*.004,0,1.213,.017,.047,steel,M.METAL)
    t.pole(0,0,.747,.051,.117,zinc,M.METAL,.119,8)
   }
  }
 }
 const u=f.sub(531.832,27.471)
 u.box(0,2.237,0,3.578,4.547,5.862,0xc5b398,M.LIMESTONE)
 u.box(0,4.512,0,3.711,.184,5.994,0xc6bda8,M.METAL)
 u.box(0,4.633,0,3.612,.041,5.791,0x948d81,M.GRAVEL)
 u.box(0,1.185,-2.951,1.796,2.307,.121,steel,M.METAL)
 if(l)for(let k=0;k<10;k++)u.front(0,3.031+k*.079,2.946,2.966,.046,slate,M.METAL)
}
function portal(f,l){
 const p=f.sub(528.141,24.197,pi/2)
 for(let s of sides){
  p.box(s*9.649,1.648,0,1.214,3.639,.645,stone,M.LIMESTONE)
  p.box(s*9.696,3.735,0,1.28,.561,.672,stone,M.LIMESTONE)
 }
 p.box(0,3.446,.01,18.259,1.136,.682,stone,M.LIMESTONE)
 p.box(0,4.036,.004,20.627,.083,.732,pewter,M.METAL)
 for(let s of sides){
  const anchor=-4.647+s*3.775
  p.box(anchor,3.142,-3.822,.153,.182,7.921,zinc,M.METAL)
  p.box(anchor,1.441,-7.55,.126,3.179,.126,gray,M.METAL)
 }
 p.box(-4.599,3.027,-7.54,7.869,.174,.148,pewter,M.METAL)
 if(l)for(let j=0;j<22;j++)p.box(-4.645,3.221,-.291-.339*j,8.098,.161,.174,0xd3ccbd,M.METAL)
 const lobby=f.sub(530.063,31.373)
 lobby.box(0,1.471,0,5.621,2.936,3.776,0x887e6e,M.LIMESTONE)
 lobby.box(0,2.902,0,5.817,.243,3.847,0xc5b9a7,M.METAL)
 pane(lobby.sub(-2.853,.011,pi/2),0,3.494,.074,2.781,3,gray,23,l,-.013,2.326,.058,0x8a9594)
}
export function roof500(b,l){
 const f=new Frame(b,0,0,0,level)
 f.box(545.484,-.149,24.658,34.86,.315,25.929,0xaaa493,M.CONCRETE)
 f.box(524.862,-.154,23.97,6.523,.337,21.424,0xaba59c,M.STONE)
 f.box(540.342,.029,23.347,37.193,.054,19.274,0xc9bca8,M.CONCRETE)
 if(l)for(let j=1;j<31;j++)f.flat(521.752+j*1.194,.059,23.396,.021,19.047,0x867f74,M.CONCRETE)
 // Low white edge flashings along University and on the Cowper side.
 f.box(545.529,.117,11.89,34.746,.232,.302,pewter,M.METAL)
 f.box(545.482,.116,37.28,34.851,.295,.278,zinc,M.METAL)
 f.box(562.553,.115,24.653,.283,.284,25.287,zinc,M.METAL)
 overlook(f.sub(521.85,13.667,pi/2),l,20.527)
 overlook(f.sub(521.882,13.705),l,6.164)
 overlook(f.sub(522.052,34.224),l,6.081)
 terrace(f,l)
 plant(f,l)
 portal(f,l)
}
