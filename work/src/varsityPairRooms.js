// The two rooms are the same era and share their original plaster
// party wall. Only the plinth and timber floor go through the pair.
import {M,pi,TAU,rng,tint} from './palette.js'
import {vessel} from './ceramic.js'
import {eyes,moon,atPair,seatsPair} from './university460Plan.js'

const white=0xf4f2ed,steel=0xbebbb6,chair=0x29292c,dark=0x35322f,cream=0xe6d5bf
const chrome=M.CHROME,metal=M.METAL,vinyl=M.VINYL,sides=[-1,1]
export const rowSide=(f,t,s,d)=>f.sub(s*t.u,-d,s*pi/2)
function timber(f,t,l){
 const start=t===eyes?.162:t.inset
 const c=t===eyes?0xb38458:0x996942,W=t.u*2+.059,D=t.depth-start
 f.box(0,-.069,-start-D*.5,W,.136,D,0x624635,M.PLANK,31)
 if(!l)return
 const n=t===eyes?23:27,w=W/n
 const R=rng(t.x)
 for(let i=0;i<n;i++){
  const u=(i+.5-n*.5)*w
  for(let d=start;d<t.depth;){
   const e=Math.min(t.depth,d+R.b(d===start?.457:1.012,2.77)),h=e-d
   f.flat(u,0,-(e+d)*.5,w-.003,h-.003,tint(c,R.b(.819,1.153)),M.MAPLE,
    [R(),R(),w*.4+1.036,h*.46+1.072])
   d=e
  }
 }
}
function surround(f,t,l){
 const h=t.ceiling-t.y,w=t.u*2,D=t.depth
 const wood=t===eyes?white:0x775342,wall=t===eyes?0xe7e3df:0xe7d1ae
 timber(f,t,l)
 for(let s of sides){
  const p=rowSide(f,t,s,D*.5)
  p.front(0,h*.5,0,D,h+.021,wall,M.STUCCO)
  p.box(0,.084,.026,D-.523,.161,.068,wood,M.MAPLE)
  const jamb=f.sub(-s*(t.u+t.glass)*.5,-.199,pi)
  jamb.front(0,1.343,0,t.u-t.glass+.067,2.698,wall,M.STUCCO)
 }
 const rear=f.sub(0,-D)
 rear.front(0,h*.5,0,w+.063,h+.064,wall,M.STUCCO)
 rear.box(0,.075,.013,w,.149,.049,wood,M.MAPLE)
 f.box(0,h+.064,-(D+.231)*.5,w+.056,.128,D-.172,white,M.STUCCO,32)
 if(t===eyes){
  f.box(0,2.887,-(D+2.641)*.5,w,.379,D-2.641,white,M.STUCCO,47)
  for(let x of [-1.49,1.484])for(let d of [.992,1.731]){
   if(l)f.pole(x,-d,h-.019,.023,.074,steel,metal,.086,9)
   f.pole(x,-d,h-.026,.011,.057,0xffeee2,M.GLOW,.051,11)
  }
  for(let i=0;i<11;i++)for(let x of [-1.462,0,1.462]){
   const d=3.077+i*.963
   if(l===2)f.pole(x,-d,2.684,.017,.073,0xdfddd5,metal,.077,11)
   f.pole(x,-d,2.675,.012,.053,0xfff8eb,M.GLOW,.061,10)
  }
 }else{
  for(let d of [2.005,4.208,6.371,8.529,10.726,12.992]){
   for(let x of [-1.207,1.196]){
    f.box(x,h-.021,-d,.761,.051,.747,0xbdab99,metal)
    f.box(x,h-.049,-d,.697,.019,.66,0xffedd1,M.GLOW,47)
    if(l===2)for(let i=-2;i<=2;i++)f.box(x+i*.118,h-.062,-d,.008,.007,.657,white,metal,47)
   }
  }
  if(l)for(let i=-3;i<=3;i++)f.box(i*.615,h-.009,-D*.5,.014,.019,D-.492,cream,M.STUCCO)
 }
}
function opticalChair(q,l,office){
 const c=office?0x41484c:chair
 if(l){
  for(let s of sides){
   if(office){
    for(let j=0;j<2;j++)q.box(.044*s,.087,.104-.218*j,.071,.098,.058,dark,vinyl)
   }else{
    q.beam([s*.199,.011,-.218],[s*.209,.397,.156],.028,.024,steel,chrome)
    q.beam([s*.211,.015,.217],[s*.202,.399,.161],.031,.022,steel,chrome)
    q.beam([s*.201,.013,-.218],[s*.211,.013,.218],.023,.026,steel,chrome)
    q.beam([s*.193,.318,-.19],[s*.194,.854,-.243],.023,.021,steel,chrome)
   }
  }
  if(office)swivel(q,l)
 }
 q.box(0,.406,.014,.449,.082,.43,c,vinyl)
 q.beam([0,.411,-.181],[0,.945,-.259],.069,.456,c,vinyl)
 if(l===2)for(let s of sides)q.beam([s*.199,.481,-.184],[s*.197,.927,-.249],.006,.005,0x908881,M.FABRIC)
}
function swivel(p,l){
 p.pole(0,0,.076,.302,.053,steel,chrome,.039,9)
 p.pole(0,0,.281,.122,.086,chair,vinyl,.084,9)
 if(!l)return
 for(let i=0;i<5;i++){
  const q=p.sub(0,0,i*TAU/5)
  q.beam([0,.124,0],[0,.078,.225],.031,.037,steel,chrome)
  q.pipe([-.02,.042,.214],[.018,.042,.214],.042,dark,vinyl,.043,8)
 }
}
function hydraulic(q,l,kind,person){
 const nail=kind==='manicure',pedicure=kind==='spa',drier=kind==='hood'
 const c=nail?0x5c3535:pedicure?0x67443a:0x302b28
 const w=nail?.427:pedicure?.709:.559,d=nail?.414:pedicure?.677:.526
 if(nail)swivel(q,l)
 else if(pedicure){
  // Leave a footwell between the recliner and its raised ceramic basin.
  q.box(0,.187,-.089,.84,.354,.629,0xae7755,M.MAPLE)
  q.box(0,.196,-.082,.799,.337,.661,0x755241,M.MAPLE)
  q.box(0,.183,1.006,.783,.354,.564,0xae7755,M.MAPLE)
  q.box(0,.191,1.019,.734,.346,.612,0x755241,M.MAPLE)
  q.box(0,.032,.462,.727,.049,.542,0x795845,M.MAPLE)
 }else{
  q.pole(0,0,.008,.073,.327,steel,chrome,.277,16)
  q.pole(0,0,.071,.297,.093,steel,chrome,.066,10)
  q.pole(0,0,.281,.112,.198,dark,vinyl,.198,11)
 }
 q.box(0,.393,.007,w,.117,d,c,vinyl,31)
 if(l)q.ball(0,.433,.011,w*.486,tint(c,1.129),vinyl,.041,d*.482,11)
 const H=pedicure?1.393:nail?.877:1.009
 const z=-d*.432
 q.beam([0,.423,z],[0,H,z-.13],pedicure?.155:.096,w,c,vinyl)
 if(l)q.ball(0,H-.044,z-.107,w*.501,c,vinyl,.093,.072,11)
 if(!nail){
  for(let s of sides){
   const x=s*w*.496
   q.box(x,.549,0,.077,.24,d*.922,c,vinyl)
   q.box(x,.666,.039,.097,.067,d*.918,0x482e27,M.MAPLE)
   if(l)q.box(x,.691,.022,.103,.044,d*.853,tint(c,1.232),vinyl)
  }
  if(!pedicure){
   q.pipe([-.193,.124,.381],[.193,.124,.381],.017,steel,chrome)
   q.box(0,.137,.391,.389,.039,.103,dark,vinyl)
   q.beam([0,.142,.376],[0,.349,.158],.042,.082,steel,chrome)
  }
 }
 if(drier){
  // Gray salon hood facing the glass, on an articulated pole.
  q.pole(.104,-.43,.009,1.412,.019,steel,chrome)
  q.pipe([.104,1.376,-.433],[.014,1.547,-.276],.031,dark,metal)
  q.pipe([-.184,.823,-.277],[-.184,1.431,-.226],.015,steel,chrome)
  q.ball(0,1.453,-.108,.263,0x313334,vinyl,.24,.281,13)
  q.ball(0,1.491,-.174,.247,0x6d7073,metal,.227,.243,13)
  q.pole(0,-.079,1.341,.043,.243,steel,chrome,.258,18)
  q.pole(0,-.079,1.317,.032,.239,0x262220,metal,.234,18)
  if(l)for(let i=-2;i<=2;i++)q.front(.009,1.454+.023*i,-.373,.114,.01,black)
 }
 if(pedicure){
  const shale=0x493029
  q.ball(0,1.272,-.312,.284,shale,vinyl,.142,.139,12)
  if(l){
   q.box(-.364,.702,.188,.102,.026,.166,steel,metal)
   for(let v=0;v<4;v++)q.box(-.364,.721,.133+.033*v,.073,.011,.014,0x272320,vinyl)
   q.box(.35,.897,-.269,.041,.269,.036,steel,chrome)
  }
  vessel(q,0,.357,1.021,.644,.201,.54,cream,M.GLAZE,undefined,l?22:13,.865)
  q.pole(0,1.023,.388,.009,.044,steel,chrome,.044,10)
  q.pole(.237,.771,.354,.292,.02,steel,chrome)
  q.pipe([.237,.618,.771],[.14,.583,.986],.021,steel,chrome)
  q.box(0,.516,1.281,.44,.09,.092,shale,vinyl)
  if(l&&person)q.box(0,.566,1.295,.368,.044,.108,0xdccdb8,M.FABRIC)
 }
}
const black=0x212021
export function fig(p,l,k,w,h,color){
 const R=rng(k)
 p.pole(0,0,.011,h*.263,w*.229,color,M.GLAZE,w*.336,l?15:8)
 p.pole(0,0,h*.236,h*.05,w*.341,color,M.GLAZE,w*.341,l?15:8)
 p.pole(0,0,h*.287,h*.008,w*.312,0x3b3021,M.SOIL,w*.309,11)
 for(let j=0;j<(l?11:6);j++){
  const q=p.sub(0,0,j*2.399+.269*R()),x=w*R.b(.163,.46),y=R.b(.636,1.023)*h
  const length=w*R.b(.19,.422)
  const pnt=(t,a)=>q.p(x+length*t,y+length*(.719*t-t*t*.91-.418*Math.abs(a)),length*a)
  q.pipe([0,h*.279,0],[x,y,0],.006,0x587131,M.MATTE,.004,5)
  const c=R.pick([0x3a6734,0x345a33,0x375335,0x426a27,0x567838])
  for(let s of sides){
   const d=pnt(.54,s*.392)
   q.b.tri(pnt(0,0),pnt(.492,0),d,c,M.MATTE,[0,1,0])
   q.b.tri(pnt(.492,0),pnt(1,0),d,tint(c,.81),M.MATTE,[0,1,0])
  }
 }
}
export function pairRooms(b,l){
 for(let t of [eyes,moon])surround(atPair(b,t),t,l)
 seatsPair(b,(q,k,kind)=>{
  if(kind==='optical'||kind==='office')opticalChair(q,l,kind==='office')
  else hydraulic(q,l,kind,k)
 })
}
