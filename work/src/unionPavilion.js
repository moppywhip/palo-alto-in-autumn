// The 271 parklet, viewed both from inside its low railing and from
// the road. The slate chairs and tables here also appear in the photos
// of the folding windows. The neighbouring restaurant has its own set.
import {M,pi,TAU,sin,cos,tint,mix,rng} from './palette.js'
import {lathe} from './tableware.js'
import {burger,frenchToast,cover} from './localKitchen.js'
import {chair,leaf} from './unionCraft.js'
import {servedCurb,curbDiner} from './unionOutside.js'

const steel=M.METAL,iron=0x242526,wire=0x353130,ash=0x453731,paper=0xf4eee2
const grey=0x949695,silver=0xc8cbc6,pale=0xe4dbcc,brass=0xaa794c
const ember=0xeb9f50,two=[-1,1]
export function curbChair(q,l,id,s,k){
 const salt=(id*7+s+3*k)%11
 chair(q,l,salt%3===0?5:salt%2?1:7)
}
export function planks(q,l,height,width,depth,shade,N){
 // Shallow grooves break up the otherwise continuous highlights from
 // the pale tabletops. Seat heights are measured to the board surface.
 q.box(0,height-.028,0,width-.006,.048,depth-.009,0xaca499,M.PLANK)
 for(let j=0;j<N;j++){
  const x=((j+.5)/N-.5)*width
  q.box(x,height-.013,0,width/N-.0024,.026,depth,j%2?tint(shade,.973):shade,M.PLANK)
 }
}
export function pedestal(f,l,h){
 const c=0x302f30
 f.pole(0,0,.036,h-.093,.04,c,steel,.04,l?12:6)
 f.pole(0,0,.003,.017,.239,c,steel,.244,l?18:8)
 if(!l)return
 f.pole(0,0,.02,.027,.235,c,steel,.057,18)
 f.pole(0,0,.028,.051,.052,c,steel,.049,10)
 f.box(0,h-.063,0,.456,.027,.432,ash,steel)
 if(l===2)for(let d of two)for(let s of two)f.pole(d*.153,s*.151,h-.083,.013,.015,silver,steel)
}
export function pump(p,l){
 // Small clear pump bottle, tag and crooked spout on the outside tables.
 p.pole(0,0,.001,.093,.024,0xdadcd4,M.GLAZE,.022,9)
 p.pole(0,0,.029,.048,.024,0xd4cac0,M.MATTE)
 p.pole(0,0,.095,.016,.012,paper,steel)
 p.pole(0,0,.107,.019,.006,silver,steel)
 if(l===2){
  p.pipe([0,.126,0],[.037,.129,.002],.005,paper,steel)
  p.pipe([.036,.129,.002],[.04,.12,.002],.004,paper,steel)
  p.box(0,.052,.023,.021,.019,.002,0x68a494,M.MATTE)
 }
}
function breakfast(q,l,r,special){
 const k=q.sub(.006,0,r.b(-.26,.25))
 if(special&&l===2)cover(k,special%2===0?burger:frenchToast,.098)
 else{
  k.pole(0,0,0,.018,.116,paper,M.GLAZE,.136,19)
  k.pole(0,0,.019,.008,.136,paper,M.GLAZE,.139,19)
  for(let i=0;i<11;i++){
   const a=i*2.3999,d=r.b(.061,.094)
   const t=k.sub(cos(a)*d,sin(a)*d,a)
   if(i%4)t.ball(0,.038,0,.025,r.pick([0xd39342,0xcf7823,0xa4551d]),M.MATTE,.015,.024,6)
   else t.ball(0,.043,0,.031,r.pick([0x73922a,0x4b6a25,0x597431]),M.MOSS,.018,.017,5)
  }
  k.ball(-.016,.044,0,.078,paper,M.GLAZE,.021,.068,11)
  k.ball(-.011,.064,-.003,.028,0xf8ac29,M.GLAZE,.017,.033,11)
 }
 k.box(-.164,.012,.021,.056,.019,.177,0x3a3231,M.FABRIC)
 k.box(-.163,.027,.023,.01,.005,.184,silver,M.CHROME)
 k.pole(.147,-.087,.002,.093,.031,0xbdbab2,M.GLAZE,.034,10)
}
// The parklet is set with milk-bottle carafes, water glasses and
// white rolls with two narrow stripes. The glasses have a fluted base.
function foldedCloth(f,l){
 const g=f.sub(.016,.002,-.031,.021)
 g.pipe([-.113,.003,0],[.109,.003,0],.022,paper,M.FABRIC,.025,11)
 for(let s of two){
  g.pipe([.071*s,.003,0],[.075*s,.003,0],.0254,0x6d6258,M.FABRIC,.0254,10)
  g.pipe([.08*s,.003,0],[.082*s,.003,0],.0252,0xa79577,M.FABRIC,.0252,10)
 }
 const glass=f.sub(.144,-.084),n=l>1?14:8
 lathe(glass,[[.022,.002],[.027,.008],[.028,.04],[.036,.097]],0x205500,78,n)
 lathe(glass,[[.035,.095],[.037,.098],[.036,.1],[.034,.098]],0xc9d9d5,M.CHROME,n)
 if(l===2)for(let j=0;j<8;j++){
  const t=glass.sub(0,0,j*pi/4)
  t.pipe([.026,.009,0],[.029,.061,0],.0013,0xa9bcb6,M.CHROME,.0008,4,false)
 }
}
function carafe(f,l,r){
 const n=l===2?16:9,water=r.b(.105,.175)
 lathe(f,[[.032,.003],[.045,.006],[.046,.035],[.045,.171],[.043,.192],[.031,.209],[.022,.228],[.022,.254],[.025,.256]],0x236400,78,n)
 lathe(f,[[.044,.009],[.044,water],[.002,water+.002]],0x104901,78,n)
 lathe(f,[[.024,.254],[.026,.257],[.026,.264],[.021,.265],[.022,.259]],0xd2dcd6,M.CHROME,n)
 if(l===2)for(let x of [-.031,.005,.027]){
  const z=Math.sqrt(.0463**2-x*x)
  f.pipe([x,.02,z],[x+.0007,water+.01,z],.0013,0xc3cccb,M.CHROME,.00024,4,false)
 }
}
export function curbTable(q,id,l){
 const r=rng(id*636)
 for(let k of two){
  const t=q.sub(0,k*.326)
  planks(t,l,.771,.798,.649,paper,5)
  pedestal(t,l,.771)
  if(!l)continue
  for(let s of two){
   if(servedCurb(id,s,k))continue
   const t=q.sub(s*.207,k*.321,pi+s*pi/2,.772)
   if(curbDiner(id,s,k))breakfast(t,l,r,k===-1&&s===1?id:0)
   else foldedCloth(t,l)
  }
 }
 if(l){
  // Keep the served place free for the plate, hands and water glass.
  const f=q.sub(0,.096,.041*id,.773)
  carafe(f,l,r)
  if(id%3===0)pump(q.sub(-.08,-.059,id*.753,.772),l)
  if(id===7||id===5||id===10){
   const p=q.sub(.106,.048,1.283,.772)
   p.pole(0,0,0,.056,.034,0x8f9b93,M.GLAZE,.039,10)
   p.pole(0,0,.056,.008,.035,0xffe9a7,M.GLOW,.033,9)
   p.ball(0,.074,0,.006,0xffb142,M.GLOW,.014,.008)
  }
 }
}
export function burner(q,l){
 // A wire pyramid flares into the brown base. Three tiers of punched
 // sheet metal meet the corners of the reflector at the top.
 const ht=2.236,R=.236
 q.box(0,.336,0,.444,.644,.428,0x59473f,steel)
 q.box(0,.059,0,.463,.072,.451,0x3f342f,steel)
 q.box(0,.678,0,.49,.069,.463,grey,steel)
 q.box(0,.365,.216,.396,.546,.016,0x403438,steel)
 q.box(0,.55,.229,.119,.032,.013,silver,steel)
 q.pole(0,0,.697,1.346,.041,0x9d9687,M.GLASS,.041,10)
 q.pole(0,0,.719,.664,.028,ember,M.GLOW,.007,9)
 q.box(0,2.042,0,.247,.105,.241,wire,steel)
 q.box(0,ht-.027,0,.494,.037,.492,silver,steel)
 if(!l)return
 for(let i=0;i<4;i++){
  const f=q.sub(0,0,i*pi/2)
  f.beam([R,.643,R],[.129,2.134,.129],.029,.033,silver,steel)
  f.box(0,.69,R,.476,.019,.022,silver,steel)
  for(let j=0;j<4;j++)f.box(0,2.121+.018*j,.144,.315,.012,.058,grey,steel)
  const n=l>1?27:10
  for(let j=0;j<n;j++){
   const t=j/(n-1),y=.728+1.269*t,w=.209-.084*t
   f.box(0,y,w,w*2,.004,.005,tint(grey,.72),steel,31)
  }
  if(l>1)for(let k=-3;k<=3;k++){
   f.pipe([k*.047,.717,.207],[k*.026,2.014,.122],.0022,silver,steel,.0022,4,false)
  }
 }
 for(let d of two){
  q.pipe([d*.201,.051,.159],[d*.243,.051,.159],.047,wire,steel,.047,9)
  q.pole(.218*d,-.189,.082,.552,.013,grey,steel)
 }
}
export function roller(q,w,top,i,l){
 // Only the traffic side carries roller shades. Thin cords hang clear
 // of the folding edge and are tied off beside each timber upright.
 const drop=[1.764,1.788,1.751,1.714,.274,.191,.303][i]
 const W=w-.159,h=top-.245
 const n=l===2?23:l?12:3,m=l===2?9:3
 const point=(u,t)=>{
  const ease=sin(t*pi),hem=Math.pow(Math.abs(2*u-1),6)
  const ripple=.034*sin(u*4.121+i*2.767)*ease+.008*sin(u*23+5*t+i)*t
  const depth=.012*t+.049*ease+ripple+.025*sin(21*t+i)*hem
  return [(u-.5)*W,h-drop*t-.012*sin(u*pi)*t,depth+.054]
 }
 for(let j=0;j<n;j++)for(let k=0;k<m;k++){
  const t=k/m,T=(k+1)/m,u=j/n,v=(j+1)/n
  const p=[point(u,T),point(v,T),point(v,t),point(u,t)].map(a=>q.p(...a))
  const uv=[u,T,v,t]
  q.b.quad(...p,0xf4f0e6,M.FABRIC,null,uv)
  const back=p.map(([x,y,z])=>[x+.006*q.v,y,z-.006*q.u])
  q.b.quad(back[1],back[0],back[3],back[2],0xece4d6,M.FABRIC,null,[v,T,u,t])
 }
 if(!l)return
 q.box(0,h+.064,.044,W+.135,.124,.127,0xcac7be,steel)
 q.pipe([-W*.5-.027,h,.082],[W*.5+.027,h,.082],.039,pale,M.FABRIC,.038,8)
 for(let j=0;j<n;j++){
  const a=point(j/n,1),b=point((j+1)/n,1)
  q.pipe(a,b,.017,0xcdc4b4,M.FABRIC,.018,6,false)
 }
 for(let s of two){
  q.box(s*(W/2+.013),h+.02,.087,.029,.155,.158,wire,steel)
  q.pipe([s*W/2,h,.091],[s*W/2,h-drop,.084],.0049,grey,M.FABRIC)
 }
 const x=W/2+.038
 q.pipe([x,h,.06],[x,h-.879,.042],.0034,grey,M.FABRIC)
 q.pipe([x-.019,h,.06],[x,h-.879,.042],.0034,grey,M.FABRIC)
 q.ball(x,h-.879,.039,.011,grey,steel,.026,.012)
}
export function garland(f,z,T,l,k){
 if(!l)return
 const R=rng(3491+k*51+3*z),steps=k%2===0?21:32
 const point=j=>[.083*cos(5.62*j/6),T-.371-1.457*j/32,z+.085*sin(5.62*j/6)]
 for(let i=0;i<steps;i++){
  const a=point(i),b=point(i+1)
  f.pipe(a,b,.006,0x496038,M.BARK,.005,5)
  const shoot=f.sub(a[0],a[2],R()*TAU,a[1])
  leaf(shoot,R,l,R.b(.079,.168),R.b(-.132,.023))
  if(l===2&&i%3===0)shoot.ball(-.022,-.02,.015,.017,R.pick([0xb75b2a,0x834627,0xcc883a]),M.GLAZE,.021,.012,6)
 }
}
// The black domes hang between the tall pyramid heaters.
// They extend over the edges of the tables, leaving the aisle open.
function dome(q,l){
 const hook=0x2c2a26
 q.pipe([-.428,.226,-.88],[0,.236,0],.014,hook,steel)
 q.pole(0,0,-.122,.371,.012,hook,steel,.012,7)
 lathe(q,[[.324,-.033],[.326,-.015],[.308,.018],[.248,.049],[.168,.078],[.085,.098],[.074,.13],[.051,.142],[.002,.152]],hook,steel,l===2?20:10)
 lathe(q,[[.037,.062],[.145,.045],[.266,.007],[.325,-.034]],grey,steel,14)
 q.pole(0,0,-.16,.054,.091,wire,steel,.11,11)
 q.pole(0,0,-.132,.185,.06,grey,M.CHROME,.066,12)
 if(l!==2)return
 for(let i=0;i<15;i++){
  const a=i*TAU/15
  q.pipe([.1*sin(a),-.118,.1*cos(a)],[.208*sin(a),.031,.208*cos(a)],.0039,iron,steel,.0039,4)
 }
 for(let j=0;j<3;j++)lathe(q,[[.102+j*.021,-.103+j*.032],[.107+j*.021,-.097+j*.032]],wire,steel,16)
}
function crystal(p,x,y,z,r,h){
 // The alternating facets catch the sky, cloth and warm filament.
 const base=p.p(x,y-h,z),top=p.p(x,y+.004,z)
 const point=i=>p.p(x+cos(i*TAU/5)*r,y-h*.327,z+sin(i*TAU/5)*r)
 const c=[0xabb4b6,0xfff6d6,0xc3aa89,0xdddfd5,0xa99d92]
 for(let k=0;k<5;k++){
  const a=point(k),b=point(k+1)
  p.b.tri(base,a,b,c[k],M.CHROME)
  p.b.tri(top,b,a,c[(k+3)%5],M.GLAZE)
 }
}
function chandelier(p,l,i){
 const f=p.sub(0,.164,i*.31)
 const gold=0xb58b59,trim=0x825831
 f.pole(0,0,0,.453,.009,trim,steel)
 f.pole(0,0,.431,.047,.107,wire,steel,.113,11)
 lathe(f,[[.009,-.137],[.045,-.085],[.084,-.033],[.078,.001],[.036,.019],[.04,.166],[.069,.189],[.027,.224],[.024,.252]],gold,steel,12)
 const n=7
 for(let k=0;k<n;k++){
  const t=f.sub(0,0,k*TAU/n)
  const route=[[0,-.031,0],[.091,-.056,0],[.19,-.083,0],[.278,-.059,0],[.283,.031,0]]
  for(let j=1;j<route.length;j++)t.pipe(route[j-1],route[j],.012,trim,steel,.013,6)
  t.pole(.283,0,.016,.026,.026,gold,steel,.061,10)
  t.pole(.283,0,.042,.087,.019,paper,M.GLAZE,.017,9)
  t.ball(.283,.164,0,.019,0xffbd57,M.GLOW,.048,.024,8)
  if(l!==2)continue
  for(let j=1;j<10;j++){
   const a=j/10,h=.22-.334*a+.124*a*a
   const b=TAU*a/n,R=.281+.017*sin(a*pi)
   crystal(t,.273*a,h+.09*(1-a)*(1-a),0,.012,.024)
   crystal(t,R*cos(b),.042-.11*sin(pi*a),R*sin(b),.011,.024)
  }
  crystal(t,.281,-.078,0,.023,.109)
  crystal(t,.152,-.094,0,.017,.074)
  crystal(t,.069,-.137,0,.024,.097)
 }
 if(l===2)crystal(f,0,-.146,0,.041,.146)
}
function pendant(f,h,k,l){
 const light=k%2?0xffcf81:0xffbf5e
 f.pole(0,0,-h,h,.004,wire,steel,.004,4)
 f.pole(0,0,-h-.056,.061,.019,wire,steel,.026,9)
 const p=f.sub(0,0,0,-h)
 if(l===2){
  const points=k%3===0?[[.002,-.195],[.028,-.174],[.04,-.135],[.021,-.059],[.015,-.042]]:
   [[.001,-.183],[.046,-.162],[.058,-.113],[.043,-.073],[.017,-.054]]
  lathe(p,points,0x4e9400,78,11)
  p.pipe([.011,-.053,0],[.008,-.143,0],.0046,light,M.GLOW,.003,4)
  p.pipe([-.011,-.053,0],[.008,-.143,0],.0046,light,M.GLOW,.003,4)
 }
 p.ball(0,-.111,0,.023,light,M.GLOW,k%3===0?.042:.031,.023)
}
export function strings(q,w,T,l,i){
 if(!l)return
 const even=i%3===1
 for(let k=-1;k<=1;k++){
  if(!k&&even)continue
  const x=w*.322*k
  pendant(q.sub(x,.503-.19*cos(i+k*3.2),0,T-.18),.188+.115*(1+sin(k*4.234+i*2.42)),i+k,l)
 }
 if(even)chandelier(q.sub(0,0,0,T-.693),l,i)
 if(i)dome(q.sub(.428-w/2,-.252,0,T-.431),l)
 // Exposed battens below light corrugated sheets and a shallow gutter
 // along the road. A pair of black light cables crosses each roof bay.
 q.box(0,T+.027,1.294,w-.001,.099,.089,0xd9d6c8,steel)
 if(l===2){
  // The pressed channels run down the shallow pitch of the roof.
  for(let j=0;j<15;j++){
   const x=w*((j+.5)/15-.5)
   q.box(x,T+.084,0,.037,.023,2.62,silver,steel)
   q.box(x,T-.131,0,.035,.038,2.348,grey,steel)
  }
  for(let z of [-.785,.015,.802])q.box(0,T-.162,z,w-.127,.057,.049,0x765135,M.PLANK)
 }
 for(let s of two){
  q.beam([s*(w/2-.081),T-.24,-1.042],[-s*(w/2-.081),T-.235,1.042],.011,.013,wire,steel)
  const t=q.sub(s*w/2,-1.079)
  if(l===2)for(let y of [T-.228,T-.306,T-.769]){
   t.ball(0,y,-.104,.012,brass,steel,.012,.008,6)
  }
 }
}
function strands(q,l){
 // A few lights also cross the red brick walk, clear of the awning.
 const light=0xffd795
 for(let [i,x]of [-3.191,-.298,2.858].entries()){
  const z0=.066,z1=3.983,s=i%2?.729:-.385
  const pin=(j,n=9)=>{
   const t=j/n
   return [x+s*t,3.584-.991*t-.463*sin(t*pi),mix(z0,z1,t)]
  }
  for(let j=1;j<=9;j++){
   const a=pin(j-1),b=pin(j)
   q.pipe(a,b,.0052,wire,steel,.0052,4,false)
   if(j<4||j>8)continue
   const [u,y,v]=b
   if(v<1.639&&y<3.249)continue
   q.pole(u,v,y-.059,.061,.018,wire,steel)
   q.ball(u,y-.082,v,.028,light,M.GLOW,.042,.027,7)
  }
 }
}
export function pull(p,l,brass){
 // Two wave handles with a broad flat grip, mounted back to back.
 for(let d of two)for(let h of [.914,1.107]){
  const n=l===2?17:7
  const point=t=>[.423-.851*t,h+.047*sin(t*2*pi),d*(.083+.065*sin(t*pi))]
  for(let t of [0,1]){
   const [x,y,z]=point(t)
   p.pipe([x,y,.024*d],[x,y,z],.034,brass,steel,.026,10)
   p.pipe([x,y,.035*d],[x,y,.071*d],.047,0x84592d,steel,.046,12)
  }
  for(let j=0;j<n;j++){
   const a=point(j/n),b=point((j+1)/n)
   p.beam(a,b,.047,.039,0x936632,steel)
   p.pipe([a[0],a[1]+.019,a[2]],[b[0],b[1]+.019,b[2]],.008,brass,steel,.008,6,false)
   if(l===2)p.pipe([a[0],a[1]-.019,a[2]],[b[0],b[1]-.019,b[2]],.007,0x80562f,steel,.007,5,false)
  }
 }
}
function radiator(f,l,cells){
 for(let d of two){
  f.pole(d*.308,.017,.025,.192,.016,wire,steel)
  f.box(d*.308,.207,.027,.128,.047,.151,wire,steel)
 }
 f.box(0,.019,0,.88,.128,.158,0x635d54,steel)
 for(let d of two)f.box(d*.458,0,0,.047,.15,.186,wire,steel)
 const step=.843/cells
 for(let i=0;i<cells;i++){
  const t=f.sub((i-(cells-1)*.5)*step,0)
  t.beam([0,.075,.091],[0,-.073,-.051],.043,step-.009,0xffbb6c,M.GLOW)
  t.box(0,-.063,-.052,step,.041,.03,grey,steel)
 }
 f.box(0,.079,.092,.925,.04,.036,grey,steel)
 if(l===2)for(let k=0;k<=25;k++){
  const x=.424*(k/12.5-1)
  f.pipe([x,.073,.116],[x,-.091,-.037],.0035,wire,steel,.0035,4)
 }
}
export function awning(q,l){
 const W=6.519,H=3.358,Z=1.839,drop=.384,cloth=0x29282a
 const p=(s,t)=>q.p(W*.5*s,H-t*drop,.047+t*(Z-.047))
 q.b.quad(p(-1,1),p(1,1),p(1,0),p(-1,0),cloth,M.FABRIC)
 q.box(0,H-drop-.031,Z,W+.025,.092,.071,wire,steel)
 q.box(0,H-drop-.129,Z-.004,W-.006,.141,.029,cloth,M.FABRIC)
 q.box(0,H-.046,.057,W+.102,.109,.177,wire,steel)
 if(!l)return
 for(let d of two){
  const x=d*W/2
  q.beam([x,H,.046],[x,H-drop,Z],.039,.048,ash,steel)
  q.beam([x*.823,3.136,.091],[x*.684,3.012,.962],.058,.053,wire,steel)
  q.beam([x*.684,3.012,.962],[x*.811,2.923,Z],.048,.049,wire,steel)
  q.pole(x*.684,.962,2.977,.069,.059,grey,steel)
  q.box(x*.826,H-.106,.082,.217,.247,.178,wire,steel)
  for(let j=0;j<2;j++)radiator(q.sub(d*(1.099+j*1.398),-.468,0,2.893),l,3)
 }
 strands(q,l)
}
