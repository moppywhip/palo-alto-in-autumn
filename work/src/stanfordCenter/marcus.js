// The octagonal department store at the west end of The Plaza.
// The three deep notches in the facade hold two-storey, six-bay doors.
import {M,pi,hypot,ceil} from '../palette.js'
import {along,site,local} from '../stanfordMall/axis.js'
import {border,hedge,streetItem} from '../stanfordMall/walk.js'
import {dish} from '../stanfordMall/pavers.js'
import {letters,soffitLamp,vents,openPair} from '../stanfordMall/shopfront.js'
import {glass} from '../display.js'
import {NM,nmOutline,side,neiman} from './nmPlan.js'
import {salesRooms} from './nmSalon.js'
import {upstairsCafe} from './nmCafe.js'
import {storeFloors} from './nmCourt.js'
import {signature} from './nmName.js'
import {install,block,slab,pavement} from './structures.js'

const {gate,inset,d,r}=NM,ivory=0xeee5d5,stone=0xdccfb9,rose=0xdac3ad
const shadow=0x92846f,silver=0xc3c2bd,smoke=0x767166,iron=0x343338
const thick=.422,top=18.183
function fins(f,[w,c,h=top,y=0],l){
 f.box(0,y+h*.5,-thick/2,w,h,thick,c,M.AGGREGATE)
 const n=ceil(w/.316),pitch=w/n
 // Narrow recessed joints give the pale precast its saw-toothed edge.
 for(let j=0;j<n;j++){
  let x=(j+.5-n*.5)*pitch
  f.box(x,y+h*.5,.023,pitch-.013,h,.053,c,M.AGGREGATE,29)
  if(l===2)f.front(x+pitch*.445,y+h*.5,.051,.016,h-.014,0xbba892,M.STONE)
 }
 f.box(0,y+h-.043,-.117,w+.016,.103,.375,ivory,M.METAL)
 if(!y)f.box(0,.11,.028,w,.22,.136,0xb2a38d,M.STONE)
}
function panel(plan,q,w,c=rose){
 install(plan,q,fins,[w,c],w*.5+.611)
 block(plan,q.sub(0,-.168),w,.502,.025)
}
function canopy(q,l){
 const k=3.599
 q.box(0,3.324,1.528,5.203,.158,3.348,silver,M.METAL)
 q.box(0,3.221,1.523,5.041,.063,3.26,0xb5b3aa,M.METAL)
 q.box(0,3.369,3.221,5.257,.243,.156,ivory,M.METAL)
 for(let s of [-1,1]){
  const f=q.sub(2.158*s,0)
  f.box(0,1.583,2.714,.183,3.216,.172,silver,M.METAL)
  f.box(0,.116,2.714,.221,.224,.223,shadow,M.METAL)
  f.beam([0,2.926,2.714],[0,3.244,3.102],.111,.158,smoke,M.METAL)
  f.beam([0,2.967,2.714],[0,3.241,2.121],.097,.158,smoke,M.METAL)
  if(l)soffitLamp(q,s*1.354,3.195,1.43,l,silver,.111)
 }
 if(l)for(let i=0;i<10;i++)q.box(0,3.182,i*.327+.045,5.011,.016,.012,smoke,M.METAL)
}
function entry(f,[plaza],l){
 const q=f.sub(0,-inset)
 // Vertical returns, an open shadow line below the tall attic, and the
 // broad backlit wall above the portal on the lawn face.
 for(let s of [-1,1]){
  q.box(s*(gate+.106),top*.5,inset*.5,.234,top,inset+.037,stone,M.LIMESTONE)
  q.box(s*(gate-.017),4.483,-.262,.173,8.961,.558,stone,M.METAL)
 }
 q.box(0,10.414,-.311,2*gate,1.927,.711,ivory,M.LIMESTONE)
 q.box(0,11.112,-.097,2*gate,.126,.445,0xa59682,M.STONE)
 q.box(0,11.508,-.34,2*gate,.587,.301,0x827b71,M.GLASS)
 q.box(0,14.978,-.606,2*gate,6.357,.641,ivory,M.STUCCO)
 q.box(0,14.847,-.209,2*gate,5.96,.129,ivory,M.LIMESTONE)
 q.box(0,18.086,-.23,2*gate,.19,.42,silver,M.METAL)
 if(plaza)signature(q.sub(0,-.118,0,12.713),[8.612,1.883,0x2f3035],l)
 const w=gate*2,span=w/6
 for(let i=0;i<7;i++){
  const x=(i-3)*span
  q.box(x,6.307,0,i===2||i===4?.134:.072,6.445,.207,silver,M.METAL)
  if(i!==3)q.box(x,1.581,0,.083,3.146,.139,silver,M.METAL)
 }
 for(let a of [3.365,6.435,9.489])
  q.box(0,a,-.012,w,.088,.203,silver,M.METAL)
 for(let i=0;i<6;i++){
  let x=(i-2.5)*span
  for(let j=0;j<2;j++)glass(q,x,span-.052,3.389+3.063*j,6.421+3.063*j,-.033,.503)
  if(i===2||i===3)continue
  glass(q,x,span-.076,.178,3.142,-.012,.339)
  q.box(x,.085,0,span,.169,.148,smoke,M.METAL)
  q.box(x,2.463,0,span,.079,.139,silver,M.METAL)
  if(l){
   for(let s of [-1,1]){
    let p=q.sub(x+s*.386,0)
    p.box(0,1.193,.006,.046,2.426,.121,silver,M.METAL)
    p.pole(-s*.081,.161,.921,.548,.016,silver,M.CHROME,.016,6)
    for(let y of [.963,1.418])p.box(-s*.081,y,.099,.034,.032,.146,silver,M.METAL)
   }
   q.box(x,.22,.009,span-.068,.261,.161,silver,M.METAL)
  }
 }
 openPair(q,0,0,2*span-.09,3.257,silver,l,{split:2.495,brassKick:true})
 q.box(0,3.236,0,w,.165,.248,silver,M.METAL)
 canopy(q,l)
 q.flat(0,.008,-2.411,4.917,2.747,0x534941,M.FABRIC)
 for(let s of [-1,1]){
  const u=q.sub(s*1.768,-2.611)
  u.box(0,.676,0,.103,1.352,.368,0x9c998d,M.METAL)
  u.box(0,.706,0,.136,1.149,.299,0x312e2a,M.GLASS)
  if(l){
   u.box(0,1.2,0,.141,.024,.301,0x94bb8e,M.GLOW)
   q.box(3*s,1.411,.124,.222,.291,.037,0x35453c,M.METAL)
   letters(q,3*s,1.411,.149,.185,.087,'PULL',ivory,'Sans',560,1,false,.016)
  }
 }
}
function door(plan,k){
 const f=side(k),q=f.sub(0,-inset)
 install(plan,f,entry,[k===0],7.112)
 for(let s of [-1,1]){
  block(plan,f.sub(s*(d+gate)/2,-thick/2),d-gate,thick+.048)
  install(plan,f.sub(s*(d+gate)/2,0),fins,[d-gate,rose],5.871)
  block(plan,q.sub(s*(gate+.074),inset*.5),.186,inset)
  const edge=gate/3
  block(plan,q.sub(s*(gate+edge)*.5,0),gate-edge,.189)
  block(plan,q.sub(s*2.158,2.714),.18,.174)
  block(plan,q.sub(s*1.768,-2.611),.158,.397)
  // Recessed pairs are open, but the metal jamb and the handles
  // must still protect the side of the doorway.
  block(plan,q.sub(s*1.647,.829),.129,1.664)
 }
}
function octagon(plan){
 plan.envelope(nmOutline,'#d3b9a2')
 slab(plan,nmOutline,15.325,.291,0xb6b1ab)
 for(let k=0;k<4;k++){
  if(k!==3)door(plan,k)
  else panel(plan,side(3),2*d,ivory)
  const p=side(k).sub(-d,0,pi*.25).sub(-(r-d)*Math.SQRT1_2,0)
  const w=(r-d)*Math.SQRT2
  panel(plan,p,w)
  if(k===1||k===2||k===0)
   install(plan,p.sub(k===0?-1.051:.148,.008,0,k===0?7.977:12.753),signature,
    [k===0?10.993:11.933,k===0?2.58:2.844,k===0?0x363031:0xf1e9db],7.323)
 }
 for(let [x,z,w,b]of [[-21.411,-17.208,2.493,9.364],[-17.458,-20.327,2.618,9.284],
  [-10.763,8.285,8.855,2.573],[14.681,9.214,8.826,2.535],[14.216,23.202,8.213,2.779],
  [24.897,16.914,2.186,7.609],[20.049,-16.31,3.911,5.726]]){
  install(plan,neiman(null,15.337).sub(x,z),(q,_,l)=>vents(q,0,0,w,b,l),null,hypot(w,b)*.53+.235)
 }
}
function outerCourt(plan){
 // The curved sidewalk meets the apple court on the east and the
 // parking islands on the northwest. Cut two ramps into the long kerb.
 const walk=[[-350.187,47.831],[-350.187,119.322],[-327.024,119.322],[-332.14,120.271],
  // Leave the full 8.863 m opening at the Orchard speed table.
  [-338.606565,120.743994],[-347.469435,120.696006],[-349.889,123.725],[-355.723,125.023],[-365.981,127.998],[-368.247,127.819],
  [-371.632,126.634],[-376.658,123.354],[-380.938,120.558],[-392.401,115.634],
  [-401.021,106.431],[-404.313,103.1],[-405.79,98.593],[-406.363,93.062],
  [-406.382,77.186],[-405.818,73.651],[-404.472,70.778],[-380.183,46.551],[-377.541,45.079],[-373.932,44.034],
  [-363.59,42.661],[-354.807,43.296],[-352.8998,45.1595]]
 pavement(plan,walk,0xbeb39f,.146,M.AGGREGATE)
 // Leave the curb faces visible, with the red fire lane under the palms.
 for(let i=4;i<22;i++){
  const q=along(site(null),walk[i-1],walk[i])
  if(i===5||i===10||i===13||i===19)continue
  install(plan,q,(f,w,l)=>{
   f.box(0,.085,-.019,w,.125,.098,0xb64637,M.WHITELINE)
   f.box(0,.151,.014,w,.009,.166,0xcf4536,M.WHITELINE)
   if(l&&w>5)f.flat(0,.157,.015,.862,.092,0xe2ccb1,M.WHITELINE)
  },q.len,q.len*.5+.059)
 }
 for(let i of [10,19]){
  const q=along(site(null),walk[i-1],walk[i])
  plan.incline(q.sub(0,-1.031),i===10?2.91:2.544,2.066,0,.146,0xbcb3a6,M.CONCRETE,2)
 }
 // The planting is carried on a low continuous plinth. Raised stone
 // returns at each end are kept clear of the tucked-in entry side bays.
 for(let k=0;k<3;k++)for(let s of [-1,1]){
  const q=side(k,.146).sub(10.079*s,1.246)
  install(plan,q,(f,_,l)=>{
   f.box(0,.162,0,8.851,.352,2.256,stone,M.AGGREGATE)
   f.flat(0,.343,0,8.545,2.045,0x705339,M.SOIL)
   f.box(0,.356,1.096,8.889,.066,.257,ivory,M.STONE)
   if(l)for(let i=0;i<4;i++)f.box(i*1.818-2.727,.174,1.139,.012,.317,.019,shadow,M.METAL)
  },0,4.85)
  block(plan,q,8.793,2.156)
  const ptr=(x,z)=>{let t=q.sub(x,z);return local(t.x,t.z)}
  hedge(plan,ptr(-4.151,.447),ptr(4.141,.447),.82,.915,.334,0x55643c)
  border(plan,ptr(-3.843,-.426),ptr(3.832,-.426),.883,1,.336,.557)
  plan.tree(...ptr(-s*2.03,.177),k===0?10:7,k===2?9.84:10.735,2.357,.207)
  if(k===2&&s===1)plan.tree(...ptr(2.226,-.09),7,9.157,2.374,.195)
  if(k===1)plan.tree(...ptr(1.051*s,.248),7,5.984,1.831,.152)
 }
 for(let [x,z,h]of [[-403.023,79.239,5.914],[-369.13,125.113,6.391],[-375.379,43.015,10.222]]){
  const q=site(null,.146).sub(x,z)
  install(plan,q,(f,_,l)=>{
   f.pole(0,0,.006,.044,1.456,stone,M.AGGREGATE,1.441,19)
   f.pole(0,0,.052,.021,1.262,0x574435,M.SOIL,1.258,19)
   if(l)for(let j=0;j<29;j++)f.sub(0,0,j*2*pi/29).box(.719,.084,0,.968,.037,.033,smoke,M.METAL)
  },null,1.571)
  plan.tree(x,z,14,h,2.191,.171)
 }
 for(let [x,z]of [[-397.541,107.933],[-394.498,111.395],[-392.137,113.528],[-389.272,116.31],[-385.952,118.281]]){
  const q=site(null,.146).sub(x,z)
  install(plan,q,(f,_,l)=>{
   f.pole(0,0,0,.939,.103,smoke,M.METAL,.103,12)
   f.pole(0,0,.939,.083,.106,brass,M.METAL,.093,12)
   if(l)f.pole(0,0,.084,.024,.116,0x423d39,M.METAL,.117,12)
  },null,.156)
  plan.nav.push(g=>g.post(q,0,0,.114))
 }
 for(let [x,z]of [[-404.131,91.118],[-387.748,115.694],[-359.169,123.84],[-354.813,46.828],[-328.749,83.271]])
  dish(plan,x,z,0,4.862,.146)
 for(let [x,z]of [[-403.506,92.529],[-359.289,123.129],[-339.269,115.249]])
  streetItem(plan,x,z,0,'bin',0,.146)
 for(let v of [
  [-379.654,121.993,-350.246,122.757,.261,12.29],
  [-403.98,95.16,-404.797,74.051,.233,12.57],
  [-364.647,125.94,-364.498,118.59,.289,11.44]
 ])plan.stroll(...v)
}
const brass=0xbaa276
export function marcus(plan){
 outerCourt(plan)
 octagon(plan)
 const decks=storeFloors(plan)
 upstairsCafe(decks[2])
 salesRooms(decks)
}
