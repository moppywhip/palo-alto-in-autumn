// Street-facing displays. Dimensions are relative to the interior floor.
import {M,pi,TAU,abs,max,min,round,tint,rng,blend} from './palette.js'
import {printView} from './peninsulaPrints.js'
import {rowStock} from './greenRow.js'
import {sign,pic,textFit} from './atlas.js'
import {tracklights,counter,tablet,displayCase,glass} from './display.js'
import {pharmacyGoods} from './villagePharmacy.js'
import {menu} from './villageMenus.js'
import {chair} from './props.js'
import {stock} from './mercantile.js'
import {pots} from './garden.js'
const paper=0xf3eee4,copper=0xbc8750,chalk=0xfff4d8,bronze=0x584a3d,silver=0xa7a399,walnut=0x6e4c33,
 iron=0x34312e,brass=0xcb9e4e,sage=0x658c77,crimson=0xbe3628,butter=0xdca366,navy=0x223441
const swatches=[0xa95828,0xb5c8ac,0xdcbc99,0x5e393c,0x473637,0x597786,0xeab65d,0xe3d4c0,0xa95949,0xc58d7b]
export const clothing=['stripe','silk','coat','knit','swim','gym','stanford','tennis']
const dining=['poke','box','cookie','taco','cake','howie','gotts','huhu','peet','juice','douce','boba','bagel','penny','swiss','wild','bread','tapas','horse','roast','sushi','bowl','chicken','oren']
const boutiques=['beauty','fragrance','glam','optical','spa','barber','hair']
const paperGoods=['books','gift','cards']
export function shopArt(scene){
 if(clothing.includes(scene))return 55
 if(paperGoods.includes(scene))return 52
 if(boutiques.includes(scene))return 56
 if(['cvs','parcel','bank','home','linen','bath','kitchen','frame','bag'].includes(scene))return 56
 if(['box','sushi','huhu','poke','roast'].includes(scene))return 57
 if(['penny','boba','juice','bowl'].includes(scene))return 54
 if(['bagel','cookie','cake','swiss','bread','douce'].includes(scene))return 51
 if(['peet','horse','tapas','wild'].includes(scene))return 50
 return 53
}
export function pendant(q,x,z,h,r,c,l){
 q.pole(x,z,h,2.744-h,.008,bronze,M.METAL,.009,5)
 q.pole(x,z,h-.125,.146,r,c,M.METAL,.074,12)
 q.pole(x,z,h-.152,.032,r*.812,0xffd295,M.GLOW,r*.932,10)
 if(l===2)q.ball(x,h-.146,z,.067,0xffdcaa,M.GLOW,.093,.067,6)
}
function garment(q,x,z,y,c,long,l,athletic=false){
 let f=q.sub(x,z),L=long?.917:.634
 f.box(0,y-L*.5,0,.381,L,.122,c,M.FABRIC)
 for(let s of [-1,1]){
  f.beam([s*.165,y-.055,0],[s*.26,y-(athletic?.222:.515),0],.146,.133,tint(c,.96),M.FABRIC)
  if(l===2){
   f.beam([s*.174,y-.013,.05],[s*.056,y+.023,.063],.035,.044,tint(c,1.138),M.FABRIC)
   f.pipe([s*.15,y+.026,0],[0,y+.139,0],.014,walnut,M.PLANK,.01,5)
  }
 }
 if(l===2){
  f.box(0,y-L+.033,.048,.391,.044,.046,tint(c,.87),M.FABRIC)
  f.pole(0,0,y+.12,.116,.008,iron,M.METAL,.009,4)
  if(!athletic)f.front(.033,y-L/2,.065,.016,L-.066,tint(c,.746))
 }
}
export function rack(q,v,w,r,l){
 const dark=v.scene==='gym',colors=v.scene==='stanford'?[crimson,paper,0x9b241a,0x454341]:dark?[0x383b44,0x726878,0x302e36]:swatches
 let color=v.scene==='knit'||v.scene==='silk'?brass:iron
 const s=min(w,.728)
 for(let j of [-1,1]){
  const x=(w/2-.078)*j
  q.box(x,.049,0,.053,.047,s,color,M.METAL)
  q.pole(x,0,.035,1.685,.018,color,M.METAL,.018,5)
 }
 q.pipe([-w*.5,1.72,0],[w*.5,1.72,0],.021,color,M.METAL)
 for(let i=0;i<round(w/.161);i++){
  const c=colors[(round(r()*2)+Math.floor(i/3))%colors.length]
  garment(q.sub((i+.5)*w/round(w/.161)-w/2,0,1.34),0,0,1.511,c,!dark&&i%3,l,dark)
 }
}
export function dress(q,v,r,l){
 let color=r.pick(swatches),c=v.scene==='stanford'?0x9e1927:v.scene==='gym'?0x373a45:color
 q.pole(0,0,.008,.041,.24,0x907451,M.METAL,.251,11)
 q.pole(0,0,.041,1.151,.018,brass,M.METAL,.021,5)
 q.pole(0,0,.743,.469,.197,c,M.FABRIC,.136,10)
 q.pole(0,0,1.208,.34,.134,c,M.FABRIC,.218,10)
 q.ball(0,1.521,0,.23,c,M.FABRIC,.086,.154,8)
 q.pole(0,0,1.558,.15,.072,0xccad8d,M.PLANK,.069,8)
 for(let s of [-1,1])q.beam([s*.168,1.511,0],[s*.274,1.252,.022],.164,.211,c,M.FABRIC)
 if(v.scene==='stanford')sign(q,0,1.444,.21,.194,.087,'STANFORD',paper,'Narrow',750,1)
 if(v.scene==='stripe')for(let j=0;j<5;j++)q.pole(0,0,1.229+j*.049,.021,.146+j*.012,paper,M.FABRIC,.152+j*.012,10)
 if(v.scene==='silk')q.pole(0,0,.318,.793,.317,c,M.FABRIC,.17,11)
 if(l===2){
  q.pole(0,0,1.706,.039,.064,brass,M.METAL,.07,8)
  q.ring(0,1.605,.213,.107,.105,.015,brass,M.METAL,14,pi,TAU)
 }
}
const covers=[
 ['CALIFORNIA','A FIELD GUIDE',0xb85836],['Under the Oaks','STORIES',0x496a45],['OUT WEST','MAPS & TRAILS',0x41607b],
 ['Palo Alto','A PHOTO HISTORY',0x966741],['COOKBOOK','THE BAY',0xab3035],['THE PACIFIC','ESSAYS',0x275754],['A Walk','POEMS',0x7a5165]
]
function book(q,x,y,z,idx){
 const [name,sub,c]=covers[idx%covers.length]
 q.box(x,y+.132,z,.189,.264,.041,c,M.MATTE,31)
 q.front(x,y+.132,z+.021,.187,.262,paper,M.SIGN,pic('village-book'+idx%covers.length,73,98,(g,w,h)=>{
  g.fillStyle=['#ac472e','#324e35','#294869','#8d6038','#ad3137','#265157','#6f4260'][idx%covers.length]
  g.fillRect(0,0,w,h)
  textFit(g,name,w/2,25,w*.865,28,'Fraunces',600,'#fff6e1',0)
  textFit(g,sub,w/2,84,w*.848,13,'Sans',500,'#ffe5ba',3)
  g.fillStyle='#ebba66';g.beginPath();g.arc(48,50,12,0,TAU);g.fill()
  g.fillStyle='#f8e1b1';g.beginPath();g.moveTo(5,69);g.lineTo(24,40);g.lineTo(48,69);g.fill()
 }))
}
export function bookcase(q,w,l,r=rng(q.x)){
 const oak=0x925a34,W=w-.09
 q.box(0,1.076,0,w,2.152,.076,0x664933,M.PLANK,31)
 for(let j=0;j<=6;j++)q.box(0,.081+j*.34,.181,w,.044,.409,oak,M.PLANK,31)
 for(let s of [-1,1])q.box(s*W/2,1.089,.16,.055,2.066,.391,oak,M.PLANK)
 for(let j=0;j<6;j++){
  let x=-W/2+.062,y=.106+j*.34
  while(x<W/2-.17){
   const t=l===2?r.b(.044,.099):.212
   if(l===2&&r()<.126&&x<W/2-.312){
    book(q,x+.107,y,.346,Math.floor(r()*7));x+=.221
   }else{
    let c=r.pick([...swatches,crimson,navy,paper]),h=r.b(.216,.299)
    q.box(x+t*.5,y+h*.5,.221,t-.003,h,.241,c,M.MATTE,31)
    if(l===2&&r()>.27)q.front(x+t*.5,y+.141,.342,t*.59,.098,r()<.5?paper:iron,M.MATTE)
    x+=t
   }
  }
 }
}
function glints(q,scene,w,l,r){
 let frame=scene==='optical',N=frame?round(w/.248):round(w/.144)
 const warm=scene==='fragrance'?iron:0xdbb789
 q.box(0,1.23,0,w,1.78,.072,scene==='fragrance'?0x3e312c:0xf3e7de,M.PLANK)
 for(let j=0;j<5;j++){
  const y=.414+j*.337
  q.box(0,y,.153,w,.037,.31,warm,M.PLANK)
  q.box(0,y+.263,.11,w-.107,.019,.035,0xffe1b2,M.GLOW)
  for(let i=0;i<N;i++){
   let x=((i+.5)/N-.5)*w
   if(frame){
    const c=r.pick([0x32271d,iron,walnut,brass])
    for(let s of [-1,1]){
     q.disk(x+s*.046,y+.112,.214,.038,.03,c,M.METAL,9)
     q.disk(x+s*.046,y+.112,.215,.032,.026,r()<.3?silver:0x4c595c,M.GLASS,9)
    }
    q.box(x,y+.118,.212,.043,.011,.019,c,M.METAL,31)
   }else{
    const h=r.b(.086,.199)
    q.box(x,y+h/2+.023,.178,.098,h,.081,r.pick([0xdad1ba,0x945729,0xa4949d,0xf8ede4,navy]),M.MATTE,31)
    if(l===2){
     q.box(x,y+h+.044,.178,.042,.046,.042,r()<.5?brass:iron,M.METAL)
     q.front(x,y+h/2+.023,.221,.071,h*.69,paper)
    }
   }
  }
 }
}
export function tableLamp(q,y,l){
 q.pole(0,0,y,.068,.116,brass,M.METAL,.071,9)
 q.pole(0,0,y+.057,.275,.024,brass,M.METAL,.023,7)
 q.pole(0,0,y+.318,.232,.21,0xffe6b9,M.FABRIC,.146,12)
 q.pole(0,0,y+.31,.012,.196,0xffc683,M.GLOW,.196,10)
}
export function shopHome(q,v,w,r,l){
 if(v.scene==='bath'){
  q.box(0,.409,0,w,.816,.597,0x75604a,M.PLANK)
  q.box(0,.832,0,w+.057,.071,.633,paper,M.TRAVERTINE)
  q.pole(0,0,.85,.148,.18,paper,M.STONE,.244,16)
  q.pipe([0,.87,-.203],[0,1.174,-.203],.034,brass,M.CHROME)
  q.pipe([0,1.174,-.203],[0,1.148,-.011],.022,brass,M.CHROME)
  q.disk(0,1.831,-.267,.456,.51,0x9e9275,M.METAL)
  q.disk(0,1.831,-.259,.429,.484,0x9caba6,M.GLASS)
 }else if(v.scene==='frame'){
  for(let j=0;j<4;j++)for(let i=0;i<2;i++){
   const f=q.sub((i-.5)*w*.49,0)
   f.box(0,.52+j*.465,0,w*.438,.413,.041,walnut,M.PLANK,31)
   f.front(0,.52+j*.465,.021,w*.422,.38,paper)
   f.front(0,.52+j*.465,.024,w*.334,.314,0xfef5e2,M.SIGN,printView(2*j+i))
  }
 }else{
  const c=r.pick([0xe6dbcc,0xc2ba9d,0xe5ceaf,0xaec2b8])
  q.box(0,.326,0,w-.22,.39,.833,c,M.FABRIC)
  q.box(0,.691,-.33,w-.16,.608,.238,tint(c,.919),M.FABRIC)
  for(let s of [-1,1]){
   q.box((w*.5-.111)*s,.474,0,.192,.557,.859,c,M.FABRIC)
   q.box((w*.5-.187)*s,.103,0,.076,.206,.066,woodColor,M.PLANK)
   q.sub(w*.189*s,-.066,s*.187).box(0,.752,0,.418,.45,.176,r.pick(swatches),M.FABRIC)
  }
  q.box(0,.537,.071,w-.397,.14,.641,tint(c,1.067),M.FABRIC)
 }
}
const woodColor=0x885832


const deli=['cookie','cake','bagel','douce','swiss','bread','penny']
const coffee=['peet','juice','boba','penny','bowl']
// Add real trays, glazed cases and bistro seating in the first few metres
// of the window. The very back of the room opens onto a parallax image.
function sandwich(f,x,z,y,i,scene,l){
 const cup=scene==='cake'||scene==='douce'&&i%3===1
 const color=scene==='swiss'?0x673a27:scene==='penny'?swatches[i%6]:i%4===2?0x97572b:0xd99747
 if(scene==='bagel'){
  f.pole(x,z,y,.041,.083,color,M.PLANK,.064,8)
  f.pole(x,z,y+.041,.004,.017,walnut,M.PLANK,.013,7)
 }else if(cup){
  f.pole(x,z,y,.075,.052,color,M.MATTE,.073,8)
  f.ball(x,y+.079,z,.072,i%2?0xf3b9b8:chalk,M.MATTE,.044,.072,6)
  if(l===2)f.ball(x+.01,y+.117,z,.016,crimson,M.MATTE,.022,.016,5)
 }else if(scene==='bread'||scene==='douce')f.ball(x,y+.047,z,.103,color,M.PLANK,.058,.071,7)
 else{
  let h=scene==='swiss'?.066:.029
  f.pole(x,z,y,h,.074,color,M.MATTE,.071,8)
  if(l===2)for(let j of [-1,1])f.ball(x+j*.027,y+h,z+j*.018,.011,0x4c2d25,M.MATTE,.007,.011,5)
 }
}
export function bakery(f,w,scene,l){
 const shelf=.864,h=.652
 counter(f,w,shelf,.735,scene==='douce'?0x8b6d51:paper,tint(paper,.845),M.PLANK,0)
 displayCase(f,0,0,w-.016,h,.702,shelf,l,bronze)
 glass(f,0,w-.041,shelf+.023,shelf+h-.012,.352,.154)
 for(let j=0;j<2;j++){
  const y=shelf+.028+j*(h*.45)
  f.box(0,y,0,w-.085,.017,.542,silver,M.METAL)
  if(l===2){
   const n=round((w-.14)/.248)
   for(let i=0;i<n;i++)for(let k=0;k<2;k++)
    sandwich(f,((i+.5)/n-.5)*(w-.144),k*.233-.11,y+.012,i+j,scene,l)
   for(let i=0;i<3;i++)f.box(w*(i-1)*.268,y+.026,.285,.137,.067,.016,chalk,M.MATTE)
  }
 }
}
function coffeeMachine(f,l){
 f.box(0,1.241,0,.693,.407,.459,silver,M.CHROME)
 f.box(0,1.336,.019,.716,.226,.474,iron,M.METAL)
 f.box(0,1.065,.14,.689,.04,.355,iron,M.METAL)
 if(l===2)for(let j of [-1,0,1]){
  f.pole(j*.213,.187,1.163,.074,.047,silver,M.CHROME)
  f.pipe([j*.213,1.208,.21],[j*.213+.102,1.182,.352],.018,walnut,M.PLANK,.027,6)
  f.pole(j*.171,.04,1.448,.099,.051,paper,M.STONE,.044,8)
 }
}
export function bistro(f,l,c,kind=0,loaded=true){
 f.pole(0,0,.011,.041,.25,iron,M.METAL,.22,8)
 f.pole(0,0,.052,.678,.037,iron,M.METAL)
 f.pole(0,0,.717,.044,.368,kind?walnut:paper,kind?M.PLANK:M.STONE,.368,18)
 if(l===2&&loaded){
  for(let x of [-.21,.21]){
   f.pole(x,0,.762,.018,.09,0xeeeae2,M.STONE,.11,9)
   f.pole(x,0,.777,.079,.049,paper,M.STONE,.062,10)
   f.pole(x,0,.856,.002,.052,0x4b2f22,M.MATTE,.05,9)
   f.ring(x+.061,.824,.008,.039,.031,.009,paper,M.STONE,8,-pi/2,pi/2)
  }
  if(!kind)sandwich(f,0,.171,.761,4,'bread',l)
 }
 for(let s of [-1,1])chair(f.sub(s*.493,0,s*pi*.5),l,c,iron)
}
function food(f,v,w,r,l){
 const s=v.scene,dessert=deli.includes(s),drinks=coffee.includes(s)
 const c=blend(v.field,walnut,.57),n=max(1,round(w/4.184))
 for(let i=0;i<n;i++){
  let p=f.sub(((i+.5)/n-.5)*w,-2.34),a=w/n-.157
  if(dessert&&i===0)bakery(p,a,s,l)
  else{
   counter(p,a,1.041,.694,c,paper,M.PLANK,0)
   if(drinks||dessert)coffeeMachine(p,l)
   else{
    for(let j=0;j<min(4,round(a/.583));j++){
     let x=-a/2+.305+j*.501
     p.box(x,1.074,.043,.413,.055,.425,silver,M.METAL)
     p.box(x,1.106,.043,.371,.044,.38,[0xa05e2c,0x618343,0xe7c878,0xb14e29][j],M.MATTE)
    }
   }
   tablet(p,a/2-.253,.169,1.047,l)
   if(l===2)for(let j=0;j<2;j++)p.pole(-a/2+.134+j*.142,-.011,1.044,.322-j*.046,.047,chalk,M.MATTE,.061,8)
  }
  let board=v.scene==='gotts'?crimson:iron
  p.box(0,2.134,-.682,a*.698,.648,.076,board,M.PLANK)
  if(l)p.front(0,2.134,-.638,a*.693,.632,0xffffff,M.SIGN,menu(v,i))
 }
}
// Reserve the path which would be used by a customer going through
// the door, even where this particular shop is a display only.
function displayRoom(f,v,wall,floor,back){
 const {w,left=0,right=0,shareLeft,shareRight}=v
 const x=w/2-.005,a=f.p(-x,0,0),b=f.p(x,0,0),c=f.p(x-right*back,0,-back),d=f.p(-x+left*back,0,-back)
 const lift=p=>[p[0],p[1]+2.735,p[2]]
 f.b.quad(a,b,c,d,floor,M.STONE,[0,1,0])
 f.b.quad(lift(a),lift(d),lift(c),lift(b),0xe4dbcf,M.STUCCO,[0,-1,0])
 const side=(a,b)=>f.b.quad(a,b,lift(b),lift(a),wall,M.STUCCO)
 side(d,c)
 if(!shareLeft&&v.scene!=='juice')side(a,d)
 if(!shareRight&&v.scene!=='box'&&v.scene!=='stanford')side(c,b)
}
export function arrangeGoods(f,v,l){
 const {w,scene:s}=v,r=rng(v.run*241+v.at),seed=round(v.at*13)+v.run*27
 const floorColor=r.pick([0xb68f73,0xb48c62,0xd8c3a7,0xc5bba8]),back=3.353
 const wall=blend(v.field,0xe2c3a3,.714)
 // The arcade slab extends under the retail bays. Lay 12 mm of
 // finished floor above it and sit the stock on the same surface.
 f=f.sub(0,0,0,.012)
 if(v.text==='GreenRow')return rowStock(f,l)
 displayRoom(f,v,wall,floorColor,back)
 if(s==='cvs')return pharmacyGoods(f,v,l)
 if(s==='unlisted'||s==='forthcoming')return
 const {left=0,right=0}=v,shift=(left-right)*.5,span=w-(left+right)*back
 const N=max(1,round(span/5.473))
 for(let i=0;i<N;i++){
  const x=shift*back+span*((i+.5)/N-.5),sep=span/N
  f.front(x,1.33,-back+.021,sep-.079,2.532,0xecd8c5,shopArt(s),[.066,.014,.939,.962])
  if(!l)continue
  tracklights(f,x,-1.932,2.649,sep-.34,max(2,round(sep/1.191)),l,bronze)
  for(let j of [-1,1])pendant(f,x+j*sep*.263,-1.31,r.b(2.123,2.385),s==='douce'?.221:.159,r.pick([brass,bronze,v.trim,chalk]),l)
 }
 if(!l)return
 const garments=clothing.includes(s),cosmetics=boutiques.includes(s),eat=dining.includes(s)
 const door=v.entry===null?null:w*v.entry,n=max(1,round(w/2.216)),wide=w/n
 if(eat)food(f.sub(shift*3.187,0),v,w-(left+right)*3.187,r,l)
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5),a=wide-.178,fp=f.sub(x,-2.796,r.b(-.064,.064))
  if(x>=-w*.5+left*3.188+a*.5&&x<=w*.5-right*3.188-a*.5){
   if(garments)rack(fp,v,min(1.723,a),r,l)
   else if(cosmetics)glints(fp,s,min(a,1.806),l,r)
   else if(paperGoods.includes(s))bookcase(fp,a,l,r)
   else if(s==='linen'||s==='home'){
    fp.box(0,.412,-.142,a,.814,.416,0xc39972,M.PLANK)
    fp.box(0,.832,-.142,a+.014,.058,.463,0xe9dfd2,M.TRAVERTINE)
    for(let j of [-1,0,1]){
     let u=a*j*.315
     fp.box(u,.414,.071,a*.294,.621,.031,0xd8bc98,M.PLANK)
     fp.box(u,.414,.096,a*.25,.546,.035,0xe8d8bb,M.FABRIC)
     fp.ball(u,.582,.136,.021,brass,M.METAL)
    }
    if(i%2===0){
     fp.box(0,1.71,-.411,a*.766,1.159,.049,0xb88757,M.PLANK)
     fp.front(0,1.71,-.383,a*.717,1.088,paper)
     fp.front(0,1.71,-.374,a*.648,.981,0xf7efe6,M.SIGN,printView((v.run+v.text.length+i)%8,'tall'))
     for(let j of [-1,1])tableLamp(fp.sub(j*a*.341,-.137),.86,l)
    }else{
     fp.disk(0,1.713,-.399,.605,.605,brass,M.METAL,26)
     fp.disk(0,1.713,-.389,.562,.562,0x9fa5a3,M.GLASS,26)
     pots(fp,0,-.157,r,l,.851,0xfaf6ef,.861)
    }
   }
   else if(!eat&&s!=='yoga'&&s!=='bank')stock(fp,a,.501,seed+i,l,2)
  }
  if(x< -w*.5+left*1.276+a*.5||x>w*.5-right*1.276-a*.5)continue
  if(door!==null&&abs(x-door)<wide*.36+.754)continue
  let wp=f.sub(x,-.824,r.b(-.197,.197))
  if(garments){
   wp.box(0,.041,0,a*.781,.082,.796,wall,M.STUCCO)
   for(let j of (wide>1.656&&i%2?[1,-1]:[0]))dress(wp.sub(j*.374,j*.092,j*.309,.082),v,r,l)
  }else if(cosmetics){
   let barber=['barber','spa','hair'].includes(s)
   if(barber){
    wp.box(0,1.097,-.586,a-.132,2.187,.108,walnut,M.PLANK)
    wp.disk(0,1.535,-.523,.474,.498,brass,M.METAL,13)
    wp.disk(0,1.535,-.519,.453,.477,0xbfb4a3,M.GLASS,13)
    chair(wp,l,walnut)
   }else glints(wp,s,min(1.631,a),l,r)
  }else if(eat){
   if(['peet','howie','douce','wild','tapas','gotts','oren','horse','sushi','penny'].includes(s)){
    if(x>-w/2+1.069&&x<w/2-1.069)bistro(wp,l,s==='gotts'?crimson:s==='peet'?walnut:v.trim,s==='peet'||s==='wild',r()<.583)
   }else if(i%2===0)pots(wp,0,0,r,l,1.219,0,0)
   else{
    counter(wp,a*.754,.962,.603,walnut,walnut,M.PLANK,0)
    for(let j=0;j<3;j++)wp.pole((j-1)*.276,.056,.958,.152,.044,chalk,M.MATTE,.057,6)
   }
  }else if(s==='books'||s==='cards'||s==='gift'){
   counter(wp,a,.75,.839,walnut,walnut,M.PLANK,0)
   for(let j=0;j<round(a/.256);j++){
    const x=-a/2+.118+j*.246
    book(wp,x,.75,.162,(i*7+j)%7)
    if(l===2)for(let a=0;a<j%4+2;a++)wp.box(x,.771+a*.041,.321,.189,.041,.184,r.pick(swatches),M.MATTE)
   }
  }else if(['bath','home','linen','frame'].includes(s)){
   shopHome(wp,v,min(a,2.35),r,l)
   if(s==='home'||s==='linen'){
    let z=wp.sub(.182,.539)
    z.pole(0,0,.014,.416,.057,brass,M.METAL,.041,7)
    z.pole(0,0,.43,.038,.227,walnut,M.PLANK,.228,10)
    tableLamp(z,.469,l)
   }
  }else if(['kitchen','bag','parcel'].includes(s))stock(wp,a*.759,.546,i+seed,l,0)
  else if(s==='bank'){
   counter(wp,a*.674,.921,.594,navy,paper,M.PLANK,0)
   tablet(wp,0,0,.92,l)
  }else pots(wp,0,0,r,l,1.349,0,0)
 }
}
