// The narrower taiyaki shop. The tiled walls rise above the white
// perimeter frieze and the LED tracks jog around the suspended duct.
import {M,pi,tint,rng} from './palette.js'
import {pane} from './millwork.js'
import {sign} from './atlas.js'
import {somiType} from './varsityDessertArt.js'
import {somiAt,somiInside,iceRear,somiInset,canopyLights,iceSeats,recycle} from './university436Plan.js'

const white=0xf8f6f1,warm=0xeee4d7,yellow=0xffc622,dark=0x2f2823
const metal=M.METAL,tile=M.GLAZE,soft=0xfff0cf
const width=somiInside*2,top=3.208
const sides=[-1,1]
function sideWall(f,s,l){
 const d=(iceRear+somiInset)/2,t=iceRear-somiInset
 const v=f.sub(s*somiInside,-d,s*pi/2)
 v.front(0,top/2,-.013,t,top+.049,white,M.STUCCO)
 v.box(0,.058,.018,t,.115,.032,0xa9a092,M.STONE)
 const T=s===1?5.582:5.833
 const q=f.sub(s*somiInside,-(T+somiInset)/2,s*pi/2)
 q.front(0,1.355,.001,T-somiInset,2.718,s===1?0xfff9de:0xfff5eb,M.STUCCO)
 q.box(0,2.73,.045,T-somiInset,.046,.113,s>0?yellow:0xe5d8c9,tile)
 if(s===1){
  q.box(0,2.65,.037,T-somiInset,.038,.089,white,metal)
  q.box(0,2.527,.058,T-somiInset,.122,.102,yellow,metal)
  q.front(.381,1.761,.019,1.986,.319,dark,M.SIGN,somiType())
  q.front(.38,1.792,.026,1.982,.319,yellow,M.SIGN,somiType())
 }else{
  sign(q,.579,1.916,.009,2.338,.278,'Welcome to',0x806034,'Script',500)
  sign(q,-.623,1.931,.012,1.109,.172,somiType(),0xf2ad1a)
  sign(q,-.082,1.394,.013,2.23,.088,'SOFT SERVE    &    TAIYAKI',0xe4ad34,'Sans',600,10)
  for(let i=0;i<5&&l;i++){
   const x=(i-2)*.334
   q.disk(x,1.142,.015,.106,.108,[0xffdf71,0xcaafa4,0xf5bcaa,0xbab476,0xe9d690][i],tile,13)
   q.disk(x-.024,1.183,.017,.031,.03,white,tile,9)
  }
 }
 const depth=iceRear-T
 const p=f.sub(s*somiInside,-(T+iceRear)*.5,s*pi/2)
 p.front(0,1.377,-.008,depth,2.755,warm,tile)
 if(l){
  for(let i=0;i<=34;i++)p.front((i/34-.5)*depth,1.374,.001,.007,2.744,0xc6bdb0)
  for(let j=1;j<5;j++)p.front(0,j*.546,.003,depth,.007,0xbfb6a9)
 }
 p.box(0,2.731,.014,depth,.067,.053,0xeaded0,metal)
 if(s>0){
  p.box(1.459,1.456,.011,1.225,2.957,.184,white,M.STUCCO)
  p.box(1.451,1.595,.106,.238,.349,.033,dark,metal)
  sign(p,1.45,1.665,.132,.193,.088,'PICKUP',yellow,'Sans',700)
  sign(p,1.45,1.533,.132,.121,.103,'→',white,'Sans',600)
 }
}
function wallEnd(f,l){
 const b=f.sub(0,-iceRear)
 b.front(0,top/2,-.002,width+.055,top+.024,warm,M.STUCCO)
 b.front(0,1.35,.003,width,2.714,0xf8f8f1,tile)
 if(l){
  for(let i=-5;i<=5;i++)b.front(i*.436,1.362,.007,.006,2.723,0xc1b8aa)
  for(let j=0;j<=7;j++)b.front(0,.368*j,.01,width,.006,0xcac0ac)
 }
 const q=b.sub(.585,.083)
 q.box(0,1.186,-.019,1.593,2.39,.111,dark,metal)
 pane(q,0,1.496,.041,2.113,2,dark,M.WINDOW,l,.064,0,.054,0x97b0ba)
 pane(q,0,1.481,2.176,2.359,1,dark,M.WINDOW,l,.068,0,.039,0xb3c9c8)
 for(let s of sides)q.pole(s*.122,.161,.811,.461,.014,white,metal)
 q.box(0,2.611,0,.361,.159,.103,white,metal)
 sign(q,0,2.611,.056,.308,.133,'EXIT',0xff5337,'Sans',800,5,true)
 b.box(-1.627,1.377,.013,1.363,2.759,.154,white,tile)
 b.box(-1.794,1.937,.112,.829,.798,.124,0xdedbd4,metal)
 if(l)for(let i=0;i<8;i++)b.box(-1.795,1.651+i*.071,.178,.729,.021,.055,0x8f897f,metal)
}
function lamps(f,l){
 f.box(0,top+.056,-iceRear/2,width,.11,iceRear+.051,white,M.STUCCO)
 for(let s of sides){
  f.box(s*1.824,3.021,-6.252,.059,.071,10.502,white,metal)
  f.box(s*1.824,2.978,-6.252,.049,.039,10.489,soft,M.GLOW)
  if(l)for(let d of canopyLights)f.pole(s*1.824,-d,3.033,.186,.006,dark,metal,.006,5)
  for(let x of [-.604,.605]){
   f.box(x,3.122,-5.135+s*.501,1.152,.168,.884,warm,metal)
   if(l)for(let i=-4;i<=4;i++)f.box(x,3.031,-5.135+s*.501+i*.074,.997,.031,.035,0xaba496,metal)
  }
 }
 for(let z of [-1,-11.461]){
  f.box(0,3.02,z,3.664,.073,.062,white,metal)
  f.box(0,2.977,z,3.665,.039,.051,soft,M.GLOW)
 }
}
function benches(b,l){
 iceSeats(b,(q,w)=>{
  q.box(0,.237,-.034,w-.119,.353,.364,0xd3ceba,M.STONE)
  q.box(0,.431,0,w,.118,.566,white,M.TERRAZZO)
  q.box(0,.474,.259,w,.023,.053,0xf3ecdc,M.GLAZE)
  for(let x of [-w/2+.041,w/2-.041])q.box(x,.205,-.015,.077,.452,.518,white,M.STONE)
  if(l)for(let x of [-w/6,w/6])q.flat(x,.49,.013,.003,.514,0x837c6c)
 })
 const p=recycle(somiAt(b))
 for(let i=-1;i<=1;i++){
  const c=[0x3266aa,0x514f4c,0x388852][i+1],x=i*.489
  p.box(x,.377,0,.478,.697,.467,tint(c,.952),metal)
  p.box(x,.727,0,.492,.065,.513,c,tile)
  p.flat(x,.76,0,.363,.275,dark)
  if(l){
   p.box(x,.783,-.196,.447,.031,.173,tint(c,.783),metal)
   p.box(x,.43,.236,.321,.231,.014,white,tile)
   sign(p,x,.446,.246,.273,.057,['RECYCLE','TRASH','COMPOST'][i+1],c)
   p.disk(x,.371,.245,.032,.032,c,M.STUCCO,11)
   for(let s of sides)p.pole(x+s*.176,0,.003,.048,.028,dark,metal)
  }
 }
}
export function iceRoom(b,l){
 const q=somiAt(b),h=(iceRear-somiInset)*.5,r=rng(440)
 q.flat(0,.007,-h-somiInset,width,h*2,0x92877a,M.STONE)
 if(l)for(let i=0;i<8;i++)for(let j=0;j<20;j++){
  const u=(i-3.5)*width/8,v=somiInset+h*(j+.5)/10
  q.flat(u,.011,-v,width/8-.004,h/10-.004,tint(0xc6bdae,r.b(.941,1.039)),M.STONE)
 }
 for(let s of sides)sideWall(q,s,l)
 wallEnd(q,l)
 lamps(q,l)
 benches(b,l)
}
