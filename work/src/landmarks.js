import {Frame,unit,segment,up} from './mesh.js'
import {M,pi,TAU,abs,sin,cos,atan2,round,hypot,min,max,clamp,tint,rng,rail,gold,brick,cream,coal} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {bench,cafe,cafePlan,sconce,strand,hoop,bin,lantern,iron,amber} from './props.js'
import {pots,bed,bush,greens,blooms,tuft} from './garden.js'
import {hip} from './house.js'
import {upperWindow,awning} from './shop.js'

const plaster=0xf2deb6,limestone=0xe8c997,sand=0xc89762,red=0xaa3921,terracotta=0xba5631
// A carved arch. The underside, both spandrels and the raised outside moulding
// are separate surfaces so there is daylight and a real walking gap below.
export function arcade(f,r,y,high,depth,col,trim,lv,cap=1){
 const n=lv>0?20:9
 for(let i=0;i<n;i++){
  const a=i*pi/n,t=(i+1)*pi/n
  let x=cos(a)*r,X=cos(t)*r,z=sin(a)*r*cap+y,Z=sin(t)*r*cap+y
  for(let d of [0,-depth]){
   f.b.quad(f.p(X,Z,d),f.p(x,z,d),f.p(x,high,d),f.p(X,high,d),col,M.STUCCO,[-f.v,0,f.u],[(r+X)/2.7,Z/2.7,(r+x)/2.7,high/2.7])
  }
  f.b.quad(f.p(x,z,0),f.p(X,Z,0),f.p(X,Z,-depth),f.p(x,z,-depth),tint(col,.892),M.STUCCO,unit(-f.u*cos(a),-sin(a),-f.v*cos(a)))
 }
 f.ring(0,y,.037,r,r*cap,.128,trim,M.STONE,n)
 if(lv===2){
  f.ring(0,y,.042,r+.152,r*cap+.152,.037,tint(trim,1.19),M.STONE,n)
  f.box(0,y+r*cap+.083,.049,.204,.317,.177,trim,M.STONE)
 }
}
function varsity(b,_,lv){
 const f=new Frame(b,435.08,12.15,pi),ivory=0xffedcb,ochre=0xe8bf8d,r=rng(118)
 f.box(0,7.143,-.867,11.854,.732,1.771,ivory,M.STUCCO)
 arcade(f,3.327,3.319,6.78,1.584,ivory,limestone,lv)
 for(let s of [-1,1]){
  f.box(s*4.625,3.408,-.788,2.605,6.817,1.636,ivory,M.STUCCO)
  const q=f.sub(s*4.476,.021)
  q.box(0,7.117,-1.1,2.647,5.363,2.352,plaster,M.STUCCO)
  q.box(0,9.756,-1.083,2.915,.294,2.688,ivory,M.STONE)
  q.box(0,9.973,-1.051,2.79,.246,2.43,plaster,M.STUCCO)
  for(let x of [-.56,.56])q.arch(x,7.514,.112,.625,1.53,0x473a32)
  for(let y of [7.247,9.223])q.box(0,y,.145,2.612,.14,.283,ivory,M.STONE)
  for(let x of [-.797,.806]){
   q.box(x,3.211,.097,.347,6.358,.294,ochre,M.STUCCO)
   q.box(x,1.103,.112,.523,1.86,.399,0xd7af7e,M.STONE)
   q.box(x,2.019,.145,.567,.126,.45,limestone,M.STONE)
   for(let h of [3.11,6.18])q.box(x,h,.146,.524,.191,.421,limestone,M.STONE)
  }
  q.arch(0,1.31,.043,1.174,1.937,0xb47946,M.STUCCO)
  q.arch(0,1.457,.054,.945,1.665,0x39413c,M.GLASS)
  q.ring(0,2.71,.086,.477,.477,.108,ochre)
  q.box(0,1.375,.15,1.215,.158,.291,limestone,M.STONE)
  if(lv>0){
   sconce(q,3.491,.41,lv)
   for(let x of [-1.1,1.1])q.pole(x,-.02,10.056,.43,.123,ivory,0,.079,8)
   for(let x of [-1.1,1.1])q.ball(x,10.541,-.02,.14,ivory,M.STONE)
   pots(f,s*3.906,1.042,r,lv,1.32,r.pick(blooms))
  }
 }
 for(let i=0;i<20;i++){
  const x=i/20*6.69-3.345,X=x+.335
  let top=x=>8.747+1.522*Math.exp(-x*x*.59)+.214*cos(2.64*x)
  f.b.quad(f.p(x,7.16,0),f.p(X,7.16,0),f.p(X,top(X),0),f.p(x,top(x),0),ivory,M.STUCCO)
  f.beam([x,top(x),-.622],[X,top(X),-.622],.171,1.539,limestone,M.STONE)
 }
 f.disk(0,9.281,.067,.581,.581,ochre,M.STONE,22)
 f.ring(0,9.281,.092,.412,.412,.091,ivory,M.STONE,24,0,TAU)
 f.disk(0,9.281,.097,.364,.364,0x4d5045,0,22)
 for(let j=0;j<6;j++)f.beam([.359*cos(j*pi/6),9.281+.359*sin(j*pi/6),.121],[-.359*cos(j*pi/6),9.281-.359*sin(j*pi/6),.121],.041,.048,ivory)
 // Rounded stainless cinema canopy with thin ruby neon and individually set caps.
 const ox=3.514,z=2.235
 f.box(0,4.465,z*.5,7.021,.538,z,0x8d352b,M.METAL)
 f.box(0,4.243,1.172,7.035,.122,2.315,0xe8ab56,M.METAL)
 f.box(0,5.266,z,6.996,1.542,.214,0x462a22,M.METAL)
 f.front(0,5.284,z+.13,6.82,1.272,0xfdeebe,M.GLOW)
 sign(f,0,5.388,z+.143,5.724,.615,'THE VARSITY',0x613624,'Narrow',515,9,false,true)
 sign(f,0,4.926,z+.148,4.97,.289,'P A L O   A L T O     •     1 9 2 7',0x352c28,'Narrow',490,5)
 for(let d of [-1,1]){
  let q=f.sub(d*ox,z/2,-d*pi/2)
  q.box(0,5.234,.031,z,1.5,.103,0xd7c5a5,M.METAL)
  for(let y of [4.348,4.561,5.927,6.109]){
   q.box(0,y,.138,z+.144,.092,.189,red,M.METAL)
  }
  sign(q,0,5.302,.143,z-.18,.53,'VARSITY',red,'Narrow',600,4,true)
 }
 for(let y of [4.348,4.561,5.927,6.109]){
  f.box(0,y,z+.163,7.483,.132,.184,red,M.METAL)
  f.front(0,y+.015,z+.261,7.381,.019,amber,M.GLOW)
 }
 for(let i=0;i<7;i++){
  let x=(i-3)*.944,y=6.91-.037*abs(i-3)**2
  const q=f.sub(x,z+.106)
  q.box(0,6.821,-.045,.068,1.57,.067,coal)
  q.front(0,y,.016,1.21,1.899,0x852617,M.SIGN,pic('collegiate-'+i,148,236,(c,w,h)=>{
   c.font='700 173px Narrow';c.lineJoin='round';c.textAlign='center'
   c.strokeStyle='white';c.lineWidth=18;c.strokeText('VARSITY'[i],w/2,191)
  }))
  sign(q,0,y,.082,1.09,1.572,'VARSITY'[i],0xfb351d,'Narrow',670,0,true,true)
 }
 if(lv===0)return
 for(let i=-9;i<=9;i++)for(let k=0;k<4;k++)f.ball(i*.371,4.166,.197+k*.655,.052,0xffce76,M.GLOW,.042,.049,5)
 for(let s of [-1,1]){
  let side=f.sub(s*3.612,-13.202,s*pi/2)
  // Parallel rows of arches surrounding the planted patio
  const step=3.78
  for(let j=0;j<7;j++){
   let X=(j-3)*step
   side.pole(X,0,.142,.451,.281,0xc5ae88,M.STONE,.231,10)
   side.pole(X,0,.58,2.28,.18,plaster,M.STUCCO,.148,12)
   side.pole(X,0,2.748,.232,.214,limestone,M.STONE,.297,12)
   side.box(X,2.993,0,.628,.137,.618,ivory,M.STONE)
   side.box(X,4.128,0,.472,2.221,.354,plaster,M.STUCCO)
   if(j<6)arcade(side.sub(X+step/2,.186),step/2-.211,3.025,5.24,.344,plaster,limestone,lv,.867)
   if(j%2===0)pots(side,X,.536,r,lv,1.173,r.pick(blooms))
  }
  side.box(0,5.21,-.958,23.447,.292,2.499,ivory,M.STUCCO)
  side.box(0,5.425,-.872,23.591,.246,2.679,terracotta,M.TILE)
  for(let j of [-7.25,-2.636,2.694,7.15]){
   let q=side.sub(j,-1.882)
   q.box(0,2.352,0,4.407,4.633,.357,ivory,M.STUCCO)
   q.arch(0,.49,.198,2.957,3.788,0x475859,M.GLASS)
   q.ring(0,2.80,.223,1.481,1.481,.168,limestone)
   q.front(0,1.795,.239,.082,2.674,0x5a483c)
   q.front(0,2.762,.242,3.04,.083,0x634d3d)
   sconce(q.sub(1.736,.195),2.769,.362,lv)
  }
  for(let j of [-7,5])bench(side.sub(j,.78),1.961,lv)
 }
 const end=f.sub(0,-24.36)
 end.box(0,4.471,0,11.89,8.957,.74,plaster,M.STUCCO)
 for(let j of [-3.392,0,3.392]){
  let q=end.sub(j,.385)
  q.arch(0,.359,0,2.718,5.653,0x5d4631)
  q.arch(0,.433,.016,2.495,5.363,0x5e7775,M.GLASS)
  q.ring(0,4.561,.043,1.376,1.376,.166,limestone)
  q.front(0,2.487,.053,.119,4.267,0x5b4031)
  for(let y of [1.221,3.139,4.6])q.front(0,y,.056,2.634,.094,0x4e3728)
 }
 sign(end,0,7.416,.383,5.125,.945,'V A R S I T Y',0x8e4725,'Narrow',540,6)
 for(let z of [-5.641,-13.195,-20.79])strand(f.sub(0,z),7.233,lv,.556,4.691)
 // Fountain at the centre of the cloister.
 const a=f.sub(0,-13.2)
 for(let [rad,y,h,col] of [[1.462,.14,.212,limestone],[1.317,.351,.241,0x35706a],[1.42,.568,.119,limestone],[1.279,.691,.017,0x589daa]]){
  a.pole(0,0,y,h,rad,col,h<.04?48:M.STONE,rad,12)
 }
 a.pole(0,0,.678,.492,.349,limestone,M.STONE,.165,10)
 a.pole(0,0,1.17,.233,.195,sand,M.STONE,.598,14)
 a.pole(0,0,1.395,.056,.676,limestone,M.STONE,.67,14)
 a.pole(0,0,1.45,.592,.141,0x8e5b3e,M.METAL,.097,12)
 a.ball(0,2.043,0,.155,gold,M.METAL)
 for(let j=0;j<8;j++){
  const q=a.sub(0,0,j*pi/4)
  for(let i=0;i<9;i++){
   const p=t=>[.637+.361*t,1.46+.12*t-.89*t*t,0]
   q.pipe(p(i/9),p((i+1)/9),.021,0xaddde4,49,.023,4,false)
  }
 }
}
// The plan runs diagonally from the University / Emerson corner to the bike racks.
const fountain=[[11.26,12.16],[18.84,15.29],[11.69,21.66]]
const ledge=[[11.19,11.98],[19.31,15.132],[11.56,22.14]]
const seats=[[12.9,22.04,0],[17.12,18.614,-.693],[14.337,20.898,-.693],[14.418,13.08,3.53],[10.66,16.98,pi/2],[16.9,36.196,pi],[13.166,31.489,-.43],[24.232,29.459,.716],[26.291,19.864,.685],[20.284,24.797,.689],[27.513,26.56,.694]]
const tables=[[13.864,25.527,0],[17.294,29.114,0x134d46],[20.614,29.114,0],[22.083,17.82,0x216555],[25.049,15.862,0],[19.393,20.51,0],[24.625,24.79,0],[28.833,30.421,0],[30.39,33.699,0],[18.5,33.17,0],[28.692,20.456,0x1d604b]]
const lights=[[8.765,34.81],[25.839,35.452],[30.578,15.272],[10.165,11.745],[15.7,24.374],[22.409,21.425]]
const clay=[[9.59,18.732],[19.078,14.456],[11.19,22.623],[23.505,33.7],[26.093,25.461],[28.773,17.92]]
function pizzaLogo(){
 return pic('pizza-my-heart',520,196,(c,w,h)=>{
  c.beginPath();c.ellipse(260,98,253,88,0,0,TAU);c.fillStyle='#b81d2c';c.fill();c.strokeStyle='#49232a';c.lineWidth=9;c.stroke()
  c.fillStyle='#fff4de';c.fillRect(50,97,166,4);c.fillRect(304,97,166,4)
  for(let [t,y,W,H]of [['PIZZA',62,318,46],['MY',100,68,20],['HEART',137,319,46]]){
   textFit(c,t,262,y+3,W,H,'Sans',950,'#38232a',7);textFit(c,t,260,y,W,H,'Sans',950,'#fffaf2',7)
  }
 })
}
export function pizza(b,lv){
 const f=new Frame(b,33.503,26.62,pi/2),warm=0xc4b49b,wood=0x813329
 f.box(.99,2.841,-3.693,29.05,5.621,7.394,warm,M.STUCCO)
 f.box(.952,5.667,-3.77,29.29,.198,7.86,0x815337,M.TILE)
 for(let q of [f,f.sub(-13.618,-3.64,pi/2)]){
  let end=q!==f
  let w=end?7.374:12.5
  q.box(0,5.507,.067,w,.952,.409,warm,M.STUCCO)
  for(let j=0;j<16;j++){
   let sx=w*.342*(j/8-1),ex=sx+w*.342/8
   const top=t=>5.974+(1-(t/(w*.342))**2)*.739
   b.quad(q.p(sx,5.69,.241),q.p(ex,5.69,.241),q.p(ex,top(ex),.241),q.p(sx,top(sx),.241),warm,M.STUCCO)
   q.beam([sx,top(sx),.188],[ex,top(ex),.188],.119,.324,tint(warm,.763),M.STUCCO)
  }
  q.front(0,end?4.82:5.002,.339,end?4.725:5.965,end?1.546:1.937,0xffffff,M.LIT,pizzaLogo())
  const N=end?2:7
  let l=end?3.29:3.858
  for(let j=0;j<N;j++){
   let X=(j-(N-1)/2)*l
   q.front(X,1.996,.122,l-.197,2.66,0xffedd6,53,[0,0,1,1])
   for(let y of [.65,2.736,3.361])q.box(X,y,.176,l,.092,.108,wood,M.PLANK)
   for(let k=-1;k<=1;k++)q.front(X+k*l*.328,1.97,.208,.074,2.663,wood)
   q.ring(X,2.224,.197,l*.456,.846,.109,wood)
   if(j===N-1||j===0)continue
   if(lv>0)bed(q,X,.147,.392,l-.162,.39,lv,rng(384+j),0xed7263)
  }
  for(let j=0;j<=N;j++){
   let X=(j-N*.5)*l
   q.pole(X,.286,.12,3.969,.181,0xb9a483,M.STUCCO,.143,12)
   q.pole(X,.286,3.793,.294,.193,0xd9c4a5,M.STONE,.362,12)
   q.pole(X,.286,4.066,.092,.371,0xc4ad8c,M.STONE,.39,12)
   if(lv===2)sconce(q.sub(X,.346),2.613,.274,lv)
  }
 }
}
// Seat transforms belong to the square. They stay put across all mesh levels
// so a seated diner remains on the chair as the camera moves.
export function plazaTables(b,each){
 const r=rng(7328)
 for(let [x,z,k] of tables){
  let f=new Frame(b,x,z,r()*TAU,.156)
  each(f,k,cafePlan(f,r,r()<.5?2:3))
 }
}
export const plazaBenches=seats
function lytton(b,_,lv){
 const n=rng(864),p=new Frame(b,0,0,0,.156)
 p.flat(20.409,.001,26.123,25.939,32.626,0xcfb99b,M.CONCRETE)
 // Stone bands are clipped against the square instead of bleeding into Emerson.
 for(let k=0;k<15;k++){
  let H=17+k*4.42
  const g=[]
  for(let [i,j] of [[7.92,10.21],[33.031,10.21],[33.031,41.126],[7.92,41.126]]){
   if(i+j>H&&i+j<H+1.25)g.push([i,j])
  }
  for(let t of [H,H+1.25]){
   for(let x of [7.92,33.031])if(t-x>=10.21&&t-x<=41.126)g.push([x,t-x])
   for(let z of [10.21,41.126])if(t-z>7.92&&t-z<33.031)g.push([t-z,z])
  }
  if(g.length<3)continue
  const x=g.reduce((v,q)=>v+q[0],0)/g.length,z=g.reduce((v,q)=>v+q[1],0)/g.length
  g.sort((a,b)=>atan2(a[1]-z,a[0]-x)-atan2(b[1]-z,b[0]-x))
  b.poly([g.flat()],.161,0x887a6c,M.BRICKWALK)
 }
 const points=fountain.map(([x,z],i)=>[x,[.37,.71,.516][i],z])
 const base=ledge.map(([x,z])=>[x,.18,z])
 b.tri(...base,0x75645a,M.GRAVEL,up)
 b.tri(...points,0x85b5b0,48,up)
 for(let j=0;j<3;j++){
  const A=points[j],B=points[(j+1)%3]
  b.quad([A[0],.18,A[2]],[B[0],.18,B[2]],B,A,0xc6ad87,M.GRAVEL)
  const f=segment(b,...ledge[j],...ledge[(j+1)%3])
  if(lv===2)for(let i=0;i<119;i++)f.ball(n.b(-.49,.49)*f.len,.197,n.b(-.083,.062),n.b(.048,.096),n.pick([0x685549,0x675347,0x47352f,0x5b5145,0x86735c]),M.STONE,.064,.076,6)
 }
 for(let [x,z,H] of [[13.105,15.439,.884],[14.716,15.836,1.28],[13.534,17.264,1.045]]){
  // Small converging jets with an animated plume and radiating ripples.
  let h=.38+(x-11.26)*.043+(z-12.16)*.008
  p.pole(x,z,h-.194,.121,.159,0x57574d,M.METAL,.128,8)
  for(let i=0;i<9;i++){
   let t=i*TAU/9
   for(let j=0;j<8;j++){
    let v=u=>[x+cos(t)*(.044+.183*u*u),h-.13+u*H*1.6-H*.66*u*u,z+sin(t)*(.044+.183*u*u)]
    p.pipe(v(j/8),v((j+1)/8),.026-j*.0023,0xd8ede6,49,.021-j*.0019,5,false)
   }
  }
  if(lv===2)for(let i=0;i<136;i++){
   let t=n.b(.015,1),u=n()*TAU,d=(1-t)*.348+.168
   p.ball(x+cos(u)*d,h-.126+H*t+n.b(-.09,.14),z+sin(u)*d,n.b(.005,.016),0xd5ebe8,49,n.b(.012,.038),.011,5)
  }
 }
 const plaque=p.sub(10.258,12.009,-2.47)
 plaque.box(0,.687,0,1.622,1.412,.55,0xb28a59,M.STONE)
 plaque.box(0,.849,.295,1.456,.621,.061,0x483933,M.METAL)
 sign(plaque,0,.957,.334,1.21,.187,'LYTTON',0xe2d4be,'Sans',640,21)
 sign(plaque,0,.739,.334,1.146,.183,'PLAZA',0xe2d4be,'Sans',640,22)
 if(!lv)return
 for(let [x,z,a] of seats)bench(p.sub(x,z,a),2.05,lv,0x9f633b)
 plazaTables(b,(f,k,plan)=>cafe(f,lv,n,plan.length,k,n.pick([0x506559,0x775744,0x495652]),0x494944,plan))
 for(let x of [13.54,18.65,24.36,29.24]){
  hoop(p.sub(x,38.12,.07),lv,n.pick([0x6c9180,0x9f6245,0,0x325c5c]))
  hoop(p.sub(x+1.22,38.12,.07),lv)
 }
 for(let [x,z]of lights){
  p.pole(x,z,0,4.629,.063,0x65706d,M.METAL,.042,7)
  p.pole(x,z,4.6,.097,.206,0x52554c,M.METAL,.191,10)
  p.pole(x,z,4.7,.236,.096,amber,M.GLOW,.128,10)
  p.pole(x,z,4.932,.077,.368,0x706e5f,M.METAL,.328,12)
 }
 for(let [x,z] of clay)pots(p,x,z,n,lv,1.85,n.pick(blooms),.013)
 for(let [x,z,X,Z] of [[10.16,11.74,30.57,15.27],[15.7,24.37,30.57,15.27],[8.76,34.81,22.41,21.42],[25.84,35.45,22.41,21.42]]){
  let f=segment(b,x,z,X,Z)
  strand(f,f.len,lv,.749,4.633)
 }
}
export function landmarks(world,insert){
 const g=world.nav,l=world.light
 insert(435.08,23,varsity,null,18)
 insert(19.617,23.401,lytton,null,21)
 const v=new Frame(null,435.08,12.15,pi)
 for(let s of [-1,1]){
  g.rect(v,s*4.63,-.785,2.607,1.621,.135)
  g.post(v,s*3.906,1.042,.457)
  g.rect(v,s*5.48,-13.2,.483,23.573)
  for(let j=-3;j<=3;j++)g.post(v,s*3.612,-13.2+3.78*j,.293)
  for(let j of [-7,5])g.rect(v.sub(s*3.612,-13.202,s*pi/2),j,.78,1.962,.56)
 }
 g.disc(435.08,25.35,1.429)
 g.rect(v,0,-24.36,11.89,.74)
 g.poly(ledge.flat(),.112)
 g.rect(new Frame(null,10.258,12.009,-2.47),0,0,1.622,.55)
 for(let [x,z,a]of seats)g.rect(new Frame(null,x,z,a),0,0,2.051,.546)
 for(let [x,z]of tables)g.disc(x,z,.85)
 for(let [x,z]of lights){g.disc(x,z,.134);l.add(x,z,6.773)}
 for(let [x,z]of clay)g.disc(x,z,.571)
 for(let x of [13.54,18.65,24.36,29.24])g.rect(new Frame(null,x,38.12),.59,0,2.38,.48)
 for(let [x,z,r] of [[51,-11.57,7.4],[435,10,7.2],[435,24,11.21],[14.12,17,5],[24,19,6],[22,28,7]])l.add(x,z,r,1.137)
}
