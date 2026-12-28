// Twin covered walks and dark water in the original quatrefoil basin.
// The point survey shows a low bowl and basal pool. Water overflows a
// few places on the lip, with no tall bronze spout.
import {Frame} from './mesh.js'
import {cycle} from './props.js'
import {pi,TAU,sin,cos,tint,rng,M} from './palette.js'
import {spandrel,niche,lime,cream,stone,varsityGate} from './varsityPortal.js'
import {varsityStage} from './varsityLobby.js'
import {racks,atGate,atStage,atFountain,atSeat,benches,cloister,sideWall,pierX,entryZ,portalZ,stageZ,half,pitch} from './varsityPlan.js'

const metal=M.METAL,ivory=M.LIMESTONE,sides=[-1,1],iron=0x413d33
const clay=0xbc7557,pine=0x594330,cap=0x593e2d,shade=0xffe2b9
function basin(q,l){
 // Quarter template, reflected around both axes. Shadow joints follow
 // stone courses between the long sides, rounded ears and shoulders.
 const shape=[[0,1.34],[.109,1.327],[.232,1.273],[.319,1.193],[.377,1.079],
  [.548,1.079],[.548,.784],[.591,.631],[.638,.384],[.693,.241],[.707,0]]
 const outline=[]
 for(let j=0;j<4;j++)for(let i=0;i<shape.length-1;i++){
  const [x,z]=shape[j%2?shape.length-1-i:i]
  outline.push([j<2?x:-x,j===0||j===3?z:-z])
 }
 const stone=0xcfb691,water=0x32646c
 const p=(i,k,h)=>{
  const [x,z]=outline[i%outline.length]
  return q.p(x*k,h,z*(k*.51+.49))
 }
 const bands=[[1,.163,0xa7895f],[.978,.201,0xb2916b],[.955,.372,stone],[1,.384,0xe2c9a3],
  [1,.435,0xc8ae87],[.978,.451,0xe1c7a4],[.757,.449,0x907247],[.748,.399,0x44828a],[.75,.277,0x427077]]
 for(let j=0;j<outline.length;j++){
  for(let i=1;i<bands.length;i++){
   const [k,h,c]=bands[i-1],[K,H]=bands[i]
   q.b.quad(p(j,k,h),p(j+1,k,h),p(j+1,K,H),p(j,K,H),tint(c,.939+.072*cos(j*2.86)),i>7?ivory:M.AGGREGATE)
  }
  q.b.tri(q.p(0,.376,0),p(j,.751,.376),p(j+1,.751,.376),water,48,[0,1,0])
 }
 q.box(0,.467,0,.339,.235,.37,0x976e49,M.AGGREGATE)
 const profile=[[.569,.161],[.604,.173],[.642,.127],[.696,.166],[.745,.177],[.774,.161],[.854,.112],[.909,.112],[.969,.181],
  [1.026,.307],[1.095,.392],[1.129,.421],[1.156,.415],[1.166,.445],[1.191,.456],[1.217,.451],[1.228,.402]]
 for(let i=1;i<profile.length;i++){
  const [y,r]=profile[i-1],[Y,R]=profile[i]
  q.pole(0,0,y,Y-y,r,tint(0xaa9066,.9+.14*cos(i)),M.AGGREGATE,R,l===2?24:13,false)
 }
 q.pole(0,0,1.208,.014,.41,water,48,.404,22,true)
 if(!l)return
 const r=rng(456971)
 for(let k=0;k<13;k++){
  const a=TAU*k/13+r.b(-.1,.1),t=q.sub(0,0,a)
  t.pipe([.38,1.219,0],[.453,1.219,0],.008,0xa5c7ca,49,.012,5,false)
  for(let j=0;j<6;j++){
   const p=i=>[.458+.047*i/6,1.206-.821*i*i/36,0]
   t.pipe(p(j),p(j+1),.0088,0x8bb3b8,49,.0067,4,false)
  }
  if(l===2)for(let j=0;j<3;j++)t.ball(r.b(.479,.515),.384,r.b(-.067,.067),.012,0xcfe1d9,49,.009,.028,4)
 }
}
function hanging(f,l,h){
 const iron=0x2c2921
 const t=f.sub(0,0,0,h)
 t.pipe([0,.09,-.552],[0,.09,.031],.023,iron,metal,.023,6)
 t.pole(0,0,-.126,.236,.018,iron,metal,.022,6)
 t.pole(0,0,-.181,.119,.181,iron,metal,.045,6)
 t.pole(0,0,-.467,.282,.112,shade,M.GLOW,.155,6)
 t.pole(0,0,-.591,.127,.032,iron,metal,.132,6)
 if(l===2){
  for(let i=0;i<6;i++){
   const a=i*pi/3
   t.pipe([.12*cos(a),-.472,.12*sin(a)],[.166*cos(a),-.168,.166*sin(a)],.014,iron,metal,.014,5,false)
  }
  t.ball(0,-.613,0,.033,iron,metal,.063,.034,6)
  t.pipe([0,.1,-.484],[0,.311,-.491],.033,iron,metal,.027,6)
  t.pipe([0,.109,-.246],[0,.309,-.51],.009,iron,metal,.011,4)
 }
}
function column(q,l){
 // Ringed Doric shaft on a dark base, a flared cap and a square
 // abacus that takes the load from each pair of arch springers.
 const stops=[[.143,.215],[.223,.211],[.248,.186],[.291,.162],[2.125,.142],[2.168,.158],
 [2.206,.143],[2.32,.151],[2.372,.169],[2.424,.195],[2.458,.204]]
 for(let i=1;i<stops.length;i++){
  const [y,r]=stops[i-1],[Y,R]=stops[i]
  q.pole(0,0,y,Y-y,r,i===4||i===7?cream:cap,i===4?M.STUCCO:ivory,R,l?12:8,false)
 }
 q.box(0,2.518,0,.471,.122,.476,pine,ivory)
 q.box(0,2.582,0,.458,.029,.443,0x553a2a,M.PLANK)
}
function arcade(f,s,l){
 const D=stageZ-entryZ,w=sideWall-pierX
 const a=f.sub(s*D/2,-w)
 a.front(0,3.619,0,D,7.146,lime,M.STUCCO)
 a.front(0,.365,.011,D,.423,0x987250,ivory)
 a.box(0,7.006,-.134,D+.065,.197,.397,stone,ivory)
 a.box(0,7.121,-.107,D+.117,.111,.428,cream,ivory)
 if(l)for(let i=0;i<4;i++){
  const q=a.sub(D*((i+.5)/4-.5),.113)
  niche(q,l,.312,5.459,6.655,.093,0x71614e)
 }
 const b=f.sub(s*D*.5,.021)
 for(let j=0;j<=9;j++){
  const q=f.sub(s*j*pitch,0)
  column(q,l)
  if(!j||j===9)continue
  if(l&&j%2===1)hanging(q.sub(0,.613),l,3.322)
 }
 for(let j=0;j<9;j++){
  const q=f.sub(s*(j+.5)*pitch,.169),r=(pitch-.389)/2
  spandrel(q,l,r,2.598,.932,3.814,.337)
  for(let u of sides)q.front(u*(pitch-.18)/2,3.21,0,.207,1.21,lime,M.STUCCO)
  q.box(-s*pitch*.5,3.194,-.164,.396,1.232,.328,lime,M.STUCCO,14)
  if(l===2)q.ring(0,2.597,.014,r,.931,.047,0xe9d3ad,ivory,16)
 }
 b.box(0,3.728,-.75,D+.079,.19,2.339,pine,M.PLANK)
 const y=3.761,Y=4.922,z=.511,Z=-w-.041
 b.b.quad(b.p(-D*.5,y,z),b.p(D*.5,y,z),b.p(D*.5,Y,Z),b.p(-D*.5,Y,Z),clay,M.TILE)
 if(l){
  for(let j=0;j<99;j++){
   const x=(j-49)*D/99
   b.pipe([x,y-.009,z+.073],[x,Y-.011,Z],.062,tint(clay,.918+.16*sin(j*13)),M.STUCCO,.069,6,false)
  }
  for(let j=0;j<39;j++){
   const x=(j-19)*D/39
   b.box(x,3.642,-.587,.123,.116,2.221,0x5c432e,M.PLANK)
   b.box(x,3.568,.207,.076,.083,.448,0x794c2f,M.PLANK)
  }
  for(let i=1;i<9;i+=2)hanging(f.sub(s*(i+.5)*pitch,-1.287),l,3.425)
 }
 // A closed service door beyond the last arches.
 const x=s*pitch*8.147,q=f.sub(x,-w+.029)
 q.box(0,1.331,0,1.216,2.37,.052,pine,M.PLANK)
 q.front(0,1.335,.036,1.103,2.242,0x956d4d,M.PLANK)
 if(l){
  for(let y of [.824,1.843])q.front(0,y,.042,.847,.811,0x7b5334,M.PLANK)
  q.box(s*.407,1.172,.078,.053,.314,.068,0xa48954,metal)
 }
}
function strand(q,l,w,y,d){
 const n=l===2?21:14
 const p=(i,z=0)=>[w*(i/n-.5),y-4*d*i*(n-i)/(n*n),z]
 for(let i=0;i<n;i++){
  const [x,h,z]=p(i)
  q.pipe([x,h,z],p(i+1),.009,iron,metal,.009,4,false)
  if(i%2){
   q.pole(x,0,h-.07,.074,.024,iron,metal,.021,5,false)
   q.ball(x,h-.105,.003,.032,shade,M.GLOW,.053,.033,5)
  }
 }
}
function bikeRow(b,l){
 const c=0x303b35
 for(let [x,z,bike]of racks){
  const f=new Frame(b,x,z,-1.234,.14)
  f.pipe([-.302,.797,0],[.302,.797,0],.029,c,metal,.029,7)
  for(let s of sides){
   f.pole(s*.419,0,0,.681,.03,c,metal,.03,7,false)
   f.pole(s*.419,0,0,.029,.057,c,metal,.058,8)
   let p=i=>[s*(.302+.117*sin(i*pi/10)),.68+.117*cos(i*pi/10),0]
   for(let j=0;j<5;j++)f.pipe(p(j),p(j+1),.029,c,metal,.029,7,false)
  }
  if(bike)cycle(f.sub(.048,.143,.046),l,bike)
 }
}
function seat(q,l){
 const c=0x836647
 q.box(0,.414,0,1.594,.053,.421,c,M.PLANK)
 for(let s of sides)q.box(s*.698,.214,0,.083,.404,.372,iron,metal)
 if(l===2){
  for(let j=0;j<5;j++)q.box(0,.453,.087*(j-2),1.595,.031,.079,tint(c,.95+.103*cos(j)),M.PLANK)
  q.box(0,.27,0,1.511,.055,.063,iron,metal)
 }
}
export function varsity(b,_,l){
 const f=atGate(b),q=atStage(b)
 const D=stageZ-portalZ,E=entryZ-portalZ
 f.flat(0,.161,-D*.5,2*sideWall,D,0xb18b71,M.BRICKWALK)
 f.flat(0,.164,-E*.5,9.231,E,0xb89677,M.HERRINGBONE)
 f.flat(0,.168,-.436,6.054,.803,0xd2bba4,M.TRAVERTINE)
 varsityGate(b,l)
 varsityStage(b,l)
 for(let s of sides){
  arcade(cloister(b,s),s,l)
  const a=f.sub(s*sideWall,-E*.5,s*pi/2)
  a.front(0,3.383,0,E,6.622,lime,M.STUCCO)
  a.front(0,.441,.021,E,.587,0xb5a083,ivory)
  a.box(0,.752,.032,E,.044,.087,stone,ivory)
  if(l){
   hanging(a.sub(.28,.511),l,3.218)
   a.box(-.663,1.443,.043,.361,.521,.061,0x927650,metal)
   a.front(-.663,1.443,.078,.292,.439,0x504135,metal)
   a.front(-.663,1.589,.086,.208,.028,0xc2a574,metal)
   for(let k=0;k<7;k++)a.front(-.663,1.51-k*.029,.086,.228-(k%3)*.024,.008,0xc3ae87,metal)
  }
  f.box(s*(pierX+sideWall)*.5,1.978,-E,sideWall-pierX,3.913,.351,lime,M.STUCCO)
  // Return to the service side. The last covered bay has no associated
  // shop on the east of the court and is fully enclosed.
  const back=f.sub(s*half,-D+3.716,-s*pi/2)
  back.front(0,3.473,0,7.441,7.033,stone,M.STUCCO)
  if(l){
   for(let i=-1;i<=1;i++)back.box(i*2.185,2.801,.062,.093,5.602,.094,0x81766b,metal,29)
   back.box(0,6.923,.039,7.471,.135,.198,stone,ivory)
  }
 }
 basin(atFountain(b),l)
 if(!l)return
 bikeRow(b,l)
 for(let [s,j]of benches)seat(atSeat(b,s,j),l)
 for(let i=0;i<4;i++)strand(q.sub(0,(i+.777)*pitch*2),l,2*sideWall,5.086,.633)
 for(let d of [0,5.926]){
  const w=2*sideWall,t=6.835
  strand(q.sub(0,d+5.886,Math.atan2(t,w)),l,Math.hypot(w,t),5.343,.703)
 }
 // The long joints lead from the old gate line to the oak doors.
 for(let s of sides){
  const x=s*pierX
  q.flat(x,.165,10.492,.311,20.94,0xc7a280,M.LIMESTONE)
  for(let a of sides)q.flat(x+a*.127,.167,10.486,.007,20.919,0x856949,M.STONE)
 }
 q.flat(0,.164,.449,5.293,.721,0xe5cba8,ivory)
}
