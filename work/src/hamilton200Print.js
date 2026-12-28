// Window graphics, tester labels and beauty studio prints, drawn at
// build time. These designs are original. The references informed the
// kinds of goods, casework and visual scale of the counter displays.
import {TAU,sin,cos,rng,hex,blend} from './palette.js'
import {pic,textFit} from './atlas.js'

export const cherry=0xb51642,blush=0xf7aba2,grape=0x561725,black=0x19171c,
 white=0xfffbf5,plum=0x835561,rose=0xb8785b,gold=0xc8955f,brass=0xefc285,apricot=0xe79166
const powders=[0xf4d4bb,0xd38c74,0xac705b,0xba8461,0xb26447,0x805040,0x60392c]
const lips=[0xe98f79,0xd16571,0xc6383c,0xac2433,0x98214b,0x8a3352,0x551c30]
const creams=[0xf1c6b6,white,0xf8be6f,0xdf9c75,0xe0a9a7,0xa3bee0]
const gels=[0x8e7c49,0x88b5bd,0xf2bc55,0xffeded,0xffbb71,0x9acfe2,0x87562a]
const fragrances=[0xe7c597,0xfdf0be,0xc2859d,0xdd9b64,0xab858b,0x7d4e27,0xb7cad5,0xb3aa89]
// Group, category, fascia, trim, test pigments. The numbered groups
// describe a set of finishes, independent of any specific SKU.
export const groups=[
 ['SEPHORA COLLECTION','LIPS',black,white,lips],
 ['CHARLOTTE TILBURY','FACE',grape,brass,powders],
 ['HOURGLASS','EYES',0x352624,gold,powders],
 ['MAKE UP FOR EVER','FOUNDATION',black,white,powders],
 ['MERIT','BLUSH',0x302a2b,brass,lips],
 ['SEPHORA COLLECTION','TOOLS',black,white,powders],
 ['OUAI','HAIR',0x343639,0xded6ce,[0xefeee7,0xb2b5ad,0xd2c3ab,0xfce6db,0xbc876f,0xbdd6e4]],
 ['SUMMER FRIDAYS','SKINCARE',0xab715d,0xf4e6db,creams],
 ['SOL DE JANEIRO','BODY',0x9b3725,0xffc248,[0xf4a444,0xffb411,0xe48458,0xe578a1,0x919dd9]],
 ['SEPHORA COLLECTION','NAILS',black,blush,lips],
 ['SEPHORA COLLECTION','EYES',black,0xcdb1a4,powders],
 ["KIEHL’S SINCE 1851",'SKINCARE',0x30312f,white,gels],
 ['SEPHORA COLLECTION','BRUSHES',0x981d36,white,powders],
 ['SEPHORA COLLECTION','MASKS',black,apricot,gels],
 ['SEPHORA COLLECTION','MINIS',black,blush,creams],
 ['SEPHORA COLLECTION','FACE',black,0xfbe2d8,powders],
 ['SEPHORA COLLECTION','TRAVEL',black,white,creams],
 ['FRAGRANCE','WARM',0x542d39,0xdfb798,fragrances],
 ['FRAGRANCE','FRESH',0x27313b,0xdfdbce,[0xafbaa4,0xeadcaa,0xffcab8,0xa98178,0xd9e3df]]
]
const ink='#17151a',milk='#fffaf1'
function mark(g,x,y,w,h,c,a=0){
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fill()
}
function blendFill(g,x,y,X,Y,colors){
 const grade=g.createLinearGradient(x,y,X,Y)
 for(let [i,c]of colors.entries())grade.addColorStop(i/(colors.length-1),c)
 return grade
}
function rectangle(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function tube(g,x,y,a,k,r){
 g.save();g.translate(x,y);g.rotate(a)
 const body=blendFill(g,-35,0,35,0,['#552c25','#ffdfa1','#c79558','#a2755b','#f9eeb4'])
 const tint=blendFill(g,-26,0,26,0,[hex(blend(k,black,.51)),hex(k),hex(blend(k,white,.19)),hex(k)])
 rectangle(g,-22,-98,44,109,tint)
 mark(g,0,-97,22,19,tint)
 mark(g,2,-98,17,21,hex(blend(k,grape,.29)),.799)
 mark(g,13,-101,2,11,'#ffdcdc96',.33)
 rectangle(g,-29,-33,58,83,body)
 rectangle(g,-37,29,74,171,ink)
 rectangle(g,-29,29,5,171,'#42353f')
 rectangle(g,-37,37,74,7,body)
 rectangle(g,21,47,4,153,'#6c5e6d')
 textFit(g,'S',0,87,37,36,'Sans',537,milk)
 for(let i=0;i<63;i++){
  const y=r.b(-87,-56)
  mark(g,r.b(5,15),y,r.b(.27,1.32),r.b(.44,2.06),'#ffe5d79f')
 }
 g.restore()
}
function petal(g,r,c,k){
 const count=k?13:17
 for(let j=0;j<count;j++){
  g.rotate(TAU/count)
  const w=r.b(7,19),h=r.b(24,41)
  mark(g,0,-h,w,h,c,r.b(-.125,.125))
  mark(g,1,-h*.676,w*.45,h*.552,'#c466667a')
 }
 mark(g,0,0,18,17,ink)
 for(let j=0;j<56;j++){
  const u=TAU*r(),a=r.b(1,19)
  mark(g,cos(u)*a,sin(u)*a,2.2,2.5,r.pick(['#b4924f','#efaf6c','#693a21']))
 }
}
function glass(g,x,y,a){
 const clear=blendFill(g,-74,0,74,0,['#824d36','#fffadf','#c5a685','#c88e61','#fae9cd','#b57650','#fff6ef'])
 g.save();g.translate(x,y);g.rotate(a)
 rectangle(g,-64,-93,128,186,clear)
 rectangle(g,-57,-84,114,167,'#fff4d8')
 rectangle(g,-54,-78,108,157,clear)
 rectangle(g,-49,-74,98,146,'#deb16d99')
 rectangle(g,-19,-112,38,20,ink)
 rectangle(g,-36,-157,72,51,clear)
 rectangle(g,-41,-144,82,29,'#392228')
 rectangle(g,-43,-57,86,97,milk)
 textFit(g,'EAU',0,-38,54,12,'Serif',505,ink,9)
 textFit(g,'de',0,-18,39,15,'Serif',440,ink,2,true)
 textFit(g,'PARFUM',0,4,73,12,'Serif',531,ink,6)
 mark(g,0,24,5,5,'#ba8d64')
 g.restore()
}
function blushCase(g,x,y,k,r,t){
 g.save();g.translate(x,y)
 mark(g,0,0,75,75,ink)
 mark(g,0,0,69,69,blendFill(g,-47,-55,65,52,['#fff8e9','#be8c69','#a05d48','#fccf94']))
 mark(g,0,0,65,65,ink)
 mark(g,0,0,57,57,hex(k))
 for(let i=0;i<381;i++){
  let a=r()*TAU,s=r.b(0,56)
  mark(g,s*cos(a),s*sin(a),r.b(.61,2.97),r.b(.38,1.17),i%2?'#fff2ae55':'#6f032751',.44)
 }
 textFit(g,t,0,0,72,15,'Sans',622,'#6f2b204f',10)
 g.restore()
}
function swatch(g,x,y,t,c,r){
 g.save();g.translate(x,y);g.rotate(t)
 mark(g,0,0,125,28,c)
 for(let i=-28;i<=28;i++){
  const w=r.b(58,91)*Math.sqrt(1-i*i/814)
  rectangle(g,-w-r.b(0,61),i,2*w+r.b(21,106),r.b(.75,2.1),c)
 }
 for(let i=0;i<15;i++)rectangle(g,r.b(-121,73),r.b(-23,23),r.b(6,42),r.b(.52,2.32),i%2?'#ffddd18c':'#5f20353c')
 g.restore()
}
export function campaign(i){
 return pic('Hamilton palette '+i,264,471,(g,w,h)=>{
  const r=rng(8447+i*197)
  const [a,b]=[['#e87165','#f8d2a4'],['#d08d89','#f2c298'],['#b41947','#ea473a'],['#a77a6f','#f9d3ad'],['#ccbcad','#fae6ba'],['#efe0bd','#dcc1e3']][i]
  rectangle(g,0,0,w,h,blendFill(g,0,0,w,h,[a,b]))
  if(!i){
   mark(g,139,206,143,143,'#f5aa80')
   for(let j=0;j<3;j++)tube(g,47+89*j,281-72*(j%2),.188+j*.034,lips[j+1],r)
  }else if(i===1){
   for(let j=0;j<3;j++){
    const x=j===1?72:186,y=119+j*117,k=lips[j*2]
    mark(g,x-9,y+7,75,77,'#75344755')
    blushCase(g,x,y,k,r,'BLUSH')
   }
  }else if(i===2||i===3){
   for(let j=0;j<6;j++)swatch(g,125,101+j*53,-.264,hex((i===3?powders:lips)[j]),r)
  }else if(i===4){
   for(let j=0;j<7;j++){
    g.save();g.translate(137+108*cos(j),221+154*sin(j))
    petal(g,r,r.pick(['#fff3c4','#d9927a','#cb7870','#f4decb']),j%2)
    g.restore()
   }
   glass(g,129,271,.294)
  }else{
   for(let j=0;j<5;j++)swatch(g,123,104+59*j,-.339,hex(creams[j]),r)
   const tint=blendFill(g,37,0,215,0,['#fffaf9','#fff6ef','#d5d3d4','#c5c3c7'])
   mark(g,127,298,89,11,'#81626237')
   rectangle(g,37,179,178,113,tint)
   rectangle(g,34,143,184,37,ink)
   mark(g,126,142,92,8,'#514859')
   textFit(g,'CREAM',126,223,147,31,'Serif',500,ink,3)
   textFit(g,'FACE  +  BODY',126,263,122,12,'Sans',523,ink)
  }
  for(let j=0;j<754;j++)rectangle(g,w*r(),h*r(),r.b(.6,2),r.b(.7,1.91),j%2?'#fff5d134':'#5b223e25')
  const title=['LIPS','BLUSH','COLOR','COMPLEXION','FRAGRANCE','SKINCARE'][i]
  const c=i===0||i===3||i===5?ink:milk
  textFit(g,'SEPHORA',132,29,205,23,'Sans',532,c,22)
  rectangle(g,0,417,w,54,ink)
  textFit(g,title,132,444,217,26,'Sans',640,milk,7)
 })
}
export function testerLine(id,n){
 const [name,,c,tr,palette]=groups[id]
 return pic('Hamilton swatches '+id+' '+n,256,47,(g,w,h)=>{
  rectangle(g,0,0,w,h,hex(c))
  textFit(g,name,w*.5,9,183,11,'Sans',622,'#fff8e4',5)
  for(let i=0;i<n;i++){
   let x=(i+.5)*w/n
   rectangle(g,x-9,20,18,9,hex(palette[i%palette.length]))
   textFit(g,String(10+i),x,37,19,7,'Sans',611,hex(tr),3)
  }
 })
}
