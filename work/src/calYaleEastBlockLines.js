// Yale power and communications lines. The northern termination is
// shared with the wood cross-arm at College. Keep the double cross-arm
// at the Cambridge turn clear of the yellow ramp tactile paving.
import {M,pi,cos,sin} from './palette.js'
import {bollard,wall} from './calAshPlan.js'
import {span} from './calCollegeWestLines.js'
import {timed} from './calOxfordNorthGardens.js'
const wood=0x895539,old=0x66402e,arm=0x785039,stone=0xcdcabc,
 wire=0x373535,steel=0x7f8177,enamel=0xebddb7
const towers=[
 [-308.578,-208.177,12.491],
 [-311.886,-169.395,13.23],
 [-312.01,-144.56,12.98],
 [-312.161,-128.93,12.81],
 [-312.31,-91.206,14.73]
]
function tie(f,l,x,z,y,w=1.232){
 f.box(x,y,z,w*2,.136,.111,arm,M.PLANK)
 for(let s of [-1,1]){
  f.beam([x+s*.057,y-.899,z+s*.009],[x+s*.954,y+.046,z+s*.009],.065,.056,steel,M.METAL)
  if(l){
   f.pole(x+s, z,y+.052,.132,.023,steel,M.METAL,.021,6)
   f.pole(x+s, z,y+.144,.102,.053,wire,M.MATTE,.055,6)
  }
 }
}
function ring(q,l,y){
 if(!l)return
 // Loop of slack cable beside each junction.
 for(let i=0;i<8;i++){
  const p=j=>[.111-.151*cos(pi*j/4),y+.151*sin(pi*j/4),.169]
  q.pipe(p(i),p(i+1),.019,wire,M.MATTE,.019,5,false)
 }
}
function pot(q,l){
  q.pole(.118,.438,8.702,1.337,.308,stone,M.METAL,.308,11)
  q.pole(.118,.438,10.014,.096,.333,steel,M.METAL,.332,11)
  q.box(.078,.421+8.304,.244,.574,.101,.649,steel,M.METAL)
  if(!l)return
  for(let s of [-1,1]){
   q.pole(.118+s*.193,.44,10.098,.146,.054,wire,M.MATTE,.059,7)
   q.pipe([.118+s*.193,10.224,.44],[.167,10.601,s*1.002],.012,wire,M.MATTE,.012,4)
  }
}
function switchgear(f,l,i,x,z,H){
 const q=f.sub(x,z,pi/2)
 if(i===4){
  q.box(0,11.429,.087,2.277,.121,.124,arm,M.PLANK)
  for(let s of [-1,1]){
   q.pole(s*.929,.095,11.48,.229,.068,enamel,M.GLAZE,.077,7)
   if(l)q.pipe([s*.929,11.668,.095],[0,11.179,.067],.022,wire,M.MATTE,.021,5)
  }
 }else if(i===3){
  q.box(.198,4.416,-.022,.183,.654,.25,steel,M.METAL)
  q.box(.244,4.411,.057,.155,.568,.191,stone,M.METAL)
  q.box(.373,H-5.71,.126,.478,.108,.149,wire,M.MATTE)
  q.box(.548,H-5.82,.12,.143,.177,.141,enamel,M.METAL)
  q.pole(.125,.056,.106,4.314,.031,steel,M.METAL,.031,7)
 }else if(l){
  const t=q.sub(0,.097)
  t.box(-.128,H-5.368,0,.293,.371,.214,wire,M.METAL)
  t.pole(.108,.043,.142,4.089,.036,steel,M.METAL,.036,7)
 }
}
function turn(f,l,g){
 const [x,z,h]=towers[4]
 // The first Cambridge span is unusually short. Its pot hangs on
 // the outside of the turn, clear of the tree canopy on Yale.
 const poles=[[-303.657,-93.228,13.46],[-271.55,-93.352,13.011]]
 let from=[x,z,h]
 for(let [i,p]of poles.entries()){
  const [X,Z,H]=p
  if(g){bollard(g,f,X,Z,.161);continue}
  const q=f.sub(X,Z,pi/2)
  q.pole(0,0,.097,H-.097,.163,i?old:wood,M.BARK,.106,l?9:6)
  tie(q,l,0,0,H-.57)
  if(i===0){tie(q,l,0,-.34,12.061);pot(q,l)}
  if(l)for(let y of [1.047,1.379])q.pole(0,0,y,.049,.164,0xe3b351,M.METAL,.163,8,false)
  for(let d of [-1,0,1])span(f,l,from[0],from[1]+d,from[2]-(i?.326:1.199),
   X,Z+d,H-.326,.013,i?.391:.15)
  span(f,l,from[0],from[1]+.101,from[2]-5.4,X,Z+.101,H-5.4,.028,i?.683:.203)
  from=p
 }
 if(g)return wall(g,f,x,-82.816,x,-83.967,.06)
 f.pipe([x,.14,-82.816],[x,10.517,z],.018,wire,M.MATTE,.019,5)
 f.pipe([x,.141,-82.816],[x,1.818,-84.14],.052,steel,M.METAL,.052,6)
}
export function yaleLines(f,l,g){
 turn(f,l,g)
 timed(f,l,g,-311.968,-157.76,pi/2-.325)
 for(let i=1;i<towers.length;i++){
  const [x,z,h]=towers[i],[X,Z,H]=towers[i-1]
  if(g){bollard(g,f,x,z,.159);continue}
  f.pole(x,z,.121,h-.121,.161,i===3?wood:old,M.PLANK,.099,l?9:6)
  tie(f,l,x,z+.162,h-.72)
  if(i===2||i===3)tie(f,l,x,z-.131,i===2?12.014:11.235)
  if(i===4)tie(f,l,x,z-.156,h-.72)
  switchgear(f,l,i,x,z,h)
  if(l){
   for(let y of [.71,1.072,1.442])f.pole(x,z,y,.046,.163,0xe3b351,M.METAL,.16,9,false)
   f.box(x-.155,2.076,z,.022,.199,.064,enamel,M.METAL)
   f.pole(x,z,h-5.72,.063,.162,steel,M.METAL,.163,8)
   ring(f.sub(x,z+.779,pi/2),l,h-5.816)
  }
  for(let d of [-1,0,1]){
   // College's crossarm runs parallel to Yale.
   const A=i===1?X:X+d,B=i===1?Z+.632*d:Z+.11
   span(f,l,A,B,i===1?H-.027:H-.476,x+d,z+.11,h-.476,.013,(z-Z)*.0161)
  }
  for(let [t,D,r,s]of [[3.689,.135,.015,.028],[5.71,-.115,.032,.0243],[5.635,-.139,.017,.0242]]){
   if(!l&&r<.025)continue
   span(f,l,X+D,Z,H-t,x+D,z,h-t,r,(z-Z)*s)
  }
 }
 if(g)return
 span(f,l,-312.161,-128.93,7.098,-308.174,-120.497,5.413,.019,.361)
 if(!l)return
 span(f,l,-312.167,-128.91,7.143,-308.19,-120.505,5.42,.013,.625)
 span(f,l,-312.01,-144.56,7.284,-294.313,-144.666,6.551,.017,.28)
 span(f,l,-311.997,-144.56,7.313,-309.702,-140.894,2.851,.013,.64)
 span(f,l,-311.886,-169.395,7.525,-309.713,-169.889,6.613,.017,.204)
 span(f,l,-312.309,-91.206,9.033,-305.976,-86.74,5.185,.013,.389)
}
