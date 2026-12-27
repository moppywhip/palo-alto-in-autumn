// Produce and the flower stand nearest the Homer entrance. There are no
// outdoor tree-cutout surfaces in this room. Inside, even small leaves
// and petals have their own normals and stay still under the lights.
import {M,pi,TAU,sin,cos,max,min,tint,rng,round,abs,blend} from './palette.js'
import {sign} from './atlas.js'
import {forest,ink,leaf,paper,grain,silver,steel,wood,gilt,board,price,suspended,brand,shelfCard} from './wholeFoodsPrint.js'
const dark=0x343428,spruce=0x355735,oak=0x91643d,beech=0xca9762
function petal(q,x,y,z,len,rise,a,w,c,spine=false){
 const co=cos(a),si=sin(a)
 const p=(u,v,h)=>q.p(x+co*u*len-si*v*w,y+h,z+si*u*len+co*v*w)
 const A=p(0,0,0),B=p(.514,1,rise*.81),D=p(.52,-1,rise*.84),E=p(1,0,rise)
 const C=p(.558,0,rise*.669+w*.099)
 if(!spine)q.b.quad(A,B,E,D,c,M.MATTE)
 else{
  q.b.quad(A,B,E,C,c,M.MATTE)
  q.b.quad(A,C,E,D,tint(c,.832),M.MATTE)
 }
}
const pome=[
 [-.86,.18,-.97],[-.687,.652,-.694],[-.303,.891,-.307],[.168,1,.025],
 [.583,.896,.376],[.813,.623,.811],[.864,.336,.975],[.59,.021,.882]
]
const pear=[
 [-.838,.189,-.988],[-.653,.698,-.722],[-.203,.974,-.141],[.207,.926,.322],
 [.547,.643,.525],[1.073,.447,.209],[1.397,.353,.562],[1.481,.015,.931]
]
// Horizontal rings describe a wider shoulder and stem depression. A low
// frequency tint follows each fruit's cheek, with a little surface ribbing.
function fruit(f,y,r,profile,body,blush,l,R){
 const b=f.b,N=l===2?8:5,m=profile.length
 const h=r*R.b(.852,1.109),depth=r*R.b(.908,1.062),lean=R.b(-.121,.146),ph=R()*TAU
 const s=R.b(.109,.524),fall=R.b(.172,.326)
 b.space(N*m,N*(m-1)*6)
 for(let j=0;j<m;j++){
  const [u,size,slope]=profile[j]
  const ni=Math.sqrt(1-slope*slope),shift=u*h*lean
  for(let i=0;i<N;i++){
   const a=i*TAU/N,x=cos(a),z=sin(a)
   const ripple=size*(1+sin(3*a+ph)*.036+sin(5*a+ph)*.025)
   const col=blend(body,blush,s*(.59+.381*cos(a)+.13*sin(a*3+u)))
   const c=tint(col,.93+.101*sin(ph+a*8.82)+.113*max(0,slope))
   const p=f.p(x*ripple*r+shift,y+u*h,z*ripple*depth)
   const n=[ni*(f.u*x-f.v*z),slope,ni*(f.v*x+f.u*z)]
   const k=b.vert(p,n,c,M.VINYL,i/N,j/m,.72+min(.28,j*.119))
   if(j){
    const h=i===0?k+N-1:k-1
    b.idx(h-N,h,k);b.idx(h-N,k,k-N)
   }
  }
 }
 const top=profile.at(-1)[0]*h
 if(l===2&&R()>.168){
  const A=[lean*top,y+top-.003,0],B=[lean*top+R.b(-.011,.016),y+top+r*R.b(.355,.619),R.b(-.007,.013)]
  f.pipe(A,B,.0033,0x6d4624,M.PLANK,.0024,4,false)
  if(R()>.862)petal(f,B[0],B[1]-.004,B[2],r*.717,r*.264,R()*TAU,.013,0x4d7137,true)
 }
 if(l===2&&R()<fall){
  const d=.131*r,k=profile===pear?.798:.911
  // Small oval produce stickers are irregular in both position and stock.
  f.ball(r*k,y+h*(profile===pear?.176:.504),0,d,0xeae1af,M.MATTE,d*1.31,d*1.679,4)
  f.ball(r*(k+.042),y+h*(profile===pear?.231:.547),0,.91*d,0x377452,M.MATTE,.81*d,.937*d,4)
 }
}
export function apple(q,x,y,z,r,c,l,R){
 if(l<2)q.ball(x,y,z,r,c,M.VINYL,r*.887,r*.966,5)
 else fruit(q.sub(x,z,R()*TAU),y,r,pome,c,c>>16>152?0xe4c671:0xc4ba4b,l,R)
}
export function pumpkin(q,x,y,z,r,c,l,R){
 const h=R.b(.739,.844)*r,a=R()*pi
 if(!l){q.ball(x,y,z,r,c,M.MATTE,h,r,5);return}
 const n=l===2?7:5
 for(let j=0;j<n;j++){
  const A=a+j*TAU/n
  q.ball(x+r*.578*cos(A),y,z+r*.578*sin(A),r*.439,tint(c,R.b(.953,1.087)),M.VINYL,h,r*.439,5)
 }
 q.ball(x,y,z,.631*r,tint(c,.911),M.VINYL,h*.841,.631*r,5)
 q.pipe([x,y+h*.68,z],[x-.018,y+h*1.183,z+.007],r*.155,0x575835,M.PLANK,r*.087,6)
 if(l===2)q.pipe([x-.018,y+h*1.163,z+.007],[x-.006,y+h*1.356,z-.018],r*.088,0x776235,M.PLANK,r*.073,6)
}
export function banana(q,x,y,z,s,l,R){
 // Staggered hands with dark tips and the common green crown.
 let v=q.sub(x,z,R()*TAU,y)
 for(let i=-2;i<=2;i++){
  const f=v.sub(0,0,i*.224)
  const h=R.b(.009,.03)
  const c=tint(0xf3cd48,R.b(.934,1.091))
  f.pipe([0,.038,0],[.073,h,0],s*.015,0xd1c24a,M.MATTE,s*.024,5,false)
  f.pipe([.073,h,0],[.175,h+.027,0],s*.024,c,M.MATTE,s*.022,5,false)
  f.pipe([.175,h+.027,0],[.217,h+.066,.002],s*.022,c,M.MATTE,s*.009,5,false)
  if(l===2)f.pipe([.216,h+.066,.002],[.221,h+.077,.002],s*.009,0x744626,M.MATTE,s*.007,4)
 }
 v.pole(0,0,.022,.046,.031,0x849339,M.MATTE,.019,6)
}

const apples=[
 ['HONEYCRISP','3.49',0xb72c18],['GRANNY SMITH','2.49',0x96b843],
 ['RED GRAPES','3.99',0x733040],['PINK LADY','2.99',0xc74b3c],
 ['FUJI','2.69',0xb34c29],['GREEN GRAPES','3.49',0xb2bb68]
]
const harvest=[
 [['BUTTERNUT','1.99',0xd59e5e],['SPAGHETTI SQUASH','1.99',0xdfb949],['ACORN SQUASH','2.49',0x465834]],
 [['RED POTATOES','1.79',0xab5048],['YUKON GOLD','1.99',0xdbaa64],['SWEET POTATOES','2.49',0xc0713c]],
 [['AVOCADOS','1.99',0x425033],['TOMATOES','3.99',0xb92c19],['TOMATILLOS','2.99',0x739548]],
 [['NAVEL ORANGES','1.99',0xec8621],['GRAPEFRUIT','2.49',0xe4ad4b],['LEMONS','1.49',0xf5d539]],
 apples,
 [['BANANAS','0.89',0xe3c64f],['PLANTAINS','1.29',0x8fa545]],
 [['BARTLETT','2.49',0xb0bc53],['RED PEARS','3.49',0xb74630],['BOSC','2.99',0xbc9250]],
 [['PERSIMMONS','3.99',0xda6421],['POMEGRANATES','2.99',0xab2927]]
]
const GREEN=['KALE','CHARD','RADISHES','RED LETTUCE','ROMAINE','CELERY','PARSLEY','CARROTS','SPINACH','LEEKS','RED CABBAGE','EGGPLANT','BELL PEPPERS',
 'CILANTRO','GREEN ONIONS','BROCCOLI','CAULIFLOWER','RAINBOW CHARD','BEETS','YELLOW PEPPERS']
const heads=[0x356b31,0x649630,0x9d3042,0x723631,0x71983b,0x97ba4e,0x357132,0xd26820,0x406f2b,0xb5c67a,0x71354e,0x492638,0xc73124,
 0x508139,0x8fb264,0x347138,0xe9e2ba,0x45813e,0x813b4d,0xf1bf39]
function squash(q,x,y,z,w,c,l,R){
 const t=q.sub(x,z,R()*pi)
 t.ball(0,y,0,w,c,M.MATTE,w*.896,w,6)
 t.pipe([0,y,.021],[0,y+w*.476,w*1.318],w*.695,tint(c,.942),M.MATTE,w*.529,7)
 if(l===2)t.pipe([0,y+w*.446,w*1.294],[0,y+w*.536,w*1.573],w*.142,dark,M.MATTE,w*.109,5)
}
function citrus(q,x,y,z,r,i,c,l,R){
 const lemon=i===2
 const f=q.sub(x,z,R()*TAU)
 const h=r*R.b(.827,1.041)
 f.ball(0,y,0,r,c,M.MATTE,h,r*(lemon?1.369:.988),7)
 if(l<2)return
 if(!lemon){
  f.ball(0,y+h*.943,0,.007,0x7f8235,M.MATTE,.004,.008,4)
  if(R()>.914)petal(f,0,y+h,0,.039,.021,.418,.015,0x5e822f,true)
 }else{
  for(let s of [-1,1])f.ball(0,y,s*r*1.283,.014,c,M.VINYL,.013,.019,5)
 }
}
function tomato(q,x,y,z,r,i,c,l,R){
 const t=q.sub(x,z,R()*TAU)
 if(i===0){
  // Dark mottled, slightly pointed avocado skins.
  t.ball(0,y,0,r,c,M.MATTE,r*1.307,r*.856,7)
  t.ball(.004,y+r*.743,0,r*.766,tint(c,.843),M.MATTE,r*.861,r*.634,5)
  if(l===2){
   t.pole(.006,0,y+r*1.438,.013,.009,0x7a5635,M.PLANK,.007,5)
   for(let n=0;n<3;n++)t.ball((R()-.5)*r*.534,y+r*.653,r*.688,.0037,tint(c,1.316),M.MATTE,.007,.006,4)
  }
  return
 }
 const tomatillo=i===2
 const skin=tomatillo?c:blend(c,0xd8921f,R()>.913?.719:R.b(.011,.19))
 t.ball(0,y,0,r,skin,M.VINYL,r*.861,r*.974,7)
 if(l===2){
  if(!tomatillo)t.pole(.002,0,y+r*.671,.019,.006,spruce,M.MATTE,.003,5)
  for(let j=0;j<5;j++){
   const a=TAU*j/5
   if(tomatillo)petal(t,r*.456*cos(a),y-r*.178,r*.456*sin(a),r*.694,r*1.471,a,.028,tint(0xb4b264,R.b(.841,1.186)),true)
   else petal(t,0,y+r*.86,0,r*R.b(.413,.926),R.b(-.004,.013),a,.009,spruce)
  }
 }
}
function produce(q,x,y,z,r,v,i,c,l,R){
 if(v===0&&i===0){squash(q,x,y,z,r,c,l,R);return}
 if(v===0){
  const a=i===2?.896:1.143
  q.ball(x,y,z,r,c,M.MATTE,a*r,.946*r,7)
  q.pole(x,z,y+r*a*.829,r*.41,.014,0x81743f,M.PLANK,.017,5)
 }else if(v===1){
  const t=q.sub(x,z,2*R()),d=i===2?R.b(1.323,1.717):R.b(.985,1.275)
  t.ball(0,y,0,r,c,M.MATTE,r*.808,r*d,6)
  if(l===2&&R()>.565)t.ball(.016,y+r*.746,r*.188,.008,tint(c,.433),M.MATTE,.007,.004,4)
 }else if(v===2)tomato(q,x,y,z,r,i,c,l,R)
 else if(v===3)citrus(q,x,y,z,r,i,c,l,R)
 else if(v===4)apple(q,x,y,z,r,c,l,R)
 else if(v===6)fruit(q.sub(x,z,R()*TAU),y,r,pear,c,i===2?0x995135:0xdbc067,l,R)
 else{
  const pom=i===1
  q.ball(x,y,z,r,c,M.VINYL,r*(pom?.963:.786),r*.965,7)
  if(l===2&&pom)q.pole(x,z,y+r*.842,r*.382,r*.098,tint(c,.698),M.MATTE,r*.218,6,false)
  else if(l===2)for(let i=0;i<4;i++)petal(q,x,y+r*.772,z,.031,R.b(.005,.017),R()*pi*2,.012,0x40592f,true)
 }
}
function grapeBag(g,y,c,l,R){
 const w=R.b(.093,.114),d=R.b(.072,.087)
 g.ball(0,y+.079,0,w,c,M.VINYL,.087,d,6)
 if(l<2)return
 const h=R.b(.208,.259)
 for(let i=0;i<32;i++){
  const t=i/32,a=2.4*i,z=sin(a),x=cos(a)
  const r=R.b(.017,.024),edge=.88*min(1,.49+1.22*sin(t*pi))
  g.ball(x*w*edge,y+.025+t*.128,z*d*edge,r,tint(c,R.b(.682,1.297)),M.VINYL,r*1.219,r,4)
 }
 // Transparent folded sides and a pale seam under a perforated handle.
 const p=(x,y0,z)=>g.p(x*w,y+y0,z*d)
 for(let s of [-1,1]){
  g.b.quad(p(-1,.007,1.13*s),p(1,.007,1.13*s),p(1.037,h,.114*s),p(-.902,h,.107*s),0x39ff06,78)
  g.b.quad(p(1.034*s,.008,-1),p(1.055*s,.008,1),p(1.037*s,h,.131),p(.917*s,h,-.157),0x49ff06,78)
 }
 g.box(0,y+h,0,2*w,.014,.011,0x96c595,M.MATTE)
 g.disk(.036,y+.074,d*.989,.03,.024,paper,M.MATTE,7)
 g.disk(.036,y+.074,d*.996,.017,.018,forest,M.MATTE,6)
 g.ring(0,y+h+.006,0,.03,.025,.006,paper,M.MATTE,7)
}
function crate(q,w,d,h=0,l=2){
 q.box(0,h-.022,0,w-.023,.038,d-.028,0x5d4633,M.PLANK,31)
 for(let s of [-1,1]){
  q.box(0,h+.038,s*(d/2-.014),w-.01,.113,.031,oak,M.PLANK)
  q.box(s*(w/2-.022),h+.037,0,.029,.112,d,grain,M.PLANK)
  if(l===2){
   q.box(0,h+.104,s*(d/2-.014),w,.032,.039,beech,M.PLANK)
   for(let t of [-1,1])q.box(t*(w/2-.052),h+.028,s*(d/2-.033),.041,.132,.031,beech,M.PLANK)
  }
 }
}
function produceSign(v){
 return [['FALL SQUASH','Locally grown'],['ROOTS','Seasonal vegetables'],['ORGANIC','California grown'],
  ['CITRUS','Bright & sweet'],['APPLES','Peak season'],['BANANAS','Organic'],['PEARS','Western orchards'],['SEASONAL','Farm fresh']][v]
}
function stand(q,o,l,R){
 const {w,d,v}=o,S=harvest[v],n=v===5?2:v===7?2:3,W=w/n
 q.box(0,.385,0,w-.076,.582,d-.078,0x71482c,M.PLANK,31)
 q.box(0,.083,0,w-.198,.167,d-.186,ink,M.METAL,31)
 q.box(0,.701,0,w,.098,d,oak,M.PLANK)
 q.box(0,.803,0,w-.091,.122,d*.42,oak,M.PLANK)
 if(l)for(let s of [-1,1]){
  for(let k=0;k<4;k++)q.box(0,.201+k*.13,s*(d*.5-.037),w-.066,.107,.06,tint(grain,.814+.136*(k%2)),M.PLANK)
  for(let j=-1;j<=1;j++)q.box(j*(w*.5-.056),.404,s*(d*.5-.013),.063,.598,.076,steel,M.METAL)
  for(let k=0;k<4;k++)q.box(s*(w*.5-.039),.209+k*.127,0,.054,.109,d-.106,wood,M.PLANK)
  const f=q.sub(s*w*.49,0,-s*pi/2)
  board(f,0,.435,.061,min(d*.791,1.27),.376,produceSign(v)[0],produceSign(v)[1],'',forest,1)
 }
 for(let s of [-1,1])for(let u=0;u<n;u++){
  const j=(u+(s>0?n:0))%S.length,[name,cost,base]=S[j],f=q.sub(W*(u+.5-n*.5),0,s===1?0:pi)
  const grapes=v===4&&(j===2||j===5)
  const rr=grapes?.112:v===0?.092:v===1?.061:v===5?.084:v===4?.053:v===3&&j===1?.071:.056
  let ix=max(3,round((W-.058)/(rr*2.036)))
  if(v===5)ix=6
  const count=grapes?4:v===5?4:v===0?4:v===1?5:v===3&&j!==1?7:6
  const width=(W-.106)/ix,depth=d*.428/count,rad=min(.51*width,.538*depth)
  const t=f.sub(0,.25*d)
  crate(t,W,d/2,.745,l)
  if(!l){f.box(0,.951,d*.259,W-.108,.261,d*.433,base,M.MATTE,31);continue}
  // The bin pitches up towards its center rail. Each shallow slope varies
  // and the layers above it can have a scoop taken from the front.
  const stock=R(),scoopAt=R.b(-.28,.28)*W,gaps=R.b(.047,.143)
  const bed=z=>.801+.172*(d*.467-z)/(d*.427)
  const front=d*.473
  for(let k=0;k<count;k++){
   const z=front-depth*(k+.5),y=bed(z)
   f.box(0,y-.074,z,W-.056,.125,depth+.022,tint(0x57432e,.724+R()*.291),M.FABRIC,31)
   for(let i=0;i<ix;i++){
    if(l===1&&i%2)continue
    const trough=abs((i+.5-ix*.5)*width-scoopAt)<.119
    if(!grapes&&k===0&&stock<.135&&trough)continue
    if(grapes&&k===0&&i===2&&s>0)continue
    const phase=(k%2-.5)*min(width*.238,.026)
    let x=(i+.5-ix*.5)*width+phase+R.b(-.013,.013)
    const Z=z+R.b(-.018,.019),r=rad*(l===1?1.165:1)*R.b(.875,1.076)
    const c=tint(base,R.b(.781,1.167))
    if(v===5)banana(f,x*.9,y+.004,z*.853+.061,1,l,R)
    else if(grapes)grapeBag(f.sub(x,Z,R.b(-.231,.319)),y-.016,c,l,R)
    else produce(f,x,y+r*.704+R.b(-.011,.007),Z,r,v,j,c,l,R)
   }
  }
  if(!grapes&&v!==5&&l===2){
   const fullness=stock*.373+.171
   for(let k=0;k<count-1;k++)for(let i=0;i<ix-1;i++){
    const x=(i+1-ix*.5)*width,z=front-depth*(k+1)
    const edge=min(k,ix-i-2,i)
    const trough=abs(x-scoopAt)<.143&&k<3
    const chance=fullness+.042*k-(edge===0?.264:0)-gaps
    if(R()>chance||trough)continue
    const r=rad*R.b(.842,1.059)
    const Y=bed(z)+rad*(v===0?1.792:v===6||v===2&&j===0?2.042:1.943)
    produce(f,x+R.b(-.016,.016),Y+R.b(-.014,.016),z+R.b(-.019,.019),r,v,j,tint(base,R.b(.814,1.193)),l,R)
   }
  }
  const label=f.sub(R.b(-.053,.057),.021,R.b(-.044,.044))
  price(label,0,1.227,.014,.439,.237,name,cost,v===2&&j===0?'ea':'lb',v%3===1?0x477732:forest,l)
 }
 if(v===4||v===5||v===3){
  const t=q.sub(0,0,-pi*.5),name=v===4?'PRODUCE':v===5?'ORGANIC':'CITRUS'
  suspended(t,0,0,2.728,2.201,.612,name,v===4?'Grown in California':v===3?'In season':'Peak season','fruit',v===3?0xa75923:forest,l,3.938)
 }
}

// Fold the blade about a pale midrib. The outer leaf curls back, the tip
// rolls sideways and the two margins kink independently.
function ruffle(q,x,y,z,a,w,h,c,R,red=false){
 const ca=cos(a),sa=sin(a)
 const curl=R.b(.16,.39),reach=R.b(.51,.81),lean=R.b(-.364,.389)*h
 function p(s,d,v){return q.p(x+ca*s-sa*d,y+v,z+sa*s+ca*d)}
 const A=p(0,0,0),B=p(reach*h*.32,lean*.25,h*.534),C=p(reach*h*.72,lean*.679,h)
 const tip=p(h*reach,lean,h*(1-curl*.401))
 for(let s of [-1,1]){
  const D=p(h*reach*.201,lean*.231+s*w*.632,h*.493)
  const E=p(h*reach*.466,lean*.516+s*w*R.b(.747,1.218),h*.813)
  const F=p(h*reach*.836,lean*.796+s*w*R.b(.623,.834),h*R.b(.842,1.036))
  const col=tint(c,s===1?.929:1.105)
  q.b.tri(A,B,D,col,M.MATTE)
  q.b.quad(D,B,C,E,col,M.MATTE)
  q.b.quad(E,C,tip,F,tint(col,1.12),M.MATTE)
 }
 if(R()<.566){
  const rib=red?0x974253:blend(c,0xd5d982,.471)
  q.b.tri(A,p(reach*h*.302,lean*.25-.004,h*.55),p(reach*h*.302,lean*.25+.004,h*.55),rib,M.MATTE)
  q.b.tri(C,p(reach*h*.302,lean*.25+.004,h*.55),p(reach*h*.302,lean*.25-.004,h*.55),rib,M.MATTE)
 }
}
function leafBundle(q,x,y,z,k,c,l,R){
 const r=R.b(.836,1.114)
 if(k===7||k===9||k===5||k===14){
  const leek=k===9,carrot=k===7
  const lift=leek?.228:k===14?.152:.19
  for(let j=-1;j<=1;j++){
   const u=x+j*.037+R.b(-.006,.006),y1=y+lift*r+R.b(-.023,.018)
   q.pipe([u+j*.008,y-.047,z+.037],[u+R.b(-.014,.016),y1,z-.053],carrot?.007:.016,leek?tint(0xd3d9ac,R.b(.863,1.064)):c,M.MATTE,carrot?.022:.024,5)
   if(l===2){
    for(let i=-1;i<=1;i++)petal(q,u,y1-.03,z-.031,R.b(.04,.083),R.b(.059,.123),-pi*.51+i*.622,.025,tint(0x66913a,R.b(.765,1.208)),i===0)
   }
  }
  if(l===2&&R()>.37)q.box(x,y+.073,z,.119,.012,.044,k===7?0x713b57:0x34476c,M.MATTE)
 }else if(k===10||k===11||k===12||k===2||k===15||k===16||k===18||k===19){
  const radish=k===2||k===18,pepper=k===12||k===19
  const r0=radish?.042:pepper?.059:k===11?.052:.078
  const h=k===11?.124:k===16?.078:pepper?.081:.073
  const center=y+h*.824
  q.ball(x,center,z,r0*r,c,M.VINYL,h*r,r0*r,6)
  if(l===2){
   if(radish){
    for(let j of [-1,1])q.ball(x+j*.044,center-.024,z+.034,r0*.788,c,M.VINYL,h*.61,.036,5)
    for(let j=0;j<4;j++)petal(q,x,center+.039,z,.083,R.b(.046,.154),j*1.66,.038,tint(0x5f8c3f,R.b(.754,1.141)),true)
   }else if(pepper){
    for(let s of [-1,1])q.ball(x+s*.031,center,z+.018,.038,tint(c,R.b(.846,1.166)),M.VINYL,.068,.043,5)
    q.pipe([x,center+.061,z],[x-.018,center+.109,z-.005],.011,spruce,M.MATTE,.006,5)
   }else if(k===11){
    q.pole(x,z,center+h*.753,.043,.018,spruce,M.MATTE,.011,5)
   }else if(k===15||k===16){
    for(let j=0;j<4;j++){
     let a=j*1.571
     q.ball(x+.041*cos(a),center+.041,z+.047*sin(a),.042,tint(c,R.b(.793,1.246)),M.MATTE,.053,.041,5)
    }
    for(let j=0;j<4;j++)petal(q,x,y-.026,z,.087,.137,j*1.564,.062,leaf,true)
   }else{
    for(let j=0;j<5;j++)ruffle(q,x,y+.018,z,j*1.254,.047,.11,tint(c,R.b(.886,1.227)),R)
   }
  }
 }else{
  q.ball(x,y+.037,z,.061*r,tint(c,.773),M.MATTE,.073,.069,5)
  const n=l===2?7:5
  for(let j=0;j<n;j++){
   const a=R()*TAU,u=R.b(.119,.201)*r
   let col=tint(c,R.b(.725,1.375))
   if(j<4&&l===2)ruffle(q,x,y+.021,z,a,.04,u,col,R,k===1||k===3||k===17)
   else petal(q,x,y-.009,z,R.b(.049,.116),u,a,.054,col,j%2===0)
  }
 }
}
const wallPattern=[
 [3,4,5,9,8,1,14,7,2,10,15,12,11],
 [0,17,13,8,4,5,9,7,18,2,16,19,12],
 [1,4,3,0,6,8,7,5,9,10,16,12,19],
 [0,1,4,17,13,6,7,9,14,18,15,11,12]
]
function produceWall(q,o,l,R){
 const {w,d}=o,n=13,span=w/n
 q.box(0,.184,0,w,.355,d-.046,wireColor,M.METAL)
 q.box(0,1.364,-d*.435,w,2.42,.147,ink,M.METAL)
 q.box(0,2.445,0,w,.244,d,steel,M.METAL)
 q.box(0,2.467,d*.469,w,.157,.089,ink,M.METAL)
 q.box(0,2.322,.381,w,.053,.166,0xc5d1b1,M.GLOW)
 for(let u=-1;u<=1;u++)board(q,u*w/3,2.986,0,w/3-.028,.832,['FRESH GREENS','ORGANIC','VEGETABLES'][u+1],
   ['Leafy greens','Produce','In season'][u+1],'fruit',forest,l)
 for(let a of [-1,1])q.box(a*(w*.5-.021),1.315,0,.078,2.509,d,ink,M.METAL)
 for(let j=0;j<4;j++){
  const y=.431+j*.462,z=.512-j*.176
  q.box(0,y-.043,(z-d*.428)/2,w,.079,d*.428+z,0x353c33,M.METAL)
  q.box(0,y+.009,z,w,.097,.069,ink,M.METAL)
  if(l)for(let i=0;i<n;i++){
   const x=(i+.5-n*.5)*span,k=wallPattern[j][i],c=heads[k]
   const count=k===10||k===16?5:6
   q.box(x,y+.092,z-.235,span-.042,.163,.232,tint(c,.488),M.MATTE,31)
   q.box(x,y+.061,z-.05,span-.036,.043,.117,0x323a2d,M.METAL)
   const trough=R.b(-.397,.417),low=R()<.238
   for(let u=0;u<count;u++)for(let a=0;a<(l===2?2:1);a++){
    const kx=(u+.5)/count-.5
    if(low&&a===1&&abs(kx-trough)<.162)continue
    const X=x+span*(kx+(a===1?-.024:.023))+R.b(-.018,.02)
    const Y=y+a*(k===9||k===7||k===5?.112:.155)+.057+R.b(-.024,.014)
    leafBundle(q.sub(X,z-.133-a*.093+R.b(-.029,.026),R.b(-.771,.782)),0,Y,.032,k,tint(c,R.b(.739,1.193)),l,R)
   }
   q.box(x+span/2,y+.023,z-.131,.024,.198,.381,steel,M.METAL)
   if(l===2){
    if(j===0||k!==wallPattern[j-1][i]){
     const group=R()>.828?0x7f3d28:forest
     price(q,x+R.b(-.057,.053),y+.019,z+.053,.298,.137,GREEN[k],['2.49','1.99','3.49','2.99'][k%4],
      k===10||k===11||k===15?'lb':'ea',group,l,false)
    }else shelfCard(q,x+.143,y+.001,z+.052,i%5,false,.131,.056)
    for(let j of [-1,1])q.front(x+j*.333,y+.009,z+.038,.184,.006,steel,M.METAL)
   }
  }
 }
}
const wireColor=0x4e5146
const bouquets=[
 [0xe5c441,0x6a3313,12,1.08],[0xf5eee4,0xf2ba54,6,1.164],[0xba3954,0x983943,8,.72],
 [0x8d566e,0x4c2235,11,.884],[0xe7a186,0xebc15b,8,.921],[0x8670ad,0xf0d478,6,.708],
 [0xefe4c4,0xbf8733,5,.961],[0x9e3043,0x501d23,9,1.051]
]
function bloom(q,x,y,z,r,k,l,R){
 let [petalColor,core,n,s]=bouquets[k],c=tint(petalColor,R.b(.877,1.144))
 let a=R()*TAU
 for(let j=0;j<n;j++){
  const yaw=a+TAU*j/n
  petal(q,x,y,z,r*s*(l===2?.992:.979),r*(R.b(.12,.468)+(k===2?.29:0)),yaw,r*(k===1?.338:.278),j%2?tint(c,.954):c,j%2===0&&l===2)
 }
 q.ball(x,y+.007,z,r*.366,core,M.MATTE,r*.293,r*.352,5)
}
export function stems(q,base,r,h,k,l,R,n=7){
 const c=[0x517340,0x456436,0x659440,0x587635][k%4]
 if(!l){q.ball(0,base+h,0,r*1.5,bouquets[k][0],M.MATTE,.144,r*1.5,5);return}
 const t=q.sub(0,0,R()*TAU)
 for(let j=0;j<n;j++){
  const a=R.b(-.33,.31)+j*TAU/n,w=R.b(.62,1.42)*r
  let y=base+h*R.b(.73,1.27),x=cos(a)*w,z=sin(a)*w
  t.pipe([.314*x,base,.314*z],[x,y,z],.006,c,M.MATTE,.004,4,false)
  const lark=k===5
  for(let i=-1;i<=1;i++){
   const u=R.b(.298,.747)
   petal(t,x*u,base+(y-base)*u,z*u,r*R.b(.713,1.116),r*R.b(.704,1.669),a+i*.976,r*.244,tint(c,R.b(.803,1.324)),i===0)
  }
  bloom(t,x,y,z,R.b(.058,.096),k,l,R)
  if(lark&&l===2)for(let k=1;k<3;k++)bloom(t,x*.986,y-k*.071,z*.913,.046,5,l,R)
 }
}
function flowers(q,o,l,R){
 const {w,d,v}=o
 q.box(0,.131,0,w-.104,.218,d-.103,0x643e29,M.PLANK,31)
 q.box(0,.321,0,w-.036,.146,d-.044,grain,M.PLANK)
 q.box(0,.477,0,w-.101,.268,d*.482,oak,M.PLANK)
 const N=round(w/.412)
 for(let i=0;i<N;i++)for(let j=-1;j<=1;j++){
  const x=(i+.5-N/2)*w/N,z=j*d*.327,h=j===0?.596:.384
  const k=(i+3*j+8+v*3)%8,vase=q.sub(x,z,R.b(-.188,.188))
  const C=j===0?0x303027:0x41403a
  vase.pole(0,0,h,.256,.121,C,M.METAL,.178,9)
  vase.pole(0,0,h+.247,.023,.191,steel,M.METAL,.184,9)
  vase.pole(0,0,h+.266,.009,.172,0x252c1f,M.MATTE,.166,8)
  stems(vase,h+.252,.123,j===0?.719:.582,k,l,R,l===2?11:5)
  if(!l)continue
  // Kraft and translucent sleeves flare around tightly gathered stems.
  if((i+j+1)%2===0){
   vase.pole(0,0,h+.286,.236,.067,0xd7ae79,M.MATTE,.169,8,false)
   vase.pole(0,0,h+.352,.197,.096,0x98ff3a,78,.211,8,false)
  }
  if(j===1&&i%2===0)price(vase,0,h+.711,.149,.231,.169,['SUNFLOWERS','LILIES','ROSES','PROTEA','SEASONAL','LARKSPUR','LILIES','SUNFLOWERS'][k],
   ['9.99','8.49','12.99'][k%3],'ea',forest,l)
 }
 if(l){
  q.box(0,.176,d/2-.016,w-.073,.242,.043,oak,M.PLANK)
  for(let i of [-1,1])sign(q.sub(0,0,i>0?0:pi),0,.199,d*.5+.009,1.261,.142,v?'FRESH CUT FLOWERS':'FLORAL',paper,'Sans',720,3)
  if(!v)suspended(q,0,0,2.722,1.886,.569,'FLORAL','Fresh from the growers','rose',0x864357,l,4.497)
 }
}

function barrel(q,o,l,R){
 const c=o.v==='honey'?0xb46824:0x73502f
 q.pole(0,0,.043,.466,.421,grain,M.PLANK,.494,13)
 q.pole(0,0,.508,.39,.494,grain,M.PLANK,.422,13)
 for(let y of [.151,.763])q.pole(0,0,y,.054,.463,steel,M.METAL,.467,13)
 q.pole(0,0,.853,.098,.522,oak,M.PLANK,.526,15)
 if(!l)return
 const honey=o.v==='honey'
 for(let i=0;i<3;i++){
  const n=[14,8,3][i]
  for(let j=0;j<n;j++){
   const a=TAU*j/n,x=cos(a)*(.408-.154*i),z=sin(a)*(.408-.154*i),h=.951+i*.077
   const v=q.sub(x,z,a-pi/2)
   v.pole(0,0,.949,h-.946,.072,wood,M.PLANK,.072,6)
   v.pole(0,0,h,.128,.064,c,M.VINYL,.068,7)
   v.pole(0,0,h+.124,.021,.069,honey?gilt:paper,M.METAL,.069,8)
   v.front(0,h+.066,.066,.088,.079,0xf4e4b4,M.MATTE)
   if(l===2)sign(v,0,h+.069,.071,.078,.027,honey?'HONEY':'OATS',ink,'Georgia',620,.6)
  }
 }
 q.pole(0,0,.958,.588,.013,ink,M.METAL)
 price(q,0,1.507,.019,.409,.269,honey?'HONEY':'GRANOLA',honey?'9.99':'5.49','ea',0x965723,l)
}
function fall(q,o,l,R){
 const {w,d}=o
 q.box(0,.267,0,w-.098,.494,d-.119,grain,M.PLANK)
 q.box(0,.061,0,w-.131,.116,d-.182,ink,M.METAL)
 q.box(0,.534,0,w,.113,d,oak,M.PLANK)
 crate(q,w,d,.59,l)
 for(let j=0;j<3;j++)for(let i=0;i<4;i++){
  let x=(i-1.5)*.419+R.b(-.028,.028),z=(j-1)*.406+R.b(-.027,.026)
  pumpkin(q,x,.749,z,R.b(.18,.206),R.pick([0xe78021,0xcf5513,0xe69a42,0xde6e18]),l,R)
 }
 if(l){
  for(let i=0;i<5;i++)pumpkin(q,(i-2)*.308,.981,.101*sin(i*3.971),R.b(.117,.164),i%2?0xecd4a5:0xec8627,l,R)
  for(let s of [-1,1]){
   let f=q.sub(0,0,s<0?0:pi)
   board(f,0,.293,d*.5-.017,1.28,.338,'PUMPKINS','Local harvest','',0x944127,l)
  }
  q.pole(0,0,.701,.784,.022,ink,M.METAL)
  price(q,0,1.466,.019,.578,.354,'PUMPKINS','6.99','ea',0xa5451f,l)
 }
}
function scale(q,o,l){
 q.box(0,.433,0,.438,.857,.419,oak,M.PLANK)
 q.box(0,.869,0,.569,.061,.558,steel,M.METAL)
 q.pole(0,0,.903,.064,.183,ink,M.METAL,.168,8)
 q.pole(0,0,.962,.059,.151,silver,M.CHROME,.218,11)
 q.pole(.191,-.214,.896,.431,.022,steel,M.METAL)
 q.box(.069,1.361,-.212,.357,.216,.077,ink,M.METAL)
 q.front(.069,1.361,-.17,.324,.176,0x8fa890,M.GLOW)
 if(l)sign(q,.062,1.365,-.165,.261,.094,'0.00 lb',ink,'Narrow',640,1)
}
export function harvestDisplay(q,o,l){
 const R=rng(774+o.x*642+o.z*432.8)
 if(o.kind==='chiller')produceWall(q,o,l,R)
 else if(o.kind==='floral')flowers(q,o,l,R)
 else if(o.kind==='farm')stand(q,o,l,R)
 else if(o.kind==='scale')scale(q,o,l)
 else if(o.kind==='barrel')barrel(q,o,l,R)
 else fall(q,o,l,R)
}
