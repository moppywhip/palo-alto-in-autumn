// @ts-check
// The little carryout next to the former pharmacy at 240 Cambridge.
// The front parapet hides a bowed roof with a short level ridge.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi} from './palette.js'
import {site,solids} from './calAshPlan.js'
import {lotPaving,parkingOne,lotOne,oneWalls} from './calCambridgeOne.js'
import {service} from './calAshMasonry.js'
import {castSans} from './casting.js'
import {entry,glazing,room,counter,tablet} from './display.js'
import {sign} from './atlas.js'

const west=260.092,front=-109.89,W=12.126,D=18.269
const plaster=0xe4e0d5,painted=0xd8d6cb,course=0xb8b4a9,iron=0x323134,alu=0x959797
const blue=0x597690,ocean=0x244e6a,lintel=2.654,door=-1.357,gate=-1.209
const shop=3.573,split=5.632,end=11.157
lotPaving.slab(west-.027,west+W+.021,-108.967,front+door-.521,0xb9b0a0,M.CONCRETE,.153)

/** @param {Frame} q @param {Detail} l */
function roof(q,l){
 // Measured sections across the middle and along the crown, metres
 // above Cambridge. The bulge dies away at both the head and foot.
 const cross=[3.555,3.937,4.322,4.638,4.843,4.972,5.021,4.955,4.818,4.576,4.221,3.861,3.552]
 const length=[0,0,.166,.287,.427,.59,.726,.947,1,1,1,1,1,1,.943,.769,.602,.418,.279,.129,0,0]
 for(let j=1;j<length.length;j++){
  const z0=-D*(j-1)/(length.length-1),z1=-D*j/(length.length-1)
  for(let i=1;i<cross.length;i++){
   const x0=W*(i-1)/(cross.length-1),x1=W*i/(cross.length-1)
   const low=3.547,dh=cross[i-1]-low,dH=cross[i]-low
   q.b.quad(q.p(x0,low+dh*length[j-1],z0),q.p(x1,low+dH*length[j-1],z0),
    q.p(x1,low+dH*length[j],z1),q.p(x0,low+dh*length[j],z1),0xd4cfc1,M.ROOF)
  }
 }
 // The street wall rises about half a metre higher than the side caps.
 q.box(W/2,3.408,-.118,W,1.508,.236,plaster,M.STUCCO,15)
 q.box(W/2,4.174,-.129,W+.056,.057,.318,painted,M.METAL,31)
 for(const x of [.078,W-.078]){
  q.box(x,3.623,-D/2-.118,.156,.237,D-.236,painted,M.MATTE,14)
  q.box(x,3.767,-D/2-.122,.204,.079,D-.218,painted,M.METAL,31)
 }
 q.box(W/2,3.602,-D+.074,W-.315,.241,.174,painted,M.MATTE,3)
 q.box(W/2,3.753,-D+.092,W-.331,.082,.209,alu,M.METAL,31)
 if(!l)return
 for(let [x,z,y,r] of [[3.071,-8.913,4.442,.244],[3.101,-10.612,4.449,.17],
  [7.439,-13.866,4.294,.119],[10.734,-6.077,3.792,.109]]){
  q.pole(x,z,y,.589,r,alu,M.METAL,r,10)
  q.pole(x,z,y+.584,.139,r*1.55,0xb3b1a7,M.METAL,r,10)
 }
}
/** @param {Frame} q @param {Detail} l */
function sides(q,l){
 const east=q.sub(W,0,-pi/2),back=q.sub(W,-D,pi)
 // Painted masonry on the drive. Retain the full front corner, with a
 // deep return beside the grille, and vary the lower paint slightly.
 east.front(D/2,1.787,-.012,D,3.55,painted,M.STUCCO)
 east.front(D/2,.312,.008,D,.528,0xccc9c0,M.STUCCO)
 back.front(W/2,1.778,-.019,W,3.549,painted,M.STUCCO)
 q.sub(0,-D,pi/2).front((D-1.93)/2,1.767,-.011,D-1.93,3.51,painted,M.STUCCO)
 for(let [a,b]of [[0,shop],[end,W]]){
  q.box((a+b)/2,lintel/2,-.921,b-a,lintel,1.842,plaster,M.STUCCO,a?9:13)
  for(let y=.318;y<lintel;y+=.211)q.front((a+b)/2,y,.009,b-a,.012,course,M.MATTE)
  const side=a?q.sub(a,-1.817,pi/2):q.sub(b,0,-pi/2)
  for(let y=.318;y<lintel;y+=.211)side.front(.912,y,.008,1.824,.011,course,M.MATTE)
 }
 q.front(shop/2,2.664,.011,shop,.021,course,M.MATTE)
 q.front(1.769,3.268,.008,3.49,.016,course,M.MATTE)
 q.front(shop/2,2.946,.008,shop,.013,course,M.MATTE)
 if(l){
  for(let i=0;i<16;i++){
   const y=.594+i*.196
   east.front(D/2,y,.003,D,.011,course,M.MATTE)
   if(l===2)for(let x=.354+.204*(i%2);x<D-.04;x+=.41)
    east.front(x,y+.094,.004,.008,.178,0xc8c4b9,M.MATTE)
  }
  for(let [x,t] of [[.176,2.752],[7.418,3.133],[15.861,3.751]]){
   east.pole(x,.076,.162,t-.15,.039,alu,M.METAL,.039,7)
   for(let y of [.747,2.497])east.box(x,y,.059,.129,.027,.123,0xada99d,M.METAL,31)
  }
  for(let [x,y,w,h]of [[.56,.498,.336,.373],[7.087,1.757,.574,.793],[8.044,1.84,.368,.483],
   [9.778,1.477,.65,.384],[12.234,1.96,.436,.94]]){
   east.box(x,y,.091,w,h,.199,0xc9c6bd,M.METAL,31)
   east.front(x,y,.203,w-.053,h-.055,0xe2dfd6,M.METAL)
   east.front(x+w*.336,y,.215,.029,.092,iron,M.METAL)
  }
  for(let x of [.558,2.864,12.511]){
   const r=x===.558?q:east
   r.box(x,3.458,.106,.267,.153,.212,iron,M.METAL,61)
   r.box(x,3.398,.138,.241,.046,.193,0xe4d6b5,M.GLOW,45)
  }
 }
 service(back,l,2.406,.037,0xc5c5b5,1.191,2.258)
 service(back,l,10.118,.039,0xbcb4a7,.957,2.247)
}
/** @param {Frame} q @param {Detail} l */
function awning(q,l){
 const a=3.065,b=W+.556,w=b-a,x=(a+b)/2
 // The pale overhang projects past the masonry at both ends. Only
 // the east tip turns into the car park.
 q.box(x,2.785,-.373,w,.269,2.441,painted,M.MATTE,62)
 q.box(x,2.804,.839,w+.021,.325,.096,blue,M.METAL,63)
 q.box(x,2.985,.833,w+.056,.044,.113,0x7c94a3,M.METAL,31)
 for(const u of [a,b])
  q.box(u,2.808,-.471,.054,.316,2.536,blue,M.METAL,31)
 q.box(W+.176,2.773,-1.999,.882,.277,.839,painted,M.MATTE,50)
 q.box(b-.007,2.79,-2.024,.064,.289,.875,blue,M.METAL,30)
 q.box(W+.223,2.794,-2.423,.779,.263,.047,blue,M.METAL,31)
 castSans(q,'240',7.625,2.809,.895,.426,.201,0xf1eee3,l?.021:0)
 if(!l)return
 for(let x of [4.284,6.392,8.488,10.487]){
  q.box(x,2.601,-.516,.651,.072,.156,alu,M.METAL)
  q.box(x,2.558,-.517,.588,.033,.117,0xfcebc6,M.GLOW)
 }
}

/** @param {Frame} q @param {Detail} l */
function orderWindow(q,l){
 // A narrow pane at the door is the only view of the counter.
 const f=q.sub(4.464,door)
 room(f.sub(-1.292,0),5.206,2.686,6.644,0xcfc1a9,0x897869,0xc1bcb1,.169,.109)
 f.box(-.71,1.379,-.026,.406,2.588,.211,blue,M.METAL,29)
 f.box(.809,1.387,-.043,.775,2.576,.223,blue,M.METAL,29)
 entry(f,-.034,0,.918,2.565,alu,l,null,false,2.184,.164,true)
 f.front(-.036,2.374,.072,.85,.292,0x183945,M.METAL)
 sign(f,-.032,2.381,.084,.57,.169,'240 B',0xf8e7cd,'Sans',735,4)
 // Red shop light in the upper glass and short aluminium panic bar.
 f.front(-.018,1.964,-.088,.644,.195,0x3a2226,M.MATTE)
 sign(f,-.018,1.966,-.077,.52,.145,'OPEN',0xff4031,'Sans',710,8,true)
 f.box(-.051,1.188,.076,.791,.049,.069,alu,M.CHROME)
 const white=0xe8e6dd,marine=0x166794,red=0xb82c32
 const brand=q.sub(1.778,.037)
 brand.box(0,2.167,.08,2.061,.384,.245,alu,M.METAL)
 brand.front(0,2.167,.209,2.014,.342,white,M.MATTE)
 sign(brand,.155,2.165,.217,1.529,.282,"Domino's",marine,'Sans',800,1)
 const mark=brand.sub(-.764,.219)
 for(const s of [-1,1]){
  const a=.064*s,b=.119,m=2.17+a
  mark.b.quad(mark.p(a-b,m,0),mark.p(a,m-b,0),mark.p(a+b,m,0),mark.p(a,m+b,0),
   s>0?red:marine,M.MATTE)
  for(let k of s>0?[0]:[-1,1])mark.pipe([a+k*.027,m-k*.027,.002],[a+k*.027,m-k*.027,.007],
   .024,white,M.MATTE,.024,8)
 }
 if(!l)return
 const r=q.sub(0,door)
 counter(r.sub(3.422,-3.203),3.909,1.125,.847,marine,0xd9cec0,M.METAL,.163)
 r.front(3.421,.929,-2.766,3.864,.081,red,M.METAL)
 tablet(r,4.078,-2.984,1.144,l,1)
 r.box(2.935,1.456,-2.956,.457,.282,.096,iron,M.METAL,31)
 r.box(2.935,1.221,-2.99,.109,.217,.096,alu,M.METAL,31)
 // Service shelf, low stainless oven and stacks of folded cartons.
 r.box(3.878,1.061,-5.528,2.583,1.772,1.129,alu,M.METAL,31)
 for(let y of [1.09,1.638]){
  r.front(3.876,y,-4.959,2.384,.218,0x352721,M.MATTE)
  r.box(3.882,y-.103,-4.782,2.462,.041,.618,iron,M.METAL,31)
 }
 for(let [x,n]of [[4.926,4],[2.119,3],[1.758,6]]){
  for(let i=0;i<n;i++){
   const b=r.sub(x,-3.171,.032*(i%4-1.49),1.134+i*.063)
   b.box(0,.033,0,.356,.061,.351,white,M.MATTE,31)
   b.front(.005,.031,.18,.294,.049,i%3?marine:red,M.MATTE)
  }
 }
 for(let x of [1.333,3.347,5.047])r.box(x,2.596,-3.799,.296,.082,1.974,0xffebc5,M.GLOW,45)
 f.front(.001,.731,.036,.38,.232,0xede3ca,M.MATTE)
 sign(f,0,.781,.043,.267,.057,'CARRYOUT',ocean,'Sans',779,1)
 sign(f,0,.72,.043,.262,.039,'ORDER ONLINE',iron)
 f.front(0,.664,.046,.175,.019,red,M.MATTE)
 q.box(2.96,.448,.104,.278,.665,.298,alu,M.METAL,31)
 q.box(2.959,.74,.116,.309,.053,.331,iron,M.METAL,31)
}
/** @param {Frame} q @param {Detail} l */
function shutters(q,l){
 const u=split+.019,v=end-.015,w=v-u,c=(v+u)/2
 const r=q.sub(c,gate)
 room(r,w+.042,2.687,6.113,0x847a6e,0x685e56,0x777064,.158,.378)
 // Four discoloured panes behind the folding grille.
 glazing(r,0,w-.024,.23,2.631,4,0x484747,l,-.297,0,.046,.336)
 r.box(0,.221,-.213,w,.132,.353,blue,M.METAL,31)
 r.box(0,2.568,-.153,w,.118,.374,iron,M.METAL,15)
 r.box(-.887,.692,-1.116,2.31,.946,.753,0x736557,M.PLANK,31)
 r.box(-.887,1.174,-1.116,2.381,.057,.779,0x9a8973,M.PLANK,31)
 for(let [sx,z]of [[-.324,-.449],[.487,-.463]]){
  r.front(sx,1.689,z,.273,.387,0xd3c6ad,M.MATTE)
  if(l){
   r.front(sx,1.741,z+.005,.192,.018,0x544940,M.MATTE)
   for(let j=0;j<5;j++){
    const w=.181-.021*((j+~~(sx*7)+9)%4)
    r.front(sx-.082+w/2,1.707-j*.022,z+.007,w,.006,0x625954,M.MATTE)
   }
  }
 }
 const n=30,pitch=w/n
 for(let i=0;i<=n;i++){
  const x=i*pitch-w*.5
  r.box(x,1.411,0,i===n/2?.072:.027,2.329,.037,iron,M.METAL,15)
  if(!l||i===n)continue
  for(let [j,y]of [.556,1.366,2.148].entries()){
   // The two links run on opposite sides of the uprights.
   const dy=j===0?.166:.289
   r.beam([x,y-dy,.028],[x+pitch,y+dy,.028],.017,.014,iron,M.METAL)
   r.beam([x,y+dy,-.029],[x+pitch,y-dy,-.029],.018,.013,iron,M.METAL)
   if(l===2)r.front(x,y,.023,.037,.046,0x6c6961,M.METAL)
  }
 }
 r.box(-.052,1.251,.048,.129,.183,.081,0x47443c,M.METAL)
 if(l)r.pipe([-.043,1.242,.079],[-.043,1.242,.109],.035,alu,M.CHROME,.035,8)
 // Rolling green cart at the shop end of the recess.
 const cart=q.sub(10.746,-.489,-.093)
 for(let s of [-1,1])cart.pipe([s*.244,.252,-.205],[s*.325,.252,-.205],.108,iron,M.MATTE,.108,10)
 cart.box(0,.695,0,.581,.931,.593,0x234e44,M.MATTE)
 cart.box(0,1.159,0,.637,.073,.671,0x31584b,M.MATTE)
 if(l){
  cart.box(0,1.209,-.066,.523,.042,.458,0x254838,M.MATTE)
  for(let s of [-1,1])cart.box(s*.162,.703,.302,.031,.771,.027,0x2e564a,M.MATTE,15)
 }
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 const q=f.sub(west,front)
 roof(q,l)
 sides(q,l)
 awning(q,l)
 orderWindow(q,l)
 shutters(q,l)
 lotOne(f,l)
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 const q=f.sub(west,front)
 solids(g,q,[[0,shop,0,-D],[shop,split,door,-D],[split,end,gate,-D],[end,W,0,-D]])
 g.rect(q,10.746,-.489,.641,.701,.048)
 g.rect(q,2.96,.162,.284,.226,.036)
 oneWalls(f,g)
}
export const carryout={...site(67749,draw,walls,lotPaving),extra:parkingOne}
