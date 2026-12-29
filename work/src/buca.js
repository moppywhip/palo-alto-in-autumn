// 643 Emerson. Wood wainscot, red vinyl seats, checks, pictures tiled
// up to the crown, low arched openings and little coloured lamps.
import {pi,rng,M,tint,cos,sin} from './palette.js'
import {sign} from './atlas.js'
import {iron,silver,archBand,paper} from './millwork.js'
import {goblet,rocks} from './stemware.js'
import {bottle} from './unionBar.js'
import {trail} from './unionCraft.js'
import {pie} from './delfina.js'
import {family,medallion} from './bucaArt.js'
import {bucaPlan,banquet,partyWall,bucaFront,bucaBack,bucaAisles,bucaWalls,front643} from './emersonForestPlan.js'
const wood=0x754127,edge=0x4a261a,red=0x963721,saffron=0xb24d24,rust=0xa74b2c,brass=0xb58a50,plush=0x89342c
const ceiling=3.28
const bulbs=[0xff8e10,0x29a54f,0x416be5,0xffdab1,0xe42b23,0x228e62]
function strand(p,w,l,r){
 let prev
 const n=Math.ceil(w/.238)
 for(let j=0;j<=n;j++){
  let a=j/n,h=-.155+.142*cos(a*pi*2),x=w*(a-.5)
  const pos=[x,h,.046]
  if(prev)p.pipe(prev,pos,.009,iron,M.METAL,.009,4)
  prev=pos
  if(!l||j===0)continue
  p.pole(x,.046,h-.054,.057,.017,iron,M.METAL,.016,6)
  p.ball(x,h-.087,.046,.025,r.pick(bulbs),M.GLOW,.039,.026,6)
 }
}
function wallArt(p,w,l,seed,finish=saffron){
 const r=rng(179+seed)
 p.box(0,.566,.033,w,1.13,.079,wood,M.PLANK)
 p.box(0,1.139,.058,w,.089,.158,edge,M.PLANK)
 p.box(0,1.204,.053,w,.039,.127,brass,M.STAINED)
 p.box(0,.076,.078,w,.141,.101,edge,M.PLANK)
 p.box(0,2.205,.001,w,2.041,.026,finish,M.STUCCO)
 p.box(0,3.204,.072,w,.158,.154,edge,M.PLANK)
 if(!l)return
 for(let j=.06;j<w-.013;j+=.127)p.box(j-w*.5,.614,.081,.012,.955,.027,0x51321d,M.PLANK)
 const cols=Math.max(1,Math.round(w/.667)),span=w/cols
 for(let j=0;j<cols;j++){
  const m=r.pick([2,2,3,3,2,1]),x=span*(j+.5)-w/2
  for(let h=0;h<m;h++){
   const y=1.248+1.817*(h+.5)/m,u=span*r.b(.725,.932),v=Math.min(u*1.588,1.788/m)*r.b(.789,.939)
   const c=r.pick([0x493126,0x5e4127,brass,0x3b2012,0x986234,0x181f20,0xad7944])
   p.box(x,y,.052,u,v,.065,c,M.PLANK)
   p.box(x,y,.093,u-.036,v-.039,.023,tint(c,1.28),M.METAL)
   p.box(x,y,.108,u-.052,v-.056,.022,r.pick([0xe0d1b3,0xd1bba0,0xa58557]),M.MATTE)
   const k=(j*29+h*11+seed*13)%54
   sign(p,x,y,.122,u-.101,v-.097,family(k))
   if(l===2&&u>.47&&k%4===1)p.box(x,y-v*.5+.071,.129,.122,.036,.013,brass,M.CHROME)
  }
 }
 for(let j=0;j<Math.ceil(w/3.312);j++){
  const s=w/Math.ceil(w/3.312)
  strand(p.sub(-w/2+s*(j+.5),.112,0,3.141),s,l,r)
 }
}
function portal(p,l,curtain=false){
 const h=2.081,r=.928
 p.box(0,3.11,0,1.91,.444,.197,red,M.STUCCO)
 // An actual elliptical opening. Fill the spandrel and both inside
 // curves so the crown is closed when approached from either side.
 const pt=(t,a,z)=>p.p(r*sin(t),h+a,z)
 for(let i=-9;i<9;i++){
  const t=pi*i/18,u=pi*(i+1)/18
  const a=cos(t)*.814,b=cos(u)*.814
  for(let s of [-1,1])p.b.quad(pt(t,a,.098*s),pt(u,b,.098*s),pt(u,.829,.098*s),pt(t,.829,.098*s),red,M.STUCCO)
  p.b.quad(pt(t,a,-.101),pt(u,b,-.101),pt(u,b,.101),pt(t,a,.101),edge,M.PLANK)
 }
 for(let s of [-1,1]){
  let f=p.sub(0,.135*s,s>0?0:pi)
  archBand(f,0,h,.012,r*2,.815,.115,wood,M.PLANK,l,18)
  for(let u of [-1,1]){
   f.box(u*.971,1.064,.002,.113,2.147,.106,edge,M.PLANK)
   f.box(u*.971,2.096,.016,.199,.131,.146,brass,M.STAINED)
   if(l&&curtain)for(let j=0;j<6;j++){
    let x=.913+.039*(j%3)
    f.beam([u*x,.009,.137+j*.02],[u*.986,1.172,.109+j*.029],.091,.127,tint(plush,.818+j*.041),M.FABRIC)
    f.beam([u*.986,1.151,.109+j*.029],[u*(x-.058*j),2.633,.079+j*.02],.09,.127,tint(plush,.818+j*.041),M.FABRIC)
    f.box(u*.971,1.183,.146,.156,.129,.318,brass,M.FABRIC)
   }
  }
  if(l)strand(f.sub(0,.051,0,3.291),2.103,l,rng(831))
 }
}

function ladder(p,l){
 p.box(0,.444,0,.443,.067,.421,0x5e2820,M.PLANK)
 p.box(0,.491,0,.423,.051,.392,0x3e4630,M.FABRIC)
 for(let s of [-1,1]){
  p.beam([s*.19,.007,-.219],[s*.187,.914,-.231],.041,.04,edge,M.PLANK)
  p.box(s*.182,.209,.189,.042,.432,.047,wood,M.PLANK)
  if(l)p.box(s*.184,.191,-.01,.032,.027,.371,wood,M.PLANK)
 }
 for(let i=0;i<(l?3:1);i++)p.box(0,.878-i*.096,-.228,.375,.056,.043,wood,M.PLANK)
 if(l)for(let j=-2;j<=2;j++)p.box(j*.067,.786,-.23,.026,.201,.025,edge,M.PLANK)
}
function party(p,k,n,side,l){
 const v=p.sub(0,0,0,.793)
 p.box(0,.735,0,1.347,.071,.927,edge,M.PLANK)
 for(let x of [-.583,.583])for(let z of [-.352,.352])p.box(x,.356,z,.063,.713,.067,edge,M.PLANK)
 // A woven cloth folded at four corners, with separate hanging skirts.
 p.box(0,.774,0,1.373,.034,.952,0xfff9ef,M.GINGHAM)
 for(let s of [-1,1]){
  p.box(0,.644,.473*s,1.353,.259,.012,0xeae0d5,M.GINGHAM)
  p.box(.681*s,.601,0,.014,.349,.947,0xf5e9dc,M.GINGHAM)
  for(let t of [-1,1]){
   const u=p.sub(.677*s,.464*t,pi/4*s*t)
   u.box(0,.568,0,.068,.384,.078,0xf5ebe1,M.GINGHAM)
   ladder(p.sub(t*.309,.733*s,s===1?pi:0),l)
  }
 }
 if(!l)return
 for(let s of [-1,1])for(let a of [-1,1]){
  const q=v.sub(.296*s,.264*a,a===1?pi:0)
  q.pole(0,0,.001,.024,.078,paper,M.GLAZE,.115,12)
  q.pole(0,0,.024,.004,.117,0xe2decf,M.GLAZE,.116,12)
  if(!n){
   q.box(0,.044,.002,.094,.03,.167,0x5c382f,M.FABRIC)
   q.box(0,.061,0,.097,.021,.033,0xd9c598,M.METAL)
  }else for(let j=-2;j<=2;j++)q.ball(.028*j,.041,.013*sin(j*3),.024,j%2?0xa0361a:0xd7863a,M.GLAZE,.016,.033,6)
  for(let u of [-1,1]){
   q.box(u*.139,.009,0,.013,.009,.193,silver,M.CHROME)
   q.box(u*.139,.012,.076,.022,.008,.042,silver,M.CHROME)
  }
  if(k%3===2)goblet(q.sub(-.194,.119),l,n?0x672320:0,.175)
  else rocks(q.sub(-.194,.121),l,.124,.031,.041,n?0x8b421c:0)
 }
 if(n){
  v.pole(0,0,0,.042,.119,paper,M.GLAZE,.169,15)
  if(k%2===0)pie(v.sub(0,0,0,.044),l,n)
  else for(let j=0;j<13;j++)v.ball(.085*sin(j*2.4),.073,.079*cos(j*1.792),.044,j%2?0xaf4c2a:0x903119,M.GLAZE,.032,.043,7)
 }
 let x=side*.454
 v.box(x,.126,0,.184,.25,.042,0x3c3323,M.PLANK)
 v.box(x,.121,0,.162,.209,.053,0xe2cca6,M.MATTE)
 for(let j of [-1,1])sign(v.sub(x,j*.03,j===1?0:pi),0,.142,.006,.124,.078,'Buca',0xb83619,'Script',539,0)
 for(let j of [-1,1]){
  v.pole(x+.155*side,j*.051,0,.106,.026,j===1?0xe0ded1:0x5a4030,M.GLAZE,.031,6)
  v.pole(x+.155*side,j*.051,.103,.023,.03,silver,M.CHROME,.021,7)
 }
}
function lobby(q,l){
 const host=q.sub(.122,-2.107)
 host.box(0,.531,0,1.293,1.064,.667,edge,M.PLANK)
 host.box(0,1.091,0,1.472,.067,.74,0x915531,M.STAINED)
 host.box(0,.58,.336,1.11,.771,.046,wood,M.PLANK)
 sign(host,0,.638,.364,.711,.34,'Buca',0xffc69b,'Script',559,1)
 if(l){
  host.box(.237,1.246,0,.463,.239,.074,iron,M.METAL)
  host.box(.237,1.132,0,.099,.057,.244,silver,M.CHROME)
  host.box(-.311,1.128,.099,.321,.016,.379,0x281f17,M.FABRIC)
  host.box(-.313,1.14,.101,.292,.01,.344,paper,M.MATTE)
  host.box(-.377,1.148,.031,.021,.016,.168,0x462621,M.METAL)
 }
 const f=q.sub(0,-16.79),r=rng(864)
 f.box(0,.497,0,4.227,.976,1.529,wood,M.PLANK)
 f.box(0,.983,0,4.365,.096,1.641,edge,M.STAINED)
 f.box(0,1.575,-.72,4.353,2.728,.168,wood,M.PLANK)
 f.box(0,1.969,-.627,3.682,1.776,.081,0x775e48,M.GLASS)
 for(let i of [-1,1]){
  f.box(i*1.953,1.951,-.535,.193,1.828,.257,edge,M.PLANK)
  f.box(i*3.415,1.211,-.591,2.596,2.421,.334,wood,M.PLANK)
  f.box(i*3.415,1.213,-.371,1.304,2.398,.123,edge,M.PLANK)
  f.box(i*3.415,1.514,-.28,.626,.694,.071,0x54544a,M.GLASS)
  f.box(i*3.415,1.051,-.271,.812,.068,.147,silver,M.METAL)
  q.box(i*5.43,.403,-15.964,.753,.826,3.227,wood,M.PLANK)
  q.box(i*5.43,.836,-15.963,.807,.071,3.278,edge,M.STAINED)
  for(let j=0;j<6;j++)q.pole(i*5.318,-14.663-j*.526,.872,.31,.123,0x383127,M.GLAZE,.072,8)
 }
 for(let i=0;i<3;i++){
  let y=1.259+.488*i
  f.box(0,y,-.47,3.676,.051,.329,edge,M.PLANK)
  if(l===2)for(let j=-12;j<=12;j++)bottle(f,.135*j,y+.026,-.461,r,l,i+j+12)
 }
}
export function familyStyle(b,l){
 const q=bucaPlan.frame(b)
 q.flat(0,.002,-8.894,11.67,17.872,0x64381d,M.PLANK)
 q.box(0,ceiling+.104,-8.891,11.683,.216,17.827,0x723523,M.STUCCO)
 const r=rng(2943)
 for(let side of [-1,1]){
  const a=q.sub(side*5.74,-8.87,side*pi/2)
  wallArt(a,17.732,l,side===1?17:35,side===1?rust:saffron)
  if(l)for(let i=-1;i<=1;i++){
   let x=i*2.92
   a.box(x,.563,.222,2.914,1.109,.246,plush,M.VINYL)
   a.box(x,.41,.376,2.902,.114,.279,plush,M.VINYL)
  }
 }
 let j=0
 bucaWalls(q,(p,w,d)=>{
  p.box(0,1.638,0,w,3.297,d,saffron,M.STUCCO)
  for(let s of [-1,1])wallArt(p.sub(0,(d*.5+.008)*s,s===1?0:pi),w,l,++j,s>0?red:rust)
 })
 for(let [i,x] of bucaAisles.entries()){
  for(let d of [bucaFront,bucaBack])portal(q.sub(x,-d),l,i===1)
  if(l){
   const uv=medallion(),w=i===0?5.912:4.936
   for(let k=0;k<3;k++)q.flat(x,.009,-(5.997+3.231*k),w,3.231,0xfaf5ec,M.SIGN,uv)
   for(let j=0;j<4;j++){
    let d=5.884+j*2.191
    const c=q.sub(x,-d)
    c.box(0,3.107,0,w+.343,.281,.256,red,M.PLANK)
    strand(c.sub(0,.154,0,3.067),w-.081,l,r)
    if(i===1&&l===2)for(let k=0;k<9;k++)trail(c.sub((k-4)*.499,.083,0,3.166),r,l,3+k%5)
    for(let s of [-1,1])c.b.quad(c.p(.17*s,3.276,.138),c.p(s*w*.43,3.276,.138),c.p(s*w*.43,3.276,1.989),c.p(.17*s,3.276,1.989),0xe5c695,M.SIGN,[0,-1,0],family(35+j*2+s))
   }
  }
  for(let d of [2.1,5.857,8.33,10.858,13.002,16.124]){
   const c=q.sub(x,-d)
   c.pole(0,0,2.788,.498,.012,edge,M.METAL,.012,7)
   c.pole(0,0,2.774,.184,.177,brass,M.CHROME,.051,13)
   c.ball(0,2.761,0,.147,0xffdead,M.GLOW,.116,.147,13)
  }
 }
 banquet(q,(p,k,n,s)=>party(p,k,n,s,l))
 for(let [x,d,n] of front643)party(q.sub(x,-d),3,n,x>0?1:-1,l)
 lobby(q,l)
}
