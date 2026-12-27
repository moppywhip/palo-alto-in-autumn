// The Addison Avenue bungalow after the 2010–11 work. A pair of
// very long shed dormers occupy the centre of the steeper side gable.
// The white gallery is turned toward the magnolia and the front path.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {spindles,profile} from './carpentry.js'
import {course,downspout,sconce} from './woodwork.js'
import {pair,skin,pave,border,curbGate,cart} from './eastHomeParts.js'
import {highSash,overheadPanels} from './eastHomeEmma.js'
import {parkKip} from './eastHomeKipling.js'
import {chair} from './props.js'
import {bush,gardenTree,tuft} from './garden.js'

const h=pi/2,ink=0x29292b,siding=0x526c84,door=0x282c32,ivory=0xf8f2e2,blue=0x506683
const brass=0xb09363,cream=0xe9e4d4,paper=0xf3eee1,batten=0x3b4f63,shingles=0x484646
const stone=0x716962,riser=0x554f4e,black=0x232222,loam=0x634633,iron=0x40312b
const cedar=0x7b492e,apron=0xb4a290,dry=0xb7985e,green=0x616833,plum=0x942b42
const yellow=0xd2ac4d,moss=0x456334,lemon=0xa49b40,walnut=0x663732,amber=0x963e22
export const car471=[[458.504,677.334,h-.012,0,0x333639,.142]]

function sideGable(q,l){
 const f=q.sub(-5.748,-5.024,h)
 // Low clipped eaves at both sides keep the front transoms clear.
 skin(q,.024,-5.162,11.459,10.299,.096,3.492,siding,M.CLAP)
 profile(f,[[-5.381,3.477],[0,9.541],[5.331,3.477]],11.542,shingles,blue,ivory,l,M.SHAKE,M.ROOF,.217)
 for(let s of pair){
  const p=q.sub(s>0?5.84:-5.784,-5.024,-s*h)
  p.box(0,3.462,.058,10.857,.174,.118,cream,M.PLANK)
  p.box(0,3.571,.067,10.863,.085,.175,paper,M.PLANK)
  p.box(0,.257,.055,10.385,.353,.119,stone,M.STONE)
  highSash(p,l,0,7.43,1.037,.923,2,paper)
  for(let x of [-1.971,.006,1.996])highSash(p,l,x,5.097,1.166,1.387,1,paper,0x768181,.098,.488)
  for(let x of [-3.796,-1.242,1.291,3.761])highSash(p,l,x,2.309,1.362,1.516,2,paper,0x7f877f,.046,.164)
  if(l){
   for(let i=-3;i<4;i++)p.box(i*.677,6.236,.109,.111,.162,.201,cream,M.PLANK)
   for(let u of [-4.946,4.856])downspout(p,u,.066,3.438,ivory,l,.211)
   course(p,0,.024,10.181,.411,3.441,blue,l,.159,.017)
  }
 }
}
function dormer(f,l,street){
 const H=street?6.131:5.951,span=street?8.458:8.721,width=span+.512
 const Z=street?4.558:4.854,top=street?8.476:8.421
 skin(f,0,-.631,span,1.261,3.388,H,blue,M.SHAKE)
 for(let s of pair){
  const p=f.sub(s*(span/2+.014),0,-s*h)
  p.b.quad(p.p(0,H,0),p.p(s*(Z-.892),top,0),p.p(s*(Z-.892),top-.209,0),p.p(0,3.726,0),blue,M.SHAKE)
  p.beam([-.361*s,H-.101,0],[s*(Z-.786),top-.056,0],.176,.119,cream,M.PLANK)
  p.box(.028,4.926,.043,.066,2.121,.084,siding,M.PLANK)
 }
 f.beam([0,H+.009,.462],[0,top+.041,-Z+.743],.164,width+.164,shingles,M.ROOF)
 f.box(0,H-.138,.409,width+.214,.182,.156,paper,M.PLANK)
 f.box(0,H-.177,.154,width,.095,.547,ivory,M.PLANK)
 if(l)for(let j=-7;j<=7;j++)f.box(j*.572,H-.193,.124,.085,.152,.52,cream,M.PLANK)
 for(let x of [-2.722,.012,2.809]){
  const w=x>.1?1.539:1.628
  highSash(f,l,x,H-1.038,w,1.506,2,paper,0x868b8d,-.021,x<0?.833:x>.1?.456:.153)
  f.box(x,H-1.861,.089,w+.347,.109,.179,ivory,M.PLANK)
  f.box(x,H-.223,.066,w+.302,.133,.146,paper,M.PLANK)
 }
}
function transom(f,l,x){
 const q=f.sub(x,.028)
 q.box(0,2.327,.036,1.905,2.017,.117,paper,M.PLANK)
 q.front(0,2.327,.114,1.644,1.822,0x767b79,M.WINDOW,[0,0,1,1])
 q.box(0,2.816,.139,1.713,.104,.069,paper,M.PLANK)
 q.front(0,3.059,.14,1.644,.364,0xb68e64,M.BLINDS,[0,0,1,.509])
 if(l){
  q.front(0,2.466,.128,1.584,.514,0xcdc1ae,M.BLINDS,[0,0,1,.28])
  q.box(0,2.199,.146,1.603,.028,.047,cream,M.PLANK)
  for(let s of pair)q.box(s*.814,2.329,.125,.048,1.879,.081,cream,M.PLANK)
  q.box(0,1.325,.086,2.057,.072,.236,paper,M.PLANK)
 }
}
function arrival(f,l){
 for(let x of [-3.013,3.018])transom(f,l,x)
 for(let s of pair)highSash(f,l,s*4.754,2.347,.961,1.927,1,paper,0x7a8581,.012,s<0?.57:.397)
 highSash(f,l,-.134,2.55,1.158,1.044,1,paper,0x697576,.35,.812)
 highSash(f,l,1.35,2.261,.863,1.671,1,paper,0x6c807b,.015,.511)
 let doorFrame=f.sub(-1.307,.046)
 doorFrame.box(0,2.246,.029,1.162,2.183,.132,cream,M.PLANK)
 doorFrame.box(0,2.21,.103,.943,2.048,.071,door,M.PLANK)
 if(l){
  sign(f,-2.173,2.599,.119,.354,.151,'471',brass,'Fraunces',551,1)
  doorFrame.box(0,2.581,.147,.639,.864,.037,ink,M.METAL)
  doorFrame.front(0,2.581,.172,.562,.779,0x363e42,M.GLASS)
  doorFrame.ball(.353,2.113,.179,.044,brass,M.METAL)
  for(let s of pair){
   doorFrame.box(s*.191,1.736,.149,.342,.616,.041,tint(door,1.148),M.PLANK)
   doorFrame.box(s*.191,1.736,.172,.279,.53,.018,tint(door,.84),M.PLANK)
  }
 }
 f.box(0,.225,.021,11.376,.352,.137,stone,M.STONE)
 if(l)for(let s of pair)course(f,s*4.346,.008,2.783,.413,3.452,siding,l,.148,.013)
}
function gallery(f,l){
 const x0=.153
 f.box(x0,.611,1.104,6.352,1.192,2.224,siding,M.CLAP)
 f.box(x0,1.215,1.126,6.465,.073,2.252,riser,M.PLANK)
 f.box(x0,3.537,1.159,6.657,.122,2.396,cream,M.PLANK)
 f.box(x0,3.625,1.109,6.688,.067,2.461,stone,M.PLANK)
 f.box(x0,3.438,1.978,6.557,.175,.294,ivory,M.PLANK)
 f.box(x0,3.534,2.335,6.766,.158,.111,paper,M.PLANK)
 for(let s of pair){
  const x=x0+s*3.028
  f.box(x,1.52,1.009,.227,.837,2.033,siding,M.CLAP)
  f.box(x,1.937,1.001,.301,.079,2.093,ivory,M.PLANK)
  f.box(x0+2.334*s,1.007,2.019,1.661,1.787,.291,blue,M.CLAP)
  f.box(x0+2.337*s,1.934,2.062,1.732,.081,.379,ivory,M.PLANK)
  f.box(x,.589,2.048,.582,1.082,.583,cream,M.STONE)
  f.box(x,1.49,2.081,.539,.847,.543,blue,M.CLAP)
  f.box(x,1.935,2.074,.585,.099,.602,paper,M.PLANK)
  if(l)course(f,x0+2.314*s,2.178,1.572,.172,1.898,blue,l,.138,.018)
  for(let u of [1.626,3.011]){
   const x=x0+u*s
   f.pole(x,2.029,1.961,1.414,.105,paper,M.PLANK,.087,l?10:6)
   f.box(x,2.013,2.034,.251,.057,.246,brass,M.PLANK)
   f.box(x,3.364,2.034,.224,.063,.235,brass,M.PLANK)
   f.box(x,3.716,2.033,.211,.098,.206,cream,M.PLANK)
   if(l){
    f.pole(x,2.037,3.287,.068,.105,cream,M.PLANK,.127,9)
    f.box(x,2.081,2.025,.224,.059,.226,cream,M.PLANK)
   }
  }
  if(l){
   spindles(f.sub(x,1.014,-s*h),0,0,3.667,1.928,.977,paper,l,false)
   for(let j=0;j<4;j++)f.box(x,3.416,.189+.491*j,.119,.179,.254,paper,M.PLANK)
  }
 }
 if(l){
  const posts=[-3.036,-1.325,.257,1.576,3.036]
  for(let [j,u]of posts.entries()){
   let x=x0+u
   f.box(x,4.175,2.024,.143,1.017,.146,ivory,M.PLANK)
   f.box(x,4.707,2.023,.171,.071,.183,ivory,M.PLANK)
   f.box(x,4.763,2.026,.186,.048,.191,shingles,M.METAL)
   if(j>0)spindles(f,x0+(u+posts[j-1])/2,2.016,3.641,u-posts[j-1]-.077,.993,ivory,l,false)
  }
  f.pole(-.499,1.189,3.369,.076,.127,ink,M.METAL,.148,8)
  f.pole(-.499,1.189,3.311,.059,.093,0xe8d6b8,M.LIT,.127,8)
  const q=f.sub(.312,.807,0,1.26)
  q.pole(0,0,.639,.038,.377,ink,M.METAL,.376,14)
  for(let s of pair){
   q.beam([s*.246,.045,.091],[-s*.246,.652,-.011],.026,.026,black,M.METAL)
   chair(q.sub(.725*s,0,s*1.112),l,iron,black)
  }
 }
}
function broadSteps(f,l){
 const W=3.072,T=1.249,R=(T-.15)/6
 for(let j=0;j<6;j++){
  const y=T-j*R,z=.271*j
  f.box(0,.5*y,z,W,y,.289,riser,M.CONCRETE)
  f.box(0,y-.031,z+.021,W+.058,.063,.323,stone,M.STONE)
  if(l)for(let k=-3;k<=3;k++)f.flat(k*.376,y+.002,z+.014,.009,.298,ink,M.STONE)
 }
 for(let s of pair){
  f.pipe([s*1.371,1.923,-.122],[s*1.371,.932,1.481],.025,ivory,M.METAL,.026,6)
  f.pole(s*1.371,1.478,.13,.829,.025,ivory,M.METAL,.025,7)
 }
}
function rearWing(f,l){
 const q=f.sub(2.215,-11.075,pi)
 skin(q,.004,-.337,4.752,1.694,.096,3.415,blue,M.CLAP)
 q.beam([0,3.624,-1.643],[0,3.283,.819],.143,5.024,shingles,M.ROOF)
 q.box(0,3.243,.811,5.041,.104,.106,paper,M.PLANK)
 for(let x of [-1.388,.521])highSash(q,l,x,1.835,1.366,1.29,2,paper)
 const p=f.sub(-2.609,-10.34,pi)
 highSash(p,l,-1.247,2.203,1.255,1.469,2,paper)
 p.box(1.037,1.658,.062,1.257,2.213,.158,paper,M.PLANK)
 p.box(1.037,1.613,.169,.994,2.078,.083,batten,M.PLANK)
 sconce(p,.13,2.073,.177,l)
}


function centerline(t){
 const a=1-t
 return [.138-12.774*t*t*a-5.748*t*t*t,3.42*a*a*a+15.432*t*a*a+19.411*t*t*a+9.988*t*t*t]
}
function bend(f,l){
 const p=(t,s)=>{
  const [x,z]=centerline(t),[X,Z]=centerline(t+.001)
  const k=(1.188-.342*t)*s/Math.hypot(x-X,z-Z)
  return [x+(Z-z)*k,.157,z+(x-X)*k]
 }
 const N=l===2?18:8
 for(let i=0;i<N;i++){
  const d=i/N,v=(i+1)/N,u=v-(i%5===4?.004:.00002)
  const a=p(d,-1),b=p(d,1),c=p(u,1),g=p(u,-1)
  f.b.quad(f.p(...a),f.p(...b),f.p(...c),f.p(...g),0xc0aa95,M.CONCRETE)
  if(l){
   f.beam(a,g,.019,.061,cedar,M.BRICK)
   f.beam(b,c,.019,.061,cedar,M.BRICK)
  }
 }
}
function garden471(q,l){
 const f=q.sub(.037,.178),R=rng(47115)
 q.flat(.821,.122,5.004,12.227,10.149,loam,M.SOIL)
 pave(q.sub(-7.087,-20.634),2.621,30.941,.143,apron,M.CONCRETE,13)
 q.flat(-3.407,.14,-15.41,5.509,8.967,apron,M.CONCRETE)
 bend(q,l)
 border(f.sub(-4.211,.553),l,2.092,1.239,1.231,green,0,47120,true)
 border(f.sub(4.415,1.621),l,2.938,1.354,.577,moss,0,47122)
 border(f.sub(3.613,8.811),l,4.009,1.751,.955,plum,0,47128)
 const fence=q.sub(-7.11,-8.932)
 curbGate(fence,l,2.603,1.597,0x4b3a31)
 if(l){
  gardenTree(f,-4.263,3.343,3.497,1.066,plum,47111,l,0xa34462,true)
  gardenTree(f,3.587,5.669,4.948,1.822,lemon,47112,l)
  bush(f,-1.768,.131,8.559,.81,.727,dry,R,l)
  for(let i=0;i<36;i++)tuft(f,R.b(-.877,5.431),.128,R.b(6.799,8.633),R.b(.189,.471),R.b(.214,.872),R.pick([green,lemon,dry,moss]),R)
  for(let i=0;i<23;i++)tuft(f,R.b(1.994,5.683),.13,R.b(2.467,5.221),.461,R.b(.354,.739),moss,R)
  for(let i=0;i<13;i++)tuft(f,R.b(-5.237,-2.347),.127,R.b(1.614,3.565),.371,R.b(.214,.652),R.pick([green,moss,dry]),R)
  for(let j=0;j<5;j++)tuft(f,2.845,.13,4.242,.512,R.b(.653,1.064),R.pick([amber,walnut,plum]),R)
  for(let j=0;j<8;j++)bush(f,R.b(2.126,5.723),.142,R.b(2.113,4.822),R.b(.246,.447),R.b(.213,.492),green,R,1,ivory)
  for(let j=0;j<6;j++)bush(f,R.b(-4.637,-2.119),.136,R.b(1.646,3.527),R.b(.218,.391),R.b(.219,.366),R.pick([green,moss,0x6b7637]),R,1)
  for(let j=0;j<12;j++)tuft(f,R.b(-2.642,.173),.132,R.b(7.472,9.593),.572,R.b(.271,.704),R.pick([lemon,dry,moss]),R)
  const p=f.sub(-5.526,2.465,.036)
  p.box(0,.639,0,.101,1.067,.099,cedar,M.PLANK)
  p.box(0,1.199,.046,.359,.189,.483,0x393530,M.METAL)
  p.pipe([0,1.234,-.167],[0,1.234,.256],.153,ink,M.METAL,.155,10)
  p.box(.185,1.279,.081,.016,.201,.023,plum,M.METAL)
  p.box(.185,1.38,.123,.016,.061,.098,plum,M.METAL)
  for(let s of pair)cart(f.sub(-7.672,-9.99+s*.388,-.898),l,s>0?0x365049:0x3d4b62)
 }
}
function blueBungalow(b,r,l,nav){
 const q=new Frame(b,465.655,684.177,.003)
 if(nav){
  parkKip(nav,car471[0])
  nav.rect(q,.186,2.929,3.201,1.661,.087)
  nav.rect(q,-7.092,-8.941,2.61,.173,.056)
  nav.post(q,-5.478,2.603,.143)
  return
 }
 sideGable(q,l)
 dormer(q.sub(0,-.474),l,true)
 dormer(q.sub(0,-9.826,pi),l,false)
 arrival(q,l)
 gallery(q,l)
 broadSteps(q.sub(.139,2.155),l)
 rearWing(q,l)
 garden471(q,l)
}
function workroom(f,l,w,d,p,t,garage){
 const c=garage?batten:siding
 skin(f,0,-d*.5,w,d,.113,p,c,M.CLAP)
 profile(f,[[-w/2-.184,p],[0,t],[w/2+.184,p]],d,shingles,c,paper,l,M.SHAKE,M.ROOF,.231)
 if(garage){
  overheadPanels(f,l,5.061,2.127,cream,true,6)
  for(let s of pair)sconce(f,s*2.859,2.037,.127,l)
  f.flat(0,.137,4.891,6.687,9.713,apron,M.CONCRETE)
 }else{
  for(let x of [-2.228,-.663,1.009])highSash(f,l,x,1.396,1.331,1.346,1,cream,0x918e81,.11,.371)
  f.box(2.501,1.182,.073,1.071,2.086,.131,paper,M.PLANK)
  f.box(2.501,1.17,.122,.895,2.033,.119,blue,M.PLANK)
  f.front(2.501,1.588,.198,.629,.697,0x949084,M.WINDOW)
 }
 const west=f.sub(-w/2,-d*.5,h)
 for(let s of pair)highSash(west,l,s*2.119,1.428,1.579,1.026,2,paper)
 if(l)for(let x of [-.201,0,.201])f.box(x,t-.393,.054,.043,.199,.058,paper,M.PLANK)
}
function garage471(b,r,l,nav){if(!nav)workroom(new Frame(b,461.239,663.687,.021),l,6.749,7.312,2.489,3.746,true)}
function studio471(b,r,l,nav){if(!nav)workroom(new Frame(b,468.841,671.611,-.064),l,7.042,7.376,2.425,3.676,false)}
export const addisonBungalow={50749:blueBungalow,50747:garage471,64563:studio471}

