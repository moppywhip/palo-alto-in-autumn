// Draw the four boards once into the shop atlas at build time.
import {rng,sin,TAU} from './palette.js'
import {pic} from './atlas.js'
const boards=[
 ['LOCAL UNION','Uniting Local','Farms & Ranches','to create great','FOOD & DRINK'],
 ['LIFE','IS SO','endlessly','DELICIOUS'],
 ['If you love','GOOD FOOD','support your','LOCAL','farmers']
]
// The welcome board uses a broad white chalk marker. A stroke starts
// with a point followed by straight, quadratic or cubic segments.
function welcomeBoard(c,R){
 const line=(x,y,...path)=>{
  c.beginPath();c.moveTo(x,y)
  for(const p of path){
   if(p.length===2)c.lineTo(...p)
   else if(p.length===4)c.quadraticCurveTo(...p)
   else c.bezierCurveTo(...p)
  }
  c.stroke()
 }
 const letters={
  P:[58,()=>{
   line(9,6,[15,91])
   line(-4,28,[2,-5,51,-7,50,22],[49,39,36,47,14,50])
  }],
  l:[29,()=>line(12,0,[8,54,4,105,36,67])],
  e:[48,()=>line(12,63,[52,49,36,18,17,37],[-4,60,7,106,56,62])],
  a:[54,()=>{
   line(39,40,[14,9,-6,74,14,79],[33,85,42,47,42,34])
   line(42,39,[39,74,43,96,64,61])
  }],
  s:[41,()=>{
   line(30,36,[21,15,-6,33,13,51],[55,85,6,89,4,71])
   line(28,77,[39,77,50,60])
  }],
  S:[63,()=>line(46,14,[33,-10,3,3,12,25],[21,46,61,41,53,70],[46,101,8,98,0,76])],
  t:[37,()=>{
   line(19,10,[14,75,11,101,46,58])
   line(0,35,[23,31,38,32])
  }],
  d:[54,()=>{
   line(44,41,[10,3,-5,81,17,81],[41,81,45,32,50,-1])
   line(44,40,[37,92,45,86,63,66])
  }],
  W:[84,()=>line(4,4,[12,78],[38,12],[54,76],[80,-2])],
  A:[67,()=>{
   line(1,77,[28,13,35,1,43,4],[48,6,60,57,65,79])
   line(14,52,[51,49])
  }],
  I:[21,()=>line(11,2,[10,76])],
  T:[64,()=>{line(-2,6,[33,3,63,4]);line(30,7,[32,76])}],
  O:[68,()=>line(29,4,[-15,12,1,93,38,79],[68,67,73,1,29,4])],
  B:[61,()=>{
   line(10,4,[9,77])
   line(7,9,[52,-15,66,20,16,36],[84,23,57,85,11,77])
  }],
  E:[56,()=>{line(49,3,[11,6],[9,77],[54,74]);line(10,41,[41,38])}],
  ' ':[14,()=>{}]
 }
 c.save()
 c.fillStyle='#192128';c.fillRect(0,0,384,534)
 c.lineCap=c.lineJoin='round'
 const word=(s,x,y,w,h,thick)=>{
  c.save();c.translate(x,y);c.rotate(-.033)
  const caps=s===s.toUpperCase(),gap=caps?6:0
  c.scale(w/Array.from(s).reduce((sum,k)=>sum+letters[k][0]+gap,0),h/84)
  for(let k of s){
   c.save();c.translate(0,R.b(-2,3));c.rotate(R.b(-.06,.035))
   for(let i=0;i<3;i++){
    c.lineWidth=thick+[4,0,-5][i]
    c.strokeStyle=['#7e9caf65','#dce9ea','#fafbeb73'][i]
    letters[k][1]()
    c.translate(-.71,.37)
   }
   c.restore();c.translate(letters[k][0]+gap,0)
  }
  c.restore()
 }
 word('Please',38,47,299,76,13.3)
 word('WAIT',87,153,222,74,17.1)
 word('TO BE',77,248,229,65,16.7)
 word('Seated',37,338,300,92,13.7)
 c.lineWidth=3.6;c.strokeStyle='#cadde2'
 line(92,140,[19,143,50,160,70,152],[169,118,277,137,330,129])
 line(124,431,[165,415,312,429,307,443],[304,465,261,445,273,441])
 for(let i of [1,-1]){
  c.save();c.translate(192,0);c.scale(i,1)
  line(8,466,[67,434,98,528,114,494],[139,458,80,464,105,501],[122,522,150,498,177,493])
  line(143,152,[171,182,114,214,157,298])
  line(16,12,[67,31,105,-5,142,16],[182,42,123,38,134,24])
  for(const [x,y,s] of [[0,499,.94],[144,215,.71],[155,239,.59],[5,32,.43]]){
   c.save();c.translate(x,y);c.rotate(x?.46:.14);c.scale(s,s)
   line(0,0,[-5,-23,-49,-28,-24,-55],[-1,-48,8,-32,0,0])
   line(0,0,[-5,-34,-24,-55])
   line(-8,-23,[-25,-31]);line(-14,-35,[-28,-41])
   c.restore()
  }
  c.restore()
 }
 c.restore()
}
export function writing(id){
 return pic('271 handboard '+id,384,534,(c,w,h)=>{
  const R=rng(id+4735)
  c.fillStyle='#1c242a';c.fillRect(0,0,w,h)
  c.strokeStyle='#bbb6a417';c.lineWidth=3
  for(let j=0;j<147;j++){
   const x=R()*w,y=R()*h
   c.beginPath();c.moveTo(x,y);c.lineTo(x+R.b(14,91),y+R.b(-15,21));c.stroke()
  }
  // Fit these rows to their frames. Each line has its own baseline,
  // and the capitals on a mixed line curve up above the lower case.
  const blit=(j,y,H,W=321)=>{
   const label=boards[id][j],caps=label.toUpperCase()===label
   const weight=caps?500:400
   c.save()
   c.font=weight+' 90px Narrow'
   c.fillStyle='#f2f1e4';c.strokeStyle='#eef0e3';c.lineWidth=1.64
   c.textBaseline='alphabetic';c.textAlign='center'
   const advance=Array.from(label,k=>c.measureText(k).width+1.9)
   const total=advance.reduce((a,b)=>a+b,0)
   c.translate(192,y);c.rotate(R.b(-.015,.015))
   const box=c.measureText(label)
   const tall=box.actualBoundingBoxAscent,base=box.actualBoundingBoxDescent
   c.scale(W/total,H/(tall+base))
   let x=-total/2
   for(let k=0;k<label.length;k++){
    const m=advance[k]
    c.save();c.translate(x+m/2,(tall-base)/2+R.b(-2.8,2.8)+2.66*sin(k*1.09))
    c.rotate(R.b(-.069,.054));c.scale(R.b(.926,1.02),R.b(.922,1.011))
    c.fillText(label[k],0,0);c.strokeText(label[k],0,0)
    c.restore();x+=m
   }
   c.restore()
  }
  if(id===3){
   welcomeBoard(c,R)
   for(let k=0;k<4421;k++){
    c.fillStyle=k%3?'#07121e64':'#80979e4c'
    c.fillRect(R()*w,R()*h,R.b(.46,1.9),R.b(.583,3.12))
   }
   return
  }
  if(id===1){
   blit(0,94,113,217);blit(1,202,71,147);blit(2,302,121,281);blit(3,420,94,279)
  }else{
   blit(0,77,74);blit(1,176,89);blit(2,266,73);blit(3,356,78);blit(4,446,74)
  }
  c.strokeStyle='#bcc4b1';c.lineWidth=3.1
  if(id!==1)for(const y of [128,224,311,403]){
   c.beginPath()
   c.moveTo(31,y+1);c.bezierCurveTo(82,y+6,125,y-5,174,y)
   c.bezierCurveTo(211,y+10,264,y-4,353,y-1);c.stroke()
   c.beginPath();c.arc(193,y,R.b(4,7),0,TAU);c.stroke()
  }
  for(let z of [1,-1]){
   c.save();c.translate(w*.5,h-21);c.scale(z,1)
   c.beginPath();c.moveTo(1,-480);c.bezierCurveTo(46,-503,136,-465,160,-491)
   c.bezierCurveTo(187,-526,104,-509,149,-487);c.stroke()
   c.lineWidth=2.77
   for(let i=0;i<3;i++){
    c.beginPath();c.arc(135-i*14,-503+i*3,2.67,0,TAU);c.stroke()
   }
   if(id===1){
    c.save();c.translate(137,-327)
    c.beginPath();c.moveTo(-29,0);c.bezierCurveTo(63,-27,23,-62,0,-43)
    c.bezierCurveTo(-13,-33,1,-20,9,-30)
    c.moveTo(-30,6);c.bezierCurveTo(63,-5,36,42,18,43)
    c.bezierCurveTo(-7,40,6,15,17,24);c.stroke()
    c.restore()
   }
   c.beginPath();c.moveTo(0,0);c.bezierCurveTo(65,-32,96,28,147,-23)
   c.bezierCurveTo(174,-55,129,-61,139,-38);c.stroke()
   for(let i=0;i<4;i++){
    const x=100+i*12
    c.beginPath();c.ellipse(x,-13-i*2,8,3.5,-.8,0,TAU);c.stroke()
   }
   c.restore()
  }
  c.fillStyle='#1c181e80'
  for(let k=0;k<2400;k++)c.fillRect(R()*w,R()*h,R.b(.43,2.6),R.b(.47,2.024))
 })
}
