import {lytton} from './lytton.js'
import {Frame,unit} from './mesh.js'
import {M,pi,TAU,abs,sin,cos,hypot,min,max,clamp,tint,rng,rail,gold,brick,cream,coal} from './palette.js'
import {pic,sign} from './atlas.js'
import {bench,sconce,strand,amber} from './props.js'
import {pots,blooms} from './garden.js'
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
export function landmarks(world,insert){
 const g=world.nav,l=world.light
 insert(435.08,23,varsity,null,18)
 lytton(world,insert)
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
 for(let dz of [-1,0])g.rect(new Frame(null,35.08,26.68+dz*4.43,pi/2),0,.318,4.064,.477)
 for(let j=0;j<4;j++)g.disc(34.867,26.68+(j-1.5)*4.43,.309)
 for(let [x,z,r] of [[51,-11.57,7.4],[435,10,7.2],[435,24,11.21]])l.add(x,z,r,1.137)
}
