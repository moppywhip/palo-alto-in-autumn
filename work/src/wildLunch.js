// Other diners' dishes stay on the table during the eating animation.
// Millimetres here, with +Z towards the diner and the plate under the fork.
import {M,pi,TAU,sin,cos,rng,tint,sqrt} from './palette.js'
import {atTable,lathe,brioche,toast,herb,char,gloss} from './tableware.js'
import {rocket,crag,drape} from './garnish.js'
import {vessel} from './ceramic.js'

const ivory=0xf1ece1
const dish=[[.49,0,.65],[.55,.086],[.79,.394],[.937,.742],[1,.95],[.99,1],[.952,.967],[.712,.527],[.524,.287]]
const bowl=[[.355,0,.65],[.421,.048],[.699,.216],[.896,.481],[1,.962],[.986,1],[.96,.977],[.857,.532],[.591,.246],[.429,.189]]

function fleck(f,x,y,z,c,size){
 f.b.tri(f.p(x-size,y,z),f.p(x+.318*size,y+.47*size,z+size*.63),f.p(x+size,y,z-size*.26),c,toast)
}
function vegBurger(f,r){
 vessel(f,0,.68,0,304,23,216,0xe8e6df,M.GLAZE,dish,27)
 const q=f.sub(-61,-8,.147,9)
 lathe(q,[[3,1],[53,1],[58,4],[59,9],[56,16],[42,17]],0xc8843f,brioche,14)
 lathe(q,[[47,13],[55,16],[57,23],[56,30],[46,33]],0x6c3523,char,22,
  (a,w,y,c)=>[w*cos(a),y+r.b(-1.8,1.8),w*sin(a),tint(c,r.b(.61,1.342))])
 // Mushroom and chickpea patty, tomato chutney, onions, chipotle
 // aioli and the ruffled edge of the lettuce beneath a seeded bun.
 for(let j=0;j<12;j++){
  const a=j*.5236,p=q.sub(0,0,a,28)
  crag(p,47,3,0,12,4,16,j%4===0?0xa64c12:0xc53316,0,gloss,.151)
  if(j%2===0)drape(p.sub(43,-24,1.434,6),52,9,5,-1,0xd99859,0)
  const leaf=p.sub(28,-5,r.b(-.607,.39),10+r.b(-3,2))
  rocket(leaf,r.b(33,49),r.b(18,29),r.b(-11,2),5,r.pick([0x709620,0x97b531,0x508035,0xbece70]),0,2)
 }
 q.pole(0,0,39,5,54,0xf7cc95,gloss,57,17,false)
 const crust=[0xb06323,0xd0893e,0xf6be6e,0xe09745,0xd68c3a,0xc8742d,0xb16429,0xc67b38]
 const section=[[45,41],[56,42],[59,46],[58,51],[54,58],[42,66],[22,71],[.03,73]]
 lathe(q,section,0,brioche,17,(a,w,y,c,o,j)=>[w*cos(a),y+.913*sin(4*a),w*sin(a),tint(crust[j],r.b(.903,1.14))])
 for(let j=0;j<72;j++){
  const a=2.4*j,d=48*sqrt((.41+j)/72)
  const y=73.83-d*d*.00467+.913*sin(4*a)
  const t=q.sub(d*cos(a),d*sin(a),a+.67,y)
  t.box(0,0,0,1.39,1.14,3.9,j%7?0xfce7bf:0xf3cd8e,toast,31)
 }
 q.pole(5,4,69,51,1.51,0xb49250,M.PLANK,1.36,5)
 q.box(5,121.6,4,6.1,28,1.71,0xd7ba73,M.PLANK)
 // Thin fries, the ketchup ramekin and two cucumber spears.
 for(let j=0;j<22;j++){
  const a=j*.621,x=65+26*cos(a)+r.b(-11,11),z=2+22*sin(a)
  const t=f.sub(x,z,r.b(.374,2.114),14+Math.floor(j/4)*5.61)
  const len=r.b(24,43)
  t.beam([-len,r.b(-3.8,3.8),0],[len,r.b(-3,5),1],7.39,8.17,
         r.pick([0xf8be56,0xe3a33a,0xfade93,0xe6ad59,0xf2d673]),toast)
 }
 const p=f.sub(7,-63,0,14)
 p.pole(0,0,0,23,16,ivory,M.GLAZE,22.6,14)
 p.pole(0,0,22.9,2.2,22.6,ivory,M.GLAZE,22,14)
 p.pole(0,0,25,1.3,18,0xb82a0a,gloss,18,14)
 for(let j of [0,1]){
  const s=f.sub(-46,59+j*13,-.254+j*.103,14+j*5)
  s.pipe([-42,1,0],[35,1,0],6.34,0x717519,herb,6.71,7)
  s.beam([-41,5.31,0],[34,5.31,0],11.41,2.79,0xe2d777,gloss)
 }
}
function salad(f,r){
 vessel(f,0,.58,0,263,38,263,0xe7e1cf,M.GLAZE,bowl,22)
 f.pole(0,0,10,17,57,0x49601a,herb,98,13)
 for(let j=0;j<43;j++){
  const a=j*2.4,d=82*sqrt((j+.7)/43),h=54-.31*d
  const t=f.sub(d*cos(a),d*sin(a),a+r.b(-1.21,1.21),h+r.b(-6.5,6.5))
  const c=r.pick([0x436025,0x315835,0x5c7827,0x88a043,0x366030,0x3c5a21])
  rocket(t,r.b(32,51),r.b(12,23),r.b(-1,24),r.b(4,21),c,0,j%2?4:1)
  if(j%4===0)t.pipe([1,1,0],[33,12,.4],1.39,0xaaba70,herb,.721,4,false)
  if(j%6===1)crag(t,19,12,0,11,7,8,0xbb7435,0,toast,.184)
  for(let i=0;i<7;i++)fleck(t,r.b(5,34),r.b(10,16),r.b(-6,6),i%4?0xe3d1a5:0xfdf8e6,r.b(1,3.4))
 }
}
function masala(f,r){
 vessel(f,0,.64,0,244,45,244,0xede1c9,M.GLAZE,bowl,22)
 f.pole(0,0,11,18,68,0xc97725,gloss,103,19)
 for(let i=0;i<5;i++){
  const a=i*1.257+.473,t=f.sub(55*cos(a),55*sin(a),a,30)
  crag(t,0,8,0,26,23,25,i%2?0x924027:0xae5029,1,char,.128)
  for(let j=0;j<6;j++)fleck(t,r.b(-15,12),r.b(27,31),r.b(-12,12),0xf0d4a4,1.65)
  if(i<3)for(let j=0;j<3;j++)rocket(t.sub(6,11,2.09*j,27),31,14,5,6,0x548122,0,3)
  for(let j=0;j<6;j++)drape(t.sub(-4,r.b(28,44),r.b(-.573,.366),j*2),46,4,7,-1,j%3?0xf68c2c:0xc64814,0)
  if(i===4)crag(t,22,12,-26,19,7,14,ivory,0,M.GLAZE,.083)
  for(let j=0;j<21;j++)fleck(t,r.b(-14,46),.36,r.b(-31,31),j%3?0xeeca6e:0xe8dfbb,2.3)
 }
}
function forest(f,r){
 vessel(f,0,.6,0,304,17,304,ivory,M.GLAZE,dish,26)
 const top=f.sub(0,0,r()*pi,7)
 lathe(top,[[7,0],[111,0],[134,7],[139,12],[138,18],[134,23],[119,21],[110,14],[.01,12]],
       0xcb7539,brioche,37,(a,w,y,c,o,j)=>{
   const v=1+.027*sin(a*4)+.017*sin(9*a)
   return [w*cos(a)*v,(y+.94)*(1+.092*sin(8*a)),w*sin(a)*v,
     j>=7?0x7f8526:r()<.216?0x5d2c13:r.pick([0xe3a24e,0xf0ce79,0xcc8b3e])]
  })
 for(let i=0;i<38;i++){
  const a=i*2.399,d=95*sqrt((i+.11)/38)
  const p=top.sub(d*cos(a),d*sin(a),a+r.b(-2,2),15)
  crag(p,6,-1,0,16,4,11,r.pick([0xe2d494,0xb29971,0x907249,0x878a1e]),0,gloss,.13)
  rocket(p,r.b(44,61),r.b(6,12),r.b(-1,13),r.b(8,26),r.pick([0x335711,0x55791a,0x788824]),0,3)
  for(let i=0;i<5;i++)fleck(p,r.b(-4,33),r.b(8,16),r.b(-8,8),0xffeccc,1.91)
 }
}
// Seeds belong to a place, so a change on one plate cannot shuffle the
// other diners' orders or move a glass across a camera cut.
export function lunchAt(p,meal){
 const r=rng(Math.abs(Math.round(p.x*7741+p.z*679)))
 atTable(p.sub(0,0,pi),q=>[salad,masala,vegBurger,forest][meal](q,r))
}
