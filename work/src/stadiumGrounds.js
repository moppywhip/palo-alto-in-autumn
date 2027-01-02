// Gate apron, concourse and Churchill frontage. The new installations on
// this strip all use the site datum from schoolFrame. The slight offset
// from the playing surface keeps the fence away from the outer lanes.
import {M,pi,TAU,cos,sin,atan2,hypot,rng,tint,ceil} from './palette.js'
import {seatRow} from './benches.js'
import {entryTower,hansenGate,palings} from './stadiumEntry.js'
import {sign} from './atlas.js'
import {hoop} from './props.js'
import {up} from './mesh.js'
import {bikeMark} from './junctions.js'
import {apron,churchillCrossings,cycleCurb,driveCenter,laneAngle,parkingEdge} from './stadiumDrive.js'
const iron=0x28292a,rail=0x4c514f,trim=0xc5b798,wall=0xe7dbc7,cedar=0x935838,
 bark=0x72563b,pine=0x2e6550,base=0x979082,ink=0x383735,silver=0x999e98,concrete=0xb4aa99
function wing(f,l,g,x,z,X,Z){
 const n=ceil(hypot(X-x,Z-z)/2.579)
 for(let i=0;i<n;i++){
  const a=i/n,b=(i+1)/n,p=x+(X-x)*a,q=z+(Z-z)*a
  palings(f,p,q,x+(X-x)*b,z+(Z-z)*b,1.993,l,g,.024,.138)
  if(g)continue
  f.box(p,1.188,q,.091,2.147,.092,iron,M.METAL)
  f.box(p,2.267,q,.119,.047,.117,iron,M.METAL)
 }
}
function pier(f,x,z,g){
 if(g){g.rect(f,x,z,.53,.53);return}
 f.box(x,1.265,z,.49,2.278,.49,wall,M.STUCCO)
 f.box(x,.339,z,.51,.425,.51,concrete,M.STONE)
 f.box(x,2.424,z,.556,.072,.556,trim,M.STONE)
}
function entrances(f,l,g){
 const q=entryTower(f),d=hansenGate(f)
 for(const s of [-1,1]){
  wing(q,l,g,s*2.656,-2.206,s*(s>0?5.034:7.629),-2.206)
  palings(q,s*1.482,-2.194,s*1.399,-3.676,2.029,l,g,.028,.134,true)
  if(g)continue
  const k=q.sub(s*1.481,-2.18,-pi*.5-s*.052)
  for(let j=0;j<12;j++){
   const h=t=>[t*1.485,2.178+.29*(1-cos(t*pi))*.5,0]
   k.beam(h(j/12),h((j+1)/12),.043,.046,iron,M.METAL)
   if(j>3&&l)k.box(j*1.485/12,(h(j/12)[1]+2.17)/2,0,.023,h(j/12)[1]-2.17,.023,iron,M.METAL)
  }
  k.box(1.482,2.317,0,.051,.302,.051,iron,M.METAL)
  for(let y of [.484,1.918])q.box(s*1.509,y,-2.229,.168,.12,.179,iron,M.METAL)
 }
 const z=61.226
 wing(f,l,g,-103.69,62.608,-84.49,62.057)
 wing(f,l,g,-84.49,62.057,-65.509,z-.006)
 wing(f,l,g,-53.908,z+.006,-40.3,61.188)
 for(let [x,d]of [[-103.69,62.608],[-96.61,62.41],[-88.891,62.182],[-73.466,61.564],[-40.3,61.188]])pier(f,x,d,g)
 if(g)return
 // Interlocking gray pavers and scored soldier-course border. Keep a
 // clear material break beyond the limit of the stonework.
 d.flat(0,.149,1.416,12.093,5.36,0xada594,M.BRICKWALK,[0,0,4.17,1.848])
 for(let s of [-1,1]){
  d.flat(0,.153,1.416+2.603*s,12.057,.14,0x958a78,M.STONE,[0,0,6.452,.08])
  d.flat(s*5.961,.154,1.416,.135,5.354,0x9e9382,M.STONE,[0,0,.087,2.686])
 }
 // Grooved curb warnings inside each painted return.
 for(let [x,z,a,w] of [[-104.077,64.692,.957,3.116],[-59.713,69.021,-.011,9.095],[-45.322,68.873,-.023,3.346]]){
  const t=f.sub(x,z,a)
  t.flat(0,.155,0,w,.624,0xeabd4b,M.MATTE)
  if(l>1){
   const n=ceil(w/.109)
   for(let i=0;i<n;i++)for(let j=-2;j<=2;j++)t.pole(((i+.5)/n-.5)*w,j*.115,.155,.008,.025,0xd79b36,M.MATTE,.022,5,false)
  }
 }
}
function litter(q,l,g){
 if(g){g.post(q,0,0,.349);return}
 q.pole(0,0,.136,.856,.326,0xa9a18f,M.AGGREGATE,.351,12)
 q.pole(0,0,.997,.126,.369,0x424341,M.METAL,.308,14)
 q.pole(0,0,1.115,.014,.244,0x242623,M.MATTE,.211,14)
 for(let s of [-1,1])q.box(s*.277,1.194,0,.046,.307,.359,rail,M.METAL)
 q.box(0,1.353,0,.623,.074,.541,rail,M.METAL)
 if(l){
  for(let s of [-1,1]){
   q.box(0,1.319,s*.252,.627,.068,.05,iron,M.METAL)
   q.pipe([s*.256,.91,.233],[s*.256,.228,.224],.013,base,M.METAL)
  }
 }
}
// Four-sided expanded metal tables and bent steel tubing as in the
// picnic space between the snack bar, scoreboard and north curve.
export function picnic(q,l,g){
 if(g){g.rect(q,0,0,1.989,1.991);return}
 q.box(0,.929,0,1.214,.078,1.196,pine,M.METAL)
 q.pole(0,0,.135,.774,.105,0x313c39,M.METAL)
 q.pole(0,0,.971,.011,.047,ink,M.METAL)
 for(let k=0;k<4;k++){
  const p=q.sub(0,0,k*pi/2)
  p.box(0,.582,.889,1.097,.075,.338,pine,M.METAL)
  for(let s of [-1,1]){
   let x=.34*s
   p.pipe([x,.545,.891],[x,.231,.842],.032,rail,M.METAL)
   p.pipe([x,.224,.848],[x,.224,.352],.032,rail,M.METAL)
   p.pipe([x,.222,.352],[x,.897,.318],.032,rail,M.METAL)
   if(l){
    p.box(x,.534,.886,.067,.032,.298,ink,M.METAL)
    p.box(x,.189,.808,.091,.086,.134,ink,M.METAL)
   }
  }
  if(l)p.box(0,.877,.509,.947,.047,.062,rail,M.METAL)
 }
}
function square(q,l){
 q.flat(0,.144,0,1.925,1.923,bark,M.SOIL,[0,0,1.09,1.09])
 for(let k=0;k<4;k++){
  const p=q.sub(0,0,pi*.5*k)
  p.box(-.063,.151,.917,1.833,.077,.126,concrete,M.CONCRETE)
  if(l)for(let j=-2;j<=2;j++)p.flat(j*.419,.191,.917,.011,.119,base)
 }
}
function bed(q,l,r){
 const n=l?32:16
 for(let j=0;j<n;j++){
  const a=j*TAU/n,b=(j+1)*TAU/n,p=t=>[cos(t)*r,.149,sin(t)*r]
  q.b.tri(q.p(0,.143,0),q.p(...p(b)),q.p(...p(a)),bark,M.SOIL,up)
  q.beam(p(a),p(b),.072,.078,concrete,M.STONE)
 }
 if(l){
  const R=rng(q.x+q.z*237)
  for(let i=0;i<48;i++){
   const a=R()*TAU,t=R.b(.15,r-.085)
   q.sub(t*cos(a),t*sin(a),R()*pi).flat(0,.153+R()*.003,0,.127,.041,tint(cedar,R.b(.78,1.41)),M.PLANK)
  }
 }
}
function seat(q,l,g){
 if(g){
  g.rect(q,0,0,2.853,.521)
  seatRow(g,q.sub(0,0,0,.146),'Stadium',3,.894,.487)
  return
 }
 for(let x of [-.98,.98]){
  q.box(x,.356,0,.128,.447,.147,iron,M.METAL)
  q.box(x,.188,0,.242,.086,.326,rail,M.METAL)
  q.box(x,.525,0,.082,.051,.49,rail,M.METAL)
 }
 for(let i=-2;i<=2;i++){
  let p=q.sub(0,.101*i)
  p.box(0,.589,0,2.864,.087,.094,tint(cedar,1+.061*sin(3.1*i+1)),M.PLANK)
  if(l)for(let x of [-.98,.98])p.pole(x,0,.631,.006,.01,silver,M.METAL)
 }
}
function divider(q,l,g){
 if(g){g.rect(q,0,0,.228,3.581);return}
 q.box(0,.384,0,.192,.527,3.53,0x888073,M.SPLITFACE)
 q.beam([0,1.113,-1.766],[0,.697,1.766],.09,.231,concrete,M.CONCRETE)
 for(let s of [-1,1]){
  const p=q.sub(0,0,s*pi*.5)
  p.b.quad(p.p(-1.764,.65,.096),p.p(1.764,.65,.096),p.p(1.764,.88+s*.207,.096),p.p(-1.764,.88-s*.207,.096),base,M.CONCRETE)
 }
 q.box(0,.598,-1.733,.197,.957,.083,base,M.CONCRETE)
 if(l)for(let x of [-.081,.081])q.pipe([x,1.162,-1.766],[x,.744,1.763],.012,rail,M.METAL)
}
export function concourse(f,l,g){
 entrances(f,l,g)
 if(!g){
  for(const [x,z]of [[-86.01,35.84],[-86.14,30.84],[-90.75,36.21],[-90.38,31.2]])square(f.sub(x,z),l)
  for(let [x,z,r]of [[-66.17,48.32,1.441],[-94.51,55.07,1.858],[-68.244,58.367,1.639],[-51.249,54.421,1.861],
   [-84.68,48.31,1.761],[-84.35,60.8,1.425],[-79.16,58.42,1.476],[-115.15,59.36,.926],[-110.7,66.99,.943]])bed(f.sub(x,z),l,r)
 }
 for(let [x,z,a] of [[-81.535,37.243,-.057],[-84.149,27.041,.025],[-89.662,26.688,0],[-91.242,40.419,.246],[-85.984,41.418,.144]])picnic(f.sub(x,z,a),l,g)
 for(let [x,z]of [[-79.277,34.827],[-70.129,47.112],[-98.101,41.101],[-88.454,28.695],[-100.939,59.886],[-51.477,51.451]])litter(f.sub(x,z),l,g)
 seat(f.sub(-63.899,49.931),l,g)
 seat(f.sub(-63.899,45.418),l,g)
 for(let x of [-65.463,-62.334])divider(f.sub(x,47.651),l,g)
 for(let [x,z,t]of [[-69.935,56.816,.625],[-70.819,57.621,.64],[-71.677,58.431,.64],[-72.605,59.197,.62]]){
  const q=f.sub(x,z,t,.112)
  if(g)g.rect(q,0,0,.744,.196)
  else hoop(q,l,x===-70.819?0x537266:x===-72.605?0x97603a:0)
 }
}


// The dark ogee panel facing Churchill. Greenery, two legs and a small
// redwood mark between the words are distinct from the iron stadium gate.
function fieldSign(f,l,g){
 const q=f.sub(98.167,-4.025,-pi*.5-.026),wood=0x513935,rim=0x392c29,enamel=0xece5d9
 if(g){g.rect(q,0,0,3.523,.283);return}
 for(let s of [-1,1]){
  q.box(.994*s,.959,-.092,.112,1.697,.137,rim,M.PLANK)
  q.box(1.29*s,1.775,-.102,.094,1.575,.12,wood,M.PLANK)
  for(let h of [1.452,2.28])q.box(.793*s,h,-.102,1.513,.108,.086,wood,M.PLANK)
 }
 // Four tight corner rounds, and a wide low crown.
 const edge=[]
 for(let i=0;i<=4;i++){
  const a=(i/4-1)*pi/2
  edge.push([1.517+cos(a)*.187,1.205+sin(a)*.187])
 }
 for(let i=0;i<=4;i++)edge.push([1.517+.187*cos(pi*i/8),2.358+.187*sin(pi*i/8)])
 for(let i=0;i<=10;i++)edge.push([.735*cos(pi*i/20),2.549+.403*sin(pi*i/20)])
 edge.push(...edge.slice(0,-1).reverse().map(([x,y])=>[-x,y]))
 for(let i=0;i<edge.length;i++){
  let p=edge[i],v=edge[(i+1)%edge.length]
  let a=z=>q.p(...p,z),b=z=>q.p(...v,z)
  q.b.tri(q.p(0,1.756,.078),a(.078),b(.078),wood,M.PLANK,[-q.v,0,q.u],[0,0,p[0],p[1]-1.756,v[0],v[1]-1.756])
  q.b.tri(q.p(0,1.756,-.067),b(-.067),a(-.067),wood,M.PLANK)
  q.b.quad(a(.078),a(-.067),b(-.067),b(.078),rim,M.PLANK)
 }
 for(let s of [-1,1]){
  sign(q,.868*s,2.136,.084,1.113,.367,s===1?'ALTO':'PALO',enamel,'Fraunces',640,1)
  if(l)for(let y of [1.162,2.427])q.disk(s*1.572,y,.086,.016,.016,0xa39b86)
 }
 sign(q,0,1.798,.085,1.056,.15,'HIGH SCHOOL',enamel,'Serif',620,1)
 sign(q,0,1.502,.085,3.108,.297,'Howard C. “Hod” Ray',enamel,'Serif',673,1)
 sign(q,0,1.193,.085,2.064,.231,'ATHLETIC FIELD',enamel,'Serif',583,2)
 q.front(0,2.291,.088,.021,.825,enamel)
 q.front(0,1.947,.09,.28,.022,enamel)
 if(l)for(let i=0;i<11;i++){
  let y=2.864-.0711*i,r=.026+.011*i
  for(let s of [-1,1]){
   q.beam([0,y,.088],[r*s,y-.116,.088],.016,.012,enamel)
   q.beam([r*s*.239,y-.055,.088],[r*s*.582,y-.126,.088],.009,.011,enamel)
  }
 }
}
export function border(f,l,g,fence){
 fieldSign(f,l,g)
 // Openings at the path to the visiting side, the maintenance apron
 // and the back of the home stands, beyond the home bench stairs.
 const line=(x,z,X,Z,h=1.907)=>fence(f,g,x,z,X,Z,h,l,false,rail,.137)
 line(96.03,-43.792,97.219,20.816,1.861)
 line(97.219,20.816,98.186,53.269,1.861)
 line(96.03,-43.792,82.197,-49.896)
 // The old fence cut across both lanes of the Embarcadero path.
 // Return it along the outer straight, just inside the path shoulder.
 line(82.197,-49.896,72.016,-50.871)
 line(72.016,-50.871,27.71,-49.157)
 line(27.71,-49.157,-20.741,-49.308)
 line(-20.741,-49.308,-74.437,-47.518)
 line(-74.437,-47.518,-88.479,-34.541)
 line(-88.479,-34.541,-89.945,-6.312)
 line(-89.945,-2.378,-90.48,21.267)
 line(-90.48,21.267,-92.413,28.952)
 line(-40.347,61.215,-9.212,61.073,2.002)
 // Stay inside the row of trunks behind the grandstand. The access
 // break opposite the stairs remains open to the cycle track.
 line(-9.212,61.073,25.893,58.013,2.002)
 line(25.893,58.013,37.626,57.212,2.002)
 line(41.162,56.889,68.947,53.863)
 line(68.947,53.863,88.766,53.316)
 line(88.766,53.316,98.148,53.269)
 litter(f.sub(101.939,.847),l,g)
 if(g)return
 const a=f.sub(96.628,-2.784,pi/2-.026)
 // Leaf fall and dappled earth between the fence and the sidewalk.
 for(let i=-5;i<=5;i++){
  const v=a.sub(6.042*i,-1.571+.234*sin(i))
  v.flat(0,.127,0,6.041,7.76+.21*sin(2*i),tint(0x705840,1+.035*cos(i)),M.SOIL,[i*1.735,0,(i+1)*1.735,2.366])
 }
 const R=rng(91568)
 if(l)for(let j=0;j<367;j++){
  let u=R.b(-31,33),z=R.b(-5.85,1.825)
  let t=a.sub(u,z,R()*pi)
  t.flat(0,.128+R()*.006,0,R.b(.042,.123),.04,tint(j%3?0xbe8545:0x8a652a,R.b(.78,1.22)),M.LITTER)
 }
}
function stripe(f,x,z,X,Z,w,c,y=.136){
 let a=atan2(Z-z,X-x),d=hypot(X-x,Z-z)
 f.sub((x+X)*.5,(z+Z)*.5,a).flat(0,y,0,d,w,c,M.WHITELINE,[0,0,d/4.61,.046])
}
export function dropoff(f,l){
 apron(f)
 const red=0xaa4834,yellow=0xd7b549,white=0xd8d0c1
 for(let [x,z,X,Z]of [[-118,73.381,-86,73.412],[-76.326,73.379,-57.99,73.448],[-57.99,73.448,-53.48,driveCenter(-53.48)]]){
  for(let s of [-1,1])stripe(f,x,z+s*.117,X,Z+s*.117,.093,yellow)
 }
 for(let [x,z,X,Z]of [[-101.275,68.805,-86.172,69.079],[-76.37,69.251,-65.84,69.462],[-53.366,cycleCurb(-53.366),-47.251,cycleCurb(-47.251)],[-43.402,cycleCurb(-43.402),28.357,cycleCurb(28.357)],[32.26,cycleCurb(32.26),101.21,cycleCurb(101.21)]]){
  const q=f.sub((x+X)/2,(z+Z)/2,atan2(Z-z,X-x))
  q.box(0,.169,0,hypot(x-X,z-Z),.104,.16,red,M.CONCRETE)
  if(l)q.box(0,.185,-.119,hypot(x-X,z-Z),.107,.128,concrete,M.CONCRETE)
 }
 // Each crossing spans the flaring drive. Both ends meet a clear
 // section of the curb, with the receiving path behind the wheel stops.
 const [west,east]=churchillCrossings
 for(const [a,b] of [[-53.48,west-1.97],[west+1.97,east-1.97],[east+1.97,103.61]]){
  for(const side of [-.116,.116])stripe(f,a,driveCenter(a)+side,b,driveCenter(b)+side,.093,yellow)
 }
 for(const u of churchillCrossings){
  const a=cycleCurb(u)+.09,b=parkingEdge(u)-.1,d=b-a
  const q=f.sub(u,(a+b)/2,laneAngle)
  for(const s of [-1,1])q.flat(s*1.802,.144,0,.124,d,white,M.WHITELINE)
  for(let i=-4;i<=4;i++)q.flat(0,.143,i*d/9,3.55,.173,white,M.WHITELINE)
 }
 // Split the asphalt bicycle lane from the band along the fence.
 // White flexible posts and the diagonal transition at Churchill sit
 // outside the cyclists' through line.
 stripe(f,-51.4,66.669,98.893,57.419,.098,white)
 // Keep both wheels of the last bike symbol on asphalt. The
 // diagonal concrete landing crosses the lane just before 95 m.
 for(const u of [-39.04,-35.34,67.56,92.246]){
  const v=66.669-(u+51.4)*9.25/150.293
  bikeMark(f.sub(u,v-1.458,pi/2+laneAngle,.11),l)
 }
 if(l){
  for(let u=-51.21;u<101;u+=2.935){
   if(churchillCrossings.some(x=>Math.abs(x-u)<2.303))continue
   const v=cycleCurb(u)-.432
   f.pole(u,v,.127,.067,.123,0x3b3b38,M.MATTE,.112,7)
   f.pole(u,v,.193,.693,.048,white,M.MATTE,.043,6)
   if(l===2)for(const h of [.687,.79])f.pole(u,v,h,.05,.05,0xc7c5be,M.METAL,.05,6)
  }
  stripe(f,94.45,55.064,99.08,57.376,.116,white)
  for(let i=0;i<4;i++){
   const u=95.383+i*1.12
   stripe(f,u,55.043-i*.054,u+.134,55.453+i*.554,.073,white)
  }
 }
 // White hash marks on the no-parking wedge outside the tower.
 for(let i=0;i<13;i++){
  let u=-109.86+i*.94
  stripe(f,u,68.926,u-1.724,66.734,.077,white,.144)
 }
 stripe(f,-110.041,69.018,-98.594,69.018,.103,white)
 // Painted arrow heads facing the entrance and the through lane.
 for(let i of [0,1]){
  let a=f.sub(-61.846+i*6.909,71.369,-.014)
  a.flat(.141,.137,0,1.888,.343,white,M.WHITELINE)
  a.b.tri(a.p(-1.563,.137,0),a.p(-.79,.137,.714),a.p(-.79,.137,-.714),white,M.WHITELINE,up)
  if(i)stripe(a,.863,0,1.661,-.963,.317,white)
 }
}
