// 439/441 Emerson. The stair door at the Barker is its own narrow bay
// between the gelateria and the awning of the old restaurant.
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {archBand,iron,paper,shade,reveal} from './millwork.js'
import {room,entry,glazing} from './display.js'
import {chair} from './props.js'

const tile=0xa64532,nut=0x754930,brass=0xb88b52,cream=0xe4d7bb,bronze=0x573d2d
export function barker(q,l){
 let stair=reveal(q,-1.222,1.521,.153,3.423,.667,cream)
 entry(stair,0,.029,1.441,3.216,bronze,l,439,false,2.489,.154)
 stair.box(0,.562,.075,1.355,.671,.101,nut,M.PLANK)
 stair.front(0,.583,.131,1.144,.461,0x5c3b28,M.PLANK)
 stair.front(0,.571,.134,1.054,.381,0x785339,M.PLANK)
 stair.box(0,3.258,.018,1.525,.211,.191,cream,M.STUCCO)
 // Hall visible only through the exterior door.
 room(stair,1.732,3.024,5.61,0xd4c29e,0x785645,0xddccae,.161,.042)
 if(l){
  stair.box(-.547,1.366,.14,.168,.371,.069,0xb0aba4,M.METAL)
  stair.front(-.547,1.423,.176,.117,.168,iron)
  for(let i=0;i<4;i++)for(let j=0;j<3;j++)stair.disk(-.582+j*.034,1.329-i*.03,.18,.01,.01,brass,M.CHROME,6)
  stair.box(0,2.921,-1.013,.304,.067,.301,0xffe4b5,M.GLOW)
  let mail=stair.sub(-.806,-1.301,-pi/2)
  mail.box(0,1.306,0,1.238,.978,.119,bronze,M.METAL)
  for(let j=0;j<6;j++)for(let i=0;i<6;i++){
   let x=(i-2.5)*.198,y=1.302+(j-2.5)*.154
   mail.front(x,y,.063,.185,.141,0x976b39,M.METAL)
   mail.front(x,y+.032,.067,.09,.017,0xede0c5)
   mail.disk(x+.059,y-.038,.071,.011,.011,brass,M.CHROME,6)
  }
  for(let i=0;i<11;i++)stair.box(.072,.231+i*.172,-2.101-i*.304,1.366,.18,.309,0x78644d,M.PLANK)
  stair.pipe([.767,1.107,-1.864],[.767,2.933,-5.063],.039,nut,M.PLANK)
 }
 q.box(-1.216,3.527,-.005,1.586,.428,.222,0xdecfb1,M.STONE)
 sign(q,-1.216,3.536,.112,1.376,.211,'BARKER',bronze,'Fraunces',610,15)
 q.box(-1.237,3.806,.081,1.722,.087,.382,0xd2c2a9,M.STONE)
 // Shallow segmental ornament in the middle of the parapet.
 q.box(0,9.723,.017,3.013,.573,.131,0xd4c6ab,M.STONE)
 archBand(q,0,9.688,.152,3.369,.37,.092,0xe3d8bd,M.STONE,l,20)
 q.box(0,9.513,.139,3.563,.082,.147,cream,M.STONE)
 if(l)for(let x of [-1.273,-.852,-.431,0,.431,.852,1.273]){
  let h=.339-.128*x*x
  q.box(x,9.579+h*.5,.112,.269,h,.064,0xe6dcc8,M.STUCCO)
 }
 formerPizzeria(q.sub(3.541,0),l)
}
function formerPizzeria(f,l){
 // The red square tiles stop at the returns. The existing lease flyer
 // shows booth seating and a mezzanine. No current tenant was confirmed.
 const w=7.381,gap=2.329,bay=(w-gap)/2
 const c=0x492f2c,oak=0x855039
 room(f,w+.099,3.042,11.649,0xb18b6d,0x826051,0xae926f,.164,.111)
 const e=reveal(f,0,gap,.159,3.103,.311,0x562e28,M.METAL,.01)
 entry(e,0,.015,gap-.105,3.081,iron,l,441,true,2.509,.166,true)
 f.box(0,3.167,-.099,w,.244,.187,iron,M.METAL)
 for(let s of [-1,1]){
  let x=s*(gap+bay)/2
  f.box(x,.421,-.049,bay,.584,.266,tile,M.TILE)
  f.box(x,.693,-.018,bay-.004,.061,.297,0x904534,M.STONE)
  glazing(f,x,bay-.032,.741,3.092,2,iron,l,-.045,2.602,.067,.61)
  if(!l)continue
  for(let i=0;i<=13;i++)f.front(x+(i/13-.5)*bay,.411,.089,.011,.501,0x70302c)
  for(let j=0;j<3;j++)f.front(x,.174+j*.183,.091,bay-.019,.009,0x723633)
  let q=f.sub(s*2.793,-.112,0,.164)
  for(let i=0;i<5;i++){
   let p=q.sub(0,-1.036-1.817*i)
   p.box(0,.251,0,1.327,.482,.501,c,M.PLANK)
   p.box(0,.478,0,1.353,.088,.526,0x863b30,M.FABRIC)
   p.box(0,.744,-.167,1.361,.797,.239,c,M.PLANK)
   p.box(0,.801,-.064,1.328,.591,.121,0x823c32,M.FABRIC)
   if(i===0)continue
   p.box(0,.766,.922,1.293,.073,.768,oak,M.PLANK)
   p.box(0,.391,.922,.173,.71,.226,iron,M.METAL)
   let L=p.sub(-s*1.617,.543)
   chair(L,l,c,oak)
   chair(L.sub(0,.523,.17),l,c,oak)
   p.pole(0,.921,2.179,.722,.008,iron,M.METAL,.008,6)
   p.pole(0,.921,2.072,.215,.226,0xad7d5a,M.METAL,.065,10)
  }
 }
 shade(f,0,3.637,w+.053,.057,1.174,0x222229,l,'','Narrow',0,.405,.235)
 if(l)for(let s of [-1,1]){
  const x=s*2.313
  f.pipe([x,3.825,.03],[x,3.967,1.05],.023,iron,M.METAL)
  f.pipe([x,3.967,1.05],[x,3.798,1.231],.027,iron,M.METAL,.058,7)
  f.pole(x,1.241,3.696,.132,.16,iron,M.METAL,.05,10)
 }
 f.front(0,1.592,-11.742,w-.023,2.812,0x4c3930,M.PLANK)
 for(let j=0;j<9;j++)f.box(0,2.956,-1.234*j-.352,w,.131,.089,0x5f4b41,M.PLANK)
 if(l){
  const p=f.sub(-1.701,.002,.022)
  p.box(0,1.625,0,.279,.361,.014,paper,M.FABRIC)
  for(let i=0;i<17;i++)p.front(-.009,1.755-i*.016,.01,.197-(i%5)*.018,.003,0x594c43)
 }
}
