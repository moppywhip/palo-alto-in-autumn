import {pi,TAU,rng} from './palette.js'
import {pic,textFit} from './atlas.js'

const menu=[
 [
  ['SIGNATURE JUICES','Green Shield','Sunny Start','Clean Start','Wake Up Call'],
  ['FRESH JUICES','Herb Tonic','Joe’s Green Mile','Joe’s Identity','Go Away Doc']
 ],[
  ['SHAKES','Power Shake','Avo Shake','Coffee Shake','Protein Shake'],
  ['SANDWICHES','JOE’s Club','Tunacado','Spicy Tuna','Prosciutto','Avocado']
 ],[
  ['COFFEE','Flat White','Americano','Cappuccino','Cortado','Double Espresso'],
  ['BREAKFAST','Yogurt Bowl','Power Bowl','Acai Bowl']
 ]
]
export function menu508(k){
 return pic('508 board '+k,316,222,(g,w,h)=>{
  g.fillStyle='#201f20';g.fillRect(0,0,w,h)
  for(let [i,[heading,...items]]of menu[k].entries()){
   const x=12+i*155
   g.fillStyle='#f1b0c1';g.fillRect(x,39,133,1.1)
   textFit(g,heading,x+66,24,130,12,'Sans',730,'#f7c1cf',2)
   for(let [j,s]of items.entries()){
    const y=56+j*30
    textFit(g,s,x+66,y,129,10,'Sans',561,'#fbf2df',.6)
    g.fillStyle='#817c72';g.fillRect(x+31,y+14,70,.72)
   }
   textFit(g,'JOE & THE JUICE',x+66,204,75,6.6,'Sans',633,'#ecb8c4',5)
  }
 })
}
export function stamp508(){
 return pic('508 rose glass',192,192,(g,w,h)=>{
  const rose='#fab6c7',ink='#292326'
  const disk=(x,y,r,c)=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=c;g.fill()}
  disk(96,96,94,rose);disk(96,96,86,ink);disk(96,96,83,rose)
  const arc=(s,top)=>{
   for(let i=0;i<s.length;i++){
    if(s[i]===' ')continue
    const a=(i-(s.length-1)*.5)*(top?.241:-.264)
    g.save();g.translate(96,96);g.rotate(a)
    textFit(g,s[i],0,top?-69:69,15,16,'Sans',805,ink)
    g.restore()
   }
  }
  arc('JOE & THE',true);arc('JUICE',false)
  disk(26,109,3,ink);disk(166,109,3,ink)
  g.save();g.translate(96,98);g.rotate(-.118)
  // Small original illustration of a cold drink with a folded straw.
  g.beginPath();g.moveTo(-32,-21);g.lineTo(32,-21);g.lineTo(23,45);g.lineTo(-23,45)
  g.closePath();g.fillStyle=ink;g.fill()
  g.fillRect(-35,-30,70,6);g.fillRect(5,-52,6,24);g.fillRect(11,-52,23,6)
  for(let j=0;j<3;j++)disk(-9+j*7,-4+j*14,4,rose)
  g.restore()
 })
}

// Original monotone street drawing for the wall behind the digital menus.
// The roof lines, cornices and lit windows continue under the mirror joints.
export function town508(){
 return pic('508 Copenhagen street',1496,222,(g,w,h)=>{
  const R=rng(508025)
  const box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
  const path=(a,c)=>{
   g.beginPath()
   for(let [j,[x,y]]of a.entries())j?g.lineTo(x,y):g.moveTo(x,y)
   g.closePath();g.fillStyle=c;g.fill()
  }
  box(0,0,w,h,'#d4ccc7')
  let x=-24
  for(let i=0;x<w;i++){
   const n=3+Math.floor(R()*3),u=R.b(23,36),W=n*u+14,T=R.b(13,46)
   const c=R.pick(['#bab2ae','#797372','#8b8582','#c5bcb8','#9a928e','#a09d9b'])
   const edge=R.pick(['#e7ded5','#d4c8c4','#b5aeab'])
   box(x,T,W,220,c)
   path([[x,T],[x+21,T-35],[x+W-12,T-38],[x+W,T]],'#494543')
   for(let k=0;k<52;k++)box(x+R()*W,T+R()*161,R.b(3,16),.82,'rgba(68,64,59,0.23)')
   box(x,T,W,4,edge);box(x,T+4,W,2,'#5e534e')
   for(let j=0;j<n;j++){
    const v=x+7+u*(j+.5)
    if(i%3===0||j%2===0){
     box(v-7,T-20,14,17,edge);box(v-5,T-18,10,13,'#514d4c')
     path([[v-10,T-20],[v,T-28],[v+10,T-20]],'#423f40')
    }
    for(let s=0;s<3;s++){
     const y=T+13+((151-T)/3)*s
     box(v-8.5,y,17,27,edge);box(v-7,y+1,14,25,'#464343')
     box(v-6,y+2,5.5,R.b(5,22),R()<.3?'#c8b7ab':'#696364')
     box(v-.5,y,1,27,edge);box(v-8,y+10,16,1.2,edge)
     box(v-11,y+27,22,1.5,'#ded5ce')
    }
    box(v-u*.393,165,u*.788,32,j===1?'#d4c5bd':'#4b4643')
    if(j===1)box(v-u*.357,169,u*.714,28,'#79706a')
    else box(v-2,166,1,32,edge)
   }
   box(x,153,W,6,edge);box(x,159,W,2,'#484445')
   box(x,199,W,4,'#d1c6bc')
   box(x+W-3,T,3,201-T,'#484442')
   x+=W
  }
  box(0,203,w,19,'#88817f')
  for(let j=0;j<75;j++)box(R()*w,R.b(204,221),R.b(6,21),1,'#a79f9b')
  for(let i=0;i<=15;i++){
   const x=i*w/15
   box(x,0,1.45,h,'#342e2b');box(x+1.6,0,.75,h,'#e1d6c9')
  }
 })
}
export function magazine508(){
 return pic('508 newsprint',122,162,(g,w,h)=>{
  g.fillStyle='#e9e2cf';g.fillRect(0,0,w,h)
  textFit(g,'Palo Alto Weekly',w*.5,17,110,11,'Serif',700,'#37312c')
  g.fillStyle='#8a755c';g.fillRect(10,33,102,59)
  for(let j=0;j<6;j++){
   g.fillStyle=j%2?'#5d5b46':'#476037'
   g.beginPath();g.arc(12+j*19,47+7*Math.sin(j),12,0,pi);g.fill()
   g.fillStyle='#655244';g.fillRect(10+j*19,55,3,25)
  }
  g.fillStyle='#706f66'
  for(let i=0;i<3;i++)for(let j=0;j<11;j++)g.fillRect(9+i*36,99+5*j,j===10?14:29,1.7)
 })
}
