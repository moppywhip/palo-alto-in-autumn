// The two Lattimore-era pairs share an open drive. The two square
// lookout towers rise from different wings, one facing each street.
import {Frame} from './mesh.js'
import {M,pi,tint,rng} from './palette.js'
import {tiles} from './millwork.js'
import {sign} from './atlas.js'
import {sash,profile} from './carpentry.js'
import {hipped,downspout} from './woodwork.js'
import {pair,skin,landing,pave,curbGate,border,cart} from './eastHomeParts.js'
import {parkKip} from './eastHomeKipling.js'
import {cutBay} from './eastHomeEmma.js'
import {pots,bush,tuft,gardenTree} from './garden.js'

const h=pi/2,ochre=0xcfb284,plaster=0xeed9b7,parchment=0xf5e4c9,lime=0xecd6b5
const terracotta=0xb96843,iron=0x312e27,post=0x7d5738,clay=0xad5035,slate=0x4e645f
const brass=0xcdb06e,umber=0x7c503a,green=0x44542c,pink=0xba4d5b,bronze=0x574432
const moss=0x4d6932,stone=0xb99c77,straw=0xbaa278,barn=0x643a24,slab=0xb4a18e
const blue=0x295475,glass=0x7a776b,teal=0x406554,warm=0xe7b466,ivory=0xeedcbb
const white=0xf5e8d2,grass=0x7b8040,putty=0xe1c89a,walnut=0x6d3824,shade=0x493427

export const addisonCars=[
 [481.468,669.037,.027,1,0x504941,.146],
 [470.698,646.859,pi-.031,4,0xa8aaa1,.143],
 [467.085,651.122,.015,0,0xe7e6e3,.143]
]

// Three panes under the fanlight, with a slightly projecting frame,
// round-head casing, a knuckle at each spring and a solid sill.
function arc(f,l,x,b,w,t,c=teal,bar=true,n=3,trim=parchment){
 const r=w/2,Q=f.sub(x,.013),y=b+t-r
 Q.arch(0,b-.023,.004,w+.071,t+.069,shade,M.STUCCO,16)
 Q.arch(0,b,.014,w,t,glass,M.GLASS,16)
 Q.ring(0,y,.043,r,r,.077,trim,M.STUCCO,14)
 Q.ring(0,y,.055,r-.049,r-.049,.051,c,M.PLANK,14)
 Q.box(0,b-.058,.071,w+.313,.136,.247,trim,M.LIMESTONE)
 for(let s of pair){
  Q.box(s*(r+.036),(y+b)/2,.025,.079,y-b,.122,trim,M.STUCCO)
  Q.box(s*(r-.025),(y+b)/2,.045,.059,y-b,.045,c,M.PLANK)
  if(l)Q.box(s*(r+.047),y,.063,.158,.103,.195,tint(trim,.925),M.LIMESTONE)
 }
 Q.box(0,y,.053,w,.048,.037,c,M.PLANK)
 Q.box(0,b+.02,.044,w,.048,.059,c,M.PLANK)
 if(!l)return
 if(bar)Q.front(0,(y+b)*.5,.027,w-.078,y-b-.056,0x999087,M.BLINDS,[0,0,1,.918])
 Q.ring(0,y,.061,r+.069,r+.069,.033,ochre,M.STONE,16)
 for(let i=1;i<n;i++){
  const u=w*(i/n-.5)
  Q.box(u,(b+y)/2,.067,i*2===n?.063:.047,y-b,.052,c,M.PLANK)
 }
 for(let i=1;i<4;i++)Q.box(0,b+(y-b)*i/4,.054,w,.021,.026,c,M.PLANK)
 for(let i=1;i<n+1;i++){
  const a=i*pi/(n+1)
  Q.beam([0,y,.05],[r*Math.cos(a),y+r*Math.sin(a),.05],.027,.028,c,M.PLANK)
 }
 if(bar&&l===2){
  for(let u of pair)Q.box(u*(r-.041),b+.161,.193,.046,.567,.044,iron,M.METAL)
  for(let k of [.05,.434])Q.box(0,b+k,.185,w+.052,.035,.043,iron,M.METAL)
  let m=Math.round(w/.116)
  for(let i=1;i<m;i++)Q.box(w*(i/m-.5),b+.241,.183,.021,.39,.023,iron,M.METAL)
 }
}
function tileMedallion(f,x,y,z,r){
 const q=f.sub(x,z,0,y)
 q.disk(0,0,.012,r,r,ochre,M.STUCCO,16)
 q.disk(0,0,.021,r*.825,r*.825,blue,M.STONE,16)
 for(let j=0;j<4;j++){
  const u=Math.cos(j*h)*r*.423,v=Math.sin(j*h)*r*.423
  q.disk(u,v,.03,r*.312,r*.312,ivory,M.STONE,7)
 }
 q.disk(0,0,.041,r*.334,r*.334,terracotta,M.STONE,7)
 q.disk(0,0,.05,r*.184,r*.184,brass,M.STONE,7)
}
function grille(f,l,w,t,z=.11){
 const k=Math.round(w/.129)
 for(let s of pair)f.box(0,s*t/2,z,w,.033,.042,iron,M.METAL)
 if(!l)return
 for(let j=0;j<=k;j++){
  let x=w*(j/k-.5)
  f.box(x,0,z,j===k||!j?.039:.019,t,.031,iron,M.METAL)
 }
 if(l===2)for(let j=1;j<k;j+=2)f.ring(w*((j+.5)/k-.5),0,z+.012,.052,.087,.014,iron,M.METAL,9,0,2*pi)
}
function lantern(f,x,y,z,l){
 const q=f.sub(x,z,0,y)
 q.box(0,.106,.094,.032,.074,.18,iron,M.METAL)
 q.pole(0,.123,-.124,.233,.084,warm,M.GLOW,.103,5)
 q.pole(0,.123,.112,.087,.142,iron,M.METAL,.024,5)
 q.pole(0,.123,-.172,.049,.029,iron,M.METAL,.101,5)
 if(l===2)for(let s of pair)q.box(.069*s,0,.179,.014,.227,.023,iron,M.METAL)
}
function entrance(f,l,label,c=walnut){
 const q=f.sub(0,.032)
 q.arch(0,.316,.016,1.168,2.343,shade,M.STUCCO)
 q.arch(0,.313,.031,.989,2.295,c,M.PLANK)
 q.ring(0,2.072,.084,.583,.583,.113,parchment,M.LIMESTONE)
 q.ring(0,2.072,.103,.666,.666,.032,ochre,M.LIMESTONE)
 for(let s of pair){
  q.box(s*.641,1.172,.041,.107,1.81,.126,parchment,M.LIMESTONE)
  q.box(s*.638,2.059,.087,.181,.126,.148,putty,M.LIMESTONE)
  q.box(s*.643,.521,.068,.162,.411,.16,ochre,M.LIMESTONE)
 }
 landing(q.sub(0,.061),l,1.677,.779,.349,2,clay)
 lantern(q,.936,2.114,.042,l)
 if(!l)return
 for(let j=-4;j<5;j++){
  const x=j*.108,H=1.704+Math.sqrt(.249-x*x)
  q.box(x,.322+H*.5,.048,.099,H,.042,tint(c,.917+Math.cos(j)*.061),M.PLANK)
 }
 q.arch(0,1.494,.074,.327,.485,0x4c5553,M.GLASS)
 grille(q.sub(0,.06,0,1.711),l,.371,.46,.05)
 q.box(.348,1.145,.093,.058,.307,.034,iron,M.METAL)
 q.ball(.348,1.182,.132,.043,brass,M.METAL)
 q.box(-.933,1.634,.027,.349,.203,.053,blue,M.STONE)
 sign(q,-.933,1.635,.059,.306,.139,label,white,'Fraunces',672,1)
 q.box(-.951,1.233,.069,.242,.273,.146,tint(iron,1.158),M.METAL)
 q.box(-.951,1.367,.073,.281,.041,.177,iron,M.METAL)
 if(l>1){
  tileMedallion(q,0,2.758,.097,.142)
  for(let s of pair)for(let j=0;j<5;j++){
   const x=s*(.075+j*.155)
   q.front(x,.299,.464,.111,.069,j%2?blue:ivory,M.STONE)
   q.disk(x,.299,.473,.027,.027,j%2?ivory:terracotta,M.STONE,6)
  }
 }
}
function cupola(q,l,w,top,rise){
 // Shared square lookout. Each tile flight terminates on the hip.
 const H=top-rise
 skin(q,0,0,w,w,.09,H,plaster,M.STUCCO)
 q.box(0,H-1.783,0,w+.167,.105,w+.167,ochre,M.STUCCO)
 q.box(0,H-1.704,0,w+.256,.095,w+.256,parchment,M.STUCCO)
 q.box(0,H-.163,0,w+.136,.211,w+.136,putty,M.STUCCO)
 hipped(q,w+.454,w+.454,H,top,clay,post,l,.097,M.TILE)
 const R=rng(944)
 for(let j=0;j<4;j++){
  const p=q.sub(0,0,j*h).sub(0,w/2)
  let face=j===0||j===3&&rise<1.097
  for(let i of [-1,0,1])arc(p,face?l:0,.754*i,H-1.529,.443,1.095,teal,false,1,ivory)
  if(l){
   for(let i=-3;i<=3;i++)p.box(i*.464,H-.162,.124,.116,.151,.341,post,M.PLANK)
   if(l===2){
    let half=.227+w/2,n=Math.round(half*2/.207)
    for(let k=1;k<n;k++){
     const x=half*(k/n*2-1),delta=half-Math.abs(x)
     p.pipe([x,H+.011,.254],[x,H+.025+rise*delta/half,.227-delta],.058,tint(terracotta,R.b(.819,1.251)),M.STUCCO,.049,5,false)
    }
   }
  }
 }
}
function block(f,u,v,w,d,H=4.023,c=plaster){
 skin(f,u,v,w,d,.097,H,c,M.STUCCO)
 f.box(u,H+.007,v,w+.057,.081,d+.054,tint(c,.905),M.STUCCO,31)
 f.box(u,.294,v,w+.051,.382,d+.067,ochre,M.STUCCO,31)
}
function gable(f,w,d,eave,peak,l){
 const pts=[[-w/2,eave],[0,peak],[w/2,eave]]
 profile(f,pts,d,terracotta,plaster,post,l,M.STUCCO,M.TILE,.289)
 if(l){
  const n=Math.round(d/.211),R=rng(948)
  for(let s of pair){
   f.beam([0,peak-.152,.046],[s*w/2,eave-.114,.046],.172,.109,parchment,M.STUCCO)
   if(l===2)for(let j=0;j<=n;j++){
    let z=.263-(d+.433)*j/n
    f.pipe([s*(w/2+.112),eave+.033,z],[0,peak+.031,z],.057,tint(clay,R.b(.862,1.292)),M.STUCCO,.053,5,false)
   }
  }
  f.pipe([0,peak+.054,.288],[0,peak+.054,-d-.172],.084,clay,M.STUCCO,.085,6)
 }
}


function gable944(q,l){
 block(q,0,-3.365,5.346,6.754,3.297)
 gable(q.sub(0,.053),5.712,6.924,3.276,4.626,l)
 entrance(q.sub(-1.018,.029),l,'944')
 arc(q.sub(0,.027),l,1.271,.793,1.728,2.058)
 for(let i of [-1,0,1])q.disk(.214*i,3.808-.15*Math.abs(i),.101,.079,.079,barn,M.GRAVEL,10)
 if(l){
  tileMedallion(q,-1.06,3.129,.069,.152)
  tileMedallion(q,1.306,3.129,.069,.152)
  downspout(q.sub(2.619,-.118,-h),-.017,.092,3.217,walnut,l,.117)
 }
 block(q,0,-14.232,5.123,15.827,4.051,lime)
 block(q,-.281,-19.86,5.346,4.534,3.771,lime)
 skin(q,1.782,-14.369,1.658,15.423,.106,3.067,plaster,M.STUCCO)
 tiles(q.sub(2.573,-14.366,-h),0,2.883,-1.741,15.727,1.891,1.16,clay,l>1?1:0)
 for(let s of pair){
  const p=q.sub(2.617*s,-10.315,-s*h)
  for(let x of [-8.367,-5.311,-2.411,.354,3.758,6.571,9.862]){
   if(s<0&&x>0)continue
   sash(p,x,1.654,.051,1.381,1.237,2,teal,l,-2,0x78756d)
   p.box(x,.936,.021,1.661,.138,.158,parchment,M.STUCCO)
  }
 }
 const west=q.sub(-.131,-22.161,pi)
 arc(west,l,-1.114,.887,1.406,1.72,teal,false)
 entrance(west.sub(1.049,0),l,'944',teal)
}
function covered(q,l,x,z,w,H=3.301,tall=.791,d=1.68){
 const p=q.sub(x,z)
 tiles(p,0,H,-d+.222,w,d,tall,terracotta,l>1?1:0)
 if(l){
  const n=Math.round(w/.526)
  for(let j=0;j<n;j++){
   const u=w*((j+.5)/n-.5)
   p.box(u,H-.112,.064,.092,.145,.284,post,M.PLANK)
  }
 }
}
function cowper948(q,l){
 // Keep the fascia below the white parapet, turning in at the tower.
 block(q,-6.732,-4.108,8.593,6.167,3.248)
 block(q,-6.652,-4.981,8.541,4.153,4.081)
 covered(q,l,-6.735,-1.041,8.78,3.294,.814,1.952)
 const f=q.sub(0,-1.018)
 for(let x of [-6.292,-4.046])arc(f,l,x,.844,1.726,2.089,teal,x>-5)
 entrance(f.sub(-8.741,0),l,'948',teal)
 if(l){
  tileMedallion(f,-5.146,2.71,.038,.113)
  for(let x of [-2.991,-10.544])downspout(f,x,.014,3.253,post,l,.156)
 }
 block(q,-13.696,-6.908,5.313,10.623,4.148)
 block(q,-13.123,-1.444,4.098,2.481,4.079)
 block(q,-9.831,-8.225,4.279,5.562,3.977)
 block(q,-10.396,-4.886,2.733,5.457,4.064)
 covered(q,l,-11.709,-.211,1.542,3.591,.55,1.171)
 arc(q.sub(0,-.19),l,-11.689,1.128,.811,1.651,teal,false,2)
 const tower=q.sub(-14.493,-2.038)
 cupola(tower,l,3.796,7.142,1.022)
 for(let j of [0,1]){
  let p=tower.sub(0,0,j*h).sub(0,1.901)
  arc(p,l,0,.755,2.322,2.967,teal,false,4)
  if(l){
   for(let s of pair)tileMedallion(p,1.33*s,3.204,.028,.184)
   grille(p.sub(0,.208,0,1.047),l,2.534,.68,.071)
   p.box(0,.657,.194,2.724,.131,.419,putty,M.STUCCO)
  }
 }
 let court=q.sub(-16.372,-8.043,h)
 for(let x of [-2.756,-.976,2.664])arc(court,l,x,.92,1.282,1.924,teal,false,2)
 entrance(court.sub(.811,0),l,'948',walnut)
 // Low hood and screen on the quieter inner elevation.
 tiles(court,1.131,3.007,.036,5.269,1.008,.49,terracotta,l)
 let e=court.sub(-4.219,0,h)
 for(let [x,z] of [[-1.319,0],[-3.856,-1.215],[-6.069,-1.215],[-8.162,-5.014],[-10.241,-5.014]])sash(e,x,1.701,z+.062,1.443,1.41,2,teal,l,-2)
}
function forecourt(b,l){
 const f=new Frame(b,496.47,654.531,-h)
 f.flat(-5.642,.124,2.25,20.331,8.764,grass,M.GRASS)
 pave(f.sub(0,.059),1.478,6.538,.144,slab,M.CONCRETE,4)
 pave(f.sub(-7.642,-.873),1.357,7.483,.144,slab,M.CONCRETE,5)
 for(let [u,z,w,d,t] of [[-4.313,-.02,4.591,1.938,1.449],[-10.713,.222,2.719,1.694,.919],[2.466,.455,2.519,1.069,.631],[-13.611,1.483,2.737,1.012,.911]]){
  border(f.sub(u,z),l,w,d,t,green,t<1?pink:0,178+u,true)
 }
 if(l){
  let R=rng(94415)
  pots(f,-.969,.528,R,l,.797,pink)
  pots(f,-8.598,-.369,R,l,.872,pink)
  for(let j=0;j<23;j++)tuft(f,R.b(-6.118,-1.239),.131,R.b(.66,1.576),.423,.312,moss,R)
  let bend=f.sub(-14.887,1.117,h)
  border(bend,l,2.984,1.061,1.132,moss,0,94403)
 }
}
function northPair(b,r,l,nav){
 const q=new Frame(b,496.489,653.516,-h+.014)
 if(nav){
  nav.rect(q,-3.92,-.108,4.491,1.394,.039)
  nav.rect(q,-14.376,1.216,2.743,.869,.069)
  return
 }
 gable944(q,l)
 cowper948(q,l)
 forecourt(b,l)
 border(new Frame(b,491.171,675.631,-h+.004),l,1.456,6.217,.907,green,0,94810)
 pave(new Frame(b,482.837,672.756,-h+.004),3.384,20.343,.144,0xaa9b87,M.CONCRETE,10)
}
function tileStack(f,l,w,d,y,h){
 f.box(0,y+h*.5,0,w,h,d,plaster,M.STUCCO)
 f.box(0,y+h-.487,0,w+.201,.107,d+.192,ochre,M.STUCCO)
 f.box(0,y+h-.067,0,w+.173,.124,d+.193,terracotta,M.STUCCO)
 if(l)for(let s of pair)for(let t of [-.26,0,.26])f.arch(t*w,y+h-.411,s*(d*.5+.018),w*.18,.267,barn,M.GRAVEL,8)
}
function gable483(q,l){
 const f=q.sub(-8.22,-.032)
 block(f,0,-3.051,3.851,6.076,3.804)
 block(f,.823,-8.683,5.671,9.315,3.851)
 block(f,1.919,-4.407,7.647,5.474,3.969)
 gable(f,4.39,6.123,3.789,5.043,l)
 tileStack(f.sub(-.09,-2.95),l,.986,.811,4.59,1.435)
 arc(f,l,0,.709,2.627,2.988,teal,false,4)
 if(l){
  tileMedallion(f,0,4.227,.044,.291)
  for(let s of pair)tileMedallion(f,s*.861,3.935,.048,.148)
  grille(f.sub(0,.161,0,.997),l,2.876,.734,.051)
 }
 let porch=q.sub(-2.942,-.311)
 block(porch,-.052,-1.989,6.837,3.977,3.317)
 covered(porch,l,-.044,0,7.002,3.429,.773,1.513)
 entrance(porch.sub(-1.487,0),l,'483')
 for(let x of [.57,2.313])arc(porch,l,x,.836,1.342,2.157,teal,false)
 if(l)tileMedallion(porch,1.454,2.913,.047,.126)
 block(q,-4.489,-10.073,3.74,6.407,3.816)
 const back=q.sub(-6.458,-13.291,pi)
 for(let s of pair)arc(back,l,s*2.299,1.199,1.486,1.671,teal,false)
 entrance(back,l,'483',teal)
 // Return the cut-in over the shared yard.
 const west=q.sub(-10.167,-6.629,h)
 for(let i=0;i<5;i++)sash(west,-5.161+i*2.649,1.691,.003,1.436,1.347,2,teal,l,-3)
 const breezeway=q.sub(-2.614,-8.655,-h)
 for(let s of pair)sash(breezeway,s*2.212,1.651,.083,1.631,1.253,2,teal,l,-2)
}
function corner952(q,l){
 // Chamfered room at the intersection. Low hipped tiles continue
 // above the three slanted sides, meeting the parapet over the bay.
 const f=q.sub(0,-.163)
 const pts=[[4.516,0],[10.294,0],[11.421,-1.344],[11.418,-3.613],[10.419,-4.837],[10.426,-9.403],[11.172,-9.393],[11.17,-12.975]]
 const sides=cutBay(f,l,pts,M.STUCCO,.069,3.336,plaster,false)
 const roofPts=[[3.872,-1.613],[9.139,-1.613],[9.48,-1.936],[9.481,-3.575],[8.63,-4.512],[8.633,-9.774],[8.86,-9.748],[8.874,-11.488]]
 const R=rng(95219)
 for(let i=0;i<sides.length;i++){
  const p=sides[i],W=p.len
  p.box(0,.319,.014,W+.042,.381,.068,ochre,M.STUCCO)
  if(!i){
   for(let x of [-1.28,1.284])arc(p,l,x,.90,1.892,2.092,teal,true,3)
  }else if(i<4)arc(p,l,0,.794,W-.564,2.213,teal,false,2)
  else if(i===4){
   for(let x of [-1.119,1.119])arc(p,l,x,.895,1.524,1.973,teal,x<0,2)
  }else if(i===6)entrance(p,l,'952',teal)
  const [x,z]=pts[i],[X,Z]=pts[i+1],[u,v]=roofPts[i],[U,V]=roofPts[i+1]
  const A=f.p(x,3.321,z),B=f.p(X,3.321,Z),C=f.p(U,4.208,V),D=f.p(u,4.208,v)
  f.b.quad(A,B,C,D,terracotta,M.TILE)
  f.b.tri(D,C,f.p(5.744,4.148,-6.219),plaster,M.ROOF)
  p.box(0,3.271,.022,W+.109,.114,.14,post,M.PLANK)
  if(l>1){
   const N=Math.ceil(W/.21)
   for(let j=0;j<N;j++){
    const a=j/N
    f.pipe([x+(X-x)*a,3.334,z+(Z-z)*a],[u+(U-u)*a,4.221,v+(V-v)*a],.063,tint(clay,R.b(.813,1.336)),M.STUCCO,.048,5,false)
   }
  }
 }
 block(q,4.795,-7.457,10.962,6.451,3.977)
 block(q,4.228,-4.388,9.525,5.41,4.087)
 block(q,6.015,-10.369,8.532,4.948,3.507)
 block(q,5.761,-10.252,7.242,3.859,4.136)
 const tower=q.sub(2.614,-2.194)
 cupola(tower,l,3.897,7.197,1.162)
 const face=tower.sub(0,1.955)
 for(let s of pair)arc(face,l,s*.867,.747,1.327,2.574,teal,true,2)
 tileMedallion(face,0,3.417,.058,.291)
 const north=q.sub(6.537,-12.858,pi)
 for(let x of [-2.344,1.24,3.654])arc(north,l,x,1.121,1.429,1.812,teal,false,2)
 tiles(north,.487,3.277,-1.247,8.113,1.49,.765,clay,l)
 north.box(-3.56,3.697,-.541,.094,.636,1.085,plaster,M.STUCCO)
 north.pipe([-3.572,3.276,.227],[-3.572,4.061,-1.26],.069,clay,M.STUCCO,.071,6)
 downspout(north,4.184,.144,3.286,post,l,.203)
}
function southPair(b,r,l,nav){
 const q=new Frame(b,485.123,689.748,.024)
 if(nav)return
 gable483(q,l)
 corner952(q,l)
 q.flat(1.884,.122,1.809,25.132,5.462,grass,M.GRASS)
 const f=new Frame(b,496.585,678.694,-h)
 f.flat(-4.276,.123,2.531,16.523,7.173,grass,M.GRASS)
 pave(f.sub(0,.014),1.462,6.578,.141,slab,M.CONCRETE,4)
 pave(q.sub(-4.437,-.15),1.391,4.698,.146,slab,M.CONCRETE,3)
 border(q.sub(-7.827,1.422),l,4.627,1.277,.91,green,0,48301,true)
 border(q.sub(-.749,.856),l,4.272,1.229,.907,moss,pink,48302)
 border(q.sub(4.656,.561),l,4.649,.872,.941,green,0,48303,true)
 border(q.sub(9.019,.756),l,2.509,1.03,.787,moss,pink,48304)
 border(f.sub(-4.689,.324),l,4.71,1.951,1.48,moss,0,95201,true)
 border(f.sub(1.814,.629),l,1.832,1.213,.724,green,pink,95202)
 if(l){
  const R=rng(5294)
  for(let s of pair){
   pots(q,-4.437+s*.972,.158,R,l,1.055,pink)
   pots(f,s*1.065,.458,R,l,.914,pink)
  }
  for(let i=0;i<38;i++){
   const x=R.b(-2.72,9.374)
   tuft(q,x,.122,R.b(.913,1.593),.363,R.b(.244,.54),R.pick([green,moss,0x7e903e]),R)
  }
 }
}


function carriage(f,l,w,t,c=teal){
 const k=Math.round(w/.627)
 f.box(0,.127+t/2,.035,w+.22,t+.219,.113,parchment,M.STUCCO)
 f.box(0,.127+t/2,.104,w,t,.083,c,M.PLANK)
 if(!l)return
 for(let i=0;i<k;i++){
  const x=w*((i+.5)/k-.5)
  f.front(x,t-.417,.154,w/k-.097,.466,0x564a3e,M.GLASS)
  f.box(x,t-.415,.162,.029,.467,.038,c,M.PLANK)
  for(let j of [.534,1.081]){
   f.front(x,j,.154,w/k-.136,.474,barn,M.PLANK)
   f.front(x,j,.16,w/k-.173,.44,tint(c,.926),M.PLANK)
  }
 }
 f.box(0,.873,.178,.023,1.361,.035,shade,M.METAL)
 for(let s of pair)f.box(.074*s,1.039,.195,.026,.21,.06,iron,M.METAL)
}
function storage(b,r,l,nav){
 const q=new Frame(b,463.659,646.154,-h+.004)
 if(nav){
  for(let c of addisonCars.slice(1))parkKip(nav,c)
  nav.rect(q,-6.945,5.944,5.775,.162)
  return
 }
 skin(q,0,-3.031,19.318,6.065,.106,2.318,plaster,M.STUCCO)
 q.box(0,2.389,-3.066,19.515,.179,6.211,0xbcac97,M.ROOF)
 for(let [u,z]of [[0,.016],[-9.634,-3.016],[9.634,-3.017]]){
  q.sub(u,z,u===0?0:u>0?-h:h).box(0,2.349,0,u===0?19.52:6.259,.273,.128,0xe5d3bc,M.METAL)
 }
 for(let i=-3;i<3;i++)carriage(q.sub((i+.5)*3.145,.054),l,2.729,2.048,i<0?0x607161:0x9d987e)
 q.flat(-.265,.143,3.412,19.646,6.983,slab,M.CONCRETE)
 pave(q.sub(-.278,4.617),3.337,8.55,.147,slab,M.CONCRETE,5)
 curbGate(q.sub(-6.988,5.943),l,5.639,1.569,post)
 if(l){
  for(let i=0;i<3;i++)cart(q.sub(-9.084,.892+i*.748,-1.288),l,[0x345038,0x383736,0x394e55][i])
  downspout(q,-9.388,.13,2.519,bronze,l)
  downspout(q,6.324,.13,2.519,bronze,l)
 }
}
function court(b,r,l,nav){
 const f=new Frame(b,478.717,667.506,-h+.013)
 if(nav){
  parkKip(nav,addisonCars[0])
  nav.rect(f,-4.738,-5.373,8.883,.161,.031)
  nav.rect(f,7.96,.154,3.878,3.715,.014)
  return
 }
 // Two-car building with a bevel at the back and a roof sloping
 // toward the west. The east wall is normal to the incoming drive.
 for(let i=0;i<4;i++){
  const a=r[4][2*i],z=r[4][2*i+1],x=r[4][(2*i+2)%8],Z=r[4][(2*i+3)%8]
  b.quad([a,.096,z],[x,.096,Z],[x,2.641+.082*(x-473),Z],[a,2.641+.082*(a-473),z],plaster,M.STUCCO)
 }
 const p=[]
 for(let j=0;j<4;j++){
  const x=r[4][2*j],z=r[4][2*j+1]
  p.push([x,2.707+.082*(x-473),z])
 }
 b.quad(...p,slab,M.ROOF)
 for(let i=0;i<4;i++)b.tube(p[i],p[(i+1)%4],.109,.109,post,M.PLANK,5)
 for(let s of pair)carriage(f.sub(s*1.512,.081),l,2.669,2.264)
 tiles(f,0,2.55,.085,6.322,.388,.428,clay,l)
 let q=new Frame(b,482.837,672.756,-h+.004)
 q.flat(-.881,.146,-.244,7.731,8.402,0xad9680,M.CONCRETE)
 q.flat(7.516,.145,-1.258,12.164,5.961,0xbbab98,M.CONCRETE)
 q.flat(13.632,.142,-2.028,6.203,10.557,slab,M.CONCRETE)
 q.flat(-7.181,.146,.791,8.367,2.661,slab,M.CONCRETE)
 q.flat(-.442,.141,-6.42,5.854,4.947,stone,M.GRASS)
 border(q.sub(1.751,6.607),l,1.286,4.918,1.125,green,pink,94807)
 border(q.sub(10.472,.518),l,3.941,1.248,1.201,moss,pink,94811)
 curbGate(f.sub(-4.738,-5.377),l,8.764,1.437,post)
 border(f.sub(-4.663,-4.73,h),l,1.073,7.171,.879,moss,pink,94827)
 if(l){
  const R=rng(90485)
  f.disk(0,2.389,.201,.068,.068,warm,M.GLOW,7)
  for(let s of pair)pots(q,1.423*s,4.736,R,l,1.007,pink)
  gardenTree(f,8.33,.687,3.342,2.004,0x819032,94817,l)
  f.flat(8.331,.149,.581,3.455,3.177,0x6c533a,M.SOIL)
  for(let j=0;j<10;j++)bush(f,R.b(6.829,9.675),.144,R.b(-.866,1.827),.494,R.b(.342,.761),green,R,1)
 }
}
export const addisonCourt={50715:northPair,50750:southPair,50748:storage,64564:court}
