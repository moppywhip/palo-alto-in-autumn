// Lettering and graphic details for 444 and 448. All marks and the
// simplified line of Himalayan peaks are drawn locally.
import {pic,textFit} from './atlas.js'
import {TAU,sin,cos,rng} from './palette.js'

const white='#fff',charcoal='#302b2b',ink='#7b2c22',paper='#fff3da',gold='#f5d733'
const triangle=(g,x,y,X,Y,a,b,c)=>polygon(g,[[x,y],[X,Y],[a,b]],c)
function polygon(g,p,c){
 g.fillStyle=c
 g.beginPath();g.moveTo(...p[0])
 for(let i=1;i<p.length;i++)g.lineTo(...p[i])
 g.closePath();g.fill()
}
function ellipse(g,x,y,w,h,c,a=0){
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fill()
}
const text=(g,s,x,y,w,h,c,n=700,tracking=1)=>textFit(g,s,x,y,w,h,'Sans',n,c,tracking)
export const momoName=()=>pic('448 sign',478,200,(g,w,h)=>{
 g.fillStyle=white
 const line=(x,y,W,H)=>g.fillRect(x,y,W,H)
 const stem=(x,y,Y,low=false)=>{
  const angle=low?1:-1
  polygon(g,[[x,y],[x+9,y+8*angle],[x+9,Y],[x,Y-8*angle]],white)
 }
 stem(7,86,167);line(9,164,25,8);line(36,55,9,103)
 g.beginPath();g.strokeStyle=white;g.lineWidth=9
 g.moveTo(40,147);g.quadraticCurveTo(40,168,31,168);g.stroke()
 stem(55,76,166);line(62,75,18,8)
 stem(81,21,166)
 g.beginPath();g.moveTo(78,79);g.lineTo(99,79);g.quadraticCurveTo(113,79,113,97);g.lineTo(113,167)
 g.lineTo(87,167);g.stroke()
 line(116,75,21,8)
 g.beginPath();g.moveTo(137,79);g.quadraticCurveTo(157,79,157,95);g.lineTo(157,167);g.lineTo(126,167)
 g.lineTo(126,113);g.quadraticCurveTo(126,98,140,98);g.lineTo(157,98);g.stroke()
 line(151,162,18,9)
 g.beginPath();g.moveTo(176,170);g.lineTo(176,100);g.quadraticCurveTo(176,79,191,79);g.lineTo(213,79);g.stroke()
 stem(204,80,181,true)
 g.beginPath();g.moveTo(239,170);g.lineTo(239,94);g.quadraticCurveTo(239,79,253,79);g.lineTo(308,79);g.stroke()
 stem(238,161,184);stem(277,77,197);stem(303,76,174,true)
 g.beginPath();g.ellipse(299,134,33,34,0,0,TAU);g.stroke()
 line(309,75,27,8);line(331,79,9,92)
 g.beginPath();g.moveTo(353,170);g.lineTo(353,94);g.quadraticCurveTo(353,79,370,79);g.lineTo(390,79)
 g.lineTo(390,153);g.lineTo(410,153);g.stroke()
 g.beginPath();g.ellipse(421,115,39,37,0,0,TAU);g.stroke()
})
export const mountain=(snow=false)=>pic('448 skyline '+snow,342,118,g=>{
 const peaks=[[1,99],[39,79],[57,74],[88,56],[107,47],[139,16],[158,19],[168,8],[203,31],
  [214,44],[226,38],[238,51],[253,49],[281,66],[290,64],[316,83],[339,96]]
 if(!snow){
  polygon(g,peaks.concat([[307,97],[297,107],[273,96],[242,107],[218,91],[189,104],
   [172,91],[153,109],[133,105],[107,91],[84,111],[71,95],[42,98],[24,95]]),white)
  return
 }
 const rim=peaks.map(([x,y])=>[x,y+7])
 polygon(g,rim.concat([[304,93],[278,81],[269,87],[244,67],[263,94],[245,91],[230,76],[224,84],
  [213,63],[205,72],[197,52],[208,88],[179,57],[184,81],[161,46],[144,95],[157,36],
  [120,69],[138,38],[101,76],[114,83],[72,91],[84,72],[44,91],[28,89]]),white)
 triangle(g,185,67,201,88,192,92,white)
 triangle(g,137,67,113,99,111,87,white)
})
export const steamLabel=()=>pic('444 logotype',443,168,g=>{
 g.fillStyle=white
 for(let [x,y,w]of [[188,7,23],[226,7,23],[173,24,94],[159,41,123],[160,58,121],[188,75,23],[226,75,23],[188,92,61]]){
  g.fillRect(x,y,w,11)
 }
 text(g,'SIMMER & STEAMER',221,126,438,35,white,770,1)
 text(g,'KOREAN RICE BOWL',221,158,241,14,white,700,19)
})
export const panda=()=>pic('444 delivery',284,96,(g,w,h)=>{
 g.fillStyle=charcoal;g.fillRect(44,5,234,85)
 ellipse(g,48,47,48,47,charcoal)
 g.fillStyle=gold;g.fillRect(81,11,191,73)
 ellipse(g,49,47,41,41,gold)
 ellipse(g,48,44,28,25,charcoal)
 ellipse(g,47,54,19,17,gold)
 for(let s of [-1,1]){
  ellipse(g,47+s*21,33,9,10,charcoal)
  ellipse(g,48+s*10,37,6,8,gold,s*.33)
 }
 ellipse(g,47,53,5,4,charcoal)
 triangle(g,39,71,56,71,47,78,charcoal)
 textFit(g,'熊猫外卖',179,43,142,31,'"PingFang SC"',800,charcoal,2)
 text(g,'H U N G R Y P A N D A',178,71,143,9,charcoal,700)
 for(let j=0;j<9;j++)g.fillRect(257+j%2*7,13+8*j,8,8)
})
export const open444=()=>pic('444 welcome',241,148,(g,w,h)=>{
 textFit(g,'welcome',120,25,184,41,'Script',500,'#fae8b6',2)
 textFit(g,'영업중',120,78,187,48,'"Apple SD Gothic Neo"',700,'#ec8ba8',11)
 textFit(g,'♡ 어서오세요 ♡',120,126,187,21,'"Apple SD Gothic Neo"',700,'#ffaca0',2)
})
export const steamNotice=k=>pic('444 window '+k,144,k?282:105,(g,w,h)=>{
 if(k===0){
  g.fillStyle=paper;g.fillRect(0,0,w,h)
  text(g,'Rice Bowl',w*.5,18,121,16,charcoal)
  for(let i=0;i<7;i++){
   g.fillStyle=i%2?'#92776b':'#997f73'
   g.fillRect(12,37+9*i,43+i%2*19,3)
   g.fillRect(104,37+9*i,24,3)
  }
  return
 }
 g.fillStyle='#8b332f';g.fillRect(0,0,w,h)
 ellipse(g,57,58,54,47,'#b35538')
 ellipse(g,62,55,54,47,'#ad3021')
 text(g,'Simmer',w/2,146,114,23,white)
 text(g,'& Steamer',w/2,175,114,23,white)
 text(g,'DELIVERY',w/2,224,104,12,paper,700,12)
})
export const menu448=()=>pic('448 pane',211,378,g=>{
 g.fillStyle=paper;g.fillRect(0,0,211,378)
 g.fillStyle=ink;g.fillRect(4,5,203,37)
 text(g,'Urban Momo',105,23,175,22,white)
 for(let [i,t]of ['Steamed Momo','Chicken Sekuwa','Chilli Momo','Bhute ko Bhaat','Mustang Aloo','Kwati'].entries()){
  const y=67+i*54,r=rng(448+i*47)
  text(g,t,133,y-4,117,13,ink)
  ellipse(g,36,y,29,21,charcoal)
  ellipse(g,36,y-2,28,20,white)
  for(let j=0;j<44;j++){
   const k=r(),a=r()*TAU
   ellipse(g,36+20*k*cos(a),y+12*k*sin(a)-2,4,3,r.pick(i===0?['#e2b890','#dec88b','#fff8d3']:['#994f16','#c24722','#819544','#903919','#c07b33']))
  }
  g.fillStyle='#c4905d';g.fillRect(81,y+10,101,2)
 }
})
