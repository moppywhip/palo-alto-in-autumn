// The measured square cap and the small stone on the axis of the flagstaff
// are separate objects. Preserve the gaps around them on the return island.
// All display type below is newly composed, including the abbreviated
// memorial captions. Sources and unmeasured particulars are in the notes.
import {M,pi,TAU,sin,cos,abs,rng,tint,mix} from './palette.js'
import {Frame} from './mesh.js'
import {pic,textFit,sign} from './atlas.js'
const bronze=0x635236,patina=0x443f30,raised=0xc2964a,chip=0xb2a58a,weather=0x887861
const pole=0xc7c5ba,rope=0xd5cdba,stone=0xbdb098,flagX=-293.479,flagZ=-45.288
const caps=[
 ['1861  •  1865','GRAND ARMY','OF THE REPUBLIC','CIVIL WAR VETERANS','McKINLEY POST No. 187','PALO ALTO','1918'],
 ['1908','NATIVE SONS','OF THE GOLDEN WEST','PALO ALTO','PARLOR No. 216','UNIVERSITY CIRCLE','OCTOBER 28'],
 ['CALIFORNIA','NATIVE DAUGHTERS','OF THE GOLDEN WEST','PALO ALTO','SANTA CLARA COUNTY','CALIFORNIA','★'],
 ['SANTA CLARA','CALIFORNIA','PIONEERS','OF SANTA CLARA COUNTY','PALO ALTO','CALIFORNIA','★']
]
function star(c,x,y,R,r,n){
 c.beginPath()
 for(let i=0;i<n*2;i++){
  const a=i*pi/n-pi/2,w=i%2?r:R
  c.lineTo(x+w*cos(a),y+w*sin(a))
 }
 c.closePath()
}
function panel(k){
 return pic('Veterans medallion '+k,249,337,(c,w,h)=>{
  c.fillStyle=k===3?'#5d4732':'#3e4034';c.fillRect(0,0,w,h)
  const silver=k===3?'#e0be80':'#e6bd72'
  c.strokeStyle=silver;c.lineWidth=2
  for(let t of [5,23])c.strokeRect(t,t,w-t*2,h-t*2)
  c.fillStyle=silver
  for(let s of [14,w-14])for(let j=0;j<14;j++){
   star(c,s,15+23.61*j,6.9,3.91,6);c.fill()
  }
  for(let j=0;j<5;j++)for(let y of [14,h-14]){
   star(c,w/2+35*(j-2),y,6.93,4.19,6);c.fill()
  }
  c.lineWidth=1.4
  for(let y of [79.6,147.2,255.6])c.fillRect(58,y,w-116,1.4)
  const rows=caps[k]
  for(let j=0;j<rows.length;j++){
   const y=[56,105,130,179,207,235,279][j],size=[21,23,16,14,13,15,21][j]
   textFit(c,rows[j],w/2+1,y+1.6,w-63,size,'Georgia',620,'#1d231f',2)
   textFit(c,rows[j],w/2,y,w-63,size,'Georgia',620,silver,2)
  }
 })
}
function banner(k){
 return pic('Hostess House flag '+k,390,208,(c,w,h)=>{
  if(!k){
   c.fillStyle='#f7eee1';c.fillRect(0,0,w,h)
   for(let i=0;i<7;i++){
    c.fillStyle='#b3363b';c.fillRect(0,32*i,w,16)
   }
   c.fillStyle='#243756';c.fillRect(0,0,156,112)
   c.fillStyle='#fcf6dc'
   for(let i=0;i<9;i++)for(let j=0;j<6-i%2;j++){
    star(c,13+j*26+i%2*13,11.2+11.2*i,5.9,2.632,5)
    c.fill()
   }
  }else{
   c.fillStyle='#212326';c.fillRect(0,0,w,h)
   c.strokeStyle='#eeeade';c.fillStyle='#eeeade';c.lineWidth=5
   c.beginPath();c.arc(w/2,102,56,0,TAU);c.stroke()
   c.beginPath();c.arc(197,95,26,0,TAU);c.fill()
   c.beginPath();c.moveTo(172,91);c.lineTo(163,106);c.lineTo(170,108);c.lineTo(173,122);c.lineTo(187,121);c.lineTo(186,144);c.lineTo(236,139);c.lineTo(213,114);c.lineTo(213,94);c.fill()
   c.fillRect(230,84,4,47);c.fillRect(222,81,18,6)
   textFit(c,'POW   MIA',195,27,212,29,'Sans',710,'#eeeadc',5)
   textFit(c,'YOU ARE NOT FORGOTTEN',195,179,253,17,'Narrow',630,'#eeeadc',3)
  }
 })
}
function fabric(q,l,k){
 let [u,v,U,V]=banner(k),W=k?2.399:3.188,H=k?1.312:1.656
 const n=l?21:9,m=l===2?7:3
 const point=(x,y)=>q.p(x*W+.031-y*.038,-y*H-.351*x+.068*sin(x*7),.274*sin(8*x+.41*y)*x+.105*sin(15*x-.18*y))
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
  const x=i/n,y=j/m,X=(i+1)/n,Y=(j+1)/m
  const uv=[mix(u,U,x),mix(V,v,Y),mix(u,U,X),mix(V,v,y)]
  q.b.quad(point(x,Y),point(X,Y),point(X,y),point(x,y),0xfffdf7,M.SIGN,null,uv)
 }
 for(let t of [0,H])q.pipe([-.016,-t,0],[.094,-t,.011],.013,raised,M.METAL)
}
function flagstaff(b,_,l){
 const q=new Frame(b,flagX,flagZ)
 for(let [y,h,d,c]of [[.125,.174,2.212,weather],[.296,.166,2.075,stone],[.441,.159,1.934,chip],[.584,.109,1.729,stone],[.676,1.826,1.57,stone],[2.506,.099,1.718,chip],[2.587,.129,1.832,stone],[2.705,.173,2.014,chip],[2.862,.106,2.084,stone]]){
  q.box(0,y+h/2,0,d,h,d,c,M.STONE)
 }
 const sq=q.sub(0,0,pi/4)
 sq.pole(0,0,2.967,.139,1.379,stone,M.STONE,1.079,4)
 q.pole(0,0,3.088,.101,.558,weather,M.STONE,.561,16)
 q.pole(0,0,3.188,.094,.379,bronze,M.METAL,.355,18)
 q.pole(0,0,3.271,.159,.302,patina,M.METAL,.25,18)
 q.pole(0,0,3.427,18.079,.159,pole,M.METAL,.066,l?14:7)
 for(let y of [3.445,3.632,3.882,7.775,14.497,21.451]){
  const r=.178-(y-3.44)*.0055
  q.pole(0,0,y,.052,r,chip,M.METAL,r,13)
 }
 q.ball(0,21.593,0,.125,0xeacf88,M.METAL,.125,.125,10)
 for(let i=0;i<4;i++){
  let f=q.sub(0,0,i*pi*.5)
  f.box(0,1.619,.786,1.217,1.72,.064,0x847560,M.STONE)
  f.box(0,1.621,.815,1.152,1.672,.033,bronze,M.METAL)
  for(let s of [-1,1]){
   f.box(.525*s,1.625,.837,.068,1.56,.039,raised,M.METAL)
   f.box(0,1.617+.763*s,.833,1.094,.043,.036,raised,M.METAL)
   if(l)for(let o of [-1,1])f.disk(s*.529,1.62+o*.698,.867,.017,.017,weather,M.METAL,9)
  }
  sign(f,0,1.632,.854,1.002,1.481,panel(i))
 }
 for(let s of [-1,1]){
  q.pipe([s*.069,3.285,.253],[s*.034,21.447,.075],.009,rope,M.FABRIC)
  q.box(s*.074,3.607,.173,.042,.236,.057,patina,M.METAL)
 }
 fabric(q.sub(0,.059,.475,21.209),l,0)
 fabric(q.sub(0,.104,.392,19.338),l,1)
 // The low memorial tablet faces the porch.
 const p=new Frame(b,-293.553,-47.807,pi)
 p.box(0,.243,0,.918,.205,.584,chip,M.STONE)
 p.box(0,.704,0,.784,.855,.391,stone,M.STONE)
 p.box(0,1.158,0,.813,.119,.432,weather,M.STONE)
 p.box(0,.796,.203,.672,.488,.037,bronze,M.METAL)
 p.front(0,.795,.226,.62,.451,patina)
 sign(p,0,.914,.23,.573,.058,'IN MEMORIAM',0xe7c781,'Georgia',570,2)
 sign(p,0,.791,.23,.526,.041,'IN HONOR OF THOSE',0xe7c781,'Georgia',570,1)
 sign(p,0,.711,.23,.411,.041,'WHO SERVED',0xe7c781,'Georgia',570,1)
}
function landmarkFace(){
 return pic('Hostess House landmark',457,346,(c,w,h)=>{
  const edge=(d,col)=>{
   c.beginPath()
   c.moveTo(3+d,h-3-d);c.lineTo(3+d,83+d);c.quadraticCurveTo(33+d,79+d,41+d,59+d)
   c.bezierCurveTo(83+d,61+d,116+d,9+d,w/2,9+d)
   c.bezierCurveTo(w-116-d,9+d,w-83-d,61+d,w-41-d,59+d)
   c.quadraticCurveTo(w-33-d,79+d,w-3-d,83+d);c.lineTo(w-3-d,h-3-d)
   c.closePath();c.fillStyle=col;c.fill()
  }
  edge(0,'#503a24');edge(5,'#eed197');edge(10,'#a17c4b');edge(15,'#d5ae6b')
  const text=(s,y,size,col='#4c351f')=>textFit(c,s,w*.5,y,w-60,size,'Georgia',650,col,1.5)
  text('HOSTESS HOUSE',91,29)
  text('1918    •    JULIA MORGAN, ARCHITECT',123,17)
  text('A GATHERING PLACE FOR SOLDIERS AND THEIR',161,13)
  text('FAMILIES AT CAMP FREMONT. PALO ALTO MOVED',182,13)
  text('THE HOUSE HERE AND OPENED IT TO THE CITY',203,13)
  text('AS A MEMORIAL AND A COMMUNITY CENTER.',224,13)
  text('CALIFORNIA HISTORICAL LANDMARK',266,14)
  text('No. 895',289,19)
  text('1976',313,14)
  c.beginPath();c.arc(w*.5,47,21,0,TAU);c.lineWidth=3;c.strokeStyle='#5d3c26';c.stroke()
  star(c,w*.5,45,15,6.8,5);c.fillStyle='#443020';c.fill()
 })
}
function historic(b,_,l){
 const q=new Frame(b,-301.871,-65.121,-.132),R=rng(19182024)
 q.ball(0,.638,0,1.013,0x826c5a,M.STONE,.729,.382,11)
 const rocks=[[-.838,.281,.239,.29],[-.917,.618,.162,.24],[-.791,.905,.127,.282],[-.518,1.106,.082,.31],[-.174,1.235,.022,.259],[.151,1.154,.13,.295],[.559,1.033,.138,.311],[.857,.808,.122,.219],[.798,.435,.132,.362],[.825,.195,.114,.286],[-.183,.157,.128,.197]]
 for(let [x,y,z,r]of rocks){
  const tone=R.pick([0x897a6b,0x766958,0x9d8c76,0x62584c,0x9f8e75])
  q.ball(x,y,z,r,tone,M.STONE,r*R.b(.699,1.231),r*.738,6)
  if(l)for(let i=0;i<4;i++)q.ball(x+R.b(-.08,.079),y+R.b(-.146,.153),z+r*.617,.056,tint(tone,R.b(.663,1.5)),M.STONE,.038,.057,5)
 }
 sign(q,0,.739,.464,1.179,.938,landmarkFace())
 for(let s of [-1,1])for(let t of [-1,1])q.disk(s*.509,.663+t*.288,.47,.013,.013,bronze,M.METAL,7)
 q.pole(.073,.792,.116,.169,.059,patina,M.METAL,.041)
 q.pipe([.079,.24,.793],[.088,.399,.706],.079,0x362f27,M.METAL,.099,9)
 q.pipe([.087,.358,.729],[.103,.429,.692],.11,0xffd58b,M.GLOW,.095,11)
}
export function memorialGrounds(world,insert){
 insert(flagX,flagZ,flagstaff,null,11)
 insert(-301.872,-65.127,historic,null,2)
 const g=world.nav
 g.rect(new Frame(null,flagX,flagZ),0,0,2.19,2.19,.034)
 g.rect(new Frame(null,-293.553,-47.807),0,0,.91,.578)
 g.rect(new Frame(null,-301.871,-65.121,-.132),0,0,2.018,.848)
 world.light.add(-301.871,-64.424,1.904,.67)
}

