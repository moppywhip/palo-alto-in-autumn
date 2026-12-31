// A new illustrated kelp forest for the blue California Avenue passage.
// All contours are built here. No photos or tracings of the community
// mural are used. The shared waterline lets the six scenes run together.
import {pic} from './atlas.js'
import {rng,sin,cos,pi,TAU} from './palette.js'

function paint(c,id){
 const R=rng(8253+751*id)
 const path=(p,fill,edge='',width=1)=>{
  c.beginPath()
  for(const q of p)if(q.length===6)c.bezierCurveTo(...q)
  else if(q.length===4)c.quadraticCurveTo(...q)
  else c.lineTo(...q)
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke()}
 }
 const dot=(x,y,w,h,color,a=0)=>{
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,a,0,TAU);c.fill()
 }
 const hue=(top,bottom,y,Y)=>{
  const g=c.createLinearGradient(0,y,0,Y)
  g.addColorStop(0,top);g.addColorStop(1,bottom)
  return g
 }
 const stamp=(x,y,size,turn,flip,draw)=>{
  c.save();c.translate(x,y);c.rotate(turn);c.scale(flip?-size:size,size)
  draw();c.restore()
 }
 c.lineJoin='round';c.lineCap='round'
 c.fillStyle=hue('#5fc5d2','#104573',0,248);c.fillRect(0,0,800,248)
 for(let j=0;j<11;j++){
  const x=(j+.5)*800/11
  const a=R.b(19,60)
  path([[x,0],[x+a*.35,0],[x-75+a,207],[x-138,207]],hue('#c5f1d937','#add1ee00',0,207))
 }
 for(let i=0;i<164;i++){
  const x=R.b(18,782),y=R.b(0,238)
  dot(x,y,R.b(1.4,24),R.b(.45,3),R.pick(['#1f608d25','#ebf7ef16','#65b4cc33']),R.b(-.1,.1))
 }
 for(let i=0;i<43;i++){
  const x=R.b(3,777),y=R.b(0,32)
  path([[x,y],[x+5,y+3,x+12,y],[x+22,y-2,x+25,y]],null,'#d0f2e29e',R.b(.6,2.4))
 }
 // Overlapping distant ridges, sunlit shelf and pebbly foreground.
 for(const [j,y,color]of [[0,175,'#196181'],[1,192,'#164d69'],[2,216,'#0f3b52']]){
  const p=[]
  for(let i=0;i<=80;i++){
   const a=i*TAU/80
   p.push([i*10,y+5*sin(a*3)+14*cos(a*(id+2))*sin(a*2)+4*sin(a*11+j)])
  }
  path([...p,[800,250],[0,250]],color)
 }
 const kelp=(x,height,phase,near)=>{
  const stem=(t)=>[x+9*sin(phase+t*6)*t+15*t,239-t*height]
  const base=near?R.pick(['#729141','#b4a84b','#a7622d','#326e5e']):'#286e79'
  const edge=near?'#eadc8544':'#a3dcce27'
  path(Array.from({length:20},(_,i)=>stem(i/19)),null,base,near?2.1:1.6)
  for(let i=1;i<=13;i++){
   const s=i%2?1:-1,a=R.b(10,24),h=R.b(8,18)
   const [u,v]=stem(i/13)
   const tip=u+a*s
   path([[u,v],[u+3*s,v-13,tip,v-h+7,tip,v-h-4],[tip+s*3,v-h+6,u+14*s,v+4,u,v]],base,edge,.67)
   if(near)dot(u+2*s,v,1.8,2.8,'#d7c579',s*.39)
  }
 }
 for(let i=0;i<17;i++)kelp(R.pick([R.b(23,134),R.b(633,747)]),R.b(47,192),R()*TAU,false)
 const fish=(color='#f4a03b')=>{
  path([[-14,-1],[-27,-11],[-24,0],[-27,11],[-13,1]],color,'#154256',.87)
  path([[-9,-5],[-1,-15,10,-9],[6,-5]],color,'#16465e',.77)
  path([[-17,0],[0,-14,14,-6,19,0],[7,10,-7,8,-17,0]],color,'#113f5a',1.45)
  path([[-13,1],[1,3,11,2,16,1],[10,7,-7,7,-13,1]],'#f6dba0')
  path([[-6,0],[5,-3],[1,2],[-6,4]],'#f5bb66')
  path([[7,-4],[3,-1,8,4]],null,'#7d471f',1)
  dot(12,-1,2,2,'#fdfbc9');dot(12,-1,1.16,1.16,'#062638')
  path([[-11,-3],[-3,-6,5,-5]],null,'#fceba9',1)
 }
 const shoal=(x,y,sz,flip)=>{
  for(let i=0;i<28;i++){
   const a=i%7-3,b=(i/7|0)-2
   const u=x+sz*(a*28+R.b(-5,5)),v=y+sz*(b*12+a*a*1.56+R.b(-3,3))
   stamp(u,v,sz*R.b(.28,.58),a*.065,flip,()=>fish(R.pick(['#86c6c3','#edca65','#e48c50','#96bbd6'])))
  }
 }
 const bubbles=(x,y,n)=>{
  for(let i=0;i<n;i++){
   const a=x+4*sin(i*1.52)+i*.43,b=y-i*6.7,r=R.b(.8,3.5)
   c.beginPath();c.arc(a,b,r,0,TAU);c.lineWidth=.88;c.strokeStyle='#cceee9a1';c.stroke()
   dot(a+r*.32,b-r*.45,r*.36,r*.29,'#f0fff3')
  }
 }
 const seal=()=>{
  path([[-74,1],[-106,-6,-125,-26,-142,-20],[-145,-11,-133,-2,-110,1],
        [-121,6,-131,12,-125,17],[-112,22,-90,11,-74,1]],'#3a5f73','#173a4f',1.8)
  path([[-103,1],[-69,-11,-32,-35,27,-26],[53,-23,61,-15,78,-24],
        [98,-50,123,-39,126,-29],[137,-26,140,-20,135,-16],
        [125,-8,116,-11,108,-3],[90,14,69,17,40,18],
        [23,36,-39,29,-68,12],[-80,5,-92,6,-103,1]],hue('#ccd4cc','#4e7c93',-32,22),'#213e52',2)
  path([[-55,10],[19,20,52,9,83,1],[111,-4,121,-24,133,-21],
        [138,-16,116,-11,108,-3],[71,34,-21,36,-55,10]],'#e5e1c7')
  for(let j=0;j<78;j++){
   const a=R.b(-48,68),b=R.b(-15,11)*(1-(a-10)**2/7200)
   dot(a,b,R.b(.73,2.65),R.b(.53,1.67),R.pick(['#395b6b84','#d9e0ca85']))
  }
  path([[52,1],[51,9,33,32,2,42],[-5,42,3,29,11,21],[26,7,38,-1,52,1]],'#52758a','#284b5d',1.4)
  path([[45,6],[39,17,22,32,9,36]],null,'#accbbb',1.56)
  dot(122,-22,12,6,'#e7dfbe')
  dot(132,-24,4,2.16,'#112d3a')
  dot(112,-29,4,4,'#092a3b');dot(113,-30,1.3,1.2,'#fff')
  for(let j=-2;j<=2;j++)path([[122,-22+j],[116,-24+j*3,106,-21+j*4]],null,'#fbefd0',.67)
 }
 const batRay=()=>{
  path([[-35,9],[-84,15,-106,47,-169,29]],null,'#192f53',2.36)
  path([[-56,14],[-67,4,-25,-27,-28,-76],[-20,-94,-4,-42,40,-23],
        [79,-20,93,-6,64,11],[51,18,44,17,37,23],[-2,47,-5,84,-29,74],
        [-11,44,-56,27,-56,14]],hue('#28426a','#7c9bb0',-65,61),'#142f53',2)
  path([[-26,-78],[-17,-84,-3,-35,39,-23],[11,-23,-17,-60,-26,-78]],'#99becf')
  path([[-26,72],[-18,53,-22,34,21,16],[44,17,51,13,65,10],[19,27,2,59,-26,72]],'#f7e9ce')
  path([[-33,4],[7,1,14,-12,61,-7]],null,'#8aacc8',3)
  dot(63,-10,4,3.3,'#1d3050');dot(64,-11,1.1,1.1,'#fff')
  for(let i=0;i<35;i++)dot(R.b(-21,33),R.b(-17,15),R.b(.8,1.9),1.2,'#9abac7')
 }
 const jelly=()=>{
  for(let j=-4;j<=4;j++){
   const p=[]
   for(let i=0;i<28;i++)p.push([j*6+sin(i*.55+j)*3+i*.21,i*2.87])
   path(p,null,j%2?'#e4ccdaaf':'#bb9bcbdb',j%2?1.26:2.3)
  }
  path([[-36,1],[-34,-36,-5,-42,15,-31],[27,-27,33,-13,37,0],
        [24,10,17,-5,9,4],[-1,11,-12,-4,-17,3],[-24,7,-31,5,-36,1]],
       hue('#ffdfcf','#b377b3',-34,6),'#f8ede7',1.7)
  for(let i=-2;i<=2;i++)path([[0,-30],[i*11,-25,i*12,-2]],null,'#f9dbc6a1',1.14)
  dot(-10,-27,8.2,2,'#fff1dbbe',-.37)
 }
 const crab=()=>{
  for(let d of [-1,1]){
   stamp(0,0,1,0,d<0,()=>{
    for(let j=0;j<4;j++){
     const x=49+5*j
     path([[14,j*2],[x,15-j*6],[x+12,29-j*5]],null,'#6b382f',5)
     path([[14,j*2],[x,15-j*6],[x+12,29-j*5]],null,'#f4a452',2.3)
    }
    path([[21,-4],[47,-18],[60,-34]],null,'#db6445',10)
    path([[52,-31],[43,-46,55,-59,71,-60],[59,-51,60,-46,63,-39],
     [73,-43,80,-52,83,-56],[87,-39,74,-18,52,-31]],'#ee783d','#934031',1.43)
   })
  }
  path([[-38,-16],[-20,-35,20,-35,38,-16],[32,20,-32,20,-38,-16]],'#e96333','#802e2c',1.8)
  path([[-26,-5],[0,0,26,-5],[18,11,-18,11,-26,-5]],'#fcbd67')
  for(let x of [-19,19]){dot(x,-26,6,6,'#ffcf82');dot(x,-26,3.76,4.2,'#342c43');dot(x+1,-28,1.3,1.2,'#fff')}
 }
 const squid=()=>{
  for(let i=0;i<7;i++){
   const a=i-3
   path([[23,a*4],[70,a*15,70,a*3,113,a*10],[99,a*8,132,a*6,137,a*10]],null,i%2?'#b9699c':'#e7a8b4',2.8)
  }
  path([[-74,0],[-82,-23,-48,-39,-29,-22],[2,-15,23,-21,32,-8],
        [38,5,26,18,6,19],[-33,16,-68,33,-74,0]],'#a96d9d','#69377d',1.55)
  path([[-68,-1],[-16,-22,20,-25,31,-8],[7,5,-28,20,-68,-1]],'#ed936e')
  for(let j=0;j<40;j++)dot(R.b(-40,11),R.b(-8,5),R.b(.2,2.1),1,'#ffd5aa')
  dot(20,-7,8,7,'#f1d0aa');dot(22,-7,5,5,'#243a58');dot(23,-9,1.7,1.5,'#fff')
 }
 shoal(182,72,.87,id%2===1)
 shoal(639,112,1.16,id%2===0)
 if(id===0){stamp(398,105,1.32,-.109,false,seal);bubbles(568,57,7)}
 if(id===1){
  stamp(315,81,1.32,.213,false,jelly);stamp(479,133,1.02,-.194,false,jelly)
  stamp(574,67,.78,.131,true,jelly);stamp(222,141,.71,-.131,true,jelly)
 }
 if(id===2){stamp(405,117,1.13,-.31,false,batRay);stamp(242,124,.55,.12,false,batRay)}
 if(id===3){stamp(384,184,1.21,.026,false,crab);shoal(416,69,1,false);bubbles(423,130,7)}
 if(id===4){stamp(327,111,1.18,-.26,true,squid);stamp(504,124,.79,.012,true,squid)}
 if(id===5){
  for(const [x,y,sz]of [[279,104,2.8],[389,147,3.9],[534,67,2.85],[593,154,1.81]])
   stamp(x,y,sz,.027,false,()=>fish('#ef883c'))
  bubbles(461,143,12)
 }
 for(let i=0;i<80;i++){
  const x=R.b(11,789),y=R.b(218,249),r=R.b(1,16)
  dot(x,y,r,r*.49,R.pick(['#31525c','#194053','#547877','#192f47','#859e8a']))
  dot(x-r*.09,y-r*.26,r*.56,r*.07,'#e5e8ba6f')
 }
 for(let i=0;i<7;i++)kelp(R.pick([R.b(35,109),R.b(661,757)]),R.b(41,163),R()*TAU,true)
 for(let i=0;i<9;i++){
  const x=R.b(41,754),y=R.b(211,236),r=R.b(3,11)
  const star=Array.from({length:10},(_,i)=>[x+cos(i*pi/5)*r*(i%2?.38:1),y+sin(i*pi/5)*r*(i%2?.29:.81)])
  path(star,R.pick(['#fa985d','#df6c5c','#c789a2']))
  dot(x,y,r*.19,r*.17,'#ffdec9')
 }
 // Speckled pigment in the cast concrete, especially around the curb.
 for(let i=0;i<2500;i++){
  const x=R()*800,y=R()*248
  dot(x,y,R.b(.24,1.03),R.b(.22,.84),R.pick(['#17395420','#efddc727','#bcd3cb27']))
 }
}
export function ocean(id){
 return pic('California Avenue kelp forest '+id,560,174,(c,w,h)=>{
  c.save();c.scale(w/800,h/248);paint(c,id);c.restore()
 })
}
