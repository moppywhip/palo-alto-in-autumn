// Two deep display windows flank a pair of recessed doors. Behind the
// parapet a long barrel roof rises from the staggered service annexes.
import {M,pi,cos,sin,rng,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {glazing,entry,room,counter,tablet} from './display.js'
import {archBand} from './millwork.js'
import {site,apron,solids} from './calAshPlan.js'
import {shell,cap,service,shutter,units,downpipe,sash,ink,enamel,aluminum,cedar} from './calAshMasonry.js'
import {shelves,edgeLights,pendant} from './calAshShop.js'
import {spectacles} from './calAshOffices.js'
import {chair} from './calAshPatios.js'

const a=-124.191,b=-110.769,z=13.411,end=38.323,w=b-a
const ashlar=0xd2bea2,plaster=0xe4d9c7,bronze=0x554438,umber=0x654932
const gold=0xdbc087,navy=0x303548,dove=0xe7e5de,blue=0x43658c
const pad=apron()
pad.slab(a,b,13.021,14.583,0xab9a86,M.TRAVERTINE,.157)
// Passage to the rear parking between the bookshop and Hairshaper's.
pad.slab(-111.016,-107.891,13.318,40.827,0xa79986,M.CONCRETE,.143)
pad.slab(-124.493,-110.739,38.295,44.432,0xa59887,M.CONCRETE,.148)
function facadeSign(q,l){
 q.box(0,4.836,-.171,w,2.411,.341,plaster,M.STUCCO,61)
 cap(q,w+.029,6.092,.387,0xd8cebb,.077,-.149)
 q.box(0,3.449,.466,w-.039,.249,1.296,0x443530,M.METAL,61)
 q.box(0,3.571,1.116,w+.004,.151,.109,0x655547,M.METAL,61)
 q.box(0,3.675,.024,w+.016,.154,.188,0x8c806f,M.METAL,29)
 for(let x of [-6.351,-.021,6.333]){
  q.box(x,1.718,.012,.589,3.417,.405,ashlar,M.SPLITFACE,13)
  q.box(x,3.193,.167,.741,.288,.763,0xc6ac8c,M.SPLITFACE,13)
  if(l)q.beam([x,2.941,.242],[x,3.34,1.042],.087,.186,bronze,M.METAL)
 }
 if(!l)return
 const v=q.sub(-3.181,.027)
 archBand(v,0,4.967,0,4.674,.531,.102,0x5b7eb7,M.METAL,l,21)
 sign(v,0,4.858,.037,4.577,.367,'Christian Science Reading Room',navy,'Sans',650,1,false,true)
 sign(v,0,4.501,.037,3.778,.217,'A SPIRITUAL RESOURCE CENTER',sash,'Sans',570,4,false,true)
 const t=q.sub(1.067,.057)
 t.box(0,4.967,0,.951,1.476,.123,0x2c2b2c,M.METAL,31)
 for(let [i,label]of ['PALO','ALTO','eye','WORKS'].entries())
  sign(t,0,5.477-i*.338,.07,.898,.327,label,dove,'Sans',i===2?430:610,i===3?7:1,false,true)
}
function book(q,x,y,z,w,h,c,a,word=''){
 const v=q.sub(x,z,a,y)
 v.box(0,h/2,0,w,h,.045,c,M.MATTE,31)
 v.box(0,h-.007,.006,w-.017,.012,.022,0xf8eddb,M.MATTE,31)
 if(word)sign(v,0,h*.642,.026,w*.883,h*.142,word,enamel,'Serif',700,2)
 else v.front(0,h*.697,.026,w*.688,h*.063,0xf3ddab)
 v.front(0,h*.399,.026,w*.432,.011,0xdac89c)
}
function reading(q,l){
 room(q,6.243,3.412,8.553,0xb59869,0xa49274,0xe7dccc)
 const shelvesBack=q.sub(.021,-8.251)
 shelves(shelvesBack,l,3.939,2.226,5,'book',459)
 shelves(q.sub(-3.026,-4.187,-pi/2),l,2.668,1.871,4,'book',4592)
 const table=q.sub(.293,-4.261,.113)
 table.box(0,.893,0,2.483,.072,1.103,0xb08050,M.PLANK,31)
 for(let s of [-1,1])for(let t of [-1,1]){
  table.box(1.083*s,.497,.401*t,.074,.769,.085,umber,M.PLANK,15)
  chair(table.sub(s*.632,.862*t,t>0?pi:0,.16),1,0x62634a,'weave')
  const p=table.sub(.576*s,.222*t,s*.173)
  p.box(0,.942,0,.214,.036,.241,0x79523e,M.PLANK,31)
  p.box(.217,.941,0,.203,.034,.236,0xd6cbac,M.MATTE,31)
 }
 pendant(table,0,.034,3.397,2.179,0xc79f57,.323)
 // The information screen and open books are just behind the glass.
 const display=q.sub(-.696,-.596)
 counter(display,4.342,.979,.628,umber,gold)
 const screen=display.sub(-1.356,.057,-.067)
 screen.box(0,1.616,0,1.321,.717,.093,0x353237,M.METAL,29)
 screen.box(0,1.147,0,.129,.309,.081,sash,M.METAL,31)
 screen.front(0,1.616,.054,1.267,.673,0x8badd4,M.GLOW)
 const uv=pic('Cal Ave reading display',189,89,(g,W,H)=>{
  for(let i=0;i<7;i++){
   g.fillStyle=['#bccddd','#c2d3e3','#afc9e1','#9ab8d8','#90adcd','#8fa3c1','#7a95b5'][i]
   g.fillRect(0,i*13,W,14)
  }
  textFit(g,'Reading Room',W/2,43,141,15,'Serif',620,'#f6f1e8')
 })
 screen.front(0,1.616,.057,1.267,.673,0xffffff,M.SIGN,uv)
 if(l===2){
  const R=rng(4593)
  for(let i=0;i<13;i++)book(display,-1.943+i*.325,1.003,.238+R.b(-.097,.046),.246,R.b(.263,.421),
   R.pick([0xb69563,0x405a7f,0x8b4745,0x53644c,0x694238,0x36595c]),R.b(-.141,.227),i%4===0?'Bible':'')
  // The brass book rest holds the pages on a shallow vee.
  const p=display.sub(.104,-.028,.155,.994)
  for(let s of [-1,1]){
   p.beam([0,.394,.227],[s*.347,.417,.179],.034,.421,bronze,M.METAL)
   p.box(.157*s,.457,.179,.312,.043,.393,enamel,M.MATTE,31)
  }
  p.pole(0,.171,0,.406,.027,gold,M.METAL,.029,6,false)
 }
 edgeLights(q,l,-.758,-.496,3.314,4.351,5)
}
function optics(q,l){
 room(q,6.117,3.483,7.914,0xcaa87e,0xb6a48b,0xe2d8bc)
 const front=q.sub(.771,-.706)
 counter(front,4.327,.991,.773,0x664334,0xb89066)
 for(let i=0;i<3;i++){
  const u=front.sub((i-1)*1.403,.051,(1-i)*.21)
  u.box(0,1.135,-.169,.133,.357,.08,aluminum,M.CHROME,31)
  spectacles(u,l,i%2?.014:-.014,1.481,-.041,1.141)
 }
 const desk=q.sub(.438,-4.276,.379)
 counter(desk,2.431,.964,1.013,0x74513e,0xd2ab79)
 tablet(desk,-.731,.113,.996,l)
 for(let x of [-.549,.417])chair(desk.sub(x,.908,pi,.16),1,0x7b4b41,'weave')
 q.box(0,1.472,-7.709,3.284,1.681,.101,bronze,M.PLANK,31)
 for(let i of [-1,1])for(let y of [1.134,1.877])spectacles(q,l,i*.759,y,-7.511,1.409)
 const right=q.sub(2.951,-3.884,pi/2)
 right.box(0,1.449,.011,1.378,2.113,.089,0x835d41,M.PLANK,31)
 right.front(0,1.449,.061,1.304,2.013,0xd8d2c4,M.MIRROR)
 for(let x of [-1.697,-.076,1.627])pendant(q,x,-2.117,3.418,2.101,0xd1a458)
 edgeLights(q,l,.589,-.336,3.347,4.689,4)
 // The green outlined spectacles in the right-hand pane.
 for(let x of [2.097,2.546])q.ring(x,2.353,-.116,.179,.132,.023,0x70f27e,M.GLOW,14,0,2*pi)
 q.front(2.319,2.366,-.113,.137,.029,0x70f27e,M.GLOW)
}
function windows(q,l,s){
 const p=q.sub(s*3.202,0),x=.631*s
 p.box(x,.488,.019,4.521,.978,.31,ashlar,M.SPLITFACE,13)
 p.box(x,.953,.069,4.562,.081,.421,0xd6c09d,M.TRAVERTINE,29)
 const u=-s*2.251
 p.box(u,.096,-.493,1.355,.153,1.245,0xb4a083,M.TRAVERTINE,17)
 for(let d of [-1,1])p.box(u+.641*d,1.719,-.42,.112,3.321,.919,bronze,M.METAL,13)
 if(!l){
  p.front(x,2.156,-.041,4.489,2.434,0x454446,M.GLASS)
  p.front(u,1.75,-.851,1.319,3.333,0x333d3b,M.GLASS)
  return
 }
 glazing(p,x,4.504,.967,3.367,3,bronze,l,-.058,2.804,.052,.423)
 entry(p,u,-.864,1.138,3.382,bronze,l,s>0?'461':'459',false,2.438,.165)
 p.box(u,3.339,-.292,1.246,.089,1.613,bronze,M.METAL,47)
 p.box(u,3.278,.209,.244,.036,.149,0xffdc94,M.GLOW,47)
 if(s>0)optics(p.sub(0,-.153),l)
 else reading(p.sub(0,-.153),l)
}
function roof(f,l){
 const q=shell(f,a,b,z,end,5.289,plaster,M.STUCCO,0)
 facadeSign(q,l)
 for(let s of [-1,1])windows(q,l,s)
 const depth=end-z,n=l===2?14:6
 const p=(i,d)=>q.p(w*.5*sin((i/n-.5)*pi),5.274+1.119*cos((i/n-.5)*pi),-d)
 for(let i=0;i<n;i++){
  q.b.quad(p(i,.289),p(i+1,.289),p(i+1,depth),p(i,depth),0xb2a99b,M.ROOF)
  q.b.tri(q.p(0,5.274,-depth),p(i,depth),p(i+1,depth),plaster,M.STUCCO)
  q.b.tri(q.p(0,5.274,-.288),p(i+1,.288),p(i,.288),plaster,M.STUCCO)
 }
 const rear=f.sub(-117.466,end)
 rear.box(-5.192,1.694,2.925,3.479,3.318,5.993,0xcbb299,M.STUCCO,31)
 rear.box(-2.218,2.638,.987,2.641,5.204,2.113,0xd0beab,M.STUCCO,31)
 if(!l)return
 const side=f.sub(b,0,-pi/2)
 side.box(-25.834,.491,.028,24.512,.739,.075,0xbfb098,M.STUCCO,13)
 for(let x of [-37.667,-16.235])downpipe(side,l,x,5.219,.103)
 service(side,l,-34.148,.057,0xae9d86)
 shutter(side,l,-31.572,2.979,.028,1.41,.617,0x987e5f)
 service(rear,l,3.417,.052)
 shutter(rear,l,.367,2.829,.061,1.678,.796,0x807563)
 service(rear,l,-5.069,5.956,0x947e69)
 units(f,l,6.447,[[-118.849,27.709,2.057,3.633,1.427],[-116.063,25.467,2.011,3.361,1.539]])
}
function walls(f,g){
 solids(g,f,[[a,b,z,end],[-124.315,-120.924,38.032,44.311],[-120.947,-118.337,38.222,40.407]])
}
export const readingRoom=site(59725,roof,walls,pad)
