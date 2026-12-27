// The small park between Alma, Caltrain and the creek. Local landmarks
// and furniture are separate from the city-dependent canopy fit.
import {M,pi,TAU,cos,sin,hypot,round,rng,tint,max} from './palette.js'
import {Frame,segment,unit} from './mesh.js'
import {pic,textFit,sign} from './atlas.js'
import {bush} from './garden.js'
import {rush} from './riparian.js'
const forest=0x243d34,post=0x473b31,iron=0x4a4944,copper=0x84543a,brass=0xad8746
const lamps=[
 [-173.76,-592.18,-.208],[-176.88,-609.94,-.12],[-180.32,-633.38,.1],
 [-180.12,-651.25,-.121],[-177.18,-671.32,-.114],[-176.84,-681.66,-.036],
 [-169.39,-723.83,.62],[-172.438,-745,.028]
]
const lampshade=0x53493c
function lamp(b,[x,z,a],l){
 const f=new Frame(b,x,z,a,.106)
 const at=t=>[.424-.424*cos(pi*t),3.671+.426*sin(pi*t),0]
 f.pole(0,0,-.06,.37,.113,iron,M.METAL,.091)
 f.pole(0,0,.28,3.414,.068,post,M.METAL,.047)
 const n=l===2?13:7
 for(let i=0;i<n;i++)f.pipe(at(i/n),at((i+1)/n),.031,post,M.METAL,.031,6,false)
 f.pole(.848,0,3.485,.218,.049,iron,M.METAL)
 f.pole(.848,0,3.374,.18,.193,lampshade,M.METAL,.079,12)
 f.pole(.848,0,3.299,.086,.268,iron,M.METAL,.192,15)
 f.pole(.848,0,3.203,.114,.166,0xffd399,M.GLOW,.227,13)
 if(!l)return
 f.ball(.848,3.2,0,.168,0xffeac9,M.GLOW,.046,.168,12)
 for(let y of [.064,.241,.314,3.606])f.pole(0,0,y,.029,y>1?.077:.118,iron,M.METAL)
 for(let [y,r]of [[3.267,.277],[3.337,.254],[3.395,.205],[3.545,.124],[3.599,.079]])
  f.pole(.848,0,y,.037,r,lampshade,M.METAL,r,17)
 if(l===2)for(let i=0;i<6;i++){
  const a=i*TAU/6,at=r=>[.848+r*cos(a),3.317,r*sin(a)]
  f.pipe(at(.242),[.848+.13*cos(a),3.481,.13*sin(a)],.009,iron,M.METAL)
  f.pole(.119*cos(a),.119*sin(a),-.01,.087,.016,iron,M.METAL,.016,6)
 }
}
const gate=[-171.884,-587.978,-.347]
function hanging(b,_,l){
 const f=new Frame(b,...gate,.105),brown=0x604334
 f.pole(-.418,0,-.024,2.862,.035,post,M.METAL,.029)
 const arc=t=>[.418*cos(t),2.809+.418*sin(t),0]
 for(let i=0;i<18;i++)f.pipe(arc(pi*i/18),arc(pi*(i+1)/18),.027,post,M.METAL,.027,7,false)
 f.pole(-.418,0,2.781,.076,.047,brown,M.METAL)
 f.pole(.418,0,2.764,.076,.043,brown,M.METAL)
 for(let s of [-1,1])f.pole(.19*s,0,2.742,.448,.012,iron,M.METAL)
 f.box(0,2.419,0,.732,.794,.061,brown,M.PLANK)
 for(let a of [0,pi]){
  const q=f.sub(0,0,a)
  q.disk(0,2.781,.032,.152,.156,brown,M.PLANK)
  q.front(0,2.419,.033,.652,.709,0x849678)
  q.front(0,2.42,.036,.631,.687,forest,M.METAL)
  q.disk(0,2.702,.038,.126,.19,0xd9ac60,M.METAL)
  if(!l)continue
  q.front(.002,2.714,.041,.02,.316,0x4a683f)
  for(let k=0;k<9;k++){
   const w=.094-.0081*k,y=2.584+k*.03
   q.b.tri(q.p(-w,y,.044+k*.001),q.p(w,y,.044+k*.001),q.p(0,y+.069,.044+k*.001),0x46613c)
  }
  sign(q,0,2.448,.049,.143,.081,'EL',0xfff2d9,'Fraunces',640,3)
  sign(q,0,2.327,.048,.544,.084,'PALO ALTO',0xfff2d9,'Fraunces',650,0)
  sign(q,0,2.213,.048,.31,.082,'PARK',0xfff2d9,'Fraunces',640,0)
 }
 const bollard=f.sub(1.127,.757)
 bollard.box(0,.411,0,.179,.837,.179,post,M.PLANK)
 bollard.pole(0,0,.831,.109,.12,brown,M.PLANK,.021,4)
 if(l)bollard.box(0,.749,0,.183,.047,.183,copper,M.METAL)
}
function illustration(c,x,y,w,h,tone,seed=28){
 const R=rng(seed)
 c.fillStyle=tone;c.strokeStyle=tone;c.lineWidth=w*.058
 c.fillRect(x-w*.058,y-h*.581,w*.108,h*.581)
 c.beginPath();c.moveTo(x,y);c.lineTo(x+w*.036,y-h*.833);c.lineTo(x-w*.018,y-h);c.stroke()
 for(let i=0;i<82;i++){
  let u=R.b(.212,.985),d=w*(1.041-u)*R.b(.241,.671)*(R()>.5?1:-1)
  c.beginPath();c.moveTo(x,y-u*h);c.lineTo(x+d,y-u*h+R.b(-.016,.028)*h)
  c.lineWidth=w*(.018+.026*(1-u));c.stroke()
  for(let j=0;j<12;j++){
   const X=x+d*R.b(.071,1.176),Y=y-(u+R.b(-.016,.038))*h
   c.fillRect(X,Y,w*.039,h*.015)
  }
 }
}
function bronze(){
 return pic('El Palo Alto • bronze',438,358,(c,w,h)=>{
  const R=rng(35688)
  c.fillStyle='#816349';c.fillRect(0,0,w,h)
  c.fillStyle='#564635';c.fillRect(4,4,w-8,h-8)
  c.fillStyle='#978265';c.fillRect(10,10,w-20,h-20)
  for(let i=0;i<20000;i++){
   c.fillStyle=R.pick(['#3424103a','#f9e4b12f','#23756b25','#666f532d'])
   c.fillRect(R()*w,R()*h,1+R()*2,1+3*R())
  }
  for(let s of [2,0]){
   const ink=s?'#dcc396':'#403b30'
   illustration(c,86+s,320+s,147,277,ink)
   const lines=['EL PALO ALTO','COAST REDWOOD','BESIDE THIS CREEK','THE LONG-LIVED TREE','GAVE ITS NAME TO','THE CITY OF PALO ALTO','AND BECAME ITS SYMBOL','NATIVE SONS OF THE','GOLDEN WEST','1926']
   lines.forEach((q,i)=>textFit(c,q,282+s,52+i*25+(i>=7?17:0)+s,238,i?12:20,'Fraunces',640,ink,4))
  }
  for(let i=0;i<79;i++){
   c.lineWidth=1.2;c.strokeStyle=R.pick(['#35231665','#ead5a765','#22766275'])
   const x=R.b(17,421)
   c.beginPath();c.moveTo(x,h-15);c.lineTo(x+R.b(-14,17),h-R.b(23,35));c.stroke()
  }
 })
}
// Rounded granite monolith. The plaque is let into a single planar cut
// in the upper face. The sides have their own chipped, sloping planes.
const marker=[-177.59,-685.69,-.399]
function memorial(b,_,l){
 const f=new Frame(b,...marker,.105),c=0xc8b5a1
 f.box(0,.025,0,1.551,.13,1.197,0x939082,M.CONCRETE)
 const rows=[
  [[-.606,-.067,.373],[.541,-.032,.423],[.61,.497,.471],[-.65,.516,.461]],
  [[-.771,.462,.397],[.749,.438,.413],[.733,.898,.162],[-.7,1.036,.159]],
  [[-.671,1.081,.051],[.6,.957,.094],[.535,1.293,-.442],[-.467,1.372,-.418]],
  [[-.446,1.372,-.415],[.535,1.293,-.442],[.612,.64,-.578],[-.555,.83,-.568]],
  [[-.555,.83,-.568],[.612,.64,-.578],[.537,.011,-.48],[-.555,-.072,-.448]]
 ]
 // Ring around the long axis. Face texture coordinates follow the cuts.
 const rings=[
  [rows[0][0],rows[1][0],rows[2][0],rows[2][3],rows[3][3],rows[4][3]],
  [[-.271,-.008,.532],[-.364,.568,.588],[-.423,1.076,.183],[-.271,1.421,-.278],[-.336,.817,-.631],[-.262,-.06,-.65]],
  [[.326,-.015,.483],[.42,.561,.576],[.414,1.1,.184],[.328,1.346,-.39],[.319,.921,-.647],[.35,-.012,-.648]],
  [rows[0][1],rows[1][1],rows[2][1],rows[2][2],rows[3][2],rows[4][2]]
 ].map(a=>a.map(p=>f.p(...p)))
 const R=rng(72864)
 for(let k=0;k<3;k++)for(let j=0;j<5;j++){
  const a=rings[k],r=rings[k+1]
  b.tri(a[j],r[j],r[j+1],tint(c,R.b(.882,1.041)),M.PEBBLE)
  b.tri(a[j],r[j+1],a[j+1],tint(c,R.b(.825,1.106)),M.PEBBLE)
 }
 for(let k of [0,3]){
  let mid=f.p(k?.784:-.791,.731,-.08)
  for(let j=0;j<6;j++)b.tri(rings[k][j],rings[k][(j+1)%6],mid,tint(c,R.b(.83,1.132)),M.PEBBLE)
 }
 const p=(x,y,z)=>f.p(x,.802+y*.84+z*.542,.479-y*.542+z*.84)
 const plate=(w,h,z,col,mat,uv)=>b.quad(p(-w,-h,z),p(w,-h,z),p(w,h,z),p(-w,h,z),col,mat,undefined,uv)
 plate(.462,.382,.021,0x554b3a,M.METAL)
 if(l){
  plate(.441,.362,.031,0xffefda,M.SIGN,bronze())
  for(let i of [-1,1])for(let j of [-1,1])b.tube(p(i*.448,j*.365,.02),p(i*.448,j*.365,.048),.013,.011,brass,M.METAL,6)
 }
}

// The Palo Alto side has mapped panel points. Across the bridge they
// are spaced beside the fork of the two paved paths. Original summaries
// and a diagram of the creek are printed in place of the historic artwork.
const boards=[
 [-169.15,-619.07,1.194,'Caring for the creek','Deep roots help bind the banks.','Fallen wood shelters young fish.'],
 [-180.29,-643.17,-1.47,'Water and the city','Rain in the coast range feeds the creek.','The channel narrows as it meets the Bay.'],
 [-171.97,-669.04,1.17,'A railroad crossing','Look upstream for the steel bridge.','The redwood stands beside its south end.'],
 [-171.92,-727.86,-1.986,'San Francisquito Creek','The creek follows a county line.','Look for the high water mark.'],
 [-166.07,-738.01,1.547,'A changing channel','Storms shift gravel from bar to bar.','Pools often linger after the flow stops.'],
 [-172.36,-752.12,-1.33,'Under the canopy','Bay, willow and oak shade the channel.','Look for last year’s leaves by the roots.']
]
function panel(b,[x,z,a,title,one,two],l){
 const f=new Frame(b,x,z,a,.105)
 for(let s of [1,-1])f.box(.373*s,.486,0,.102,1.04,.097,post,M.PLANK)
 const p=(x,y,z)=>f.p(x,1+y*.68+z*.733,.073-y*.733+z*.68)
 const face=(w,h,z,c,m,uv)=>b.quad(p(-w,-h,z),p(w,-h,z),p(w,h,z),p(-w,h,z),c,m,undefined,uv)
 face(.566,.324,-.042,post,M.PLANK)
 face(.566,.324,.026,copper,M.PLANK)
 for(let s of [-1,1]){
  b.quad(p(-.566,s*.324,-.042),p(.566,s*.324,-.042),p(.566,s*.324,.026),p(-.566,s*.324,.026),post,M.PLANK)
  b.quad(p(s*.566,-.324,-.042),p(s*.566,.324,-.042),p(s*.566,.324,.026),p(s*.566,-.324,.026),post,M.PLANK)
 }
 if(!l)return
 const sheet=pic('Watershed / '+title,384,206,(c,w,h)=>{
  c.fillStyle='#ded3ab';c.fillRect(0,0,w,h)
  c.fillStyle='#214738';c.fillRect(0,0,w,57)
  textFit(c,title,w/2,31,w-48,23,'Fraunces',660,'#ffffe9')
  textFit(c,one,w*.62,91,w*.704,12,'Sans',600,'#342e25')
  textFit(c,two,w*.62,113,w*.704,12,'Sans',600,'#342e25')
  illustration(c,53,175,71,105,'#54623b')
  c.beginPath()
  for(let i=0;i<=360;i++){
   let v=158+8*sin(i*.061)+6*cos(i*.094)
   if(!i)c.moveTo(i,v);else c.lineTo(i,v)
  }
  c.strokeStyle='#3e7a79';c.lineWidth=4;c.stroke()
  textFit(c,'SAN FRANCISQUITO CREEK',w*.64,h-19,w*.57,11,'Sans',810,'#4b4937',11)
 })
 face(.519,.282,.031,0xfffdeb,M.SIGN,sheet)
 for(let i of [-1,1])for(let j of [-1,1])b.tube(p(i*.532,j*.299,.021),p(i*.532,j*.299,.042),.014,.012,brass,M.METAL,6)
}
const railing=[[-188.91,-686.52],[-184.01,-686.92],[-182.91,-688.69],[-178.39,-689.13],[-175.86,-686.92],[-175.61,-684.34]]
function overlook(b,s,l){
 const r=rng(3910)
 for(let j=1;j<railing.length;j++){
  const q=segment(b,...railing[j-1],...railing[j]),W=q.len,n=max(1,round(W/2.067)),L=W/n
  q.front(0,.69,0,W,1.006,0x91725a,M.FENCE,[0,0,W*.72,.723])
  for(let k=0;k<=n;k++){
   let x=-W/2+L*k
   if(k||j===1){
    q.box(x,.611,0,.131,1.351,.122,copper,M.PLANK)
    q.box(x,1.299,0,.142,.041,.134,post,M.PLANK)
    if(l)for(let h of [.411,1.131])q.pipe([x,h,-.068],[x,h,.111],.013,brass,M.METAL)
   }
   if(k===n)break
   q.box(x+.5*L,1.159,.076,L,.097,.071,tint(copper,r.b(.795,.983)),M.PLANK)
   q.box(x+.5*L,.469,.076,L,.087,.069,0x77482e,M.PLANK)
   const c0=q.p(x,0,-.08),c1=q.p(x+L,0,-.08)
   const bottom=(p)=>[p[0],s.y(p[0],p[2]-1.402)-.719,p[2]-1.402]
   b.quad(bottom(c1),bottom(c0),[c0[0],.137,c0[2]],[c1[0],.137,c1[2]],tint(0xbeb299,r.b(.91,1.023)),M.CONCRETE)
   q.box(x+L*.5,.046,-.025,L-.006,.232,.368,0xc0b59d,M.CONCRETE)
   if(l===2)for(let i=0;i<7;i++){
    const h=q.p(x+r()*.93*L,0,-.216)
    b.tube([h[0],.181,h[2]],bottom(h),.012,.052,0x928670,M.CONCRETE,4)
   }
  }
 }
 // Compact, worn dirt apron just off the bikeway. Feather the edges
 // into bark chips with little scallops and dropped needles.
 b.poly([[-188.69,-685.92,-184.38,-686.17,-183.02,-686.02,-180.14,-687.71,-178.91,-688.72,-176.93,-687.81,-175.76,-686.33,-176.16,-684.61,-176.01,-680.49,-176.29,-678.01,-178.14,-678.66,-180.844,-680.492,-184.491,-679.96,-187.18,-680.78]],.117,0x8e684c,M.SOIL)
 const q=new Frame(b,-181.24,-687.64)
 if(l){
  for(let i=0;i<(l===2?341:58);i++){
   const x=r.b(-5.17,4.35),z=r.b(1.65,7.34),w=r.b(.03,.123)
   const f=q.sub(x,z,r()*TAU)
   f.flat(0,.122+r()*.005,0,w,.018,r.pick([0x6f472c,0xb47e4e,0xbc9966,0x8d653a]),M.BARK)
  }
  // Epicormic shoots erupt from the shaded lower trunk.
  for(let [x,z,h]of [[-.907,1.337,2.753],[.684,1.187,1.842],[1.386,.579,3.462],[-1.26,.358,1.399]]){
   q.pipe([x,.04,z],[x+.139,h,z+.127],.032,post,M.BARK,.008)
   for(let k=0;k<25;k++){
    let a=k*2.399,u=(k+.487)/25,H=u*h+.127
    let w=h*(1-u)*r.b(.271,.454)+.082,L=w*.674
    let c=r.pick([0x466344,0x4d6749,0x627736,0x415e38])
    let X=x+.139*u,Z=z+.127*u
    q.pipe([X,H,Z],[X+L*cos(a),H+.102,Z+L*sin(a)],.008,post,M.BARK,.002,4)
    const tip=(u,j)=>q.p(X+L*u*cos(a)-j*sin(a),H+.121*u,Z+L*u*sin(a)+j*cos(a))
    const t=k%2?12:14
    for(let j=0;j<(l===2?5:2);j++){
     let h=j*.121,w0=(1-h)*.296*w
     const end=(u,s)=>{let p=tip(u+h,s*w0);p[1]+=j*.016-u*.092*sin(j+1)+w0*.731*s*cos(a+j);return p}
     b.quad(end(0,-1),end(0,1),end(.996,1),end(.996,-1),tint(c,.751+.081*j),M.PINE,unit(cos(a),.8,sin(a)),[t,0,t+1,1],.891)
    }
   }
  }
 }
}

// Bands of understory under measured tree cover. Take the candidate list
// once, after the bridges, lamps and benches have reserved their space.
const bands=[
 [-183.9,-667,9.13,20,57],[-162.46,-665.8,13.47,23.22,118],
 [-183.8,-630,6.32,20,69],[-161.7,-630,11.46,22.17,94],
 [-181.1,-599.3,6.88,10,19],[-162.4,-598,8.91,11.26,51],
 [-180.946,-737.12,7.548,20.21,69],[-156,-729,9.47,12.8,44],
 [-206,-611,6.39,20.91,56],[-216.37,-618,8.238,17.69,47],
 [-253.37,-650.61,24,14.89,129],[-224.89,-684.81,20.44,10.36,85]
]
function understory(b,items,l){
 let f=new Frame(b)
 for(let [x,z,r,h,color,seed,side]of items){
  const R=rng(seed)
  if(l||h>1.06)bush(f,x,.046,z,r,h,color,R,l)
  if(!l)continue
  let v=.68*r
  if(side&&l===2)rush(b,x+R.b(-v,v),.11,z+R.b(-v,v),r*.84,R.b(.26,.711),R.pick([0xa5904d,0x808044,0x677141,0x899039]),R,l)
  if(h<.751&&l===2){
   for(let j=0;j<6;j++){
    const g=f.sub(x+R.b(-.883,.912)*r,z+R.b(-.784,.861)*r,R()*TAU)
    g.flat(0,.124+R()*.009,0,.139,.105,R.pick([0xb4915f,0x964e27,0x9f6740,0x796035]),M.SINGLE,[0,0,1,1])
   }
  }
 }
}
const colors=[0x466134,0x4a5e2d,0x4d673c,0x6e7f45,0x50692f,0x364828,0x698137,0x627a47,0x5b6c3c]
function planting(g,insert){
 for(let [x,z,u,v,n]of bands){
  const R=rng(x*137-z*1.83),items=[]
  for(let j=0;j<n*2;j++){
   const X=x+R.b(-u,u),Z=z+R.b(-v,v)
   if(g.skin(X,Z)!==0||g.stream.depth(X,Z)>.01||g.stream.distance(X,Z)<2.592)continue
   if(X> -189&&X< -174.5&&Z< -679.8&&Z> -690)continue
   let r=j<n?R.b(.76,2.13):R.b(.452,.971)
   if(g.occupied(X,Z,r*.49))continue
   let ok=true
   for(let k=0;k<6;k++){
    const U=X+cos(k*pi/3)*r*1.13,V=Z+sin(k*pi/3)*r*1.13
    if(g.skin(U,V)!==0||g.stream.depth(U,V)>.361){ok=false;break}
   }
   if(!ok)continue
   let h=(.6+.361*sin(.361*X-.59*Z)+.279*sin(.726*Z))*r*1.527
   if(X> -187.6&&X< -171&&Z< -657)h*=.74
   if(h<.315)h=.287+R()*.269
   items.push([X,Z,r,h,R.pick(colors),R()*1325,j>=n])
   if(h>=1.212)g.disc(X,Z,r*.517)
  }
  insert(x,z,understory,items,hypot(u,v)+4)
 }
}
export function elPaloAltoPark(world,insert){
 const g=world.nav
 insert(...marker.slice(0,2),memorial,null,3)
 g.disc(...marker.slice(0,2),.659)
 insert(...gate.slice(0,2),hanging,null,3)
 let q=new Frame(null,...gate)
 g.post(q,-.418,0,.063);g.post(q,1.127,.757,.112)
 insert(-181,-685,overlook,g.stream,11)
 for(let i=1;i<railing.length;i++)g.wall(...railing[i-1],...railing[i],.084)
 for(let [x,z,a]of lamps){
  insert(x,z,lamp,[x,z,a],3)
  g.disc(x,z,.112)
  world.light.add(x+.848*cos(a),z+.848*sin(a),4.839,.694)
 }
 for(let rec of boards){
  insert(rec[0],rec[1],panel,rec,2)
  g.rect(new Frame(null,...rec.slice(0,3)),0,.04,1.131,.51)
 }
 planting(g,insert)
}
