// Last photographed office at 68 Willow Road. See references/willowApproach.md
// for the approved housing proposal and survey date used here.
import {Frame} from './mesh.js'
import {M,pi,rng,abs,round,min,max,tint} from './palette.js'
import {bush,tuft} from './garden.js'
import {sign} from './atlas.js'
import {willowPark} from './willowApproachAprons.js'
import {row} from './willowApproachParking.js'
import {willowGrove,clearPlanted} from './willowApproachCanopy.js'
import {span,ring,pavement,square,facet,skirt,panes,officeDoors,planting} from './willowApproachCraft.js'

const at=b=>new Frame(b,470,-754,-.2583),f=at(null)
const brick=0xa9614d,cap=0xc7bda6,metal=0x493a31,ash=0xac8059,oak=0x816043
const paving=pavement()
const footprint=[-22.612,21.59,5.898,21.59,5.898,29.28,23.224,29.28,23.224,-21.474,
 18.064,-21.474,18.064,-26.798,-8.342,-26.798,-8.342,-14.201,-22.612,-14.201]
const entry=q=>q.sub(23.224,-11.123,-pi/2)
const nameplate=q=>q.sub(32.404,-21.598,-2.462)
const walk=0xcab9a3,stone=0xb9ae9f

// The two shallow steps lead to the door in the long eastern apron.
// The opposing side meets Willow Place in a much smaller garden path.
paving.put(entry(f),[-3.74,4.353,3.721,4.353,3.721,-.329,-3.74,-.329],.454,walk,M.AGGREGATE)
paving.put(entry(f),square(-.367,4.54,3.985,.382),.352,stone)
paving.put(entry(f),square(-.374,4.934,3.992,.411),.246,walk)
paving.put(entry(f),[-2.695,8.676,3.013,10.552,2.358,5.122,-2.64,5.122],.163,walk)
paving.put(f,[-24.965,-13.598,-7.953,-13.598,-7.953,-20.995,-23.199,-20.995,
 -23.199,-19.435,-26.713,-19.435,-26.713,-15.643,-24.965,-15.643],.178,0xbba78e,M.AGGREGATE)
paving.put(f,[-40.403,-13.174,-31.661,-13.508,-25.322,-15.691,-25.534,-17.502,
 -32.287,-15.713,-40.77,-15.485],.159,walk)
paving.put(f,[-24.965,-18.365,-25.205,-22.56,-26.517,-26.154,-29.754,-30.463,-30.984,-30.169,
 -28.113,-25.229,-26.981,-22.097,-26.769,-18.171],.161,walk)
paving.put(f,[-22.81,25.073,4.625,25.073,4.625,22.892,-22.81,22.892],.162,walk)
paving.put(f,[2.781,45.236,5.19,45.302,5.194,22.784,2.781,22.784],.164,walk)
paving.put(f,[5.189,39.306,17.907,38.682,19.678,37.552,21.161,35.369,21.538,29.124,5.189,29.124],.168,0xbba082,M.TRAVERTINE)
paving.put(f,[-31.967,14.817,-23.669,14.66,-23.632,22.672,-21.983,24.616,-21.129,24.121,-22.47,22.141,-22.489,12.893,-32.36,13.127],.165,walk)
const foot=[41.526,-28.712,37.91,-23.29,36.01,-18.57,34.767,-13.45,34.753,-10.97,33.067,-5.742,30.351,-2.326,29.182,.547,
 26.362,9.157,25.594,13.709,24.689,21.258,24.495,28.514,23.655,34.279,21.637,38.575,18.973,41.091,
 15.983,42.916,11.968,44.209,7.123,44.983,5.297,45.197]
function ribbon(flat,w){
 const a=[]
 for(let j=flat.length-2;j>=0;j-=2){
  const i=j>0?j-2:j,k=j<flat.length-2?j+2:j
  const dx=flat[k]-flat[i],dz=flat[k+1]-flat[i+1],d=w/Math.hypot(dx,dz)
  a.push(flat[j]-dz*d,flat[j+1]+dx*d)
 }
 return flat.concat(a)
}
paving.put(f,ribbon(foot.slice(10),1.504),.156,walk)
// Retain the map's parking surface IDs for the approach from Willow Place,
// the long aisle, the creek return and the separate east entrance.
const lane=[-32.74,54.071,-14.308,52.384,5.826,51.231,11.604,50.62,17.947,48.981,23.544,45.737,
 27.872,39.67,30.294,31.623,30.478,21.127,31.864,15.818,36.623,3.222,40.512,-7.974,42.987,-20.309,45.812,-25.759,
 ...foot,-1.934,45.632,-12.305,46.609,-27.284,47.294,-30.884,47.901]
const forecourt=[-49.158,-22.592,-40.311,-24.581,-39.16,-28.504,-44.86,-26.329]
const west=[-60.135,-22.451,-50.497,38.274,-30.364,35.453,-40.311,-24.581,-49.158,-22.592,-51.88,-25.86]
const south=[-50.497,38.274,-49.415,45.849,-42.243,44.981,-40.026,54.564,-32.74,54.071,-30.884,47.901,-28.811,46.91,-30.364,35.453]
const east=[40.512,-7.974,36.623,3.222,31.864,15.818,37.422,18.217,46.228,-5.962]
const bays=[
 row(f.sub(-59.125,-21.081,pi/2-.159),21,2.723,[[0,0,0x242626,1],[3,10,0x565754],[4,8,0xa4a4a3],[6,1,0xfffcf3],[9,2,0xb5b0a9],[10,5,0x8b2821],[12,6,0x30404a],[17,10,0x313032],[19,8,0xb3b5b7]],-1,false),
 row(f.sub(-31.331,33.561,-pi/2-.164),20,2.615,[[1,4,0x353b3b],[3,3,0xedece9,1],[4,2,0x2c323a],[6,0,0x24272c],[7,6,0x313435,1],[8,2,0xf0eadb],[9,1,0x5a6261],[11,10,0x2f3c51],[19,4,0x3a3837]],16,false),
 row(f.sub(36.915,17.315,-pi/2+.347),9,2.633,[[1,3,0x323339],[2,8,0xebe9db],[7,1,0xfefdf5],[6,10,0x565d64],[8,11,0x353435]],4,false)
]
function prepare(data){
 willowGrove(data)
 willowPark(data)
 const surfaces=[ring(f,footprint),...paving.slabs.map(t=>t.points),
   ring(nameplate(f),square(0,1,8,6.31)),ring(f,square(-28.533,-24.625,7.103,10.437))]
 for(let [key,s] of [[405.337,west],[416.359,forecourt],[430.345,south],[448,lane],[504.18,east]]){
  const patch=data.s.find(a=>a[0]===6&&a[1][0]===key)
  if(patch){patch[1]=ring(f,s);surfaces.push(patch[1])}
 }
 clearPlanted(data,surfaces)
}

const columns=[[-24.831,-15.92],[-24.831,-19.148],[-10.681,-19.932],[-18.33,-19.932]]
function walls(g){
 g.poly(ring(f,footprint))
 g.rect(nameplate(f),0,0,6.127,.418)
 g.post(nameplate(f),-.44,.664,.133)
 for(let [x,z] of columns)g.rect(f,x,z,.306,.306)
 for(let x of [-2.39,1.666])g.rect(entry(f),x,4.627,.084,1.667)
 for(let x of [19.142,24.484])g.rect(f,x,-27.627,.203,.203)
 for(let r of bays)r.reserve(g)
}
function landmark(q,l){
 const p=nameplate(q),w=6.127
 p.box(0,.618,0,w,1.127,.418,brick,M.BRICK,15)
 p.box(0,1.171,0,w+.044,.067,.443,0xb16a50,M.BRICK)
 sign(p,-1.622,.883,.224,2.31,.317,'68 WILLOW',0xe6dfc6,'Serif',720,2)
 if(l){
  p.front(-1.63,.667,.219,2.395,.022,0xdbd3ba)
  for(let x of [-2.437,-.892])p.box(x,.246,.492,.186,.331,.187,metal,M.METAL,31)
  const s=p.sub(-.44,.664,.182)
  s.pole(0,0,.083,2.021,.04,0x777973,M.METAL)
  s.box(0,1.906,0,.538,.726,.068,0x605d54,M.METAL)
  s.front(0,1.987,.042,.51,.516,0xefe7d9)
  sign(s,0,2.056,.055,.404,.066,'PRIVATE',0x752827,'Sans',750)
  sign(s,0,1.951,.055,.438,.067,'PARKING',metal,'Sans',740)
 }
}
function roof(q,l){
 // The membrane rises to an off-centre ridge. The louvred plant well
 // interrupts that ridge, under two separate equipment screens.
 const C=-1.141,H=5.386
 const rise=(x,z)=>H-(x<C?(C-x)*.0868:(x-C)*.0795)
 const left=[-24.013,22.984,C,22.984,C,5.288,-7.244,5.288,-7.244,-3.187,C,-3.187,
  C,-27.991,-9.483,-27.991,-9.483,-14.804,-24.013,-14.804]
 const right=[C,22.984,4.711,22.984,4.711,30.972,24.742,30.972,24.742,-23.087,
  19.002,-23.087,19.002,-27.991,C,-27.991,C,-3.187,6.621,-3.187,6.621,5.288,C,5.288]
 facet(q,left,x=>H+(x-C)*.0868,0xdbd7c7,M.GRAVEL,.195,0x88765e)
 facet(q,right,x=>H-(x-C)*.0795,0xdad4c3,M.GRAVEL,.195,0x88765e)
 skirt(q,[-24.013,22.984,C,22.984,4.711,22.984,4.711,30.972,24.742,30.972,24.742,-23.087,
  19.002,-23.087,19.002,-27.991,C,-27.991,-9.483,-27.991,-9.483,-14.804,-24.013,-14.804],rise,.262,cap,M.METAL)
 const well=[-7.244,-3.187,C,-3.187,6.621,-3.187,6.621,5.288,C,5.288,-7.244,5.288]
 q.flat(-.3115,3.854,1.0505,13.865,8.475,0x787569,M.GRAVEL)
 for(let i=0,j=well.length-2;i<well.length;j=i,i+=2){
  const x=well[j],z=well[j+1],X=well[i],Z=well[i+1]
  q.b.quad(q.p(x,3.83,z),q.p(X,3.83,Z),q.p(X,rise(X),Z),q.p(x,rise(x),z),0xbdb8ab,M.METAL)
 }
 for(let [x,z,w,d,y] of [[-1.68,-.92,6.87,2.64,5.511],[-2.273,2.529,6.608,2.431,5.64],[16.239,17.819,3.886,7.348,5.248]]){
  q.box(x,(3.788+y)/2,z,w,y-3.788,d,0xb4ab98,M.METAL,31)
  q.flat(x,y+.012,z,w-.134,d-.127,0x797971,M.FLUTED_METAL)
  if(l)for(let s of [-1,1])q.pole(x+(w>d?s*1.683:0),z+(w>d?0:s*1.773),y+.008,.065,.864,0x605d55,M.METAL,.832,11,'end')
 }
 // Three blue-black panel banks wrap the west side of the equipment.
 for(let [x,z,n,t]of [[-13.192,-13.11,3,19],[-8.219,-13.107,2,4],[-8.226,5.722,4,4],[-3.681,12.635,1,4]]){
  const w=n*1.634,d=t*1.654,dx=x>C?-.0795:.0868
  const height=(x,z)=>H+(x-C)*dx+.255
  facet(q,[x,z+d,x+w,z+d,x+w,z,x,z],height,0x414b55,M.GLASS,.119,metal)
  skirt(q,[x,z+d,x+w,z+d,x+w,z,x,z],height,.25,0xa39c8b,M.METAL)
  if(l){
   for(let i=0;i<=n;i++){
    const u=x+i*1.634
    q.box(u,height(u)+.008,z+d*.5,.033,.042,d-.064,0xb0ac9c,M.METAL,29)
   }
   for(let j=0;j<=t;j++){
    const v=z+.036+j/t*(d-.072)
    q.beam([x,height(x)+.025,v],[x+w,height(x+w)+.025,v],.026,.038,0x9d9b8c,M.METAL)
   }
  }
 }
 // The trellis is framed into the return beam under the rake.
 for(let x of [19.142,24.484]){
  q.box(x,1.667,-27.627,.203,3.191,.203,oak,M.PLANK,31)
  q.box(x,3.252,-25.313,.23,.254,5.382,ash,M.PLANK,61)
 }
 q.box(21.831,3.217,-27.727,5.736,.31,.17,cap,M.PLANK,61)
 if(!l)return
 for(let [x,z]of [[-3.37,-10.769],[-3.37,-8.332],[-3.37,-6.479],[8.371,1.212],[8.371,-2.188],[4.756,-11.339]]){
  q.box(x,rise(x)+.12,z,.574,.508,1.213,0xb2ae99,M.METAL,31)
  q.box(x,rise(x)+.371,z,.638,.102,1.255,0xccc7b9,M.METAL,31)
 }
 for(let i=0;i<8;i++)q.box(21.637,3.395,-27.523+i*.563,6.107,.147,.114,0x8b7353,M.PLANK)
}
function wallsAndGlass(q,l){
 const H=x=>5.372-(x< -1.141?(-1.141-x)*.0868:(x+1.141)*.0795)
 const wall=(x,z,X,Z)=>{
  if((x+1.141)*(X+1.141)<0){wall(x,z,-1.141,z);wall(-1.141,z,X,Z);return}
  q.b.quad(q.p(x,.034,z),q.p(X,.034,Z),q.p(X,H(X)-.145,Z),q.p(x,H(x)-.145,z),brick,M.BRICK)
 }
 for(let i=0,j=footprint.length-2;i<footprint.length;j=i,i+=2)wall(footprint[j],footprint[j+1],footprint[i],footprint[i+1])
 // Tall clear panels by the lawn, grouped lights in brick and timber on
 // the upper drive. The shaded ends carry bands of clear transom glass.
 for(let [x,z,a,n,u,w,h] of [
  [-22.612,0,pi/2,3,-11.05,1.433,.173],[-22.612,0,pi/2,5,-4.526,1.391,0],
  [-22.612,0,pi/2,6,6.446,1.437,.29],[-22.612,0,pi/2,5,16.021,1.461,.241],
  [0,-26.798,pi,4,-14.894,1.338,.347],[0,-26.798,pi,4,-7.622,1.229,0],
  [0,-26.798,pi,4,-.918,1.417,.163],[0,-26.798,pi,3,5.617,1.337,.627],
  [0,21.59,0,4,-17.243,1.642,.425],[0,21.59,0,5,-6.373,1.636,.189],[0,21.59,0,3,2.638,1.669,.136],
  [0,29.28,0,4,9.354,1.293,0],[0,29.28,0,5,19.061,1.358,.271],
  [23.224,0,-pi/2,4,-24.556,1.327,1],[23.224,0,-pi/2,5,-15.77,1.513,.29],
  [23.224,0,-pi/2,6,-6.471,1.439,.262],[23.224,0,-pi/2,5,4.261,1.338,.251],
  [23.224,0,-pi/2,4,16.381,1.33,.212]
 ]){
  const p=q.sub(x,z,a),group=n*w
  panes(p,u,1.724,group,2.774,n,l,metal,h,.147,.085)
  p.box(u,.265,.071,group+.147,.179,.196,0xb6a78f,M.CONCRETE,61)
  if(l){
   p.box(u,2.649,.18,group-.053,.069,.067,metal,M.MATTE,61)
   for(let s of [-1,1])p.box(u+s*(group/2+.136),1.742,.118,.177,3.181,.301,oak,M.PLANK,29)
  }
 }
 for(let [x,z,a,w] of [[-22.612,.373,pi/2,1.308],[2.101,-26.798,pi,1.06],[-1.116,21.59,0,1.613],[5.898,25.176,pi/2,6.329],[-11.879,-14.201,pi,5.154],[-19.842,-14.201,pi,3.739]]){
  const p=q.sub(x,z,a)
  p.box(0,1.693,.084,w,3.141,.197,ash,M.VERTICAL_SIDING,29)
  if(l){
   const n=round(w/.237)
   for(let i=1;i<n;i++)p.box((i/n-.5)*w,1.743,.19,.043,3.034,.087,tint(ash,1.192),M.PLANK,29)
  }
 }
 officeDoors(q.sub(13.698,29.28),l,metal,2.172,.174,2.912)
 officeDoors(entry(q),l,metal,2.516,.459,3.084)
 officeDoors(q.sub(-16.274,-14.201,pi),l,metal,2.375,.184,2.922)
 for(let [x,z,a,w]of [[-22.612,3.695,pi/2,35.919],[23.224,3.91,-pi/2,50.366]]){
  const p=q.sub(x,z,a)
  p.box(0,3.227,.833,w,.21,.149,oak,M.PLANK,61)
  if(l)for(let i=0;i<=round(w/2.174);i++){
   const u=(i/round(w/2.174)-.5)*(w-.342)
   p.box(u,3.189,.78,.163,.217,1.391,0x956944,M.PLANK,61)
  }
 }
}
function canopy(q,l){
 // This is the deep, level porch on the parking side. It crosses under
 // the low roof and extends over the wood-panelled door surround.
 for(let [x,z] of columns){
  q.box(x,1.662,z,.311,3.16,.312,oak,M.PLANK,31)
  if(l)q.box(x,.277,z,.38,.271,.389,0x8d7767,M.METAL,31)
 }
 q.box(-16.36,3.153,-17.656,14.493,.268,6.574,cap,M.PLANK)
 q.box(-24.67,3.147,-17.531,2.15,.27,4.732,cap,M.PLANK)
 q.box(-16.364,3.297,-17.661,14.425,.029,6.479,0xd5d1c3,M.GRAVEL,31)
 if(l){
  for(let i=0;i<19;i++){
   const x=-23.346+i*.779
   q.box(x,2.968,-17.524,.092,.152,6.577,0x856246,M.PLANK,47)
  }
  q.box(-16.399,2.816,-19.944,14.307,.24,.153,oak,M.PLANK)
  for(let z of [-15.91,-19.153])q.box(-24.599,2.902,z,2.169,.266,.229,oak,M.PLANK)
  for(let x of [-22.178,-16.372,-10.913]){
   q.pole(x,-18.031,2.856,.224,.125,metal,M.METAL,.115,8,false)
   q.pole(x,-18.031,2.786,.092,.102,0xeace8e,M.GLOW,.108,8,true)
  }
 }
}
function doorTerrace(q,l){
 const p=entry(q)
 for(let x of [-2.39,1.666]){
  for(let z of [4.003,5.257])p.pipe([x,.13,z],[x,z>5?1.099:1.351,z],.023,metal,M.METAL,.023,7,false)
  p.pipe([x,1.389,3.743],[x,1.084,5.442],.031,metal,M.METAL)
 }
 for(let s of [-1,1]){
  const x=s*1.474
  p.box(x,1.768,.122,.183,2.641,.27,oak,M.PLANK,61)
  if(l){
   p.box(s*2.064,2.283,.127,.182,.372,.147,0x3d352e,M.METAL,31)
   p.front(s*2.064,2.298,.207,.107,.268,0xebd39c,M.GLOW)
  }
 }
 if(l===2){
  for(let z of [4.338,4.711,5.101])p.flat(-.356,z<4.5?.459:z<4.9?.357:.251,z-.049,3.846,.047,0x5c544b)
  p.flat(0,.463,1.012,2.101,1.125,0x564937,M.FABRIC)
  for(let v of [2.096,3.747])p.flat(0,.458,v,7.462,.015,0x867c6b)
 }
}
function garden(q,l){
 const r=rng(4558)
 const verge=[
  [-38.115,-11.71,-32.561,-11.714,7,.72,.546,0x66833e,0xb78936],
  [-27.514,-18.831,-31.711,-18.045,6,.858,.729,0x526d36],
  [-23.367,-21.516,-10.454,-22.611,15,.789,.843,0x677d47,0xb1573a],
  [-8.451,-28.668,10.616,-28.811,16,1.18,.743,0x52653b],
  [14.223,-29.137,20.678,-30.682,6,1.094,.777,0x687c40],
  [25.494,-20.635,28.815,-16.175,7,.887,.671,0x6d7d37,0xdda356],
  [28.438,-15.486,30.91,-14.446,4,.745,.591,0x55713a],
  [25.483,-6.621,27.44,-1.11,6,1.04,.787,0x5e7931,0xb95e41],
  [29.158,-5.607,28.346,-2.707,5,.561,.397,0x808645],
  [24.386,1.465,24.346,11.566,10,.777,.491,0x6a763c],
  [-22.487,27.395,1.137,27.881,17,1.248,.92,0x5b773e,0x984932]
 ]
 for(let [x,z,X,Z,n,w,h,c,flowers] of verge)planting(q,l,x,z,X,Z,n,w,h,c,r()*8791,flowers)
 const p=nameplate(q)
 planting(p,l,-2.902,.53,-1.066,.56,4,.474,.533,0x758446,594,0xb45436)
 planting(p,l,.221,.527,2.859,.588,6,.471,.493,0x617332,733,0xc09345)
 for(let [x,z,a]of [[-31.17,-17.48,.6],[-17.32,-24.4,2],[26.72,-4.21,2.5],[-21.88,34.65,-1]]){
  for(let i=0;i<9;i++){
   const t=a+i*.509,u=x+1.318*Math.cos(t),v=z+1.392*Math.sin(t)
   bush(q,u,.102,v,r.b(.537,.863),r.b(.477,.838),r.pick([0x566d39,0x6d803a,0x628344]),r,l?1:0)
   if(l===2)tuft(q,x+1.878*Math.cos(t),.105,z+1.86*Math.sin(t),.839,r.b(.4,.77),r.pick([0x8b944a,0xa69048,0x467253]),r)
  }
 }
}
function parking(b,l){
 const q=at(b)
 for(const r of bays)r.draw(b,l)
 // The driveway by the eastern door has a red curb and separated walk.
 const p=foot
 for(let j=0;j<p.length-2;j+=2){
  const edge=span(q,p[j],p[j+1],p[j+2],p[j+3])
  const x0=-edge.len/2+.027,x1=edge.len/2-.027
  if(x1>x0)edge.box(0,.165,.01,x1-x0,.111,.146,j<12?0xad4e39:0xbda992,M.CONCRETE,31)
  if(l===2&&j<10){
   const n=round(edge.len/1.784)
   for(let k=0;k<n;k++)edge.flat(((k+.5)/n-.5)*edge.len,.162,.881,.022,1.402,0x928571)
  }
 }
 if(!l)return
 for(let [x,z,X,Z] of [[40.637,-25.735,38.117,-21.145],[38.117,-21.145,36.336,-16.191],[36.336,-16.191,34.537,-9.509]]){
  const q1=span(q,x,z,X,Z)
  q1.flat(0,.131,0,q1.len-.047,.117,0xdab44d,M.WHITELINE)
 }
}
function draw(b,rec,l){
 const q=at(b)
 paving.draw(b)
 wallsAndGlass(q,l)
 canopy(q,l)
 roof(q,l)
 doorTerrace(q,l)
 landmark(q,l)
 parking(b,l)
 garden(q,l)
}
function extra(w){
 for(let r of bays)w.lotCars.push(...r.list)
}
export const willowRoadOffice={id:57438,draw,prepare,extra,walls,grade:paving.grade,extent:[394,-810,538,-683]}
