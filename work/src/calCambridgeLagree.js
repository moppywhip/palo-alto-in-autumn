// The ground floor follows the owner's revised floor plan. The
// studio is west of the lobby. On the east the bakery is fitting out.
import {M,pi,rng} from './palette.js'
import {sign} from './atlas.js'
import {room,edge,panel,sash,blade,guard} from './calBirchJoinery.js'
import {ring} from './willowApproachCraft.js'
import {glass,tracklights,counter,tablet} from './display.js'
import {bikeRack} from './calAshPatios.js'
import {calTreeGrate} from './calBirchGardens.js'
import {tuft} from './garden.js'
import {yard} from './calGrantSouthPaving.js'

const frame=0x403e3b,slot=0x5a5852,bronze=0x86643e,glassLine=-.328
const walk=.149,oak=0xa67543,white=0xe9e1d5,publicWall=0xd2c7b2
const grade=[
 [[-1.816,-109.378,-1.815,-115.837,6.719,-115.842,6.727,-109.373],.146,0x9e9484,M.CONCRETE],
 [[6.719,-109.379,6.723,-110.324,19.442,-110.325,19.444,-111.984,25.218,-111.989,25.221,-110.331,
   42.693,-110.332,42.693,-113.734,47.998,-113.727,47.999,-124.249,51.528,-124.259,51.535,-109.382],walk,0xc4b69e,M.STONE],
 [[50.437,-110.303,50.438,-124.197,51.474,-124.192,51.472,-110.309],.348,0x604b33,M.SOIL]
]

// Low, sprung carriages behind the left-hand ribbon of glass.
function machine(q,l){
 const ink=0x272626,rubber=0x34312e
 q.box(0,.302,0,.628,.109,2.419,ink,M.METAL,31)
 for(let d of [-1,1]){
  const a=q.sub(0,1.006*d,d>0?0:pi)
  a.box(0,.237,0,.621,.181,.196,rubber,M.METAL,13)
  a.box(0,.421,.066,.783,.099,.411,ink,M.MATTE,31)
  for(let s of [-1,1]){
   if(d>0)a.box(.366*s,.336,-1.006,.052,.105,2.39,0x575650,M.METAL,15)
   a.pipe([.359*s,.336,-.082],[.418*s,1.079,.061],.023,ink,M.METAL,.023,5)
   a.pipe([.418*s,1.079,.068],[.418*s,1.045,-.247],.029,rubber,M.METAL,.029,5)
  }
 }
 q.box(0,.451,-.096,.753,.159,1.102,rubber,M.MATTE,31)
 if(l===2)for(let d of [-1,1])q.box(d*.198,.532,-.103,.321,.011,.828,ink,M.MATTE,17)
}
function studio(q,l){
 const a=q.sub(0,glassLine)
 const seal={frame,base:.164,head:3.083,sill:.191,width:.058,fill:slot,transom:2.537,coating:.429,clear:true}
 sash(a,l,[8.436,9.692,10.55,11.406,12.981],{...seal,doors:[1,2],num:'120'})
 sash(a,l,[13.432,14.923,16.362,17.796,19.271,20.681],seal)
 panel(a,13.418,20.659,3.115,3.332,0,frame,M.METAL)
 blade(a,l,16.885,1.931,.107,1.967,.496,'LFBA',0xfdfbf5,'Sans',false,700,8)
 if(l)sign(a,16.865,1.574,.062,1.101,.123,'STUDIOS',white,'Sans',660,4.4)
 if(!l)return panel(a,8.377,20.691,.114,3.295,-.654,0x675f57,M.MATTE)
 room(a,l,8.368,20.664,3.061,6.741,0xebdfca,0xb5ae9f,M.CONCRETE)
 tracklights(a,14.423,-.913,2.95,11.327,8,l)
 tracklights(a,15.673,-4.291,2.976,8.939,6,l)
 panel(a,8.363,20.629,.233,3.007,-6.686,0xc1b8a8,M.VERTICAL_SIDING)
 a.box(10.261,1.121,-6.39,3.278,1.935,.578,0xbe9168,M.STRIP_OAK,29)
 for(let i=0;i<=6;i++)a.front(8.647+i*.533,1.14,-6.097,.024,1.852,0x795a43,M.PLANK)
 for(let j=0;j<3;j++)a.front(10.276,.67+j*.464,-6.094,3.211,.017,0x5f503f,M.METAL)
 counter(a.sub(10.487,-3.647),2.61,1.219,.753,0xbc966d,0xdacbaf,M.STRIP_OAK)
 tablet(a,10.962,-3.597,1.227,l)
 for(let n=0;n<2;n++)for(let i=0;i<6;i++)machine(a.sub(12.617+1.402*i,-1.766-3.224*n),l)
}
function lobby(p,l){
 const a=21.409,A=26.906,x=(a+A)/2,b=-2.034
 const front=p.sub(0,b)
 for(let [u,v]of [[a,x-.961],[x+.961,A]])sash(front,l,[u+.032,v-.033],{
  head:3.358,base:.172,sill:.201,width:.062,transom:0,coating:.409,clear:true})
 for(let u of [a,A]){
  const end=p.sub(u+(u===a?.092:-.092),u===a?0:b,u===a?-pi/2:pi/2)
  sash(end,l,[.112,1.07,1.947],{frame,head:3.441,sill:.182,transom:0,base:.159,coating:.651,clear:true})
  end.front(1.029,1.804,-.127,2.064,3.476,0x705b42,M.PLANK)
 }
 p.box(x,3.551,-1.108,A-a,.339,2.28,slot,M.METAL,35)
 const up=p.sub(0,-.168)
 up.front(x,5.047,-.41,A-a,2.907,0x51493c,M.PLANK)
 for(let i=0;i<3;i++){
  const u=a+(i+.5)*(A-a)/3
  glass(up,u,(A-a)/3,3.664,6.393,0,.51)
  if(i)up.box(a+i*(A-a)/3,5.05,0,.045,2.785,.073,frame,M.METAL,15)
 }
 blade(p,l,x,5.184,.033,2.806,1.246,'388',0xd8c9b2,'Sans',false,620,.63)
 front.box(x,1.761,.012,1.92,3.224,.139,oak,M.STRIP_OAK,13)
 for(let j=0;j<=8;j++)front.front(x-.939+j*.235,1.756,.084,.019,3.198,0x72522f,M.PLANK)
 for(let s of [-1,1]){
  front.pole(x+s*.696,.147,.496,1.871,.035,bronze,M.METAL,.035,8)
  for(let y of [.661,2.19])front.pipe([x+s*.696,y,.072],[x+s*.696,y,.166],.024,bronze,M.METAL,.024,6)
 }
 if(!l)return panel(front,a,A,.113,3.498,-.877,0x705d4b,M.MATTE)
 room(front,l,a-.037,A+.034,3.339,4.171,0xd0b894,0xb4a899,M.STONE)
 for(let s of [-1,1]){
  const bench=front.sub(x+s*2.101,-1.348)
  bench.box(0,.339,0,.621,.388,1.386,0x84674e,M.PLANK)
  bench.box(0,.554,0,.622,.081,1.418,0xbeae96,M.FABRIC)
  p.box(x+s*1.748,3.363,-1.31,1.108,.032,.057,0xffd8a9,M.GLOW,32)
 }
}


function canopy(q,l,x,w){
 q.box(x,2.798,.251,w,.109,1.351,slot,M.METAL,63)
 q.box(x,2.819,.919,w+.048,.191,.063,frame,M.METAL,63)
 if(!l)return
 for(let s of [-1,1]){
  const u=x+s*w*.367
  q.pipe([u,2.842,.856],[u,3.473,-.192],.018,slot,M.METAL,.018,7)
  q.box(u,2.736,.33,.454,.028,.043,0xf6d19f,M.GLOW,32)
 }
}
function bakery(q,l){
 const opts={base:.165,sill:.214,head:3.291,transom:2.544,frame,width:.059,blind:0xc3b9a7,coating:.624,clear:true}
 const p=q.sub(0,glassLine)
 for(let x of [27.644,33.369,39.086]){
  const v=x+4.974,n=v-x
  if(x===33.369)sash(p,l,[x,x+1.427,x+2.47,x+3.527,v],{...opts,doors:[1,2]})
  else sash(p,l,[x,x+n/3,x+2*n/3,v],opts)
 }
 const t=q.sub(0,-3.741)
 sash(t,l,[44.847,46.177,47.072,47.963,49.796],{...opts,doors:[1,2]})
 for(let x of [44.812,49.821])panel(q.sub(x,x<45?0:-3.755,x<45?-pi/2:pi/2),0,3.756,.101,3.398,.002,slot,M.METAL)
 const door=q.sub(50.206,-3.765,-pi/2)
 sash(door,l,Array.from({length:8},(_,i)=>i*1.522),{...opts,head:2.972,transom:2.221})
 canopy(q,l,35.851,3.727)
 canopy(t,l,47.131,4.273)
 // Temporary paper blocks views into the future space.
 if(l){
  p.front(40.113,1.613,.004,.56,.761,0xf3ead8,M.MATTE)
  p.front(40.108,1.83,.009,.482,.088,0x765747,M.MATTE)
  for(let j=0;j<7;j++)p.front(40.071,1.724-.052*j,.011,.409,.013,0x6a645d,M.MATTE)
 }
}
function garage(p,l){
 const a=.924,A=7.544,x=(a+A)/2,w=A-a,d=5.279
 const wall=0xb0aca3
 for(let [u,v]of [[a,a+.267],[A-.252,A]])p.box((u+v)/2,1.67,-d/2,v-u,3.044,d,wall,M.CONCRETE,15)
 p.box(x,2.995,-2.577,w-.416,.473,5.38,frame,M.METAL,35)
 p.box(x,2.919,.043,w-.375,.337,.21,0x565554,M.METAL,31)
 const gate=p.sub(0,-d)
 panel(gate,a,A,.071,2.832,-.148,0x302e2b,M.MATTE)
 for(let i=0;i<3;i++)gate.box(a+.347+i*2.977,1.412,-.017,.088,2.601,.121,0x625b4f,M.METAL,15)
 if(l){
  for(let i=0;i<16;i++)gate.front(x,.226+.158*i,.031,w-.247,.091,0x6f6b60,M.METAL)
  for(let u of [1.617,6.845]){
   p.box(u,2.794,-2.394,.153,.081,2.665,0xcac1ae,M.METAL)
   p.box(u,2.744,-2.394,.111,.023,2.454,0xf8ddad,M.GLOW,32)
  }
 }
 for(let j=0;j<3;j++)p.flat(x,.152,-.882-j*1.697,.074,1.142,0xe1d59d,M.WHITELINE)
}
function frontage(f,l,g){
 const q=f.sub(-1.808,-109.827)
 const walkways=[
  [.058,-30.468,53.332,-30.468,53.324,-14.394,50.211,-14.394,50.211,-3.754,44.803,-3.754,
   44.802,-.089,44.064,-.091,44.082,-.358,27.624,-.341,27.611,-.043,26.875,-.066,26.899,-2.042,
   21.416,-2.046,21.412,-.013,20.561,-.008,20.559,-.312,8.422,-.325,8.405,-.012,
   7.33,-.021,7.297,-5.23,1.13,-5.23,1.13,0,.058,0],
  [49.806,0,50.535,0,50.535,-.623,49.806,-.623]]
 if(g){
  for(const p of walkways)g.poly(ring(q,p))
  guard(g,q,52.794,-.491,52.794,-14.371,.524)
  guard(g,q,50.203,-14.331,53.24,-14.331)
 }else{
  garage(q,l)
  studio(q,l)
  lobby(q,l)
  bakery(q,l)
  const r=rng(3880301)
  const planter=q.sub(53.255,-.475,-pi/2)
  planter.box(6.935,.234,-.497,13.864,.253,1.037,0x937862,M.STONE,15)
  planter.box(6.92,1.41,.007,13.817,2.434,.109,0x765c49,M.PLANK,31)
  if(l)for(let i=0;i<16;i++)planter.box(.165+.892*i,1.407,.019,.09,2.517,.185,0x665843,M.PLANK,31)
  for(let i=0;i<18;i++){
   const h=r.b(.276,.622)
   planter.ball(.433+.761*i,.32+h*.561,-.52,.491,r.pick([0x778344,0x4e6a34,0x576b34]),M.MATTE,h,.439,6)
   if(l)tuft(planter,.417+.76*i,.345,-.914,.366,.401,0x605c32,r)
  }
  q.box(51.712,1.339,-14.341,3.252,2.449,.139,publicWall,M.STUCCO,19)
  for(let x of [18.133,27.331,36.347,47.844]){
   const b=f.sub(x,-107.632,0,.139)
   calTreeGrate(b,l,1.097,.148)
   if(l)for(let s of [-1,1]){
    b.pole(.202*s,0,.006,1.67,.03,0x8b674e,M.PLANK,.033,6)
    b.pipe([.202*s,1.27,0],[0,1.312,0],.023,0x544d3a,M.FABRIC,.019,4)
   }
  }
 }
 for(let [x,c]of [[29.316,0x9a503d],[37.971,0],[45.707,0x3d7280]]){
  if(g)guard(g,f,x-.371,-107.502,x+.371,-107.502,c?.161:.065)
  else bikeRack(f.sub(x,-107.502,pi,.139),l,c)
 }
}
export const presidioBase=yard(grade,frontage)
