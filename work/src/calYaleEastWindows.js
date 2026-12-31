// Behind 2305. The workshop has cake stands and piped frosting in the
// window. The sushi room gets low wooden tables and a long service bar.
import {pi,M,cos,sin} from './palette.js'
import {counter,tablet,displayCase,room} from './display.js'
import {pendant,shelves} from './calAshShop.js'
import {chair} from './calAshPatios.js'

const pink=0xe7b4ab,red=0xa0382d,ivory=0xffefce,light=0xece4d6,rose=0xdd8f96
const wood=0x996546,wine=0x743d35,black=0x302b2b,cream=0xe5c492
function cake(v,l,h,icing,sugar,berries){
 v.pole(0,0,0,.013,.177,light,M.GLAZE,.188,11)
 v.pole(0,0,.014,h,.141,icing,M.MATTE,.143,12,'end')
 v.pole(0,0,h+.013,.022,.145,sugar,M.MATTE,.139,12,'end')
 if(l===2)for(let j=0;j<9;j++){
  const a=j*pi*2/9,x=.117*cos(a),z=.117*sin(a)
  v.pole(x,z,h+.031,.031,.024,berries&&j%3===1?red:sugar,M.MATTE,.012,5,'end')
 }
}
function stool(q,c){
 q.pole(0,0,.812,.068,.169,c,M.PLANK,.168,9)
 for(let i=0;i<3;i++){
  const v=q.sub(0,0,i*2*pi/3)
  v.pipe([0,.161,.179],[0,.812,.113],.015,c,M.METAL,.015,5,false)
  v.pipe([0,.451,.143],[.122,.451,-.071],.011,c,M.METAL,.011,5,false)
 }
}
export function cakeDisplay(q,l){
 room(q,5.817,3.362,9.853,0xeadbc9,0xc6b795,light,.159)
 const v=q.sub(2.136,-.446)
 counter(v,1.814,1.151,.61,cream,0xdba768)
 for(let j=0;j<2;j++){
  const u=(j-.5)*.664
  stool(v.sub(u,-.666),light)
  const a=v.sub(u,.027,0,1.156)
  a.pole(0,0,0,.031,.128,pink,M.MATTE,.124,9)
  a.pole(0,0,.025,.096,.043,pink,M.MATTE,.028,8)
  cake(a.sub(0,0,0,.119),l,j?.111:.172,j?rose:ivory,j?ivory:pink,true)
 }
 counter(q.sub(-1.32,-3.51),2.842,.892,.721,0xe1ae9d,ivory)
 displayCase(q,-1.647,-3.437,1.682,.712,.583,.914,l,light)
 for(let j=0;j<4;j++){
  const x=-2.238+j*.387
  cake(q.sub(x,-3.441,0,.934),l,.177,j%2?pink:ivory,j%2?ivory:pink,false)
  if(l===2)cake(q.sub(x,-3.438,0,1.247),l,.128,j%2?cream:rose,ivory,true)
 }
 tablet(q,-.427,-3.438,.891,l)
 counter(q.sub(1.557,-5.897),2.294,1.057,1.027,0xddb47e,ivory)
 for(let s of [-1,1]){
  stool(q.sub(1.589+s*.519,-5.061),cream)
  pendant(q,1.499*s,-3.246,3.368,2.159,0xd9987f,.289)
  pendant(q,1.546*s,-6.991,3.368,2.194,rose,.272)
 }
 shelves(q.sub(-.239,-9.692),l,4.879,2.644,6,'box',459)
}
function meal(v,l){
 v.pole(0,0,.938,.022,.132,ivory,M.GLAZE,.141,9,'end')
 if(l!==2)return
 for(let s of [-1,1]){
  v.box(s*.043,.983,.017,.049,.043,.093,light,M.MATTE,31)
  v.box(s*.043,1.024,.021,.057,.029,.128,s<0?0xd27343:red,M.MATTE,31)
  v.box(.189+s*.013,.941,0,.009,.009,.189,cream,M.MATTE)
 }
 v.pole(-.184,.047,.934,.096,.039,wine,M.GLAZE,.053,7)
}
export function sushiDisplay(q,l){
 room(q,5.797,3.376,11.582,0xbc915e,0x76604b,0x735c45,.158)
 for(let j=0;j<3;j++){
  const z=-2.112-j*1.734,x=1.917
  const v=q.sub(x,z)
  v.box(0,.896,0,1.416,.078,.762,wood,M.PLANK)
  v.box(0,.538,0,.275,.757,.332,black,M.METAL,15)
  for(let s of [-1,1]){
   chair(v.sub(-.026,.619*s,s>0?pi:0,.159),l,wine,'rail',wood)
   meal(v.sub(.044,.141*s,s>0?pi:0),l)
  }
  pendant(q,x,z,3.317,2.176,0xb94d28,.25)
 }
 const bar=q.sub(-1.691,-5.048,pi/2)
 counter(bar,6.993,1.12,.713,wood,black)
 for(let j=-2;j<=2;j++){
  stool(bar.sub(j*.986,.692),wood)
  bar.box(j*1.031,1.212,.139,.056,.179,.054,0x542818,M.GLASS,31)
  bar.box(j*1.031,1.302,.138,.041,.034,.043,red,M.MATTE,31)
  pendant(bar,j*1.106,.167,3.279,2.387,black,.192)
 }
 shelves(q.sub(.24,-11.379),l,4.124,2.153,5,'wine',37)
}
