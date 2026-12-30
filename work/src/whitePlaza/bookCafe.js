import {M,rng,pi,sin,cos} from '../palette.js'
import {sign} from '../atlas.js'
import {glass,tablet} from '../display.js'
import {espresso,takeout} from '../stanfordMall/counter.js'
import {chair,beech} from '../stanfordMall/table.js'
import {croissant} from '../stanfordMall/patisserie.js'
import {diningSeat} from '../benches.js'
import {book,bookName,wing,place,solid} from './bookPlan.js'
import {laptop} from './computers.js'
import {stock} from './firstFloor.js'
import {stackOf} from './jackets.js'

const walnut=0x613824,brushed=0xbdafa1,cream=0xfff7e2,ink=0x292625,black=0x14171c
const ivory=0xf7f1df,red=0x912326,beige=0xe9cea6
function cafeCase(q,l){
 q.box(0,.272,0,1.366,.559,.671,walnut,M.MAPLE)
 q.box(0,.536,0,1.402,.042,.719,ink,M.METAL)
 q.box(0,1.239,0,1.401,.064,.716,brushed,M.METAL)
 for(let s of [-1,1]){
  for(let t of [-1,1])q.box(s*.667,.869,.332*t,.028,.763,.029,brushed,M.METAL)
  glass(q.sub(s*.674,0,s*pi/2),0,.674,.552,1.214,0,.21)
 }
 glass(q,0,1.341,.556,1.206,.34,.278)
 if(!l)return
 const R=rng(2132)
 for(let j=0;j<3;j++){
  const y=.558+.224*j
  q.box(0,y,0,1.343,.023,.652,brushed,M.METAL)
  q.box(0,y+.006,.291,1.34,.021,.045,0xffddb2,M.GLOW)
  for(let s of [-1,1]){
   const f=q.sub(s*.329,0,0,y+.014)
   f.box(0,.014,0,.592,.022,.507,ivory,M.GLAZE)
   for(let i=-1;i<=1;i++)for(let k of [-1,1]){
    let p=f.sub(.186*i,k*.109,R.b(-.486,.49),.027)
    if(!j)croissant(p,l,.916)
    else if(j===2){
     p.pole(0,0,0,.069,.052,0xcf9963,M.MATTE,.063,10)
     p.ball(0,.073,0,.061,0x995432,M.MATTE,.044,.064,7)
     if(l===2)for(let a=0;a<4;a++)p.ball(.033*cos(a*5),.107,.032*sin(a*5),.009,0x482623,M.MATTE,.007,.011,5)
    }else for(let j=0;j<2;j++){
     p.box(0,.011+.042*j,0,.138,.023,.113,0xcd904e,M.MATTE)
     p.box(0,.031+.042*j,0,.129,.018,.096,0xe2b478,M.MATTE)
    }
   }
   f.box(0,.058,.271,.204,.073,.017,ink,M.METAL)
   if(l===2)sign(f,0,.059,.281,.184,.041,['Croissant','Sandwich','Muffin'][j],cream)
  }
 }
}
function cafeFront(q,k,l){
 q.box(0,.051,0,3.197,.103,.604,ink,M.MAPLE)
 q.box(0,.515,0,3.256,.858,.676,walnut,M.MAPLE)
 q.box(0,.963,0,3.292,.078,.793,0xe2d9bc,M.TERRAZZO)
 if(l)for(let i=-13;i<=13;i++)q.box(i*.117,.524,.344,.112,.799,.019,0x99542f,M.MAPLE)
 q.box(0,.899,.35,3.224,.041,.039,0xeec59d,M.METAL)
 sign(q,-.481,.566,.359,1.596,.199,'BOOKSTORE',cream,'Serif',560,1.73)
 sign(q,-.481,.329,.359,.837,.166,'CAFÉ',cream,'Serif',547,1.99)
 tablet(q,.783,-.093,1.003,l)
 tablet(q,.493,.194,1.003,l,1)
 q.box(1.161,1.084,-.063,.215,.16,.223,black,M.MATTE)
 q.box(-.873,1.012,.067,.581,.022,.411,ink,M.MATTE)
 for(let i=-1;i<=1;i++)takeout(q.sub(-.857+i*.16,.091,i*.188,1.025),l,cream,red,1,false)
 if(l){
  for(let i=0;i<4;i++){
   const f=q.sub(-1.424+(i%2)*.139,-.167+.124*(i>>1),0,1.004)
   f.pole(0,0,0,.149,.046,brushed,M.METAL,.052,9)
   for(let j=-3;j<=3;j++)f.pipe([0,.033,0],[.013*j,.234+j*.004,-cos(j)*.038],.004,beige,M.MAPLE,.006,4)
  }
 }
}
const boards=[['ESPRESSO','Americano','Cappuccino','Latte'],['COFFEE','Drip coffee','Cold brew','Pour over'],['MORE','Tea','Hot chocolate','Chai latte']]
function backBar(q,_,l){
 q.box(0,1.174,0,5.578,2.342,.112,red,M.STUCCO)
 q.box(0,.495,.305,5.573,.946,.58,walnut,M.MAPLE)
 q.box(0,.97,.333,5.629,.064,.654,brushed,M.METAL)
 espresso(q.sub(-.922,.391,0,1.002),l,.856,0xbeb1a4)
 espresso(q.sub(1.194,.393,0,1.002),l,.856,0x884c4d)
 for(let s of [-1,1]){
  const f=q.sub(s*1.829,.379,0,1.003)
  f.box(0,.079,0,.236,.154,.294,black,M.METAL)
  f.pole(0,-.041,.152,.192,.111,brushed,M.METAL,.091,9)
  f.pole(0,-.041,.341,.189,.062,0x523423,M.GLAZE,.107,10)
  f.pole(0,-.041,.532,.026,.109,ink,M.METAL,.109,10)
  if(l)for(let i=0;i<4;i++){
   const g=q.sub(s*(2.087+i*.159),.317,0,1.006)
   g.pole(0,0,0,.268,.056,i%2?0x724122:0xeac5a7,M.GLAZE,.056,9)
   g.pole(0,0,.26,.093,.043,ink,M.METAL,.021,6)
   g.front(0,.146,.057,.061,.111,ivory,M.MATTE)
  }
 }
 for(let i=0;i<3;i++){
  const f=q.sub((i-1)*1.337,.083,0,1.928)
  f.box(0,0,0,1.248,.628,.067,0x262323,M.MATTE)
  if(!l)continue
  let j=0
  for(let label of boards[i]){
   sign(f,0,.199-j*.126,.039,j?.933:.817,j?.079:.117,label,j?cream:beige,'Sans',j?492:710,j?.54:1.9)
   j++
  }
 }
}
function study(q,k,l){
 q.box(0,.036,0,.432,.064,.432,black,M.METAL)
 q.pole(0,0,.057,.665,.058,black,M.METAL,.056,8)
 q.box(0,.716,0,.843,.069,.829,ink,M.METAL)
 q.box(0,.747,0,.875,.045,.868,0xf8f6ee,M.MATTE)
 if(!l)return
 const f=q.sub(0,0,0,.771)
 f.pole(.273,.024,0,.103,.047,cream,M.GLAZE,.065,9)
 for(let i=0;i<11;i++){
  const t=i*2.378
  f.pipe([.273,.089,.024],[.273+cos(t)*.085,.125+.02*(i%4),.024+.091*sin(t)],.021,i%2?0x587349:0x486544,M.MATTE,.002,5)
 }
 if(k===0||k===2||k===3){
  const u=f.sub(0,0,k===2?pi:.027)
  laptop(u.sub(.015,.18,-.09),k+2,l)
  takeout(u.sub(.279,.246,.274),l,cream,black,.843,false)
 }
 if(k!==0){
  stackOf(f.sub(.051,-.232,.277),k+3,l,k===2?1:2)
  takeout(f.sub(-.213,-.132,.294),l,ivory,red,.88,false)
 }
}
function stool(q,k,l){
 chair(q,l,beech,0x332e29)
}
export function bookstoreCafe(upper){
 const f=book(null,1),put=stock(upper,f)
 // Face across the void toward Cardinal Tech. The gap between the
 // back wall and marble counter is a separate working aisle.
 put(wing-.164,-12.61,pi/2,5.614,1.171,backBar)
 put(15.846,-13.407,pi/2,3.313,.781,cafeFront)
 put(15.853,-11.044,pi/2,1.397,.697,(q,k,l)=>cafeCase(q,l))
 for(let [k,z] of [-8.466,-10.924,-14.088,-17.516].entries()){
  const q=f.sub(13.043,z,.017*k-.022)
  place(upper,q,1.4,study,k)
  solid(upper,q,.817,.838,.022)
  for(let s of [-1,1]){
   const v=q.sub(.015*s,.704*s,s>0?pi:0)
   place(upper,v,.674,stool)
   solid(upper,v,.459,.394,.023)
   let actor=(s<0?[0,32,27,0]:[25,0,0,30])[k]
   if(actor)upper.seat(v,actor,{foot:0,raise:0,bench:true})
   else upper.nav.push(g=>diningSeat(g,v,bookName+' Café',-s,.465))
  }
 }
}
