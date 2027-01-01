// Stucco duplex at the end of Williams. The side galleries are
// suspended from the second floor with the garage openings below.
import {M,pi,rng,tint} from './palette.js'
import {apron,site,wall} from './calAshPlan.js'
import {sash,postLight,cottageDoor,stovepipe} from './calOxfordNorthJoinery.js'
import {gable} from './calYaleSouthRakes.js'
import {sectional} from './calYaleSouthRear.js'
import {downpipe} from './calAshMasonry.js'
import {cart,vehicles} from './calYaleEastBlockDetail.js'
import {hedge} from './calYaleLots.js'
import {bush,tuft} from './garden.js'
import {hydrant} from './hydrant.js'
import {timed} from './calOxfordNorthGardens.js'
import {mountedBasket} from './calOxfordNorthHoop.js'

const stucco=0xe4d4b2,tile=0xbc734c,oak=0x684632,sun=0xdac7a3,jamb=0x714d37
const iron=0x343a39,moss=0x627438
const south=f=>f.sub(-393.951,-18.186,.01086)
const west=f=>south(f).sub(-4.198,-10.716,pi/2)
function balusters(q,l,w,cap=oak){
 q.box(0,1.023,0,w+.053,.122,.15,cap,M.PLANK)
 q.box(0,.169,0,w,.081,.082,jamb,M.PLANK)
 const n=Math.ceil(w/(l?.215:.491)),stride=w/n
 for(let i=0;i<n;i++){
  const edge=!(i%7)
  q.box((i+.5)*stride-w/2,.551,0,edge?.119:.072,.877,edge?.117:.073,tint(oak,edge?.894:.962),M.PLANK,15)
 }
}
function deck(q,l,x,w,d,sides=true){
 const r=q.sub(x,0,0,2.931)
 r.box(0,-.143,d/2,w+.091,.295,d,jamb,M.PLANK,61)
 r.box(0,-.128,d,w+.244,.334,.104,oak,M.PLANK)
 const edge=r.sub(0,d-.074)
 balusters(edge,l,w)
 for(let k of [-1,1]){
  edge.box(k*w/2,.531,0,.166,1.078,.164,jamb,M.PLANK)
  if(sides)balusters(r.sub(k*(w/2-.023),d/2,k*pi/2,.013),l,d-.191)
 }
 if(l){
  for(let i=0;i<Math.round(w/.629);i++)
   r.box((i+.48)*.629-.5*w,-.311,d*.51,.092,.082,d*.994,tint(oak,.883),M.PLANK,47)
 }
}
function slider(q,l,x,y,w){
 const r=q.sub(x,.021,0,y)
 r.box(0,1.04,0,w,2.1,.094,jamb,M.METAL,29)
 for(let k of [-1,1]){
  const X=k*w*.242,a=w*.48-.048
  r.front(X,1.034,.061,a,1.987,k===1?0x6f878d:0x827e6f,M.WINDOW)
  if(l){
   r.front(X+k*a*.302,1.046,.067,a*.381,1.946,0xb4a996,M.BLINDS)
   r.box(X-k*a*.475,.976,.084,.042,.215,.047,iron,M.METAL,29)
  }
 }
}
function condenser(q,l,x,y){
 const r=q.sub(x,.198,0,y)
 r.box(0,0,0,.838,.411,.494,0xddd6c5,M.METAL)
 r.front(0,.021,.251,.733,.319,0x423f39,M.MATTE)
 if(l){
  for(let i=0;i<6;i++)r.box(0,-.124+i*.053,.258,.708,.027,.051,0x958778,M.METAL,61)
  r.box(0,-.21,.062,.918,.052,.464,oak,M.PLANK)
 }
}
function westWall(f,l){
 const q=west(f)
 for(let [x,w] of [[-3.072,4.818],[.918,2.557]])sectional(q.sub(x,.082,0,.134),l,w,2.277,sun,0xb8a589,Math.round(w*1.544),4)
 for(let x of [-5.772,2.781])postLight(q,l,x,2.046)
 cottageDoor(q,l,-6.395,.201,sun,.908,jamb)
 mountedBasket(q.sub(-5.155,1.322),l)
 for(let x of [-5.533,-4.779])q.box(x,3.291,1.163,.074,.674,.232,iron,M.METAL)
 cottageDoor(q,l,3.4,.211,0x784030,.914,jamb)
 sash(q,l,5.506,1.586,1.426,1.77,1,.514,jamb)
 sash(q,l,9.243,1.697,1.157,1.821,1,.784,jamb,3)
 sash(q,l,-8.593,1.593,1.469,1.31,2,.638,jamb)
 sash(q,l,-6.513,4.54,1.036,.77,1,.89,jamb)
 condenser(q,l,-6.514,4.053)
 deck(q,l,-1.698,8.438,1.128)
 slider(q,l,-3.669,2.923,2.58)
 slider(q,l,.182,2.923,2.42)
 sash(q,l,2.987,4.509,1.012,.672,1,.47,jamb)
 sash(q,l,9.251,4.02,1.129,2.073,1,.539,jamb)
 q.box(.027,2.766,.041,21.687,.196,.13,oak,M.PLANK)
 q.box(9.973,2.743,.043,.129,5.38,.112,jamb,M.PLANK,15)
 downpipe(q,l,-9.694,5.346,.142,oak)
 if(l){
  // A small bistro table and two low wood chairs on the inner gallery.
  q.pole(.20,.589,3.649,.064,.322,0x966444,M.PLANK,.322,9)
  q.pole(.20,.589,2.934,.733,.048,iron,M.METAL)
  for(let x of [-.434,.777]){
   q.box(x,3.339,.555,.413,.065,.38,oak,M.PLANK)
   for(let s of [-1,1])q.box(x+s*.17,3.138,.55,.039,.407,.341,tint(jamb,.769),M.PLANK)
   q.box(x,3.586,.354,.37,.434,.064,0x976b4b,M.PLANK)
  }
 }
}
function gallery(f,l){
 const r=south(f),w=8.396,d=21.432
 r.box(0,2.76,-d/2,w,5.52,d,stucco,M.STUCCO,15)
 gable(r,l,w,d,5.493,7.087,{c:tile,trim:0x84583d,side:stucco,over:.452,rake:.45,
  roof:M.TILE,m:M.STUCCO,base:5.52})
 if(l){
  // Exposed half-round verge tiles at both ends and a distinct ridge.
  r.pipe([0,7.095,.478],[0,7.095,-21.901],.094,0x995938,M.TILE,.094,8)
  for(let k of [-1,1]){
   const x=k*4.65
   for(let z of [.493,-21.927])r.pipe([0,7.094,z],[x,5.523,z],.064,tint(tile,1.096),M.TILE,.066,6)
  }
 }
 westWall(f,l)
 const side=r.sub(w/2,-d/2,-pi/2),north=r.sub(0,-d,pi)
 for(let x of [-8.726,-3.671,.511,4.774,8.271])for(let y of [1.692,4.183]){
  if(x===.511&&y<2)continue
  sash(side,l,x,y,x<1?1.597:1.107,x<4?1.42:1.135,x<1?2:1,.61,jamb)
 }
 cottageDoor(side,l,.514,.169,oak,.917,jamb)
 side.box(-.034,2.77,.037,d+.053,.191,.112,oak,M.PLANK,29)
 downpipe(side,l,9.826,5.351,.124,oak)
 downpipe(side,l,-8.094,5.382,.122,oak)
 for(let q of [r,north]){
  q.box(0,2.751,.049,w+.107,.195,.147,oak,M.PLANK,29)
  const x=q===r?-1.75:1.715
  deck(q,l,x,4.597,1.309)
  slider(q,l,x,2.927,2.864)
  slider(q,l,x,.214,2.754)
  sash(q,l,-x*1.256,4.169,2.136,1.236,2,.477,jamb)
  sash(q,l,-x*1.213,1.581,1.936,1.475,2,.693,jamb)
  downpipe(q,l,x<0?3.795:-3.864,5.447,.11,oak)
 }
 stovepipe(r,l,2.249,-3.161,6.15,.623,0x93705c,true)
 stovepipe(r,l,-1.96,-10.141,6.276,.526,0xb98872,true)
 stovepipe(r,l,2.911,-17.317,5.995,.729,0x806450)
}
const p=apron(),paver=0xbeb3a1
p.slab(-404.128,-398.06,-35.846,-25.551,paver,M.CONCRETE,.148)
p.slab(-400.029,-396.916,-40.139,-35.844,0xb3a48f,M.CONCRETE,.153)
p.slab(-399.498,-397.932,-25.63,-20.39,0xb4a28b,M.STONE,.157)
p.slab(-399.87,-389.801,-42.194,-39.492,0xaa9d8e,M.GRAVEL,.155)
p.slab(-398.825,-389.309,-18.399,-11.11,0xb4997e,M.BRICKWALK,.143)
p.slab(-389.634,-387.579,-40.366,-12.329,0xac9471,M.GRAVEL,.151)
const cars=vehicles([-400.987,-28.832,-.088,1,0,.152],[-408.021,-18.624,-pi/2-.006,11,17],
 [-408.009,-23.327,-pi/2+.009,2,15])
function patio(f,l,g){
 const runs=[[-398.28,-17.919,-398.277,-11.423],[-398.277,-11.424,-389.188,-11.299],
  [-389.18,-11.299,-389.143,-18.104],[-399.736,-42.103,-388.745,-41.988]]
 for(let i=0;i<runs.length;i++){
  const [x,z,X,Z]=runs[i],h=i===3?1.832:1.312+.007*i
  if(g){wall(g,f,x,z,X,Z,.113);continue}
  const q=f.sub((x+X)/2,(z+Z)/2,Math.atan2(Z-z,X-x)),w=Math.hypot(X-x,Z-z)
  q.box(0,h/2+.103,0,w+.057,h,.186,0xcac0a5,M.STUCCO,15)
  q.box(0,h+.148,0,w+.136,.094,.206,0x9e8763,M.STONE,31)
  if(l&&i!==3){
   q.box(0,h+.493,0,w+.084,.078,.092,0xd0c599,M.PLANK)
   let n=Math.ceil(w/.39)
   for(let j=0;j<n;j++)q.box(w*((j+.5)/n-.5),h+.317,0,.084,.29,.08,0xcebc98,M.PLANK,15)
  }
 }
 const q=f.sub(-395.604,-13.809,.246)
 if(g){g.rect(q,0,0,1.255,1.16,.069);return}
 q.pole(0,0,.128,2.536,.045,oak,M.PLANK,.044,7)
 q.pole(0,0,.873,.092,.616,0x8c6244,M.PLANK,.62,9)
 const top=q.p(0,2.778,0),rim=a=>q.p(1.398*Math.cos(a),2.284,1.398*Math.sin(a))
 for(let j=0;j<8;j++){
  const a=(j-1)*pi*.25,b=j*pi*.25,col=j%2?0x8a3026:0xa43b32
  q.b.tri(top,rim(b),rim(a),col,M.FABRIC)
  q.b.tri(q.p(0,2.763,0),rim(a),rim(b),0x87372b,M.FABRIC)
 }
 q.ball(0,2.789,0,.076,oak,M.PLANK,.089,.076,6)
 if(l)for(let k of [-1,1]){
  q.box(k*.917,.611,0,.478,.081,.521,oak,M.PLANK)
  q.box(k*1.139,.888,0,.064,.58,.524,jamb,M.PLANK)
  for(let s of [-1,1])q.box(k*.917,.376,s*.19,.331,.428,.043,tint(oak,.72),M.PLANK,15)
 }
}
function frontage(f,l,g){
 patio(f,l,g)
 if(g){
  g.rect(south(f),0,-10.716,8.405,21.464,.029)
  g.post(f,-406.169,-11.849,.218)
  cars.block(g)
 }
 cart(f,l,g,-406.258,-25.04,0x306d95,pi/2+.109,.119)
 cart(f,l,g,-406.143,-24.412,0x4a514e,pi/2-.059,.113,true)
 for(let [z,c]of [[-36.654,0x47614b],[-38.097,0x286696],[-39.32,0x277496]])
  cart(f,l,g,-407.215,z,c,pi/2+.061)
 hedge(f,g,l,-403.441,-12.231,-399.134,-12.156,.723,.748,.112)
 hedge(f,g,l,-403.337,-14.002,-403.364,-18.015,.701,.669,.119)
 hedge(f,g,l,-397.929,-8.183,-392.456,-8.111,.883,.392,.105)
 hedge(f,g,l,-388.713,-8.174,-386.134,-8.10,.734,.416,.108)
 timed(f,l,g,-388.591,-7.87,.019)
 if(g)return
 hydrant(f.sub(-406.169,-11.849,pi/2+.093,.11),l,1)
 const r=rng(1407)
 for(let i=0;i<5;i++){
  const x=-400.482,z=-36.351-i*.96,h=1.831+r.b(-.113,.139)
  f.pole(x,z,.104,h*.731,.067,oak,M.BARK,.044,5)
  f.ball(x,.298+h*.42,z,.334,tint(moss,r.b(.823,1.167)),M.SHRUB,h*.527,.366,l?7:5)
  if(l)f.ball(x,.163+h*.67,z,.298,0x586936,M.SHRUB,h*.399,.358,6)
 }
 if(!l)return
 for(let i=0;i<9;i++){
  const x=r.b(-401.372,-399.705),z=r.b(-24.413,-20.814)
  bush(f,x,.132,z,.478,r.b(.421,.761),r.pick([moss,0xa35a35,0x804526]),r,1)
 }
 for(let z of [-35.251,-32.224,-29.439,-26.943])
  f.flat(-401.218,.154,z,5.638,.018,0x918775,M.CONCRETE)
 for(let x of [-402.266,-399.776])f.flat(x,.155,-30.685,.018,10.237,0x958a76,M.CONCRETE)
 for(let i=0;i<11;i++)tuft(f,r.b(-397.31,-391.44),.124,r.b(-10.398,-9.767),.544,.467,0x687940,r)
}
export const williamsGallery={...site(44347,(f,l)=>{
 gallery(f,l)
 frontage(f,l)
},(f,g)=>frontage(f,0,g),p),extra:cars.add}
