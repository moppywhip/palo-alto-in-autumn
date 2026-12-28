// The two public aisles join at both ends of an oak-and-cane planter.
import {M,pi,rng,tint,sin,cos} from './palette.js'
import {wildChair,pedestal,banquet} from './wildChairs.js'
import {stepIn,wildLayout} from './wildTables.js'
import {chandeliers,pendants,vault,louvers,boothZ} from './wildPlan.js'
import {wildPatio} from './wildPatio.js'
import {wildBar} from './wildBar.js'
import {botanical} from './wildGreens.js'
import {placeSetting} from './wildService.js'
import {mural} from './wildBrush.js'
import {wildFront,cornerRoof} from './wildFront.js'

const white=0xfaf5eb,birch=0xf3ecd9,brass=0xbe8a38,ivory=0xffecca
const wood=M.PLANK,metal=M.METAL
function parquet(f,l){
 f.flat(180.78,0,72.42,18.44,16.24,0x895733,M.MAPLE)
 if(!l)return
 const r=rng(611)
 for(let i=0;i<92;i++){
  const x=171.56+(i+.5)*.2
  let z=65.497
  for(let v=0;z<80.544;v++){
   const Z=Math.min(80.544,z+r.b(v?1.45:.43,3.522))
   const c=tint(r.pick([0xd79455,0xd29b63,0xdb9a51,0xd5934a,0xdca15f]),r.b(.911,1.061))
   f.flat(x,.0035,(z+Z)/2,.1989,Z-z-.0014,c,M.MAPLE)
   z=Z
  }
 }
}
function artWall(f){
 // Cut the top edge to the pitch of the exposed ceiling. Keep the print
 // continuous across the diagonal, including above the last light.
 const q=f.sub(189.707,0,pi/2)
 const x=74.997,X=80.412,y=.163,t=vault(x),T=vault(X)
 const [u,v,U,V]=mural(),l=(T-y)/(t-y)
 const a=q.p(x,y,0),b=q.p(X,y,0),c=q.p(X,T,0),d=q.p(x,t,0)
 q.b.tri(a,b,c,white,M.SIGN,null,[u,v,U,v,U,v+l*(V-v)])
 q.b.tri(a,c,d,white,M.SIGN,null,[u,v,U,v+l*(V-v),u,V])
 q.box(77.698,.097,.017,5.417,.194,.056,0x885632,wood)
 q.box(77.704,.187,.059,5.4,.019,.016,0x684127,wood)
}
function rear(f,l){
 const q=f.sub(189.724,0,pi/2)
 q.box(72.385,1.395,-.128,16.217,2.798,.239,white,M.STUCCO)
 q.box(72.961,.121,.008,4.16,.221,.059,0xbb823f,wood)
 q.box(73.982,1.196,.024,1.349,2.397,.074,0x0e3c41,wood)
 const c=0x194e4b
 q.box(73.955,1.084,.081,1.104,2.161,.056,c,wood)
 q.box(73.519,1.099,.119,.041,.272,.043,brass,metal)
 if(l){
  for(let h of [.552,1.479])q.box(73.989,h,.134,.879,.784,.041,tint(c,.931),wood)
  for(let x of [73.418,74.492])q.box(x,1.119,.126,.072,2.131,.042,tint(c,1.037),wood)
 }
 f.box(189.814,3.235,76.341,.188,.995,3.018,white,M.STUCCO)
 artWall(f)
}
function ceiling(f,l){
 const h=2.806,Z=80.414,z=74.912,L=171.568,R=189.79
 // Bar ceiling and the substantial low header between the two rooms.
 f.box(180.835,h+.095,69.756,18.55,.181,10.684,white,M.STUCCO)
 f.box(180.785,3.118,boothZ,18.34,1.464,.395,white,M.STUCCO)
 f.box(180.824,2.414,boothZ,18.354,.172,.518,0xf1ecdf,wood)
 for(const x of [173.631,178.362,183.225,188.092]){
  f.box(x,1.603,boothZ,.214,3.187,.235,birch,wood)
  if(l)for(const a of [-.057,.057])for(const y of [1.73,2.206])
   f.box(x+a,y,boothZ+.121,.021,.021,.018,0x998470,metal)
 }
 f.box(180.779,2.731,80.257,18.298,.297,.282,birch,wood)
 if(l){
  f.box(180.781,2.635,80.074,18.297,.047,.106,0xe6ddc8,wood)
  f.box(180.781,2.857,80.069,18.298,.079,.112,0xebe3d0,wood)
  for(let x of louvers){
   f.box(x,2.724,80.048,.235,.287,.052,0xefe5ca,wood)
   for(let u of [-.067,.067])for(let y of [2.639,2.814]){
    const p=f.sub(x+u,80.019,pi,y)
    p.disk(0,0,0,.022,.022,0xaea28e,metal,10)
    p.pipe([0,0,0],[0,0,.011],.013,0x685943,metal,.013,6)
   }
  }
 }
 f.box(171.692,2.719,78.041,.217,.371,4.563,white,wood)
 const a=f.p(L,vault(Z),Z),b=f.p(R,vault(Z),Z),c=f.p(R,vault(z),z),d=f.p(L,vault(z),z)
 f.b.quad(a,d,c,b,0x958882,wood)
 // Vertical boarding closes the low doorway beneath the declining pitch.
 const near=f.sub(171.736,0,-pi/2)
 near.b.quad(near.p(-Z,2.56,0),near.p(-z,2.56,0),near.p(-z,vault(z),0),near.p(-Z,vault(Z),0),white,wood)
 if(l){
  const r=rng(5551),n=29
  for(let j=0;j<n;j++){
   const u=z+(Z-z)*j/n,v=z+(Z-z)*(j+1)/n-.0027
   const y=vault(u)-.004,Y=vault(v)-.004
   f.b.quad(f.p(L,y,u),f.p(R,y,u),f.p(R,Y,v),f.p(L,Y,v),tint(white,r.b(.918,1.047)),wood)
  }
 }
 for(let i=0;i<17;i++){
  const x=171.816+i*1.109
  f.beam([x,vault(z)-.07,z],[x,vault(Z)-.07,Z],.181,.115,white,wood)
  if(!l)continue
  f.box(x,3.563,75.212,.119,.441,.15,birch,wood)
  f.box(x,2.844,79.988,.097,.089,.226,0x8e877f,metal)
  for(let s of [-1,1]){
   const u=x+s*.063
   f.beam([u,2.876,79.808],[u,2.64,80.018],.033,.014,0x979386,metal)
   f.beam([u,2.956,79.195],[u,2.786,80.016],.062,.014,0xc5bdaf,metal)
   if(l===2)for(let j=0;j<3;j++){
    const z=79.309+j*.258,h=2.932-.053*j
    f.pipe([u,h,z],[u+.012*s,h,z],.012,0x514b43,metal,.011,6)
   }
  }
  f.box(x,2.594,80.121,.167,.11,.073,0xaaa292,metal)
  f.box(x,2.593,80.07,.137,.086,.043,birch,metal)
  if(l===2)for(let u of [-1,1]){
   f.box(x+.042*u,2.594,80.042,.012,.013,.018,0x766b5c,metal)
   f.box(x+.031*u,3.528,75.29,.015,.015,.013,0x967e68,metal)
  }
 }
}
function sputnik(q,l){
 const y=2.638
 q.pole(0,0,y-.116,.943,.013,brass,metal,.013,8)
 q.pole(0,0,vault(76.366)-.043,.044,.09,brass,metal,.13,9)
 for(let i=0;i<3;i++){
  const f=q.sub(0,0,-.331+i*1.906),h=y+.129*i
  f.pole(0,0,h-.027,.062,.033,0x715126,metal,.033,7)
  for(const s of [-1,1]){
   const a=i===1?.635:.562
   f.pipe([s*.023,h,0],[s*(a-.065),h,0],.008,brass,metal,.008,5)
   f.pipe([s*(a-.065),h,0],[s*a,h-.032,0],.008,brass,metal,.008,5)
   f.pipe([s*a,h-.032,0],[s*a,h-.126,0],.009,brass,metal,.009,5)
   f.pole(s*a,0,h-.181,.07,.025,brass,metal,.021,8)
   f.ball(s*a,h-.216,0,.052,ivory,M.GLOW,.053,.052,l===2?9:5)
  }
 }
 if(l===2){
  // Fine exposed flex curves from the centre down to the arms.
  for(let j=0;j<3;j++){
   const f=q.sub(0,0,-.331+j*1.906)
   for(let s of [-1,1]){
    const h=.129*j
    const p=t=>[s*(.007+.435*t+.232*sin(t*pi)),y+h+.312*(1-t)+.172*sin(2*t*pi),.126*s*sin(t*pi)]
    for(let i=0;i<16;i++)f.pipe(p(i/16),p((i+1)/16),.0036,0x806437,metal,.0036,5,false)
    f.pipe([s*.409,y+h,0],[s*.453,y+h,0],.013,0xb98235,metal,.013,9)
   }
  }
  q.ball(0,y-.127,0,.026,brass,metal)
 }
}
function lighting(f,l){
 for(const x of chandeliers)sputnik(f.sub(x,76.366),l)
 for(const x of pendants){
  const z=70.068
  f.pole(x,z,2.77,.046,.061,brass,metal,.084,9)
  f.pole(x,z,2.22,.57,.011,brass,metal,.009,6)
  f.pole(x,z,2.266,.022,.151,brass,metal,.066,16)
  f.pole(x,z,2.262,.006,.149,0xe9be6e,metal,.152,15)
  f.pole(x,z,2.163,.109,.027,brass,metal,.021,9)
  f.ball(x,2.117,z,.051,ivory,M.GLOW,.065,.051,8)
 }
 if(!l)return
 for(const z of [68.579,71.671,73.729])for(let i=0;i<=8;i++){
  const x=173.078+i*1.861
  f.pole(x,z,2.79,.021,.079,0xc9c1af,metal,.093,10)
  f.pole(x,z,2.784,.011,.058,0xfff8e0,M.GLOW,.071,10)
 }
 for(const x of louvers){
  if(x>=189)continue
  f.box(x+2.001,2.497,80.046,3.972,.034,.043,white,metal)
  for(const dx of [.302,1.804,3.547]){
   const q=f.sub(x+dx,80.022)
   q.pole(0,0,2.446,.058,.019,white,metal)
   q.pipe([0,2.461,0],[.019,2.352,-.095],.04,white,metal,.053,8)
   q.pipe([.019,2.352,-.095],[.022,2.347,-.101],.041,0xfff4ca,M.GLOW,.039,8)
  }
 }
}
export function wildRoom(b,l){
 const f=stepIn(b)
 parquet(f,l)
 cornerRoof(f,l)
 wildFront(f,l)
 rear(f,l)
 ceiling(f,l)
 lighting(f,l)
 const r=rng(2851)
 banquet(f,l)
 wildLayout(b,(q,t)=>pedestal(q,t,l,r),(q,s,t)=>{
  wildChair(q,s,l)
  placeSetting(q,s,t,l)
 })
 botanical(f,l)
 wildBar(f,l)
 wildPatio(b,l)
}
