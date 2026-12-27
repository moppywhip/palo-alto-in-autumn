// Stocked sales shelves. A bay in the sales plan is one continuous run.
// Pantries use groups of related products at the same spacing and contrasting
// shelves retain a different cadence, as on a real narrow grocery aisle.
import {M,pi,hex,sin,cos,round,abs,max,min,rng,blend,tint} from './palette.js'
import {pic,sign} from './atlas.js'
import {forest,ink,leaf,paper,grain,silver,steel,wood,gilt,dot,letters,packaging,wrapper,board,shelfCard,price,suspended,family} from './wholeFoodsPrint.js'
const pine=0xc59662,reed=0xc6a57c,white=0xfff5e3,coal=0x2c2d29,wire=0x44463f
const shapes={
 0:['bag',.157],1:['box',.141],2:['box',.189],3:['can',.094],4:['box',.171],5:['bag',.169],
 6:['drink',.089],7:['jar',.089],8:['box',.132],9:['bag',.161],10:['pump',.116],11:['jar',.084],
 12:['pump',.101],13:['jar',.081],14:['pump',.098],
 milk:['carton',.108],beer:['beer',.094],frozen:['box',.193],ice:['tub',.137],wine:['wine',.093],
 juice:['drink',.099],coffee:['bag',.162],cheese:['box',.171]
}
function shape(k,n){
 if(k===1&&n<3)return ['bag',.153]
 if(k===4&&n>=4)return n===5?['wine',.091]:['jar',.109]
 if(k===6&&n<2)return ['can',.088]
 if(k===7&&(n===1||n===4||n===5||n===7))return ['drink',.093]
 if(k===8&&n<3)return ['bar',.104]
 if(k===10&&n===7)return ['box',.181]
 if(k===12&&(n===0||n===3||n===7))return ['jar',.118]
 if(k===12&&(n===1||n===2||n===4))return ['tube',.094]
 if(k===13&&n===4)return ['tub',.119]
 if(k===14&&(n===3||n===6))return ['tube',.11]
 if(k===14&&n===5)return ['drink',.089]
 if(k===14&&n===4)return ['jar',.131]
 if(k==='milk'&&n>5)return ['tub',.141]
 if(k==='ice'&&n===7)return ['bag',.172]
 return shapes[k]
}
function label(q,x,y,z,w,h,uv){
 q.front(x,y,z,w,h,0xffffff,M.SIGN,uv)
}
function roundLabel(q,x,y,z,r,h,uv,angle=1.29){
 const X=s=>q.p(x+sin(s)*r,y,z+cos(s)*r)
 const Y=s=>q.p(x+sin(s)*r,y+h,z+cos(s)*r)
 const N=4
 for(let i=0;i<N;i++){
  const a=(2*i/N-1)*angle,b=(2*(i+1)/N-1)*angle
  const u=uv[0]+(uv[2]-uv[0])*i/N,U=uv[0]+(uv[2]-uv[0])*(i+1)/N
  q.b.quad(X(a),X(b),Y(b),Y(a),white,M.SIGN,null,[u,uv[1],U,uv[3]])
 }
}
export function bottle(q,x,y,z,w,h,k,n,l){
 let {c,accent,feature}=packaging(k,n)
 const beer=k==='beer',wine=k==='wine'||k===4
 const body=wine?(n===3?0xa87c53:n===0||n===4?0x706f30:0x272d24):beer?n%3===1?0x384827:0x6d4023:blend(feature,c,.24)
 const cap=beer?gilt:k===6&&n<4?silver:n%3?accent:0x372726
 const r=w*.458,H=h*(wine?.616:beer?.639:.677),N=l>1?8:6
 q.pole(x,z,y,H,r,body,M.VINYL,r,N,false)
 if(!l)return
 const t=h*(wine?.142:.132),R=r*(wine?.39:.433)
 q.pole(x,z,y+H,t,r,body,M.VINYL,R,N,false)
 q.pole(x,z,y+H+t,h-H-t,R,body,M.VINYL,R,6,false)
 const a=h*(wine?.128:.051)
 q.pole(x,z,y+h-a,a,R+.002,cap,M.METAL,R+.003,6)
 const uv=wrapper(k,n)
 if(l===2){
  roundLabel(q,x,y+h*.093,z,r+.004,h*(beer?.439:.424),uv)
  if(wine||beer)q.pole(x,z,y+h*.812,.011,R+.002,accent,M.METAL,R+.002,6,false)
 }else label(q,x,y+h*.328,z+r+.003,r*1.514,h*.442,uv)
}
function folded(q,x,y,z,w,h,d,t,k,n,c,uv){
 const g=t==='bar',a=g?.485:.44
 const p=(i,j,u)=>q.p(x+w*i,y+h*j,z+d*u)
 const A=p(-a,.004,.451),B=p(a,.004,.451),C=p(.496,.784,.448),D=p(-.496,.749,.449)
 q.b.quad(A,B,C,D,white,M.SIGN,null,uv)
 q.b.quad(D,C,p(.469,.976,.169),p(-.473,.946,.106),c,M.VINYL)
 q.b.quad(A,D,p(-.45,.979,-.143),p(-.412,.031,-.433),tint(c,.799),M.MATTE)
 q.b.quad(B,p(.445,.038,-.468),p(.457,.968,-.129),C,tint(c,.743),M.MATTE)
 q.b.quad(p(-.473,.946,.106),p(.469,.976,.169),p(.472,.978,-.193),p(-.451,.957,-.216),tint(c,1.067),M.MATTE)
 q.box(x,y+h*.966,z+.019*d,w*.936,h*.059,d*.164,c,M.MATTE,17)
}
export function pack(q,x,y,z,w,h,k,n,l){
 const [t]=shape(k,n)
 const {c,accent,feature}=packaging(k,n),uv=l?wrapper(k,n):null
 const d=t==='bar'?.028:min(.165,w*.917)
 if(t==='drink'||t==='beer'||t==='wine'){
  bottle(q,x,y,z,w,h,k,n,l)
  return
 }
 if(!l){q.box(x,y+h/2,z,w,h,d,c,M.MATTE,31);return}
 if(t==='bag'||t==='bar'){
  folded(q,x,y,z,w,h,d,t,k,n,c,uv)
 }else if(t==='tube'){
  const r=w*.324,H=h*.141
  q.pole(x,z,y,H,r,accent,M.VINYL,r,6)
  const p=(i,j,u)=>q.p(x+w*i,y+H+(h-H)*j,z+w*u)
  const A=p(-.327,0,.281),B=p(.328,0,.281),C=p(.485,.953,.057),D=p(-.485,.953,.057)
  const E=p(.328,0,-.279),F=p(-.327,0,-.279)
  q.b.quad(A,B,C,D,white,M.SIGN,null,uv)
  q.b.tri(A,D,F,c,M.VINYL)
  q.b.tri(B,E,C,c,M.VINYL)
  q.b.quad(F,D,C,E,tint(c,.817),M.VINYL)
  q.box(x,y+h*.981,z+.032*w,w*.997,.009,w*.147,c,M.VINYL)
 }else if(t==='can'||t==='tub'||t==='jar'||t==='pump'){
  const pump=t==='pump',jar=t==='jar',cap=pump?h*.153:jar?h*(k===13?.187:.124):.011
  const H=h-cap,r=w*.467,R=t==='tub'?r*.866:r
  const base=pump||k===13?n%3?blend(c,0xe2e1d7,.461):0x745038:jar?blend(feature,0x764625,.58):c
  q.pole(x,z,y,H,R,base,t==='can'?M.METAL:M.VINYL,r,6,false)
  q.pole(x,z,y+H,pump?.016:cap,r+.003,t==='can'?silver:t==='tub'?c:accent,M.METAL,pump?r*.388:r+.003,6)
  if(pump){
   q.pole(x,z,y+H+.011,cap-.015,r*.293,paper,M.METAL,r*.279,6)
   q.box(x+.013,y+h-.007,z,r*1.156,.014,.024,paper,M.VINYL)
  }
  const shrink=t==='can'||t==='tub'?.044:(k===13?.119:.071)
  roundLabel(q,x,y+H*shrink,z,r+.004,H*(1-shrink*2),uv,1.164)
 }else{
  const carton=t==='carton',H=carton?h-w*.286:h
  q.box(x,y+H*.5,z,w,H,d,c,M.MATTE,30)
  label(q,x,y+H*.5,z+d*.5+.001,w,H,uv)
  if(carton){
   const u=w*.5,a=y+H,b=a+w*.266
   for(let s of [-1,1])q.b.quad(q.p(x-u,a,z+d*.5*s),q.p(x+u,a,z+d*.5*s),
    q.p(x+u,b,z),q.p(x-u,b,z),tint(c,1.049),M.VINYL)
   q.box(x,b,z,w,.015,.016,accent,M.MATTE)
  }
 }
}
// A strip of printed stock fits into each section. Adjoining flavor runs
// are staggered by a few millimeters so occasional gaps have real depth.
export function fill(q,w,d,y,h,k,n,l,R,front=0){
 const [t,pitch]=shape(k,n),{c}=packaging(k,n)
 const count=max(2,round((w-.018)/pitch))
 const W=(w-.014)/count
 let height=t==='can'||t==='jar'||t==='tub'?R.b(.532,.81):R.b(.694,.934)
 if(k===12&&t==='jar')height=R.b(.354,.596)
 if(k===14)height=R.b(.612,.937)
 if(k===13&&n===4)height=R.b(.811,.944)
 const H=h*height
 const D=t==='bar'?.04:min(.135,W*.818)
 const stock=R(),gap=stock<.336?Math.floor(R()*count):-1
 const depth=stock>.966?.134:stock>.848?.081:R.b(.003,.056)
 const z=front-D*.68-depth
 if(!l){
  q.box(0,y+H*.474,z-.084,w-.019,H*.951,d*.477,c,M.MATTE,31)
  return
 }
 // The next rank is almost completely hidden. A short gap in the front
 // rank still reveals matching cartons or tins continuing to the rear.
 q.box(0,y+H*.396,front-max(.124,D*1.48)-depth-.061,w-.032,H*.789,.121,tint(c,.62),M.MATTE,31)
 for(let i=0;i<count;i++){
  let x=W*(i+.5-count/2),Y=H*R.b(.988,1.007)
  if(i===gap&&stock<.096)continue
  const u=z+R.b(-.017,.012)-(i===gap?.087:0)
  if(l===1){
   q.box(x,y+Y*.46,u,W-.011,Y*.934,D,tint(c,R.b(.788,1.089)),M.MATTE,29)
   if(i%2===0)label(q,x,y+Y*.485,u+D*.5+.002,W*.849,Y*.803,wrapper(k,n))
  }else if(i===gap&&stock>.162){
   pack(q.sub(x,u,R.b(-.277,.189)),0,y,0,W-.009,Y,k,n,2)
  }else pack(q,x,y,u,W-.007,Y,k,n,l)
 }
 if(l===2){
  let hot=R()>.783,x=-w*R.b(.152,.363)
  shelfCard(q,x,y-.026,front+.009,n+String(k).length,hot)
  if(hot&&R()>.419){
   const side=R()>.5,tag=side?0xf1c835:0x2a6a4b
   q.box(x,y-.073,front+.007,.116,.054,.012,tag,M.MATTE,17)
   sign(q,x,y-.074,front+.015,.101,.026,side?'SALE':'ORGANIC',side?ink:paper,'Sans',798,2)
  }
 }
}

const aisleLabels=[
 ['BULK','COFFEE','WATER','TEA'],['BREAKFAST','JUICE','PANTRY','HONEY'],
 ['CEREAL','BEANS','SWEETS','BAKING'],['PASTA','OLIVE OIL','PET FOOD','RICE'],
 ['SNACKS','SAUCES','PAPER','LAUNDRY'],['SPICES','DRINKS','FROZEN','ICE CREAM']
]
const endTitle=['BULK','COFFEE & TEA','BREAKFAST','PANTRY','PASTA','SNACKS','REFRESH','ESSENTIALS','SWEETS','PETS','HOME','SPICES','SKIN CARE','SUPPLEMENTS','HAIR CARE']
function marker(q,o,l){
 const j=o.v%6,x=o.w*.5-.537,z=-1.336
 if(!l)return
 const f=q.sub(x,z,-pi*.5),y=2.874,w=1.907,h=.584
 const label=pic('whole.overhead.'+j,338,112,(c,W,H)=>{
  c.fillStyle='#223d32';c.fillRect(0,0,W,H)
  c.fillStyle='#eeebdc';c.fillRect(6,6,73,100)
  letters(c,String(j+1),43,58,53,66,'#234233','Narrow',730,0)
  for(let i=0;i<4;i++){
   letters(c,aisleLabels[j][i],146+117*(i%2),35+42*(i>>1),103,20,'#fcf6e9','Narrow',690,1)
  }
  c.fillStyle='#c5bea3';c.fillRect(98,54,219,1.6)
 })
 f.box(0,y,0,w+.029,h+.027,.055,steel,M.METAL)
 f.box(0,y,0,w,h,.061,0x263830,M.METAL)
 for(let s of [-1,1]){
  sign(f.sub(0,0,s<0?pi:0),0,y,.034,w,h,label)
  f.pole(s*.717,0,y+h*.5,.567,.009,steel,M.METAL,.009,4)
 }
 f.box(0,3.745,0,2.672,.041,.027,steel,M.METAL)
}
function shelf(q,y,w,d,l,material=0xc4beb0){
 q.box(0,y-.017,0,w,.037,d,material,M.METAL,31)
 if(!l)return
 for(let s of [-1,1]){
  q.box(0,y-.023,s*(d/2-.008),w,.048,.025,coal,M.METAL,31)
  if(l===2)q.box(0,y-.004,s*(d*.5+.001),w,.007,.008,silver,M.METAL,31)
 }
}
// A bay holds a short run of the same tin or carton. Shuffle independently
// for each elevation, minimizing repeats directly above one another, then
// make widths fit whole facings of that item. Seeds are independent of LOD.
function arrange(n,s,R,anchor){
 const out=[]
 while(out.length<n){
  let options=[0,1,2,3,4,5,6,7]
  while(options.length&&out.length<n){
   const j=out.length,last=out[j-1]
   let choices=options.filter(x=>x!==last&&x!==s?.[j]&&x!==s?.[j+1]&&x!==s?.[j-1])
   if(!choices.length)choices=options.filter(x=>x!==last&&x!==s?.[j])
   let k=R.pick(choices.length?choices:options)
   if(!j&&anchor!=null)k=anchor
   out.push(k)
   options.splice(options.indexOf(k),1)
  }
 }
 return out
}
function shelfPlan(w,N,rows,group,seed,ending){
 const R=rng(seed*11+1490)
 const count=ending?2:group===3||group===7||group===13?3:2
 const plan=[]
 let last=null
 const anchor=ending?Math.floor(R()*8):null
 for(let j=0;j<rows;j++){
  const line=arrange(N*count,last,R,j===0?anchor:null)
  const segments=[]
  for(let i=0;i<N;i++){
   let sizes=[],sum=0
   for(let a=0;a<count;a++){
    const n=line[i*count+a],pitch=shape(group,n)[1]
    const slots=max(2,round(w/count*R.b(.721,1.281)/pitch))
    const span=pitch*slots+.012
    sizes.push([n,span])
    sum+=span
   }
   let x=-w*.5
   for(let [n,span] of sizes){
    const W=w*span/sum
    segments.push([(i+.5-N/2)*w+x+W*.5,W,n])
    x+=W
   }
  }
  plan.push(segments)
  last=line
 }
 return plan
}
function stocking(q,o,l){
 const {w,d,v:k}=o,health=o.kind==='health',ending=o.kind==='end'
 const group=ending?Math.floor(k/2):k
 const tall=health?1.626:ending?[1.513,1.27,1.736,1.455,1.661][k%5]:group===11?1.856:1.834
 const rows=ending?(tall<1.3?3:tall>1.6?5:4):group===3||group===11||group===13?7:group===7||group===12?6:5
 const b=.176,dy=(tall-b)/rows
 const metal=health?0xc8b294:0xb6b3a7,c=health?pine:0x575b52
 const R=rng(112+k*763+q.x*115+q.z*71)
 q.box(0,.074,0,w-.077,.147,d-.098,coal,M.METAL,31)
 q.box(0,tall*.513,ending?-d*.418:0,w-.041,tall-.019,.064,c,health?M.PLANK:M.METAL,15)
 const N=ending?1:round(w/1.126),span=w/N
 if(l)for(let i=0;i<=N;i++){
  const x=(i-N/2)*span
  q.box(x,tall*.477,ending?-d*.362:0,.036,tall*.912,.143,health?pine:steel,health?M.PLANK:M.METAL,15)
  if(l>1)for(let j=0;j<rows;j++)for(let s of ending?[1]:[1,-1]){
   const f=q.sub(x,0,s===1?0:pi)
   f.box(0,b+j*dy-.053,0,.036,.041,d*.778,c,M.METAL,31)
  }
 }
 const sides=ending?[q]:[q,q.sub(0,0,pi)]
 for(let j=0;j<=rows;j++)shelf(q,b+dy*j,w,d,l,metal)
 for(let side=0;side<sides.length;side++){
  const v=sides[side]
  const plan=shelfPlan(span,N,rows,group,q.x*539+q.z*121+k*33+side*907,ending)
  if(!l){
   for(let j=0;j<rows;j++)for(let i=0;i<N;i++){
    const x=(i+.5-N/2)*span
    fill(v.sub(x,0),span,d,b+dy*j,dy,group,plan[j][i][2],0,R,d*.5)
   }
   continue
  }
  for(let j=0;j<rows;j++){
   const y=b+dy*j
   for(let [x,width,n] of plan[j])fill(v.sub(x,0),width,d,y,dy,group,n,l,R,d*.5)
  }
 }
 // Low matching timber headers for Whole Body and perimeter end displays.
 if(ending){
  const inkC=group>11?0x584742:[0x934738,forest,0x426356,0x455252,0x82552d,0x554838][k%6]
  q.box(0,tall+.098,0,w,.224,d+.009,inkC,M.MATTE)
  if(l){
   sign(q,0,tall+.113,d*.5+.009,w-.094,.142,endTitle[group],paper,'Narrow',680,3)
   q.box(0,tall+.193,0,w+.022,.047,d+.03,grain,M.PLANK)
   for(let s of [-1,1])q.box(s*(w*.5-.021),tall*.562,0,.056,tall,d+.027,health?grain:steel,M.METAL)
  }
 }else if(health){
  suspended(q.sub(w*.381,0,-pi*.5),0,0,2.967,2.016,.481,endTitle[group],'Whole Body','rose',0x5d6f43,l,4.312)
  q.box(0,tall+.059,0,w,.096,d,grain,M.PLANK)
  if(l)for(let i=0;i<2;i++){
   const x=(i-.5)*w*.477
   for(let s of [-1,1]){
    const f=q.sub(x,0,s<0?0:pi)
    if(s===1)f.box(0,tall+.24,0,w*.476,.287,.079,wood,M.PLANK)
    board(f,0,tall+.24,.067,w*.464,.273,endTitle[group],'','',0x5d6249,l)
   }
  }
 }else marker(q,o,l)
}
function endcapWine(q,w,d,l,R){
 q.box(0,.083,0,w,.162,d,0x684b32,M.PLANK)
 const N=round(w/.911),dx=w/N
 const yr=.382,rows=Array.from({length:4},()=>[[],[]]),flavors=rng(q.x*311+q.z)
 for(let j=0;j<rows.length;j++)for(let s=0;s<2;s++)rows[j][s]=arrange(N,rows[j-1]?.[s],flavors)
 q.box(0,.86,0,w,1.682,.062,0x533c2e,M.PLANK,15)
 for(let j=0;j<5;j++){
  const y=.174+j*yr
  shelf(q,y,w,d,l,0x896044)
  if(j===4||!l)continue
  for(let i=0;i<N;i++){
   for(let s of d<.8?[1]:[-1,1]){
    const f=q.sub((i+.5-N/2)*dx,0,s>0?0:pi)
    const n=rows[j][s<0?0:1][i]
    fill(f,dx,d,y,yr,'wine',n,l,R,d*.5)
   }
  }
 }
 if(l)for(let i=0;i<=N;i++){
  const x=(i-N*.5)*dx
  q.box(x,.947,0,.046,1.558,d+.017,0x8b6949,M.PLANK,31)
 }
 for(let s of [-1,1]){
  const f=q.sub(s*w*.5,0,-s*pi*.5)
  f.box(0,.823,.008,d,.428,.039,0x69412d,M.PLANK)
  if(l)sign(f,0,.822,.03,d-.084,.248,'WINE',0xf3ddbc,'Georgia',720,1)
 }
 if(d>.82){
  suspended(q.sub(w*.33,0,-pi/2),0,0,2.896,2.238,.617,'WINE','California & beyond','wine',0x743c42,l)
  if(l)for(let x of [-2.8,-.7,1.4,3.5]){
   const f=q.sub(x,0)
   f.box(0,1.901,0,.771,.362,.058,0x613e2b,M.PLANK)
   for(let s of [-1,1]){
    let t=f.sub(0,0,s>0?0:pi),k=Math.round((x+2.8)/2.1)
    sign(t,0,1.901,.033,.644,.173,['White','Rosé','Cabernet','Pinot'][k],0xf7e6ce,'Georgia',650,1)
   }
  }
 }
}

const departments={
 dairy:['milk','DAIRY','Milk & yogurt',0x3b7380],
 beer:['beer','BEER','California craft',0x936526],
 frozen:['frozen','FROZEN','Meals & vegetables',0x34535e],
 ice:['ice','ICE CREAM','Frozen desserts',0x3e7681],
 prepared:['juice','GRAB & GO','Drinks & salads',0x455f41]
}
function chiller(q,o,l,R){
 let {w,d,v}=o,[group,title,sub,c]=departments[v]
 const h=2.216,N=round(w/.846),dx=w/N
 const rows=v==='ice'?6:v==='frozen'?5:v==='beer'?5:5,dy=(h-.29)/rows
 const y=.253,z=d*.5-.129,flavors=rng(q.x*133+q.z*521)
 let last
 q.box(0,.133,0,w,.266,d-.041,steel,M.METAL,31)
 q.box(0,h/2,-d*.446,w,h,d*.103,coal,M.METAL,31)
 q.box(0,.085,z+.061,w-.056,.111,.066,ink,M.METAL,31)
 for(let j=0;j<=rows;j++){
  const t=y+j*dy
  shelf(q,t,w,d-.298,l,0x96978d)
  if(j===rows)break
  last=arrange(N,last,flavors)
  for(let i=0;i<N;i++){
   const x=dx*(i+.5-N*.5)
   let k=last[i]
   fill(q.sub(x,0),dx,d,t,dy,group,k,l,R,z-.038)
   if(l&&j%2===0){
    q.box(x,t+.027,z+.011,dx-.046,.026,.023,silver,M.METAL,31)
    q.box(x,t+.038,z+.019,dx*.558,.012,.018,silver,M.METAL,31)
   }
  }
 }
 for(let j=0;j<=N;j++){
  const x=dx*(j-N*.5)
  q.box(x,1.22,z+.077,.064,2.102,.102,ink,M.METAL,31)
  if(j===N||j===0){
   q.box(x,1.304,0,.048,2.61,d,wire,M.METAL)
   continue
  }
  if(l){
   q.box(x,1.208,z-.037,.058,1.891,.075,steel,M.METAL)
   for(let s of [-1,1])q.box(x+s*.03,1.219,z-.064,.012,1.812,.019,0xb9c6cf,M.GLOW,31)
  }
 }
 for(let j=0;j<N;j++){
  const x=dx*(j+.5-N*.5)
  q.front(x,1.218,z+.076,dx-.046,1.976,0x66ff00,78)
  if(l){
   q.box(x,.251,z+.103,dx-.041,.048,.066,ink,M.METAL)
   q.box(x,2.208,z+.103,dx-.041,.048,.066,ink,M.METAL)
   let u=x+dx*(j%2?-.408:.408)
   for(let yy of [.974,1.615])q.box(u,yy,z+.141,.028,.039,.104,wire,M.METAL)
   q.box(u,1.293,z+.183,.033,.711,.041,silver,M.METAL)
   if(l===2){
    q.front(x+.152,2.107,z+.082,.156,.089,paper,M.MATTE)
    q.front(x+.152,2.119,z+.084,.126,.028,c,M.MATTE)
    for(let a of [-.056,-.003,.049])q.front(x+a,.583,z+.089,.043,.167,0x538aa1,78)
   }
  }
 }
 q.box(0,h+.138,0,w,.267,d+.014,0x474b44,M.METAL)
 q.box(0,h+.299,0,w+.037,.092,d+.032,0xc6c1b4,M.METAL)
 const count=w<6?1:w<12?2:3
 for(let j=0;j<count;j++){
  let x=w*((j+.5)/count-.5)
  if(l){
   q.box(x,h+.049,z+.14,w/count-.127,.029,.014,white,M.GLOW)
   for(let k=0;k<3;k++)q.box(x,h+.121+k*.038,z+.141,w/count-.122,.016,.013,0x181c19,M.METAL,17)
   q.box(x+w/count*.411,h+.166,z+.149,.246,.106,.037,ink,M.METAL,17)
   sign(q,x+w/count*.411,h+.167,z+.169,.121,.077,v==='frozen'||v==='ice'?'− 6°':'37°',0x8bd463,'Narrow',710,1,true)
  }
  const u=q.sub(x,0),span=w/count
  u.box(0,2.927,0,span-.031,.739,.118,c,M.PLANK)
  board(u,0,2.929,.093,min(3.377,span-.08),.704,title,sub,'',c,l)
  if(v==='prepared'){
   board(u.sub(0,0,pi),0,2.929,.093,3.378,.704,'FRESH JUICE','Pressed & bottled','',forest,l)
   // A second, open cooler faces the stools.
   const f=u.sub(0,0,pi)
   f.box(0,1.287,d*.494,w,2.314,.067,0xb4986e,M.PLANK)
   for(let j=0;j<5;j++)f.box(0,.674+j*.376,d*.541,w,.031,.086,wood,M.PLANK)
   board(f,0,1.453,d*.56,2.884,.887,'GRAB & GO','Sandwiches & salads','crate',forest,l)
  }
 }
}
// Curved acrylic fronts show the different grain sizes and fill levels.
function grainWindow(f,n,c,y,w,h,z){
 const id='whole.bin.'+n
 const uv=pic(id,112,132,(ctx,W,H)=>{
  let R=rng(n*107+405)
  ctx.fillStyle=hex(tint(c,.571))
  ctx.fillRect(0,0,W,H)
  const r=[2.36,2.78,2.169,5.224,6.184,4.981,1.731,2.128][n]
  const count=Math.round(16381/(r*r))
  for(let i=0;i<count;i++){
   const a=R()*pi,x=R.b(-r,W+r),y=R.b(-r,H+r),u=r*R.b(.734,1.193)
   dot(ctx,x,y,u,hex(tint(c,R.b(.781,1.175))),u*(n===0?.347:n===3?.496:.75),a)
  }
  ctx.fillStyle='rgba(255,247,233,.21)'
  ctx.fillRect(9,0,4,H)
  ctx.fillRect(16,0,1,H)
  ctx.fillRect(W-10,0,3,H)
 })
 f.front(0,y,z,w,h,paper,M.SIGN,uv)
}
function bulk(q,o,l,R){
 const {w,d}=o,N=round(w/.363),dx=w/N
 q.box(0,.386,0,w,.673,d-.133,0xb47a41,M.PLANK,31)
 q.box(0,.084,0,w-.062,.169,d-.169,ink,M.METAL,31)
 q.box(0,1.397,0,w-.188,1.592,.094,0x7a593b,M.PLANK,31)
 q.box(0,2.149,0,w,.113,d-.091,grain,M.PLANK)
 const colors=[0xe8dab8,0x9b5439,0xcead7a,0xc5844a,0xb08045,0xcf9348,0xd8b985,0xe4d4af]
 for(let s of [-1,1]){
  const f=q.sub(0,0,s>0?0:pi)
  f.box(0,.717,.347,w,.066,.598,reed,M.PLANK)
  f.box(0,1.226,.243,w,.073,.419,grain,M.PLANK)
  if(s===1){
   const g=f.sub(w*.343,0)
   g.box(0,1.047,.299,2.618,.662,.541,0x5b513f,M.PLANK)
   for(let j=0;j<3;j++){
    const t=g.sub((j-1)*.714,0)
    t.box(0,1.533,.322,.466,.436,.421,[0x906141,0x785142,0x934a33][j],M.VINYL)
    const H=[.264,.302,.166][j]
    t.pole(0,.313,1.738,H,.149,colors[j+2],M.MATTE,.147,9)
    if(l===2){
     grainWindow(t,3+j,colors[j+2],1.742+H*.5,.182,H-.012,.466)
     for(let a=0;a<17;a++){
      const A=a*2.396,S=R.b(.017,.126)
      t.ball(S*cos(A),1.731+H+R.b(-.003,.008),.313+sin(A)*S,R.b(.009,.021),tint(colors[j+2],R.b(.78,1.22)),M.MATTE,.016,.032,5)
     }
    }
    t.pole(0,.313,1.732,.331,.164,0x97ff1a,78,.174,12,false)
    t.box(.124,1.46,.54,.042,.084,.018,ink,M.METAL)
    t.box(.124,1.468,.553,.026,.043,.016,j===1?forest:0x963e24,M.VINYL)
    t.box(0,1.065,.61,.376,.024,.166,silver,M.METAL)
    if(l===2)for(let a=-4;a<=4;a++)t.box(a*.031,1.079,.61,.013,.004,.149,ink,M.METAL)
    t.pole(0,.313,2.062,.057,.187,ink,M.METAL)
    t.box(0,1.391,.538,.091,.129,.162,ink,M.METAL)
    t.pole(0,.613,1.248,.151,.044,silver,M.METAL)
    t.pole(0,.613,1.217,.038,.024,silver,M.METAL,.042)
    if(l)price(t,0,1.626,.553,.371,.169,['ALMOND','PEANUT','CASHEW'][j],['8.99','4.49','9.99'][j],'lb',forest,l,false)
   }
  }
  for(let j=0;j<N;j++){
   const x=(j+.5-N/2)*dx,k=(j+(s>0?2:0))%8,c=colors[k]
   if(s===1&&x>w*.199)continue
   f.box(x,.885,.336,dx-.015,.301,.474,colors[(k+4)%8],M.MATTE,31)
   f.box(x,1.521,.245,dx-.033,.391,.364,c,M.MATTE,31)
   if(!l)continue
   const F=f.sub(x,0)
   F.front(0,.893,.581,dx-.011,.29,0xacff29,78)
   F.front(0,1.719,.444,dx-.01,.721,0x88ff00,78)
   const H=R.b(.047,.284)
   F.box(0,1.716+H*.5,.243,dx-.033,H,.348,c,M.MATTE,31)
   if(l===2){
    grainWindow(F,k,c,1.521+H*.5,dx-.039,H+.383,.429)
    grainWindow(F,(k+4)%8,colors[(k+4)%8],.886,dx-.044,.284,.578)
   }
   F.box(0,1.297,.25,dx-.024,.151,.379,0x34312d,M.METAL)
   F.box(0,2.066,.25,dx-.019,.058,.406,steel,M.METAL)
   F.pole(0,.292,1.074,.155,.067,steel,M.METAL,.109,6)
   F.pipe([0,1.161,.337],[0,1.213,.502],.021,silver,M.METAL,.034,6)
   F.box(0,1.219,.506,.126,.036,.056,forest,M.MATTE)
   F.box(0,.781,.59,.213,.048,.029,ink,M.METAL)
   F.box(0,1.038,.336,dx-.008,.037,.491,steel,M.METAL)
   if(l===2){
    price(F,0,1.654,.452,.211,.134,family[0][k],['2.79','2.49','2.29','8.99','9.59','4.49','4.19','3.99'][k],'lb',forest,2,false)
    shelfCard(F,0,.899,.592,k,false,.197,.097)
    for(let a of [-1,1])F.box(a*(dx/2-.009),1.708,.439,.019,.728,.046,zincColor(c),M.METAL)
   }
  }
 }
 for(let s of [-1,1]){
  const f=q.sub(0,0,s>0?0:pi)
  for(let [v,t,b]of [[-.19,'BULK FOODS','Grains, seeds & nuts'],[.345,s<0?'COFFEE':'NUT BUTTER',s<0?'Whole beans':'Freshly ground']]){
   const u=f.sub(v*w*s,0)
   board(u,0,2.393,.154,2.386,.378,t,b,t==='COFFEE'?'bean':'',0x774c30,l)
  }
 }
 marker(q,o,l)
}
const zincColor=c=>blend(c,steel,.69)
export function aisles(q,o,l){
 let R=rng(o.x*875+o.z+591)
 if(o.kind==='chiller'&&o.v!=='greens')chiller(q,o,l,R)
 else if(o.kind==='bulk')bulk(q,o,l,R)
 else if(o.kind==='wine')endcapWine(q,o.w,o.d,l,R)
 else stocking(q,o,l)
}
