import {M,pi,TAU,sin,cos,tint,rng,max,min,ceil} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {glass,glazing} from '../display.js'
import {brass,chrome,milk,black,glow,openPair,soffitLamp,rail,wall} from './shopfront.js'
import {handbag,shoe,stack,form,bottle,necklace,silk,suede} from './merch.js'
import {bw,bd,bloom,bb} from './bloomPlan.js'

const enamel=0xe7decb,porcelain=0xf3eada,linen=0xceba9b,ochre=0xcda46b
const saffron=0xe2a25c,onyx=0x1c2025,mink=0x6c6359,cordovan=0x67372c
const zinc=0x8e8c81,stone=0xe2cba6,cognac=0x9e643a,tan=0xe6ca9b,green=0x466341
const silver=0x969998
const colours=[0xae7443,0xe5c9af,0x81aca3,0xeab8a5,0xa55c50,0xc0d9d6,0x7e655c,0x924f3b]
function forest(){
 // Original redwood study for Fine Jewelry. Multiple washes sit
 // behind silhouettes of trunks, burls and little broken boughs.
 return pic('ssc.sequoia',516,212,(g,w,h)=>{
  const r=rng(61052)
  let sky=g.createLinearGradient(0,0,0,h)
  sky.addColorStop(0,'#ebddae');sky.addColorStop(.61,'#c3c798');sky.addColorStop(1,'#677051')
  g.fillStyle=sky;g.fillRect(0,0,w,h)
  for(let j=0;j<4;j++){
   const dark=['#757c58','#776544','#673f2a','#3f3325'][j]
   const pale=['#c1a97f','#ac7950','#995639','#885430'][j]
   for(let x=-13;x<w+14;x+=r.b(9,36)*(1+j*.8)){
    const dx=r.b(-7,6),v=r.b(.7,1.7)*(j+1.5)**2*.63,bot=h*(.749+.089*j+r.b(-.039,.073))
    g.fillStyle=dark
    g.beginPath()
    g.moveTo(x-v*.54,bot)
    g.lineTo(x-v*.323,bot*.7)
    g.lineTo(x+dx-v*.273,0)
    g.lineTo(x+dx+v*.308,0)
    g.lineTo(x+v*.374,bot*.74)
    g.lineTo(x+v*.86,bot)
    g.fill()
    for(let i=0;i<8;i++){
     g.strokeStyle=r()>.5?pale:dark
     g.lineWidth=r.b(.35,1.236)
     g.beginPath()
     let t=x+v*r.b(-.274,.24)
     g.moveTo(t+dx,0);g.lineTo(t+r.b(-2,2),bot*.814);g.lineTo(t+v*r.b(-.017,.436),bot);g.stroke()
    }
    for(let y=r()*6;y<bot*.716;y+=r.b(8,36)){
     const Y=y+r.b(-6,1),X=x+dx*(1-y/bot)+r.b(4,16)*(r()<.5?-1:1)
     g.strokeStyle=dark;g.lineWidth=r.b(1,2)
     g.beginPath();g.moveTo(x+dx*(1-y/bot),y);g.lineTo(X,Y);g.stroke()
     for(let s=0;s<24;s++){
      g.fillStyle=r.pick(['#837649','#5c602e','#70672f','#777c34','#c29f4d'])
      g.fillRect(X+r.b(-13,17),Y+r.b(-5,6),r.b(1,7),r.b(.4,2.5))
     }
    }
   }
  }
  for(let i=0;i<370;i++){
   g.fillStyle=r.pick(['#70622f','#c2873e','#4c5924','#baa458','#bd7c38'])
   g.fillRect(r.b(-5,w),r.b(h*.85,h),r.b(1,14),r.b(.7,2.5))
  }
 })
}
function makeupPrint(c){
 return pic('ssc.cream.'+c,112,184,(g,w,h)=>{
  const bg=['#847056','#ac6740','#dc9f7a','#8d9169'][c],base=['#e7c18b','#88533e','#dc7661','#345146'][c]
  const q=g.createLinearGradient(0,0,w,h)
  q.addColorStop(0,bg);q.addColorStop(.65,'#fff4de');q.addColorStop(1,bg)
  g.fillStyle=q;g.fillRect(0,0,w,h)
  g.fillStyle='#523e2b';g.fillRect(43,54,26,29)
  g.fillStyle=base;g.fillRect(29,76,54,65)
  g.fillStyle='#ddbd83';g.fillRect(41,69,30,7)
  g.fillStyle='#fff5db';g.fillRect(36,91,40,33)
  g.fillStyle='#765728';g.fillRect(41,100,30,3);g.fillRect(46,109,20,2)
  g.fillStyle='#ffe7bf';g.fillRect(31,86,3,51)
  textFit(g,'PARFUM',w*.5,h*.163,w*.7,13,'Serif',500,'#543e2e',13)
  textFit(g,'Nº 15',w*.5,h*.882,w*.614,9,'Serif',500,'#5e4736',17)
 })
}
function trunk(p,l,c,k){
 const d=.263*k,w=.42*k,h=.632*k
 p.box(0,h*.5+.072,0,w,h,d,c,M.MATTE,31)
 p.box(0,h*.5+.072,d*.504,w*.896,h*.924,.021,c,M.METAL,31)
 for(let s of [-1,1]){
  p.box(s*w*.417,.042,.046,.058,.086,.078,black,M.MATTE,31)
  p.box(s*w*.216,h+.166,0,.026,.262,.033,chrome,M.METAL)
 }
 p.box(0,h+.31,0,w*.541,.038,.056,onyx,M.METAL)
 if(l===2){
  for(let i=-3;i<=3;i++)p.box(i*w*.112,h*.5+.109,d*.547,.013,h*.689,.033,tint(c,1.291),M.METAL,31)
  p.front(0,h*.718+.098,d*.64,.111,.051,chrome,M.METAL)
 }
}
function line(f,l,k,w,y,z,R,i,wall=false){
 if(!l)return
 const step=k==='beauty'?.214:k==='shoes'?.397:k==='bags'?.563:k==='luggage'?.613:.435
 const n=max(1,Math.floor(w/step)),delta=w/n
 const tone=R.pick(colours)
 for(let j=0;j<n;j++){
  const x=(j-(n-1)/2)*delta
  const level=wall&&i!==1?1:l
  if(level<2&&k==='beauty'&&j%2)continue
  const p=f.sub(x,z,k==='shoes'?(.548+.629*R()+(i%2)*pi):R.b(-.119,.13),y)
  if(k==='shoes')shoe(p,R.pick(suede),level,R.b(1.141,1.263),R()<.7)
  if(k==='bags')handbag(p,R.pick(suede),level,R.b(.941,1.223),R()<.5?0:(i+j)%3)
  if(k==='beauty')bottle(p,j%3?tone:R.pick(colours),level,R.b(1.048,1.338),j%3,j%2?chrome:brass)
  if(k==='luggage')trunk(p,level,R.pick(suede),R.b(1,1.246))
  if(k==='jewelry'){
   if(level===2&&j%2)necklace(p,j%3?0xeee5d6:0x333438,l,.947)
   else{
    p.box(0,.041,0,.288,.074,.152,0xcbac89,M.FABRIC,31)
    for(let u of [-.076,0,.076])p.pole(u,0,.072,.022,.021,brass,M.CHROME,.024,6)
   }
  }
 }
}
function leg(f,w,d,h,k){
 const c=k==='beauty'?onyx:k==='jewelry'?0xb49466:k==='bags'?0xb4865a:enamel
 f.box(0,.083,0,w-.177,.166,d-.142,zinc,M.METAL,31)
 f.box(0,h*.499+.067,0,w-.078,h-.131,d-.056,c,k==='bags'?M.MAPLE:M.MATTE,31)
 f.box(0,h+.037,0,w,.076,d,porcelain,M.TERRAZZO)
}
function beautyIsland(f,l,w,d,k,R){
 const skin=k%2?0x343332:porcelain
 leg(f,w,d,.904,'beauty')
 f.box(0,.552,0,w-.032,.756,d-.018,skin,M.MATTE,15)
 if(!l)return
 // Marketing lightboxes, stands, perfume spray and a tilted mirror.
 const z=d*.529,p=f.sub(0,0,k%2?0:pi,.945)
 for(let i of [-1,1]){
  p.box(i*w*.289,.11,-.06,w*.332,.244,.284,ivory,M.MATTE,31)
  const q=p.sub(0,0,i===1?pi:0)
  line(q,l,'beauty',w-.231,.038,.398,R,0)
  line(q.sub(.271*w,0),1,'beauty',w*.327,.233,.029,R,1)
  if(l===2){
   q.front(.311*w,-.353,z,.461,.619,ivory,M.LIT,makeupPrint(k%4))
   let a=q.sub(-.258*w,.214)
   a.pole(0,0,.072,.394,.013,brass,M.METAL,.014,7)
   a.disk(0,.488,0,.151,.149,brass,M.CHROME,18)
   a.disk(0,.488,.007,.138,.134,0x979c9a,M.MIRROR,18)
  }
 }
 p.box(0,.37,0,.467,.72,.074,0x636057,M.METAL)
 for(let a of [0,pi])p.sub(0,0,a).front(0,.402,.041,.425,.633,glow,M.LIT,makeupPrint(k%4))
}
const ivory=0xf2ecdd
function casework(f,l,k,w,d,R,style){
 if(k==='beauty'){beautyIsland(f,l,w,d,style,R);return}
 const h=k==='luggage'?.271:k==='jewelry'?.76:k==='shoes'?.69:.826
 leg(f,w,d,h,k)
 const y=h+.077
 if(!l)return
 if(k==='jewelry'){
  for(let s of [-1,1]){
   const q=f.sub(0,0,s===1?0:pi)
   glass(q,0,w,y,y+.482,d*.5,.315)
   q.box(0,y+.425,d*.493,w,.025,.027,0xf6dcaa,M.GLOW)
   q.box(0,y+.505,d*.485,w,.039,.043,brass,M.METAL)
   glass(q.sub(-w*.5,0,pi/2),0,d,y,y+.482,0,.182)
   line(q,l,k,w-.113,y,d*.257,R,s)
   for(let s of [-1,1])q.box((w*.5-.013)*s,y+.24,d*.478,.027,.484,.027,brass,M.METAL)
  }
  return
 }
 for(let s of [-1,1]){
  const q=f.sub(0,0,s===1?0:pi)
  line(q,l,k,w-.146,y,d*.246,R,0)
  if(k!=='luggage')for(let x=w*-.5+.661;x<w*.5;x+=1.243){
   q.box(x,h*.61,d*.488,.315,.034,.043,k==='shoes'?chrome:brass,M.METAL)
   q.front(x-.561,h*.568,d*.48,.012,h-.19,mink)
  }
 }
 if(k!=='luggage'){
  let n=w*.581
  for(let s of [-1,1])f.box(s*n*.383,y+.178,0,.038,.369,.302,brass,M.METAL)
  f.box(0,y+.365,0,n,.053,d*.347,porcelain,M.LIMESTONE)
  line(f,l,k,n-.129,y+.394,0,R,1)
  if(l===2){
   f.box(.121,y+.157,-.059,.227,.431,.049,0x343433,M.METAL)
   f.front(.121,y+.192,-.031,.206,.291,0xc4d5d8,M.LIT,makeupPrint(style%4))
  }
 }
}
function backdrop(f,l,k,w,R,label,i){
 const dark=k==='beauty',h=k==='luggage'?2.981:3.154
 const c=dark?onyx:k==='bags'?0xc89b63:k==='jewelry'?0x9d784b:linen
 f.box(0,h*.5,0,w,h,.281,c,dark?M.MATTE:M.MAPLE,31)
 f.box(0,.174,.317,w-.051,.348,.556,dark?ink:enamel,M.STONE,31)
 f.box(0,h-.19,.273,w,.453,.635,c,M.MATTE)
 if(label)sign(f,0,h-.205,.595,min(w-.3,label.length*.228),.272,label,milk,dark?'Sans':'Serif',540,6,true)
 if(!l)return
 if(k==='jewelry'){
  f.front(0,1.523,.164,w-.241,2.381,milk,M.SIGN,forest())
  f.box(0,.578,.534,w-.174,.141,.478,porcelain,M.LIMESTONE)
  for(let x=-w*.5+.313;x<w*.5-.1;x+=1.273)soffitLamp(f,x,2.687,.49,l,brass,.055)
  return
 }
 const N=k==='luggage'?2:4
 if(dark){
  f.front(0,1.421,.162,w-.227,2.267,0xffefde,M.GLOW)
  f.front(0,1.518,.18,1.257,2.126,glow,M.LIT,makeupPrint(i%4))
 }
 for(let j=0;j<=N;j++){
  const v=.423+j*(h-.947)/N
  f.box(0,v,.332,w-.073,.076,.459,ivory,M.MATTE)
  f.box(0,v-.059,.532,w-.133,.044,.036,glow,M.GLOW,47)
  if(j<N){
   if(dark){
    const len=(w-1.254)*.5
    for(let s of [-1,1])line(f.sub(s*(len+.991)*.5,0),j===1?l:1,k,len-.18,v+.038,.428,R,j,true)
   }else line(f,l,k,w-.166,v+.038,.335,R,j,true)
  }
 }
 const n=ceil(w/1.62)
 for(let j=0;j<=n;j++)f.box(w*(j/n-.5),1.582,.394,.045,2.473,.361,brass,M.METAL,15)
}
const ink=0x27262a
function queue(f,l){
 leg(f,4.591,.916,.988,'beauty')
 f.box(0,.588,.456,4.512,.732,.059,0x8c6244,M.MAPLE)
 sign(f,0,.594,.488,2.643,.393,'bHelpful',milk,'Sans',430,5,true,true)
 f.box(0,.533,-1.761,4.663,1.043,.592,enamel,M.MAPLE)
 f.box(0,1.054,-1.761,4.724,.089,.645,ivory,M.TERRAZZO)
 for(let x of [-1.423,1.423]){
  f.box(x,1.191,0,.076,.264,.053,black,M.METAL)
  f.box(x,1.382,.044,.449,.276,.067,ink,M.METAL)
  if(l)f.sub(x,.036,pi).front(0,1.381,.029,.411,.24,0xe3d9bf,M.GLOW)
 }
 for(let s of [-1,1])f.box(2.026*s,1.704,-1.727,.043,1.387,.041,brass,M.METAL)
 f.box(0,2.566,-1.727,4.211,.358,.168,onyx,M.MATTE)
 for(let k of [0,pi])sign(f.sub(0,-1.727,k),0,2.563,.087,3.533,.2,'ONLINE ORDER PICKUP',milk,'Sans',480,7,true)
 if(!l)return
 for(let [i,x] of [-1.334,-.833,-.293,.183,.646,.991,1.563].entries()){
  const y=1.101,h=.332+.11*(i%3),w=.324+.046*(i%2)
  const c=i%2?0xd0a77f:0xc39161
  f.box(x,y+h*.5,-1.748,w,h,.186,c,M.MATTE)
  f.box(x,y+h*.5-.019,-1.653,w*.402,h*.283,.009,milk,M.MATTE)
  if(l===2){
   sign(f,x,y+.194,-1.632,.117,.068,'bag',0x383435,'Sans',500,2)
   for(let s of [-1,1])f.box(x+s*.06,y+h+.053,-1.662,.016,.126,.016,tint(c,.688),M.MATTE)
   f.box(x,y+h+.114,-1.662,.132,.013,.018,tint(c,.687),M.MATTE)
  }
 }
}
function pouf(f,l,w,d,c){
 f.box(0,.099,0,w*.776,.199,d*.667,0x4e3b2e,M.METAL,31)
 f.box(0,.265,0,w,.274,d,c,M.FABRIC,31)
 f.box(0,.439,0,w+.041,.113,d+.04,tint(c,1.093),M.FABRIC,31)
 if(l){
  for(let j=1;j<=3;j++)f.box((j-2)*w*.239,.495,0,.013,.009,d*.88,tint(c,.821),M.FABRIC)
  f.box(0,.493,0,w*.931,.01,.013,tint(c,.814),M.FABRIC)
 }
}

// Each bay is anchored independently of the column grid. The four long
// sightlines still meet at the chequered intersection in the middle.
function fixtures(b,l,plan){
 const F=bloom(b)
 let count=0
 function at(k,u,v,a,w,d,kind=0,label=null){
  const q=F.sub(u,-v,a),i=count++
  if(plan){
   plan.nav.push(g=>{
    if(kind===3){
     g.rect(q,0,0,4.621,.941)
     g.rect(q,0,-1.749,4.721,.692)
    }else{
     g.rect(q,0,kind===1?.211:0,w,kind===1?.761:d)
    }
   })
   return q
  }
  const R=rng(612234*i+.439)
  // Through the four openings only the counter masses are legible at
  // across-street distances. Keep the smaller fittings in walking range.
  if(l<2){
   if(kind===1)backdrop(q,0,k,w,R,label,i)
   else if(kind===3)queue(q,0)
   else if(kind===2)pouf(q,0,w,d,label)
   else if(kind===4)form(q,0,label)
   else leg(q,w,d,k==='luggage'?.384:.841,k)
   return
  }
  if(kind===1)backdrop(q,l,k,w,R,label,i)
  else if(kind===3)queue(q,l)
  else if(kind===2)pouf(q,l,w,d,label)
  else if(kind===4){
   q.box(0,.146,0,w,.291,d,0xece0d1,M.MATTE,31)
   if(l)form(q.sub(0,0,.127,.291),l,label,i%2===0,.993)
  }else casework(q,l,k,w,d,R,i)
  return q
 }
 const X=bw-1.597,z=bd-1.496
 for(let [k,dir,x,Z,w,name]of [
  ['shoes',0,1.643,7.17,6.523,null],['shoes',0,1.661,15.282,6.927,'WOMEN’S SHOES'],['shoes',0,1.638,23.692,6.613,null],
  ['luggage',1,10.783,1.746,6.361,null],['luggage',1,18.773,1.718,6.463,'LUGGAGE'],
  ['bags',0,1.643,43.137,6.171,'LONGCHAMP'],['bags',0,1.648,51.671,6.036,null],['bags',0,1.651,60.361,6.311,null],
  ['bags',2,6.915,z,6.23,null],['bags',2,15.882,z,5.471,null],['bags',2,22.171,z,4.791,null],
  ['beauty',2,37.507,z,7.431,'LA MER'],['beauty',2,47.217,z,7.816,'FRAGRANCES'],
  ['beauty',3,X,60.821,6.927,'TOM FORD'],['beauty',3,X,51.737,6.284,'NARS'],['beauty',3,X,43.183,6.187,'JO MALONE LONDON'],
  ['jewelry',3,X,23.029,7.782,null],['jewelry',3,X,14.884,7.634,'FINE JEWELRY'],['jewelry',3,X,6.704,7.725,null],
  ['jewelry',1,36.422,1.716,7.191,null],['luggage',1,45.861,1.617,7.014,null]
 ])at(k,x,Z,[ -pi/2,pi,0,pi/2][dir],w,.726,1,name)
 for(let z of [8.921,17.092,26.068]){
  at('shoes',6.053,z,0,4.781,1.165)
  at('shoes',14.588,z,0,4.623,1.162)
 }
 for(let [u,v,w]of [[10.713,12.188,2.418],[10.633,21.583,2.52],[10.719,29.217,2.02]]){
  let q=at('shoes',u,v,pi*.5,w,1.213,2,0xaa7045)
  if(plan){
   plan.bench(q.sub(0,.347),2,.881,.475)
   plan.bench(q.sub(0,-.347,pi),2,.887,.475)
   if(v===21.583)plan.seat(q.sub(.437,.354),34)
  }
 }
 at('luggage',21.217,8.336,0,4.681,1.144)
 at('luggage',21.337,14.479,0,4.492,1.248)
 at('luggage',20.852,4.488,0,3.41,1.021)
 at('bags',25.114,21.172,0,.753,.721,4,0x79565b)
 at('shoes',17.717,30.448,pi,.991,.879,4,0x584938)
 for(let [x,v,a,w]of [[6.113,42.856,0,4.652],[14.818,42.425,0,4.728],[10.231,51.252,pi/2,5.116],[18.791,58.183,pi/2,5.237],[6.046,59.356,0,4.622],[14.428,59.494,0,3.714],[21.121,45.819,pi/2,4.193],[22.589,59.552,0,3.622]]){
  at('bags',x,v,a,w,1.312)
 }
 at('bags',10.471,40.758,0,1.267,1.298,4,0xe3bbae)
 at('bags',14.754,51.51,.29,1.543,1.141,4,0x657847)
 at('bags',23.266,41.107,-.37,1.531,1.154,4,0xbb7b51)
 at('bags',24.559,50.747,-pi/2,4.722,2.087,3)
 for(let x of [37.039,45.848]){
  for(let z of [42.449,50.994,59.788])at('beauty',x,z,0,5.534,1.266)
  for(let v of [46.816,55.111])at('beauty',x,v,0,3.077,1.194)
 }
 for(let x of [32.548,50.354]){
  for(let v of [42.432,51.353,59.733])at('beauty',x,v,pi/2,3.349,1.118)
 }
 for(let x of [36.994,45.864]){
  for(let z of [8.798,17.539,25.3])at('jewelry',x,z,0,5.222,1.243)
  for(let z of [13.217,21.631])at('jewelry',x,z,0,2.886,1.106)
  at('jewelry',x,29.606,pi,3.411,1.137)
 }
 for(let z of [8.704,17.275,25.692])at('jewelry',50.652,z,pi*.5,3.116,1.271)
 for(let z of [8.554,17.756,25.637])at('jewelry',32.488,z,pi*.5,3.268,1.221)
}
function shopCarpet(b,l){
 if(!l)return
 const f=bloom(b)
 for(let [x,z,w,d,c]of [
  [10.076,17.337,15.071,25.961,0xbead98],[21.552,9.32,6.337,12.916,0xd0bb9e],
  [13.831,51.338,22.056,27.452,0xc7bba8],[41.49,17.648,23.199,28.723,0xb69776],[41.901,51.349,22.36,27.912,0xc2b399]
 ]){
  const p=f.sub(x,-z)
  p.flat(0,.005,0,w,d,c,M.FABRIC)
  for(let s of [-1,1]){
   p.flat(0,.007,s*(d*.5-.151),w-.204,.051,tint(c,.71),M.FABRIC)
   p.flat(s*(w*.5-.151),.007,0,.051,d-.27,tint(c,.71),M.FABRIC)
  }
 }
 for(let [u,v,a,text]of [
  [28.151,55.179,0,'COSMETICS'],[46.409,34.243,-pi*.5,'FINE JEWELRY'],
  [27.986,12.181,pi,'LUGGAGE'],[10.118,34.272,pi*.5,'HANDBAGS']
 ]){
  const q=f.sub(u,-v,a)
  q.box(0,2.947,0,2.876,.333,.078,onyx,M.MATTE)
  for(let s of [-1,1]){
   q.box(1.074*s,3.209,0,.017,.519,.017,chrome,M.METAL)
   sign(q.sub(0,0,s===1?0:pi),0,2.94,.043,2.36,.182,text,milk,'Sans',530,9,true)
  }
 }
}
const guests=[
 [5.272,7.481,-1.526,33],[6.699,10.22,1.486,24],[11.921,12.857,3.034,20],
 [13.768,15.702,-1.684,23],[14.887,24.712,-1.415,32],[18.117,26.587,3.03,36],[22.374,6.942,-1.452,34],
 [25.328,8.933,2.987,24],[17.818,3.586,1.589,28],[12.141,32.691,.092,25],
 [3.396,46.442,-3.012,32],[6.871,44.17,1.372,28],[6.153,41.542,-1.357,26],[13.461,43.894,1.63,22],
 [11.812,52.041,3.002,24],[14.218,60.911,1.751,38],[22.736,57.939,-1.48,29],[23.683,50.221,0,26],
 [25.791,50.447,3.067,31],[25.675,51.62,3.128,28],[8.157,36.013,-.024,20],[14.021,32.509,3.017,34],
 [34.411,10.376,1.376,31],[37.681,7.508,-1.172,33],[43.687,7.242,-1.729,28],[45.819,10.402,1.177,31],
 [46.251,27.873,-1.443,24],[44.811,27.907,1.677,21],[51.021,14.644,-.568,22],[52.931,13.419,-.064,23],
 [33.841,24.191,-2.845,38],[38.504,28.038,.023,25],[47.614,36.002,-.04,32],
 [43.815,41.096,-1.363,22],[45.703,43.718,1.745,23],[38.225,43.882,1.394,22],[37.39,44.278,1.44,27],
 [38.469,41.204,-1.462,31],[46.607,54.026,-1.313,33],[44.912,56.436,1.241,24],[48.947,58.335,-.086,39],
 [51.726,52.322,-.287,32],[36.528,58.293,-1.496,25],[37.628,61.139,1.592,20],[46.453,65.61,1.335,22],
 [26.74,63.277,.217,37],[31.862,36.327,-1.462,26],[39.334,36.933,1.484,28]]
export function bloomDepartments(plan){
 const f=bloom(null)
 fixtures(null,0,plan)
 plan.add(...bb(28.231,-34.274),44.49,(b,o,l)=>fixtures(b,l,null))
 plan.add(...bb(28.231,-34.274),44.67,(b,o,l)=>shopCarpet(b,l))
 for(let [x,z,a,k]of guests)plan.stand(f.sub(x,-z,a),k)
}
