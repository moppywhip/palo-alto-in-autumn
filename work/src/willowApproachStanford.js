// The brick office at 66 Willow Place. The approach, office and rear
// parking rows run on three different axes. See references/willowApproach.md.
import {Frame} from './mesh.js'
import {M,pi,tint,rng,abs} from './palette.js'
import {sign} from './atlas.js'
import {bush,tuft} from './garden.js'
import {span,ring,square,pavement,facet,skirt,panes,officeDoors,planting} from './willowApproachCraft.js'
import {landingBed,landingWalls,landing} from './willowApproachLanding.js'
import {willowClinic} from './willowApproachAprons.js'
import {clearPlanted} from './willowApproachCanopy.js'
import {row} from './willowApproachParking.js'

const at=b=>new Frame(b,382.23,-699.665,-.194)
const f=at(null),court=q=>q.sub(-25,-20,-.36),P=court(f)
const bronze=0x463933,cap=0xe6dfcf,base=0x847268,mortar=0xab634e
const paving=pavement()
landingBed(paving)
const rows=[
 row(P,10,2.73,[[0,6,0x384352],[1,10,0xf2ede5],[3,1,0xb8bcb9,1],[4,2,0x3d4b56],[5,8,0x392c33],[9,3,0xafb5b4]],6),
 row(f.sub(19.44,20.753,pi-.095),6,2.72,[[0,1,0x972e2d,1],[2,2,0xf4f3ef],[3,8,0x63666b,1],[4,6,0x323334]]),
 row(f.sub(-14.17,24.76,pi-.094),5,2.72,[[1,10,0x9ca9ae],[4,3,0xede9e6,1]]),
 row(f.sub(-22.18,40.49,-.081),15,2.63,[[0,6,0x313944,1],[2,0,0xf4f0e7],[5,1,0x1d3656],[7,4,0x797d84],[8,3,0x343631],[10,8,0x28242a,1],[11,3,0xc6baba],[13,0,0xc4cccc],[14,10,0x2a2c2b,1]],-1,false)
]
// The wedge in the source lot continued through the separate bikeway.
// Retain its surface index for clipping. Pull the car park back to the
// actual edge of the lane, including the disabled spaces by the walk.
const parking=ring(P,[-1.51,-1.46,-1.12,-.73,-.34,0,27.96,0,28.45,-.42,28.45,-4.92,
 29.08,-5.64,36.04,-5.64,39.79,-4.78,40.49,-6.5,40.01,-9.13,38.47,-12.455,
 37.72,-12.236,33.97,-11.863,14.17,-10.87,9.72,-11.34,.47,-13.2,-.73,-12.72,-1.51,-11.563])
const mark=f.sub(11.558,-41.688,2.461)
paving.put(f,[2.748,-42.747,7.886,-38.008,11.581,-41.912,9.794,-43.716,7.051,-45.12,5.092,-44.726],.132,0x706761,M.ROAD)
paving.put(P,[19.323,14.336,22.685,15.624,22.685,-.011,19.323,-.011],.159)
paving.put(f,square(-1.355,-13.605,6.245,3.32),.189,0xbaa992,M.AGGREGATE)
paving.put(f,[-1.16,-14.72,29.19,-25.841,28.44,-27.683,-1.56,-16.704],.164)
paving.put(f,[26.84,-25.711,30.299,-25.722,26.87,-45.23,24.722,-44.85],.162)
paving.put(f,square(.003,14.77,3.262,4.193),.177)
paving.put(f,square(1.127,20.49,2.047,7.391),.167)
const side=[33.654,-52.68,28.982,-50.779,29.73,-28.68,32.09,-16.329,32.2,-5.37,
   32.818,-.08,36.688,20.601,35.981,22.366,33.43,23.756,21.987,24.313,
   23.053,31.845,39.328,30.61,42.1,28.62,43.46,25.83,43.73,20.57,39,-4.39,36,-18.384,35.97,-25.647]
function prepare(data){
 willowClinic(data)
 const patch=(key,p)=>{
  const pair=data.s.find(a=>a[0]===6&&a[1][0]===key)
  if(pair)pair[1]=p
 }
 patch(355.691,parking)
 patch(406.441,ring(f,side))
 clearPlanted(data,[parking,ring(f,side),...paving.slabs.map(t=>t.points),ring(mark,square(0,0,4.26,2.85))])
}
function walls(g){
 landingWalls(g)
 g.rect(f,-.153,.302,57.58,24.808,.102)
 g.rect(mark,0,0,2.661,.17)
 for(const s of rows)s.reserve(g)
 for(const [x,z,r] of [[-3.97,-13.21,.119],[1.42,-13.21,.119],[-26.38,-12.8,.102],[25.95,-12.8,.102]])g.post(f,x,z,r)
}
function landmark(b,l){
 const q=new Frame(b,mark.x,mark.z,mark.a)
 for(let x of [-1.25,1.25]){
  q.box(x,.93,0,.107,1.67,.146,0x3c3939,M.METAL,31)
  q.pole(x,0,.079,.165,.168,0x9b907b,M.CONCRETE,.131,8,'end')
 }
 q.box(0,1.079,0,2.46,1.183,.128,0x393238,M.MATTE,63)
 for(let a of [0,pi]){
  const p=q.sub(0,0,a)
  p.front(0,1.125,.071,2.348,.963,0xf3eee4)
  sign(p,.102,1.365,.08,1.827,.231,'STANFORD',0x6c2329,'Serif',620,7)
  sign(p,.102,1.126,.08,1.389,.108,'HEALTH CARE',0x543d39,'Sans',680,6)
  sign(p,0,.801,.08,1.351,.109,'66 Willow Place',0x51463e,'Sans',560,2)
  if(l){
   p.front(-.987,1.327,.079,.21,.32,0x942f2f)
   sign(p,-.987,1.332,.09,.147,.21,'S',0xfaf0dd,'Serif',720)
   p.front(.082,1.004,.078,1.81,.015,0xb79285)
  }
 }
}
function roof(q,l){
 // Near-flat 1-in-7 rake over the recessed brick piers.
 const h=(_,z)=>5.284-.141*abs(z)
 facet(q,[-30.24,0,30.15,0,30.15,-13.572,-30.24,-13.572],(_,z)=>5.284+.141*z,0xd9d4c4,M.GRAVEL,.167,0x847159)
 facet(q,[-30.24,13.867,30.15,13.867,30.15,0,-30.24,0],(_,z)=>5.284-.141*z,0xdad4c3,M.GRAVEL,.167,0x847159)
 skirt(q,[-30.24,13.867,30.15,13.867,30.15,0,30.15,-13.572,-30.24,-13.572,-30.24,0],h,.226,cap,M.METAL)
 for(let [x,z,w,d,rise]of [[-7.837,-2.157,3.878,1.382,1.114],[8.02,8.929,1.41,2.267,.917],[-11.64,4.273,1.05,1.156,.674]]){
  const y=h(x,z)
  q.box(x,y+.052,z,w+.338,.511,d+.33,0x817972,M.METAL,31)
  q.box(x,y+.23+rise*.5,z,w,rise,d,0xc1b9a7,M.METAL,15)
  q.box(x,y+.241+rise,z,w+.146,.089,d+.13,0xd8d0c2,M.METAL,31)
  if(l)for(let a of [0,pi])q.sub(x,z,a).front(0,y+.236+rise*.5,d*.5+.012,w-.21,rise-.204,0x827b70,M.FLUTED_METAL)
 }
 if(!l)return
 q.box(-.043,5.298,0,60.431,.078,.237,0xd6d1bd,M.METAL,31)
 for(let u of [-30.231,30.143]){
  for(let v of [13.867,-13.572])q.pipe([u,h(u,v)-.028,v],[u,5.256,0],.078,0xd1cbbc,M.METAL,.078,6,false)
 }
 for(let [x,z] of [[-6.817,2.661],[-2.005,3.976],[7.761,1.333],[-3.704,-1.829]]){
  q.pole(x,z,h(x,z)-.108,.531,.119,0xa19784,M.METAL,.107,7,false)
  q.pole(x,z,h(x,z)+.417,.095,.177,0xbcb5a8,M.METAL,.143,7)
 }
}
function front(q,l,isRear){
 const start=isRear?-25.804:-25.95
 const heights=[.58,1,.44,.49,.21,0,.78,.56,1,.36,.62,.19]
 const xs=isRear?[-25.57,-20.849,-16.39,-11.949,-7.45,-3.508,3.56,7.92,12.34,16.73,21.08,25.495]
  :[-25.667,-20.94,-16.272,-11.611,-6.911,7.583,12.098,16.643,21.25,25.863]
 for(const [i,x]of xs.entries()){
  const w=i===0||i===xs.length-1?3.21:3.604
  q.box(x,.67,.055,w+.089,.923,.14,i%4===1?0xb2a89a:0xd9cbb2,M.STUCCO,13)
  panes(q,x,1.996,w,1.816,4,l,bronze,heights[(i+(isRear?3:0))%heights.length],.119,.065)
  if(l){
   q.box(x,1.045,.135,w+.094,.093,.16,0x776251,M.METAL,61)
   q.box(x,.227,.088,w+.098,.134,.136,0x62534a,M.METAL,29)
   if(l===2)for(const s of [-1,1])q.front(x+w*.248*s,.627,.138,.018,.74,0x907e69)
  }
 }
 const x=isRear?.04:1.337
 if(!isRear){
  for(let i of [-1,1])panes(q,x+i*1.796,1.537,1.343,2.707,2,l,bronze,i===1?.313:0)
 }
 officeDoors(q.sub(x,0),l,bronze)
 if(l){
  q.box(-.012,3.103,.081,57.359,.196,.201,0x674e3e,M.PLANK,13)
  for(let xx of isRear?[-23.301,-1.885,1.82,23.312]:[-23.301,-4.491,5.138,23.612]){
   q.box(xx,1.682,.104,.477,3.08,.297,0x9f533c,M.BRICK,13)
   q.box(xx,.176,.109,.492,.161,.314,0x7d6859,M.CONCRETE,29)
  }
  for(const xx of [start+.01,26.38,-1.422,3.97]){
   if(isRear)continue
   const v=abs(xx)>10?.697:1.109
   q.box(xx,1.641,v,.116,3.051,.129,0x604934,M.PLANK,15)
   q.box(xx,3.105,v,.232,.183,.244,0x604c3e,M.PLANK,15)
  }
  if(l===2){
   for(const xx of [-17,-8.6,1.37,9.06,17.08,25.08]){
    q.box(xx,3.115,.631,.315,.076,.241,0x3b3633,M.METAL)
    q.box(xx,3.066,.642,.279,.039,.208,0xf3ddac,M.GLOW,47)
   }
   for(let xx of [-28.289,28.28]){
    q.pole(xx,.105,.071,3.123,.063,0x6e5248,M.METAL,.063,7,false)
    for(let y of [.42,2.617])q.box(xx,y,.101,.157,.055,.16,0x664538,M.METAL,61)
   }
   q.front(x-1.636,1.426,.163,.362,.397,0xefe8d5)
   sign(q,x-1.636,1.444,.18,.251,.139,'66',0x762924,'Serif',750)
  }
 }
}
function landscape(q,l){
 planting(q,l,2.24,-13.939,20.925,-13.939,20,.717,1.19,0x3f6038,191)
 planting(q,l,-26.055,-13.03,-10.718,-13.03,16,.524,.59,0x587037,41,0xe9c1ad)
 planting(q,l,.705,-16.602,23.992,-25.098,25,.665,.737,0x5e7739,153)
 planting(q,l,-26.316,13.581,-10.97,13.581,14,.719,.92,0x617f4d,13)
 planting(q,l,3.568,13.808,22.613,13.808,18,.691,.717,0x687d39,1751,0xb75c42)
 planting(q,l,-29.442,10.844,-29.442,-3.176,13,.723,1.827,0x4b6138,63)
 const signpost=new Frame(q.b,mark.x,mark.z,mark.a)
 planting(signpost,l,-1.418,.34,1.374,.43,6,.441,.41,0x59733d,446,0xcd8c43)
 planting(q,l,13.244,-41.129,20.199,-43.777,8,.896,.75,0x50693c,533)
 const a=court(q)
 planting(a,l,28.962,-4.662,29.217,-.95,5,.637,.58,0x7a8e4a,719,0xce6f4a)
 if(!l)return
 const r=rng(6622)
 for(let [x,z] of [[-5.571,-15.3],[-4.354,-16.92],[1.979,-16.058],[22.34,-13.736],[25.534,-13.766],
  [-13.89,-16.802],[-18.952,-18.902],[3.617,-37.53],[4.84,-37.11],[.618,-28.941],[-5.22,14.464]]){
  bush(q,x,.098,z,.99,r.b(.626,1.35),r.pick([0x685e39,0x5c793f,0x577246]),r,1,r()>.5?0xe2b477:0)
 }
 for(let [x,z] of [[5.612,-38.09],[21.92,-25.98],[-6.3,-15.377],[-4.47,-16.74]]){
  for(let j=0;j<12;j++)tuft(q,x+r.b(-.86,.85),.109,z+r.b(-.91,.68),.783,r.b(.24,.65),r.pick([0x969041,0x788449,0xb69853]),r)
 }
}
function draw(b,rec,l){
 const q=at(b)
 paving.draw(b)
 for(const r of rows)r.draw(b,l)
 const top=3.414
 q.box(-.153,(top-.291)/2,.302,57.58,top+.291,24.808,mortar,M.BRICK,15)
 q.box(-.153,-.038,.302,57.646,.551,24.867,base,M.CONCRETE,31)
 for(let s of [-1,1]){
  const p=q.sub(-.153+s*28.79,0,-s*pi/2)
  p.b.tri(p.p(-12.096,3.414,0),p.p(12.096,3.414,0),p.p(0,5.316,0),mortar,M.BRICK)
  for(let [x,w,h] of [[-9.239,3.991,.64],[-4.536,3.933,.612],[4.367,3.81,.18],[8.921,3.796,.47]]){
   panes(p,x,1.941,w,1.929,4,l,bronze,h)
   p.box(x,.941,.073,w+.113,.093,.194,0xcdbcaa,M.CONCRETE,61)
  }
  if(s>0)officeDoors(p,l,bronze,2.12,.123,2.931)
  if(l){
   for(let i=-5;i<=5;i++)p.box(i*2.155,4.94-.141*abs(i*2.155),.53,.152,.211,1.26,0x785843,M.PLANK,61)
   p.front(0,4.024,.026,1.618,.323,0x513e32,M.FLUTED_METAL)
  }
 }
 roof(q,l)
 front(q.sub(-.153,-12.102,pi),l,false)
 front(q.sub(-.153,12.706),l,true)
 landmark(b,l)
 landscape(q,l)
}
function extra(w,insert){
 insert(362,-739,landing,null,25)
 for(const r of rows)w.lotCars.push(...r.list)
}
export const willowStanford={id:57487,draw,walls,prepare,extra,grade:paving.grade,extent:[342,-753,419,-671]}
