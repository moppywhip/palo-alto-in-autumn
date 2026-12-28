// Black dinner jacket in the 468 window. The machine faces the end
// of the hanging run so that the hand wheel reads in silhouette from
// inside the public part of the cleaner's shop.
import {M,pi,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {vessel} from './ceramic.js'
import {atPair} from './university460Plan.js'
import {garment,rowClothes} from './universityGarments.js'
import {tailor,adjustBench} from './university468Plan.js'

const navy=0x2a303f,tweed=0x5b5550,blue=0x788da5,midnight=0x262634
const black=0x272327,red=0x9b3833,teal=0x32625a,camel=0xb5754d,ivory=0xeee5d7
const oak=0x975d38,honey=0xb68455,drawer=0x65432e,white=0xf8f4ec,silver=0xc1bfb5
const brass=0xb49362,beige=0xe4c697,mint=0xb6c6b8,olive=0x6d7257
const wood=M.MAPLE,metal=M.METAL,chrome=M.CHROME,sides=[-1,1]
function jacket(f,l){
 f.box(-.724,.253,-.689,1.357,.506,1.006,0x624638,wood)
 f.box(-.724,.511,-.689,1.375,.028,1.023,0xc3956d,wood)
 const a=f.sub(-.46,-.731,-.08)
 a.pole(0,0,.52,.031,.167,drawer,wood)
 a.pole(0,0,.547,.732,.023,brass,chrome)
 vessel(a,0,1.239,0,.273,.713,.134,beige,M.FABRIC,
  [[.813,0],[.73,.253],[.937,.609],[1,.738],[.41,.888],[.364,1]],12)
 a.ball(0,1.963,0,.047,drawer,wood,.035,.048,8)
 garment(a.sub(0,0,0,1.918),l,navy,.798)
 if(l){
  a.beam([-.061,1.823,.103],[-.011,1.799,.131],.037,.039,red,M.FABRIC)
  a.beam([.055,1.819,.106],[-.011,1.799,.128],.036,.034,red,M.FABRIC)
  a.front(.123,1.645,.119,.096,.031,ivory,M.FABRIC)
  for(let i=0;i<3;i++){
   a.box(.13,.532+i*.031,.286,.268,.028,.192,[teal,beige,white][i],M.FABRIC)
   a.box(.153,.556+i*.031,.327,.116,.011,.091,i?white:teal,M.FABRIC)
  }
 }
}
function presser(p,l){
 // Cantilever steam table with its rounded linen-covered nose.
 p.box(0,.123,0,.441,.219,.725,mint,metal)
 p.box(0,.541,-.16,.257,.643,.386,mint,metal)
 p.box(0,.876,0,.439,.156,1.382,white,M.FABRIC)
 p.ball(0,.873,.661,.218,white,M.FABRIC,.081,.202,8)
 p.beam([0,.491,-.491],[0,1.331,-.612],.127,.234,silver,metal)
 p.beam([0,1.307,-.476],[0,1.563,.586],.089,.294,silver,metal)
 if(l){
  p.beam([0,1.226,-.548],[0,1.492,.671],.057,.358,navy,metal)
  p.pipe([.262,1.457,.393],[-.262,1.457,.393],.014,silver,chrome)
  p.pipe([.188,.938,-.523],[.182,1.944,-.684],.009,silver,metal)
  p.box(.16,.425,.218,.084,.146,.249,camel,metal)
 }
}
function conveyor(f,l){
 const c=0x8b897e
 f.box(-1.301,.059,-3.945,.552,.125,1.968,oak,wood)
 for(let d of [3.093,4.828]){
  f.pole(-1.307,-d,.092,1.973,.017,silver,chrome)
  f.box(-1.378,2.016,-d,.357,.057,.072,c,metal)
 }
 rowClothes(f.sub(-1.309,-3.965,-pi/2,1.974),l,276,1.827,[beige,tweed,midnight,blue,olive,red],true)
 f.box(-1.307,2.035,-3.961,.374,.072,1.974,oak,wood)
 sign(f.sub(-1.112,-3.946,-pi/2),0,2.04,.002,.934,.059,'HOLD',white,'Narrow',540,15)
 const rail=[navy,white,beige,tweed,olive,midnight,ivory,blue]
 for(let s of sides){
  const q=f.sub(s*1.298,-9.463,s*pi/2)
  q.box(0,2.086,.016,4.893,.137,.211,silver,metal)
  q.box(0,2.188,.082,4.811,.044,.059,red,metal)
  for(let d of [-2.137,-.036,2.213])q.pole(d,.029,2.127,.656,.019,c,metal)
  for(let i=0;i<2;i++){
   if(!l)continue
   const z=-1.237+2.446*i
   rowClothes(q.sub(z,0,0,1.997),l===2?1:l,41*s+9*i,2.455,s===-1?rail:rail.slice().reverse(),true)
  }
  const p=q.sub(0,0,-s*pi/2)
  p.box(0,.169,-.056,.412,.327,4.532,tint(c,.841),metal,31)
 }
 for(let i=0;i<2;i++)presser(f.sub(.204,-9.262-2.241*i),l)
 f.box(-.229,1.196,-12.938,1.044,2.308,.122,0x66503e,wood)
 f.box(-.312,1.554,-12.855,.505,.472,.023,0x51515a,M.GLASS)
 f.ball(-.602,1.041,-12.817,.038,silver,chrome)
}
function spools(p,l,n,colours){
 for(let i=0;i<n;i++){
  const h=.069+(i%3)*.006,x=i*.059,c=colours[i%colours.length]
  p.pole(x,0,0,h,.027,c,M.FABRIC,.023,9)
  if(l)p.pole(x,0,h,.009,.026,ivory,metal,.027,8)
 }
}
function machine(q,l){
 q.box(0,.705,0,1.23,.056,.674,0xd7cdbb,wood)
 for(let s of sides){
  q.box(s*.493,.368,.042,.053,.687,.444,teal,metal)
  q.box(s*.493,.044,.013,.06,.067,.579,mint,metal)
 }
 q.box(-.086,.072,-.016,.183,.047,.264,black,metal)
 q.beam([.007,.101,-.008],[.161,.696,.006],.021,.021,silver,metal)
 q.box(.088,.741,-.044,.722,.021,.263,silver,chrome)
 q.box(.259,.876,.027,.146,.282,.158,mint,metal)
 q.box(.038,1.039,.037,.53,.124,.166,mint,metal)
 q.box(-.214,.99,.027,.097,.204,.155,mint,metal)
 q.pipe([.341,1.033,.024],[.386,1.033,.024],.072,silver,chrome,.071,10)
 if(!l)return
 q.pole(-.217,.002,.753,.168,.008,silver,chrome)
 q.pole(-.224,.003,.752,.014,.022,0xadaa98,chrome)
 q.box(-.264,.754,.006,.311,.007,.253,blue,M.FABRIC)
 q.pole(.128,.007,1.062,.171,.004,black,metal)
 q.pole(.127,.006,1.103,.091,.029,red,M.FABRIC,.024,9)
 q.pipe([.13,1.147,.042],[-.207,1.093,.102],.0024,red,M.FABRIC,.002,5)
 spools(q.sub(-.481,.176,0,.737),l,5,[red,navy,teal,black,ivory])
 q.pipe([-.459,.727,.063],[-.41,1.298,.119],.013,teal,metal)
 q.pipe([-.414,1.294,.12],[-.107,1.249,-.04],.013,teal,metal)
 q.pole(-.111,-.035,1.141,.121,.097,mint,metal,.044,11,false)
 q.pole(-.111,-.035,1.142,.014,.085,0xffe3ba,M.GLOW,.085,10)
}
const tagBatch=()=>pic('468 ticket',119,156,(g,w,h)=>{
 g.fillStyle='#fff2cd';g.fillRect(0,0,w,h)
 textFit(g,'ELITE',59,18,98,21,'Fraunces',634,'#684433')
 textFit(g,'02783',59,44,92,17,'Narrow',641,'#a12d21',7)
 g.fillStyle='#ad9680'
 for(let i=0;i<5;i++)g.fillRect(6,63+i*14,w-12,2)
 for(let x of [27,76,99])g.fillRect(x,63,1.2,56)
})
function counter(f,l){
 const p=f.sub(.449,-5.08)
 p.box(0,.457,0,2.256,.861,.537,oak,wood,31)
 p.box(0,.914,0,2.395,.085,.627,honey,wood)
 p.box(0,.877,.315,2.361,.026,.022,brass,metal)
 p.box(0,.053,.264,2.307,.074,.037,drawer,wood)
 p.box(-.44,1.096,.006,.692,.202,.079,navy,metal)
 sign(p,-.44,1.095,.049,.654,.125,'PICK UP',white,'Sans',665,8)
 p.box(.664,1.006,-.063,.433,.105,.349,mint,metal)
 p.box(.66,1.144,-.086,.388,.22,.228,mint,metal)
 p.box(.594,1.232,.069,.326,.144,.144,black,metal)
 sign(p,.594,1.236,.144,.207,.098,'0.00',0xacdb99,'Narrow',516,3,true)
 if(!l)return
 for(let i=0;i<3;i++){
  const q=p.sub(-.741+.743*i,.288)
  q.box(0,.46,0,.661,.624,.025,drawer,wood)
  q.front(0,.46,.016,.597,.57,tint(oak,.914),wood)
 }
 for(let k=0;k<8;k++)p.box(-.751+k*.213,.968,.244,.009,.018,.104,0x5a4436,wood)
 p.box(.102,.968,.013,.34,.026,.319,0x6c3a33,M.VINYL)
 p.flat(.097,.986,.014,.21,.272,white,M.SIGN,tagBatch())
 p.pipe([.281,.993,.182],[.34,.994,-.049],.008,navy,M.VINYL)
 p.box(.275,1.017,-.199,.113,.135,.108,honey,wood)
 for(let i=0;i<4;i++)p.pipe([.25+i*.018,1.052,-.18],[.211+i*.046,1.199+i*.012,-.201],.007,i===2?red:navy,metal)
 // Small bags of finished shirts and pins arranged above the rail.
 for(let i=0;i<3;i++){
  const x=.999
  p.box(x,.978+i*.037,-.008,.32,.035,.292,i===0?blue:white,M.FABRIC)
  p.box(x,1.005+i*.037,-.048,.143,.036,.062,white,M.FABRIC)
 }
}
function tools(f,l){
 const p=f.sub(1.59,-3.289,pi/2)
 p.box(0,1.26,.102,1.406,1.847,.105,honey,wood)
 p.front(0,1.26,.159,1.296,1.756,0x747372,M.GLASS,[0,0,1,1])
 p.box(0,.687,.166,1.382,.061,.166,oak,wood)
 if(l){
  p.front(0,.461,.168,1.217,.083,0x835e3b,wood)
  sign(p,0,.464,.172,1.164,.059,'ELITE CLEANERS',0xf3e2c3,'Fraunces',508,21)
  p.box(-.854,.992,.067,.268,1.541,.104,0xc0a575,wood)
  for(let i=0;i<38;i++)p.front(-.943,.291+i*.039,.123,i%5?.06:.127,.006,0x4b3124)
  p.pole(1.138,0,.624,.629,.011,brass,metal,.011,7)
 }
 const right=f.sub(1.529,-5.856,pi/2)
 right.box(0,1.474,.058,1.163,.94,.155,oak,wood)
 const colors=[navy,black,red,blue,camel,olive,white,ivory,honey]
 for(let j=-2;j<=2;j++){
  right.box(0,1.457+j*.166,.148,1.11,.038,.151,honey,wood)
  if(l)spools(right.sub(-.486,.192,0,1.479+j*.166),1,17,colors.slice((j+2)%4))
 }
}
export function clean468(b,l){
 const f=atPair(b,tailor)
 jacket(f,l)
 counter(f,l)
 conveyor(f,l)
 tools(f,l)
 machine(adjustBench(f),l)
}
