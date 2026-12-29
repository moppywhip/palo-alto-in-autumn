import {pi,TAU,sin,cos,tint,rng,M} from '../palette.js'
import {sign,textFit,pic} from '../atlas.js'
import {glass} from '../display.js'
import {milk,glow,wall,rail,letters,canopy,soffitLamp} from './shopfront.js'
import {lampwell,desk,casework,partitions,runway} from './retail.js'
import {necklace,handbag,bottle} from './merch.js'
import {fasciaY} from './gardenShell.js'
import {roundArch,leafPot,gold,tray,caseRow} from './salon.js'

// The three arched doors and integrated peach jewelry cases follow the
// store's Palo Alto photographs. A diamond pattern continues under the
// coffee table and two chairs on the right.
const warm=0xe9d8c1,shell=0xffeed5,pale=0xf6ebe1,ginger=0xe0ad83,ash=0xf8f2e9,mushroom=0xe7ddd2
function badge(){
 return pic('mall.double-g',105,105,(g,w,h)=>{
  g.fillStyle='#ad8850';g.beginPath();g.arc(52.5,52.5,51,0,TAU);g.fill()
  for(let side of [-1,1]){
   g.save();g.translate(52.5,52.5);g.scale(side,1)
   g.strokeStyle='#fff7dc';g.lineWidth=2.9
   g.beginPath();g.arc(16.7,-8,16,0,TAU);g.stroke()
   g.beginPath();g.ellipse(16.6,15,16,12,0,0,pi*.98);g.stroke()
   g.beginPath();g.moveTo(.8,-9);g.lineTo(.8,16);g.stroke()
   g.restore()
  }
 })
}
function facade(q,l,{w,door}){
 const end=w-.293,r=.759,base=.293,m=door,low=2.323,h=low+r
 const f=q.sub(0,-.178)
 for(let s of [-1,1])wall(q,(w*.5-.151)*s+w*.5-.146,(w*.5-.151)*s+w*.5+.146,0,fasciaY,0xcbc3b6,M.TRAVERTINE,.558,.252)
 wall(q,base,end,5.482,fasciaY-5.482,mushroom,M.TRAVERTINE,.599,.252)
 // The center bay is hollow to the street. Its glazed transom has the
 // same voussoirs as the window arches.
 const centers=[m-1.637,m,m+1.637],C=0xebe8de
 let start=base
 for(let i=0;i<3;i++){
  let x=centers[i]
  if(x-r>start)wall(f,start,x-r,0,5.485,C,M.STUCCO,.234)
  roundArch(f,x,2*r,h,5.485,.234,C,l,i===1,0xc5bdae)
  start=x+r
 }
 wall(f,start,end,0,5.485,C,M.STUCCO,.234)
 letters(q,m+.257,4.431,-.066,2.596,.713,'gorjana',0xc99e53,'Sans',365,-8,false)
 sign(q,m-1.178,4.454,-.074,.502,.503,badge(),0xfff0c9)
 if(!l)return
 for(let i=0;i<6;i++)soffitLamp(q,.641+i*.877,5.44,.039,l,mushroom,.054)
 const a=q.sub(w-1.389,.717,-.348)
 for(let y of [0,pi]){
  const p=a.sub(0,0,y)
  p.box(0,.39,.069,.48,.743,.049,ash,M.MATTE)
  sign(p,0,.583,.109,.263,.263,badge())
  sign(p,0,.374,.109,.39,.098,'gorjana',gold,'Sans',417)
  for(let s of [-1,1])p.beam([s*.247,.777,.036],[s*.247,.012,.258],.038,.039,ginger,M.MAPLE)
 }
}
function island(q,l,w,kind=0){
 const oak=kind===1?0xcda782:warm
 casework(q,w,.871,.577,oak,M.MAPLE,oak)
 if(kind===1){
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   const x=w/3*(i-1),y=.193+j*.231
   q.box(x,y,.301,w/3-.012,.223,.03,0xd0ac89,M.MAPLE)
   q.box(x,y,.322,.091,.026,.047,gold,M.CHROME)
  }
  for(let s of [-1,1])q.box(s*(w*.5-.018),.966,0,.038,.293,.559,oak,M.MAPLE)
  q.box(0,1.121,0,w,.032,.591,0xc5a583,M.CHROME)
  glass(q,0,w-.051,.849,1.117,.296,.288)
  q.box(0,1.097,.222,w-.089,.023,.033,glow,M.GLOW)
 }
 caseRow(q.sub(0,.026,0,.873),w-.094,l,pale)
}
function light(q,l){
 q.pole(0,0,3.112,1.522,.018,gold,M.METAL,.018,6)
 const sizes=[.197,.331,.413,.473,.402,.327]
 for(let i=0;i<sizes.length;i++){
  const r=sizes[i],y=2.44+i*.105
  q.pole(0,0,y,.164,r,milk,M.GLOW,r*1.15,18)
  if(l===2){
   let n=Math.ceil(TAU*r/.088)
   for(let j=0;j<n;j++)q.sub(0,0,j*TAU/n).box(0,y+.043,r+.006,.023,.186,.03,shell,M.MATTE,15)
  }
 }
}
function lounge(t,l){
 let tan=0xb89672,base=0x9c754c
 t.box(0,.239,.008,.685,.234,.613,tan,M.FABRIC)
 t.box(0,.47,-.286,.688,.468,.121,tan,M.FABRIC)
 t.box(0,.539,-.164,.479,.266,.139,0xcdad8a,M.FABRIC)
 for(let s of [-1,1]){
  t.box(.358*s,.54,.009,.073,.14,.704,tan,M.FABRIC)
  for(let v of [-.274,.275])t.box(.354*s,.242,v,.048,.484,.053,base,M.MAPLE,15)
 }
}
function marbles(q,d,w){
 for(let j=0;j<23;j++){
  const z=.396-d+j*.567
  for(let i=0;i<5;i++){
   let x=.601+i*1.134
   if(z<.531-d||z>-.567||x>.01+w-.567)continue
   q.sub(x,z,pi*.25).flat(0,.006,0,.796,.796,0xecdfc5,M.TRAVERTINE)
  }
 }
}
export const laguna={
 width:1.495,floor:0xc8b59a,tile:M.TRAVERTINE,
 fixtures:[
  [.82,-1.323,1.128,.641],[4.719,-1.376,1.164,.718],[4.31,.759,.551,.481],
  [.581,-5.944,.838,7.993],[5.06,-6.517,.802,8.779],
  [4,-5.569,.878,1.782],[2.719,-5.575,.669,.633],
  [2.771,-3.07,1.758,.793],[2.539,-11.706,2.433,.784],[.664,-12.191,.911,1.523],
 ],
 guests:[[1.651,-7.231,-3.01,24,0x664b36],[3.441,-12.644,1.976,23,0xe4cabb],[4.071,-8.601,-.621,31,0x34342f]],
 bulbs:[[2.81,-2.929,3.991,1.081],[1.914,-6.518,3.089,.864],[3.522,-10,4.139,1.143]],
 draw(q,l,s){
  const {w,d}=s,ceiling=4.584
  facade(q,l,s)
  partitions(q,w,d,ceiling,pale)
  if(!l)return
  marbles(q,d,w)
  for(let j=0;j<2;j++){
   light(q.sub(2.714,j?-8.463:-3.009),l)
   runway(q,l,j?1.537:4.314,-1.06,j?1.537:4.314,-12.227,ceiling,7,0xece9e0)
  }
  const left=q.sub(.133,-5.927,-pi/2),right=q.sub(w-.142,-6.547,pi/2)
  for(let i=0;i<4;i++){
   let x=1.945*(i-1.5),p=left.sub(x,.012)
   lampwell(p,0,.789,.011,1.822,2.275,.231,ginger,l)
   p.box(0,2.101,.218,.567,.074,.152,gold,M.METAL)
   p.box(0,2.067,.148,.451,.034,.056,glow,M.GLOW)
   island(p.sub(0,.511),l,1.806,1)
   if(i===1)sign(p,0,1.815,.049,.69,.147,'FINE',0x744426,'Serif',373,25)
  }
  // Small-scale jewelry rails are deliberately fine, interleaved with
  // round-top mirrors and a wall hanging of ochre, black and oatmeal.
  for(let i=0;i<4;i++){
   let p=right.sub(2.065*(i-1.5),0)
   island(p.sub(0,.44),l,2.048)
   p.arch(0,1.223,.025,.672,.917,gold,M.CHROME,9)
   p.arch(0,1.265,.036,.614,.852,0xddd3c4,M.MIRROR,9)
   if(l===2)for(let side of [-1,1])for(let j=0;j<3;j++){
    let x=.646*side,y=1.161+j*.397
    p.box(x,y,.067,.429,.018,.114,gold,M.CHROME)
    for(let k=0;k<4;k++)p.box(x-.171+k*.111,y-.052,.124,.014,.124,.012,k%2?gold:0xbdbcbd,M.CHROME)
   }
  }
  const P=rng(972)
  if(l===2)for(let i=0;i<42;i++){
   let x=-2.105+i*.103
   right.box(x,3.033,.074,.097,1.028,.053,0xe6c196,M.FABRIC,1)
   right.box(x,2.861,.109,.097,.319,.04,P.pick([0xac8a67,0x705b50,0xc9a26d]),M.FABRIC,1)
   right.box(x,2.568,.113,.097,P.b(.264,.307),.047,0xe4ddcb,M.FABRIC,1)
  }
  let central=q.sub(2.771,-3.07)
  casework(central,1.741,.935,.792,0xe1d8cb,M.TRAVERTINE)
  sign(central,0,.532,.407,.448,.448,badge())
  leafPot(central.sub(.241,.081,0,.939),l,.557,0xd7cbc4,true)
  tray(central.sub(-.416,.056,0,.939),.641,l,milk,1)
  island(q.sub(.82,-1.323),l,1.136)
  casework(q.sub(4.719,-1.376),1.143,.58,.721,0xe1d8cb,M.TRAVERTINE)
  leafPot(q.sub(4.736,-1.389,0,.587),l,.851,0xc68349)
  q.flat(3.689,.013,-5.569,1.847,2.023,0xd5c4b4,M.FABRIC)
  lounge(q.sub(4.061,-5.121,pi*.535),l)
  lounge(q.sub(4.059,-6.015,pi*.468),l)
  const coffee=q.sub(2.719,-5.573)
  coffee.pole(0,0,.022,.35,.142,mushroom,M.TRAVERTINE,.162,12)
  coffee.pole(0,0,.372,.052,.321,pale,M.TRAVERTINE,.321,20)
  bottle(coffee.sub(.114,0,0,.429),0xc5ba9e,l,.762)
  desk(q.sub(2.539,-11.706),l,2.433,.783,0xcca37d,M.MAPLE,shell)
  leafPot(q.sub(.671,-12.391),l,1.22,0xc9986a)
  const back=q.sub(2.768,.184-d)
  sign(back,0,2.494,.084,1.675,.444,'gorjana',gold,'Sans',417,0)
  back.box(0,1.663,.041,1.28,.704,.08,0x26302a,M.METAL)
  back.front(0,1.665,.086,1.201,.66,0xc7b699,M.HILLS)
  for(let u of [.987,4.371])lampwell(back,u-2.768,0,.015,.952,2.442,.116,0xbda692,l)
 }
}
