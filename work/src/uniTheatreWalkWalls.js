// The auditorium side walls have a stepped skyline over square acoustic
// panels. Small scenes sit above the two upper exits. These original
// vignettes use local sunset colours and stylised palms and buildings.
import {M,pi,TAU,sin,rng} from './palette.js'
import {pic} from './atlas.js'
import {house,rake,loge} from './uniTheatreWalkHousePlan.js'
import {trusses} from './uniTheatreWalkCeiling.js'
import {exitBox} from './uniTheatreWalkRamp.js'
import {walnut,honey,bronze,ebony,gild,plaster,cream} from './uniTheatreWalkDecor.js'
const sides=[-1,1],wood=M.PLANK,metal=M.METAL,plinth=M.STUCCO
const ochre=0xc39871,buff=0xe2c19b,ruby=0x954e39,almond=0xdfaf78
const {half,start}=house
function sunset(s){
 return pic('221 evening '+(s>0?'palms':'arches'),342,307,(g,w,h)=>{
  const R=rng(273+(s>0?1:0))
  const rect=(x,y,d,t,c)=>{g.fillStyle=c;g.fillRect(x,y,d,t)}
  const oval=(x,y,r,t,c,a=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,t,a,0,TAU);g.fill()}
  const sand='#ffdb9f',peach='#eb995f',sun='#e2793c',gold='#d4934d',sage='#7b875e',blue='#5a7378',fern='#485e48'
  const arch=(x,y,w,h,c)=>{
   oval(x,y,w*.5,w*.5,c);rect(x-w*.5,y,w,h,c)
  }
  rect(0,105,w,h,sand)
  rect(28,76,w-56,39,sand);rect(69,47,w-138,37,sand)
  arch(128,42,66,29,sand);arch(211,46,49,32,sand)
  for(let i=0;i<3;i++)arch(119+i*9,35,4,12,peach)
  arch(211,44,7,13,peach)
  for(let i=0;i<3;i++)arch(152+i*17,62,15,22,blue)
  rect(0,115,w,192,'#e9ae74');oval(s===1?248:83,149,28,28,'#ffe5a4')
  for(let j=0;j<2;j++){
   g.beginPath();g.moveTo(0,h)
   for(let x=0;x<=w+20;x+=11){
    g.lineTo(x,172+j*29+17*sin(x*.026+s)+R.b(-4.5,5.5))
   }
   g.lineTo(w+40,h);g.fillStyle=j?'#9e7c5c':'#a89383';g.fill()
  }
  const palm=(x,y,h,a)=>{
   g.save();g.translate(x,y);g.rotate(a)
   rect(-2,-h,4,h,'#735036')
   for(let d of sides)for(let i=0;i<5;i++){
    oval(d*(i*2+3),-h-6+i*2,12,4,i%2?fern:sage,d*(-1.12+.53*i))
   }
   g.restore()
  }
  for(let j=0;j<13;j++){
   const x=j*27,t=R.b(12,44),y=R.b(166,214)
   rect(x,y,29,t+39,R.pick([peach,sand,gold,'#d9895f']))
   rect(x-2,y-3,34,5,sun)
   for(let i=0;i<3;i++)arch(x+5+9*i,y+9,4,7,blue)
  }
  const x=s>0?50:168
  rect(x,174,123,83,sand);rect(x-3,168,129,8,sun)
  for(let i=0;i<5;i++)arch(x+14+i*24,202,18,36,blue)
  const t=x+(s>0?118:7)
  rect(t-18,138,36,114,gold);rect(t-21,135,42,6,peach)
  oval(t,134,16,19,'#bd6e3e');rect(t-23,135,46,6,sun)
  for(let i=-1;i<=1;i++)arch(t+9*i,152,6,11,blue)
  for(let x of [23,108,261,326])palm(x,258,R.b(49,78),.13*s)
  rect(0,249,w,60,sage)
  g.beginPath();g.moveTo(39,h);g.quadraticCurveTo(292,265,131,249)
  g.lineTo(143,249);g.quadraticCurveTo(317,272,101,h);g.fillStyle='#c5835c';g.fill()
  for(let i=0;i<17;i++){
   const x=R()*w
   if(x>55&&x<179)continue
   oval(x,257+R.b(0,30),R.b(3,6),R.b(14,42),i%2?fern:'#8e975f')
  }
 })
}

function ashlar(){
 return pic('221 acoustic tile',354,294,(g,w,h)=>{
  const R=rng(427)
  g.fillStyle='#e6c493';g.fillRect(0,0,w,h)
  for(let j=0;j<4;j++)for(let i=-1;i<2;i++){
   const x=i*w/2+(j%2)*w/4,y=j*h/4
   g.fillStyle=R.pick(['#bd8f69','#bb8964','#c4966b','#c59b73'])
   g.fillRect(x+1,y+1,w/2-2,h/4-2)
  }
  for(let j=0;j<9164;j++){
   g.fillStyle=j%2?'#6a443b31':'#ffe5bd44'
   g.fillRect(R()*w,R()*h,R.b(.35,2),R.b(.35,2))
  }
 })
}
function palmette(){
 return pic('221 cove leaf',173,205,(g,w,h)=>{
  g.translate(w*.5,h)
  for(let s of sides){
   g.save();g.scale(s,1)
   for(let d=0;d<3;d++){
    const x=47-5*d
    g.fillStyle=['#b2845a','#e7ba85','#dca46a'][d]
    g.beginPath();g.moveTo(-.7,-198+d*9);g.bezierCurveTo(42,-173+d*8,x,-151,x,-112)
    g.lineTo(-.7,-110);g.fill()
   }
   for(let i=0;i<3;i++){
    g.fillStyle='#976034';g.beginPath()
    g.ellipse(7+i*6,-151+i*11,3.6,14.8,.393+.184*i,0,TAU);g.fill()
   }
   rect(0,-56,82,56,'#c79468')
   rect(0,-88,62,36,'#e3bc8d')
   rect(0,-112,51,26,'#d8a06f')
   rect(0,-93,68,9,'#ae7645')
   rect(0,-58,86,9,'#edc799')
   g.restore()
  }
  function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 })
}

function sound(q,y,w=.421){
 q.box(0,y,.05,w,w*1.208,.132,0x9f7454,wood,61)
 q.front(0,y,.118,.923*w,w*1.106,0x644a3e,M.FABRIC)
 for(let s of sides)q.front(0,y+s*w*.51,.122,.852*w,.013,bronze,metal)
}
function acousticField(q,i,w){
 const panel=q.sub(0,.013)
 const h=7.989
 for(let j=0;j<3;j++)for(let k=0;k<3;k++){
  panel.front((j-1)*w/3,2.717+h*(k+.5)/3,0,w/3,h/3,0xffecd7,M.SIGN,ashlar())
 }
 panel.front(0,12.082,.01,w,2.877,0x4c465a,plinth)
 const r=i===2?5:6
 for(let j=0;j<r;j++){
  const x=w*((j+.5)/r-.5)
  panel.front(x,11.273,.071,w/r+.003,1.671,0xfbdfb4,M.SIGN,palmette())
 }
 for(let s of sides){
  panel.box(s*(w/2-.093),13.218,.076,.192,.261,.185,almond,plinth,61)
  panel.box(s*(w/2-.188),13.43,.081,.388,.196,.215,ochre,plinth,61)
 }
 panel.box(0,13.592,.073,w,.127,.211,almond,plinth,45)
 for(let s of sides)sound(q.sub(s*w*.303,.08),9.747,.479)
}

function architrave(q,y,w){
 const h=.341
 q.box(0,y,.049,w+.379,.204,.136,ochre,plinth,29)
 for(let s of sides){
  q.beam([s*(w*.5+.202),y,.067],[0,y+h,.067],.117,.169,honey,plinth)
  q.b.tri(q.p(0,y,.129),q.p(s*(w*.5+.176),y,.129),q.p(0,y+h,.129),buff,plinth,[0,0,1])
 }
 q.disk(0,y+.141,.142,.074,.074,bronze,metal,9)
}
function door(q,w,upper=false){
 q.box(0,1.123,.047,w+.192,2.333,.084,walnut,wood)
 q.front(0,1.127,.094,w+.053,2.289,ebony,wood)
 const n=upper?2:1
 for(let i=0;i<n;i++){
  const p=q.sub((i+.5-n/2)*w/n,.099)
  p.front(0,1.13,0,w/n-.027,2.235,upper?0x916041:0x784635,wood)
  p.box(0,1.016,.056,w/n-.146,.038,.035,bronze,metal,29)
  for(let s of sides)p.box(s*(w/(2*n)-.095),1.016,.031,.069,.144,.057,gild,metal,29)
  p.front(0,.125,.006,w/n-.063,.184,honey,metal)
  if(!upper){
   p.front(0,1.673,.005,w-.266,.915,walnut,wood)
   p.front(0,1.673,.008,w-.334,.85,0x875536,wood)
  }
 }
 q.box(0,2.403,.063,w+.287,.243,.119,ochre,plinth)
 exitBox(q.sub(0,.114),2,2.401)
 if(!upper)architrave(q,2.591,w)
}
function vent(q){
 q.box(0,8.831,.07,1.619,1.884,.144,buff,plinth)
 q.front(0,8.831,.146,1.506,1.789,0x634b39,metal)
 for(let i=-7;i<=7;i++)q.front(i*.094,8.831,.151,i===0?.034:.008,1.766,cream,metal)
 q.front(0,8.831,.156,1.513,.038,cream,metal)
}

function pier(q){
 q.box(0,7.066,.039,1.621,12.43,.159,plaster,plinth,29)
 q.front(0,7.513,.123,1.227,9.106,0xbd8b63,plinth)
 q.front(0,7.509,.127,1.077,8.948,buff,plinth)
 q.box(0,1.348,.048,1.717,2.746,.197,ochre,plinth,29)
 for(let [y,w,h,c]of [[2.692,1.826,.188,almond],[12.415,1.747,.096,ruby],[12.561,1.848,.153,almond],
  [12.714,1.971,.092,honey],[13.052,2.052,.532,buff],[13.364,2.172,.147,honey]]){
  q.box(0,y,.142,w,h,.226,c,plinth,61)
 }
}

export function sideWalls(f){
 for(let s of sides){
  const wall=d=>f.sub(s*half,-d,s*pi*.5)
  const q=wall(start/2)
  q.front(0,6.935,.004,start,13.956,plaster,plinth)
  q.front(0,1.336,.011,start,2.76,0xd2ad89,plinth)
  q.box(0,2.74,.041,start,.193,.081,almond,plinth,29)
  q.front(0,2.619,.081,start,.052,ruby,plinth)
  for(let i=0;i<3;i++){
   const a=trusses[i]+.761,b=i===2?start:trusses[i+1]-.761
   acousticField(wall((a+b)*.5),i,b-a)
   pier(wall(trusses[i]))
  }
  for(let d of [5.478,16.542,25.382]){
   const p=wall(d)
   door(p.sub(0,.051,0,rake(d)),1.076)
  }
  const upper=wall(13.476).sub(0,.129,0,loge(0))
  door(upper,1.663,true)
  upper.box(0,2.943,.052,1.891,.886,.166,ochre,plinth,61)
  upper.front(0,3.413,.147,1.896,1.769,0xfff2d8,M.SIGN,sunset(s))
  vent(wall(7.587).sub(0,.067))
  for(let d of [8.483,12.012,18.242,22.217])sound(wall(d).sub(0,.079),2.438,.274)
 }
}
