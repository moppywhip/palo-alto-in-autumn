// Local Union 271. Projecting band, five steel sashes, the round plaques
// and the glazed leaves are based on the City's 2024 historic evaluation.
// The raised skylights and the service run follow sections of the 3DEP scan.
import {M,pi,TAU,sin,cos,rng,tint} from './palette.js'
import {Frame} from './mesh.js'
import {displayCase} from './unionNotices.js'
import {pull,awning} from './unionPavilion.js'
import {bladeSign,windowWalls,sidewalkService} from './unionSidewalk.js'
import {linen,shaker} from './barWork.js'
import {archLine,counter,kitchen,stools,serviceEnd,railStart,seatSign,barDepth,barIndex,tall,tables,unoccupied,available,pendants271,wells271,fans271,fanDrops,ventLine} from './unionTables.js'
import {pic,textFit,sign} from './atlas.js'
import {silver,iron,bronze,paper} from './millwork.js'
import {cooler,pantry} from './unionStation.js'
import {pass} from './unionPass.js'
import {garnish} from './unionCellar.js'
import {backBar,barTop,bottle,monitor,barList} from './unionBar.js'
import {chair,stool,slab,cruet,linenRoll,filaments,corbel,track,formwork} from './unionCraft.js'
import {walls,welcome,header} from './unionEntry.js'
import {burger,frenchToast,cover} from './localKitchen.js'
import {avocado,beets,toscana} from './unionBrunch.js'
import {lathe,atTable,cutlery} from './tableware.js'

const X=134.93,Z=-11.43,W=7.62,H=7.935,D=30.464,F=.162
const enamel=0x537284,teal=0x86b3b2,slate=0x394e61,turquoise=0xbad2d0
const stucco=0xf7f5eb,fawn=0xe6e1d8,oak=0x9e6034,maple=0xba8352,walnut=0x67442d,coffee=0x48372f
const brass=0xc49e5d,brushed=0x896340,coal=0x27252a,alabaster=0xfff1d8,glow=0xffbc57
const life=0xbd3c29,ash=0x8f857b,green=0x39503c,source=0xffdda6
// Signed material bytes 143 and 144 for the board impressions and oak strips.
const parquet=-112,skyDiffuser=-111
const frame=(b,y=0)=>new Frame(b,X,Z,0,y)
export const in271=(x,z)=>Math.abs(x-X)<W*.5&&z<=Z&&z>Z-kitchen
const floral=()=>pic('271 relief',142,142,(c,w,h)=>{
 c.save();c.translate(w*.5,h*.5)
 function disk(x,y,r,color){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()
 }
 disk(0,0,70,'#415d6c');disk(0,0,66,'#96b6c3');disk(0,0,62,'#5f798a')
 for(let a=0;a<4;a++){
  c.save();c.rotate(a*pi/2)
  disk(0,34,26,'#b2bfcc');disk(0,33,24,'#3c586f');disk(0,35,21,'#7193a4')
  disk(0,34,7,'#466479');disk(0,34,5,'#95a9b6')
  for(let b=0;b<5;b++){
   let v=b*TAU/5
   disk(12*sin(v),36+12*cos(v),5.5,'#466479')
   disk(12*sin(v),34+12*cos(v),4.7,'#95afbc')
  }
  c.rotate(pi/4)
  for(let d of [-1,1]){
   c.fillStyle='#50677a';c.beginPath();c.moveTo(d*3,18);c.lineTo(d*14,57);c.lineTo(-d*2,59);c.fill()
   c.fillStyle='#99b6c3';c.beginPath();c.moveTo(0,22);c.lineTo(8*d,54);c.lineTo(0,50);c.fill()
  }
  c.restore()
 }
 disk(0,0,12,'#4a6874');disk(0,0,9,'#9eb7c6');disk(0,0,5,'#5e8597')
 c.restore()
})
// Scalloped white decal on the outward-opening door. Match the type on
// the hanging boards and keep the centre of the glass transparent.
const stamp=()=>pic('271 window',284,284,(g,w,h)=>{
 const c=w*.5
 g.strokeStyle=g.fillStyle='#fff'
 for(let [rad,thick,wave] of [[131,9,2.7],[122,2.7,.8],[106,2,0]]){
  g.lineWidth=thick
  g.beginPath()
  for(let j=0;j<=360;j++){
   const t=TAU*j/360,r=rad+wave*cos(12*t)
   g.lineTo(c+r*cos(t),c+r*sin(t))
  }
  g.closePath();g.stroke()
 }
 const line=(a,b,x,y,d)=>{
  g.lineWidth=d
  g.beginPath();g.moveTo(a,b);g.lineTo(x,y);g.stroke()
 }
 for(let d of [-1,1]){
  for(let r of [74,82,90]){
   g.beginPath();g.arc(c+d*r,158,1.83,0,TAU);g.fill()
  }
  line(c+d*31,158,c+d*68,158,2.9)
  line(c+d*8,96,c+d*61,96,1.89)
  line(c+d*4,211,c+d*12,190,3.38)
  line(c+d*12,190,c+d*4,181,3.38)
 }
 for(let r of [21,24]){
  g.beginPath();g.arc(c,202,r,0,TAU);g.stroke()
 }
 textFit(g,'local union',c,119,194,28,'"Courier New",monospace',700,'#fff',-5)
 textFit(g,'271',c,155,51,28,'"Courier New",monospace',700,'#fff',-3)
})
function blueband(b,q,l){
 q.box(0,6.874,-.159,W,2.051,.307,stucco,M.STUCCO)
 q.box(0,7.874,-.071,W+.077,.16,.278,enamel,M.STONE)
 q.box(0,7.749,.019,W,.046,.164,slate,M.STONE)
 q.box(0,7.683,-.033,W,.104,.207,enamel,M.STONE)
 // Each ceramic tile wraps the bevel and ends in a downward point.
 const n=28,span=W/n
 for(let j=0;j<n;j++){
  let x=(j+.5)*span-W/2
  const l=tint(enamel,j%3?1:.947)
  q.box(x,7.581,.031,span-.007,.159,.114,l,M.STONE)
  b.tri(q.p(x,7.398,.089),q.p(x+span/2-.005,7.51,.089),q.p(x-span/2+.005,7.51,.089),l,M.STONE)
  for(let d of [-1,1])q.beam([x,7.399,.033],[x+d*span*.48,7.492,.033],.027,.144,slate,M.STONE)
 }
 q.box(0,3.44,-.127,W,.746,.299,stucco,M.STUCCO)
 for(let s of [-1,1]){
  let v=q.sub(s*2.609,0)
  v.disk(0,6.741,.048,.453,.454,enamel,M.STONE,32)
  v.disk(0,6.747,.061,.435,.433,slate,M.STONE,32)
  v.front(0,6.749,.07,.856,.856,paper,M.SIGN,floral())
  q.box(3.41*s,4.807,-.142,.801,2.132,.307,stucco,M.STUCCO)
 }
 // Steel casement mullions seen in the 2024 close-up, single opening to
 // the dining room behind, with a blue metal header below each sawtooth.
 for(let i=-2;i<=2;i++){
  let x=i*1.274,r=q.sub(x,-.204),w=.906
  if(i<2)q.box(x+.637,4.825,-.142,.368,2.086,.299,stucco,M.STUCCO)
  q.box(x,3.783,-.129,w+.061,.09,.33,fawn,M.STONE)
  q.box(x,5.733,-.145,w,.251,.141,slate,M.METAL)
  r.front(0,4.729,0,w,1.882,0x81ff00,78)
  for(let j=0;j<=3;j++)r.box(w*(j/3-.5),4.713,.027,j%3?.022:.045,1.842,.067,iron,M.METAL)
  for(let j=0;j<=6;j++)r.box(0,3.837+.297*j,.023,w,j%6?.019:.052,.079,iron,M.METAL)
  if(!l)continue
  for(let j=0;j<6;j++){
   const h=w/12,u=x+(j-2.5)*h*2
   let A=q.p(u,5.724,.043),L=q.p(u-h,5.865,.043),R=q.p(u+h,5.865,.043),P=q.p(u,5.724,-.128)
   b.tri(A,R,L,stucco,M.STUCCO)
   b.tri(A,P,R,fawn,M.STUCCO)
   b.tri(A,L,P,stucco,M.STUCCO)
  }
 }
 q.box(0,3.156,-.031,W-.417,.251,.385,walnut,M.PLANK)
 q.box(0,3.324,.058,W-.403,.119,.403,coal,M.METAL)
}


function panel(q,w,l,central=false){
 // A folded leaf, kept entirely behind its own brass pivot.
 q.front(0,1.556,0,w-.086,2.661,0x63ff00,78)
 for(let d of [-1,1]){
  q.box((w/2-.052)*d,1.487,0,.103,2.926,.073,teal,M.MATTE)
  q.box(0,d>0?2.907:.11,0,w,.195,.089,teal,M.MATTE)
 }
 if(!l)return
 for(let d of [-1,1]){
  q.box(d*(w/2-.101),1.533,0,.021,2.61,.089,turquoise,M.MATTE)
  for(let y of [.28,1.486,2.675])q.pole(d*w/2,0,y,.113,.016,brushed,M.CHROME)
 }
 if(central){
  sign(q,0,1.623,.047,.432,.432,stamp(),paper)
  // Posted sheet, tape corners, brass cylinder and an access decal.
  q.box(-.167,2.03,.042,.225,.247,.006,0xf4f0dd,M.FABRIC)
  for(let s of [-1,1])q.box(-.167+s*.102,2.151,.048,.055,.019,.005,0xcac594,M.FABRIC)
  for(let i=0;i<4;i++)q.box(-.167,2.097-i*.022,.046,.169-.014*(i%2),.003,.001,0xb0a798,M.MATTE)
  for(let d of [-1,1]){
   q.pipe([.47,.795,.027*d],[.47,.795,.061*d],.034,brass,M.METAL,.035,12)
   q.pipe([.47,.795,.061*d],[.47,.795,.065*d],.018,brushed,M.METAL,.017,9)
   q.box(.47,.795,.066*d,.004,.015,.002,iron,M.METAL)
  }
  q.box(.312,.824,.042,.178,.053,.003,0x344581,M.MATTE)
  sign(q,.312,.824,.045,.159,.041,'ACCESS',paper,'Sans',700,2)
  pull(q,l,brass)
 }
}
function frontage(q,l){
 // Three openings to the air, four accordion panes to each side of
 // the central door. This is the lunch arrangement with the door open.
 for(let d of [-1,1]){
  q.box(d*3.527,1.491,-.346,.612,3.387,.728,stucco,M.STUCCO)
  q.box(d*3.231,1.483,-.632,.132,3.117,.132,teal,M.MATTE)
  q.box(d*.629,1.49,-.638,.129,3.04,.196,teal,M.MATTE)
  displayCase(q.sub(d*3.529,0,0,1.402),l,d>0)
  for(let j=0;j<4;j++){
   let x=d*(3.102-.106*j)
   panel(q.sub(x,-.606,pi*.5+(j%2?.053:-.053)),.629,l)
  }
  q.box(d*1.93,2.94,-.639,2.568,.135,.161,teal,M.MATTE)
  q.box(d*1.93,0,-.606,2.568,.017,.124,brushed,M.METAL)
 }
 // The entrance leaf pivots outwards from the recessed glass line.
 panel(q.sub(.587,-.062,pi*.5),1.124,l,true)
 q.box(0,2.941,-.632,1.363,.152,.203,teal,M.MATTE)
 if(l){
  // Early latch, links of the overhead closer and the track for the
  // accordion panes, tucked below the row of heaters.
  q.box(.117,2.826,-.563,.341,.077,.092,iron,M.METAL)
  q.beam([.211,2.871,-.533],[.272,2.87,-.198],.029,.037,bronze,M.METAL)
  q.beam([.272,2.865,-.198],[.591,2.899,.031],.032,.031,iron,M.METAL)
  q.pole(.27,-.198,2.844,.054,.031,iron,M.METAL)
  q.box(0,3.033,-.411,6.441,.06,.042,0x595855,M.METAL)
  q.box(0,3.119,-.378,6.469,.144,.031,teal,M.MATTE)
  for(let x of [-2.497,-1.099,1.099,2.497])q.box(x,3.099,-.425,.247,.106,.132,iron,M.METAL)
 }
 awning(q,l)
 if(l){
  bladeSign(q,l)
  sign(q,0,2.942,.038,.366,.1,'271',paper,'Sans',650,9)
 }
}


// The street end has a shallow straight lintel. The plaster arches
// start *behind* the first ceiling fan. From the bar the outer panes
// are visible up to all four square corners.
function casements(f,l){
 const chalk=0xf1eee5,trim=0xd1cabb
 f.box(0,5.81,-.471,7.109,.282,.341,chalk,M.STUCCO)
 f.box(0,5.886,-.671,7.047,.124,.122,stucco,M.STUCCO)
 for(let d of [-1,1]){
  f.box(d*3.229,4.744,-.398,.444,1.917,.184,stucco,M.STUCCO)
  f.box(d*3.446,4.774,-.524,.159,1.909,.435,stucco,M.STUCCO)
 }
 for(let i=-2;i<=2;i++){
  const p=f.sub(i*1.274,-.312,pi)
  if(i<2)p.box(-.637,4.732,.087,.364,1.907,.179,stucco,M.STUCCO)
  if(!l)continue
  // The wood sill carries the four warm uplights. Small steel
  // channels carry the sash above it, behind the plaster reveals.
  for(let s of [-1,1]){
   p.box(.461*s,4.726,.024,.038,1.894,.06,trim,M.METAL)
   p.box(.468*s,4.728,.174,.031,1.903,.034,chalk,M.STUCCO)
  }
  p.box(0,5.649,.086,1.042,.037,.228,trim,M.METAL)
  p.box(0,5.613,.148,1.027,.028,.088,0x968f84,M.METAL)
  p.box(0,5.596,.184,1.025,.019,.041,iron,M.METAL)
  if(l!==2)continue
  for(let j=-1;j<=1;j++){
   p.box(.304*j,5.609,.15,.041,.044,.093,brushed,M.METAL)
   p.ball(j*.304,5.609,.198,.009,silver,M.METAL,.009,.006,6)
  }
  for(let s of [-1,1]){
   p.pole(s*.443,-.047,4.601,.146,.011,iron,M.METAL,.011,7)
   p.pole(s*.443,-.047,5.307,.138,.011,iron,M.METAL,.011,7)
  }
  const lever=p.sub(-.151,-.077,0,4.138)
  lever.box(0,0,0,.037,.094,.058,0x867665,M.METAL)
  lever.pipe([0,0,0],[.071,-.017,.067],.011,bronze,M.METAL,.012,7)
  lever.pipe([.064,-.017,.062],[.08,-.117,.074],.014,0x594034,M.METAL,.017,7)
 }
 if(l){
  // Thin highlight along the return below the ceiling.
  f.box(0,5.745,-.657,6.896,.046,.056,trim,M.STONE)
  f.box(0,5.849,-.635,6.904,.021,.022,0xffe9c8,M.GLOW)
  f.box(0,5.765,-.696,6.918,.031,.061,chalk,M.STUCCO)
 }
}

function fan(q,z,aboveFloor,l){
 const height=aboveFloor+F
 const f=q.sub(0,z,0,height-4.076)
 f.pole(0,0,4.071,5.942-height,.017,coal,M.METAL)
 f.pole(0,0,4.036,.214,.111,iron,M.METAL,.088,13)
 f.pole(0,0,3.969,.081,.086,bronze,M.METAL,.109,14)
 for(let j=0;j<5;j++){
  const r=f.sub(0,0,j*TAU/5)
  const idx=q.b.vi
  r.box(.422,4.076,0,.501,.033,.129,coffee,M.PLANK)
  r.box(.179,4.072,0,.133,.028,.062,iron,M.METAL)
  for(let i=idx;i<q.b.vi;i++){
   q.b.v[i*5+3]=8192+f.x
   q.b.v[i*5+4]=8192+f.z
  }
 }
 if(l){
  q.pole(0,z,5.889,.064,.117,stucco,M.METAL,.142)
  f.pole(0,0,4.02,.051,.185,brushed,M.METAL)
 }
}
function rib(q,z,l){
 let v=q.sub(0,z)
 // The visible edge is 44 mm below this beam centre line. Keep in
 // step with archLight, so the shadow of the arch meets its return.
 const curve=x=>5.443-.0538*x*x-.00268*x**4
 // Swept arc of the truss, with a matching plaster return on both faces.
 for(let j=-12;j<12;j++){
  let x=3.073*j/12,u=x+3.073/12
  let y=curve(x),h=curve(u)
  v.beam([x,y,0],[u,h,0],.088,.422,0xeae5dd,M.STUCCO)
  for(let d of [-1,1]){
   let f=v.sub(0,.196*d,d===1?0:pi)
   f.b.quad(f.p(x,y,0),f.p(u,h,0),f.p(u,6.037,0),f.p(x,6.037,0),stucco,M.STUCCO)
  }
 }
 for(let d of [-1,1]){
  v.box(3.323*d,5.331,0,.501,1.347,.427,stucco,M.STUCCO)
  corbel(v.sub(3.544*d,0,d*pi/2),l)
 }
}
function rooflight(f,w,d,panes){
 const trimFrame=0x675f59
 for(let s of [-1,1]){
  f.box(s*(w+.094),6.292,0,.202,.787,2*d+.279,fawn,M.STUCCO)
  f.box(0,6.292,s*(d+.078),2*w+.331,.787,.179,fawn,M.STUCCO)
  f.box(s*w,6.725,0,.082,.104,2*d+.093,iron,M.METAL)
  f.box(0,6.726,s*d,w*2,.099,.096,bronze,M.METAL)
  for(let i=0;i<=panes;i++){
   const x=w*(2*i/panes-1)
   let a=[x,6.741,s*d],u=[x,7.178,0]
   f.beam(a,u,.052,.053,iron,M.METAL)
  }
  for(let k=0;k<3;k++)f.box(0,6.741+.437*k/3,s*d*(1-k/3),2*w,.037,.043,silver,M.METAL)
  let a=f.p(-w,6.726,d*s),b=f.p(w,6.726,d*s),c=f.p(w,7.16,0),e=f.p(-w,7.16,0)
  if(s>0)f.b.quad(a,b,c,e,0x6bff15,78)
  else f.b.quad(b,a,e,c,0x6bff15,78)
  f.b.tri(f.p(w*s,6.702,d*s),f.p(w*s,6.702,-d*s),f.p(w*s,7.191,0),silver,M.METAL)
 }
 f.box(0,7.185,0,w*2+.11,.061,.071,silver,M.METAL)
 f.box(0,5.994,0,w*2,.019,d*2,0xf0f8fa,skyDiffuser)
 // The front diffuser is continuous when viewed from the floor.
 if(panes>2){
  for(const s of [-1,1]){
   f.box(0,5.937,s*d/3,w*2,.072,.053,bronze,M.METAL)
   f.box(s*(w-.028),5.938,0,.054,.094,2*d,trimFrame,M.METAL)
   f.box(0,5.943,s*(d-.031),w*2,.092,.062,trimFrame,M.METAL)
  }
  for(let i=1;i<panes;i++)f.box(w*(2*i/panes-1),5.934,0,.051,.087,2*d,bronze,M.METAL)
  // Light-duty track down each side of the opening. Each spotlight
  // swivels on its own little bracket at the end of a narrow stem.
  for(let s of [-1,1])for(let i of [-1,1]){
   const p=f.sub(s*(w+.49),i*d*.528)
   p.pole(0,0,5.788,.127,.009,iron,M.METAL,.012,6)
   p.pipe([0,5.822,0],[-.077*s,5.719,-.043*i],.039,stucco,M.METAL,.046,8)
   p.pipe([-.077*s,5.719,-.043*i],[-.081*s,5.713,-.046*i],.035,0xfff0de,M.GLOW,.035,8)
  }
 }
}
function envelope(b,l){
 const f=frame(b)
 f.box(0,F-.081,-D/2,W,F,D,0xcba882,parquet)
 // Whitewashed board-formed concrete between the heavy plaster piers.
 for(let s of [-1,1]){
  f.box(s*3.687,3.291,-D/2-.077,.238,6.527,D-.154,fawn,M.STUCCO)
  f.box(s*3.664,2.814,-9.851,.261,5.364,19.402,0xf7f6ef,formwork)
  f.box(s*3.53,5.501,-9.858,.208,.147,19.431,stucco,M.STUCCO)
  f.box(s*3.52,5.403,-9.858,.161,.054,19.411,fawn,M.STUCCO)
  f.box(s*3.521,.267,-9.832,.086,.178,19.233,walnut,M.PLANK)
  f.box(s*3.686,6.569,-D/2,.263,.138,D,ash,M.STONE)
  f.box(s*3.566,7.062,-.68,.089,1.611,1.268,stucco,M.STUCCO)
 }
 let tail=.129
 for(let [x,z,w,d,panes] of wells271){
  f.box(0,6.102,-(tail+z-d)/2,W-.096,.309,z-d-tail,stucco,M.STUCCO)
  for(let s of [-1,1]){
   const inner=x+s*w,outer=s*(W/2-.048)
   f.box((inner+outer)/2,6.102,-z,s*(outer-inner),.309,2*d,stucco,M.STUCCO)
  }
  rooflight(f.sub(x,-z),w,d,panes)
  tail=z+d
 }
 f.box(0,6.102,-(tail+D)/2,W-.016,.309,D-tail,stucco,M.STUCCO)
 f.box(0,6.796,-.671,W-.103,1.489,.137,fawn,M.STUCCO)
 f.box(0,3.142,-23.892,W-.235,5.874,.233,stucco,M.STUCCO)
 casements(f,l)
 if(l){
  for(let d of archLine)rib(f,-d,l)
  fans271.forEach((d,i)=>fan(f,-d,fanDrops[i],l))
  for(let z of [-2.657,-6.203,-10.333,-14.381,-16.174])track(f.sub(0,z),l)
  // Recessed circular diffusers beside the paired lighting tracks.
  // The concentric vanes cast a dark ring under the plaster ceiling.
  for(let s of [-1,1])for(let d of ventLine){
   const vent=f.sub(1.81*s,-d)
   vent.pole(0,0,5.922,.036,.218,stucco,M.STUCCO,.223,20)
   vent.pole(0,0,5.916,.007,.187,coal,M.MATTE,.189,20)
   if(l===2){
    for(let r of [.075,.111,.148,.181]){
     lathe(vent,[[r-.033,5.917],[r-.009,5.896],[r,5.896],[r-.012,5.913]],0x988d85,M.METAL,20)
    }
    vent.pole(0,0,5.879,.038,.044,iron,M.METAL,.027,12)
   }
  }
 }
 for(let [x,z,h]of [[2.152,-24.233,.951],[-1.109,-26.315,1.209],[1.012,-27.194,.851]]){
  f.box(x,6.242+h/2,z,1.468,h,1.617,0x9b9489,M.METAL)
  f.box(x,6.255+h,z,1.523,.091,1.683,silver,M.METAL)
  f.pole(x,z,6.306+h,.092,.413,iron,M.METAL)
 }
}


function spritz(f,x,z,y,k,l){
 const p=f.sub(x,z,1.273*k,y),n=l===2?19:10
 // A narrow rim, hollow bowl and turned foot catch the two rows
 // of pendant lights. Keep the level of the drink inside the bowl.
 const tone=k%3===0?0x982d19:k%3===1?0xe39532:0xf1bc57
 lathe(p,[[.002,.001],[.039,.001],[.039,.004],[.009,.007],[.004,.012],
  [.003,.071],[.008,.077],[.036,.089],[.051,.114],[.053,.159],[.048,.19],[.046,.191],[.046,.188]],0x224d00,78,n)
 lathe(p,[[.005,.079],[.033,.092],[.048,.115],[.049,.139],[.048,.141],[.045,.139],[.001,.139]],tone,M.GLAZE,n)
 lathe(p,[[.048,.19],[.047,.191],[.046,.19]],0xfff4e9,M.CHROME,n)
 if(l<2)return
 for(let a of [.25,.773,2.611,4.659]){
  const q=p.sub(0,0,a)
  q.pipe([.052,.121,0],[.053,.159,0],.0009,0xd8cbb9,M.CHROME,.0006,4)
  q.pipe([.053,.159,0],[.049,.183,0],.0006,0xd8cbb9,M.CHROME,.0005,4)
 }
 if(k%3!==0){
  const q=p.sub(.046,0,.229,.184)
  q.disk(0,0,0,.024,.024,0xd28422,M.MATTE,12)
  for(let d of [0,pi]){
   const t=q.sub(0,0,d)
   t.disk(0,0,.001,.023,.023,0xffebba,M.MATTE,12)
   t.disk(0,0,.002,.021,.021,0xf9a234,M.GLAZE,12)
   for(let j=0;j<8;j++){
    const a=j*pi/4
    t.pipe([0,0,.0023],[.021*cos(a),.021*sin(a),.0023],.0007,0xf9d492,M.MATTE,.0004,4)
   }
  }
 }else{
  p.sub(.018,.005,.617).ball(.002,.145,0,.013,0xb52f30,M.GLAZE,.011,.012,7)
  p.sub(-.019,.01,1.24).ball(0,.142,0,.01,0x752937,M.GLAZE,.013,.012,7)
 }
}
function bar(f,l){
 const q=counter(f.b)
 const end=f.sub(serviceEnd.x,-serviceEnd.depth)
 cooler(end,l)
 // Rubber mat under the opening of the sliding doors.
 const mat=end.sub(.124,.756)
 mat.box(0,.007,0,1.536,.014,.793,0x27282c,M.FABRIC)
 mat.box(0,.016,0,1.493,.006,.751,0x36363c,M.FABRIC)
 if(l===2)for(let i=-26;i<=26;i++)mat.box(i*.028,.02,0,.012,.002,.744,0x232429,M.MATTE,16)
 const front=railStart-.084
 q.box((front-4.583)/2,.526,.272,front+4.583,1.047,.594,coffee,M.PLANK)
 q.box((railStart-4.664)/2,1.042,.311,railStart+4.664,.11,.914,0x393536,M.LIMESTONE)
 if(l)barTop(q,l)
 q.box((front-4.616)/2,.98,.703,front+4.616,.051,.107,brushed,M.METAL)
 q.pipe([-4.52,.184,.761],[front-.049,.184,.761],.028,brass,M.CHROME)
 q.box(0,.412,-1.245,9.728,.822,.558,walnut,M.PLANK)
 q.box(0,.851,-1.149,9.761,.068,.745,bronze,M.STONE)
 if(l)for(let i=0;i<19;i++){
  let x=(i-10)*.447
  q.box(x,.55,.571,.058,.824,.027,oak,M.PLANK)
  if(i%2===0)q.pipe([x,.201,.576],[x,.18,.766],.015,brushed,M.CHROME)
 }
 backBar(q,l)
 for(let [j,x]of stools.entries()){
  stool(q.sub(x,barDepth(j)),l)
  if(j===barIndex)continue
  if(j===6)continue
  if(j%3===2||j===1||j===9)barList(q.sub(x,.545,.029*sin(j),1.0975),l)
  else spritz(q,x,.522,1.0975,j,l)
 }
 // Keep the handoff lane clear opposite the fifth stool.
 garnish(q,l)
 pantry(f,l)
}


// Four places per table in the order (d-,s-), (d-,s+), (d+,s-),
// (d+,s+). Distribute the faces and coats across the whole sightline
// from the door. Entries give the face and clothing model, the colour,
// the dish and optionally which hand rests on the lap.
const parties=[
 [,[106,0x3b414d,3],[48,0xe8d7c0,4,1],[107,0x456983,2]],
 [],
 [[113,0x804433,1],[23,0x693651,3],,[105,0x23282d,2]],
 [],
 [,[111,0x5d5654,2],[103,0x9c533e,3],[51,0x262231,4,-1]],
 [[32,0x582043,0],,[108,0x51647a,1]],
 [[112,0x7e8473,1],,[51,0x2c414a,0,-1],[109,0x2e4656,2]],
 [],
 [,[25,0x395761,0],[33,0x923c36,4,1],[26,0xa28c75,3]],
 [[110,0x383e4b,3],,,[20,0x2e3e54,2,-1]],
 [[50,0x69849f,2],,[28,0x594e4a,1,-1],[24,0x3e5554,3]],
 [,[34,0x27262b,0,1]],
 [,[29,0x797b71,1,-1],[20,0x702e46,0],[48,0xe1d9c9,4]],
 [,,[23,0x31504d,3,1],[27,0xb8723a,0]],
 [,[21,0x365066,3],,[32,0x4b3831,2,-1]],
 [[26,0x734134,0]],
 [[20,0x843e3a,4,-1],[34,0xccaa79,1],,[50,0xbec1bf,2]],
 [,[24,0x2c3235,3,1]]
]
const place=(j,s,d)=>parties[j][(d>0?2:0)+(s>0?1:0)]
const plates=[burger,frenchToast,avocado,beets,toscana]
const courses=[
 null,
 {name:'berries',reach:.427,side:.022,height:.047,blade:.043,offset:.033},
 {name:'avocado',reach:.425,side:.045,height:.059,blade:.051,offset:.044},
 {name:'beets',reach:.421,side:.016,height:.039,blade:.035,offset:.034}
]
const counterLooks=[
 [49,0x425e79],,[33,0xd1b17a],[32,0x293e47],,[25,0x365547],,
 [28,0x89492b],[51,0x5e394a],,[48,0x4e6a81]
]
export function unionGuests(sit,bartend){
 tables(null,null,(p,j,s,d,lift)=>{
  if(unoccupied(j,s,d))return
  const [k,cloth,order,lap=0]=place(j,s,d)
  sit(p.sub(0,0,0,lift),k,k>=102,null,cloth,lap,k>=102?{...courses[order],top:.787}:null)
 })
 const bar=counter(null)
 for(let j of [0,2,3,5,7,8,10]){
  const side=j===2||j===7?-1:j===3||j===8?1:0
  const a=side?side*.149:(j%3-.5)*.069
  const [k,cloth]=counterLooks[j]
  sit(bar.sub(stools[j],barDepth(j),pi+a,tall),k,false,j,cloth)
 }
 const f=frame(null,F)
 // Stand over the clear section of the rail, the left edge of the
 // register, and the mixing station. Keep the service path at stool 5.
 for(const [x,z,a,key]of [[3.409,-.377,pi,linen],[-.325,-.424,0,50],[-2.848,-.458,pi,shaker]]){
  bartend(f,2.013-z,x-12.653,a,key,true)
 }
 for(const [x,z,a,n]of [[.305,-kitchen-.883,1.87,47],[1.943,-2.837,2.289,48]]){
  bartend(f,x,z,a,n)
 }
}
function brunch(p,j,l){
 const R=rng(2107+j),n=l===2?17:9
 lathe(p,[[.003,.001],[.083,.001],[.129,.018],[.128,.022],[.082,.01],[.001,.01]],paper,M.GLAZE,n)
 if(j%3===2){
  lathe(p,[[.041,.011],[.078,.081],[.08,.085],[.074,.085],[.067,.067]],fawn,M.GLAZE,n)
  p.pole(0,0,.067,.006,.07,0xde8225,M.MATTE,.071,n)
  if(l===2)for(let k=0;k<14;k++){
   const t=p.sub(0,0,R()*TAU)
   t.ball(R.b(.003,.053),.074,.005,.008,k%5?0x49732c:paper,M.MATTE,.004,.005,5)
  }
 }else{
  // Toast, softly poached eggs and a little side salad.
  for(let d of [-1,1]){
   const u=p.sub(d*.043,.029,R.b(-.37,.23))
   u.pole(0,0,.011,.017,.041,0x9c4e19,M.MATTE,.043,11)
   u.ball(0,.032,0,.039,alabaster,M.GLAZE,.014,.034,9)
   u.ball(-.003,.045,0,.017,0xea981e,M.GLAZE,.008,.018,8)
   if(l===2)for(let k=0;k<7;k++)u.ball(R.b(-.021,.024),.049,R.b(-.018,.019),.0024,green,M.MATTE,.0017,.0023,4)
  }
  for(let k=0;k<(l===2?16:6);k++){
   let x=R.b(-.071,.071),z=R.b(-.076,-.032)
   const t=p.sub(x,z,R.b(-2,2),R.b(.023,.04))
   if(k%5===0)t.ball(0,0,0,.012,0xb63923,M.GLAZE,.013,.017,6)
   else t.pipe([-.022,-.004,0],[.019,.014,0],.012,k%2?0x6b893f:0x406135,M.MATTE,.004,5)
  }
 }
}
function meal(tbase,j,l,lift){
 const v=tbase.sub(0,0,0,lift)
 slab(v,j,l)
 for(let d of [-1,1]){
  let t=v.sub(0,d*.342)
  t.pole(0,0,-lift,.029,.205,iron,M.METAL)
  t.pole(0,0,.026-lift,.679+lift,.038,iron,M.METAL)
  if(!l)continue
  for(let s of [-1,1]){
   if(available(j,s,d))continue
   let p=t.sub(s*.204,0,s*pi/2+pi,.787)
   if(unoccupied(j,s,d)){
    // Leave the paper band on the linen until the guest arrives.
    linenRoll(p,l,!lift&&(s<0||j%3===1))
    continue
   }
   const [k,,order]=place(j,s,d)
   // Keep the knife hand and fork aligned with the target at this
   // place. Other diners turn their plates a little between courses.
   if(l===2)cover(p,plates[order],k>=102?.031*d:.227*s*d)
   else brunch(p,j+s+2*d+17,l)
   if(k<102){
    atTable(p.sub(.146,.026,.026),f=>cutlery(f,true,false,l>1?1:0),.000827)
    atTable(p.sub(-.149,.019,-.017),f=>cutlery(f,false,false,l>1?1:0),.000827)
   }
   spritz(p,.142,-.133,.001,j+s+d+9,l)
  }
 }
 cruet(v,j,l)
}
function dining(q,l){
 if(l){
  tables(q.b,(p,j,h)=>meal(p,j,l,h),(p,j,s,d,h)=>h?stool(p,l):chair(p,l,j))
  bar(q,l)
 }
 const R=rng(735)
 walls(q,l,R)
 for(let [d,a,z,w] of [[14.351,0,.083,1.642],[16.914,.482,.571,1.63]]){
  const f=q.sub(-3.482+z,-d,-pi/2+a)
  f.box(0,2.403,0,w+.187,1.152,.119,walnut,M.MAPLE)
  monitor(f,0,2.407,.096,w,l,d>15)
  f.box(0,1.84,.083,w+.187,.057,.297,oak,M.MAPLE)
  if(l){
   f.box(0,2.985,.046,w+.21,.067,.151,oak,M.MAPLE)
   for(let j=0;j<6;j++)bottle(f,(j-2.5)*.244,3.019,.072,R,1,j)
  }
 }
 header(q,l)
 for(let d of pendants271){
  for(let x of [-2.041,2.041]){
   if(x>0&&d>8)continue
   filaments(q.sub(x,-d),l,R)
  }
 }
 // Single clear globes strung along the bar side of the room.
 for(let j=0;j<7;j++){
  const p=q.sub(1.353,-9.24-1.266*j)
  const h=2.823+R.b(-.223,.307)
  p.pole(0,0,h,5.753-h,.007,bronze,M.METAL)
  p.pole(0,0,h-.093,.119,.043,bronze,M.METAL,.028,8)
  p.ball(0,h-.151,0,.075,0x2a6d00,78,.086,.075,10)
  p.ball(0,h-.157,0,.029,0xffc566,M.GLOW,.051,.029,7)
 }
 welcome(q,l)
 pass(q,l)
}

function lane(q,l){
 const f=q.sub(0,-D,pi)
 f.box(0,3.171,-.123,W,6.333,.234,fawn,M.BRICK)
 f.box(0,6.394,-.061,W,.149,.226,stucco,M.STONE)
 for(let x of [-3.159,-2.158,.027,2.466]){
  let p=f.sub(x,.008),w=x<-1?.694:1.951
  p.box(0,4.533,.017,w,2.066,.188,bronze,M.METAL)
  p.front(0,4.531,.119,w-.131,1.956,0x677574,M.GLASS)
  if(!l)continue
  for(let i=1;i<7;i++){
   p.box(0,3.548+.28*i,.136,w,.027,.056,iron,M.METAL)
   p.box((i/7-.5)*w,4.531,.141,.026,1.984,.05,iron,M.METAL)
  }
  p.box(0,3.479,.083,w+.114,.11,.26,stucco,M.STONE)
 }
 f.box(1.531,1.262,.053,1.253,2.369,.164,iron,M.METAL)
 f.box(1.562,1.228,.116,1.089,2.239,.083,walnut,M.PLANK)
 f.box(1.361,1.131,.171,.109,.038,.094,brushed,M.METAL)
 f.box(1.746,2.574,.511,2.166,.109,1.319,stucco,M.STONE)
 f.box(1.16,3.729,.21,.391,.532,.271,iron,M.METAL)
 f.front(1.16,3.688,.354,.303,.269,glow,M.GLOW)
 if(!l)return
 f.pole(-1.393,.143,.176,6.518,.063,silver,M.METAL)
 f.box(-1.746,2.221,.181,.582,.821,.314,tint(stucco,.893),M.METAL)
 f.box(-.275,2.107,.174,.874,1.132,.423,iron,M.METAL)
 for(let j=-3;j<=3;j++)f.beam([-.27+j*.105,1.541,.415],[-.314+j*.105,2.664,.199],.034,.056,silver,M.METAL)
 for(let i=0;i<2;i++){
  let p=f.sub(2.512+i*.482,.517)
  p.pole(0,0,.147,.609,.215,silver,M.CHROME,.22,11)
  for(let y of [.183,.282,.517,.729])p.pole(0,0,y,.033,.237,bronze,M.CHROME)
  p.pole(0,0,.399,.095,.233,life,M.METAL)
 }
 for(let d of [-1,1]){
  let p=f.sub(3.202*d,.101)
  p.pole(0,0,.141,6.121,.031,bronze,M.METAL)
  p.pipe([0,2.712,0],[-3.212*d,2.871,.056],.024,iron,M.METAL)
 }
}
export function unionWalls(g){
 windowWalls(g)
 const q=frame(null)
 const limit=kitchen-.409
 g.rect(q,0,-(D+limit)*.5,W,D-limit,.063)
 for(let d of [-1,1]){
  g.rect(q,3.622*d,-limit/2,.567,limit,.084)
  g.rect(q,d*3.235,-.496,1.046,1.126,.047)
 }
 g.rect(q,.587,-.061,.184,1.264,.055)
 g.rect(q,-.63,-.639,.146,.215,.054)
 // Podium, cart and freestanding sign. Leave the line of the
 // central aisle clear even with the right door folded back.
 g.rect(q,1.815,-2.147,2.106,.684,.053)
 g.rect(q,1.557,-2.704,1.417,1.108,.069)
 // The round foot and corners of the panel fit inside a 17.5 cm radius.
 g.post(q,seatSign.x,-seatSign.depth,.175)
 const from=serviceEnd.depth-serviceEnd.length/2
 g.rect(q,2.046,-(serviceEnd.depth+17.504)/2,2.983,17.504-serviceEnd.depth,.047)
 g.rect(q,1.949,-serviceEnd.depth,3.054,serviceEnd.length,.061)
 g.rect(q,2.893,-(from+7.344)/2,1.236,from-7.344,.056)
 tables(null,p=>g.rect(p,0,0,1.688,1.364,.052))
 // Keep the service gaps behind the diners out of walking routes.
 g.rect(q,-3.257,-9.148,.604,15.854,.066)
 g.rect(q,3.244,-4.458,.655,6.781,.066)
 g.rect(q,-2.801,-17.248,1.307,.699,.064)
}
export function union271(b,r,l){
 const f=frame(b),q=frame(b,F)
 envelope(b,l)
 blueband(b,f,l)
 frontage(q,l)
 sidewalkService(b,l,(p,i,d)=>{
  if(l===2&&i===2)cover(p,d<0?burger:frenchToast,d*.179)
  else brunch(p,i+3+d,l)
  spritz(p,.17,-.114,.002,i+d+6,l)
  for(let s of [-1,1])p.box(.148*s,.007,.028,.016,.012,.163,silver,M.CHROME)
 })
 dining(q,l)
 lane(f,l)
}
