// Small takeout counter behind the glass at 456 Cambridge. d runs
// inward from the threshold. The old rear seating area is closed.
import {pi,M,cos,sin} from './palette.js'
import {glass,tablet} from './display.js'
import {wall} from './calAshPlan.js'
import {teaLights,teaRoom} from './calOxfordCambridgePlan.js'
import {teaSeats,cup} from './calOxfordCambridgeSeats.js'
import {teaCard,teaScreen,teaMenu} from './calOxfordCambridgePrint.js'
import {sign} from './atlas.js'

const tin=0xa8a39a,steel=0x777876,red=0xbd5743,oak=0xcb986b,wood=0x926038,
 panel=0x925b33,coffee=0x633629,iron=0x393434,white=0xf1e8d7,mint=0x667652,
 ivory=0xffedd1,clay=0xcd8b51,sea=0x596857,cream=0xf4ebd3,glassEdge=0xb4c0bc
const h=teaRoom.ceiling,depth=teaRoom.depth,w=teaRoom.half
function envelope(q,l){
 q.box(0,h+.064,-3.807,3.891,.128,7.686,0xefe2d1,M.STUCCO,32)
 q.front(0,2.088,-depth,3.781,4.002,0xcfbfa4,M.STUCCO)
 for(let s of [-1,1]){
  const r=q.sub(w*s,-depth/2,s*pi/2)
  r.front(0,2.023,0,depth+.021,4.066,s<0?0xb8b58d:0xd6c4aa,M.STUCCO)
  r.box(0,.246,.015,depth,.18,.034,wood,M.PLANK,15)
  r.box(0,3.919,.025,depth,.114,.05,wood,M.PLANK,15)
 }
 // Exposed rails between the high window and the ceiling downlights.
 for(let x of [-1.166,.874]){
  q.box(x,3.936,-3.799,.064,.124,7.61,iron,M.METAL)
 }
 for(let [x,d] of teaLights){
  const k=q.sub(x,-d)
  k.box(0,3.768,0,.048,.476,.039,0x796752,M.METAL,15)
  k.pole(0,0,3.561,.154,.188,white,M.METAL,.094,9)
  k.pole(0,0,3.523,.047,.177,0xffebbd,M.GLOW,.18,9)
 }
 if(!l)return
 for(let d of [1.387,3.293,5.199,7.105])
  q.box(0,4.011,-d,3.763,.11,.072,0xd1bd96,M.PLANK,47)
 q.box(0,3.691,-6.167,2.845,.071,.233,0xcac9b7,M.METAL)
 q.box(0,3.639,-6.167,2.767,.064,.129,0xfef4db,M.GLOW)
 // Left wall sign, its wood strip and the laminated takeaway sheets.
 const r=q.sub(-w,-2.187,-pi/2)
 r.box(0,2.373,.057,2.893,1.336,.117,coffee,M.PLANK,61)
 r.front(0,2.372,.121,2.794,1.219,0xffffff,M.LIT,teaMenu())
 r.box(0,1.421,.073,2.195,.033,.145,wood,M.PLANK,61)
 r.box(0,1.413,.142,2.197,.042,.038,panel,M.PLANK)
 if(l!==2)return
 for(let i=0;i<3;i++){
  const a=r.sub(.358*i-.39,.073,0,1.505)
  a.box(0,.035,.008,.299,.216,.031,white,M.MATTE)
  a.front(0,.042,.029,.282,.132,0xffffff,M.SIGN,teaMenu())
 }
}
function tabletOrder(q,l){
 const pillar=0xd4d5cb
 q.box(0,.205,0,.61,.088,.439,iron,M.METAL,31)
 q.box(0,.81,-.064,.231,1.156,.121,iron,M.METAL,15)
 q.box(0,1.599,0,.553,.842,.127,pillar,M.METAL)
 q.front(0,1.642,.066,.496,.673,iron,M.MATTE)
 if(!l)return
 q.front(0,1.643,.071,.468,.611,0xffffff,M.LIT,teaScreen())
 q.box(.351,1.448,-.038,.197,.054,.089,pillar,M.METAL,31)
 q.box(.391,1.422,.049,.154,.243,.078,iron,M.METAL)
 q.front(.391,1.492,.092,.113,.069,0x91cead,M.GLOW)
 q.box(.069,1.234,.091,.189,.067,.133,steel,M.METAL)
 q.front(.069,1.243,.16,.16,.016,iron,M.MATTE)
 sign(q,.001,2.335,.016,.632,.139,'ORDER HERE',cream,'Narrow',770,4)
 q.box(0,2.337,-.031,.734,.216,.078,sea,M.PLANK)
 q.box(0,2.096,-.054,.044,.288,.039,steel,M.METAL,15)
 if(l===2)for(let j=-1;j<=1;j++)for(let k=0;k<3;k++)
  q.front(.391+.03*j,1.417-.03*k,.091,.023,.021,k===2?mint:tin,M.METAL)
}
function bags(q,l){
 const r=q.sub(1.858,-2.209,pi/2)
 r.box(0,.948,.026,1.184,1.607,.053,wood,M.PLANK,15)
 for(let s of [-1,1])r.box(.584*s,.951,.127,.041,1.62,.26,oak,M.MAPLE,31)
 for(let k=0;k<5;k++)r.box(0,.258+.365*k,.139,1.162,.045,.292,oak,M.MAPLE,31)
 if(!l)return
 for(let j=0;j<4;j++)for(let i=0;i<5;i++){
  const c=[red,clay,mint,0xb2706b,0x962e42,0xb8a35a][(j+2*(i>2))%6]
  const t=r.sub((i-2)*.214,.191,.064*sin(i*13+j),.262+j*.365)
  t.box(0,.147,0,.178,.259,.109,c,M.VINYL,31)
  if(l===2){
   t.box(0,.278,0,.193,.032,.086,c,M.METAL)
   t.disk(0,.166,.056,.063,.049,cream,M.MATTE,9)
   t.front(0,.172,.061,.079,.016,coffee)
  }
 }
 r.front(0,2.539,.011,.776,1.145,0xffffff,M.SIGN,teaCard(1))
}
function base(q,l,width,d,top,material){
 q.box(0,.653,0,width-.04,.974,d-.041,material,M.PLANK,15)
 q.box(0,1.157,0,width,.073,d,top,M.STONE)
 q.box(0,.247,0,width-.015,.185,d-.031,coffee,M.METAL,15)
 if(!l)return
 q.box(0,1.053,d/2-.016,width-.011,.035,.032,oak,M.PLANK)
 if(l===2){
  const n=Math.round(width/.149)
  for(let i=1;i<n;i++)q.front(width*(i/n-.5),.691,d/2-.015,.01,.633,coffee,M.PLANK)
 }
}
function pickup(q,l){
 const t=q.sub(.024,-5.067)
 base(t,l,3.748,.732,cream,panel)
 const a=q.sub(1.297,-3.866,pi/2)
 base(a,l,1.644,.961,cream,panel)
 if(!l)return
 // A fixed glass guard leaves the pickup space and the till open.
 glass(t,.075,3.489,1.632,2.267,.134,.291)
 t.box(.076,2.269,.137,3.513,.031,.042,glassEdge,M.METAL)
 t.box(.077,1.633,.134,3.508,.024,.032,glassEdge,M.METAL)
 for(let x of [-1.648,-.362,1.806]){
  t.box(x,1.721,.144,.036,1.116,.039,glassEdge,M.METAL)
  t.box(x,1.214,.131,.102,.047,.141,tin,M.METAL,31)
 }
 for(let [x,c,label]of [[-.937,sea,'PICK UP'],[.491,coffee,'PAY HERE']]){
  t.box(x,.74,.379,.914,.32,.047,c,M.PLANK)
  sign(t,x,.749,.411,.831,.158,label,cream,'Narrow',776,6)
 }
 tablet(t,.314,.153,1.196,l)
 cup(t.sub(-1.117,.198,.113,1.196),l,0,false)
 cup(t.sub(-.873,.266,-.239,1.196),l,2,false)
 if(l===2){
  t.box(-1.019,1.198,.235,.462,.008,.172,0xc1af94,M.MATTE,31)
  t.box(.761,1.223,.194,.131,.062,.184,iron,M.METAL,31)
  t.flat(.761,1.256,.192,.097,.126,0x88b298,M.GLOW)
  // Wide paper sleeves in a clear, open bin at the far end.
  const pen=a.sub(.211,.195)
  pen.box(0,1.271,0,.163,.157,.134,tin,M.METAL)
  for(let i=0;i<6;i++){
   const x=(i%3-1)*.037,z=i<3?-.026:.025
   pen.pipe([x,1.324,z],[x*.893,1.526+.051*sin(4.76*i),z*1.39],.011,i%2?cream:mint,M.MATTE,.011,5)
  }
 }
}
function prep(q,l){
 const wall=q.sub(-.534,-7.193)
 base(wall,l,2.643,.684,tin,steel)
 const t=q.sub(1.325,-7.181)
 t.box(0,1.364,0,1.004,2.427,.79,steel,M.METAL,31)
 if(!l)return
 t.front(0,1.367,.398,.89,2.233,0xb1b4a9,M.METAL)
 t.box(-.383,1.33,.452,.042,.533,.059,iron,M.METAL)
 t.front(0,2.282,.405,.328,.084,iron,M.MATTE)
 wall.box(0,2.152,-.151,2.647,.068,.461,tin,M.METAL)
 for(let j=0;j<5;j++){
  const x=j*.436-1.008
  wall.pole(x,.017,1.194,.761,.176,tin,M.METAL,.171,9,'end')
  wall.pole(x,.017,1.919,.076,.182,iron,M.METAL,.18,9,'end')
  wall.box(x,1.322,.213,.059,.131,.16,iron,M.METAL)
  wall.box(x,1.423,.225,.044,.135,.041,red,M.METAL)
  wall.front(x,1.731,.199,.197,.202,mint,M.MATTE)
  if(l===2){
   sign(wall,x,1.734,.203,.169,.076,['BLACK','GREEN','OOLONG','JASMINE','THAI'][j],ivory,'Narrow',711)
   for(let i=0;i<2;i++){
    const x0=x-.084+i*.191
    wall.pole(x0,-.05,2.186,.323+.041*cos(i+j),.068,white,M.MATTE,.077,7,'end')
   }
  }
 }
 // Sealing machine at the end of the side counter, with a hanging
 // roll and a sliding cup plate under the head.
 const a=q.sub(1.306,-4.023,-.286)
 a.box(0,1.519,-.098,.436,.661,.249,red,M.METAL)
 a.box(0,1.698,.063,.461,.291,.438,clay,M.METAL)
 a.front(0,1.717,.285,.334,.166,iron,M.METAL)
 a.front(.018,1.729,.291,.163,.056,0xbddfa9,M.GLOW)
 a.box(0,1.219,.17,.326,.058,.324,tin,M.METAL)
 a.pole(0,.201,1.243,.051,.107,iron,M.METAL,.103,8,'end')
 for(let x of [-.14,.14]){
  a.pipe([x,1.774,.087],[x,2.114,-.134],.029,tin,M.METAL,.027,6)
  a.pipe([x,2.082,.027],[x,2.124,-.137],.026,tin,M.METAL,.028,6)
 }
 a.pipe([-.169,2.083,.063],[.169,2.083,.063],.138,ivory,M.METAL,.138,11)
 a.pipe([-.181,2.083,.063],[.181,2.083,.063],.045,panel,M.METAL,.045,9)
}
export function teaBar(q,l,g){
 teaSeats(q,l,g)
 const stand=q.sub(-1.399,-3.784,-.39)
 if(g){
  wall(g,q,-w,0,-w,-depth,.041)
  wall(g,q,w,.011,w,-depth,.041)
  wall(g,q,-w,-depth,w,-depth,.041)
  g.rect(stand,0,0,.643,.469,.041)
  g.rect(q,1.743,-2.218,.337,1.217,.036)
  g.rect(q,0,-5.074,3.753,.765,.049)
  g.rect(q,1.306,-3.883,.961,1.658,.041)
  return
 }
 envelope(q,l)
 tabletOrder(stand,l)
 bags(q,l)
 pickup(q,l)
 prep(q,l)
}
