// A one-way pull-through on Webster, with two mature trees in the
// island. The bend at Lincoln is the entry and the exit faces Addison.
import {Frame,inside} from './mesh.js'
import {M,pi,rng} from './palette.js'
import {post,signPanel} from './macArthurStreet.js'
import {space,accessible} from './macArthurLot.js'
import {arc,curb,striped,arrow,grate,concrete,cream,blue,asphalt} from './macArthurPaving.js'
import {sign,labelUV} from './atlas.js'
import {specs} from './motors.js'
import {tuft,bush} from './garden.js'
import {patio} from './addisonCourt.js'

const outside=[
 [691.574,753.291],...arc(699.271,760.557,7.704,7.266,-pi/2,0,12),
 ...arc(699.2,805.33,7.775,7.306,0,pi/2,12),[691.614,812.636]
]
const insideTurn=[
 [691.574,758.759],...arc(698.496,761.85,3.081,3.091,-pi/2,0),
 ...arc(698.52,804.061,3.057,3.104,0,pi/2),[691.614,807.165]
]
const pad=[[691.64,770.921],[701.596,770.921],[701.596,798.29],[691.64,798.29]]
const loop=outside.concat(insideTurn.slice().reverse()).flat()
const apron=outside.concat([[710.699,812.635],[710.699,753.29]]).flat()
const forecourt=pad.flat()
export function arrivalGrade(x,z){
 if(inside(x,z,loop)||inside(x,z,forecourt))return asphalt
 if(inside(x,z,apron))return patio
 if(z>770.913&&z<798.324&&x>=691.619&&x<701.578)return .143
 return null
}
const pitch=2.777,z0=779.205
const vehicles=[
 [0,2,0x313d55,-.041],[1,1,0xe9e5dd,.027],[2,4,0x872935,-.046],
 [4,0,0x343436,.036],[6,6,0xb23827,.081]
]
export const arrivals=vehicles.map(([i,k,c,angle])=>[698.49,z0+pitch*(i+.5),pi+angle,k,c,asphalt])

function island(f,l){
 const rnd=rng(2214)
 for(const [Z,A,n] of [[761.271,770.881,25],[798.37,804.793,13]]){
  const w=A-Z
  for(let i=0;i<n;i++){
   const x=rnd.b(693.537,699.227),z=rnd.b(Z+.227,A-.173)
   if(i%4)tuft(f,x,.114,z,rnd.b(.512,.985),rnd.b(.224,.61),rnd.pick([0x8e8b42,0x64743d,0x82774a]),rnd)
   else bush(f,x,.119,z,.608,.383,rnd.pick([0x526032,0x8e8442]),rnd,l)
  }
  for(const s of [-1,1]){
   const p=f.sub(692.659+(s+1)*2.919,(Z+A)/2,pi*.5)
   for(let j=0;j<Math.floor(w*1.5);j++){
    const x=rnd.b(-w/2,w/2)
    bush(p,x,.14,rnd.b(-.427,.427),.524,.341,rnd.pick([0x567035,0x998342]),rnd,l,j%3?0:0xb36f36)
   }
  }
 }
}
function surface(f,l){
 const b=f.b
 b.poly([loop],asphalt,0x777174,M.ROAD)
 b.poly([forecourt],asphalt,0x777174,M.ROAD)
 b.poly([apron],patio,0xc5bfb6,M.CONCRETE)
 for(const [x,z,w,d]of [[694.073,775.09,4.828,8.31],[693.787,788.601,4.293,18.44]])
  f.flat(x,.153,z,w,d,0xbdb6ab,M.CONCRETE)
 const innerA=insideTurn.slice(0,14).concat([[701.577,770.922],[696.443,770.922]])
 const innerB=[[696.336,798.291],[701.577,798.291],...insideTurn.slice(14)]
 curb(b,outside,0xc7c1b6,.186,.183)
 for(const pts of [innerA,innerB]){
  curb(b,pts,0xc6bcad,.187,.212)
  b.poly([pts.concat([[691.663,pts===innerA?770.917:798.294]]).flat()],.144,0x785c46,M.SOIL)
 }
 // The transverse blue bay has a hatched transfer aisle to the north.
 space(b,[699.044,777.298,pi,3.421,5.05,true,true],l)
 striped(f.sub(699.074,773.374,-pi/2),4.064,4.998,9,cream)
 accessible(f.sub(696.32,777.344,-pi/2),l)
 for(let i=0;i<7;i++)space(b,[698.817,z0+pitch*(i+.5),pi,pitch,5.283,false,i===0],l)
 f.flat(698.845,.136,774.303,.468,2.405,0x797370,M.ROAD)
 f.sub(698.85,774.303,-pi/2).flat(0,.141,0,2.141,.387,cream,M.SIGN,notice())
 if(l){
  for(let i=0;i<22;i++)f.flat(708.78,patio+.003,760.628+i*2.109,3.427,.019,0x746962,M.MATTE)
  grate(f.sub(706.491,761.642),l)
  grate(f.sub(706.469,804.018),l)
 }
 for(const z of [769.284,799.551])arrow(f.sub(704.142,z))
 island(f,l)
}
function notice(){return labelUV('NO PARKING','Narrow',780,3,5.43)}

function oldSign(f,l){
 // Low two-post sign in the district's photograph. The mural is
 // on the adjoining wall, facing this gate at the Addison end.
 const q=f.sub(749.91,715.296,pi-.107,.124)
 for(const s of [-1,1]){
  q.box(s*.629,.516,-.051,.094,1.043,.112,0x816344,M.PLANK,15)
  if(l)q.disk(s*.63,.809,.047,.011,.011,0x594331,M.METAL,6)
 }
 q.box(0,.876,0,1.658,.407,.065,0xe6dcc6,M.PLANK)
 sign(q,0,.939,.044,1.352,.157,'ADDISON',0x314539,'Sans',660,32)
 sign(q,0,.778,.044,1.426,.073,'ELEMENTARY SCHOOL',0x3f4c41,'Narrow',580,18)
 const R=rng(4814)
 for(let i=0;i<26;i++){
  let x=R.b(-.884,5.789),z=R.b(-1.023,.681)
  if(z<0)bush(q,x,.036,z,R.b(.411,.718),R.b(.446,.797),R.pick([0x43622e,0x7a8f43,0x557134]),R,l)
  else tuft(q,x,0,z,.916,.553,R.pick([0x8b7142,0x756c31,0x5f7537]),R)
 }
 f.flat(748.257,.132,715.475,9.561,3.019,0x76503e,M.SOIL)
}
function markers(f,l){
 // Pick-up rules on Webster, and freestanding road-facing plates.
 for(const [x,z,w]of [[692.245,762.282,1],[693.216,806.027,-1]]){
  const a=f.sub(x,z,w*pi/2)
  post(a,2.413,.028,l)
  signPanel(a,2.211,.342,.462)
  for(const [j,t]of ['NO','PARKING','SCHOOL','DAYS'].entries())
   sign(a,0,2.352-j*.096,.081,.303,.066,t,j<2?0xb32622:0x253638,'Narrow',720,1)
 }
 const u=f.sub(702.333,801.678,pi)
 post(u,2.581,.05,l)
 signPanel(u,2.306,.609,.609,null,0xefe046)
 sign(u,0,2.304,.082,.462,.214,'SLOW',0x211e1a,'Narrow',780)
}
export function arrivalDraw(b,_,l){
 const f=new Frame(b)
 surface(f,l)
 markers(f,l)
 oldSign(f,l)
}
export function arrivalWalls(g){
 for(const z of [756.026,809.898])
  g.drives.push({id:67072,f:new Frame(null,691.599,z,pi*.5),drive:[0,0,5.403],ds:3.365})
 const q=new Frame(null)
 g.rect(q,696.32,777.344,.063,.061,.024)
 g.rect(q,702.333,801.678,.063,.061,.036)
 g.rect(q,749.91,715.296,1.67,.154,.057)
 for(const [x,z,a,t]of arrivals){
  const [L,W]=specs[t]
  g.rect(new Frame(null,x,z,a),0,0,L-.144,W-.052,.067)
 }
}
