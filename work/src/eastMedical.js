// 511 Byron and 680 University. Original mid-century buildings, not the
// redevelopment proposal. Window groups, balcony and porch dimensions
// are estimates from the public building surveys and visible elevations.
import {Frame,unit} from './mesh.js'
import {M,pi,round,rng,tint,ceil,min} from './palette.js'
import {pane,paper,silver,iron} from './millwork.js'
import {sign} from './atlas.js'
import {bush,tuft,pots,greens,gardenTree} from './garden.js'
import {side,sides} from './eastMasonry.js'
import {timberDoor,hipped,paving} from './eastHeritage.js'

const clay=0xaa9984,latte=0xb8a58d,trim=0xece8d7,concrete=0x9a9286
const bronze=0x58483b,wood=0x76513f,olive=0x746e5c
const dental=b=>new Frame(b,784.115,17.077,pi+.001)
const primary=b=>new Frame(b,777.996,28.541,pi/2+.002)
function awningSash(f,l,x,y,w,n,h=1.161,shade=.223){
 // Broad wood frames and square single-light awning sashes.
 const R=rng(x+f.z+.73),glass=[0x827769,0x7e776b,0x897969]
 const p=f.sub(x,.003),d=w/n
 p.front(0,y+h/2,.006,w+.091,h+.102,0x61594e)
 for(let i=0;i<n;i++){
  let u=(i+.5)*d-w*.5,D=min(.981,shade*R.b(.771,1.21))
  p.front(u,y+h/2,.009,d-.07,h-.055,R.pick(glass),M.WINDOW,[0,0,1,1])
  if(l&&D>.073){
   p.front(u,y+h-D*h/2,.018,d-.099,D*h,0xc4b597,M.FABRIC)
   if(l===2)for(let j=0;j<D*h-.034;j+=.069)p.front(u,y+h-.046-j,.021,d-.101,.008,0x817864)
  }
 }
 p.box(0,y-.062,.077,w+.181,.127,.171,tint(trim,.91),M.PLANK)
 p.box(0,y+h+.061,.047,w+.119,.132,.128,trim,M.PLANK)
 if(l)for(let i=0;i<=n;i++){
  let u=w*(i/n-.5)
  p.box(u,y+h/2,.045,.096,h+.098,.141,trim,M.PLANK)
  p.box(u,y+h/2,.114,.034,h,.022,tint(trim,.876),M.PLANK)
 }
}
function universitySide(f,l){
 f.front(0,1.559,0,12.136,3.114,clay,M.STUCCO)
 awningSash(f,l,-2.353,.746,1.773,2,1.754,.28)
 for(let i=0;i<=4;i++){
  let u=-4.524+i*1.089
  f.box(u,3.087,.122,.122,5.83,.213,latte,M.STUCCO)
 }
 f.box(-2.353,3.77,.114,4.571,.126,.317,latte,M.STUCCO)
 awningSash(f,l,3.077,1.006,4.101,4,1.204,.82)
 f.front(-1.607,4.581,0,8.926,3.014,clay,M.STUCCO)
 awningSash(f,l,-2.399,4.232,4.323,4,1.241,.076)
 f.box(-2.391,4.061,.093,4.551,.103,.28,tint(latte,.926),M.STONE)
 f.pole(-.219,.097,.144,5.827,.052,latte,M.METAL,.055,8)
 // The parapet wraps the open corner at the upper level.
 const u=f.sub(4.371,0)
 u.box(0,3.088,-1.242,3.528,.182,4.753,concrete,M.CONCRETE)
 u.box(-1.231,3.427,1.067,6.027,1.126,.231,latte,M.STUCCO)
 u.box(-1.239,4.017,1.072,6.164,.074,.294,bronze,M.METAL)
 u.box(1.712,3.437,-5.127,.209,1.108,12.584,latte,M.STUCCO)
 u.box(1.716,4.014,-5.127,.271,.081,12.654,bronze,M.METAL)
 u.box(-4.179,3.435,.51,.144,1.105,1.122,latte,M.STUCCO)
 u.box(-4.178,4.007,.531,.18,.082,1.188,bronze,M.METAL)
 u.box(-1.484,4.732,-5.672,.141,3.088,11.446,clay,M.STUCCO)
 u.box(.099,4.75,-11.313,3.277,3.167,.239,clay,M.STUCCO)
 u.box(.001,3.089,-7.28,3.467,.226,8.342,concrete,M.CONCRETE)
 u.pole(1.619,.966,4.023,2.109,.057,olive,M.METAL,.057,7)
 if(l){
  const R=rng(511.004)
  for(let i of [-1,0,1])pots(u,i*.731,.39,R,l,.937,i?0xf0d7b3:0)
 }
}
function overhead(f,l,h,d,w,cloth){
 const t=h+.517
 f.b.quad(f.p(-w/2,h,d),f.p(w/2,h,d),f.p(w/2,t,0),f.p(-w/2,t,0),cloth,M.FABRIC,unit(-f.v*.517,d,f.u*.517))
 f.box(0,h-.079,d,w+.053,.145,.068,tint(cloth,.863),M.PLANK)
 for(let s of sides){
  f.b.tri(f.p(s*w/2,h,d),f.p(s*w/2,h,0),f.p(s*w/2,t,0),cloth,M.FABRIC)
  f.box(s*(w/2-.115),(h+3.131)/2,d-.19,.091,h-3.131,.127,bronze,M.METAL)
  f.beam([s*w/2,h,d],[s*w/2,t,0],.089,.077,bronze,M.METAL)
 }
 if(l)for(let i=1;i<7;i++)f.box(0,h+.517*i/7+.008,d*(1-i/7),w,.013,.046,tint(cloth,1.083),M.METAL)
}
function west511(f,l){
 // The main entrance addresses Byron. Access ramp alongside the stair.
 const R=rng(511.247)
 f.front(.496,1.569,0,23.906,3.114,clay,M.STUCCO)
 f.front(6.252,4.568,0,12.407,3.077,clay,M.STUCCO)
 awningSash(f,l,-9.851,1.389,1.833,2,.91,.403)
 awningSash(f,l,-5.721,.932,3.964,3,1.421,.44)
 for(let j of [0,1])awningSash(f,l,7.014,1.087+j*3.119,9.872,9,1.33,.297)
 // Open west porch over the five windows and glazed entrance.
 const upper=f.sub(-5.67,-3.083)
 awningSash(upper,l,-.24,4.212,7.132,7,1.311,.204)
 timberDoor(upper.sub(4.392,.066),l,1.12,3.281,5.693,0x82644a,trim,'',.803)
 for(let j=0;j<=6;j++){
  let x=-11.214+j*1.869
  f.box(x,4.921,-.362,.128,2.074,.164,olive,M.PLANK)
  f.box(x,5.967,-1.696,.153,.171,3.076,wood,M.PLANK)
  f.beam([x,5.517,-.374],[x,5.977,-.936],.117,.121,wood,M.PLANK)
  if(j%2===0)f.box(j===6?-2.256:x,1.574,.675,.143,2.876,.152,trim,M.PLANK)
 }
 const canopy=f.sub(-5.658,-2.945)
 overhead(canopy,l,5.565,2.791,11.258,0xb28e75)
 f.box(-5.657,3.055,.217,11.959,.208,1.598,latte,M.STUCCO)
 f.box(-5.672,3.172,.328,12.03,.091,1.546,olive,M.METAL)
 const wing=f.sub(6.296,0)
 overhead(wing,l,5.213,.975,11.797,0x997761)
 wing.box(0,3.022,.422,12.364,.271,1.073,latte,M.STUCCO)
 wing.box(0,3.179,.448,12.465,.1,1.043,olive,M.METAL)
 for(let s of sides)pane(f,.057+s*1.745,2.218,.444,2.861,2,silver,23,l,.048,2.454,.063,0x857765)
 pane(f,.057,1.292,2.532,2.862,1,silver,23,l,.051,0,.067,0x635e51)
 pane(f,.057,1.283,.474,2.514,1,silver,23,l,.149,0,.081,0x695748)
 f.pole(.521,.317,1.263,.487,.022,silver,M.CHROME,.022,7)
 sign(f,.087,2.686,.181,.644,.152,'511',paper,'Sans',597,4)
 // University-facing wood sign on two painted uprights.
 const marker=f.sub(-13.52,1.686,.932)
 for(let s of sides)marker.box(s*.694,.793,-.093,.097,1.371,.094,bronze,M.PLANK)
 marker.box(0,1.124,0,1.811,.718,.124,0x6f6454,M.PLANK)
 marker.box(0,1.124,.062,1.734,.646,.04,0xd8c5a3,M.STONE)
 sign(marker,0,1.247,.089,1.405,.179,'PALO ALTO',0x534639,'Fraunces',626,3)
 sign(marker,0,.989,.089,1.493,.143,'DENTAL GROUP',0x534639,'Fraunces',626,2)
 f.box(0,.276,.711,4.894,.419,1.458,0x9b9080,M.AGGREGATE)
 f.box(0,.194,1.676,2.482,.211,.531,0xbaaf9c,M.AGGREGATE)
 for(let s of sides){
  f.pipe([s*1.186,1.348,.322],[s*1.186,1.346,1.286],.033,olive,M.METAL)
  f.pipe([s*1.186,1.346,1.286],[s*1.186,.967,2.166],.033,olive,M.METAL)
  for(let z of [.319,2.17])f.pole(s*1.186,z,.151,z>1?.816:1.193,.029,olive,M.METAL,.029,6)
 }
 f.beam([2.089,.362,.707],[7.032,.086,.707],.153,1.28,0xc0b3a3,M.PEBBLE)
 for(let z of [.141,1.289]){
  f.pipe([2.337,1.351,z],[7.017,1.025,z],.031,olive,M.METAL)
  for(let j=0;j<4;j++)f.pole(2.332+j*1.56,z,.135,1.217-j*.108,.036,olive,M.METAL,.03,6)
 }
 for(let x of [-10.109,3.014,11.754])f.pole(x,.057,.147,5.993,.047,olive,M.METAL,.049,6)
 if(l){
  // Vine mass shades the first corner under the open balcony.
  for(let j=0;j<8;j++)for(let k=0;k<3;k++){
   const x=-10.847+j*.865,y=.245+k*1.021
   bush(f,x,y,.071,.793,1.332,R.pick([0x734139,0x9b533d,0x75543a,0x795f35]),R,l,k===0&&j%3===0?0xea9d66:0)
  }
 }
}
function parkingSide(f,l){
 f.front(0,3.031,0,23.964,6.141,clay,M.STUCCO)
 for(let y of [1.063,4.207])for(let [u,n] of [[-9.974,2],[-6.407,2],[-1.68,3],[2.517,2],[9.637,3]])awningSash(f,l,u,y,n*1.037,n,1.216,y>3?.164:.809)
 timberDoor(f.sub(4.714,.051),l,1.137,3.244,5.614,wood,trim)
 f.box(5.481,3.096,.637,2.616,.206,1.302,latte,M.CONCRETE)
 f.box(5.506,3.691,1.252,2.652,1.091,.166,clay,M.STUCCO)
 f.box(5.502,4.253,1.251,2.726,.074,.208,bronze,M.METAL)
 // Exterior stair from the parking court.
 for(let i=0;i<18;i++){
  let x=6.913+i*.231,t=3.168-i*.167
  f.box(x,t*.5,.609,.231,t,1.226,tint(concrete,i%2?.973:1),M.CONCRETE)
  f.box(x,t,.609,.244,.066,1.24,0xbcb29e,M.STONE)
 }
 f.beam([6.775,3.625,1.21],[11.099,.661,1.21],.89,.163,clay,M.STUCCO)
 f.beam([6.741,4.238,1.236],[11.183,1.139,1.236],.088,.184,bronze,M.METAL)
 for(let i=0;i<5;i++)f.pole(6.811+i*1.058,1.237,.142,4.057-i*.747,.043,bronze,M.METAL,.043,6)
}
function terrace511(b,l){
 const f=dental(b),R=rng(511.718)
 f.flat(-.033,.143,2.941,14.257,5.924,0xa67558,M.BRICKWALK)
 for(let [u,z,w,d] of [[3.853,5.203,5.856,1.183],[-3.741,5.201,5.944,1.177],[3.06,.759,5.157,1.279],[-3.843,.773,4.013,1.327]]){
  const q=f.sub(u,z)
  q.box(0,.411,0,w,.561,d,concrete,M.CONCRETE)
  q.box(0,.682,0,w+.083,.067,d+.069,0xc0b6a2,M.STONE)
  q.box(0,.719,0,w-.163,.051,d-.176,0x5b3926,M.SOIL)
  if(l){
   const n=round(w/.695)
   for(let j=0;j<n;j++){
    const x=w*((j+.5)/n-.5)
    bush(q,x,.73,.031,.593,R.b(.432,.811),R.pick(greens),R,l,j===3?0xd3927e:0)
    tuft(q,x+.092,.74,.082,.721,.521,R.pick(greens),R)
   }
  }
  // Redwood plank seats on the inner edge of the planters.
  let tx=z>2?-.735:.709
  for(let j=0;j<4;j++)q.box(0,.605,tx+(j-1.5)*.115,w*.74,.073,.103,tint(wood,1+j*.035),M.PLANK)
  for(let s of sides)q.box(s*w*.292,.366,tx,.148,.446,.383,concrete,M.CONCRETE)
 }
 if(l)for(let s of sides){
  let q=f.sub(s*4.631,5.239,0,.594)
  gardenTree(q,0,0,2.961,1.31,s>0?0x904f38:0xa66f37,66+s,l)
 }
}
export function byronDental(b,r,l){
 const f=dental(b)
 universitySide(f,l)
 west511(primary(b),l)
 parkingSide(f.sub(-6.049,-11.961,pi/2),l)
 const back=f.sub(-.035,-23.919,pi)
 back.front(0,3.031,0,12.119,6.128,clay,M.STUCCO)
 for(let y of [1.087,4.198])for(let x of [-3.931,3.942])awningSash(back,l,x,y,2.317,2,1.2,.248)
 timberDoor(back.sub(.181,.021),l,1.059,.231,2.527,bronze,trim)
 // The overhang is flat with an undecorated painted soffit.
 f.box(0,6.112,-11.927,13.671,.226,25.448,latte,M.STUCCO)
 f.box(0,6.254,-11.911,13.723,.109,25.521,olive,M.METAL)
 f.flat(0,6.313,-11.917,13.469,25.213,0x978e7d,M.GRAVEL)
 f.box(1.336,6.573,-9.846,2.739,.569,2.211,olive,M.METAL)
 f.box(1.336,6.856,-9.846,2.953,.078,2.406,0xb1aa9b,M.METAL)
 terrace511(b,l)
}
export function dentalWalls(g){
 const f=dental(null),q=primary(null)
 g.rect(q,0,.918,4.966,1.852,.125)
 g.rect(q.sub(-13.52,1.686,.932),0,0,1.834,.201,.104)
 for(let j=0;j<=6;j+=2)g.post(q,j===6?-2.256:-11.214+j*1.869,.676,.117)
 g.rect(q,4.715,.723,4.823,1.321,.119)
 g.rect(f,-6.711,-4.288,1.434,7.288,.136)
 for(let [u,z,w,d] of [[3.853,4.973,5.856,1.711],[-3.741,4.973,5.944,1.711],[3.06,1.091,5.157,1.877],[-3.843,1.091,4.013,1.877]])g.rect(f,u,z,w,d,.091)
}


const rock=0x96785a,stone=0xb69771,warm=0xb9a88a,steel=0x433f37
const shingle=0x756758,coffee=0x5b4938,shutters=0x71553d
const university=b=>new Frame(b,825.601,14.218,pi-.003)
const middlefield=b=>new Frame(b,842.085,26.086,-pi/2-.003)
function steelWindow(f,l,x,b,t,w,n=3,blind=.57,screen=false){
 const c=0x948b73,h=t-b
 f.front(x,(b+t)/2,.012,w+.123,h+.118,0x4c4134)
 pane(f,x,w,b,t,n,steel,23,l,.023,t-.353,.04,c)
 let d=min(h-.081,h*blind)
 if(l){
  f.front(x,t-d/2,.044,w-.052,d,0xbcae99,M.FABRIC)
  f.box(x,t-d,.056,w-.093,.063,.041,tint(warm,.943),M.PLANK)
  if(l===2)for(let j=0;j<d-.025;j+=.079)f.front(x,t-j-.031,.049,w-.092,.009,0x817c69)
  f.box(x,b-.079,.09,w+.214,.122,.206,0xa6886a,M.STONE)
  for(let s of sides)f.box(x+s*(w/2+.054),(b+t)/2,.055,.079,h+.123,.113,steel,M.METAL)
 }
 if(l===2&&screen){
  for(let i=1;i<18;i++)f.box(x+w*(i/18-.5),(b+t)/2,.101,.018,h,.017,0x817764,M.METAL)
  for(let i=1;i<15;i++)f.box(x,b+h*i/15,.102,w,.017,.016,0x817764,M.METAL)
 }
}
function louver(f,l,x,w,b=.151){
 f.box(x,b+.338,.037,w,.684,.137,shutters,M.PLANK)
 if(l)for(let j=0;j<9;j++)f.box(x,b+.041+j*.076,.114,w-.071,.047,.053,tint(wood,1.076),M.PLANK)
}
function ledge(f,l,w,h,d,c=rock){
 f.box(0,h/2,0,w,h,d,c,M.SPLITFACE)
 f.box(0,h+.033,0,w+.049,.087,d+.049,stone,M.STONE)
 if(l<2)return
 const R=rng(w*h+d)
 let n=ceil(h/.152)
 for(let j=0;j<n;j++){
  let y=h*(j+.5)/n,a=-w/2
  while(a<w*.5-.084){
   let b=min(w*.5,a+R.b(.318,.724))
   f.box((a+b)/2,y,d/2,b-a-.014,h/n-.018,R.b(.029,.062),tint(c,R.b(.712,1.184)),M.STONE,29)
   a=b
  }
 }
}
function bed680(f,l,w,seed){
 const R=rng(seed)
 ledge(f,l,w,.589,.777)
 f.flat(0,.669,0,w-.147,.612,0x634432,M.SOIL)
 if(!l)return
 let n=round(w/.729)
 for(let j=0;j<n;j++){
  let x=w*((j+.5)/n-.5)
  bush(f,x,.636,.074,R.b(.58,.873),R.b(.776,1.448),R.pick([0x385236,0x435c32,0x556933,0x4d6139]),R,l,j%3===0?0xd19c96:0)
  if(j%2===0)bush(f,x+.146,1.276,.05,.683,.899,0x43532e,R,l,seed%2===1?0xd6b6a8:0)
 }
}
function timberSoffit(f,l,w,y,depth=1.161){
 f.box(w/2,y-.18,depth*.51,w+.037,.176,depth+.092,coffee,M.PLANK)
 f.box(w/2,y-.054,depth,w+.049,.339,.183,shingle,M.PLANK)
 if(l)for(let j=0;j<5;j++)f.box(w/2,y-.285,j*depth/5+.092,w+.004,.051,depth*.173,tint(wood,.88+(j%2)*.073),M.PLANK,31)
}
function portal680(f,l){
 // Stone returns flank the wood door. Tall steel windows sit above wood
 // louvers on both sides. The eastern panel keeps the small grid.
 for(let s of sides){
  const q=f.sub(s*2.218,.013)
  steelWindow(q,l,0,.808,2.674,2.188,2,s===1?.928:.113,s<0)
  louver(q,l,0,2.253)
  ledge(f.sub(s*.974,.147),l,.338,2.969,.418,0xb59472)
 }
 const p=f.sub(0,.043)
 timberDoor(p,l,1.269,.18,2.529,0x4b392a,steel,'680',.09)
 p.box(0,2.679,.022,1.434,.282,.134,tint(shingle,.788),M.PLANK)
 p.box(0,1.771,.131,.547,.279,.041,0xcebd9c,M.STONE)
 sign(p,0,1.803,.158,.471,.082,'LIPSON',0x524633,'Sans',593,2)
 sign(p,0,1.714,.158,.502,.059,'PERIODONTICS',0x524633,'Sans',616,2)
 p.box(0,2.837,.429,.353,.101,.307,0xeee2b7,M.GLOW)
 if(l)for(let i=0;i<4;i++)p.box(0,2.571+i*.068,.126,1.464,.041,.067,wood,M.PLANK)
}
function flagstones(f,w,d,seed){
 const R=rng(seed)
 f.flat(0,.149,d/2,w,d,0x908576,M.CONCRETE)
 let m=ceil(d/.632),n=ceil(w/.632)
 for(let j=0;j<m;j++){
  let x=-w*.5
  while(x<w*.5-.053){
   const X=min(w*.5,x+R.b(.478,.846))
   f.flat((x+X)/2,.156,d*(j+.5)/m,X-x-.018,d/m-.022,R.pick([0xb69980,0xc1a589,0xcba688,0xd3b498,0xbe9c7f,0xb99b7e]),M.STONE)
   x=X
  }
 }
}
function front680(b,l){
 let q=university(b)
 portal680(q,l)
 const left=q.sub(-10.132,-1.386)
 for(let j=0;j<4;j++)steelWindow(left,l,(j-1.5)*2.987,.928,2.644,2.197,3,.601)
 let right=q.sub(6.868,-1.295)
 for(let s of sides)steelWindow(right,l,s*1.494,.931,2.676,2.462,3,.344)
 bed680(left.sub(0,.656),l,12.592,681)
 bed680(right.sub(0,.683),l,6.091,682)
 flagstones(q,2.353,4.324,680)
 q.flat(0,.151,.623,6.521,.924,0xbfa087,M.STONE)
 const signpost=q.sub(-4.337,1.708,.981)
 for(let s of sides)signpost.box(s*.803,.771,0,.064,1.287,.072,trim,M.PLANK)
 for(let j=0;j<4;j++){
  const y=1.324-.22*j
  signpost.box(0,y,0,1.697,.204,.107,j?0x625f52:0x797564,M.PLANK)
  signpost.box(0,y-.088,.029,1.783,.047,.124,trim,M.PLANK)
 }
 sign(signpost,0,1.342,.068,1.512,.131,'680 UNIVERSITY',paper,'Sans',563,3)
 sign(signpost,0,1.105,.068,1.51,.123,'LIPSON PERIODONTICS',paper,'Sans',569,2)
 const R=rng(680.27)
 for(let x of [-15.432,-7.671,5.149]){
  const p=q.sub(x,.137)
  if(l)for(let i=0;i<4;i++)bush(p,(i-1.5)*.716,.127,.138,.665,R.b(.642,1.183),R.pick(greens),R,l,i%2?0xce8e85:0)
 }
}
function side500(b,l){
 // The second practice entered on Middlefield. Four banks between the
 // two doors and another at the corner. A flagged path to the small one.
 const f=middlefield(b)
 for(let [x,n,w,shade] of [[-9.306,2,1.349,.449],[-7.441,2,1.376,.537],[-2.483,3,1.957,.631],[.099,3,2.3,.744],[2.946,3,2.223,.485],[8.754,2,1.981,.629]]){
  steelWindow(f,l,x,.937,2.682,w,n,shade)
 }
 for(let [x,w] of [[-8.572,3.736],[.372,7.781],[9.143,2.503]])bed680(f.sub(x,.674),l,w,x+11)
 const q=f.sub(-5.041,.021)
 timberDoor(q,l,1.362,.471,2.514,coffee,steel,'500',.32)
 pane(q,0,1.301,2.567,2.918,2,steel,23,l,.064,0,.056,0x77695b)
 for(let s of sides){
  steelWindow(q,l,s*1.055,1.021,2.513,.689,1,.32)
  louver(q,l,s*1.061,.668,.354)
 }
 q.box(0,.261,1.022,2.847,.466,1.977,concrete,M.AGGREGATE)
 for(let i=0;i<2;i++)q.box(0,.241-.074*i,2.097+i*.317,2.241,.277-.136*i,.389,concrete,M.AGGREGATE)
 for(let s of sides){
  q.pipe([s*1.021,1.379,.893],[s*1.021,1.379,1.737],.032,iron,M.METAL)
  q.pipe([s*1.021,1.379,1.737],[s*1.021,1.024,2.577],.032,iron,M.METAL)
  q.pole(s*1.021,2.581,.174,.863,.031,iron,M.METAL)
 }
 q.beam([-1.318,.396,1.631],[-5.169,.066,1.631],.149,1.181,0xb0a288,M.CONCRETE)
 for(let z of [1.091,2.211]){
  q.pipe([-1.372,1.364,z],[-5.166,1.034,z],.033,iron,M.METAL)
  for(let i=0;i<4;i++)q.pole(-1.371-i*1.26,z,.173,1.192-i*.112,.032,iron,M.METAL)
 }
 let extra=f.sub(6.031,.039)
 timberDoor(extra,l,1.165,.177,2.528,wood,steel,'',.466)
 pane(extra,0,1.301,2.526,2.842,2,steel,23,l,.055,0,.056,0x73645a)
 flagstones(extra,1.538,6.118,500)
 paving(q,2.226,3.93,2.577,0xb8ad97)
}
function top680(b,l){
 // The aerial returns separate this modest upper volume from the wider
 // perimeter hip. The upper roof and chimney remain visible from the curb.
 const q=new Frame(b,827.119,24.94,pi-.002)
 q.box(0,4.428,0,9.77,2.711,7.163,warm,M.STUCCO)
 for(let s of sides){
  let p=q.sub(0,s*3.602,s===1?0:pi)
  let r=q.sub(s*4.901,0,-s*pi/2)
  for(let i of [-1,0,1])steelWindow(p,l,i*2.94,4.196,5.412,1.969,3,.344)
  for(let i of [-1,1])steelWindow(r,l,i*1.706,4.113,5.497,2.135,3,.447)
 }
 hipped(q,11.141,8.736,5.798,6.544,l,shingle,coffee,M.ROOF,.211,.741)
 q.box(-2.943,5.435,3.867,.877,2.544,.694,0xd1b48c,M.STUCCO)
 q.box(-2.944,6.719,3.858,.925,.078,.799,stone,M.STONE)
 for(let s of sides)q.pole(-2.937+s*.16,3.878,6.711,.17,.083,bronze,M.METAL,.084,7)
}
function hips680(b,l){
 hipped(new Frame(b,828.958,22.251),28.731,15.882,3.109,4.323,l,shingle,coffee,M.ROOF,3.551,1.158)
 hipped(new Frame(b,825.608,16.694),9.822,7.581,3.104,3.898,l,shingle,coffee,M.ROOF,.487,1.101)
 hipped(new Frame(b,836.994,31.179),12.651,13.001,3.131,4.187,l,shingle,coffee,M.ROOF,1.68,1.111)
 hipped(new Frame(b,823.195,29.331),10.675,9.107,3.114,3.847,l,shingle,coffee,M.ROOF,.912,1.115)
}
export function medical680(b,r,l){
 for(let i=0;i<r[4].length/2;i++){
  let f=side(b,r,i),w=f.len
  f.front(w/2,1.565,0,w+.015,3.161,warm,M.STUCCO)
  f.box(w/2,.323,.036,w,.581,.082,tint(warm,.76),M.STUCCO)
  timberSoffit(f,l,w,3.11,i===3?1.387:1.076)
  if(i===6){
   for(let [x,w] of [[2.177,2.519],[6.733,2.307],[10.997,2.654]])steelWindow(f,l,x,1.112,2.694,w,3,.491)
   f.pole(12.957,.128,.159,2.807,.057,coffee,M.METAL,.057,7)
  }
  if(i>6&&w>2.877){
   let n=ceil(w/4.62)
   for(let j=0;j<n;j++)steelWindow(f,l,(j+.5)*w/n,.941,2.611,1.833,2,.763)
  }
 }
 front680(b,l)
 side500(b,l)
 hips680(b,l)
 top680(b,l)
}
export function medicalWalls(g){
 let f=university(null),q=middlefield(null)
 for(let [x,z,w] of [[-10.128,-.737,12.573],[6.848,-.681,6.131]])g.rect(f,x,z,w,.841,.092)
 g.rect(f.sub(-4.343,1.708,.981),0,0,1.735,.115,.072)
 for(let [x,w] of [[-8.572,3.736],[.372,7.781],[9.143,2.503]])g.rect(q,x,.672,w,.818,.121)
 g.rect(q,-5.041,1.297,2.882,2.572,.116)
 g.rect(q,-8.292,1.63,3.813,1.209,.127)
}
