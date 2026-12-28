// The booth, drinks shelves and event cards in the passage to the patio.
import {M,pi,TAU,rng} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {station} from './patioBar.js'

const walnut=0x64351d,wood=M.PLANK,steel=M.METAL,chrome=M.CHROME
const amber=0xffc876,white=0xe5d8bd,brass=0xac8548,black=0x16191d,gun=0x373639
function eventPoster(type){
 return pic('412 event '+type,196,254,(g,w,h)=>{
  const state=rng(592+type)
  const poster=[
   ['TRIVIA','WEDNESDAYS','BRING YOUR TEAM','#01373a','#5dc8ac','#eaaa42'],
   ['CLUB','NIGHT','THU    FRI    SAT','#28173c','#cb428a','#63caec'],
   ['GAME','DAY','BEER GARDEN','#990e18','#ffc053','#462723'],
   ['HAPPY','HOUR','PINT SPECIALS','#382411','#ec8f42','#f6c865']
  ][type]
  let [a,b,c,bg,hi,lo]=poster
  g.fillStyle=bg;g.fillRect(0,0,w,h)
  const edge=(x,y,r,col,k)=>{
   g.beginPath();g.arc(x,y,r,0,TAU)
   if(k){g.lineWidth=k;g.strokeStyle=col;g.stroke()}
   else{g.fillStyle=col;g.fill()}
  }
  for(let i=0;i<24;i++)edge(state()*w,state()*h,state.b(2,19),lo+'40')
  textFit(g,'THE PATIO',w/2,23,103,18,'Fraunces',680,'#fff6e7',7)
  textFit(g,a,w/2,76,156,52,'Narrow',790,hi,4)
  textFit(g,b,w/2,114,151,31,'Narrow',740,'#fff4dc',3)
  const x=w/2,y=170
  if(type===1){
   edge(x,y,32,'#141017')
   for(let i=0;i<8;i++)edge(x,y,14+i*2,'#5f4b70',.81)
   edge(x,y,11,lo);edge(x,y,1.77,'#141017')
  }else if(type===0){
   edge(x,y,32,lo)
   textFit(g,'?',x,y,46,49,'Fraunces',710,bg)
  }else if(type===2){
   edge(x,y,31,lo);edge(x,y,29,hi);edge(x,y,21,bg)
   g.fillStyle='#f8e6b8';g.fillRect(x-17,y-1.7,34,4.4)
   for(let i=-2;i<=2;i++)g.fillRect(x+i*5-1,y-6,2,12)
  }else{
   g.fillStyle='#fffad7';g.fillRect(x-19,y-28,38,57)
   g.fillStyle=lo;g.fillRect(x-16,y-18,32,42)
   for(let i=0;i<9;i++)edge(x+state.b(-12,12),y+state.b(-16,21),state.b(1.1,3.4),hi)
  }
  textFit(g,c,x,222,157,15,'Narrow',700,'#ffefce',6)
  textFit(g,'412  EMERSON  ST',x,241,132,10,'Narrow',600,hi,5)
 })
}
export function promotion(t,l,i,w=.492){
 const h=w*1.298
 t.box(0,0,0,w+.061,h+.071,.052,0x342520,wood)
 t.box(0,0,.027,w+.024,h+.027,.014,0xdacca7,wood)
 t.front(0,0,.036,w,h,white,M.SIGN,eventPoster(i))
 if(l===2)t.box(0,-h*.5-.023,.013,w+.042,.008,.049,brass,steel)
}
function speaker(t,l){
 t.box(0,.004,0,.364,.59,.341,black,M.MATTE)
 if(!l)return
 t.front(0,0,.171,.332,.542,gun,steel)
 for(let [y,r]of [[-.079,.134],[.164,.067]]){
  t.disk(0,y,.174,r,r,0x101014,M.MATTE,13)
  t.disk(0,y,.175,r*.87,r*.87,0x242427,steel,13)
  t.ball(0,y,.167,r*.431,0x131518,M.MATTE,r*.436,.029,6)
 }
 if(l===2){
  for(let u of [-.151,.151])for(let y of [-.244,.241])t.disk(u,y,.176,.008,.008,0x82837d,steel,5)
  t.front(0,-.249,.176,.067,.016,white,steel)
 }
 t.pipe([-.137,.307,0],[-.137,.369,-.033],.022,black,steel,.024)
}
function DJ(t,l){
 t.box(0,.481,0,2.817,.92,.372,0x311f1b,wood)
 t.box(0,.965,-.076,2.853,.074,.574,0x4c2c1f,wood)
 t.box(0,.885,.191,2.671,.017,.022,0xc58bdb,M.GLOW)
 for(let s of [-1,1]){
  t.box(.812*s,.46,.188,1.04,.619,.023,walnut,wood)
  t.box(.801*s,.431,.206,.921,.52,.036,0x42271e,wood)
  speaker(t.sub(1.083*s,.003,.286*s,2.404),l)
  t.box(s*1.082,3.012,.042,.047,.618,.046,black,steel)
 }
 if(!l)return
 t.box(0,1.046,-.038,1.409,.087,.464,gun,steel)
 t.box(0,.386,.151,.494,.678,.138,black,steel)
 t.disk(0,.4,.224,.198,.198,gun,steel,16)
 t.disk(0,.4,.226,.162,.162,0x101216,M.MATTE,14)
 for(let s of [-1,1]){
  const q=t.sub(.446*s,-.046,0,1.079)
  q.pole(0,0,.011,.031,.179,0x151013,steel,.175,17)
  q.pole(0,0,.041,.008,.162,s>0?0x725659:0xa4c8dc,chrome,.159,16)
  q.pole(0,0,.05,.003,.046,black,steel,.046,9)
  q.pole(0,0,.054,.018,.007,brass,chrome,.008,5)
  q.pipe([-.176,.062,.166],[-.051,.062,.094],.008,white,chrome,.009,5)
  q.box(-.049,.059,.094,.025,.012,.019,black,steel)
  q.box(-.178,.039,.161,.035,.065,.051,black,steel)
 }
 for(let j=-2;j<=2;j++){
  t.box(j*.074,1.095,-.081,.011,.008,.134,black,steel)
  t.box(j*.074,1.108,-.074+j*.021,.042,.027,.013,white,steel)
  for(let k=0;k<3;k++){
   const x=j*.074,z=k*.043+.016
   t.pole(x,z,1.095,.019,.013,0x242427,M.MATTE,.012,6)
   t.box(x,1.104,z,.005,.019,.024,[0x5edca6,0xbb5055,0x9dc9fb][k],M.GLOW)
  }
 }
 // A folded headset and its cord rest by the two decks.
 const p=t.sub(-1.024,-.062,0,1.005)
 for(let j=0;j<12;j++){
  const a=j*pi/12,b=(j+1)*pi/12
  p.pipe([.099*Math.cos(a),.028,.092*Math.sin(a)],[.099*Math.cos(b),.028,.092*Math.sin(b)],.013,black,steel,.013,5,false)
 }
 for(let s of [-1,1])p.pole(.097*s,0,0,.042,.048,gun,steel,.041,9)
 p.pipe([.095,.027,-.022],[.33,.006,.031],.004,black,steel,.004,5)
}
function door(q,l,staff){
 q.box(0,1.209,0,1.149,2.442,.115,0x40261d,wood)
 q.box(0,1.162,.062,1.013,2.328,.063,walnut,wood)
 q.front(0,1.157,.095,.953,2.237,0x854323,wood)
 if(l){
  q.box(-.399,1.065,.106,.097,.237,.029,brass,chrome)
  q.box(-.381,1.095,.143,.125,.021,.071,0xc7b580,chrome)
  q.box(0,1.726,.102,.38,.146,.012,0x26282a,steel)
  sign(q,0,1.726,.113,.302,.088,staff?'STAFF':'RESTROOM',white,'Narrow',700,3)
  q.front(0,.171,.096,.895,.167,0xa88958,chrome)
  for(let i=0;i<3;i++)q.pole(.529,.074,.231+i*.914,.118,.014,0x9c7344,chrome,.014,6)
 }
}
function exit(t,l){
 t.box(0,0,0,.498,.237,.141,0x9b9284,steel)
 t.box(0,0,.072,.449,.199,.024,0xdfd3c7,M.GLOW)
 sign(t,0,0,.089,.364,.152,'EXIT',0xd51111,'Narrow',810,5,true)
 if(l)for(let s of [-1,1]){
  t.box(.276*s,-.004,0,.062,.075,.073,0x686258,steel)
  t.pipe([.297*s,.004,.017],[.323*s,-.024,.076],.062,white,steel,.051,7)
 }
}
export function passage(f,l){
 // The dance floor backs up against the kitchen. Public access continues
 // underneath the low header to the left, between two timber partitions.
 f.box(3.303,1.607,-17.601,4.089,3.206,.139,0xa86140,M.BRICK)
 f.box(-.076,.563,-17.612,2.658,1.146,.121,walnut,wood)
 f.box(-.015,1.152,-17.472,2.59,.099,.324,0x75412b,wood)
 for(let s of [-1,1])f.beam([s*.942,.881,-17.547],[s*.942,1.147,-17.35],.046,.049,walnut,wood)
 DJ(f.sub(3.702,-17.005),l)
 exit(f.sub(-3.374,-17.581,0,3.082),l)
 exit(f.sub(.035,-.448,pi,2.885),l)
 door(f.sub(-5.054,-19.253,-pi/2),l,false)
 door(f.sub(-1.624,-20.566,pi/2),l,true)
 station(f.sub(-5.133,-1.437,-pi/2),l,0)
 if(l){
  f.box(-5.004,2.473,-19.895,.043,.085,3.062,0xc69d55,wood)
  f.box(-1.664,2.483,-19.907,.053,.083,3.264,0xc69d55,wood)
  for(let [i,d]of [20.317,21.046].entries())promotion(f.sub(-5.001,-d,-pi/2,1.623),l,i,.494)
  for(let [i,d]of [18.733,19.535].entries())promotion(f.sub(-1.653,-d,pi/2,1.641),l,i===0?2:3,.532)
  const h=f.sub(-3.563,-22.156,0,3.103)
  h.box(0,0,0,2.388,.443,.096,0x552817,wood)
  h.box(0,0,.043,2.307,.36,.051,0x212523,wood)
  sign(h,0,0,.075,2.016,.206,'BEER GARDEN',0xfce2ae,'Narrow',670,7)
  for(let k of [-1,1]){
   const t=h.sub(.875*k,.107,.086*k)
   t.box(0,.235,.083,.022,.119,.041,black,steel)
   t.pipe([0,.255,.084],[0,.149,.017],.063,gun,steel,.094,8)
   t.pipe([0,.151,.015],[0,.144,.01],.087,amber,M.GLOW,.081,7)
  }
  for(let i=0;i<4;i++){
   const x=1.907+1.831*(i%2),d=i<2?3.385:14.087
   const t=f.sub(x,-d)
   t.box(0,3.303,0,.269,.081,.209,gun,steel)
   for(let k of [-1,1]){
    const p=t.sub(.103*k,0,k*.41)
    p.pipe([0,3.251,0],[0,3.133,-.063],.061,black,steel,.056,8)
    p.pipe([0,3.136,-.061],[0,3.116,-.071],.051,i%3===0?0x9164db:0x5b9fc4,M.GLOW,.051,8)
   }
  }
 }
}
