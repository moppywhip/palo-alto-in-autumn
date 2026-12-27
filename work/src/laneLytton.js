import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,round,ceil,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {iron,silver,shell,pane,door} from './millwork.js'
import {tracklights,counter} from './display.js'
import {bush} from './garden.js'
import {oak,walls} from './laneDetails.js'

import {display,suspended,ribbon} from './laneGlass.js'

import {segment} from './mesh.js'

// Across from the Bryant Street Community Center. 305 cuts diagonally
// back from the intersection. The next entry is in a deep recessed bay.
const stone=0xe2d9cb,porcelain=0xe9e2d5,putty=0xc2b19d,cream=0xf1eadd,
 rose=0xb58978,russet=0x904632,umber=0x734331,copper=0xa7604b,dark=0x372c28,
 indigo=0x3f5259,sea=0x778695,teal=0x4d5d61,glassTint=0x8e9a9e,cedar=0x91503b
function keyMark(f,l){
 const black=0x342f2e
 for(let j=-1;j<=1;j++){
  let a=pi*j*.3126,x=sin(a),y=cos(a)
  f.beam([-.297*x,-.297*y,0],[.33*x,.33*y,0],.029,.031,black,M.METAL)
  f.ring(-.233*x,-.233*y,.018,.058,.059,.024,black,M.METAL,9,0,TAU)
  if(l)for(let t of [-1,1]){
   f.ring(-.279*x+t*.049*y,-.279*y-t*.049*x,.027,.044,.045,.019,black,M.METAL,9,0,TAU)
   let s=.288+.035*t
   f.beam([x*s,y*s,0],[x*s+.081*y,y*s-.081*x,0],.029,.031,black,M.METAL)
  }
 }
}
function ubsLetters(q,l){
 keyMark(q.sub(-.881,.102,0,1.309),l)
 sign(q,.307,1.307,.097,1.538,.637,'UBS',0xaf1723,'Fraunces',520,-1)
}
function woodBand(v,l,w,y,h){
 v.box(0,y,.062,w,h,.271,cedar,M.CLAP)
 v.box(0,y+h*.5,.099,w+.022,.049,.267,tint(cedar,.762),M.METAL)
 v.box(0,y-h*.5,.122,w+.052,.075,.223,dark,M.PLANK)
 if(l===2)for(let k=1;k<h/.138;k++)v.box(0,y-h*.5+k*.138,.192,w,.012,.029,0x613825,M.PLANK,17)
}
function ubs(b,r,l){
 const f=segment(b,194.47,-156.21,206.59,-168.24)
 let w=f.len
 shell(b,[51650,3,7.834,0,r[4]],0,stone,M.TRAVERTINE,['N','W','E'])
 // Continuous upper ribbon wraps the narrow return on the east.
 woodBand(f,l,w,3.765,1.371)
 woodBand(f,l,w,7.195,1.276)
 f.box(0,5.573,-.316,w,4.566,.327,umber,M.PLANK)
 ribbon(f.sub(0,.018),l,w,4.438,6.546,9,dark,0x846f65,.343)
 ribbon(f.sub(2.376,.018),l,w-4.763,.35,3.072,7,dark,0x736857,.557)
 f.box(0,.279,-.28,w,.42,.667,0x827762,M.STONE)
 let entry=f.sub(-6.252,.058)
 door(entry,0,.102,2.024,2.879,dark,l,'305',true,23)
 for(let x of [-1.64,1.587])pane(entry,x,1.198,.376,3.103,1,dark,23,l,.127,2.477)
 suspended(entry,l,4.158,3.023,1.792,dark,3,.118,.451)
 for(let x of [-1.927,1.968])entry.box(x,1.582,1.547,.187,2.883,.178,dark,M.METAL)
 let c=new Frame(b,188.365,-153.242)
 c.box(0,4.036,-1.776,12.208,7.632,3.555,stone,M.TRAVERTINE,62)
 walls(c,-6.128,6.127,.057,7.831,[[2.369,7.382,.118,2.328]],stone,M.TRAVERTINE)
 c.box(2.313,1.336,-1.011,7.359,2.479,.626,0x594e40,M.STUCCO)
 c.box(-1.317,1.153,-.242,.199,2.191,.722,putty,M.STONE)
 ribbon(c.sub(2.339,-.657),l,7.327,.165,2.338,4,dark,0x84715a,.559)
 c.box(6.019,1.198,-.187,.194,2.254,.282,dark,M.METAL)
 sign(c,-4.918,7.37,.047,1.347,.484,'305',iron,'Sans',681,3)
 ubsLetters(c.sub(-4.424,.061,0,2.293),l)
 c.box(0,7.863,.013,12.264,.088,.097,putty,M.METAL)
 c.box(0,4.868,.013,12.181,.023,.026,0x97897b,M.STONE)
 let side=new Frame(b,182.276,-167.021,pi/2)
 side.box(0,4.013,-.207,27.492,7.633,.419,stone,M.TRAVERTINE)
 side.box(-6.417,4.182,.143,7.913,7.615,.826,stone,M.TRAVERTINE)
 side.box(1.166,3.771,.417,8.484,7.282,.773,stone,M.TRAVERTINE)
 let p=side.sub(10.191,.131)
 p.box(0,5.249,.036,4.219,2.502,.128,dark,M.METAL)
 pane(p,0,3.972,4.187,6.327,2,dark,23,l,.128,5.934)
 ubsLetters(p.sub(0,.126,0,2.144),l)
 sign(p,0,7.232,.163,1.532,.492,'305',iron,'Sans',672,2)
 for(let x of [-7.731,-1.204,3.347]){
  let v=side.sub(x,.939)
  ribbon(v,l,3.8,.765,3.396,2,iron,0x948572,.633)
  ribbon(v,l,3.8,4.359,6.912,2,iron,0xa59d92,.513)
 }
 for(let x of [-5.342,3.313,9.673])side.box(x,4.351,.021,3.361,.026,.034,putty,M.STONE)
 let e=new Frame(b,209.573,-173.646,-pi/2)
 e.box(0,4.025,-.28,10.912,7.764,.606,stone,M.STONE)
 for(let i=-2;i<=2;i++)for(let y of [.89,4.528])pane(e,i*1.817,1.45,y,y+2.234,1,dark,23,l,.046,y+1.991)
 let end=f.sub(8.72,.057)
 end.box(0,4.106,-.377,.37,7.454,.786,stone,M.STONE)
 let er=f.sub(8.702,-.029,.78)
 for(let [y,h]of [[3.769,1.373],[7.196,1.237]])woodBand(er.sub(1.331,.091),l,2.756,y,h)
 for(let y of [.398,4.37])pane(er,1.39,2.758,y,y+2.368,2,dark,23,l,.104,y+1.867)
 // Ramp rails and terrace, clipped to either side of the existing tree.
 f.box(-2.012,.293,1.322,w-4.413,.407,2.514,0x9b978e,M.CONCRETE)
 for(let j=0;j<3;j++)f.box(-6.099,.171+.067*j,3.159-.266*j,3.996,.131+.104*j,.303,putty,M.CONCRETE)
 for(let x of [-7.985,-4.194]){
  f.pipe([x,1.315,2.209],[x,1.066,3.507],.027,silver,M.METAL)
  for(let z of [2.307,3.303])f.pole(x,z,z<3?.449:.16,.867,.023,silver,M.METAL,.023,7)
 }
 f.box(1.721,.289,3.813,6.396,.372,1.896,stone,M.STONE)
 for(let z of [2.996,4.674]){
  f.pipe([-1.612,1.401,z],[5.071,1.098,z],.03,silver,M.METAL)
  if(l)for(let j=0;j<=6;j++)f.pole(j*1.056-1.461,z,.402,.991-.041*j,.019,silver,M.METAL,.021,6)
 }
 let m=new Frame(b,205.176,-153.03)
 m.box(0,.957,0,4.082,1.688,.46,stone,M.STONE)
 m.box(0,.256,.046,4.174,.326,.536,0x776f64,M.STONE)
 ubsLetters(m.sub(0,.194,0,-.175),l)
 let R=rng(305)
 for(let i=0;i<7;i++)bush(m,-2.131-i*.465,.185,-1.132,.544,R.b(.672,1.047),0x4d6538,R,l)
 f.box(.207,7.963,-4.612,9.776,.391,2.796,0x887e70,M.METAL)
}
function blockPier(q,l,y,t,w=.872,d=.889){
 let n=round((t-y)/.688),h=(t-y)/n
 q.box(0,(t+y)*.5,0,w,t-y,d,stone,M.TRAVERTINE)
 if(l)for(let i=0;i<n;i+=2){
  q.box(0,y+(i+.5)*h,0,w+.019,h-.019,d+.019,porcelain,M.TRAVERTINE)
  if(l===2)q.box(0,y+(i+.974)*h,0,w+.023,.025,d+.023,tint(stone,.78),M.STONE)
 }
}
function stripe(q,w){
 q.box(0,1.963,-.046,w,3.84,.138,stone,M.TRAVERTINE)
 for(let i=0;i<4;i++)q.box(0,.613+.924*i,.021,w,.319,.056,rose,M.STONE)
}
function solar(q,l,w){
 // Glazed overhang with slender steel outriggers rising off the roof.
 let c=0x8a4133
 q.box(0,14.464,1.514,w,.178,.157,c,M.METAL)
 q.flat(0,14.562,.012,w,4.612,0x7a9cae,M.GLASS,[0,0,1,1])
 q.box(0,14.588,2.253,w,.043,.063,iron,M.METAL)
 for(let i=0,n=ceil(w/1.057);i<=n;i++){
  let x=w*(i/n-.5)
  q.box(x,14.571,.317,.076,.117,4.031,c,M.METAL)
  if(l)q.box(x,14.746,2.312,.052,.059,.378,0x605753,M.METAL)
 }
 for(let x of [-w*.434,-w*.217,0,w*.217,w*.434]){
  q.pole(x,1.484,11.16,3.414,.089,c,M.METAL,.081,9)
  q.beam([x,11.243,-1.654],[x,11.246,1.813],.134,.157,c,M.METAL)
 }
}
function glassRail(q,l,w,y){
 q.box(0,y+.513,0,w,1.015,.052,0x859391,M.GLASS)
 q.box(0,y+1.036,.006,w+.038,.064,.068,silver,M.METAL)
 if(l)for(let i=0,n=ceil(w/1.721);i<=n;i++)q.box(w*(i/n-.5),y+.511,.037,.044,1.024,.061,silver,M.METAL,13)
}
function upperFloors(q,l,w,n,high=true){
 let d=w/n
 for(let j=0;j<n;j++){
  let x=(j+.5-n*.5)*d,v=q.sub(x,-.37)
  ribbon(v,l,d-.677,3.978,6.938,2,indigo,0x849598,.362)
  if(high)ribbon(v,l,d-.677,7.702,10.503,2,indigo,0x768e98,.387)
 }
 for(let y of high?[3.658,7.287,10.886]:[3.658,7.287])q.box(0,y,-.223,w,.766,.559,putty,M.STONE)
 for(let j=0;j<=n;j++)blockPier(q.sub((j-n/2)*d,-.341),l,.107,high?11.174:7.654)
}
function cbbLobby(q,l){
 let w=4.671
 q.box(0,.144,-.723,w,.062,4.652,0xbbae96,M.STONE)
 // The replacement Citizens name uses the old bank's lintel proportion.
 let a=q.sub(0,-1.993)
 let v=display(a,l,0,w,3.181,.214,2.023,'325',{depth:.101,wall:stone,trim:indigo,sill:.23,lower:putty,beam:.071,spacing:1.436,coating:.326,paving:0xa2917f,d:5.876})
 for(let s of [-1,1])stripe(q.sub(s*w/2,-1.006,s*pi/2),2.123)
 counter(v.sub(-.244,-3.822),2.619,1.194,.961,oak,cream)
 tracklights(v,0,-2.776,3.103,3.391,3,l)
 sign(v,0,2.014,-5.792,3.521,.375,'Citizens Business Bank',0x405c63,'Sans',551,1)
 let t=q.sub(0,.226)
 sign(t,0,3.701,.057,4.153,.489,'Citizens Business Bank',0x3b494f,'Fraunces',581,1)
 t.box(0,3.374,-1.113,w+.085,.121,2.812,putty,M.STONE)
 for(let x of [-1.193,1.173])t.pole(x,-.771,3.294,.063,.126,0xffedbe,M.GLOW,.129,8)
}
function citizens(b,r,l){
 // White piers bound six main glass bays and stepped returns on Florence.
 const q=segment(b,213.193,-150.852,247.977,-150.448),w=q.len,d=w/7
 q.box(0,7.18,-7.949,w-1.649,7.409,13.997,stone,M.STONE)
 q.box(-1.981,5.364,-22.892,w-4.55,10.521,24.77,stone,M.TRAVERTINE)
 q.box(.045,9.182,-14.847,27.429,8.946,23.529,putty,M.STONE)
 let a=q.sub(-.5*d,-.081)
 upperFloors(a,l,w-d,6)
 let e=q.sub(d*3,-.005)
 upperFloors(e,l,d,1,false)
 glassRail(e.sub(0,-.233),l,d-.942,7.654)
 q.box(d*3,9.225,-1.68,d,3.539,2.081,stone,M.TRAVERTINE)
 pane(e,0,d-.81,7.727,10.524,2,indigo,23,l,-.576,10.209)
 for(let j=0;j<7;j++){
  let x=(j-3)*d,f=q.sub(x,-.197)
  if(j===3){cbbLobby(f,l);continue}
  if(j===6){
   stripe(f.sub(0,-1.061),d+.031)
   f.box(0,.134,-.123,d,.063,2.072,0xb19d8b,M.STONE)
   continue
  }
  f.box(0,.194,-.258,d,.169,.654,0x8c8b82,M.STONE)
  ribbon(f.sub(0,-.146),l,d-.694,.257,3.324,3,teal,0x83918e,.358)
  if(l)f.front(0,1.093,-.143,d-.787,1.547,0x859789,M.BLINDS)
  suspended(f,l,d+.027,3.354,1.071,0x8a432c,0,.088,0)
 }
 let eave=q.sub(.558,-2.725)
 eave.box(0,12.712,-.462,27.887,3.023,.919,putty,M.STONE)
 ribbon(eave.sub(0,.178),l,27.156,11.418,13.539,15,indigo,0x718595,.24)
 eave.box(0,13.874,-2.042,29.104,.691,4.589,cream,M.STONE)
 glassRail(q.sub(0,-.722),l,31.133,11.277)
 solar(q.sub(0,-.852),l,w+.446)
 let side=q.sub(w*.5,-7.948,-pi/2)
 upperFloors(side.sub(0,.084),l,15.838,3)
 side.box(0,.109,.959,15.907,.073,2.396,0xa39d91,M.CONCRETE)
 stripe(side,15.899)
 side.box(.72,2.417,-2.753,14.409,4.68,4.411,stone,M.STONE)
 for(let j=0;j<2;j++){
  let p=side.sub(.026-j*5.341,.913)
  p.box(0,.448,0,2.161,.628,1.146,stone,M.STONE)
  bush(p,0,.726,0,.839,j?1.722:1.439,0x425635,rng(j+751),l)
 }
 sign(q,w/2,2.985,.543,.661,.316,'325',0x764237,'Sans',496,1)
 let t=side.sub(.247,-2.738)
 t.box(0,12.526,-.191,13.509,2.764,.986,stone,M.STONE)
 ribbon(t.sub(0,.376),l,12.424,11.523,13.721,7,indigo,0x728697,.376)
 solar(side.sub(.327,-1.041,0,.019),l,16.477)
 let s=q.sub(w/2-1.373,-28.121,-pi/2)
 upperFloors(s,l,14.823,3)
 stripe(s,14.838)
 s.box(0,6.395,-1.221,14.71,8.371,1.447,stone,M.STONE,62)
 // Arch marks the service lane beneath the stripe course.
 let ar=q.sub(w/2-2.682,-18.459,-pi/2)
 ar.box(0,2.772,-1.28,5.781,5.244,2.209,stone,M.TRAVERTINE)
 ar.arch(0,.131,.075,4.655,3.34,dark,M.METAL,16)
 ar.ring(0,1.142,.101,2.321,2.303,.187,rose,M.STONE,16)
 if(l)for(let i=-9;i<=9;i++)ar.box(i*.217,1.422,.118,.055,2.623-.008*i*i,.066,iron,M.METAL)
 for(let i of [-1,1])ar.box(i*2.479,.685,.145,.23,1.116,.146,rose,M.STONE)
 let n=q.sub(-.397,-35.45,pi)
 n.box(0,5.247,-1.157,34.55,10.469,1.221,stone,M.STONE)
 upperFloors(n,l,33.698,7)
 for(let j=-3;j<=3;j++)pane(n,j*4.798,3.896,.526,3.144,2,teal,23,l,.113,2.64)
 let west=q.sub(-w*.5-.026,-17.821,pi/2)
 west.box(0,5.33,-1.752,35.361,10.637,2.267,porcelain,M.STONE)
 upperFloors(west,l,34.797,7)
 for(let j=-3;j<=3;j++)pane(west,j*4.92,3.762,.727,3.206,2,teal,23,l,.075,2.705)
 // Flat photovoltaic arrays above the screened penthouse.
 for(let i=0;i<3;i++){
  q.box(-2.373,13.712,-8.103-3.532*i,16.328,.173,2.497,indigo,M.GLASS)
  if(l)for(let j=0;j<18;j++)q.box(-10.373+j*.941,13.812,-8.103-3.532*i,.042,.034,2.529,0x747f8a,M.METAL)
 }
 q.box(-1.835,14.739,-17.362,19.344,2.228,8.646,0xafa79a,M.METAL)
}
export const lyttonFinance={51650:ubs,63768:citizens}
export function financeBlocks(g,r){
 if(r[0]===51650){
  let f=segment(null,194.47,-156.21,206.59,-168.24)
  g.poly(r[4])
  g.rect(f,-2.012,1.321,f.len-4.403,2.615)
  g.rect(f,-6.099,2.948,4.023,.97)
  g.rect(f,1.721,3.813,6.462,1.91)
  g.rect(new Frame(null,205.176,-153.03),0,0,4.214,.584)
  g.rect(new Frame(null,201.496,-154.154),0,0,4.106,1.084)
  g.rect(new Frame(null,182.276,-167.021,pi/2),-.83,.371,16.69,.948)
  return true
 }
 if(r[0]===63768){
  let q=segment(null,213.193,-150.852,247.977,-150.448)
  // Keep the entrance walkable right up to the glass.
  let a=r[4].slice()
  const opening=[[-2.069,0],[-2.069,-2.214],[2.069,-2.214],[2.069,0]]
  a.splice(4,0,...opening.flatMap(([x,y])=>{let [u,,z]=q.p(x,0,y);return [u,z]}))
  g.poly(a)
  for(let i=0;i<2;i++)g.rect(q,q.len*.5+.884,-7.978-.026+5.341*i,1.183,2.154)
  return true
 }
}

