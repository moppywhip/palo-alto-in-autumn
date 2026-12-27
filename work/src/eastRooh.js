// ROOH at 473. Its arched storefront, green millwork and detached parklet
// are separate. The public sidewalk runs between them along local z -10.
import {M,pi,TAU,sin,cos,round,abs,rng,tint} from './palette.js'
import {Frame} from './mesh.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,bronze,paper,shell,pane,archBand,shade} from './millwork.js'
import {entry,room,glazing,glass,counter} from './display.js'
import {pots,bush} from './garden.js'
import {chair} from './props.js'
import {sides,side,letters,wall,vault,ceilingLamp} from './eastMasonry.js'

const evergreen=0x0b6259,green=0x168b7e,light=0x35ad99,blue=0x21524b
const yellow=0xcfa56b,brass=0xc5843f,mahogany=0x59301f,steel=0x303234
const W=12.166

function panel(q,x,y,z,w,h,l,c=green){
 q.front(x,y,z,w,h,c,M.MAPLE)
 for(let s of sides){
  q.box(x+s*(w/2-.055),y,z+.058,.107,h,.116,evergreen,M.PLANK)
  q.box(x,y+s*(h/2-.057),z+.059,w-.209,.108,.118,evergreen,M.PLANK)
  if(l){
   q.front(x+s*(w/2-.154),y,z+.029,.045,h-.222,s>0?0x126a5a:light)
   q.front(x,y+s*(h/2-.147),z+.027,w-.238,.047,s>0?0x126a5a:light)
  }
 }
}

function scallops(q,x,y,z,w,l){
 q.box(x,y,z,w,.141,.472,evergreen,M.PLANK)
 if(!l)return
 const n=round(w/.28)
 for(let j=0;j<n;j++){
  const u=x+w*((j+.5)/n-.5)
  q.box(u,y-.106,z-.016,.095,.076,.282,j%2?blue:evergreen,M.PLANK)
  if(l===2)q.disk(u,y-.118,z+.127,.024,.024,brass,M.METAL,6)
 }
}

function pendant(q,l,x,z,h,diam=.35){
 const a=q.sub(x,z)
 a.pole(0,0,h-.522,.525,.013,steel,M.METAL,.013,5)
 a.pole(0,0,h-.562,.121,.077,brass,M.METAL,.048,8)
 a.pole(0,0,h-.704,.187,diam*.4,0xffcd87,M.GLOW,diam*.346,8)
 a.pole(0,0,h-.781,.079,.041,brass,M.METAL,diam*.415,8)
 a.pole(0,0,h-.536,.081,diam*.415,bronze,M.METAL,.088,8)
 if(l<2)return
 for(let i=0;i<8;i++){
  let x=diam*.414*cos(i*pi/4),z=diam*.414*sin(i*pi/4)
  a.pole(x,z,h-.726,.217,.012,brass,M.METAL,.013,5)
 }
}

function facade(f,l){
 const x=W*.5
 wall(f,0,W,4.885,6.64,evergreen,M.PLANK)
 for(let u of [0,.5])panel(f,x/2+W*u,5.566,.021,x-.141,1.526,l,light)
 f.box(x,6.514,.021,W,.467,.155,blue,M.PLANK)
 f.box(x,6.773,.062,W+.036,.096,.224,0x33776c,M.METAL)
 scallops(f,x,6.274,.188,W,l)
 for(let c of [0.22,W-.22])f.box(c,3.056,.058,.371,6.052,.184,evergreen,M.PLANK)
 // The circular pediment is stepped out over the recessed double doors.
 f.arch(x,3.052,.14,4.896,2.943,0x259985,M.STUCCO)
 for(let [r,y,c,h] of [[2.415,1.637,green,.077],[1.751,1.131,evergreen,.091],[1.683,1.093,0x0f6558,.062]]){
  f.ring(x,4.267,.179,r,y,h,c,M.PLANK,24)
 }
 f.box(x,4.127,.094,W-.171,.392,.328,evergreen,M.PLANK)
 f.box(x,4.004,.198,W-.17,.071,.421,green,M.PLANK)
 scallops(f,x,4.389,.157,W-.187,l)
 for(let s of sides){
  const u=x+s*3.791
  let q=f.sub(u,-.222)
  const w=3.831
  room(q,w,3.976,5.343,0x98693f,0x633b27,0x483020)
  if(!l)pane(q,0,w,.538,3.955,3,evergreen,57,l)
  else{
   glazing(q,0,w,.743,3.942,3,blue,l,0,2.878,.067,.439)
   counter(q.sub(0,-3.957),w-.367,1.216,.748,mahogany,0xac8653)
   q.front(0,2.717,-4.837,2.984,1.781,0x3b3928,M.FABRIC)
   for(let i=0;i<6;i++)q.front(i*.411-1.041,2.823,-4.811,.047,1.542,0xc0934a,M.METAL)
   for(let r of [-1,0,1])pendant(q,l,r*1.174,-1.464,3.353,.424)
   q.box(0,1.076,-1.113,w-.358,.069,.917,0x77472b,M.MAPLE)
   for(let k of [-1,1])q.box(k*1.319,.601,-1.125,.084,.921,.584,bronze,M.METAL)
  }
  panel(f,u,.384,.012,w+.063,.749,l,green)
  for(let j of sides){
   let v=u+j*(w/2+.136)
   f.box(v,2.013,-.091,.283,4.011,.426,evergreen,M.PLANK)
   if(l)f.box(v,2.164,.138,.153,3.377,.089,green,M.PLANK)
   f.box(v,.334,.121,.318,.649,.287,blue,M.PLANK)
   f.box(v,3.823,.106,.464,.186,.417,green,M.PLANK)
  }
  // Shallow dark eyebrow and a decorative lower ledge.
  shade(f,u,3.708,3.972,.054,.674,0x143b34,l,'','Sans',0,.391,.139)
  f.box(u,.735,.132,w+.069,.122,.486,green,M.PLANK)
  if(l){
   for(let j of [-1,1])f.beam([u+j*1.316,.423,.117],[u+j*1.316,.679,.372],.09,.087,bronze,M.METAL)
  }
 }
 const e=f.sub(x,-.359)
 room(e,3.324,3.995,5.183,0x835434,0x79644e,0x52382c)
 if(l){
  entry(e,0,-.026,2.113,3.962,evergreen,l,'473',true,2.417)
  for(let s of sides)glazing(e,s*1.332,.555,.163,3.96,1,green,l,-.022,2.414,.068,.536)
  for(let i=0;i<4;i++)pendant(e,l,0,-.86-1.221*i,3.41)
  counter(e.sub(.847,-2.976),1.123,1.232,.774,0x593321,0xcdb58b)
 }else pane(e,0,3.19,.167,3.928,4,green,57,l)
 e.flat(0,.155,.227,3.22,.556,0x927869,M.TERRAZZO)
 f.box(x,3.592,.206,3.343,.761,.397,evergreen,M.PLANK)
 f.box(x,3.999,.211,3.449,.111,.519,green,M.PLANK)
 letters(f,x,3.618,.421,2.428,.552,'ROOH',0xe4bd76,'Fraunces',612,7,true)
 for(let s of sides){
  const u=x+s*1.664
  f.box(u,2.036,-.039,.292,4.048,.664,blue,M.PLANK)
  f.box(u,2.135,.314,.21,3.638,.113,green,M.PLANK)
  f.box(u,.346,.311,.342,.649,.297,evergreen,M.PLANK)
  if(l)for(let h of [1.114,1.502,1.889,2.276])f.disk(u,h,.374,.037,.037,brass,M.METAL,6)
 }
}

const center=461.861,half=5.97,depth=1.084
const terrace=b=>new Frame(b,center,-6.414,0,.157)
const tables=[-4.887,-2.793,-.721,1.581,3.616]
const ferns=[-4.178,-.029,4.024]

function windbreak(f,w,l,front=true){
 panel(f,0,.495,0,w,.995,l,green)
 f.box(0,.988,.016,w+.038,.1,.161,evergreen,M.PLANK)
 f.box(0,1.598,.021,w,.055,.11,steel,M.METAL)
 if(l){
  glass(f,0,w-.028,1.016,1.591,.038,.338)
  for(let i=0;i<5;i++)f.front(0,1.095+i*.115,.055,w-.019,.016,0x7f8177,M.METAL)
 }
 if(l!==2||!front)return
 const n=round(w/.356)
 for(let j=0;j<n;j++){
  const x=w*((j+.5)/n-.5),z=.032,u=w/n*.497
  for(let s of sides){
   const y=1.975
   f.beam([x,1.604,z],[x+s*u,y,z],.021,.019,steel,M.METAL)
   f.beam([x+s*u,y,z],[x,2.352,z],.021,.019,steel,M.METAL)
  }
 }
}

function heater(q,l){
 q.pole(0,0,.012,.498,.22,0x716860,M.METAL,.164,8)
 q.pole(0,0,.498,1.411,.046,0x988774,M.METAL,.043,7)
 q.pole(0,0,1.855,.216,.149,0x816752,M.METAL,.159,9)
 q.pole(0,0,2.083,.061,.326,bronze,M.METAL,.106,9)
 if(l===2)for(let i=0;i<5;i++)q.pole(0,0,1.863+i*.041,.017,.157,0xa06842,M.METAL,.157,8)
}

function outside(b,l){
 const f=terrace(b),w=2*half,d=depth*2,n=6,pitch=w/n
 f.box(0,-.084,0,w,.166,d,0x715443,M.PLANK)
 f.box(0,2.493,0,w+.151,.145,d+.157,0x37665a,M.METAL)
 for(let s of sides){
  f.box(0,2.414,s*depth,w+.184,.221,.125,evergreen,M.MAPLE)
  f.box(0,2.562,s*depth,w+.203,.049,.159,green,M.METAL)
  windbreak(f.sub(s*half,0,-s*pi/2),d,l)
  for(let i=0;i<=n;i++){
   let x=-half+pitch*i
   f.box(x,1.207,s*depth,.116,2.416,.116,evergreen,M.PLANK)
   f.box(x,2.259,s*depth,.247,.119,.155,green,M.PLANK)
   if(i<n){
    if(s>0||i===0||i===n-1)windbreak(f.sub(x+pitch/2,s*depth,s<0?pi:0),pitch,l,s>0)
    if(l)f.box(x+pitch*.5,2.389,0,.143,.103,d+.149,blue,M.PLANK)
   }
  }
 }
 if(!l)return
 let R=rng(473)
 for(let i=0,n=l===2?66:29;i<n;i++){
  const x=w*((i+.5)/n-.5)
  f.box(x,2.589,0,.064,.042,d+.186,i%3?0x667464:0x526a5c,M.METAL,29)
  if(l===2)f.box(x,-.013,0,w/n-.009,.029,d,tint(mahogany,R.b(.91,1.175)),M.MAPLE,17)
 }
 for(let x of ferns){
  let q=f.sub(x,.934)
  q.pole(0,0,1.651,.185,.125,brass,M.METAL,.177,8)
  bush(q,0,1.788,0,.293,.409,0x52713e,R,l,R.pick([0xdc5943,0xf4e1bc,0xf58e71]))
  if(l===2)for(let i=0;i<11;i++){
   let a=TAU*i/11
   q.ball(.208*cos(a),1.989+R.b(-.113,.11),.226*sin(a),.049,R.pick([0xc4414f,0xf8f4d5,0xf5b68a]),M.MATTE,.062,.048,5)
  }
  for(let s of sides)q.beam([s*.142,1.787,0],[s*.036,2.458,.003],.011,.012,steel,M.METAL)
 }
 for(let [i,x] of tables.entries()){
  const q=f.sub(x,-.018)
  // Brass central pedestal with a small marble top. Seat transforms are
  // also used by terraceGuests to keep the seated animation aligned.
  q.pole(0,0,.008,.056,.249,bronze,M.METAL,.189,7)
  q.pole(0,0,.053,.679,.056,brass,M.METAL,.053,7)
  q.box(0,.733,0,.689,.061,.824,0xc8b196,M.STONE)
  for(let s of sides){
   const p=seat(q,s)
   chair(p,l,0x8c6444,steel)
   if(l===2){
    p.front(0,.744,-.153,.386,.179,0xc8af84,M.FABRIC)
    q.pole(s*.186,s*.078,.764,.023,.132,0xebe8dd,M.STONE,.139,9)
    q.pole(s*.186,s*.078,.788,.053,.091,0x98562d,M.STUCCO,.109,8)
    q.pole(s*.073,s*.3,.768,.133,.041,0xe2cbb7,M.GLASS,.045,7)
   }
  }
  pendant(q,l,0,.184,2.383,.386)
 }
 heater(f.sub(5.362,.357),l)
 heater(f.sub(.348,.716),l)
}

const seat=(q,s)=>q.sub(s*.591,.044,s*pi/2)
export function terraceGuests(dine,stand){
 const f=terrace(null)
 for(let [j,x] of tables.entries()){
  if(j===1)continue
  for(let s of sides)if(!(j===4&&s===1))dine(seat(f.sub(x,-.018),s),s<0?[29,31,26,32,30][j]:[25,24,21,27,28][j])
 }
 for(let [x,z,a] of [[463.224,-10.966,.074],[464.084,-10.911,3.079],[467.702,-8.386,-.483],[468.254,-8.861,2.736]])stand(new Frame(null,x,z,a))
}
export function roohWalls(g){
 g.rect(terrace(null),0,0,half*2,depth*2,.054)
 g.wall(457.494,-11.746,459.452,-11.714,.217)
 g.wall(449.064,-11.948,450.417,-11.896,.216)
}
export function rooh(b,r,l){
 const f=side(b,r).sub(-1.213,0)
 shell(b,[r[0],r[1],6.616,r[3],[470.056,-41.948,458.791,-41.84,458.017,-11.723,470.172,-11.587]],l,green,M.STUCCO,'N')
 facade(f,l)
 outside(b,l)
}

