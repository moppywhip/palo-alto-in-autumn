// New artwork for the rescue. Kites, leaves and the silhouettes of
// ordinary cats carry the blue and pink palette through the high room.
import {M,pi,TAU,sin,cos} from './palette.js'
import {pic,textFit} from './atlas.js'

const ink='#334051',sky='#c4e1e5',pink='#ee9d9a',cream='#fff3de'
const palette=['#dc8479','#36767e','#f1be64','#75b2a0','#d7706f','#eaa785']
function paper(g){
 const pen=(c,w=4)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round'}
 const fill=(c,stroke)=>{g.fillStyle=c;g.fill();if(stroke)g.stroke()}
 const oval=(x,y,w,h,c,edge=false,turn=0)=>{
  g.beginPath();g.ellipse(x,y,w,h,turn,0,TAU);fill(c,edge)
 }
 const poly=(pts,c,edge=false)=>{
  g.beginPath();g.moveTo(...pts[0])
  for(let i=1;i<pts.length;i++)g.lineTo(...pts[i])
  g.closePath();fill(c,edge)
 }
 const paw=(x,y,r,c)=>{
  oval(x,y,r*.87,r*.65,c)
  for(let i=-1.5;i<2;i++)oval(x+r*i*.68,y-r*(1.28-i*i*.178),r*.279,r*.394,c,false,i*.29)
 }
 const cat=(x,y,size,c,flip,nap=false)=>{
  g.save();g.translate(x,y);g.scale(flip?-size:size,size)
  pen(ink,5)
  g.beginPath();g.moveTo(-27,-9);g.bezierCurveTo(-92,3,-86,-59,-107,-41)
  g.stroke()
  oval(-7,-34,47,36,c,true)
  poly([[2,-72],[5,-119],[32,-101],[67,-112],[57,-61]],c,true)
  oval(30,-73,36,29,c,true)
  g.fillStyle=c;g.fillRect(8,-99,40,15)
  for(let s of [-1,1]){
   const X=31+s*15
   if(nap){
    g.beginPath();g.arc(X,-72,6,.18,pi-.18);g.stroke()
   }else oval(X,-76,4,5,ink)
   oval(4+23*s,-5,18,8,c,true)
   for(let k of [0,1]){
    g.beginPath();g.moveTo(31+s*26,-67+k*5);g.lineTo(31+s*51,-69+k*9);g.stroke()
   }
  }
  poly([[25,-69],[36,-69],[31,-62]],ink)
  g.restore()
 }
 const kite=(x,y,s,c)=>{
  pen(ink,2.3)
  g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x-137*s,y+13*s,x+33*s,y+139*s,x-134*s,y+143*s);g.stroke()
  g.save();g.translate(x,y);g.rotate(.44);g.scale(s,s)
  poly([[0,-47],[38,0],[0,65],[-38,0]],c,true)
  poly([[0,-47],[0,65],[38,0]],cream,true);g.restore()
 }
 const leaves=(x,y,s,c)=>{
  g.save();g.translate(x,y);g.rotate(s)
  poly([[-19,0],[-8,-5],[0,-18],[8,-5],[19,0],[0,11]],c)
  g.restore()
 }
 return {pen,oval,poly,paw,cat,kite,leaves}
}
export function mural(){
 return pic('429 autumn kites',1104,538,(g,w,h)=>{
  const {pen,oval,poly,paw,cat,kite,leaves}=paper(g)
  g.fillStyle=sky;g.fillRect(0,0,w,h)
  pen(ink)
  oval(189,182,153,137,'#d3e9e8')
  oval(932,283,169,154,'#d3e9e8')
  for(let i=0;i<13;i++)leaves(36+81*i,49+39*sin(12.7*i+.07),i*.58,palette[i%6])
  kite(284,121,.769,'#ee9c87')
  kite(999,147,.973,'#e2ae43')
  for(let [x,y,s]of [[97,345,11],[145,274,13],[169,197,11],[942,331,12],[1018,372,14],[876,296,10]])
   paw(x,y,s,ink)
  textFit(g,'Be',534,158,134,81,'Serif',630,ink,-1)
  textFit(g,'Pawsitive',554,298,549,171,'Script',490,cream,2)
  textFit(g,'Pawsitive',546,287,549,171,'Script',490,ink,2)
  for(let i=0;i<19;i++){
   const x=9+i*59,y=530-13*cos(i)
   oval(x,y,87,21,'#95bcb1')
  }
  cat(172,511,1.45,pink,false)
  cat(385,518,.798,cream,true,true)
  cat(806,526,1.138,'#e7a24e',true)
  cat(1011,524,.99,pink,true,true)
  for(let i=0;i<4;i++)leaves(459+i*69,473-39*sin(i*1.08),i,palette[i])
 })
}
export function skyline(){
 return pic('429 rescue skyline',1232,306,(g,w,h)=>{
  const {pen,oval,poly,paw,cat,kite}=paper(g)
  g.fillStyle='#a9d9df';g.fillRect(0,0,w,h)
  for(let i=0;i<9;i++)oval(57+i*173,293,241,48+39*sin(i*2.71),'#75aa95')
  pen(ink,3)
  kite(192,69,.677,'#efb65a')
  kite(1113,76,.869,pink)
  for(let i=0;i<23;i++){
   const x=4+i*54,H=42+22*cos(i*3.751),c=palette[i%6]
   if(i%4===3){
    g.fillStyle=ink;g.fillRect(x+22,h-H-8,6,H+8)
    poly([[x+25,h-2.17*H],[x+49,h-17],[x,h-17]],'#3e786e')
   }else{
    poly([[x,h],[x,h-H],[x+24,h-H-22],[x+46,h-H],[x+46,h]],c)
    g.fillStyle=cream;g.fillRect(x+10,h-H+9,6,9)
    g.fillRect(x+26,h-17,9,17)
   }
  }
  cat(246,224,.942,cream,false)
  cat(976,228,.864,pink,true)
  textFit(g,'MINI CAT TOWN',615,107,514,75,'Fraunces',720,ink,4)
  textFit(g,'ADOPT   •   FOSTER   •   VOLUNTEER',617,172,422,23,'Sans',670,ink,7)
  for(let x of [358,874])paw(x,174,9,ink)
 })
}
export function checkIn(){
 return pic('429 check-in instructions',335,424,(g,w,h)=>{
  const {paw}=paper(g)
  g.fillStyle='#e9f4ef';g.fillRect(0,0,w,h)
  g.fillStyle=ink;g.fillRect(0,0,w,84)
  textFit(g,'Welcome!',w/2,42,246,51,'Script',500,cream,1)
  const lines=['Check in at the desk','Sign a waiver','Sanitize your hands','Put on shoe covers']
  for(let i=0;i<4;i++){
   const y=126+i*69
   paw(36,y+6,11,palette[i])
   textFit(g,lines[i],189,y,246,28,'Sans',660,ink,0)
  }
  textFit(g,'MINI CAT TOWN',w/2,393,221,19,'Fraunces',650,ink,6)
 })
}
export function pawPrint(color='pink'){
 return pic('429 paw '+color,94,88,(g,w,h)=>{
  const {paw}=paper(g);paw(w/2,61,29,color==='pink'?'#df7e7d':ink)
 })
}
