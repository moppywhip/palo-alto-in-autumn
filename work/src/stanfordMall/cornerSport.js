// The first apparel window north of the chamfer and the indoor-cycling
// studio after the gelateria, photographed as a single white street wall.
import {M,pi,TAU,rng,sin,cos,tint} from '../palette.js'
import {tablet} from '../display.js'
import {sign,pic} from '../atlas.js'
import {outer,cycle,H} from './cornerPlan.js'
import {portal,litShop,rowLamps} from './boutique.js'
import {showrooms,runs,ticket} from './tailor.js'
import {fitOut,casement,entryPair} from './lease.js'
import {wall,rail,boards,canopy,letters,black,chrome,milk,glow} from './shopfront.js'
import {panel,sconce} from './fabric.js'
import {leafPot,ring} from './salon.js'
import {box,desk,runway,casework,rounded} from './retail.js'
import {goods,lantern} from './atelier.js'
import {form,shoe,stack} from './merch.js'
import {boxRug,fineRail,mirror,spots} from './fittings.js'
import {cold} from './counter.js'

const P=pi/2,sail=0xebe5d7,pine=0xc79d63,fir=0x907557,rope=0xbe9e76,oar=0x674f3a,ink=0x2e302f
const sand=0xdfc698,rust=0x9b5842,blue=0x456477,jade=0x6d7961,cream=0xe5dfc8,cement=0xb7ada1
const blanket=[0x596359,0x764736,0xc4ad84,0xd0d2c6,0x485363,0x514d45,0xe7dcc8]
const denim=[0x44515b,0x667078,0x8e9fa4,0x294157,0xadada4,0x292a2b,0x656c87]
const surf=[0xe7dcc3,0x7d9fa4,0xa28f71,0x947163,0x505034,0x6b7482,0x334044]
const flax={wood:pine,trim:fir,base:sand,ink:ink,finish:rope,drape:0x978261,tones:blanket,pairs:[denim,surf,blanket],skirt:1,brand:'OUTERKNOWN'}
const surfShop=[
 [1.054,-1.196,1.544,1.121,0,'window',1],[5.406,-1.234,1.857,1.245,0,'window',2],
 [3.427,-5.444,2.371,.983,.058,'blankets',2],[3.411,-8.823,2.782,.717,P,'rail',0],
 [3.496,-11.946,2.37,.989,.092,'table',1],[2.366,-14.936,3.986,.817,.011,'shop'],
 [2.451,-17.129,3.649,.669,0,'stack',0],[5.689,-18.62,1.789,.293,0,'dress'],
 [6.097,-15.221,.879,.885,.292,'pot',0x956744]]
runs(outer,surfShop,-1,2.781,13.441,['bay','rail','stack','wall'])
runs(outer,surfShop,1,2.639,13.417,['art','wall','bay','glass'])
function wave(q,l,k=1){
 // Rounded foam core, centre stringer and laminated coloured rail.
 let A,B
 for(let j=0;j<=16;j++){
  const a=pi*j/16,x=.324*k*sin(a),y=(1.077-1.065*cos(a))*k
  let t=[x,y,-.061*cos(a)],u=[-x,y,-.061*cos(a)]
  if(j){
   let c=j<6?blue:j<8?rust:sail
   if(j===1)q.b.tri(q.p(...B),q.p(...t),q.p(...u),c,M.FABRIC)
   else if(j===16)q.b.tri(q.p(...B),q.p(...A),q.p(...u),c,M.FABRIC)
   else q.b.quad(q.p(...B),q.p(...A),q.p(...t),q.p(...u),c,M.FABRIC)
   q.pipe(A,t,.024*k,pine,M.MAPLE,.024*k,6)
   q.pipe(B,u,.024*k,pine,M.MAPLE,.024*k,6)
  }
  A=t;B=u
 }
 q.pipe([0,.044,-.037],[0,2.127*k,.084],.008,rope,M.MATTE)
}
function outerknown(q,l,u){
 const {w,d}=u
 portal(q,l,u,7.779,0xe2dcca,M.LIMESTONE,ink,3.315,.364,1,.242,0,-.136,false,0)
 canopy(q,.162,w-.162,1.089,3.209,ink,rope,l,{h:.119,n:4,slats:true})
 letters(q,w*.5,4.127,.148,4.609,.339,'OUTERKNOWN',ink,'Sans',621,4,false,.048)
 for(let x of [.254,w-.267])sconce(q,l,x,2.671,.161,.432,ink)
 litShop(q,l,u,4.037,sail,M.STUCCO,fir,2,15,pine)
 if(!l)return
 boxRug(q.sub(3.4,-5.492),3.792,3.294,0xb08064,0xeacb98)
 for(let i=1;i<7;i++)q.box(w*.5,3.772,-i*2.653,w-.241,.207,.143,fir,M.PLANK)
 goods(q,l,surfShop,flax,(t,w,d,k)=>{
  if(k!=='blankets')return false
  casework(t,w,.729,d,fir,M.PLANK,oar)
  const R=rng(3674)
  for(let i=-2;i<=2;i++){
   const p=t.sub(i*.425,.103,0,.741)
   let c=blanket[i+2],C=surf[i+2]
   stack(p,c,l,R,5)
   for(let h=0;h<4;h++){
    for(let j=0;j<4;j++)p.box((j-1.5)*.099,.036+h*.071,.181,.042,.119,.018,tint(C,.85),M.FABRIC)
    p.box(0,.066+h*.076,.193,.353,.036,.018,c,M.FABRIC)
   }
  }
  sign(t,0,.486,d*.5+.022,1.402,.122,'BLANKET SHIRT',cream,'Sans',606,3)
  return true
 })
 wave(q.sub(.352,-2.139,-1.144,.083),l,1.117)
 wave(q.sub(1.042,-18.375,.134,.093),l,1.353)
 for(let [x,z]of [[2.03,-5.436],[3.731,-5.436],[3.772,-11.56],[1.626,-14.493]])lantern(q,l,x,z,2.641,3.911,.321,fir)
}
const white=0xf5f3ee,iron=0x363839,mat=0x27282a,lemon=0xf7d91b,orange=0xf58d2c,warm=0xf99049
function wheel(q,l,x,y,z,r,c=lemon){
 q.disk(x,y,z,r,r,c,M.METAL,l?22:11)
 if(!l)return
 q.disk(x,y,z+.008,r*.808,r*.808,iron,M.METAL,21)
 for(let i=0;i<12;i++){
  let a=TAU*i/12
  q.pipe([x,y,z+.016],[x+cos(a)*r*.837,y+sin(a)*r*.837,z+.016],r*.027,c,M.METAL,r*.026,4)
 }
 q.disk(x,y,z+.027,r*.316,r*.316,c,M.METAL,9)
}
function spin(q,l){
 // Flywheel axle and crankset are separate. Each caster, pedal, brake
 // knob, saddle rail and raised bar sits above the two steel feet.
 for(let z of [-.456,.401]){
  q.box(0,.062,z,.528,.059,.07,iron,M.METAL)
  for(let x of [-.212,.212])q.pole(x,z,.009,.041,.037,black,M.MATTE)
 }
 q.box(0,.111,0,.081,.069,.84,white,M.METAL)
 q.beam([0,.128,-.409],[0,.922,-.506],.082,.064,white,M.METAL)
 q.beam([0,.132,.362],[0,.912,-.465],.081,.069,white,M.METAL)
 q.beam([0,.124,-.047],[0,.806,.253],.077,.058,white,M.METAL)
 q.beam([0,.588,-.467],[0,.538,.124],.053,.063,white,M.METAL)
 q.beam([0,.739,.221],[0,.957,.303],.042,.038,chrome,M.METAL)
 q.beam([0,.827,-.495],[0,1.044,-.517],.038,.038,chrome,M.METAL)
 q.box(0,.959,.326,.174,.066,.173,black,M.FABRIC)
 q.box(0,.948,.198,.113,.058,.152,black,M.FABRIC)
 q.pipe([-.212,1.051,-.416],[.212,1.051,-.416],.022,iron,M.METAL)
 q.pipe([0,1.029,-.517],[0,1.047,-.416],.021,iron,M.METAL)
 q.pipe([-.053,.388,-.361],[.054,.388,-.361],.232,0x777671,M.METAL,.232,l===2?16:9)
 if(!l)return
 q.pole(0,-.117,.592,.087,.023,lemon,M.METAL)
 for(let s of [-1,1]){
  let side=s*P
  const t=q.sub(s*.058,-.361,-side)
  t.disk(0,.388,.007,.218,.218,iron,M.METAL,15)
  ring(t,0,.388,.011,.167,lemon,M.METAL,.014,14)
  t.disk(0,.388,.018,.079,.079,white,M.METAL,11)
  q.pipe([.207*s,1.053,-.416],[.207*s,1.101,-.611],.023,iron,M.METAL)
  q.pipe([.207*s,1.101,-.611],[.094*s,1.154,-.619],.024,iron,M.METAL)
  q.pipe([.048*s,.321,-.032],[.094*s,.321+s*.136,.082*s-.032],.016,chrome,M.METAL)
  q.box(.147*s,.321+s*.136,.082*s-.032,.108,.036,.116,black,M.METAL)
  q.pipe([.059*s,.981,-.414],[.053*s,1.074,-.535],.014,black,M.METAL)
 }
}
let bikes=[
 [.998,-1.239,1.341,.931,0,'kit'],[6.264,-1.116,1.247,.972,0,'plinth'],
 [1.031,-4.059,1.948,.699,-P,'rail'],[2.208,-5.618,3.317,.849,0,'arrival'],
 [1.741,-7.79,2.898,.584,0,'rental'],[3.624,-7.81,.867,.676,0,'cool'],
 [7.132,-4.16,4.181,.648,P,'lockers'],[6.786,-7.626,1.318,.578,0,'lockers'],
 [2.206,-8.222,4.441,.112,0,'studio'],[6.819,-8.222,1.644,.112,0,'studio'],
 [3.853,-18.684,6.507,.551,0,'mirror'],[3.827,-17.013,2.318,1.682,0,'rise']]
for(let i=0;i<4;i++)for(let j=0;j<6;j++)bikes.push([.874+j*.881+(j>=3?1.413:0)+(i%2)*.113,-9.973-i*1.562,.572,1.237,0,'bike'])
function soul(q,l,u){
 const {w,d}=u
 portal(q,l,u,7.942,white,M.EGGSHELL,0xaaa9a4,3.316,.286,1,.06,0,-.134,false,0)
 letters(q,w*.5,4.113,.108,5.798,.511,'SOULCYCLE',black,'Sans',788,3,false,.061)
 for(let x of [1.588,w-1.392])wheel(q,l,x,1.586,.025,.303)
 litShop(q,l,u,3.894,white,M.STUCCO,iron,0,15,chrome)
 q.box(w*.5,3.839,-13.629,w-.193,.168,10.728,mat,M.MATTE)
 for(let x of [.146,w-.147])q.box(x,1.923,-13.606,.044,3.847,10.797,iron,M.METAL)
 if(!l)return
 runway(q,l,.773,-.811,.773,-7.946,3.639,6,white)
 runway(q,l,6.397,-.829,6.397,-7.894,3.639,6,white)
 for(let i=0;i<3;i++){
  let x=2.873+i*1.289
  q.box(x,3.694,-4.119,.081,.066,6.884,0xfff7e7,M.GLOW)
 }
 spots(q,l,bikes,(p,w,d,k)=>{
  switch(k){
   case 'kit':form(p,l,iron,false,1);break
   case 'plinth':
    p.box(0,.211,0,w,.423,d,lemon,M.METAL)
    spin(p.sub(0,0,1.421,.424),l)
    break
   case 'plaque':break
   case 'rail':fineRail(p,l,w,[black,white,lemon,iron],2,iron);break
   case 'arrival':desk(p,l,w,d,white,M.STUCCO,chrome,'SOULCYCLE',ink);break
   case 'cool':cold(p,l,w,2.034,chrome,4,[0x92bace,0xc69637,white]);break
   case 'rental':
    p.box(0,1.274,-.268,w,2.547,.055,white,M.STUCCO)
    for(let i=0;i<6;i++){
     p.box(0,.168+.341*i,0,w,.038,d,chrome,M.METAL)
     for(let j=0;j<9;j++)shoe(p.sub((j-4)*.312,.015,-.162,.187+.341*i),i%2?black:iron,l,1.451,false)
    }
    sign(p,0,2.294,.046,1.982,.143,'FIND YOUR SOUL',black,'Sans',771,4)
    break
   case 'studio':
    p.box(0,1.949,0,w,3.895,d,white,M.STUCCO)
    p.box(0,1.917,-.068,w,3.834,.074,mat,M.FABRIC)
    break
   case 'lockers':{
    let n=Math.max(3,Math.floor(w/.371))
    p.box(0,1.114,0,w,2.227,d,iron,M.METAL)
    for(let i=0;i<4;i++)for(let j=0;j<n;j++){
     const s=p.sub((j+.5-n*.5)*w/n,d*.5+.049)
     s.box(0,.314+i*.544,0,w/n-.014,.523,.078,i===3&&j%3===0?lemon:white,M.METAL)
     s.box(w/n*.276,.339+i*.544,.047,.054,.086,.033,iron,M.METAL)
    }
    break
   }
   case 'mirror':mirror(p,l,w,2.931,chrome);break
   case 'bike':spin(p,l);break
   case 'rise':
    p.box(0,.122,0,w,.243,d,black,M.MATTE)
    spin(p.sub(0,0,pi,.248),l)
    for(let x of [-.938,.938])for(let i=0;i<6;i++){
     p.pole(x,.547-i*.255,.249,.14,.043,lemon,M.FABRIC)
     p.ball(x,.41,.547-i*.255,.022,glow,M.GLOW,.051,.023,6)
    }
    break
  }
 })
 q.box(5.177,3.302,-8.161,1.723,1.182,.197,white,M.STUCCO)
 sign(q,5.184,3.088,-8.039,1.357,.147,'STUDIO',black,'Sans',783,3)
 for(let x of [.194,w-.191])for(let y of [.188,2.644,3.214])q.box(x,y,-13.532,.051,.039,10.521,warm,M.GLOW)
 for(let z of [-9.019,-11.935,-14.801,-17.782]){
  q.box(w*.5,3.624,z,w-.338,.104,.121,black,M.METAL)
  for(let x of [.737,2.181,5.029,6.964])q.pole(x,z,3.474,.124,.049,orange,M.GLOW)
 }
}
export function cornerSport(plan){
 showrooms(plan,[
  [outer,outerknown,surfShop,[[1.927,-4.033,1.233,33],[4.719,-9.223,-.811,29],[2.629,-13.829,3.122,26],[2.162,-16.084,.283,25,blue]],M.STRIP_OAK,0xb99b6b],
  [cycle,soul,bikes,[[2.082,-6.658,.023,22,black],[1.821,-4.448,2.718,24],[5.722,-2.936,1.043,31],[5.614,-5.168,-.775,26],[3.91,-15.618,2.788,32]],M.TILE,0xc1bdb4,[[2.074,-2.522,3.992,1.121],[5.578,-2.614,3.969,1.092],[2.159,-6.391,3.928,.936],[5.806,-6.293,3.48,.901],[3.893,-10.336,5.03,.439],[3.747,-14.818,4.662,.44],[3.881,-17.256,3.943,.534]]]])
}
