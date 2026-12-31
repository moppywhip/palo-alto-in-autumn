// Emerson between Channing and Addison. A single paved route serves all
// four houses. Keep it in the same footprint for high and low detail.
import {Frame,inside,segment,unit} from './mesh.js'
import {M,pi,cos,sin,round,rng,tint} from './palette.js'
import {wood} from './porchFrame.js'
import {gardenTree,bush,tuft} from './garden.js'
import {clippedBed} from './understory.js'
import {streetCottage,rearCottage,cottageWalls} from './emersonWalkCourt.js'
import {clearBed} from './emersonWalkGates.js'
import {emerson945} from './emersonWalk945.js'
import {emerson948} from './emersonWalk948.js'
import {addisonPort} from './emersonWalkShelter.js'

const white=0xf0eee3,iron=0x514945,silver=0x99b4a9,loam=0x735741
const y=.146
// A narrow paved throat beside the two front houses opens into the
// turning court. Trace around the planted beds, both branches to the
// picket gates, the garages and the narrow arbor between 936 and 938.
const path=[
 -8.755,646.904,-11.208,646.904,-11.208,643.113,-8.755,643.113,
 -8.755,641.834,-12.761,641.834,-12.761,643.113,-12.331,643.113,
 -12.331,646.904,-24.486,646.904,-25.496,646.226,-25.834,645.829,
 -25.865,644.152,-26.626,643.979,-29.838,643.979,-29.838,644.986,
 -33.899,644.986,-34.027,644.145,-35.916,644.145,-35.916,646.421,
 -41.883,646.421,-41.883,649.478,-36.239,649.478,-36.239,652.341,
 -34.144,652.341,-34.021,651.627,-30.794,651.627,-30.793,652.538,
 -25.462,652.538,-24.923,651.525,-24.179,650.131,-23.624,649.763,
 -12.042,649.763,-12.042,653.497,-12.907,653.497,-12.907,654.738,
 -8.755,654.738,-8.755,653.497,-10.868,653.497,-10.868,649.763,
 -8.755,649.763
]
function prepare(data){
 // Replace the old returns on the drive and in the new planting beds.
 // Keep the large shrubs beneath the trees at the sides of the lot.
 clearBed(data,-42.342,640.761,-8.77,655.764)
}

function curb(b,l){
 b.poly([path],y,0xb6ad97,M.HERRINGBONE)
 if(!l)return
 // A soldier course follows the garden edge. Keep the pavers over
 // the flat sidewalk, well short of the lowered part of the apron.
 for(let i=0;i<path.length-2;i+=2){
  const [x,z,X,Z]=path.slice(i,i+4)
  if(x===-8.755&&X===x)continue
  const q=segment(b,x,z,X,Z)
  q.flat(0,y+.0014,-.069,q.len,.14,0xa69d85,M.BRICKWALK,[0,0,q.len/2.146,.057])
  if(l===2)q.flat(0,y+.0029,-.14,q.len,.012,0x907b60,M.CONCRETE)
 }
}

function rails(q,l,nav,w,gate=false){
 if(nav){
  nav.rect(q,0,0,w,.091,.063)
  return
 }
 for(let u of [.223,1.022])wood(q,0,u,-.021,w,.082,.079,white)
 const n=round(w/.169)
 if(!l)q.front(0,.622,.019,w,.854,white,M.FENCE,[0,0,w*.61,1])
 else for(let j=0;j<n;j++)wood(q,w*((j+.5)/n-.5),.616,.034,.083,.871,.044,white)
 if(!gate)return
 for(let s of [-1,1])wood(q,s*(w/2-.042),.612,-.019,.079,.826,.074,white)
 if(!l)return
 q.beam([-w/2+.032,.995,-.024],[w/2-.032,.261,-.024],.092,.07,white,M.PLANK)
 for(let h of [.258,.992]){
  q.box(w/2-.032,h,-.082,.131,.066,.035,iron,M.IRON)
  q.pole(w/2+.026,-.064,h-.061,.122,.017,iron,M.IRON,.017,6)
 }
 wood(q,-w/2+.067,.878,.066,.129,.087,.034,iron)
 if(l===2)q.ball(-w/2+.074,.882,.106,.026,0xb68d4a,M.METAL)
}

function pickets(b,l,nav,z,low,high){
 const q=new Frame(b,-9.142,z,-pi/2)
 for(let [a,u] of [[z-high,-.817],[.817,z-low]]){
  const n=Math.max(1,round((u-a)/1.941))
  for(let i=0;i<=n;i++){
   const x=a+(u-a)*i/n
   if(i<n)rails(q.sub(x+(u-a)/(2*n),0),l,nav,(u-a)/n)
   if(nav)continue
   wood(q,x,.652,0,.138,1.123,.138,white)
   if(l){
    wood(q,x,1.218,0,.189,.047,.189,white)
    wood(q,x,1.151,0,.168,.032,.168,white)
    if(l===2)wood(q,x,1.252,0,.156,.026,.156,white)
   }
  }
 }
 // Leave the diagonal gate leaf open against the inside of the garden.
 // Both the sidewalk and the route up the front steps remain clear.
 const gate=q.sub(.793,-.099,1.464).sub(-.72,0)
 rails(gate,l,nav,1.435,true)
}

function arbor(b,l,nav){
 const f=new Frame(b,-37.236,647.973,-pi/2)
 if(nav){
  nav.rect(f,0,-4.789,3.316,.156,.11)
  for(let z of [0,-4.246])nav.post(f,0,z,.104)
  return
 }
 const beam=0x806343
 for(let z of [0,-4.246]){
  wood(f,0,1.472,z,.152,2.761,.179,beam)
  for(let s of [-1,1])f.beam([0,2.286,z],[s*.647,2.867,z],.071,.1,beam,M.PLANK)
  wood(f,0,2.866,z,3.173,.159,.177,tint(beam,.828))
 }
 for(let x of [-1.263,0,1.263])wood(f,x,2.956,-2.166,.137,.143,4.91,beam)
 wood(f,0,1.278,-4.789,3.344,2.397,.123,0x68513b)
 if(!l)return
 const r=rng(9743)
 for(let j=0;j<11;j++){
  const z=.226-j*.487
  wood(f,0,3.061,z,3.371,.074,.107,tint(beam,r.b(.83,1.09)))
  for(let s of [-1,1])bush(f,s*r.b(.284,.995),2.742,z,.792,r.b(.423,.733),r.pick([0x758536,0x919636,0x688138]),r,1)
 }
 clippedBed(f,0,-4.416,3.35,2.679,0x43581f,l,.915)
 // Loosely falling shoots across the front of the trellis.
 const leaves=[0x6a8629,0x8d9a35,0x5e7827,0xb49a3b]
 for(let i=0;i<32;i++){
  const x=r.b(-1.464,1.464),z=r.b(.153,.419),h=r.b(.266,1.154)
  const p=t=>[x+.069*sin(t*6+x*7),3.087-h*t,z+.041*cos(t*5)]
  let count=l===2?9:4
  for(let j=0;j<count;j++){
   const a=p(j/count),e=p((j+1)/count)
   if(l===2)f.beam(a,e,.009,.01,0x556428,M.PLANK)
   b.spray(f.p(...e),f.a+r.b(-1.28,1.28),r.b(-1.172,.296),.193,.271,r.b(-1,1),r.pick(leaves),M.LEAF,unit(.913,.279,r.b(-.54,.54)))
  }
 }
}

const mixed=[
 // Three-clipped domes outside 934, and the broad burgundy shrub at 944.
 [-13.646,645.966,.81,1.457,0x55602d],[-13.033,645.733,.772,1.212,0x68383b],
 [-12.815,644.719,.427,.563,0x4c5633],[-12.812,644.037,.244,.398,0x657645],
 [-12.977,640.674,.579,.786,0x3c5128],[-12.418,640.166,.848,1.606,0x623a3c],
 [-12.819,651.095,.968,1.531,0x70383a],[-13.574,650.459,.63,.917,0x536433],
 [-12.892,652.315,.357,.623,0x425530],[-12.838,652.844,.392,.559,0x4b6036],
 [-12.857,655.473,.317,.493,0x506434],[-12.914,656.243,.327,.657,0x637539],
 [-32.81,644.488,.55,1.093,0x425330],[-33.728,644.599,.42,.628,0x494e35],
 [-31.153,644.475,.482,.749,0x3b5024],[-32.336,652.056,.469,.611,0x475b37],
 [-33.295,652.069,.492,1.097,0x4d5c2c],[-33.768,651.974,.533,.817,0x42552e]
]
// Fine, cold grey-green fescue along the warm paving. The older
// blades arch over a shorter straw core and just touch the pavers.
function fescue(f,x,z,r){
 for(let i=0;i<46;i++){
  const a=i*2.399+r.b(-.337,.339),u=cos(a),v=sin(a)
  const t=Math.sqrt((i+r())/46),h=(.404-.173*t)*r.b(.807,1.187)
  const c=tint(t>.77?0x98a68c:silver,r.b(.722,1.306))
  const p=(k,s)=>{
   const d=t*(.054+.039*k+.019*k*k),w=.009*(3-k)
   return f.p(x+u*d-v*w*s,.122+h*k*(.824-.143*k)-t*t*k*k*.015,z+v*d+u*w*s)
  }
  for(let j=0;j<3;j++){
   const n=unit(-u*(j-1.45),.224+j*.327,-v*(j-1.45))
   if(j<2)f.b.quad(p(j,-1),p(j,1),p(j+1,1),p(j+1,-1),c,M.PLANK,n,null,.669+j*.167)
   else f.b.tri(p(j,-1),p(j,1),p(j+1,0),c,M.PLANK,n)
  }
 }
}

function planting(b,l,nav,north){
 const f=new Frame(b),r=rng(north?934:944)
 if(!north){
  // Retain the small garden tree from the earlier frontage at 944.
  if(nav){
   nav.post(f,-12.269,651.501,.097)
   nav.rect(f,-29.831,652.018,1.474,.807,.096)
  }else gardenTree(f,-12.269,651.501,3.453,1.768,0x817036,580,l)
 }
 for(let [x,z,w,h,c] of mixed){
  if((z<648)!==north)continue
  if(nav){if(h>1.158)nav.post(f,x,z,w*.498);continue}
  bush(f,x,.132,z,w,h,c,r,l)
 }
 if(nav)return
 // The two beds stop short of the turning area and the side gates.
 const z=north?646.487:650.27
 f.flat(-19.622,.122,z,8.824,.747,loam,M.SOIL)
 clippedBed(f,-19.613,z,8.969,north?.448:.477,north?0x5b772a:0x51622a,l,.693)
 const x=north?-15.602:-24.214
 clippedBed(f,x,z,.753,north?2.492:2.235,0x4d6228,l,.727)
 f.flat(north?-31.897:-32.403,.123,north?644.492:652.066,north?4.046:3.224,.832,0x665748,M.SOIL)
 if(!north)clippedBed(f,-29.718,652.309,.883,2.379,0x475935,l,.442)
 if(!l)return
 for(let j=0;j<19;j++){
  const u=-24.054+j*.474
  tuft(f,u,.125,z+(north?.323:-.304),.416,r.b(.171,.36),r.pick([0x7c914d,0x5d722a,0x65743b]),r)
 }
 const grays=north?[
  [-12.698,646.463],[-13.782,646.526],[-14.076,646.453],
  [-32.153,644.687],[-33.643,644.768],[-33.466,644.56]
 ]:[
  [-13.436,650.044],[-13.856,650.191],[-12.763,652.653],
  [-31.247,651.874],[-31.942,651.846],[-32.634,651.839]
 ]
 for(let [x,z] of grays){
  if(l===2)fescue(f,x,z,r)
  else tuft(f,x,.126,z,.54,.368,silver,r)
 }
 for(let [x,z] of (north?[[-9.661,640.71],[-9.673,645.79]]:[[-9.678,651.215],[-9.687,656.874]])){
  bush(f,x,.117,z,.472,.556,0x536536,r,1)
 }
}

function parcel(north){
 const id=north?67633:51617
 const front=north?934:944,back=north?936:938
 const grounds=(b,l,nav)=>{
  if(north){
   if(nav)nav.drives.push({id,f:new Frame(null,-5.442,648.333,-pi/2),drive:[0,0,3.033],ds:0})
   else curb(b,l)
   arbor(b,l,nav)
   pickets(b,l,nav,642.486,637.849,646.649)
  }else pickets(b,l,nav,654.117,650.056,659.111)
  planting(b,l,nav,north)
 }
 return {
  id,
  // Both doorways open onto the same court. The old straight garden
  // path on the southern lot ended at the back of the new pickets.
  prepare(data,rec){
   if(north)prepare(data)
   if(rec[11])rec[11]=null
  },
  ...(north?{extent:[-42.16,641.721,-8.681,654.802],grade:(x,z)=>inside(x,z,path)?y:null}:{}),
  draw(b,rec,l){
   streetCottage(b,front,l)
   rearCottage(b,back,l)
   grounds(b,l,null)
  },
  walls(g){
   cottageWalls(g,front)
   cottageWalls(g,back)
   grounds(null,0,g)
  }
 }
}

export const emersonWalk=[parcel(true),parcel(false),emerson945,emerson948,addisonPort]
