// Social Salon faces the tree beyond Wesley. The pale reception desk
// stands in front of the freestanding partition with the hair swatches.
import {M,pi,cos,sin} from './palette.js'
import {sign} from './atlas.js'
import {counter,tablet,room,tracklights} from './display.js'
import {station,waiting} from './calAshSalon.js'

const beige=0xd6bf9c,blush=0xd9b8a9,paper=0xfaede1,brass=0x9a8155,oak=0x99684c,
 silver=0x989690,dark=0x342b2a,leather=0x443936
function potted(q,l,tall=false){
 const r=tall?.186:.087,h=tall?.412:.153
 q.pole(0,0,.003,h,r*.773,paper,M.GLAZE,r,l===2?10:7,'end')
 q.pole(0,0,h-.039,.061,r*1.06,paper,M.GLAZE,r*1.06,9,'end')
 q.pole(0,0,h+.021,.007,r*.896,oak,M.SOIL,r*.916,7,'end')
 if(tall)q.pole(0,0,h,1.636,.028,0x483826,M.BARK,.022,5,false)
 const n=tall&&l===2?12:7
 for(let j=0;j<n;j++){
  const t=q.sub(0,0,j*3.7459,h+(tall?.495+1.154*j/n:0))
  const d=(tall?.341:.173)+sin(j*4.359)*.037
  t.pipe([0,0,0],[d,.183,.005],.011,0x41563d,M.MATTE,.008,4,false)
  t.ball(d*.781,.147,.01,d*.481,j%2?0x507145:0x697938,M.MATTE,d*.113,d*.227,5)
 }
}
function samples(q,l){
 const colors=[0x211d1f,0x302522,0x4c3329,0x634433,0x80553d,0x976646,
  0x804636,0xb5734c,0xa67a51,0xbe916b,0xceaf88,0xe4c79d,0xf3dab7]
 q.box(0,1.837,.067,2.427,3.391,.228,0xe5bb98,M.STUCCO)
 q.box(0,3.262,.218,1.922,.311,.116,paper,M.PLANK)
 sign(q,0,3.277,.286,1.708,.143,'HAIR EXTENSIONS',dark,'Serif',501,3)
 for(let [i,c]of colors.entries()){
  const x=(i-6)*.137
  q.beam([x,3.149,.213],[x+.044*sin(i*1.8),2.608+.063*sin(i*4.132),.262],.064,.124,c,M.FABRIC)
 }
 if(l===2)for(let j of [-1,0,1]){
  q.box(j*.442,2.008,.223,.16,.057,.083,brass,M.METAL)
  q.pipe([j*.442,2,.239],[j*.442-.033,1.752,.272],.044,brass,M.METAL,.064,7)
 }
}
function books(q,l){
 const colors=[0x82685a,paper,0x475453,0x95624e,0xebe0b9]
 for(let i=0;i<3;i++){
  const y=.959+.37*i
  q.box(0,y,.132,1.363,.041,.27,dark,M.PLANK)
  if(l===2)for(let j=-4;j<5;j++){
   const x=j*.14,h=.157+.077*cos(i*3)
   q.pole(x,.179,y+.02,h,.053,colors[(j+4+i)%5],M.MATTE,.052,6,'end')
   q.pole(x,.179,y+h+.016,.044,.027,brass,M.METAL,.024,5,'end')
  }
 }
}
export function social(q,l){
 room(q,5.824,4.319,8.832,0xe8d9c4,0xb89c7e,0xe6dcc9,.16,.036)
 if(!l)return
 const p=q.sub(-.703,-1.962)
 counter(p,1.494,1.206,.563,oak,beige,M.MAPLE)
 tablet(p,-.105,.006,1.219,l)
 potted(p.sub(-.497,.121,0,1.22),l)
 potted(p.sub(.502,.128,0,1.22),l)
 potted(q.sub(-2.143,-1.431,0,.16),l,true)
 samples(q.sub(-.022,-5.017),l)
 for(let i=0;i<3;i++)station(q.sub(2.914,-1.319-i*1.947,pi/2),l,leather,false,false,.047-.113*i)
 for(let i=0;i<2;i++)station(q.sub(-2.906,-3.985-i*1.964,-pi/2),l,dark,false,false,.063)
 books(q.sub(-2.841,-2.294,-pi/2),l)
 for(let s of [-1,1])tracklights(q.sub(s*1.477,-3.493,s*pi/2),0,0,3.894,6.827,6,l,paper)
 // A strip of small warm blooms to the left of the front desk.
 if(l===2)for(let j=0;j<5;j++)for(let i=0;i<7;i++){
  q.ball(-2.724+.106*sin(i*3),1.513+j*.211,-1.902-i*.114,.118,
   [blush,paper,beige,0xbd948b][(j+i*2)%4],M.MATTE,.108,.104,5)
 }
}
function swatches(r,l){
 r.box(0,1.739,.011,1.96,1.441,.032,0xe7d9c6,M.MATTE)
 for(let i=0;i<6;i++){
  const y=1.113+i*.23
  r.box(0,y,.104,1.976,.037,.192,0xe3d3bb,M.PLANK)
  for(let k=-7;k<=7;k++){
   const x=k*.119
   r.box(x,y+.07,.146,.086,.11,.079,[0xa23b47,0xe87d75,0xcf869a,0x974857,
    0x723f4a,0xb88c63,0xb2c3b3,0x515169][(k+7+i)%8],M.GLAZE,31)
   if(l===2)r.pole(x,.149,y+.121,.067,.026,dark,M.MATTE,.023,5,'end')
  }
 }
}
export function serenity(q,l){
 room(q,4.996,4.376,7.083,0xdbcdb9,0xba957a,0xf5ebd6,.16,.034)
 if(!l)return
 const shelf=q.sub(-2.465,-2.335,-pi/2)
 swatches(shelf,l)
 for(let j=0;j<2;j++){
  const t=q.sub(.528,-1.645-2.615*j)
  counter(t,1.261,.938,.626,paper,beige,M.PLANK)
  for(let s of [-1,1]){
   const p=t.sub(.003,.694*s,s===1?pi:0)
   p.pole(0,0,.166,.419,.038,silver,M.CHROME,.045,7)
   p.box(0,.609,0,.436,.102,.403,blush,M.FABRIC,31)
   p.box(0,.823,-.192,.438,.383,.072,blush,M.FABRIC)
  }
  t.pole(.404,-.05,.953,.504,.023,silver,M.METAL,.021,6)
  t.pipe([.404,1.462,-.05],[.028,1.462,.014],.026,silver,M.METAL,.023,6)
  t.box(.061,1.428,.014,.216,.044,.125,0xffeed2,M.GLOW)
  t.box(.003,1.013,.061,.329,.145,.257,paper,M.GLAZE)
  t.box(.004,.989,.187,.237,.077,.019,0x654651)
 }
 tracklights(q,0,-2.222,3.973,3.613,4,l,paper)
}
export function salon454(q,l){
 room(q,4.895,4.318,8.137,0xf1dcc1,0x9d7356,0xeee3cd,.163,.035)
 if(!l)return
 waiting(q.sub(-.221,-.737,pi),l,1.766,0x47342f)
 potted(q.sub(-1.939,-.723,0,.156),l,true)
 for(let s of [-1,1]){
  for(let i=0;i<2;i++)station(q.sub(2.449*s,-3.036-i*2.45,s*pi/2),l,dark,false,true,.146*s)
  for(let i=0;i<3;i++){
   const a=q.sub(s*.94,-.952-i*2.314)
   a.box(0,3.745,0,.189,.078,1.54,0xffefd6,M.GLOW)
   for(let j of [-1,1])a.box(0,4.008,j*.44,.012,.596,.019,silver,M.METAL)
  }
 }
 books(q.sub(0,-8.092),l)
}
