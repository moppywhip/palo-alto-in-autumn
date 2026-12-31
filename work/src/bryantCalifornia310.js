// California-facing house with a recessed timber door and garden bay.
// Elevations are from the county 3DEP with the porch, lights and trim
// taken from the winter view on North California.
import {edge} from './mesh.js'
import {M,pi,tint} from './palette.js'
import {dividedLight,wood} from './porchFrame.js'
import {downspout} from './woodwork.js'
import {sectionalDoor} from './emersonWalkGates.js'
import {roof310} from './bryantCaliforniaRoof.js'
import {sign} from './atlas.js'

const beige=0xb39f85,cream=0xd4cbb7,clay=0x915437,ash=0x665746
const sill=0xa5957a,honey=0xab6b31,dark=0x3c352a,green=0x445a50

function door(q,l){
 const h=2.146,y=.421+h/2
 q.box(0,y,.021,1.733,h+.103,.088,ash,M.PLANK)
 wood(q,0,y,.082,1.037,h,.072,honey)
 for(let s of [-1,1]){
  wood(q,s*.815,y,.133,.118,h+.169,.166,cream)
  q.front(s*.656,y,.085,.224,h-.117,0x667469,M.WINDOW)
 }
 wood(q,0,y+h/2+.064,.128,1.796,.134,.161,cream)
 q.front(0,y+.233,.128,.745,1.361,0x59625a,M.WINDOW)
 if(!l)return
 for(let s of [-1,1]){
  wood(q,s*.392,y+.234,.153,.05,1.395,.044,honey)
  wood(q,0,y+.234+s*.675,.153,.818,.047,.043,honey)
  wood(q,s*.123,y+.234,.146,.025,1.329,.027,0xb48a52)
  q.front(s*.198,y-.752,.122,.34,.338,clay,M.PLANK)
  q.front(s*.198,y-.749,.129,.269,.285,0xa56631,M.PLANK)
 }
 for(let v of [.019,.456])wood(q,0,y+v,.144,.76,.026,.031,honey)
 q.box(0,y-.533,.132,.322,.066,.044,0xc9a665,M.METAL)
 q.front(0,y-.528,.161,.289,.018,dark)
 q.box(.436,1.334,.151,.084,.188,.044,0xa18658,M.METAL)
 q.ball(.437,1.333,.192,.044,0xaf965b,M.METAL)
 q.flat(0,.425,.611,1.176,.579,0x5e4e3d,M.FABRIC)
 q.disk(.842,1.663,.214,.038,.058,dark,M.METAL)
}

function entry(f,l){
 door(f.sub(193.386,2460.08,pi),l)
 const wall=f.sub(193.386,2459.435,pi)
 for(let s of [-1,1]){
  const x=s*1.013
  wood(wall,x,1.518,.034,.142,2.326,.139,cream)
  wood(wall,x,.521,.032,.177,.204,.176,sill)
  if(l)wood(wall,x,2.535,.036,.209,.135,.206,sill)
 }
 wall.box(0,2.694,-.207,2.305,.145,.954,cream,M.PLANK)
 if(!l)return
 wall.box(0,2.584,-.177,.206,.136,.203,ash,M.IRON)
 wall.ball(0,2.504,-.177,.104,0xffe1a4,M.GLASS,.12)
 wall.box(-1.302,1.996,.054,.378,.194,.064,0x59493b,M.PLANK)
 sign(wall,-1.302,1.985,.091,.297,.117,'310',0xf3e1ba,'Sans',520,3)
}

function windows(f,l){
 const front=f.sub(0,2459.435,pi)
 dividedLight(front,-189.984,1.669,2.623,1.526,3,2,cream,l,.012,0x6f817a)
 dividedLight(front,-190.943,4.089,2.435,1.271,2,1,cream,l,.016,0x657776)
 // A small horizontal opening just below the cross-gable eaves.
 const cross=f.sub(0,2463.366,pi)
 dividedLight(cross,-194.681,4.423,.798,.357,1,0,cream,l,.022,green)
 // The many narrow lights facing the garden run all the way to the
 // short gable. Their upper panes catch the light under the rake.
 for(let [x,w,n] of [[196.667,3.069,4],[200.494,2.571,3]]){
  dividedLight(front,-x,1.538,w,1.491,n,2,cream,l,.019,0x829183)
  if(l)front.box(-x,.642,.115,w+.246,.125,.303,clay,M.BRICK)
 }
 if(l){
  front.front(-200.746,2.699,.031,1.162,.159,ash,M.PLANK)
  for(let j=-3;j<4;j++)wood(front,-200.746+j*.15,2.702,.066,.047,.157,.064,cream)
 }
 const west=f.sub(187.55,0,pi/2)
 dividedLight(west,2462.62,4.152,1.616,.672,2,1,cream,l,.023,green)
 for(let z of [2461.26,2465.391])dividedLight(west,z,1.631,1.971,1.297,2,2,cream,l,.02,0x809284)
 const back=f.sub(0,2467.388)
 dividedLight(back,190.43,1.651,2.981,1.536,3,1,cream,l)
 dividedLight(back,190.57,4.204,1.914,.933,2,1,cream,l)
 const second=f.sub(0,2468.46)
 for(let x of [194.965,197.518])dividedLight(second,x,4.186,1.474,1.043,2,1,cream,l)
 downspout(west,2459.677,4.94,sill,l,.846)
 downspout(west,2467.041,4.94,sill,l,.846)
 downspout(front,-201.932,2.374,cream,l,1.194)
}

function garage(f,l){
 const q=f.sub(207.297,2461.768,pi)
 sectionalDoor(q,5.005,1.935,l,tint(beige,1.046),cream,4)
 if(!l)return
 const vent=q.sub(0,0)
 vent.front(0,2.723,.025,.462,.329,dark,M.PLANK)
 for(let i=0;i<5;i++)wood(vent,0,2.587+i*.069,.039,.482,.034,.069,cream)
 for(let s of [-1,1]){
  wood(vent,s*.239,2.727,.049,.039,.357,.076,cream)
  downspout(q,s*2.837,.016,2.152,cream,l,.553)
 }
 q.disk(0,2.364,.13,.128,.128,ash,M.IRON)
 q.ball(0,2.377,.17,.089,0xffeac7,M.GLASS)
}

export function californiaHouse(f,row,l){
 const p=row[4]
 for(let i=0;i<p.length/2;i++){
  const {cx,cz,a,w}=edge(p,i)
  const q=f.sub(cx,cz,a)
  let top=cx>204.29?2.081:cx>202.332?2.139:cx>199.16?2.431:2.739
  if(cx>193&&cz>2467.39&&cx<199.147)top=3.041
  q.front(0,top/2,0,w,top,beige,M.STUCCO,null,[.819,.819,1,1])
  q.front(0,.164,.004,w,.328,0x8c826f,M.CONCRETE)
 }
 // Interior ceiling closes the recess between the front posts.
 f.box(193.373,2.733,2459.717,1.94,.117,.777,cream,M.PLANK)
 windows(f,l)
 garage(f,l)
 entry(f,l)
 roof310(f,l)
}
