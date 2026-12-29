// Window lettering, the cart, and the two suspended menu panels in
// the Palo Alto Asian Box. The food drawings use the same ingredient
// colors as the trays on the pass and patio.
import {pic,textFit} from './atlas.js'
import {pi,TAU,sin,cos,rng} from './palette.js'

const dark='#292b30',stone='#3d3c42',cream='#fff6dc',clay='#e59836',leaf='#b3be3a',white='#ffffff'
function circle(g,x,y,r,c){
 g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()
}
function line(g,a,b,x,y,w,c){
 g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(a,b);g.lineTo(x,y);g.stroke()
}
function wheel(g,x,y,r,c){
 g.strokeStyle=c;g.lineWidth=4;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke()
 circle(g,x,y,r*.221,c)
 for(let k=0;k<12;k++){
  const a=TAU*k/12
  line(g,x,y,x+r*cos(a),y+r*sin(a),2,c)
 }
}
function cart(g,x,y,size,c){
 g.save();g.translate(x,y);g.scale(size/160,size/160)
 line(g,4,27,144,3,6,c);line(g,15,25,15,53,3.8,c);line(g,130,6,130,52,4,c)
 g.fillStyle=c;g.fillRect(7,46,125,8);g.fillRect(53,52,66,22)
 g.beginPath();g.arc(53,37,18,0,pi);g.fill()
 line(g,123,49,160,49,3.5,c)
 line(g,119,66,109,91,5,c)
 wheel(g,48,78,25,c);wheel(g,108,92,11,c)
 g.restore()
}
export const abMark=mode=>pic('21 • cart '+mode,394,mode===1?300:362,(g,w,h)=>{
 const c=mode===0?white:dark
 if(mode===1){
  g.fillStyle='#b5a447';g.fillRect(0,0,w,h)
  cart(g,135,12,124,dark)
  textFit(g,'ASIAN',197,145,297,96,'Narrow',802,white,3)
  textFit(g,'BOX',197,244,175,72,'Narrow',781,dark,1)
  for(let s of [-1,1])g.fillRect(197+s*117-28,239,54,7)
 }else if(mode===2){
  cart(g,16,3,358,c);textFit(g,'EST 2011',w/2,304,361,92,'Narrow',717,c,4)
 }else{
  textFit(g,'ASIAN',197,82,388,141,'Narrow',816,c,1)
  textFit(g,'BOX',197,227,270,129,'Narrow',824,c,1)
  for(let s of [-1,1])g.fillRect(197+168*s-25,219,50,12)
  textFit(g,'STREET FOOD',197,329,372,39,'Narrow',657,c,9)
 }
})
export const seal=()=>pic('21 • glass',203,203,g=>{
 circle(g,101,101,98,'#faf6ef')
 cart(g,27,51,147,dark)
})
const dishes=[
 ['CHICKEN CURRY','Six-spice chicken','Jasmine rice','Green curry'],
 ['GARDEN BOX','Tofu, vegetables','Peanuts, herbs','Lime'],
 ['BANH MI','Pickled carrots','Cucumber','Jalapeño'],
 ['CHICKEN & VEGGIES','Brown rice','Fresh herbs','Tamarind'],
 ['SALMON SALAD','Greens','Pickled vegetables','Salmon'],
 ['THE CHEF’S BOX','Chicken, pork','Rice & salad','Lime'],
 ['THE WORKOUT','Six-spice chicken','Broccoli, brown rice','Tamarind'],
 ['THE OX BOX','Garlic soy steak','Jasmine rice','Caramel egg'],
 ['THE MISS JONES','Lemongrass pork','Chilled noodles','Pickles'],
 ['VIETNAMESE HOT CHICKEN','Chicken, rice','Herbs & chili','Crispy shallot']
]
function box(g,x,y,w,h,i){
 const r=rng(23+i)
 g.save();g.translate(x,y);g.scale(w/130,h/80)
 g.beginPath();g.roundRect(-65,-40,130,80,12);g.fillStyle=cream;g.fill()
 g.beginPath();g.roundRect(-59,-35,118,70,9);g.clip();g.fillStyle='#d9bc75';g.fillRect(-65,-40,130,80)
 for(let j=0;j<142;j++){
  const v=r.b(-58,58),z=r.b(-40,40),t=v+z*.404+r.b(-9,9)
  circle(g,v,z,r.b(2.1,7.2),r.pick(t< -18?['#557228','#85a642','#ddf182']:t<19?['#fdf0cd','#edcc89','#fff5e1']:['#be431e','#be792b','#8e3821']))
 }
 for(let k=0;k<16;k++){
  const x=r.b(-57,47),y=r.b(-33,36)
  line(g,x,y,x+16,y+r.b(-18,17),r.b(1.7,3.6),r.pick(['#fcbd49','#da5123','#709b3b']))
 }
 circle(g,-39,14,17,'#628722');circle(g,-39,14,13,'#cfdb59')
 if(i%3===1){circle(g,21,-14,15,'#fff1bc');circle(g,22,-14,8,'#eb9927')}
 g.restore()
}
export const abMenu=i=>pic('21 • signatures '+i,816,472,(g,w,h)=>{
 g.fillStyle='#444859';g.fillRect(0,0,w,h)
 for(let y=0;y<16;y++)for(let x=-1;x<24;x++){
  for(let n=0;n<4;n++){
   g.strokeStyle='#545665';g.lineWidth=1.35;g.beginPath()
   g.arc(39*x+(y%2)*19,31*y,4+4*n,0,TAU);g.stroke()
  }
 }
 g.fillStyle=clay;g.fillRect(0,18,713,44)
 textFit(g,'CHEF’S SIGNATURE BOXES',244,41,456,31,'Narrow',777,white,2)
 g.fillStyle=dark;g.fillRect(485,29,245,21)
 textFit(g,'100% GLUTEN FREE',608,39,222,14,'Narrow',815,white,1.1)
 for(let k=0;k<5;k++){
  const j=i*5+k,d=dishes[j],x=k===4?224:18+390*(k%2),y=139+127*Math.floor(k/2)
  box(g,x+78,y,148,99,j)
  textFit(g,d[0],x+268,y-36,206,19,'Narrow',796,cream,1)
  line(g,x+169,y-22,x+366,y-22,1.5,cream)
  for(let h=1;h<=3;h++)textFit(g,d[h],x+265,y-29+21*h,194,17,'Sans',481,white)
 }
})
export const abSteps=()=>pic('21 • steps',299,381,(g,w,h)=>{
 g.fillStyle='#fbe8d0';g.fillRect(0,0,w,h)
 g.fillStyle=clay;g.fillRect(0,0,w,51)
 textFit(g,'CREATE YOUR OWN BOX',w/2,25,273,32,'Narrow',812,cream)
 for(let [i,[name,detail]] of [['BASE','rice, noodles, salad'],['PROTEIN','chicken, tofu, steak'],['TOPPERS','pickles, sprouts, herbs'],['SAUCE','tamarind, sriracha']].entries()){
  const y=83+77*i
  circle(g,36,y,21,clay);textFit(g,String(i+1),36,y,29,24,'Sans',827,white)
  textFit(g,name,174,y,193,23,'Narrow',790,dark,1)
  textFit(g,detail,170,y+29,229,17,'Sans',617,stone)
 }
})
export const circleCard=i=>pic('21 • circle '+i,322,322,(g,w,h)=>{
 const ink=i%2===0?leaf:clay
 circle(g,161,161,159,ink);circle(g,161,161,148,stone)
 for(let j=0;j<48;j++)circle(g,161+146*sin(j*pi/24),161+146*cos(j*pi/24),5,ink)
 if(i===0){
  textFit(g,'100%',161,113,208,82,'Narrow',819,white,-1)
  textFit(g,'GLUTEN',161,189,228,48,'Narrow',819,white,3)
  textFit(g,'FREE',161,244,142,37,'Narrow',778,white,6)
 }else{
  box(g,161,124,172,121,4+i)
  textFit(g,['','FRESH HERBS','FARM TO BOX','LOCAL'][i],161,221,222,41,'Narrow',719,cream,1)
 }
})
