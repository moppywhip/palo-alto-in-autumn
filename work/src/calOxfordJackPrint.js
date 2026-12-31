// The three high panels sit on the old shake roof. The fourth
// stands on the pole at the exit. All type and food drawings here
// are original, including the rotating posters inside the glass.
import {M,pi} from './palette.js'
import {pic,textFit} from './atlas.js'

const warm='#fdf8eb',ink='#38282a',red='#b82037'
const rect=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
function oval(g,x,y,a,b,c){
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,pi*2);g.fill()
}
function polygon(g,c,...pts){
 g.fillStyle=c;g.beginPath()
 for(let i=0;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1])
 g.closePath();g.fill()
}
function raised(){
 return pic('2280 cabinet lettering',260,242,(g,w,h)=>{
  rect(g,0,0,w,h,'#535f6c')
  polygon(g,'#ad1427',12,27,130,3,248,27,248,146,130,188,12,146)
  polygon(g,'#c91834',12,27,130,3,248,27,248,146,130,134,12,146)
  g.save();g.translate(130,91);g.rotate(-.14)
  textFit(g,'Jack',0,0,207,126,'Serif',525,warm,-4,true)
  g.restore()
  textFit(g,'in the box',130,210,224,31,'Trebuchet MS',645,warm,1)
 })
}
export function cabinet(r,l,size=1.85,depth=.322){
 const height=.931*size
 r.box(0,0,-depth/2,size,height,depth,0x929698,M.METAL)
 if(!l){
  r.front(0,.096*size,.012,size*.899,height*.645,0xb92436,M.MATTE)
  return
 }
 r.front(0,0,.012,size,height,0xffffff,M.LIT,raised())
}
function sandwich(g,crispy=false){
 oval(g,2,48,72,9,'#48221349')
 oval(g,0,34,69,15,'#c47030')
 oval(g,0,29,68,13,'#efa849')
 for(let i=0;i<7;i++)oval(g,(i-3)*18,18+(i%2)*4,19,7,'#779e29')
 oval(g,0,20,68,9,'#e7df8e')
 if(crispy){
  oval(g,0,11,71,13,'#c0651b')
  for(let i=-6;i<=6;i++)oval(g,i*10+2,(i*i)%7+4,11,7,i%2?'#f8c75c':'#eda341')
 }else{
  oval(g,-1,11,72,15,'#64281c')
  for(let i=-6;i<=6;i++)oval(g,i*10+1,(i*i)%7+8,8,4,i%2?'#732d20':'#8a4830')
  polygon(g,'#ffbd2f',-69,-5,-44,17,-28,5,3,12,42,19,68,-2,12,-10)
 }
 oval(g,2,-2,67,7,'#c43b25')
 for(let i=0;i<7;i++)oval(g,(i-3)*18,-8+(i%2)*3,18,6,'#83b732')
 oval(g,0,-13,69,9,'#ffe6a4')
 oval(g,0,-18,69,11,'#b25926')
 oval(g,0,-22,67,18,'#e58f32')
 oval(g,0,-27,58,13,'#edaa47')
 for(let i=0;i<20;i++)oval(g,Math.sin(i*3.701)*53,-17-(i*7.6)%14,2.3,1,'#ffeec1')
}
function drink(g){
 oval(g,0,62,52,8,'#38241837')
 polygon(g,'#e2c0d1',-39,-39,39,-39,29,58,-29,58)
 polygon(g,'#f6e9e1',-33,-38,13,-38,5,56,-23,56)
 for(let i=0;i<17;i++)oval(g,Math.sin(i*3.655)*22,39-(i*13)%61,2+i%3,3,'#945179')
 g.save();g.rotate(.284)
 rect(g,2,-101,7,75,'#b63047');g.restore()
 for(let i=-3;i<=3;i++)oval(g,i*10,-49+i*i,13,24,'#f5d4e3')
 for(let i=-3;i<=3;i++)oval(g,i*10,-41+i*i,8,22,'#fff4f1')
 rect(g,-42,-42,84,6,warm)
 oval(g,0,-63,10,7,'#bc2240')
}
const items=[
 ['#f7f4e5','JUMBO','JACK',red,ink],
 ['#f2f0dd','CRISPY','CHICKEN','#597a35',ink],
 ['#281d23','BACON','ULTIMATE',warm,'#f7c255'],
 ['#5f365b','BOBA','MILK TEA',warm,'#fdd9f4'],
 ['#e9decb','SPICY','CHICKEN',red,ink],
 [warm,'WE ARE','HIRING',red,'#31384c']
]
export function offer(i){
 return pic('2280 window '+i,188,235,(g,w,h)=>{
  let [paper,a,b,c,k]=items[i]
  rect(g,0,0,w,h,paper)
  rect(g,7,7,w-14,4,c);rect(g,7,h-11,w-14,4,c)
  textFit(g,a,94,34,166,33,'Narrow',880,c,0,true)
  textFit(g,b,94,68,166,32,'Narrow',840,k,0,true)
  if(i===5){
   rect(g,12,95,164,33,'#b92839')
   textFit(g,'JOIN OUR TEAM',94,112,151,21,'Sans',810,warm)
   for(let j=0;j<3;j++)textFit(g,['APPLY','IN THE STORE','PALO ALTO'][j],94,152+j*26,144,16,'Sans',610,j===2?red:ink,4)
   return
  }
  g.save()
  if(i===3){g.translate(96,162);g.scale(.76,.76);drink(g)}
  else{
   g.translate(92,148);g.scale(1.101,1.101)
   sandwich(g,i===1||i===4)
   textFit(g,i===2?'DOUBLE':'MADE TO ORDER',0,58,151,10,'Sans',714,c,6)
  }
  g.restore()
 })
}
function backPrint(i){
 return pic('2280 hanging card back '+i,132,165,(g,w,h)=>{
  const paper=['#f3ebd8','#a32c33','#532729'][i]
  rect(g,0,0,w,h,paper)
  g.save();g.translate(66,82)
  g.rotate(i===1?.137:-.175)
  if(i===1){
   g.scale(.691,.691)
   drink(g)
  }else{
   g.scale(.748,.748)
   sandwich(g,i===2)
  }
  g.restore()
  rect(g,9,h-22,w-18,1,i?warm:red)
  textFit(g,'JACK IN THE BOX',66,153,95,8,'Narrow',704,i?warm:red,6)
 })
}
export function poster(q,l,x,y,w,i){
 if(!l)return
 const h=w*1.25
 q.box(x,y,-.101,w+.025,h+.024,.018,i===5?0x3b3547:0xebe8dc,M.MATTE)
 q.front(x,y,-.086,w,h,0xffffff,M.SIGN,offer(i))
 q.sub(x,-.119,pi).front(0,y,0,w,h,0xffffef,M.SIGN,backPrint((i+1)%3))
 if(l===2)for(let k of [-1,1]){
  q.box(x+.32*k*w,y+h*.497,-.111,.041,.046,.031,0x9a9381,M.METAL)
  q.pole(x+.32*k*w,-.116,y+h*.5,2.871-y-h*.5,.004,0x544d45,M.METAL,.004,4,false)
 }
}
