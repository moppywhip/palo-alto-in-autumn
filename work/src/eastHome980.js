// Leslie I. Nichols, 1951. The long stone fins face Middlefield.
// The low vestibule, diagonal siding and wood screen face the corner.
// The flat roofs rise twice above the parking court, behind the chapel.
import {Frame} from './mesh.js'
import {pi,rng,tint,M} from './palette.js'
import {pic} from './atlas.js'
import {profile} from './carpentry.js'
import {skin,pair,pave,cart} from './eastHomeParts.js'
import {slider} from './eastHomeModern.js'
import {bush,tuft} from './garden.js'
import {specs} from './motors.js'

const h=pi/2,wall=0xc1bfb8,shadow=0xb9b9b9,white=0xf2eee4,wood=0xe8e3d7
const stone=0xece8de,bark=0x917c65,oak=0x825736,iron=0x493e34,glass=0x49606a
const roof=0x656361,trim=0xe2e0d9,slate=0x565754
// In autumn there is a row of painted figures beside the recessed
// entrance. Original little gourds, persimmons and patterned scarves.
function harvest(){
 return pic('addison-harvest',481,179,(p,w,H)=>{
  const ellipse=(x,y,rx,ry,t,c)=>{
   p.fillStyle=c;p.beginPath();p.ellipse(x,y,rx,ry,t,0,2*pi);p.fill()
  }
  function shape(c,...pts){
   p.fillStyle=c;p.beginPath()
   for(let i=0;i<pts.length;i+=2)p.lineTo(pts[i],pts[i+1])
   p.fill()
  }
  for(let i=0;i<5;i++){
   p.save()
   p.translate([49,152,250,346,439][i],[23,27,33,18,26][i])
   const coat=['#48654b','#943f27','#a54427','#45314d','#4f6637'][i]
   const gold=i===2?'#e89716':'#d27413',linen='#eed0a4',ink='#39262a'
   for(let s of pair)ellipse(14*s,135,16,7,0,ink)
   shape(coat,-24,57,25,57,39,129,-39,127)
   ellipse(0,100,28,37,0,gold)
   for(let j=-1;j<=1;j++)ellipse(j*8,101,10,32,j*.12,'#ed9c1a')
   for(let s of pair)ellipse(32*s,84,8,26,s*-.63,coat)
   for(let j=-2;j<=2;j++)ellipse(j*11,42+Math.abs(j),14,26-3*Math.abs(j),j*-.22,j%2?gold:'#ed9f19')
   for(let s of pair){
    ellipse(s*12,44,6,8,.15,ink)
    ellipse(s*12+1,41,2,2,0,linen)
   }
   shape(ink,-11,54,1,58,11,53,5,61,-3,62)
   shape(coat,-23,66,-12,63,27,64,19,80,11,76,3,110,-14,104,-1,76,-23,74)
   if(i%2){
    shape(ink,-22,27,-6,-12,5,-14,24,28)
    ellipse(0,26,36,7,-.06,ink)
    shape(coat,-19,25,-17,16,17,15,20,24)
    shape(linen,-7,25,-7,15,6,15,6,24)
   }else{
    ellipse(1,9,4,13,-.31,ink)
    for(let s of pair)ellipse(14*s,15,15,6,s*-.35,coat)
   }
   p.restore()
  }
 })
}
function aggregate(f,l,w,depth,height,seed){
 f.box(0,height/2+.091,0,w,height,depth,0xe1e1dc,M.STUCCO)
 if(l!==2)return
 const R=rng(seed*338)
 // A broken white surface. Stagger the course heights, pitch each
 // individual face outward and carry the relief onto exposed returns.
 function rubble(q,len){
  const n=Math.ceil(height/.241),d=height/n
  const band=(x,j)=>.09+(j+.219*Math.sin(x*18+j*3.1)+.154*Math.sin(9*x-j*7))*d
  for(let j=0;j<n;j++){
   for(let x=-len/2;x<len/2-.032;){
    const a=Math.min(R.b(.158,.442),len/2-x),t=tint(stone,R.b(.936,1.08))
    const p=(s,y,k)=>q.p(x+s*a,Math.max(.075,Math.min(height+.097,y)),k)
    const lo=band(x,j),hi=band(x,j+1),bottom=band(x+a,j),top=band(x+a,j+1)
    const p0=p(.016,lo,.009),p1=p(.985,bottom,.009),p2=p(.984,top,.016),p3=p(.015,hi,.008)
    const c=p(R.b(.28,.69),(lo+hi+bottom+top)*.25,R.b(.031,.076))
    q.b.tri(p0,p1,c,t,M.STUCCO)
    q.b.tri(p1,p2,c,t,M.STUCCO)
    q.b.tri(p2,p3,c,t,M.STUCCO)
    q.b.tri(p3,p0,c,t,M.STUCCO)
    x+=a
   }
  }
 }
 rubble(f.sub(0,depth/2),w)
 for(let s of pair)rubble(f.sub(s*w/2,0,-s*h),depth)
}
function boardwork(q,l,width,peak){
 // Plank joints rise to a central V. The small concentric diamonds
 // under each ridge are built up from square stock.
 const bottom=2.804,top=peak-.296
 if(l===2){
  for(let s of pair)for(let u=-width+.1;u<width;u+=.248){
   const x0=Math.max(u,0),x1=(width+u)/2
   q.beam([x0*s,bottom+(x0-u)*(top-bottom)/width,.007],[x1*s,bottom+(x1-u)*(top-bottom)/width,.007],.017,.026,0xb1b1ae,M.PLANK)
  }
 }
 q.box(0,bottom,.039,width*2,.172,.128,wood,M.PLANK)
 if(l){
  for(let k of [.745,.533,.312,.101])for(let s of pair)for(let t of pair){
   q.beam([k*s,peak-1.495,.038],[0,peak-1.495+k*t,.038],.079,.076,white,M.PLANK)
  }
 }
}
function vestibule(f,l,screen){
 const door=f.sub(screen?-.786:0,0)
 door.box(0,1.31,.03,1.249,2.307,.126,trim,M.PLANK)
 door.front(0,1.281,.101,1.123,2.218,screen?0x757774:oak,M.PLANK)
 for(let i=0;i<3;i++){
  door.front(.131,1.355+i*.305,.107,.234,.227,0x473831)
  door.front(.131,1.355+i*.305,.112,.189,.188,glass,M.WINDOW)
 }
 if(l){
  door.box(.436,1.151,.131,.097,.345,.032,0xa29b88,M.METAL)
  door.pole(.441,.202,1.06,.417,.019,iron,M.METAL,.019,7)
 }
 if(!screen)return
 const q=f.sub(.586,.083)
 q.front(0,1.301,.053,1.498,2.294,glass,M.WINDOW)
 for(let i=0;i<=4;i++){
  q.box((i-2)*.376,1.31,.117,.082,2.367,.081,white,M.PLANK)
  if(i<4)q.box(0,.463+i*.56,.125,1.586,.076,.089,white,M.PLANK)
 }
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  let u=(i-1.5)*.376,y=.465+(j-.5)*.56
  for(let s of pair){
   q.front(u+s*.143,y,.147,.039,.334,wood)
   q.front(u,y+s*.144,.148,.312,.042,wood)
  }
 }
}
function slab(f,x,z,X,Z,y,c=trim,mat=M.PLANK){
 f.box((x+X)/2,y-.134,(z+Z)/2,X-x,.268,Z-z,c,mat)
 f.flat((x+X)/2,y+.012,(z+Z)/2,X-x-.086,Z-z-.086,tint(c,.719),M.ROOF)
}
function chapel(f,l){
 const mid=830.944,g=f.sub(mid,678.989)
 skin(g,-.193,-11.846,10.318,23.692,.109,2.838,shadow,M.STUCCO)
 profile(g,[[-6.629,2.777],[0,7.892],[6.57,2.784]],23.692,roof,wood,white,l,M.PLANK,M.ROOF,.901)
 for(let q of [g,g.sub(0,-23.692,pi)]){
  boardwork(q,l,6.367,7.892)
  for(let u of [-4.06,-1.234,1.526])q.box(u,1.542,.063,.099,2.209,.135,white,M.PLANK)
  if(l===2)for(let u=-4.71;u<4.509;u+=.143)q.front(u,1.62,.017,.009,2.17,0x837f7b)
  aggregate(q.sub(.093,.228),l,9.926,.558,.484,713)
  q.box(.096,.605,.157,10,.094,.411,wood,M.STONE)
  if(l===2){
   for(let j=0;j<7;j++)q.box(-5.131,1.569+j*.157,.057,.486,.032,.119,trim,M.PLANK)
   q.box(.114,2.417,.527,.364,.107,.364,0xb7b09f,M.METAL)
   q.box(.114,2.348,.527,.288,.082,.288,0xefd8a1,M.GLOW)
  }
 }
 const main=f.sub(835.91,678.99,-h)
 aggregate(main.sub(.453,.028),l,.931,1.312,2.696,731)
 aggregate(main.sub(22.594,.03),l,2.409,1.31,2.689,732)
 // Nine fixed lights look back into the recesses between the
 // angled buttresses. The backs are whitewashed like the returns.
 for(let j=0;j<9;j++){
  const u=.948+(j+.5)*1.959
  const q=main.sub(u,.028)
  q.box(-.29,1.363,.064,1.224,2.54,.271,shadow,M.STUCCO)
  q.front(-.29,1.788,.205,1.242,1.37,0x233233,M.WINDOW)
  if(l)for(let t of [-.894,.294])q.box(t,1.691,.24,.049,1.785,.069,iron,M.METAL,31)
  const w=q.sub(.571,.23,.55)
  aggregate(w,l,1.594,.497,2.689,j+11)
  if(l===2)for(let i=0;i<5;i++)q.box(-.81+i*.228,.631,.219,.017,.919,.032,0x88847a,M.PLANK)
 }
 let q=main.sub(19.907,.19)
 q.front(0,1.459,.03,2.797,2.328,glass,M.WINDOW)
 for(let i=0;i<=7;i++){
  let y=.289+i*.332
  q.box(0,y,.123,2.913,.071,.091,wood,M.PLANK)
  if(i<7&&l)for(let j=0;j<5;j++){
   q.box((j-2)*.578,y+.137,.101,.56,.121,.087,wood,M.PLANK)
   q.box((j-2)*.578+(i%2?.17:-.17),y+.229,.105,.168,.154,.069,white,M.PLANK)
  }
 }
 for(let z of [655.23,679.086]){
  aggregate(f.sub(835.488,z,z<675?pi:0),l,1.996,.633,2.723,z)
 }
}


function daytime(f,l){
 // Lower wing on Addison. The seven tall windows are one light each.
 const add=f.sub(819.47,689.779)
 skin(f,819.43,683.78,15.857,11.998,.084,2.886,wall,M.STUCCO)
 skin(f,816.38,664.263,17.576,22.002,.093,2.711,wall,M.STUCCO)
 skin(f,810.776,672.256,22.421,26.91,.087,2.761,wall,M.STUCCO)
 skin(f,806.213,656.469,7.89,6.417,.091,2.689,wall,M.STUCCO)
 skin(f,820.077,658.826,14.327,10.761,.1,2.677,wall,M.STUCCO)
 skin(f,812.38,674.427,16.8,17.2,2.064,3.723,shadow,M.PLANK)
 slab(f,810.528,683.742,828.166,691.311,2.977,white)
 slab(f,813.84,651.934,828.442,658.179,2.81,white)
 slab(f,800.946,652.817,814.984,667.468,2.797)
 slab(f,797.933,657.903,810.71,687.441,2.815,white)
 slab(f,810.212,663.422,822.163,686.349,2.855)
 slab(f,810.649,657.374,826.624,664.811,3.864,trim)
 slab(f,799.726,665.341,821.873,685.114,3.887,wood)
 slab(f,815.861,663.013,826.732,683.649,3.923,white)
 skin(f,816.9,674.181,16.754,17.204,2.683,3.852,trim,M.STUCCO)
 skin(f,818.592,661.712,14.681,8.016,2.688,3.855,white,M.STUCCO)
 skin(f,823.226,669.182,8.397,13.764,3.74,5.06,shadow,M.PLANK)
 slab(f,818.696,661.999,827.74,676.402,5.12)
 skin(f,804.411,676.402,3.849,7.894,3.85,5.144,shadow,M.PLANK)
 skin(f,801.89,677.209,4.179,4.631,3.772,4.739,wall,M.PLANK)
 slab(f,802.344,672.404,806.549,680.519,5.165)
 if(l){
  for(let j=0;j<8;j++)f.box(801.928,3.931+j*.099,679.558,4.041,.048,.07,trim,M.METAL)
  for(let j=0;j<11;j++)f.box(804.414,3.953+j*.104,680.389,3.873,.048,.121,white,M.METAL)
 }
 slider(add,l,-4.065,1.642,.029,9.335,1.947,7,white,.901,0x9e9582)
 slider(add,l,4.073,1.616,.038,4.064,1.589,5,white,.816)
 const side=f.sub(827.36,684.477,-h)
 side.front(-1.526,1.487,.019,6.589,2.199,0xffffff,M.SIGN,harvest())
 vestibule(side.sub(3.861,.022),l,true)
 f.pole(827.079,689.863,.151,2.516,.033,trim,M.METAL,.033,7)
 if(l){
  f.pipe([827.079,.251,689.863],[827.079,.145,690.191],.033,trim,M.METAL,.033,7)
  f.box(827.259,.56,689.664,.157,.422,.091,0x979589,M.METAL)
  f.box(827.262,.628,689.697,.172,.231,.112,0xb1b2a2,M.METAL)
 }
 const north=f.sub(814.666,653.261,pi)
 slider(north,l,3.673,1.462,.051,3.563,1.571,4,white,.711)
 north.box(7.744,1.334,.062,1.238,2.329,.129,wood,M.PLANK)
 north.front(7.745,1.791,.136,1.051,.922,glass,M.GLASS)
 const exit=f.sub(820.079,653.32,pi)
 exit.box(0,1.371,.093,2.071,2.391,.132,trim,M.PLANK)
 exit.front(0,1.295,.16,1.907,2.219,0x987762,M.PLANK)
 if(l)for(let s of pair)exit.box(.104*s,1.318,.214,.044,.396,.064,0xb6a387,M.METAL)
 for(let x of [826.976,823.492,819.171])f.box(x,1.495,652.094,.104,2.777,.104,white,M.METAL)
 // A row of narrow ribbon windows beside the rear door. The ribbon
 // lights carry colored glass. A second band opens above the roof.
 const rear=f.sub(799.566,669.117,h)
 skin(f,804.317,675.019,8.113,19.86,2.645,3.691,trim,M.STUCCO)
 slider(f.sub(800.255,675.127,h),l,0,3.319,.048,18.906,.736,12,trim,0,glass)
 slider(rear,l,-7.381,1.769,.035,3.606,1.359,4,white,.345)
 for(let i=0;i<10;i++){
  let u=1.291*i+2.014
  rear.front(u,1.503,.021,.173,1.968,0x3d3733)
  for(let j=0;j<5;j++)rear.front(u,.746+j*.381,.028,.116,.339,[0x6a3a2c,0x8c6b39,0x424d3c,0x684435][(i+j)%4],M.GLASS)
 }
 rear.box(-1.743,1.343,.084,2.07,2.366,.148,wood,M.PLANK)
 slider(rear,l,-3.518,1.655,.061,.649,1.231,1,trim,.742)
 vestibule(f.sub(801.438,685.713),l,false)
 for(let z of [662.643,672.775,685.486])f.box(798.15,1.407,z,.105,2.59,.105,trim,M.PLANK)
 if(l===2)for(let i=0;i<8;i++)rear.box(-6.29+i*.927,2.608,.632,.151,.042,.153,0xf3d69e,M.GLOW)
}
function decomposed(f,l){
 // Much of the old lawn had become leaf litter and mulch by 2023.
 f.flat(820.422,.131,673.639,45.134,41.891,bark,M.SOIL)
 pave(f.sub(827.637,680.63,-h),1.618,15.344,.144,0xb7ad9d,M.CONCRETE,11)
 pave(f.sub(828.59,680.824),1.47,13.923,.149,0xc1b6a3,M.CONCRETE,10)
 pave(f.sub(823.216,681.792,-h),2.223,4.445,.142,0xaa9a8a)
 f.flat(827.912,.136,651.221,32.374,4.677,slate,M.ROAD)
 f.flat(805.369,.133,651.166,13.054,4.689,slate,M.ROAD)
 f.flat(798.777,.132,654.379,5.315,10.571,slate,M.ROAD)
 for(let z of [650.145,652.417]){
  f.flat(842.312,.144,z,1.444,.187,0xe6debd,M.WHITELINE)
  f.b.tri(f.p(842.798,.145,z-.441),f.p(842.798,.145,z+.441),f.p(843.508,.145,z),0xe6debd,M.WHITELINE,[0,1,0])
 }
 f.flat(797.448,.132,673.081,2.31,28.328,slate,M.ROAD)
 if(!l)return
 const R=rng(980)
 for(let j=0;j<18;j++){
  let x=R.b(830.986,841.166),z=R.b(683.218,693.877)
  if(j%5===0){
   tuft(f,x,.126,z,.351,.381,0x486139,R)
   tuft(f,x-.152,.128,z,.267,.326,0x66703f,R)
  }else{
   f.ball(x,.136,z,.137,R.pick([0x7e7161,0xa7937d,0x9b8b76]),M.STONE,.112,.162,6)
  }
 }
 for(let j=0;j<25;j++){
  let z=R.b(654.421,678.405),x=R.b(837.641,840.112)
  tuft(f,x,.143,z,.421,.307,0x65753f,R)
 }
 for(let i=0;i<8;i++)tuft(f,831.281+i*.677,.131,679.701,.348,.372,0x537248,R)
 for(let i=0;i<10;i++)bush(f,798.947,.151,671.287+i*1.287,.392,1.351,0x425532,R,l)
 for(let i=0;i<18;i++)tuft(f,810.835+i*.852,.146,691.658,.389,.322,0x607943,R)
}
function boardFence(q,l,width){
 q.box(0,1.121,0,width,1.918,.099,oak,M.PLANK)
 q.box(0,2.093,0,width+.036,.073,.153,0xa47d5b,M.PLANK)
 const n=Math.round(width/1.96)
 for(let i=0;i<=n;i++)q.box(width*(i/n-.5),1.127,0,.137,2.063,.146,iron,M.PLANK)
 if(l===2)for(let u=-width*.49;u<width/2;u+=.188)q.front(u,1.151,.052,.013,1.806,iron)
}
export function install980(data){
 const m=data.b.find(r=>r[0]===56102)
 if(!m)return
 // Move the wall to the face behind its cantilevered fascia. Leave the
 // two exits and the full-length rear driveway accessible at grade.
 m[4]=[799.56,658.753,799.56,685.698,811.492,685.698,811.492,689.779,827.376,689.779,827.376,679.411,836.676,679.411,836.676,655.017,827.316,655.017,827.316,653.25,802.264,653.25,802.264,658.753]
 // In 2025 only a handful of vehicles occupy the lot. Its painted rows
 // are crosswise to the buildings, with an exit in each direction.
 data.lots=data.lots.filter(([name,p])=>name||!(p[0]===796.91&&p[1]===694.3))
}
export function chapel980(b,r,l,nav){
 const f=new Frame(b)
 if(nav){
  nav.rect(f,821.072,648.776,44.403,.094,.061)
  for(let x of [826.976,823.492,819.171])nav.rect(f,x,652.094,.107,.107,.083)
  for(let z of [662.643,672.775,685.486])nav.rect(f,798.15,z,.107,.107,.083)
  return
 }
 chapel(f,l)
 daytime(f,l)
 decomposed(f,l)
 boardFence(f.sub(821.072,648.776),l,44.403)
}


export const addisonCars=[
 [779.304,676.044,.002,2,0xd2d2c6,.141],
 [776.161,673.288,pi-.021,0,0xb4b4ae,.141],
 [780.232,684.238,pi+.018,1,0x33363d,.141],
 [760.962,666.244,.026,4,0xe2decd,.141],
 [776.535,686.96,pi+.006,6,0x343b40,.141],
 [773.613,651.688,h-.014,10,0x93a3ab,.141]
]
function parkingGround(f,l){
 f.flat(781.485,.136,671.97,32.842,45.174,0x686661,M.ROAD)
 f.flat(770.339,.134,647.625,28.69,4.351,0x686661,M.ROAD)
 for(let x of [766.891,788.403])f.flat(x,.146,694.937,5.824,1.538,0x686661,M.ROAD)
 for(let [x,z,p,n] of [[775.88,656.327,2.759,13],[781.842,656.327,2.759,12],[794.713,657.338,2.759,12]]){
  for(let j=0;j<=n;j++){
   f.flat(x,.151,z+j*p,5.813,.082,0xe8e1d2,M.WHITELINE)
   if(l&&j<n&&(j===2||j===7)&&x>790){
    let q=f.sub(x,z+(j+.5)*p,.816)
    for(let k=-4;k<=4;k++)q.flat(k*.405,.153,-k*.422,.081,1.429,0xf2efdd,M.WHITELINE)
   }
  }
 }
 for(let i=0;i<6;i++)f.flat(768.967+i*2.814,.15,651.162,.081,5.69,0xdfd8c4,M.WHITELINE)
 if(l)for(let i=0;i<4;i++)f.box(797.281,.198,663.23+i*7.716,.197,.123,1.751,0xcac4b6,M.CONCRETE)
}
export function addisonGarage(b,r,l,nav){
 const f=new Frame(b)
 if(nav){
  for(let [x,z,a,k] of addisonCars){
   const [L,W]=specs[k]
   nav.rect(new Frame(null,x,z,a),0,0,L-.119,W-.063,.072)
  }
  nav.rect(f,783.85,648.063,1.492,1.831,.08)
  return
 }
 parkingGround(f,l)
 skin(f,779.598,639.493,8.135,12.066,.084,2.557,wall,M.STUCCO)
 skin(f,790.781,642.331,14.251,14.881,.093,2.601,wall,M.STUCCO)
 slab(f,775.044,633.027,783.993,645.907,2.833,iron)
 slab(f,783.648,634.831,798.209,650.233,2.923,0x69523c)
 for(let [q,n] of [[f.sub(790.817,649.784),4],[f.sub(779.583,645.561),1]]){
  const w=n===4?3.381:5.628
  for(let j=0;j<n;j++){
   const u=(j+.5-n/2)*w
   q.front(u,1.371,.024,w-.123,2.302,iron)
   q.box(u,1.357,.047,w-.229,2.218,.042,wood,M.METAL,31)
   if(l){
    for(let k=0;k<=4;k++)q.front(u,.261+k*.549,.079,w-.247,.018,0x998e80)
    for(let i=-1;i<=1;i++)q.front(u+i*w*.21,1.344,.081,.017,2.114,0xbbaf9d)
    q.box(u,.852,.092,.187,.055,.051,0x908577,M.METAL)
   }
  }
 }
 if(l)for(let j=0;j<3;j++)cart(f.sub(783.812,647.34+.694*j,h),l,[0x424940,0x365364,0x586750][j],.917)
}
export function caretaker637(b,r,l,nav){
 const f=new Frame(b)
 if(nav){
  nav.rect(f,756.091,664.063,.143,60.729,.033)
  nav.rect(f,760.972,654.701,7.414,.114,.083)
  nav.rect(f,757.311,661.728,.11,14.037,.065)
  nav.rect(f,760.977,668.657,7.429,.126,.095)
  for(let z of [654.79,659.41,664.054,668.535])nav.rect(f,764.499,z,.127,.136,.074)
  nav.rect(f,762.414,653.031,.129,.129,.088)
  nav.rect(f,767.127,653.031,.129,.129,.088)
  return
 }
 const q=f.sub(762.598,650.271,.006)
 skin(q,0,-6.79,9.591,13.565,.113,2.883,0xdcd3bf,M.STUCCO)
 profile(q,[[-5.091,2.829],[0,3.537],[5.191,2.837]],13.648,0x938579,wall,0x635444,l,M.STUCCO,M.ROOF,.692)
 slider(q,l,-2.312,1.331,.021,2.869,2.303,2,white,-.287)
 q.box(1.361,1.343,.021,1.097,2.284,.099,0x982f27,M.PLANK)
 slider(q,l,2.231,1.346,.048,.597,2.156,1,wood,.583)
 for(let s of pair){
  for(let u of [-1,3])slider(q.sub(4.81*s,-7,-h*s),l,u,1.624,.019,2.167,1.337,2,white,.407)
 }
 f.flat(760.57,.135,671.861,8.981,45.213,0x686662,M.ROAD)
 f.box(764.658,2.657,651.691,5.221,.187,3.057,iron,M.PLANK)
 for(let x of [762.414,767.127])f.box(x,1.379,653.031,.115,2.521,.135,trim,M.PLANK)
 f.pole(764.367,650.523,2.143,.207,.129,white,M.GLOW,.129,7)
 // The canopy in the shadow of the redwoods is missing in the city
 // outline. Its three open bays have only ground-level post collisions.
 f.box(760.973,2.671,661.712,7.592,.207,14.249,0x766652,M.PLANK)
 f.flat(760.966,2.784,661.781,7.536,14.112,white,M.ROOF)
 f.box(757.311,1.423,661.728,.108,2.552,14.037,wood,M.PLANK)
 for(let z of [654.79,659.41,664.054,668.535]){
  f.box(764.499,1.358,z,.099,2.561,.127,trim,M.PLANK)
  f.box(760.948,2.473,z,7.155,.203,.127,trim,M.PLANK)
  if(z===654.79||z===668.535)f.box(760.977,1.363,z,7.397,2.509,.114,trim,M.PLANK)
  if(l)f.flat(761.646,.145,z+.069,5.458,.097,wood,M.WHITELINE)
 }
 if(l)for(let j=0;j<14;j++)f.box(757.425,1.292,655.081+j,.056,2.337,.047,0xc8c3b5,M.PLANK)
 boardFence(f.sub(756.091,664.063,-h),l,60.729)
}

