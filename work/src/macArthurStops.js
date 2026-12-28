// Original stop furniture, arranged along the twenty-foot canopy modules.
// Most printed information is deliberately limited to verified departures.
// This is a street scene, with no guessed timetable or live ETA.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,abs,rng,tint} from './palette.js'
import {seatRow} from './benches.js'
import {pic,sign,textFit} from './atlas.js'
import {walk} from './macArthurPaving.js'
import {busRoof,transitCentre,shellSpan} from './macArthurCanopy.js'
const iron=0x576361,silver=0xa4afa9,alum=0xbec1b8,slate=0x344655,blue=0x1b4b79,sand=0xd0c3a7
// Bay number, signed edge, x, z, operator, first and second destination,
// optional route and its additional destination, VTA passenger stop ID.
export const transitStops=[
 [1,-1,-255.604,-161.584,'VTA','DROP OFF','SamTrans','','','60519'],
 [2,-1,-255.618,-186.145,'SamTrans','DROP OFF','VTA'],
 [3,-1,-255.642,-210.122,'SamTrans','280','East Palo Alto'],
 [4,-1,-255.583,-229.082,'VTA','21','Stanford Shopping Ctr','281','Stanford Oval','61563'],
 [5,-1,-255.372,-244.508,'VTA','21','Santa Clara Transit Ctr','281','Menlo Park','64836'],
 [6,1,-247.461,-230.865,'Marguerite','S','SLAC','DB','Dumbarton Express'],
 [7,1,-247.481,-214.16,'Marguerite','RP','Research Park','SE','Shopping Express'],
 [8,1,-247.415,-188.286,'Palo Alto','TRANSIT','CENTER'],
 [9,1,-247.428,-165.196,'SamTrans','ECR','Daly City','296 OWL','397'],
 [10,1,-247.447,-146.91,'VTA','22','Eastridge','522','Rapid Eastridge','60328']
]
function poster(route,detail){
 const [id,,,z,agency,line,to,alt,extra,stop]=route
 const brand=agency==='VTA'?'#085491':agency==='Marguerite'?'#8c2134':agency==='Palo Alto'?'#295442':'#1c4272'
 const name='PATC '+id
 return pic(name+(detail?' guide':' marker'),detail?198:182,detail?272:208,(c,w,h)=>{
  const text=(s,y,W,H,clr='#fff',weight=701)=>textFit(c,s,w*.5,y,W,H,'Narrow',weight,clr,1)
  const rect=(x,y,W,H,color)=>{c.fillStyle=color;c.fillRect(x,y,W,H)}
  const paper='#f2f0e2',ink='#222e33'
  rect(0,0,w,h,paper)
  if(!detail){
   rect(0,0,w,55,brand)
   text(agency,27,157,35)
   rect(0,55,w,7,(agency==='SamTrans'?'#b12530':'#4b9aa3'))
   text('BAY',89,82,33,ink,655)
   text(String(id),151,119,99,brand,776)
   return
  }
  rect(0,0,w,31,brand)
  text(stop?'STOP   '+stop:agency,15,152,22)
  text(line,66,166,line.length>5?42:51,brand,780)
  text(to,104,181,23,ink,675)
  rect(12,127,174,2,'#cfcbc0')
  if(alt){
   text(alt,160,164,42,agency==='VTA'&&alt==='281'?'#af293b':brand,789)
   text(extra,194,182,22,ink,637)
  }else{
   text('PALO ALTO',159,165,24,ink)
   text('TRANSIT CENTER',186,172,20,ink)
  }
  rect(0,226,w,46,brand)
  text('TRANSIT  INFO',240,177,17)
  text('511.org',259,111,19)
 })
}
function stopBox(q,l,route){
 q.pole(0,0,.002,2.379,.058,iron,M.METAL,.057,l?10:6)
 q.pole(0,0,0,.159,.118,silver,M.METAL,.086,8)
 q.box(0,2.792,0,.719,.743,.225,alum,M.METAL)
 q.box(0,3.14,0,.805,.073,.358,silver,M.METAL)
 q.box(0,2.411,0,.732,.065,.302,iron,M.METAL)
 q.box(0,1.742,0,.477,.636,.137,iron,M.METAL)
 for(let s of [-1,1]){
  const f=q.sub(0,0,s===1?0:pi)
  f.front(0,2.797,.114,.672,.652,0xf2f1de)
  sign(f,0,2.8,.118,.656,.642,poster(route,false))
  if(l||s===1)sign(f,0,1.745,.072,.425,.584,poster(route,true))
  if(l>1){
   for(let y of [2.489,3.073,1.463,2.03])for(let j of [-1,1])f.disk((y>2.4?.342:.22)*j,y,y>2.4?.117:.075,.009,.009,0x636b6c,M.METAL,6)
   f.front(0,1.115,.062,.085,.166,0xe7dfcd)
   f.front(0,1.143,.065,.042,.033,0x803226)
  }
 }
 if(l){
  let u=q.sub(-.364,0,pi/2)
  u.front(0,2.798,.005,.127,.504,blue)
  sign(u,0,2.836,.011,.117,.139,String(route[0]),0xe5ddce,'Sans',730,0)
  q.box(0,.909,0,.117,.123,.124,slate,M.METAL)
 }
}
function bench(f,l){
 const steel=0x677c78,edge=0x84928b
 for(let s of [-1,1]){
  f.box(.77*s,.033,0,.198,.064,.49,iron,M.METAL)
  f.box(.77*s,.221,0,.077,.393,.084,iron,M.METAL)
  f.box(.77*s,.382,.012,.068,.065,.475,silver,M.METAL)
  f.beam([.77*s,.387,-.194],[.77*s,.877,-.261],.061,.059,iron,M.METAL)
 }
 f.box(0,.311,0,1.944,.079,.073,iron,M.METAL)
 if(!l){
  f.box(0,.433,0,2.071,.061,.435,steel,M.METAL)
  f.box(0,.703,-.226,2.072,.302,.046,edge,M.METAL)
  return
 }
 for(let j=0;j<9;j++){
  const x=j*.052-.207
  f.box(0,.429+.116*x*x,x,2.081,.04,.045,steel,M.METAL,31)
  if(j<7)f.box(0,.55+j*.054,-.2-j*.009,2.08,.043,.039,edge,M.METAL,31)
 }
 for(let x of [-1.01,-.335,.335,1.01]){
  f.pipe([x,.422,.171],[x,.613,.176],.023,iron,M.METAL,.023,7)
  f.pipe([x,.613,.176],[x,.674,.089],.024,edge,M.METAL,.024,7)
  f.pipe([x,.674,.089],[x,.673,-.223],.024,edge,M.METAL,.024,7)
  f.pipe([x,.673,-.223],[x,.432,-.196],.023,iron,M.METAL,.023,7)
 }
 f.box(0,.957,-.26,2.134,.061,.054,edge,M.METAL)
}
function schedulePanel(f,l){
 for(let s of [-1,1]){
  f.pole(.609*s,0,0,2.199,.064,silver,M.METAL,.064,8)
  f.box(.61*s,.044,0,.228,.077,.281,iron,M.METAL)
  f.box(.612*s,2.212,0,.149,.147,.161,alum,M.METAL)
 }
 f.box(0,1.357,0,1.159,1.687,.144,iron,M.METAL)
 f.box(0,2.23,0,1.432,.088,.331,silver,M.METAL)
 f.box(0,2.16,0,1.317,.052,.291,slate,M.METAL)
 for(let s of [-1,1]){
  const a=f.sub(0,.075*s,s===1?0:pi)
  a.front(0,1.341,0,1.112,1.59,0xf1ecd9)
  const uv=pic('PATC district '+s,334,480,(c,w,h)=>{
   const r=(x,y,X,Y,color)=>{c.fillStyle=color;c.fillRect(x,y,X,Y)}
   const t=(text,x,y,W,H,color,wei=638)=>textFit(c,text,x,y,W,H,'Narrow',wei,color,.8)
   const white='#f1efdf',dark='#2e3b41',blue='#175890',teal='#296f68'
   r(0,0,334,480,white)
   r(0,0,334,51,teal)
   t('Palo Alto Transit Center',166,26,297,31,white,726)
   if(s===1){
    t('BUS BAYS',166,81,192,27,dark)
    for(const [n,,,,agency,line,to,alt,dest] of transitStops){
     const y=111+(n-1)*32,brand=agency==='SamTrans'?'#a33949':agency==='Marguerite'?'#842a39':blue
     r(10,y-11,32,26,brand)
     t(String(n),25,y+2,26,18,white,751)
     t(line,89,y+2,78,17,brand,736)
     t(to,195,y+1,116,16,dark)
     if(alt)t(alt,292,y,52,17,brand,752)
     r(47,y+16,268,1,'#c9c7b6')
    }
   }else{
    // Diagram of the island and rail approach. Draw all lines and labels
    // here from the scene instead of embedding a scan of a map.
    t('Station guide',161,78,229,27,dark)
    r(17,106,302,299,'#d7d3be')
    r(17,106,98,299,'#afc7a5')
    r(190,106,9,299,white)
    r(208,106,9,299,white)
    r(225,106,91,299,'#c2cecd')
    for(let a of [188,204,213,222])r(a,106,3,299,'#797966')
    r(81,119,80,236,white)
    r(98,125,46,222,'#d2b893')
    for(let i=0;i<10;i++){
     const x=i<5?89:151,y=320-(i<5?i:9-i)*43
     r(x-10,y-11,22,22,blue)
     t(String(i+1),x+1,y,19,14,white)
    }
    r(127,331,123,5,teal)
    t('Caltrain',268,219,79,17,dark)
    t('Alma St',271,133,65,14,dark)
    t('El Camino',50,187,55,11,teal)
    t('Park',50,202,48,12,teal)
    t('University Ave',110,382,145,14,dark)
    t('to downtown',269,375,82,14,dark)
   }
   r(0,442,334,38,teal)
   t('Connections   •   511.org',166,462,278,23,white)
  })
  sign(a,0,1.341,.003,1.079,1.542,uv)
  if(l)a.box(.507,.784,.018,.023,.148,.035,silver,M.METAL)
 }
}
function litter(q,l,recycle){
 let c=recycle?0x477485:0x6b7875
 q.pole(0,0,0,.991,.279,c,M.METAL,.306,l?14:8)
 q.pole(0,0,.962,.082,.322,iron,M.METAL,.311,l?14:8)
 q.pole(0,0,1.039,.043,.306,c,M.METAL,.26,l?14:8)
 q.pole(0,0,1.082,.005,.197,0x242629,M.MATTE,.197,12)
 if(!l)return
 for(let j=0;j<18;j++){
  const a=j*pi/9
  q.beam([.277*cos(a),.044,.277*sin(a)],[.305*cos(a),.95,.305*sin(a)],.025,.023,iron,M.METAL)
 }
 q.box(0,.678,.302,.325,.163,.034,c,M.METAL)
 sign(q,0,.679,.322,.304,.081,recycle?'RECYCLE':'LANDFILL',0xd2d8c6,'Narrow',736,3)
}
function luggage(f,l,c){
 f.box(0,.342,0,.439,.566,.239,c,M.FABRIC)
 for(let s of [-1,1]){
  f.pole(s*.061,0,.631,.347,.013,silver,M.CHROME,.012,6)
  f.ball(.157*s,.064,.048,.035,0x272a2b,M.MATTE,.055,.054,6)
  f.box(s*.201,.33,.12,.014,.506,.016,iron,M.MATTE)
 }
 f.box(0,.976,0,.171,.045,.036,0x413a34,M.MATTE)
 if(l){
  f.box(0,.333,.136,.359,.274,.037,tint(c,1.11),M.FABRIC)
  f.front(.131,.513,.127,.095,.041,silver)
  f.front(0,.427,.159,.301,.017,iron)
 }
}
// Gaps in the centre lane allow diagonal paths from any bay. Bench
// frames face outward so the seated travellers also face their buses.
const seating=[
 [-1,-148.024,[21,0,27]],[1,-154.161,[0,32,0]],
 [-1,-160.199,[0,0,26]],[1,-166.313,[30,0,22]],[-1,-172.611,[0,0,0]],
 [1,-184.573,[0,21,0]],[-1,-190.71,[33,0,0]],
 [1,-196.754,[0,0,0]],[-1,-202.915,[0,29,25]],
 [1,-215.024,[0,24,0]],[-1,-221.139,[0,0,22]],[1,-227.222,[25,0,0]],
 [-1,-233.324,[0,0,0]],[1,-239.4,[0,0,0]]
]
const info=[[-249.313,-147.671],[-254.018,-166.556],[-249.245,-190.613],[-253.662,-215.058],[-249.247,-233.581]]
const bins=[[-249.537,-151.193],[-253.768,-154.549],[-249.206,-171.689],[-253.762,-195.429],[-249.305,-202.171],[-249.227,-222.878],[-253.776,-236.701]]
const cases=[[-249.454,-157.107,-.2,0x78303d],[-255.675,-203.704,.421,0x233653]]
const seatedFrame=(b,d,z)=>new Frame(b,transitCentre+2.173*d,z,-d*pi/2,walk)
export function waitingPassengers(at){
 for(let [d,z,people]of seating){
  const f=seatedFrame(null,d,z)
  for(let j=0;j<3;j++)if(people[j]){
   const q=f.sub((j-1)*.665,.032)
   at(q.x,q.z,q.a+pi/2,0,people[j],walk)
  }
 }
 for(let [x,z,a,activity,k]of [
  [-253.419,-145.003,-.794,4,39],[-250.422,-150.611,-1.304,2,25],
  [-247.617,-156.502,.749,2,31],[-246.697,-149.798,1.017,2,26],
  [-252.67,-154.773,-2.734,1,33],[-253.696,-155.325,.304,1,22],
  [-255.733,-167.694,.753,3,37],[-247.114,-168.733,-1.312,3,36],
  [-247.102,-178.113,-.551,4,38],[-249.97,-187.407,-2.354,1,25],
  [-251.147,-188.203,.494,1,34],[-248.792,-193.254,.278,2,28],
  [-255.416,-203.027,2.04,2,27],[-256.477,-216.239,-.932,4,38],
  [-246.431,-217.67,-1.026,2,20],[-247.066,-225.031,.339,3,37],
  [-256.171,-232.175,-2.871,2,28],[-255.274,-238.089,2.734,2,24],
  [-249.134,-242.476,.047,4,39]
 ])at(x,z,a,activity,k,walk)
}
export function stopGrounds(world,insert){
 const g=world.nav
 for(let p of transitStops){
  const [id,d,x,z]=p
  const a=d===1?pi:0
  insert(x,z,(b,_,l)=>stopBox(new Frame(b,x,z,a,walk),l,p),null,3)
  g.disc(x,z,.125)
 }
 for(let [d,z]of seating){
  const f=seatedFrame(null,d,z)
  insert(f.x,z,(b,_,l)=>bench(seatedFrame(b,d,z),l),null,2)
  g.rect(f,0,.038,2.124,.606,.044)
  seatRow(g,f,'Transit Center',3,.668,.45)
 }
 for(let [x,z]of info){
  insert(x,z,(b,_,l)=>schedulePanel(new Frame(b,x,z,0,walk),l),null,3)
  g.rect(new Frame(null,x,z),0,0,1.364,.274,.056)
 }
 for(let [x,z]of bins)for(let j of [0,1]){
  let t=z+j*.744
  insert(x,t,(b,_,l)=>litter(new Frame(b,x,t,x<transitCentre?-1.57:1.57,walk),l,j===1),null,2)
  g.disc(x,t,.311)
 }
 for(let [x,z,a,c]of cases){
  insert(x,z,(b,_,l)=>luggage(new Frame(b,x,z,a,walk),l,c),null,2)
  g.rect(new Frame(null,x,z,a),0,0,.441,.288,.044)
 }
}
