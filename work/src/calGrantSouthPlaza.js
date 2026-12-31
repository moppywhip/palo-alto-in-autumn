// The corner lawn at Birch Plaza wraps around the parking cut. A diagonal
// paved recess holds two stone seats and an original folded-metal piece.
import {M,pi,sin,cos,tint,rng} from './palette.js'
import {ring,perimeter,span} from './willowApproachCraft.js'
import {seatRow} from './benches.js'
import {bush,tuft} from './garden.js'
import {guard} from './calBirchJoinery.js'
import {yard} from './calGrantSouthPaving.js'
import {birchPlazaDrive} from './calGrantSouthDrives.js'
import {corners} from './calGrantSouthControls.js'
const soil=0x634934,lawn=0x78943f,silver=0xb3ae9d,stone=0x637265
const walk=.168,lot=.151
const pad=[99.081,218.777,100.864,217.196,102.244,217.387,104.134,216.056,
 103.954,225.049,103.624,229.042,99.826,229.056,99.701,223.842,99.12,223.841]
const tiles=[99.151,218.835,100.883,217.244,102.273,217.424,104.108,216.153,
 103.957,224.914,103.217,225.134,102.88,223.693,100.023,223.784,99.199,223.339]
const front=[99.034,210.386,101.727,210.395,102.753,211.044,103.777,212.003,
 104.212,213.642,104.095,216.509,103.871,228.976,99.024,229.023]
const asphalt=[91.826,228.783,103.875,228.783,103.501,244.576,76.908,244.631,
 76.916,237.932,91.817,237.932]
const approach=[92.249,209.383,98.891,209.383,98.891,210.938,92.233,210.938]
const notch=[99.327,227.658,103.509,227.662,103.807,231.124,99.373,231.193]
const side=[76.947,244.474,103.551,244.477,103.229,247.258,102.124,294.804,76.654,294.181]
const lower=[99.611,244.612,102.236,244.612,101.218,293.912,98.046,293.918]
const spur=[97.546,273.049,102.728,273.055,102.609,277.035,97.589,277.014]
const entries=[
 [front,.153,lawn,M.GRASS],[pad,.162,0xb6aa96,M.STONE],[tiles,walk,0xaca08c,M.TRAVERTINE],
 [asphalt,lot,0x787574,M.ROAD],[side,.148,soil,M.SOIL],[approach,.147,0xb5ac9b,M.CONCRETE],
 [notch,.165,0xc2b6a1,M.CONCRETE],[lower,.159,0xbab1a0,M.CONCRETE],[spur,.166,0xbdb49e,M.CONCRETE],
 [[91.77,210.394,92.144,210.394,92.142,228.794,91.714,228.805],.152,soil,M.SOIL],
 [[99.061,210.584,99.817,210.624,99.763,217.925,99.082,218.831],.159,soil,M.SOIL],
 [[79.172,238.069,99.711,238.122,99.693,244.021,79.211,243.793],.154,0x837966,M.ROAD]
]

function seat(f,l,g,x,z,a){
 const q=f.sub(x,z,a,walk),w=1.539,h=.468
 if(g){
  g.rect(q,0,0,w,.543,.051)
  seatRow(g,q,'Birch Plaza at Grant',1,.87,h)
  return
 }
 const bottom=[-.608,.153,.601,.153,.711,-.191,-.711,-.191]
 const top=[-.696,.25,.696,.25,.771,-.254,-.771,-.254]
 const cap=top.map((u,i)=>u*(i%2?.936:.973))
 const profile=(a,b,h,y,c)=>{
  for(let i=0,j=6;i<8;j=i,i+=2)q.b.quad(q.p(a[j],h,a[j+1]),q.p(a[i],h,a[i+1]),q.p(b[i],y,b[i+1]),q.p(b[j],y,b[j+1]),c,M.STONE)
 }
 profile(bottom,top,-.014,h-.018,stone)
 profile(top,cap,h-.018,h,0x919989)
 q.b.poly([ring(q,cap)],walk+h,0x879383,M.STONE)
}
function plinth(f,l,g){
 seat(f,l,g,100.342,218.687,-.686)
 seat(f,l,g,102.238,218.242,.221)
 const p=f.sub(101.484,221.867,.117)
 if(g){
  g.rect(p,0,0,2.036,2.188,.047)
  return
 }
 p.box(0,.287,0,2.028,.253,2.154,stone,M.STONE,31)
 p.box(0,.451,0,1.961,.099,2.092,0x80907b,M.STONE,31)
 p.box(0,.574,0,1.328,.169,1.338,0x413a30,M.METAL,31)
 // The measured height and footprint locate the landmark. The faceted
 // form inside them is an original design for the game.
 const bands=[
  [.631,.439,.576,.093,.018,-.171],[1.347,.669,.712,.037,-.104,.262],
  [1.695,.791,.761,-.16,-.073,.381],[2.454,.592,.852,.117,-.07,.771],
  [2.944,.792,.893,.197,.081,.394],[3.332,.742,.728,-.094,.162,.09],
  [4.063,.826,.858,-.12,.093,-.161],[4.516,.649,.778,-.056,-.087,.244],
  [4.868,.316,.558,-.233,.112,.083],[5.031,.179,.177,-.366,.274,.411]
 ]
 const r=rng(362),n=7
 let last
 for(let [y,w,d,x,z,a]of bands){
  const row=[]
  for(let j=0;j<n;j++){
   const t=2*pi*j/n+a,k=r.b(.823,1.122)
   row.push(p.p(x+w*k*cos(t),y+r.b(-.061,.061),z+d*k*sin(t)))
  }
  if(last)for(let i=0,j=n-1;i<n;j=i++){
   const c=r.pick([0x52392e,0x48352f,0x63372a,0x573c32,0x694734])
   p.b.tri(last[i],last[j],row[j],c,M.METAL)
   p.b.tri(last[i],row[j],row[i],tint(c,r.b(.814,1.236)),M.METAL)
  }
  last=row
 }
 for(let i=1;i+1<n;i++)p.b.tri(last[0],last[i+1],last[i],0x7d5434,M.METAL)
}
function parking(f,l,g){
 for(let i=0;i<7;i++){
  const x=81.241+2.746*i
  if(g)g.rect(f,x,242.619,1.467,.124,.025)
  else f.box(x,lot+.064,242.619,1.472,.139,.141,0xb5ad9a,M.CONCRETE,31)
 }
 if(g){
  guard(g,f,99.367,224.629,99.401,228.555,.075)
  g.post(f,99.526,237.564,.046)
  return
 }
 for(let i=0;i<=7;i++){
  const x=79.861+i*2.746
  f.flat(x,.157,240.792,.087,5.143,0xdbd5ba,M.WHITELINE)
 }
 f.flat(89.567,.156,235.371,1.727,.917,0x929084,M.CONCRETE)
 f.box(99.378,.367,226.571,.147,.433,4.118,0xbbae96,M.CONCRETE,31)
 const q=f.sub(99.526,237.564,pi+.038)
 q.pole(0,0,.123,2.602,.028,silver,M.METAL,.026,8)
 q.box(0,2.545,.031,.341,.486,.03,0x8a8578,M.METAL)
 q.front(0,2.545,.052,.322,.463,0xf0e4cf,M.METAL)
 q.front(0,2.672,.057,.273,.043,0xb34633,M.METAL)
 if(l)for(let i=0;i<5;i++)q.front(0,2.593-.043*i,.058,.257-.025*(i%2),.017,0x4d4a40,M.METAL)
}
function features(f,l,g){
 corners(f,l,g)
 plinth(f,l,g)
 parking(f,l,g)
 if(g)return
 const r=rng(431)
 for(let i=0;i<8;i++)bush(f,99.398,.158,211.319+i*.791,.417,r.b(.329,.526),0x586134,r,l===2?1:0)
 for(let i=0;i<5;i++)bush(f,100.734,.163,224.638+i*.636,.514,r.b(.367,.672),r.pick([0x5a653c,0x516230,0x565a32]),r,l===2?1:0)
 for(let i=0;i<15;i++)bush(f,80.311+i*.801,.152,238.419,.479,r.b(.55,.951),r.pick([0x4d5f30,0x4a5f41]),r,l?1:0)
 for(let i=0;i<9;i++)bush(f,78.134,.147,244.117+i*1.413,.733,r.b(.542,1.158),0x514f27,r,l?1:0)
 for(let i=0;i<41;i++){
  const z=245.215+i*1.173
  if(z>271&&z<278)continue
  const x=102.712-(z-245)*.023
  bush(f,x,.145,z,.493,r.b(.357,.737),r.pick([0x47623b,0x73743c,0x545d3c]),r,l?1:0)
  if(l)tuft(f,x-.315,.151,z+.187,.338,.476,0x6c7242,r)
 }
 if(l){
  for(let i=0;i<8;i++)f.flat(101.807,.171,218.919+.541*i,3.725,.014,0x8a8372,M.MATTE)
  for(let i=0;i<6;i++)f.flat(100.097+i*.638,.172,221.349,.014,4.519,0x8a8372,M.MATTE)
 }
}
export const plaza=yard(entries,features,birchPlazaDrive)
