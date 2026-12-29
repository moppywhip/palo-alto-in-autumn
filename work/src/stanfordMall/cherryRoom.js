import {M,pi,TAU,sin,cos,rng,tint} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {glass} from '../display.js'
import {bottle} from '../laneDetails.js'
import {site,footprint,along} from './axis.js'
import {party,kink,tipU,bistroPoly} from './buildingWPlan.js'
import {wall,rail,slab,boards,black,chrome,brass,milk,glow} from './shopfront.js'
import {tables,bistro,chair,cup} from './table.js'
import {urn} from './flowers.js'

const wine=0x673127,cherry=0x7d412b,rosewood=0x432c26,espresso=0x281e1a
const slate=0x3a3c3a,bronze=0xa17a44,ochre=0xf2b755,leaf=0xd89745
const amber=0xf79739,iron=0x292426,pepper=0x53392c,shade=0x3e3b42
const wood=0x895336,caramel=0xdaa564,kitchen=0x9d9e92
const bronzeGold=0xb97b2e
// Above the pass is an original ochre landscape with washes of stone
// green and two processions, an interpretation of the long painted mural.
function mountain(){
 return pic('ssc.china.hills',476,99,(g,w,h)=>{
  const R=rng(51726)
  g.fillStyle='#eab166';g.fillRect(0,0,w,h)
  function wash(x,y,rx,ry,rot,c){
   g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,rot,0,TAU);g.fill()
  }
  function line(x,y,X,Y,t,c){
   g.lineWidth=t;g.strokeStyle=c;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
  }
  for(let k=0;k<32;k++)wash(R()*w,R()*h,R.b(12,51),R.b(4,22),R.b(-.66,.65),'rgba(255,217,140,.28)')
  wash(382,28,17,17,0,'#ca6034')
  for(let k=0;k<11;k++){
   const u=k*49+R.b(-12,11),y=R.b(6,39)
   wash(u+7,y+18,19,35,.632,'rgba(126,123,81,.33)')
   line(u-19,y+49,u+5,y-6,.9,'#a67a38')
   line(u+5,y-6,u+16,y+19,.6,'#9e763e')
  }
  for(let i=0;i<26;i++)wash(R()*w,R.b(39,93),R.b(14,54),R.b(2,7),.12,'rgba(253,220,151,.63)')
  for(let [x,y]of [[25,64],[192,59],[302,56],[432,73]]){
   line(x,y,x+7,y-36,2,'#633926')
   for(let j=0;j<8;j++){
    const u=x+R.b(-22,29),v=y+R.b(-48,-18)
    line(x+5,y-22,u,v,1,'#623a27')
    for(let k=0;k<5;k++)wash(u+R.b(-8,8),v+R.b(-6,6),R.b(2,11),R.b(1,4),-.279,R.pick(['#5a6336','#8c4a30','#b87330','#4c684e']))
   }
   wash(x,y,16,4,0,'#729472')
  }
  for(let [x,y]of [[127,57],[247,44],[401,66]]){
   for(let k=0;k<4;k++)line(x-17+k*11,y-15,x-17+k*11,y+1,1.4,'#744230')
   line(x-25,y-16,x+27,y-16,2,'#684127')
   for(let j=0;j<3;j++){
    const a=x+R.b(-4,4)
    line(x-21,y-15-j,a,y-23-j,1.52,'#9e4535')
    line(a,y-23-j,x+22,y-15-j,1.52,'#9e4535')
   }
  }
  for(let [x,y]of [[53,69],[83,83],[117,77],[328,71],[363,87],[392,84]]){
   const c=R.pick(['#76472d','#a93625','#45553d','#79605f','#2d5c64'])
   wash(x,y+2,7,2,.043,'#b57e40')
   line(x,y-16,x+1,y-3,6,c)
   line(x-6,y-9,x+5,y-17,3,c)
   wash(x+1,y-19,2.5,3,-.29,'#e8b481')
   wash(x,y-22,3.2,2.41,.152,'#48302b')
  }
  for(let j=0;j<117;j++)wash(R()*w,80+R()*h*.28,R.b(3,13),R.b(.6,3),R.b(-.8,.8),R.pick(['#9c7843','#bc8843','#9a7d46','#60836c']))
  g.fillStyle='#a1311e';g.fillRect(w-23,9,8,15)
 })
}
function windows(q,l){
 // Staggered rectangles continue above the high backs of the central
 // banquettes. Keep enough open slots to see the lanterns beyond.
 const r=rng(37708)
 for(let i=0;i<8;i++){
  let x=(i-3.5)*.842
  let y=1.132
  for(let j=0;j<3;j++){
   const h=j===2?3.61-y:r.b(.584,.887)
   q.box(x-.405,y+h*.5,0,.039,h,.057,rosewood,M.METAL)
   q.box(x,y,0,.82,.04,.054,rosewood,M.METAL)
   if(i%3!==j){
    const c=r.pick([0x984337,0xe39832,0x88422f,0x9d5128,0xb64520,0xa96b32])
    if(l)q.box(x,y+h*.5,0,.776,h-.061,.026,c,M.GLAZE)
   }else if(l)glass(q,x,.804,y+.014,y+h,0,.163)
   y+=h
  }
 }
 q.box(3.348,2.392,0,.046,2.568,.057,rosewood,M.METAL)
 for(let h of [1.193,3.609])q.box(0,h,0,6.752,.072,.089,cherry,M.MAPLE)
 if(l){
  q.box(0,3.684,0,6.799,.044,.158,brass,M.METAL)
  for(let i=-3;i<=3;i++)q.box(i,3.646,0,.069,.094,.087,cherry,M.METAL)
 }
}
function lantern(q,l,x,z,y,d=.185){
 const m=l===2?11:7
 q.pole(x,z,y+.364,3.976-y-.364,.01,iron,M.METAL,.009,5)
 q.pole(x,z,y+.356,.058,.059,bronze,M.METAL)
 // Deliberately open mouths. The lit disk sits above the metal rim.
 q.pole(x,z,y,.367,d,bronzeGold,M.CHROME,d*.857,m,false)
 q.pole(x,z,y+.013,.16,d*.963,amber,M.GLOW,d*.845,m,false)
 q.pole(x,z,y+.116,.027,d*.89,ochre,M.GLOW,d*.87,m)
 q.ball(x,y+.044,z,.059,glow,M.GLOW,.084,.059,6)
}
function ceiling(q,l){
 slab(q,bistroPoly,4.485,.345,espresso,M.PLANK,rosewood,0x38302e)
 if(!l)return
 const r=rng(1902)
 for(let x=21.372;x<58.869;x+=1.563){
  const d=x>50?Math.max(2.774,10.763-(x-50)*1.067):x>41?13.272:11.719
  const a=x>39.94?2.611:-.104
  q.box(x,(x>42?4.224:4.115),a-d*.5,.173,.514,d,cherry,M.MAPLE)
 }
 for(let [a,b,z]of [[22.57,38.416,-2.887],[22.457,39.15,-7.163],[41.857,53.509,-.616],[41.669,49.647,-6.481]]){
  q.box((a+b)*.5,4.014,z,b-a,.109,.079,espresso,M.METAL)
  for(let x=a+.435;x<b-.115;x+=1.222)lantern(q,l,x,z,r.b(2.596,3.128),r.b(.157,.207))
 }
 for(let x of [24.392,30.08,34.027,38.015]){
  q.pole(x,-9.496,4.01,.073,.892,black,M.METAL,.873,15)
  q.pole(x,-9.496,3.984,.028,.851,0xffd795,M.GLOW,.861,15)
 }
}
function pass(q,l){
 const f=q.sub(30.708,-11.802)
 f.box(0,.633,0,19.622,1.266,.279,slate,M.METAL,31)
 f.box(0,3.632,0,19.633,1.813,.283,0x877464,M.STUCCO)
 f.front(0,3.658,.153,18.894,1.645,0xffe0b4,M.SIGN,mountain(),1.11)
 for(let x of [-9.45,9.45])f.box(x,3.671,.164,.083,1.737,.141,bronze,M.METAL)
 for(let a of [2.809,4.503])f.box(0,a,.147,18.974,.081,.142,bronze,M.METAL)
 f.box(0,1.63,-1.954,19.615,3.317,.226,0x968e81,M.STONE)
 f.box(0,2.391,-.758,19.532,.456,1.257,kitchen,M.METAL)
 f.box(0,.531,.161,19.611,1.074,.879,rosewood,M.MAPLE)
 f.box(0,1.09,.164,19.748,.089,.979,0x7f7167,M.STONE)
 if(l){
  for(let x=-8.962;x<9.647;x+=1.478){
   f.box(x,2.465,-.024,.753,.128,.23,chrome,M.METAL)
   f.box(x,2.385,-.081,.627,.045,.287,glow,M.GLOW)
   for(let i=0;i<2;i++){
    const v=x-.311+.61*i
    f.pole(v,.277,1.139,.059,.118,milk,M.GLAZE,.156,8)
    f.pole(v,.277,1.198,.021,.134,i?0xba6a25:0x547945,M.MATTE,.099,9)
    f.pole(v-.223,.232,1.128,.162,.055,0x7a4c2a,M.GLAZE)
   }
  }
  for(let x of [-8.526,-4.219,.183,5.866,8.502]){
   f.box(x,1.96,-.08,.073,1.603,.099,kitchen,M.METAL)
   f.box(x,2.226,-.174,.382,.247,.173,black,M.METAL)
   f.front(x,2.211,-.08,.327,.205,0x85a6a6,M.GLOW)
  }
 }
}
function bar(f,l,plan){
 const q=f.sub(40.516,-15.637,-pi*.5),r=rng(51738)
 if(plan)plan.nav.push(g=>{
  g.rect(q,0,.221,7.837,.615)
  g.rect(q,.109,1.879,7.252,.872)
  g.rect(q,3.257,1.134,.871,2.061)
 })
 else{
  wall(q,-3.851,3.845,0,4.529,rosewood,M.MAPLE,.235,.061)
  q.box(0,.477,.243,7.562,.954,.513,espresso,M.MAPLE)
  q.box(.091,.512,1.869,7.352,1.024,.739,rosewood,M.MAPLE)
  q.box(3.319,.518,1.156,.896,1.038,2.017,rosewood,M.MAPLE)
  q.box(.081,1.074,1.879,7.483,.125,.906,cherry,M.MAPLE)
  q.box(.016,1.138,1.987,7.41,.018,.735,0x976344,M.GLAZE)
  q.box(0,1.921,.086,7.147,1.87,.114,0x8c8471,M.MIRROR)
  q.box(-.292,2.85,1.05,6.748,.167,2.083,0x40332c,M.PLANK)
  if(l){
   rail(q,-3.59,3.587,.143,.054,.049,brass,2.441)
   rail(q,-3.509,3.524,2.704,.357,.056,bronze,1.851)
   for(let y of [.974,1.462,1.95]){
    rail(q,-3.656,3.656,y,.348,.04,0x886448,.32)
    for(let j=0;j<39;j++)if(r()<.884){
     const x=(j-19)*.171
     bottle(q,l,x,y+.023,.337,r.pick([0x693c25,0x314733,0x8c4e27,0x3f2b20,0x3d443f]),r.b(.036,.061),r.b(.254,.403),r.pick([0xedd18b,0x775348,0xe9c8a2]))
    }
   }
   for(let x of [-2.8,-1.435,.123,1.762]){
    q.pole(x,1.79,2.508,.217,.139,bronze,M.METAL,.089,8)
    q.pole(x,1.79,2.495,.017,.113,glow,M.GLOW)
   }
   for(let i=0;i<6;i++){
    const x=i*.947-2.99
    q.pole(x,1.77,1.134,.28,.016,chrome,M.CHROME)
    q.pipe([x,1.409,1.77],[x,1.409,1.956],.022,chrome,M.CHROME)
    q.pole(x,1.95,1.416,.114,.023,i%2?wine:wood,M.MAPLE)
    if(i%2&&l===2)cup(q.sub(0,0,0,1.135),x+.104,2.131,true)
   }
  }
 }
 for(let i=0;i<7;i++){
  let x=i*.897-3.001,p=q.sub(x,2.697,pi)
  if(plan)plan.nav.push(g=>g.rect(p,0,0,.449,.441))
  else if(l){
   p.box(0,.72,0,.409,.071,.417,0xb8a174,M.FABRIC)
   p.box(0,1.014,-.201,.451,.174,.037,espresso,M.MAPLE)
   for(let d of [-1,1])for(let s of [-1,1])p.box(s*.182,d>0?.342:.523,d*.181,.033,d>0?.672:1.04,.036,rosewood,M.MAPLE)
   p.box(0,.282,.18,.41,.036,.032,bronze,M.CHROME)
  }
 }
}
const room=[
 [22.669,-1.76,0,.851,[30,32]],[24.622,-1.736,0,.846],
 [22.716,-4.343,0,1.416],[25.113,-4.336,0,1.409,[33,25,21]],
 [22.726,-7.459,0,1.431,[31,26]],[25.087,-7.46,0,1.436],
 [31.615,-2.161,0,1.352,[30,23,0,22]],[34.478,-2.192,0,1.416],
 [37.19,-2.194,0,1.436,[25,22,26,34]],
 [31.116,-5.623,0,1.409],[33.959,-5.609,0,1.428,[23,25,27]],
 [36.718,-5.615,0,1.436],[39.812,-5.602,0,.88],
 [31.047,-8.639,0,.812,[26,22]],[33.753,-8.68,0,1.426],
 [36.57,-8.653,0,1.407,[31,21,25,29]],[39.632,-8.627,0,.865],
 [42.169,1.447,0,1.442,[22,33,27,31]],[46.922,1.431,0,1.447],[49.254,1.464,0,.869,[25,24]],
 [46.928,-2.334,0,1.42],[49.332,-2.307,0,1.413,[26,21]],
 [52.04,-2.257,0,.895],
 [43.792,-6.299,0,.928],[46.693,-6.28,0,1.379,[27,23,26]],[49.348,-6.28,0,.819,[30,21]],
 [52.368,.991,0,1.316,[31,27,24]],[55.177,.949,0,1.362],[57.586,.967,0,.856,[22,21]],
 [53.969,-4.225,0,.758,[33,30]]
]
const lobbies=[[29.769,-3.695,.095],[45.407,-10.434,.879]]
function stands(f,l,plan){
 for(let [x,z,a]of lobbies){
  const q=f.sub(x,z,a)
  if(plan){plan.nav.push(g=>g.rect(q,0,0,1.711,.722));continue}
  q.box(0,.517,0,1.637,1.033,.634,rosewood,M.MAPLE)
  q.box(0,1.059,0,1.721,.082,.727,0x9c886c,M.STONE)
  q.front(0,.571,.321,1.518,.838,0x704430,M.MAPLE)
  if(l){
   sign(q,0,.587,.325,1.177,.158,'P.F. CHANG’S',0xffdf9d,'Sans',510,5)
   q.box(.372,1.238,.052,.288,.233,.032,black,M.METAL)
   q.box(.372,1.163,.019,.136,.183,.059,black,M.METAL)
   q.box(-.412,1.142,.013,.316,.074,.24,0xa88969,M.MATTE)
   q.box(-.425,1.181,.012,.295,.016,.235,0x362820,M.FABRIC)
  }
 }
}
const rails=[[34.328,-3.94],[35.689,-7.252],[45.917,-4.291]]
const decor=[[21.731,-9.486],[25.472,-.713],[39.08,-.833],[29.898,-.779],[41.81,-9.401],[55.389,-3.366]]
export function cherryFloor(q,l,plan){
 tables(q,l,plan,room,bistro)
 stands(q,l,plan)
 bar(q,l,plan)
 if(plan){
  plan.nav.push(g=>{
   g.rect(q,30.708,-11.527,19.622,.759)
   for(let [x,z]of rails)g.rect(q,x,z,6.739,.234)
   for(let [x,z]of decor)g.post(q,x,z,.446)
  })
  for(let [x,z,a,k,c]of [[29.759,-4.613,1.72,23,black],[28.842,-2.61,-1.081,32],
   [27.961,-2.057,-.886,26],[27.393,-4.737,.527,20,black],[33.492,-10.309,-1.077,27,black],
   [38.427,-10.287,1.037,25],
   [43.214,-1.662,-1.147,36],[44.499,-10.078,.787,22,black],[46.304,-11.549,2.613,27],
   [42.793,-8.683,-1.964,31],[50.628,-3.948,1.918,25,black],[41.534,-15.22,0,21,black]
  ])plan.stand(q.sub(x,z,a),k,c)
  return
 }
 ceiling(q,l)
 pass(q,l)
 for(let [x,z]of rails){
  let f=q.sub(x,z)
  f.box(0,.559,0,6.747,1.129,.172,rosewood,M.MAPLE)
  f.box(0,1.123,0,6.806,.119,.242,cherry,M.MAPLE)
  windows(f,l)
 }
 // Pleated wall opposite the two entrances.
 const p=q.sub(party+.135,-5.889,-pi/2)
 boards(p,-5.756,5.786,.029,4.566,.078,l,pepper,0,M.MAPLE,.166)
 for(let [x,z]of decor)urn(q,x,0,z,l,5,.69,0x543c36)
}
