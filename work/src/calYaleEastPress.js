// 2233. A narrow silver shelf runs above the run of aluminium
// display frames. The door and side lites carry a continuous cyan
// band across the windows, with the print shop legible above it.
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {room,entry,glazing,counter,tablet,tracklights} from './display.js'
import {span} from './willowApproachCraft.js'
import {ash,site,outline,apron} from './calAshPlan.js'
import {units,downpipe} from './calAshMasonry.js'
import {loading} from './calYaleEastFreight.js'
import {lot,row} from './calYaleLots.js'
import {envelope,outlineFace,sidewalkPanel} from './calYaleEastDetail.js'

const p=[-159.718,-154.745,-159.57,-143.76,-136.952,-143.592,
 -137.232,-153.374,-138.425,-153.483,-138.44,-154.856]
const F=ash(null),plate=apron(),at=outlineFace(F,p)
const wall=0xdbc2a0,paper=0xf9f4e4,alum=0xbdbbb3,black=0x2b2929,
 cyan=0x39a9d5,navy=0x232e55,blue=0x3975a2
plate.put(F,[-161.001,-154.627,-163.193,-143.708,-159.191,-143.52,-159.218,-154.81],.148,0xb3a99b,M.CONCRETE)
sidewalkPanel(plate,at,-5.412,5.418,-.112,.238,.159,0x90918c,M.TILE)
plate.slab(-163.24,-162.064,-151.855,-150.484,0x745536,M.SOIL,.155)
// West lip of the alley remains an unbroken access drive. The cars
// meet it perpendicular to the roadway, facing the back of the shop.
plate.put(F,[-139.79,-155.164,-140.033,-139.027,-129.53,-139.018,
 -129.886,-149.247,-128.039,-155.095],.146,0x645f5b,M.ROAD)
const behind=lot(row(-132.685,-151.644,.034,2.534,pi-.027,
 [0,[2,7],[6,0],[11,6]],5.16,false))

function machine(q,l,ink){
 q.box(0,.638,0,1.213,.954,.688,0xbababc,M.METAL,31)
 q.box(0,1.149,0,1.288,.176,.744,ink,M.METAL,31)
 q.box(-.188,1.384,-.142,.932,.187,.491,0xe1dcd2,M.METAL,31)
 if(l!==2)return
 for(let y of [.311,.564,.816]){
  q.box(.167,y,.368,.748,.217,.051,paper,M.METAL,31)
  q.box(.167,y+.049,.397,.307,.041,.014,black,M.MATTE)
 }
 q.box(.401,1.302,.297,.347,.188,.142,0x3e4949,M.METAL)
 q.front(.401,1.302,.374,.296,.151,0x879ca7,M.GLOW)
}
function workshop(q,l,w){
 room(q,w-.22,3.115,8.783,0xb3aca2,0x666568,paper,.156)
 if(!l)return
 for(let i=-1;i<2;i++){
  const x=i*3.036
  tracklights(q,x,-2.389,2.982,2.657,4,l,alum)
  q.box(x,3.061,-5.911,1.725,.064,.438,0xffebcd,M.GLOW)
  machine(q.sub(x*.82,-7.641),l,black)
 }
 const shop=q.sub(-1.387,-3.537)
 counter(shop,4.381,1.021,.802,0x626163,0xc7b498)
 tablet(shop,1.117,.064,1.021,l)
 for(let i=0;i<5;i++){
  const x=-1.801+i*.419
  shop.box(x,1.178,.058,.352,.275,.031,[cyan,0xc54c6e,0xffcf52,black,paper][i],M.MATTE)
  shop.box(x,1.061,.081,.369,.067,.026,alum,M.METAL)
 }
 machine(q.sub(3.921,-2.602,.137),l,navy)
}
function badge(q,l,x,y,z,w,h){
 q.disk(x,y,z,w/2,h/2,navy,M.METAL,19)
 if(!l)return
 sign(q,x,y+.01,z+.011,w*.91,h*.77,'pip',paper,'Sans',782,-2)
}
function logo(q,l){
 const x=-1.647
 q.box(x,3.758,.131,1.751,.706,.271,navy,M.METAL,31)
 q.box(x,3.791,.289,1.694,.246,.073,alum,M.METAL,61)
 if(!l)return
 for(let [z,c]of [[.349,black],[.386,blue]]){
  sign(q,x,3.766,z,1.676,.857,'PIP',c,'Sans',894,-1)
  sign(q,.823,3.779,z-.189,3.204,.491,'PRINTING',c,'Sans',874,3,false,true)
 }
}
function panels(q,l,s){
 const x=s*2.927
 glazing(q,x,4.609,.197,2.767,3,alum,l,.034,1.343,.059,.383)
 for(let j=-1;j<=1;j++){
  const b=x+j*1.537
  q.front(b,.781,.039,1.475,1.055,cyan,M.MATTE)
  if(!l)continue
  if(j===s){
   q.front(b,2.059,.053,1.395,.972,0x383537,M.MATTE)
   const goods=s<0?['Printing','Signs','Mailing']:['Design','Marketing','Graphics']
   for(let i=0;i<3;i++)
    sign(q,b,2.34-i*.237,.069,1.07,.148,goods[i],0xe4824d,'Narrow',527,3)
  }
 }
 badge(q,l,x,2.025,.093,1.301,.934)
 if(!l)return
 const label=x-s*.361
 sign(q,label,.776,.069,.884,.519,'We',paper,'Sans',809,0)
 sign(q,label+.809,.769,.067,.879,.522,'Do',navy,'Sans',816,1)
}
function shop(f,l){
 const q=envelope(f,p,4.651,wall),w=q.len
 q.box(0,3.691,-.184,w,1.947,.473,wall,M.STUCCO,61)
 q.box(0,4.658,.028,w+.026,.073,.261,0xded6c8,M.METAL,61)
 for(let s of [-1,1]){
  q.box((w/2-.111)*s,1.427,-.219,.323,2.852,.625,wall,M.STUCCO,31)
  panels(q,l,s)
 }
 q.box(0,2.816,.619,w+.011,.096,1.222,alum,M.METAL,63)
 q.box(0,2.759,1.237,w+.042,.145,.106,alum,M.METAL,63)
 if(l)for(let i=0;i<=26;i++)q.box(w*(i/26-.5),2.761,.612,.034,.047,1.177,0xd3ccc1,M.METAL,47)
 logo(q,l)
 entry(q,0,-.017,1.211,2.739,alum,l,'2233',false,2.437,.159,true)
 q.front(0,.778,.009,1.119,1.056,cyan,M.MATTE)
 if(l){
  q.front(0,1.913,.038,.902,.684,0x4a433b,M.MATTE)
  sign(q,0,2.043,.061,.634,.109,'PIP',paper)
  sign(q,0,1.884,.062,.686,.096,'PRINTING',paper)
  sign(q,0,1.738,.058,.694,.059,'PALO ALTO',paper)
 }
 workshop(q,l,w)
 const r=span(f,...p.slice(4,8))
 loading(f,r,l)
 for(let u of [-4.47,4.496])downpipe(r,l,u,4.631,.119)
 if(l)units(f,l,4.651,[[-138.36,-147.582,1.161,1.296,.739],[-138.869,-150.292,1.213,1.197,.671]])
 behind.mark(f,l)
}
function solid(f,g){
 outline(g,f,p)
 loading(f,span(f,...p.slice(4,8)),0,g)
 behind.block(g)
}
export const printing={...site(66558,shop,solid,plate),extra:behind.add}
