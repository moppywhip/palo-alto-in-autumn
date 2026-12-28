// Counter service, condiments and the two ordering stations. The menu
// at the pickup counter is a separate drawing from the touch displays.
import {M,pi,sin,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {glass} from './display.js'
import {iron,silver,paper} from './millwork.js'
import {valleyAt,order452,condiments452,bus452,counterD} from './university452Plan.js'
import {tap452,valleyMenu} from './valleyArt.js'
import {lunch,tableTent} from './valleyMeals.js'

const sides=[-1,1],brown=0x533429,walnut=0x82522e,oak=0xb88c58
const sage=0x77806a,cream=0xe7d4b9,chili=0xa32f17,soya=0x4d2519,amber=0xffc241
const metal=M.METAL,wood=M.PLANK,glaze=M.GLAZE,black=0x282622
const top=1.041
function cabinet(q,l,w,d,h){
 q.box(0,.168,0,w-.134,.317,d-.112,brown,wood)
 q.box(0,(h+.031)*.5,0,w-.041,h-.137,d-.053,walnut,wood)
 q.box(0,h-.036,0,w,.072,d,cream,M.LIMESTONE)
 for(let s of sides){
  const v=q.sub(0,0,s===1?pi:0)
  v.front(0,h-.092,d*.5-.021,w-.072,.048,0x5d3627,wood)
  if(!l)continue
  const n=Math.ceil(w/.544)
  for(let j=0;j<n;j++){
   const x=(w-.057)*((j+.5)/n-.5)
   v.box(x,h*.487,d*.5-.018,(w-.057)/n-.01,h-.248,.017,tint(oak,.946+.046*sin(j*12)),wood)
   v.box(x,h-.19,d*.5+.014,.127,.017,.042,black,metal)
  }
 }
}
function kiosk(q,l,i){
 q.box(0,.026,0,.319,.039,.223,black,metal)
 q.box(0,.119,-.067,.128,.212,.051,iron,metal)
 const v=q.sub(0,.048,0,.311)
 v.box(0,0,0,.337,.48,.065,black,metal)
 sign(v,0,.011,.036,.304,.434,tap452(i),paper,'Sans',700,0,true)
 v.disk(.001,-.223,.036,.005,.005,0x93a370,M.GLOW)
 if(!l)return
 const reader=q.sub(.241,.06,.075)
 reader.box(0,.052,0,.121,.093,.172,black,metal)
 reader.box(0,.117,-.029,.114,.119,.081,iron,metal)
 reader.front(0,.142,.013,.082,.053,0x9ab2b3,M.GLOW)
 reader.box(0,.037,.083,.096,.024,.016,0x2e241e)
 for(let i=-1;i<=1;i++)for(let j=0;j<4;j++)reader.box(i*.026,.103,.031+j*.029,.02,.011,.018,j===3&&i===1?0x228952:silver,M.MATTE)
 q.box(-.307,.063,.012,.182,.127,.196,0xf5e6cc,metal)
 q.box(-.306,.132,.013,.143,.013,.031,black,metal)
 q.box(-.306,.161,.014,.074,.049,.011,cream,M.FABRIC)
 q.pipe([0,.043,-.061],[.356,.017,-.184],.005,black,M.MATTE,.005,5)
}
function ordering(f,l){
 const q=order452(f)
 cabinet(q,l,2.031,.592,top)
 for(let i of [0,1])kiosk(q.sub(i-.473,.029,.006,top+.003),l,i)
 q.box(0,2.262,-.295,1.642,.283,.047,walnut,wood)
 sign(q,0,2.262,-.266,1.421,.16,'ORDER HERE',paper,'Sans',700,8)
 q.box(.11,2.063,-.297,1.452,.027,.034,amber,metal)
 if(l)for(let s of sides){
  const a=s*.515
  q.pole(a,-.264,2.465,.078,.021,iron,metal)
  q.pipe([a,2.541,-.265],[a,2.541,-.049],.021,iron,metal)
  q.pipe([a,2.541,-.047],[a,2.48,-.046],.059,iron,metal,.046,9)
  q.pole(a,-.046,2.469,.016,.038,0xffe5b2,M.GLOW,.037,8)
 }
}
function caddy(q,l,r,n){
 q.pole(0,0,.005,.143,.079,n%2?sage:brown,glaze,.082,10)
 q.pole(0,0,.138,.016,.084,0xbc9567,glaze,.083,10)
 q.pole(0,0,.155,.009,.072,black,glaze,.071,10)
 if(!l)return
 for(let i=0;i<(l===2?23:9);i++){
  const x=r.b(-.047,.047),z=r.b(-.041,.041),y=r.b(.191,.256)
  q.pipe([x,.122,z],[x*.99,y,z*1.5],n===0?.006:.004,n===1?0x8a5838:paper,wood,.005,5)
  if(n===0)q.ball(x,y+.002,z*1.5,.017,paper,glaze,.024,.009,5)
 }
}
function sauces(q,l){
 cabinet(q,l,1.699,.573,.967)
 const p=q.sub(0,0,0,.967)
 const r=rng(452361)
 for(let j=0;j<3;j++)caddy(p.sub(-.693+j*.204,-.117),l,r,j)
 for(let i=0;i<4;i++){
  const c=[chili,0x99431b,soya,0x783d21][i]
  const t=p.sub(-.651+i*.201,.109)
  t.pole(0,0,0,.083,.078,c,glaze,.083,10)
  t.pole(0,0,.083,.025,.082,silver,metal,.048,9)
  t.pole(0,0,.106,.013,.02,black,metal,.024,8)
  if(l)t.pipe([.051,.064,0],[.105,.158,.034],.006,silver,metal,.009,6)
 }
 for(let j=0;j<3;j++){
  const t=p.sub(.132+.129*j,-.139)
  t.pole(0,0,.004,.189,.051,j===0?chili:j===1?0xc7862e:soya,glaze,.046,9)
  t.pole(0,0,.191,.02,.047,cream,glaze,.041,8)
  t.pole(0,0,.21,.056,.016,paper,glaze,.006,7)
  if(l)t.front(0,.105,.049,.058,.087,cream)
 }
 for(let j=0;j<4;j++){
  const t=p.sub(.147+.146*j,.116)
  const n=4+j*2
  t.pole(0,0,.002,.058+n*.005,.042,paper,glaze,.054,9)
  if(l)for(let k=0;k<n;k++)t.pole(0,0,.054+k*.005,.004,.056,k%2?cream:0xf5eddf,glaze,.056,8,false)
 }
 p.box(.636,.11,-.1,.25,.222,.223,iron,metal)
 p.box(.636,.156,.014,.213,.058,.023,paper,M.FABRIC)
 p.box(.636,.231,-.099,.265,.031,.244,silver,metal)
 q.box(0,1.761,-.243,1.246,.168,.061,cream,wood)
 sign(q,0,1.773,-.207,.981,.091,'CONDIMENTS',brown,'Sans',700,7)
}
function compost(q,l){
 cabinet(q,l,1.032,.48,.876)
 q.box(0,.847,-.198,.996,.364,.075,oak,wood)
 for(let i=-1;i<=1;i++){
  const x=i*.322
  q.box(x,.883,.039,.264,.014,.229,black,metal)
  q.front(x,.984,-.135,.307,.069,[0x684838,0x366745,0x355964][i+1])
  if(l)sign(q,x,.986,-.128,.248,.032,['TRASH','COMPOST','RECYCLE'][i+1],paper)
 }
}
function bag(q,l,i){
 q.box(0,.107,0,.232,.219,.156,0xb98c59,M.FABRIC,47)
 for(let s of sides){
  q.box(0,.213,.074*s,.234,.041,.019,0xd0ab76,M.FABRIC)
  if(l)q.ring(0,.211,s*.053,.052,.086,.009,0xe5c89b,M.FABRIC,9)
 }
 q.box(0,.223,0,.192,.011,.139,0xd5b788,M.FABRIC)
 q.front(.044,.189,.089,.071,.123,paper,M.FABRIC)
 sign(q,.045,.208,.092,.061,.027,String(i),black,'Sans',700)
}
function kitchen(f,l){
 const q=f.sub(0,-16.873)
 cabinet(q,l,5.205,.712,.893)
 q.box(-1.36,2.054,.014,2.505,.927,.332,iron,metal)
 q.box(-1.326,1.803,.213,2.598,.269,.539,silver,metal)
 q.box(-1.339,1.639,.239,2.55,.069,.523,0x87786d,metal)
 q.box(-1.427,1.585,.428,2.236,.034,.102,0xffedcb,M.GLOW)
 for(let i=0;i<3;i++){
  const x=-2.141+i*.698,c=[0xc76d2d,0x617532,0x905026][i],h=.926
  q.box(x,h,.171,.581,.07,.35,silver,metal)
  q.box(x,h+.034,.17,.52,.037,.299,c,glaze)
  if(!l)continue
  const r=rng(i*371+3)
  for(let k=0;k<18;k++){
   q.ball(x+r.b(-.229,.209),h+.062,r.b(.063,.297),r.b(.034,.066),tint(c,r.b(.767,1.193)),M.MATTE,.034,.039,5)
  }
  q.pipe([x-.072,h+.075,.17],[x-.211,h+.192,.313],.014,iron,metal,.021,7)
 }
 for(let j=0;j<2;j++){
  const p=q.sub(.278+j*.697,.135,0,.891)
  p.pole(0,0,.034,.324,.219,0xe3d9cb,glaze,.211,13)
  p.pole(0,0,.275,.044,.224,silver,metal,.237,12)
  p.pole(0,0,.309,.087,.242,cream,glaze,.144,11)
  p.pole(0,0,.396,.039,.073,iron,metal,.073,8)
  p.box(0,.393,0,.258,.026,.061,brown,metal)
  p.box(0,.119,.207,.131,.072,.043,iron,metal)
  p.front(0,.13,.233,.061,.019,0xff8765,M.GLOW)
 }
 for(let i=0;i<2;i++){
  const v=q.sub(.63+i*1.292,.053)
  v.box(0,1.947,.066,1.236,.717,.472,cream,wood)
  for(let s of sides){
   v.box(.297*s,1.928,.317,.58,.689,.034,0xfff0d5,wood)
   v.box(.041*s,1.871,.352,.018,.14,.036,silver,metal)
  }
 }
 q.box(1.94,1.163,.168,.912,.526,.412,0x494640,metal)
 if(l){
  for(let s of sides)for(let i=0;i<5;i++)q.box(1.94+s*.199,1.469+i*.027,.156,.374,.026,.246,i%2?0xfaf1dc:cream,glaze)
  q.front(1.898,1.173,.378,.643,.414,0x232125,M.GLASS)
 }
}
export function valleyCounter(b,l){
 const f=valleyAt(b)
 ordering(f,l)
 sauces(condiments452(f),l)
 compost(bus452(f),l)
 const q=f.sub(-.479,-counterD-.406),w=4.443
 cabinet(q,l,w,.81,top)
 for(let i=0;i<2;i++){
  const x=i===0?-.938:1.02
  q.box(x,2.575,-.362,1.914,1.173,.107,black,metal)
  sign(q,x,2.575,-.302,1.819,1.074,valleyMenu(i),0xfff0d9,'Sans',700,0,true)
  if(l)for(let s of sides)q.pole(x+s*.748,-.362,3.081,.19,.021,black,metal)
 }
 const topQ=q.sub(0,.056,0,top)
 kiosk(topQ.sub(-.719,.019,-.111),l,1)
 tableTent(topQ.sub(-1.717,.128,-.093),l)
 for(let i=0;i<3;i++)bag(topQ.sub(1.648-i*.342,-.114+i*.098,-.076*i),l,508+i*7)
 lunch(topQ.sub(.413,.109,-.094),l,7)
 q.box(.71,1.589,.364,1.679,.188,.039,brown,wood)
 sign(q,.71,1.589,.385,1.368,.11,'PICKUP',paper,'Sans',770,8)
 for(let x of [-.097,1.517])q.pole(x,.363,top,.567,.018,silver,metal)
 glass(q,.718,1.621,top+.031,1.493,.363,.092)
 for(let s of sides)q.sub(.74+s*.76,.014,s*pi/2).box(0,top+.016,.005,.652,.021,.065,iron,metal)
 q.box(2.711,.488,0,1.03,.975,.096,walnut,wood)
 q.box(2.707,.957,.014,1.053,.062,.131,oak,wood)
 if(l)q.box(2.707,.783,.066,.926,.056,.038,silver,metal)
 kitchen(f,l)
}
