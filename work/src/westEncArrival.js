import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,atan2,hypot,abs,max,min,round,ceil,blend,tint,rng,cream,rail,coal,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {silver,iron,paper,bronze,door,pane,barnLamp,archBand} from './millwork.js'
import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'
import {bush,pots,tuft,bed} from './garden.js'
import {perimeter,grating,strip,cap} from './westJoinery.js'
import {village,villagePos,villageLocal,villagePolygon,villageAngle} from './villagePlan.js'
import {surface,drive,driverFoot,visit,curb,trace,streetBay,pointSign} from './westEncPlan.js'
import {chalk,sandstone,lime,quoin,travertine,umber,copper,pink,fall,darkClay,orangeTile,brick,sepia,dark,bronzed,dove,trim,shadow,green,teal,cool,gray,brass,black,sage,moss,olive,jade,soil,darkBlue,ocean,water,pool,plaster,light,pale,terrace,post,lead,creamTile,oliveDrab,westFacing,eastFacing,Y,roofArea,casement,clinicEaves,course,clinicWall,services,turret,archPass,clinicEntry,medicalCross} from './westEncMed.js'
import {paint} from './motors.js'

// The El Camino entrance doubles back around two oaks. The cars face
// the lower garage ramps, with an uninterrupted loop for drop-off.
const pinkWall=0xb96857,redStripe=0xb38170,grayStripe=0x878c88,fire=0xb63829
const stripe=0xe9dfcf,parkingYellow=0xf4c438,windows=0xa8aca7
const approach=surface([
 -93.418,-182.322,-86.427,-184.668,-78.442,-186.145,-71.682,-186.269,-66.562,-185.168,
 -60.962,-182.463,-56.381,-180.122,-56.627,-200.971,-62.791,-196.472,-67.736,-195.314,
 -77.774,-194.974,-85.831,-193.592,-94.056,-190.951,-96.548,-188.048
],.148,0x86847e,M.ROAD)
const court=surface([
 -64.131,-193.075,-63.088,-185.162,-59.979,-178.079,-55.341,-172.279,-50.101,-168.677,
 -46.278,-167.108,-40.994,-165.48,-36.061,-163.364,-17.429,-163.627,-2.135,-164.144,
  5.281,-165.521,10.472,-168.971,16.822,-177.712,19.236,-185.261,21.011,-194.348,
  19.318,-200.801,16.775,-207.89,11.176,-215.731,4.673,-219.634,1.658,-221.964,
 -38.45,-221.281,-46.981,-218.939,-54.788,-213.733,-60.735,-206.767,-63.247,-199.317
],.153,grayStripe)
const boxGarden=surface([-52.973,-164.01,-52.206,-151.116,-48.817,-149.916,-35.527,-149.946,-35.604,-164.128,-37.605,-165.772,-48.165,-165.46],.177,0x898977,M.CONCRETE)
const blindWalk=surface([
 -56.772,-166.792,-38.239,-166.792,-36.006,-167.197,-35.023,-129.382,
 -37.406,-127.638,-65.162,-126.398,-66.066,-128.291,-38.633,-129.72,-37.712,-132.549,-37.755,-164.265,-56.923,-164.326
],.16,creamTile)
const beds=[
 // islands below oak crowns
 [-54.422,-185.701,-53.095,-182.216,-49.583,-178.403,-46.191,-176.326,-42.704,-175.453,-38.025,-175.076,-36.301,-175.831,-35.913,-177.013,-36.037,-187.797,-51.539,-187.766,-53.422,-187.178],
 [-54.526,-196.036,-53.659,-194.368,-51.573,-193.212,-36.425,-193.428,-36.496,-207.537,-37.181,-209.367,-38.75,-209.939,-43.779,-209.821,-47.573,-208.253,-50.158,-206.416,-53.428,-202.497,-54.644,-198.488],
 // low tree beds on the clock side
 [.283,-186.669,.214,-176.711,1.342,-175.471,3.305,-175.727,6.081,-176.997,9.627,-179.968,11.499,-182.788,11.084,-185.146,9.739,-186.381,7.618,-186.774],
 [-.156,-197.891,4.348,-197.703,7.963,-198.467,8.926,-200.023,8.928,-202.588,7.115,-206.335,3.573,-209.089,1.328,-210.456,.009,-210.148],
 [-11.951,-192.377,-11.543,-187.649,9.512,-187.876,11.876,-188.849,13.032,-190.105,13.628,-192.114,13.493,-195.551,12.893,-196.903,11.035,-196.928,8.756,-195.179,6.411,-193.44,3.467,-192.714],
]
const bedsAnchor=[[-44.268,-182.144],[-44.169,-201.204],[4.496,-181.692],[3.267,-203.227],[3.857,-190.032]]
const monument=f=>f.sub(-87.547,-206.376,.791)
const flagPole=[-83.052,-211.48]
const garage=f=>f.sub(-35.62,-190.455,-.009)
const parkingXs=Array.from({length:13},(_,i)=>-34.397+i*2.642)
const cars=[]
for(let side of [-1,1]){
 const row=side<0?[2,8,1,6,0,9,4,3,8,0,5,-1,3]:[6,2,4,1,9,0,2,1,8,-1,1,3,2]
 const colors=side<0?[6,1,12,0,9,2,7,2,15,11,19,4,0]:[8,2,12,0,7,11,2,19,10,0,15,4,0]
 for(let j=0;j<13;j++){
  const v=row[j]
  if(v<0)continue
  const x=parkingXs[j],z=(side<0?-201.375:-184.179)+(j%3-.5)*.079
  cars.push([x,z,side*((j+3)%7===0?1:-1)*pi*.5+.016*sin(j*2+side),v,paint[colors[j]]])
 }
}
export const arrivalCars=drive(cars,court.y)
const bollards=[
 ...Array.from({length:15},(_,j)=>[-34.723+2.649*j,-169.525-.016*j]),
 ...Array.from({length:10},(_,j)=>{let a=-1.032+.184*j;return [-5.052+22.672*cos(a),-193.502+22.672*sin(a)]}),
 [12.161,-179.137],[9.389,-176.431],[6.871,-173.221],[4.192,-171.376],
 [-53.693,-173.444],[-56.893,-176.382],[-59.361,-179.583],[-60.981,-182.465],
 [-62.161,-196.797],[-61.317,-200.11],[-60.321,-202.596],[-59.087,-205.403],[-57.315,-207.377]
]
const lamps=[[-37.518,-186.633],[-37.413,-194.636],[-45.677,-178.147],[-44.879,-207.541],[1.753,-177.046],[1.821,-205.785]]
const stopSigns=[[-51.936,-186.291,.984],[-50.369,-195.264,1.41],[2.257,-190.369,1.666],[-38.813,-186.439,-1.647]]
const northArc=[
 [-100.298,-214.218,-95.131,-218.172,-89.841,-220.795,-84.931,-220.572,-80.719,-218.614,-78.548,-216.923],
 [-98.236,-209.966,-98.702,-207.723,-97.134,-203.788],
 [-97.885,-211.745,-93.382,-214.553,-90.991,-215.686,-87.942,-215.856,-84.186,-214.577,-81.947,-212.11,-80.811,-208.199,-80.869,-203.722],
 [-78.131,-203.234,-78.467,-208.693,-79.448,-212.747],
 [-74.706,-205.144,-69.819,-205.931]
]
export const northEntryHedges=northArc.slice(0,2).concat([northArc[2].slice(0,10)])
const lowHedges=northArc.slice(3).concat([northArc[2].slice(8)])
const pediatricPosts=[[-43.292,-156.38],[-41.648,-155.588],[-44.573,-154.573]]
export function arrivalWalls(g){
 const f=village(null)
 driverFoot(g,arrivalCars)
 for(let loop of beds)g.poly(villagePolygon(loop),.112)
 for(let h of lowHedges)visit(f,h,(p,w)=>g.rect(p,0,0,w,.795),true)
 g.rect(monument(f),0,-.708,10.091,1.948)
 g.rect(monument(f),5.25,.304,1.474,1.264)
 g.post(f,...flagPole,.187)
 for(let [x,z]of bollards)g.post(f,x,z,.163)
 for(let [x,z]of lamps)g.post(f,x,z,.129)
 for(let [x,z]of stopSigns)g.post(f,x,z,.083)
 // Ramp endpoints stay above the common terrain. The clinic's
 // below-grade garages do not connect to the public sidewalk mesh.
 let p=garage(f)
 g.rect(p,11.744,0,23.717,4.922)
 g.rect(p,18.698,-4.914,37.402,4.761)
 g.rect(p,34.344,-2.318,3.286,.31)
 g.rect(f,-46.047,-156.562,4.692,3.771)
 g.rect(f,-48.951,-152.493,4.671,1.62)
 for(let [x,z]of pediatricPosts)g.post(f,x,z,.312)
 for(let l of [[-52.547,-155.186,.619,7.894],[-44.217,-150.238,14.844,.575],[-47.569,-163.851,7.591,.454]])g.rect(f,...l)
}
export function arrivalHeight(x,z){
 return boxGarden.at(x,z)??blindWalk.at(x,z)??court.at(x,z)??approach.at(x,z)
}
export function arrivalGuests(dine,stand){
 const f=village(null)
 for(let [x,z,a,k]of [[-28.652,-166.413,1.638,24],[-23.396,-166.761,-.231,33],[-23.071,-166.046,-2.164,27],[-1.467,-168.039,-.209,30],[7.377,-173.356,.876,26],[17.089,-199.281,1.791,21],[14.591,-182.745,-1.691,30],[-44.687,-153.292,1.772,31]])stand(f.sub(x,z,a),k)
 dine(f.sub(-49.228,-152.427,pi,.179),26)
}
function flag(f,l){
 let q=f.sub(...flagPole,-.544)
 q.pole(0,0,.146,11.821,.078,silver,M.METAL,.043)
 q.pole(0,0,.095,.112,.218,silver,M.CHROME,.204)
 q.ball(0,11.996,0,.084,brass,M.METAL)
 let n=l?16:5
 const pt=(s,t)=>q.p(.043+s*.714+.064*sin(5.614*t+1.816*s),11.849-2.117*s-t*(1.108+.501*s),.105*sin(12.961*s+3.217*t)+s*.344)
 for(let j=0;j<13;j++)for(let k=0;k<n;k++){
  let c=k<n*.36&&j<7?darkBlue:j%2===0?0xa3342c:dove
  q.b.quad(pt(k/n,j/13),pt(k/n,(j+1)/13),pt((k+1)/n,(j+1)/13),pt((k+1)/n,j/13),c,M.FABRIC)
 }
 if(l)for(let j=0;j<6;j++)for(let k=0;k<5;k++){
  const a=(k+.5)*.069,t=(j+.579+(k%2)*.312)*.079
  q.b.tri(pt(a-.014,t-.01),pt(a,t+.021),pt(a+.014,t-.01),dove,M.FABRIC)
 }
}
function address(f,l){
 const q=monument(f),R=rng(8415)
 for(let h of lowHedges)visit(f,h,(p,w)=>{
  let n=ceil(w/.919)
  p.flat(0,.111,0,w+.015,.972,soil,M.SOIL)
  for(let i=0;i<n;i++)bush(p,w*((i+.5)/n-.5),.116,R.b(-.036,.038),R.b(.514,.602),R.b(.543,.778),R.pick([0x425632,0x5a6528,0x52622d]),R,l)
 },true)
 q.box(0,.328,0,10.048,.515,.279,pinkWall,M.STUCCO)
 q.box(0,.578,0,10.094,.053,.311,post,M.STUCCO)
 q.box(0,.616,.009,9.734,.031,.11,bronzed,M.METAL)
 q.pole(5.264,.31,.094,.769,.758,pinkWall,M.STUCCO,.751,24)
 q.pole(5.264,.31,.825,.076,.759,post,M.STUCCO,.765,24)
 // Free-standing dark bronze letters above, not on, the cast curb.
 for(let [x,w,s]of [[-3.921,1.874,'PALO'],[-1.916,1.859,'ALTO'],[.119,2.036,'MEDICAL'],[3.047,3.454,'FOUNDATION']]){
  sign(q,x,.86,.166,w,.523,s,0x433325,'Fraunces',631,0,false,true)
  sign(q,x+.015,.854,.119,w,.523,s,0xc6986d,'Fraunces',631,0,false,true)
 }
 const n=q.sub(5.245,.325,.139)
 for(let j=0;j<3;j++)sign(n.sub(0,0,(1-j)*.44),0,.542,.783,.316,.313,'795'[j],dove,'Sans',650)
 for(let i=-6;i<=5;i++){
  let x=.826*i
  bush(q,x,.143,-.861,.696,R.b(.564,.817),R.pick([0x425329,0x717437,0x4b6931]),R,l)
  bush(q,x,.145,-1.844,.807,R.b(.443,.772),R.pick([0x496229,0x657735,0x5f782c]),R,l)
  if(l)for(let z of [-1.883,1.033,1.753])tuft(q,x+.193,.139,z,.951,z<-.4?1.124:.264,R.pick([moss,olive,0x938e45]),R)
 }
 for(let x of [-3.825,-.064,3.775]){
  let t=q.sub(x,1.379)
  t.pole(0,0,.126,.247,.045,bronzed,M.METAL)
  t.pipe([0,.307,.109],[0,.496,-.117],.149,bronzed,M.METAL,.158,9)
  if(l)t.pipe([0,.492,-.129],[0,.517,-.147],.129,light,M.GLOW)
 }
 flag(f,l)
}
function islands(f,l){
 const R=rng(756873),H=.489
 for(let [j,loop]of beds.entries()){
  const [x,z]=bedsAnchor[j]
  f.b.poly([villagePolygon(loop)],H-.041,j<2?0x6b4737:0x654839,M.SOIL)
  visit(f,loop,(p,w,i,e)=>{
   p.box(0,.318,0,w+.055,.345,.2,pinkWall,M.STUCCO)
   p.box(0,.484,.006,w+.082,.064,.239,post,M.STUCCO)
   const n=max(1,round(w/1.56))
   for(let k=0;k<n;k++){
    let a=.471+R()*.291,d=(k+.47)*w/n-w*.5
    let dx=x-e.cx,dz=z-e.cz
    let m=R.b(.141,.359),U=e.cx+dx*m+d*cos(e.a),V=e.cz+dz*m+d*sin(e.a)
    bush(f,U,.455,V,a,R.b(.263,.657),R.pick([0x557127,moss,olive,0x56663a]),R,l,j>1&&k%3===0?0xa24f55:0)
    if(l&&k%2===0)tuft(f,U-.214,.463,V-.358,.715,.498,0x858c4b,R)
   }
  })
  if(l)for(let k=0;k<(j<2?24:8);k++){
   const s=R.b(-1,1),t=R.b(-1,1)
   let U=x+s*(j<2?5:2),V=z+t*(j<2?3:1.514)
   bush(f,U,.446,V,.441,R.b(.332,.71),R.pick([moss,sage,olive]),R,l)
  }
 }
}
function garageRamp(f,l){
 const p=garage(f),tan=0xc48873,blacktop=0x68615e
 // Each walled ramp has a visible landing in the public court. The
 // occluded section is represented with a progressively darker surface.
 for(let [x,z,d,a]of [[0,0,23.516,0],[37.21,-4.876,37.21,pi]]){
  const q=p.sub(x,z,a),N=13
  for(let j=0;j<N;j++)q.flat((j+.5)*d/N,.163,z===0?.02:0,d/N+.009,4.468,blend(0xa69f95,0x272725,(j/N)**.837),M.CONCRETE)
  for(let s of [-1,1]){
   if(z!==0&&s===-1)continue
   q.box(d/2,.489,s*2.357,d,.684,.231,pinkWall,M.STUCCO)
   q.box(d/2,.826,s*2.358,d+.091,.073,.263,tan,M.CONCRETE)
   q.box(d*.532,.426,s*2.249,d*.889,.355,.087,blacktop,M.CONCRETE)
  }
  q.box(d-.094,.637,0,.281,.942,4.684,pinkWall,M.STUCCO)
  q.box(d-.085,1.121,0,.362,.076,4.814,tan,M.CONCRETE)
  for(let s of [-1,1]){
   const qx=1.188
   q.pole(qx,2.19*s,.317,2.967,.052,bronzed,M.METAL)
   q.pole(qx,2.19*s,3.223,.139,.076,bronzed,M.METAL)
   q.box(qx,1.241,s*2.19,.567,.677,.103,bronzed,M.METAL)
   if(l){
    q.pipe([qx,2.801,s*1.096],[qx,3.272,s*1.096],.013,bronzed,M.METAL)
    q.pole(qx+1.31,s*2.147,.185,.881,.099,parkingYellow,M.METAL)
    q.pole(qx+1.31,s*2.147,.751,.137,.113,dark,M.METAL)
   }
  }
  let r=q.sub(1.188,0,pi*.5)
  r.box(0,3.311,0,4.548,.109,.112,bronzed,M.METAL)
  r.box(0,2.811,0,3.408,.184,.166,parkingYellow,M.METAL)
  sign(r,0,2.811,.091,2.663,.138,a===0?'PARKING    ↓':'GARAGE',dark,'Sans',700,3)
  if(l){
   for(let x of [-1.513,1.502])r.box(x,2.811,.081,.104,.191,.033,dark,M.METAL)
   q.flat(.087,.174,0,.147,4.084,stripe,M.WHITELINE)
   pointSign(q,3.337,.015,0,.168,stripe,.95)
   q.box(d-2.461,.42,0,4.987,.547,4.312,0x353230,M.METAL)
   q.box(d-2.411,.721,0,5.091,.106,4.461,post,M.CONCRETE)
   for(let j=0;j<7;j++)q.box(d-4.961,.273+j*.044,0,.046,.02,4.146,lead,M.METAL)
  }
 }
 p.box(30.105,.511,-2.432,14.226,.774,.318,pinkWall,M.STUCCO)
 p.box(30.091,.911,-2.435,14.407,.074,.331,tan,M.CONCRETE)
}
function furniture(f,l){
 for(let [i,[x,z]]of bollards.entries()){
  const p=f.sub(x,z)
  p.pole(0,0,.131,.839,.167,i>14?0x989994:0x929398,M.CONCRETE,.166,10)
  p.pole(0,0,.96,.079,.177,cool,M.STONE,.16,10)
  if(l)p.pole(0,0,.855,.028,.173,lead,M.METAL,.167,10)
 }
 for(let [x,z]of lamps){
  let p=f.sub(x,z)
  p.pole(0,0,.461,5.451,.053,bronzed,M.METAL,.043)
  p.box(0,5.89,0,.541,.244,.413,bronzed,M.METAL)
  if(l)p.box(0,5.759,0,.487,.043,.382,light,M.GLOW)
 }
 for(let [j,[x,z,a]]of stopSigns.entries()){
  let p=f.sub(x,z,a)
  p.pole(0,0,.431,1.876,.042,lead,M.METAL)
  p.box(0,1.995,0,.673,.821,.092,gray,M.METAL)
  p.front(0,1.995,.053,.634,.791,dove)
  p.front(0,2.202,.062,.594,.259,j===1?fire:teal,M.METAL)
  sign(p,0,2.207,.073,.463,.163,j===1?'STOP':'PARKING',dove,'Sans',651)
  if(l){
   sign(p,0,1.972,.07,.531,.119,'PATIENTS',teal,'Sans',567)
   sign(p,0,1.777,.069,.416,.116,'ONLY',teal,'Sans',661)
  }
 }
 let h=f.sub(-47.139,-187.06)
 h.pole(0,0,.461,.632,.123,fire,M.METAL)
 h.pole(0,0,1.089,.164,.134,fire,M.METAL,.089)
 h.pipe([-.227,.864,0],[.221,.864,0],.082,fire,M.METAL)
 for(let s of [-1,1])h.pipe([.173*s,.864,0],[.243*s,.864,0],.094,0x93382e,M.METAL)
}
function pavement(f,l){
 approach.draw(f.b)
 court.draw(f.b)
 blindWalk.draw(f.b)
 const stripes=[[-171.871,5.807],[-176.481,3.079],[-182.986,9.128],[-201.358,6.239],[-207.866,6.507],[-215.763,9.218]]
 for(let i=0;i<13;i++){
  let x=-34.286+2.71*i
  const color=i%2?grayStripe:redStripe
  for(let [z,d]of stripes){
   let q=f.sub(x,z)
   q.flat(0,.157,0,2.709,d,color,M.CONCRETE)
   if(l)q.flat(1.227,.162,0,.121,d+.003,windows,M.CONCRETE)
  }
 }
 for(let [x,w,z,d]of [[-17.811,37.828,-168.38,5.171],[-20.053,32.367,-220.33,1.701]]){
  f.flat(x,.165,z,w,d,0xc9826d,M.CONCRETE)
  if(l)for(let j=1;j<round(w/1.502);j++)f.flat(x-w*.5+j*1.504,.173,z,.025,d,0xa66658,M.CONCRETE)
 }
 const m=8
 for(let j=0;j<m;j++){
  let a=-.912+j*1.843/m,x=-5.052+17.475*cos(a),z=-193.502+17.475*sin(a)
  const q=f.sub(x,z,a)
  q.flat(0,.169,0,6.395,1.113,j%2?0xaf8670:0xb68a79,M.CONCRETE)
  q.flat(0,.172,-.849,6.88,.384,0xafa490,M.CONCRETE)
 }
 if(l){
  for(let z of [-184.179,-201.375])streetBay(f,-34.397,z,-pi*.5,13,l,2.642,.163,5.271,stripe,false)
  for(let [x,z,a]of [[-29.168,-174.441,0],[-3.356,-174.395,0],[-9.696,-213.736,pi],[-32.563,-213.461,pi],[-72.697,-188.364,0],[-71.639,-192.341,pi]])pointSign(f,x,z,a,z<-186&&z>-193?.153:.171,stripe,.961)
  for(let j=0;j<7;j++)f.flat(-18.004,.174,-170.071-.381*j,4.363,.192,creamTile,M.WHITELINE)
  f.flat(-57.618,.173,-190.463,.149,9.958,stripe,M.WHITELINE)
  f.flat(-55.039,.174,-190.412,.071,5.369,parkingYellow,M.WHITELINE)
 }
}
function byTheSea(f,l){
 const q=f.sub(-45.939,-156.42)
 const marine=0x567c9f,board=0x955332,doorWhite=0xf9f3dc,sea=0x566fa3
 boxGarden.draw(f.b)
 q.flat(0,.183,0,11.79,11.369,marine,M.FABRIC)
 q.flat(4.916,.185,0,2.805,11.232,sea,M.FABRIC)
 // The rubber play surface changes colour around scalloped wave edges.
 let n=l?28:10
 for(let j=0;j<n;j++){
  const x=-5.794+j*11.567/n,X=-5.794+(j+1)*11.567/n
  const pt=(x,k)=>q.p(x,.189,k===2?5.551:2.176+sin(x*.714)*.94+k*.39)
  for(let k=0;k<=1;k++)q.b.quad(pt(x,k),pt(x,k+1),pt(X,k+1),pt(X,k),k===0?0xcabbd1:0x9297bb,M.FABRIC)
 }
 q.box(-6.602,.861,1.019,.263,1.427,7.823,sandstone,M.STUCCO)
 q.box(1.788,.781,6.224,14.869,1.271,.422,sandstone,M.STUCCO)
 q.box(-1.636,.789,-7.429,7.591,1.228,.367,sandstone,M.STUCCO)
 q.box(-3.124,.413,3.932,4.809,.38,1.168,plaster,M.TERRAZZO)
 q.box(-3.142,.621,4.178,4.856,.072,1.13,quoin,M.STONE)
 // Wooden climbing boat with raised white stern rail and boarding ladder.
 const hull=[-2.159,1.085,.894,1.116,1.822,.472,2.32,-.056,1.705,-.563,.883,-1.034,-2.161,-.991]
 visit(q,hull,(p,w)=>{
  p.box(0,.821,0,w+.053,1.134,.078,board,M.PLANK)
  p.box(0,1.408,0,w+.113,.117,.146,0xbf7140,M.PLANK)
  if(w>2.018){
   p.disk(-w*.191,.812,.059,.183,.183,bronzed,M.METAL,13)
   p.disk(-w*.191,.811,.065,.142,.142,marine,M.GLASS,12)
  }
 })
 q.box(-.594,1.318,0,3.139,.175,2.154,umber,M.PLANK)
 for(let j=0;j<=5;j++){
  let z=-.878+.343*j
  q.box(-2.093,1.822,z,.098,.821,.282,doorWhite,M.PLANK)
  q.pipe([-2.158,2.235,z],[-2.051,2.235,z],.126,doorWhite,M.PLANK,.126,8)
 }
 for(let z of [-.978,.983]){
  q.pole(-1.101,z,1.38,.962,.061,gray,M.METAL)
  q.pipe([-1.112,2.143,z],[-2.098,2.143,z],.044,gray,M.METAL)
 }
 q.pole(-.727,.061,1.392,2.264,.058,brass,M.METAL)
 if(l){
  q.b.tri(q.p(-.723,3.558,.063),q.p(.119,3.268,.118),q.p(-.73,2.963,.062),0xb14b37,M.FABRIC)
  for(let x of [-.847,-.168])q.pipe([x,.177,1.827],[x,1.437,1.061],.047,wood,M.PLANK)
  for(let i=0;i<4;i++)q.pipe([-.868,.344+.258*i,1.697-i*.155],[-.127,.344+.258*i,1.697-i*.155],.028,wood,M.PLANK)
  q.ring(-.74,.809,-.961,.318,.318,.075,doorWhite,M.FABRIC,17,0,pi*2)
 }
 const R=rng(6452)
 for(let [x,z]of pediatricPosts){
  f.pole(x,z,.16,1.053,.114,umber,M.PLANK)
  f.pipe([x,.985,z-.243],[x,.986,z+.241],.178,0xc66737,M.PLANK)
 }
 for(let k=0;k<7;k++)bush(q,-6.439,.18,-6.61+k*1.164,.718,R.b(.773,1.449),moss,R,l,k%2?0xebd4ca:0)
}
const wood=0xb99468
export function arrival(b,l){
 const f=village(b)
 pavement(f,l)
 islands(f,l)
 address(f,l)
 garageRamp(f,l)
 furniture(f,l)
 byTheSea(f,l)
}

