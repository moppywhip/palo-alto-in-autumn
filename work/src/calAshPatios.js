// @ts-check
/** @import {Detail,Placement,Vector} from '../types/geometry.js' */
/** @import {Patio,PatioGround,PatioStyle} from '../types/patios.js' */
/** @import {PlaceGuest} from '../types/seating.js' */
/** @import {Frame} from './mesh.js' */
import {requireMesh} from './mesh.js'
// The tables, chairs and furniture share a plan with the walking layer.
// A table stores x, z, yaw, chair mask, occupied mask and umbrella colour.
// Bit one is the chair facing +z. The other bits advance by quarter turns.
import {M,pi,tint,cos,sin,abs,rng} from './palette.js'
import {ash,deck} from './calAshPlan.js'
import {ink,sash,aluminum,enamel} from './calAshMasonry.js'
import {cycle} from './props.js'
import {span} from './willowApproachCraft.js'
import {parasol} from './laneTerraces.js'
import {glass} from './display.js'
import {diningSeat} from './benches.js'
import {bush,tuft} from './garden.js'
import {seated} from './pose.js'

const attire=[0x744353,0x41616a,0xb76541,0x756791,0xb89f78,0xd4baa4,0x4a5c45,
 0x71615e,0xca8d36,0x8b434c,0x35415b,0x6f6c78,0x51606e,0xd79b7b,0x54877f]
const coats=[21,31,29,35,27,23,34,48,26,50,49,51,25,32]
/** @param {PlaceGuest} at @param {Placement} q @param {number} k */
function patron(at,q,k){
 const s=.924+(k%9)*.012
 at(q,0,.024,pi/2,seated,coats[k%coats.length],s,attire[k%attire.length],
  {bench:true,raise:.465/s-.465,foot:0,lap:'both'})
}

/**
 * @param {Frame} q @param {Detail} l @param {number} c @param {PatioStyle["seat"]} [style]
 * @param {number} [legs]
 */
export function chair(q,l,c,style='rail',legs=ink){
 const metal=style==='steel',wicker=style==='weave'
 const base=metal?c:legs
 if(!l)return
 q.box(0,.436,0,.432,.058,.442,c,metal?M.METAL:M.MATTE,31)
 if(l===1){
  q.box(0,.258,0,.057,.4,.097,base,M.METAL,15)
  q.box(0,.632,-.198,.386,.38,.041,c,wicker?M.FABRIC:M.MATTE,31)
  return
 }
 for(let s of [-1,1]){
  q.pipe([s*.187,.003,.2],[s*.17,.416,.168],.021,base,M.METAL,.017,4,false)
  q.pipe([s*.191,.003,-.204],[s*.185,.442,-.176],.022,base,M.METAL,.017,4,false)
  q.pipe([s*.185,.442,-.176],[s*.194,.851,-.248],.018,base,M.METAL,.022,4,false)
 }
 if(wicker){
  q.beam([0,.503,-.192],[0,.839,-.251],.045,.375,c,M.FABRIC)
  q.box(0,.851,-.246,.424,.038,.046,legs,M.PLANK,31)
 }else if(metal){
  q.beam([0,.442,-.171],[0,.788,-.238],.032,.166,c,M.METAL)
  q.box(0,.818,-.243,.451,.074,.042,c,M.METAL,31)
 }else{
  for(let h of [.627,.73,.833])q.box(0,h,-.179-(h-.416)*.161,.418,.071,.034,c,M.PLANK,31)
 }
}
// Place settings are simplified for the street. The table surface is at
// 76 cm and all chair legs meet the same walking surface.
/** @param {Frame} f @param {Detail} l @param {number} k @param {PatioStyle} style @param {number} hasGuest */
function setting(f,l,k,style,hasGuest){
 const c=style.table||0xad8660,bar=style.legs||ink
 const stone=style.marble?M.TRAVERTINE:style.steel?M.METAL:M.PLANK
 if(!l)return
 if(style.round)f.pole(0,0,.704,.057,.428,c,stone,.428,l===2?11:6,'end')
 else f.box(0,.732,0,.793,.057,.794,c,stone,31)
 f.pole(0,0,.029,.676,.049,bar,M.METAL,.049,5,false)
 if(l<2)return
 for(let a of [0,pi/2])f.sub(0,0,a).box(0,.026,0,.654,.034,.074,bar,M.METAL,31)
 if(style.cloth)for(let a=0;a<4;a++){
  const p=f.sub(0,0,a*pi/2)
  p.front(0,.662,.401,.808,.202,c,M.FABRIC)
  for(let s of [-1,1])p.b.tri(p.p(s*.341,.561,.401),p.p(s*.401,.759,.402),
   p.p(s*.452,.449,.456),tint(c,.927),M.FABRIC)
 }
 if(k%3===0||!hasGuest){
  f.pole(-.137,-.133,.76,.12,.049,style.vase||0x567453,M.GLAZE,.038,6,'end')
  for(let i=-1;i<=1;i++){
   f.pipe([-.139,.874,-.13],[-.131+.047*i,.942+.023*i,-.139+.026*i],.006,0x55653a,M.MATTE,.006,3,false)
   f.pole(-.131+.047*i,-.139+.026*i,.939+.023*i,.032,.023,i===-1?0xdf6b39:0xf4d67e,M.MATTE,.031,5,'end')
  }
 }
 if(!hasGuest)return
 for(let s of [-1,1]){
  const d=f.sub(.035*s,.218*s,k*.091)
  if(style.coffee){
   d.pole(0,0,.762,.126,.036,enamel,M.MATTE,.043,7,'end')
   d.pole(0,0,.888,.003,.039,0x594033,M.MATTE,.039,7,'end')
   d.box(.059,.824,0,.044,.059,.017,enamel,M.MATTE,31)
  }else{
   const c=style.meal||0xd88b3b
   d.pole(0,0,.762,.018,.106,enamel,M.GLASS,.132,9,'end')
   d.pole(0,0,.781,.039,.092,c,M.MATTE,.076,7,'end')
   d.box(.023,.828,-.009,.072,.021,.041,0x6b893b,M.MATTE,31)
   d.box(-.157,.766,0,.017,.009,.159,aluminum,M.CHROME,31)
   d.pole(.177,.017,.762,.123,.035,0xc8d1cc,M.CHROME,.039,5,'end')
  }
 }
}

/** @param {Frame} f @param {Detail} l */
function saucer(f,l){
 f.pole(0,0,.012,.666,.211,0x827e74,M.METAL,.177,l===2?10:6,'end')
 f.pole(0,0,.672,1.224,.051,aluminum,M.CHROME,.051,6,false)
 f.pole(0,0,1.894,.223,.123,sash,M.METAL,.158,8,'end')
 f.pole(0,0,2.119,.136,.427,aluminum,M.METAL,.123,l===2?14:8)
 if(l===2){
  for(let y of [.061,.621])f.pole(0,0,y,.027,y>.5?.196:.222,aluminum,M.METAL,undefined,10,'end')
  for(let i=0;i<4;i++)f.pole(0,0,1.93+i*.048,.018,.146+i*.007,aluminum,M.CHROME,undefined,7,false)
  f.box(0,1.843,.048,.193,.101,.148,sash,M.METAL,31)
 }
}
/** @param {Frame} f @param {Detail} l */
function tower(f,l){
 f.box(0,.318,0,.494,.61,.49,0x37393b,M.METAL,31)
 f.box(0,2.141,0,.583,.055,.58,0x454443,M.METAL)
 if(!l)return
 f.pole(0,0,.631,1.429,.062,0x947768,M.METAL,.049,6,false)
 f.box(0,2.063,0,.218,.091,.218,sash,M.METAL,31)
 for(let i=0;i<4;i++){
  const t=f.sub(0,0,i*pi/2)
  t.pipe([.237,.612,.237],[.091,2.136,.091],.019,aluminum,M.METAL,.019,5,false)
  if(l<2)continue
  for(let j=0;j<=14;j++){
   const d=.231-.14*j/14
   t.front(0,.668+j*.096,d,d*2,.013,aluminum,M.METAL)
  }
  t.front(0,.341,.247,.444,.498,0x616061,M.METAL)
  t.front(0,.446,.25,.21,.051,0x252624)
 }
}
/** @param {Frame & {len:number}} q @param {Detail} l @param {number} c @param {0|1} high */
function rail(q,l,c,high){
 const n=Math.ceil(q.len/1.913),w=q.len/n,h=high?1.675:.896
 for(let i=0;i<=n;i++)q.box((i-n/2)*w,h/2,0,.087,h,.085,c,M.PLANK,31)
 q.box(0,h,0,q.len+.114,.056,.099,c,M.PLANK)
 for(let i=0;i<n;i++){
  const x=(i+.5-n/2)*w
  if(high){
   q.box(x,.389,0,w-.073,.761,.052,tint(c,.66),M.PLANK,31)
   if(l)glass(q,x,w-.049,.787,h-.021,0,.291)
   if(l===2)for(let s of [-1,1])
    q.box(x+s*(w/2-.084),.391,0,.054,.717,.069,c,M.PLANK,15)
  }else if(l){
   const m=Math.ceil(w/.163)
   for(let j=1;j<m;j++)q.box(x+(j/m-.5)*w,.487,0,.026,.772,.023,c,M.METAL,15)
  }
 }
 q.box(0,high?.761:.124,0,q.len+.036,.054,.073,c,M.PLANK)
}
/** @param {Frame} q @param {Detail} l @param {number} w @param {number} c @param {0|1} tall */
function flowers(q,l,w,c,tall,bloom=0,round=false){
 const h=tall?.621:.427,d=round?w:.447
 if(round)q.pole(0,0,0,h,w*.355,c,M.STONE,w*.49,l===2?10:6)
 else q.box(0,h/2,0,w,h,d,c,M.PLANK,31)
 if(!l)return
 if(round)q.pole(0,0,h-.067,.08,w*.523,tint(c,1.117),M.STONE,w*.524,9,'end')
 else{
  q.box(0,h,0,w+.04,.056,d+.052,tint(c,1.071),M.PLANK,31)
  if(l===2)for(let s of [-1,1])q.box(s*(w/2-.069),.5*h,0,.079,h-.042,d+.032,tint(c,.86),M.PLANK,15)
 }
 q.flat(0,h+.03,0,w*(round?.678:.933),d*(round?.678:.872),0x6e533c,M.SOIL)
 const n=round?1:Math.ceil(w/.512),r=rng((q.x+q.z)*37)
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  if(tall&&l===2)tuft(q,x,h+.012,.106,.597,r.b(.739,1.017),0x847e38,r)
  bush(q,x,h,0,round?w*.676:.291,r.b(.267,.468)+tall*.211,r.pick([0x475f39,0x658248,0x72763c,0x83934a]),r,1,bloom)
 }
}
/**
 * @param {Patio} p @param {Placement} f @param {PatioGround|null|undefined} g @param {Detail} l
 * @param {PlaceGuest} [at]
 */
function tables(p,f,g,l,at){
 const {style={},name,rows,base=deck}=p
 for(let j=0;j<rows.length;j++){
  const [x,z,yaw=0,seats=5,people=0,shade=0,size=1.278]=rows[j]
  const q=f.sub(x,z,yaw,base)
  if(g)g.rect(q,0,0,.795,.791,.025)
  else if(!at){
   requireMesh(q)
   setting(q,l,j,style,people)
   if(shade)parasol(q,l,size,style.canopy||2.621,shade,size>0&&style.stripe,size<0)
  }
  for(let i=0;i<4;i++){
   const k=1<<i
   if(!(k&seats))continue
   const corner=!!(seats&(i%2?5:10))
   const v=q.sub(0,0,pi*i/2).sub(0,-(corner?.745:.713)-.015*sin(i+j),.04*cos(j*i+.774))
   if(at){
    if(k&people)patron(at,v,Math.round(abs(x*173+z*91))+i*31+j*3)
   }else if(g){
    g.rect(v,0,-.034,.442,.494,.018)
    if(!(k&people)){
     const seat=diningSeat(g,v,name,i%2?-1:1)
     if(corner)seat.corner=true
    }
   }else{
    const c=style.chairs||[sash]
    requireMesh(v)
    chair(v,l,c[(i+j)%c.length],style.seat,style.legs)
   }
  }
 }
}
/** @param {Patio} p @param {Placement} f @param {Detail} l @param {PatioGround|null} [g] */
export function patio(p,f,l,g){
 const {base=deck}=p
 tables(p,f,g,l)
 for(let [x,z,X,Z,c,high]of p.rails||[]){
  if(g)g.rect(span(f,x,z,X,Z),0,0,Math.hypot(X-x,Z-z)+.09,.12,.047)
  else{
   requireMesh(f)
   rail(span(f.sub(0,0,0,base),x,z,X,Z),l,c,high)
  }
 }
 for(let [x,z,w,c,yaw=0,tall=0,bloom=0,round=false]of p.flowers||[]){
  const q=f.sub(x,z,yaw,base)
  if(g)g.rect(q,0,0,w+.026,(round?w:.447)+.039,.019)
  else{requireMesh(q);flowers(q,l,w,c,tall,bloom,round)}
 }
 for(let [x,z,round]of p.heaters||[]){
  if(g)g.rect(f,x,z,round?.442:.539,round?.442:.532,.036)
  else{requireMesh(f);(round?saucer:tower)(f.sub(x,z,0,base),l)}
 }
 for(let [x,z,c,r,h=2.674]of p.parasols||[]){
  if(g)g.post(f,x,z,.197)
  else{requireMesh(f);parasol(f.sub(x,z,0,base),l,abs(r),h,c,p.style?.stripe,r<0)}
 }
}
/** @param {PlaceGuest} at @param {Patio[]} plans */
export function cafeGuests(at,plans){
 const f=ash(null)
 for(let p of plans)tables(p,f,null,0,at)
}
/** @param {Frame} q @param {Detail} l @param {number} [c] */
export function bikeRack(q,l,c){
 if(!l)return
 for(let x of [-.381,.381])q.pole(x,0,.004,.717,.039,0x75837c,M.METAL,.039,6,false)
 q.pipe([-.391,.717,0],[.392,.717,0],.039,0x75837c,M.METAL,.039,6,true)
 if(!c)return
 const t=q.sub(.024,.149,.043)
 if(l===2){cycle(t,l,c);return}
 for(let x of [-.533,.533])t.ring(x,.343,0,.31,.31,.042,ink,M.METAL,12,0,2*pi)
 /** @type {[Vector,Vector][]} */
 const tubes=[
  [[-.531,.34,0],[-.281,.764,0]],[[.531,.34,0],[.378,.859,0]],
  [[-.281,.764,0],[.406,.768,0]],[[-.259,.746,0],[-.132,.264,0]],
  [[-.132,.264,0],[.421,.754,0]],[[-.132,.264,0],[-.531,.334,0]]
 ]
 for(let [a,b]of tubes)t.pipe(a,b,.029,c,M.METAL,.029,4,false)
}
