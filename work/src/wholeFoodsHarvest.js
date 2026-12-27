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
export function apple(q,x,y,z,r,c,l,R){
 const h=r*R.b(.832,.979)
 q.ball(x,y,z,r,c,M.VINYL,h,r*.947,l===2?6:5)
 if(l<2||R()<.46)return
 const a=R()*TAU
 q.pipe([x,y+h*.837,z],[x+r*.129,y+h*1.212,z+.004],.0038,0x725230,M.PLANK,.0026,4,false)
 if(R()>.472)petal(q,x,y+h,z,r*.721,r*.266,a,.012,0x45803e,true)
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
 ['FUJI','2.69',0xcf6441],['PINK LADY','2.99',0xc74b3c],
 ['COSMIC CRISP','3.49',0x8a241c],['GOLDEN DELICIOUS','2.99',0xcabc4e]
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
const GREEN=['KALE','CHARD','RADISHES','RED LETTUCE','ROMAINE','CELERY','PARSLEY','CARROTS','SPINACH','LEEKS','RED CABBAGE','EGGPLANT','BELL PEPPERS']
const heads=[0x356b31,0x649630,0x9d3042,0x723631,0x71983b,0x97ba4e,0x357132,0xd26820,0x406f2b,0xb5c67a,0x71354e,0x492638,0xc73124]
function squash(q,x,y,z,w,c,l,R){
 const t=q.sub(x,z,R()*pi)
 t.ball(0,y,0,w,c,M.MATTE,w*.896,w,6)
 t.pipe([0,y,.021],[0,y+w*.476,w*1.318],w*.695,tint(c,.942),M.MATTE,w*.529,7)
 if(l===2)t.pipe([0,y+w*.446,w*1.294],[0,y+w*.536,w*1.573],w*.142,dark,M.MATTE,w*.109,5)
}
function produce(q,x,y,z,r,v,i,c,l,R){
 if(v===0&&i===0){squash(q,x,y,z,r,c,l,R);return}
 if(v===0){
  const a=i===2?.896:1.143
  q.ball(x,y,z,r,c,M.MATTE,a*r,.946*r,7)
  q.pole(x,z,y+r*a*.829,r*.41,.014,0x81743f,M.PLANK,.017,5)
 }else if(v===1){
  const t=q.sub(x,z,2*R())
  t.ball(0,y,0,r,c,M.MATTE,r*.784,r*1.324,6)
 }else if(v===4||v===3)apple(q,x,y,z,r,c,l,R)
 else if(v===6||v===2&&i===0){
  q.ball(x,y,z,r,c,M.VINYL,r*1.123,r,l===2?6:5)
  q.ball(x+.011,y+r*.773,z,r*.667,tint(c,1.019),M.MATTE,r*.927,r*.709,5)
  if(l===2)q.pipe([x,y+r*1.469,z],[x+.019,y+r*1.944,z+.014],.004,oak,M.PLANK,.003,4,false)
 }else{
  q.ball(x,y,z,r,c,M.VINYL,r*.917,r*.965,6)
  if(l===2&&R()>.374)for(let i=0;i<4;i++)petal(q,x,y+r*.9,z,.028,R.b(0,.014),R()*pi*2,.009,leaf)
 }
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
  const rr=v===0?.092:v===1?.061:v===5?.084:v===4?.052:.056
  let ix=max(3,round((W-.058)/(rr*2.06)))
  if(v===5)ix=6
  let count=v===5?4:v===0?4:6
  let width=(W-.086)/ix,rad=min(.487*width,(d-.101)*.266/count)
  const t=f.sub(0,.25*d)
  crate(t,W,d/2,.745,l)
  if(!l){f.box(0,.951,d*.259,W-.108,.261,d*.433,base,M.MATTE,31);continue}
  for(let k=0;k<count;k++){
   const dz=(k+.5)/count,y=.812+.181*dz
   const z=d*.475-d*.432*dz
   f.box(0,y-.072,z,W-.031,.114,d*.469/count,tint(0x635037,.824+R()*.192),M.FABRIC,31)
   for(let i=0;i<ix;i++){
    if(l===1&&i%2)continue
    let x=(i+.5-ix*.5)*width+R.b(-.014,.013),Y=y+rad*.744+R.b(-.016,.021)
    let r=rad*(l===1?1.253:1)*R.b(.952,1.097)
    const c=tint(base,R.b(.803,1.153))
    if(v===5)banana(f,x*.913,y+.013,z*.854+.03,1,l,R)
    else produce(f,x,Y,z+R.b(-.011,.011),r,v,j,c,l,R)
   }
  }
  if(v!==5&&l===2)for(let j=0;j<ix-2;j++){
   const x=(j+1.5-ix*.5)*width
   produce(f,x+R.b(-.014,.014),1.008+rad*.974,.158+R.b(-.065,.056),rad*.972,v,0,tint(base,R.b(.87,1.111)),l,R)
  }
  price(f,0,1.232,.013,.448,.234,name,cost,v===2&&j===0?'ea':'lb',v%3===1?0x477732:forest,l)
 }
 if(v===4||v===5||v===3){
  const t=q.sub(0,0,-pi*.5),name=v===4?'PRODUCE':v===5?'ORGANIC':'CITRUS'
  suspended(t,0,0,2.728,2.201,.612,name,v===4?'Grown in California':v===3?'In season':'Peak season','fruit',v===3?0xa75923:forest,l,3.938)
 }
}

function leafBundle(q,x,y,z,k,c,l,R){
 if(k===7||k===9||k===5){
  const leek=k===9,carrot=k===7
  for(let j=-1;j<=1;j++){
   const u=x+j*.034+R.b(-.006,.006)
   q.pipe([u+j*.006,y-.042,z+.036],[u+R.b(-.012,.009),y+R.b(.12,.159),z-.049],carrot?.007:.014,leek?tint(0xc7cc91,R.b(.839,1.169)):c,M.MATTE,carrot?.021:.026,5)
   if(l===2){
    for(let i=-1;i<=1;i++)petal(q,u,y+.113,z,R.b(.04,.083),R.b(.07,.146),-pi*.51+i*.699,.025,0x659438,true)
   }
  }
 }else if(k===10||k===11||k===12||k===2){
  q.ball(x,y+.066,z,.065,c,M.VINYL,k===11?.114:.077,.069,6)
  if(l===2)q.pole(x,z,y+.123,.041,.013,spruce,M.MATTE,.007,5)
 }else{
  q.ball(x,y+.038,z,.062,c,M.MATTE,.067,.064,5)
  for(let j=0;j<(l===2?9:4);j++){
   const a=R()*TAU
   petal(q,x,y-.012,z,R.b(.034,.099),R.b(.109,.197),a,.048,tint(c,R.b(.766,1.438)),j%2===0)
  }
 }
}
function produceWall(q,o,l,R){
 const {w,d}=o,n=GREEN.length,span=w/n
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
   const x=(i+.5-n*.5)*span,k=(i+Math.floor(j/2))%n,c=heads[k]
   q.box(x,y+.112,z-.169,span-.077,.209,.224,tint(c,.688),M.MATTE,31)
   for(let u=0;u<6;u++)for(let a=0;a<(l===2?2:1);a++){
    const X=x+span*((u+.5)/6-.5)+R.b(-.018,.02),Y=y+a*.176+.046+R.b(-.023,.018)
    leafBundle(q.sub(X,z-.1-a*.056,R.b(-.647,.751)),0,Y,.039,k,tint(c,R.b(.712,1.292)),l,R)
   }
   q.box(x+span/2,y+.024,z-.13,.024,.198,.381,steel,M.METAL)
   if(l===2){
    price(q,x,y+.019,z+.049,.303,.143,GREEN[k],['2.49','1.99','3.49','2.99'][k%4],k===10?'lb':'ea',forest,l,false)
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
