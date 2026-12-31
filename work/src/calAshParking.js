// Two private parking lots at California. The stalls at 414 turn in at
// opposing angles beneath the trees. The Citi cars face the side wall.
import {M,pi,rng,sin,cos} from './palette.js'
import {specs} from './motors.js'
import {tuft,bush} from './garden.js'
import {span} from './willowApproachCraft.js'
import {ash} from './calAshPlan.js'

const paint=0xd6cdbc,apron=.147
const west=-pi+.311,east=-.564,angled=pi-.477
const drive=[
 [-40.894,-20.778,east,3,0x203343],[-40.894,-24.095,east],
 [-40.894,-27.412,east],[-40.894,-30.729,east,0,0xecebe4],
 [-40.894,-34.046,east,4,0x71797c],[-40.894,-37.363,east,1,0x23252b],
 [-40.894,-40.68,east],[-40.894,-43.997,east,10,0xf1eee7],
 [-50.952,-30.895,west],[-50.952,-33.876,west,8,0xf4f0e7],
 [-50.952,-36.857,west,6,0x71797c],[-50.952,-39.838,west,2,0x2e333a],
 [-50.952,-42.819,west]
]
const bank=[
 [-151.822,18.699,angled,1,0xd6dadc],[-151.822,21.752,angled,3,0x4f5a67],
 [-151.822,24.805,angled],[-151.822,27.858,angled],
 [-175.127,43.578,pi/2,8,0x41454f],[-172.411,43.578,pi/2],[-169.695,43.578,pi/2],
 [-166.979,43.578,pi/2],[-164.263,43.578,pi/2,2,0xf4efe6],[-161.547,43.578,pi/2,10,0x9ca9ae],
 [-158.831,43.578,pi/2,0,0xecebe4],[-156.115,43.578,pi/2,4,0x34363d],[-153.399,43.578,pi/2,6,0xf3eadc]
]
function makeLot(spots){
 const f=ash(null),cars=[]
 for(const [x,z,a,k,c] of spots)if(k!=null){
  const q=f.sub(x,z,a)
  cars.push([q.x,q.z,q.a,k,c,apron])
 }
 return {
  occupy(g){
   for(const [x,z,a,k]of spots)if(k!=null){
    const [w,h]=specs[k]
    g.rect(f.sub(x,z,a),0,0,w-.144,h-.08,.093)
   }
  },
  add(w){w.lotCars.push(...cars)},
  stripes(f,l){
   for(let i=0;i<spots.length;i++){
    const [x,z,a]=spots[i],q=f.sub(x,z,a)
    const step=a===east?3.317:a===west?2.981:a===angled?3.053:2.716
    const delta=(a<0?-step:step)/2
    if(l){
     for(let d of i&&spots[i-1][2]===a?[delta]:[-delta,delta]){
      const repeat=a===pi/2?f.sub(x+d,z,a):f.sub(x,z+d,a)
      repeat.flat(0,apron+.007,0,5.312,.085,paint,M.WHITELINE)
     }
     if(x===-169.695)continue
     q.box(2.133,apron+.058,0,.216,.124,1.559,0xbab2a0,M.CONCRETE,31)
     if(l===2)for(let t of [-.558,.558])q.sub(2.018,t,pi/2).front(0,apron+.074,0,.178,.033,0xedbf60)
    }
   }
  }
 }
}
export const tellerLot=makeLot(drive)
export const citiLot=makeLot(bank)
const lawn=[-59.361,-13.953,-54.124,-13.948,-50.376,-15.571,-47.455,-18.68,
 -49.981,-23.234,-52.392,-28.251,-56.128,-31.551,-59.375,-34.117]
const bulbs=[
 [-56.662,-17.947,1.772],[-53.665,-20.077,1.603],[-51.923,-19.932,.862],
 [-56.546,-20.164,1.417],[-54.953,-22.056,1.532],[-52.476,-22.918,1.071],
 [-56.966,-22.472,1.877],[-57.929,-25.977,1.182],[-57.286,-29.173,.885],
 [-54.866,-24.917,.953],[-51.552,-17.148,1.102],[-58.828,-16.086,.841]]
export function pave414(p){
 const f=ash(null)
 p.slab(-59.493,-37.424,-48.868,-13.974,0x777373,M.ROAD,apron)
 p.slab(-37.421,-15.033,-48.767,-14.11,0x82807b,M.ROAD,apron)
 p.put(f,lawn,.185,0x776044,M.SOIL)
}
export function park414(f,g,l){
 if(g){
  tellerLot.occupy(g)
  for(let [x,z,w]of bulbs)g.post(f,x,z,w*.623)
  for(let x of [-58.72,-56.054,-53.388,-50.722,-48.056,-45.39,-42.724,-40.058])
   g.rect(f,x,-14.52,1.46,.344,.034)
  return
 }
 tellerLot.stripes(f,l)
 const r=rng(41488)
 if(l)for(let j=0,i=lawn.length-2;j<lawn.length;i=j,j+=2){
  const q=span(f,lawn[i],lawn[i+1],lawn[j],lawn[j+1])
  q.box(0,.198,0,q.len+.079,.14,.151,0xc1b59d,M.CONCRETE,31)
 }
 for(let x of [-58.72,-56.054,-53.388,-50.722,-48.056,-45.39,-42.724,-40.058]){
  f.box(x,.331,-14.52,1.441,.372,.342,0xac9e8b,M.AGGREGATE,31)
  if(l)f.box(x,.524,-14.52,1.449,.048,.357,0xcbbca6,M.CONCRETE,31)
 }
 if(!l)return
 for(let [x,z,w] of bulbs)bush(f,x,.164,z,w,w*.617,r.pick([0x5e662e,0x807b42,0x676e36,0x8b802c]),r,1)
 if(l===2)for(let i=0;i<73;i++){
  const [x,z,w]=r.pick(bulbs),a=r()*pi*2
  tuft(f,x+w*.885*cos(a),.14,z+w*.885*sin(a),.411,r.b(.277,.646),r.pick([0xc6af56,0x88823e,0x777644]),r)
 }
}
const reds=[[-153.22,15.16],[-151.59,30.17]]
export function paveCiti(p){
 p.slab(-155.459,-144.309,13.383,34.134,0x777672,M.ROAD,apron)
 p.slab(-179.217,-144.308,34.134,40.781,0x766f68,M.ROAD,apron)
 p.slab(-179.216,-147.604,40.781,46.546,0x7f7970,M.ROAD,apron)
 p.slab(-179.228,-175.759,14.006,34.126,0xbdb2a2,M.CONCRETE,.143)
 p.slab(-155.848,-154.53,12.91,30.849,0xc8c1b6,M.CONCRETE,.153)
 p.slab(-155.482,-150.243,30.849,34.153,0xc2b8a8,M.CONCRETE,.155)
 p.slab(-162.347,-155.446,33.165,34.255,0xc8bba7,M.CONCRETE,.161)
 p.slab(-177.236,-155.852,12.785,16.057,0xb8ab97,M.CONCRETE,.153)
 p.slab(-179.117,-151.864,46.547,49.611,0x92836a,M.SOIL,.151)
 p.slab(-152.007,-148.254,41.547,46.513,0x877453,M.SOIL,.168)
 for(let [x,z]of reds)p.slab(x-.891,x+.891,z-1.026,z+1.026,0x644c36,M.SOIL,.173)
}
function access(f){
 const u=f.sub(-169.695,43.578,0,.158)
 for(let i=0;i<7;i++)u.sub(0,-1.872+.623*i,-.455).flat(0,0,0,2.742,.089,paint,M.WHITELINE)
 const v=f.sub(-166.977,42.061,pi/2,.164)
 v.flat(0,0,0,1.392,1.391,0x225583,M.WHITELINE)
 const point=t=>[-.166+.297*cos(t),.006,.224+.297*sin(t)]
 for(let i=0;i<13;i++)v.pipe(point(i*.371),point((i+1)*.371),.036,paint,M.WHITELINE,.036,4,false)
 v.pole(-.253,-.475,.003,.006,.108,paint,M.WHITELINE,.108,9,'end')
 const line=[[-.244,-.311],[-.162,.077],[.195,.077],[.369,.39],[.522,.318]]
 for(let i=1;i<line.length;i++){
  const [x,z]=line[i-1],[X,Z]=line[i]
  v.pipe([x,.009,z],[X,.009,Z],.053,paint,M.WHITELINE,.053,4,false)
 }
 v.flat(-.096,.012,-.096,.248,.089,paint,M.WHITELINE)
}
function arrow(f,x,z,yaw){
 const v=f.sub(x,z,yaw,.157)
 v.flat(-.341,0,0,1.321,.164,paint,M.WHITELINE)
 v.b.tri(v.p(.302,0,.433),v.p(.961,0,0),v.p(.302,0,-.433),paint,M.WHITELINE)
}
export function parkCiti(f,g,l){
 if(g){
  citiLot.occupy(g)
  // Low wheel stops across the unoccupied bays.
  for(let [x,z,a,k]of bank)if(k==null&&x!==-169.695)g.rect(f.sub(x,z,a),2.136,0,.213,1.54,.021)
  for(let [x,z]of reds)g.rect(f,x,z,1.799,2.059,.041)
  for(let x of [-173.112,-168.591,-163.331,-154.375])
   g.rect(f,x,46.885,3.873,.372,.023)
  return
 }
 citiLot.stripes(f,l)
 if(!l)return
 access(f)
 for(let [x,z,a]of [[-146.588,29.811,pi/2],[-153.163,36.143,pi],[-176.683,36.341,pi],[-176.682,38.917,0]])
  arrow(f,x,z,a)
 const R=rng(2401)
 for(let [x,z]of reds){
  for(let s of [-1,1]){
   f.box(x+s*.892,.184,z,.109,.11,2.099,0xad9e8c,M.CONCRETE,31)
   f.box(x,.183,z+s*1.024,1.797,.114,.113,0xbaaf9b,M.CONCRETE,31)
  }
  for(let j=0;j<7;j++)tuft(f,x+.711*cos(j*.897),.182,z+.858*sin(j*.897),.432,R.b(.189,.442),0x7b7e42,R)
 }
 for(let x of [-173.112,-168.591,-163.331,-154.375])
  f.box(x,.317,46.885,3.874,.371,.373,0xb6a28c,M.AGGREGATE,31)
 for(let i=0;i<14;i++)bush(f,-177.841+i*1.797,.142,48.206,.989,R.b(.561,1.311),R.pick([0x577139,0x806b2f,0x7c8942]),R,1)
 for(let i=0;i<4;i++)bush(f,-150.09+1.064*cos(i*1.57),.167,43.821+1.637*sin(i*1.57),.84,.748,R.pick([0x697931,0x7d7640]),R,1)
}
