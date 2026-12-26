import {Frame,Batch,up,segment} from './mesh.js'
import {pi,TAU,cos,sin,atan2,abs,round,floor,hypot,clamp,max,min,rng,M,blend,tint,cream,rail,coal,gold} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
const red=0xbf3725,creamW=0xfff1dc,light=0xffdda0,gilt=0xb48145,black=0x282528,white=0xeee8dc
function sponsor(){
 return pic('cinema-marquee',896,394,(c,w,h)=>{
  c.fillStyle='#ffedbb';c.fillRect(0,0,w,h)
  for(let i=0;i<w;i+=20){
   let g=c.createLinearGradient(i,0,i+20,0)
   g.addColorStop(0,'#d0ae76');g.addColorStop(.18,'#ffecb7');g.addColorStop(.64,'#fce5a3');g.addColorStop(1,'#e1c28b')
   c.fillStyle=g;c.fillRect(i,0,20,h)
  }
  for(let y=0;y<h;y+=49.25){
   c.fillStyle='#906e4d';c.fillRect(0,y,w,2)
   c.fillStyle='#fff7e7';c.fillRect(0,y+2,w,3)
  }
  for(let [text,y,H] of [['CITY LIGHTS',65,79],['CHARLIE CHAPLIN',133,39],['THE GENERAL',249,82],['BUSTER KEATON',322,39]]){
   textFit(c,text,w/2+3,y+3,w*.94,H,'Narrow',680,'#a26c41',6)
   textFit(c,text,w/2,y,w*.94,H,'Narrow',680,H>50?'#aa241c':'#275548',6)
  }
 })
}
function logo(){
 return pic('cinema-script',1064,314,(c,w,h)=>{
  c.save()
  c.textBaseline='alphabetic'
  c.translate(53,236);c.rotate(-.054)
  c.font='400 255px Script'
  const f=c.measureText('Stanford')
  c.scale(948/f.width,216/(f.actualBoundingBoxAscent+f.actualBoundingBoxDescent))
  c.lineJoin='round'
  c.strokeStyle='#211c21';c.lineWidth=33;c.strokeText('Stanford',0,19)
  c.strokeStyle='#7d1e14';c.lineWidth=25;c.strokeText('Stanford',0,10)
  c.strokeStyle='#bf321a';c.lineWidth=19;c.strokeText('Stanford',0,0)
  c.strokeStyle='#ffbd69';c.lineWidth=6;c.strokeText('Stanford',0,0)
  c.fillStyle='#fff1c9';c.fillText('Stanford',0,0)
  c.restore()
 })
}
export function poster(no){
 return pic('poster'+no,264,392,(c,w,h)=>{
  c.fillStyle= no?'#e8cf92':'#192c3b';c.fillRect(0,0,w,h)
  const yellow=no?'#252f38':'#f6ca75'
  const rf=rng(345)
  c.fillStyle=no?'#cf4e31':'#efd68f';c.beginPath();c.arc(165,176,71,0,TAU);c.fill()
  if(no){
   for(let k=0;k<4;k++){
    c.fillStyle=['#c89760','#8f5541','#2c4751','#152f39'][k]
    c.beginPath();c.moveTo(0,h)
    for(let i=0;i<=w+15;i+=15)c.lineTo(i,175+k*38+rf.b(-30,29))
    c.lineTo(w,h);c.fill()
   }
   c.fillStyle='#162530';c.fillRect(19,210,220,18)
   for(let i=0;i<7;i++)c.fillRect(i*37,193,32,17)
   c.fillRect(29,182,20,14);c.fillRect(26,167,10,35)
   c.fillStyle='#5f6356'
   for(let i=0;i<8;i++){c.beginPath();c.arc(35+i*18,157-9*Math.sin(i*.4)-i*3,8+1.5*i,0,TAU);c.fill()}
  }else{
   for(let i=0;i<17;i++){
    let y=rf.b(144,253);c.fillStyle='#305368';c.fillRect(i*18,y,19,392-y)
    for(let j=0;j<8;j++){c.fillStyle=rf.pick(['#f8d493','#e38750','#142632']);c.fillRect(i*18+4,y+6+j*13,6,6)}
   }
   c.fillStyle='#9a3528';c.fillRect(0,278,w,114)
  }
  textFit(c,no?'THE GENERAL':'CITY LIGHTS',132,54,w*.88,54,'Narrow',700,yellow,5)
  textFit(c,no?'BUSTER KEATON':'CHARLIE CHAPLIN',132,316,w*.85,31,'Narrow',640,'#ffead0',6)
  textFit(c,'STANFORD   THEATRE',132,354,w*.81,13,'Sans',650,'#f6d496',12)
  c.strokeStyle='#ffe4ae';c.lineWidth=4;c.strokeRect(8,8,w-16,h-16)
 })
}
function grill(){
 return pic('cinema-lattice',270,308,(c,w,h)=>{
  c.fillStyle='#eeeae0';c.fillRect(0,0,w,h)
  for(let row=0;row<7;row++)for(let j=-1;j<5;j++){
   let x=(j+.5+(row%2)*.5)*w/5,y=row*43+37
   c.fillStyle='#575347';c.beginPath();c.arc(x,y-5,21,pi,2*pi)
   c.lineTo(x+1,y+17);c.lineTo(x-21,y-5);c.fill()
   c.strokeStyle='#afa693';c.lineWidth=4;c.stroke()
  }
  c.strokeStyle='#fef9ee';c.lineWidth=12;c.strokeRect(0,0,w,h)
 })
}
export function theatre(b,level){
 const f=new Frame(b,51.08,-11.66)
 const w=7.6,W=w/2,near=level===2,mid=level>=1
 // Ticket lobby, with the ticket booth projecting forward between the doors.
 f.box(0,5.65,-16.93,7.46,11.18,27,white,M.STUCCO)
 f.box(0,7.11,-1.82,w,7.16,3.72,white,M.STUCCO)
 f.flat(0,.165,-1.66,w+1.12,4.29,0x836451,M.SLATE)
 f.box(0,1.93,-3.36,w,3.85,.17,0x503527,M.PLANK)
 const fronts=[-W+.28,W-.28]
 for(let side of [-1,1]){
  let x=side*(W-.305)
  f.box(x,2,-1.69,.61,4.1,3.51,white,M.STUCCO)
  f.box(x,5.42,.11,.69,10.44,.42,creamW,M.STUCCO)
  for(let [y,h,w,d] of [[.28,.28,.85,.58],[.68,.52,.74,.5],[.976,.08,.86,.61],[3.32,.21,.82,.55],[9.94,.16,.78,.51],[10.17,.22,.93,.57],[10.55,.13,1,.66]]){
   f.box(x,y,.14,w,h,d,white,M.STONE,61)
  }
  if(near){
   for(let i=-2;i<=2;i++)f.box(x+i*.111,5.52,.336,.049,8.93,.06,0xddd4c4,M.STUCCO,29)
   let q=f.sub(x-side*.32,-1.16,side*pi/2)
   q.box(0,1.835,0,1.19,1.78,.144,gilt,M.METAL)
   q.box(0,1.835,.055,1.138,1.683,.088,black)
   q.front(0,1.835,.11,1.054,1.595,0xffe4bd,M.LIT,poster(side>0?1:0))
   q.box(0,2.87,.126,1.27,.068,.264,gilt,M.METAL)
   q.box(0,2.816,.14,1.06,.027,.08,light,M.GLOW)
  }
  for(let i=0;i<2;i++){
   let t=f.sub(side*(1.273+1.052*i),-3.15)
   t.box(0,1.528,0,1.044,2.71,.16,0x624231,M.PLANK)
   t.front(0,1.72,.1,.85,1.937,0x3b4243,M.GLASS,[0,0,1,1])
   t.box(0,1.192,.134,.82,.052,.082,gilt,M.METAL)
   t.box(side*.36,1.39,.155,.052,.54,.075,gold,M.METAL)
   t.front(0,3.166,0,.924,.41,0xf3c473,M.GLOW)
  }
  f.box(side*1.915,3.506,-2.78,2.38,.18,.23,gilt,M.METAL)
 }
 if(mid){
  let ticket=f.sub(0,-.92)
  for(let [y,h,r,c,m] of [[.165,.12,.815,black,0],[.29,.83,.76,0x7b442e,M.PLANK],[1.11,.083,.86,gilt,M.METAL],[1.19,1.49,.722,0x4a3a33,M.GLASS],[2.68,.15,.85,gold,M.METAL],[2.82,.28,.91,0x73351e,M.PLANK],[3.085,.15,.975,gold,M.METAL]]){
   ticket.pole(0,0,y,h,r,c,m,r,10)
  }
  for(let j=0;j<10;j++)ticket.pole(.733*cos(j*pi/5),.733*sin(j*pi/5),.282,2.46,.026,gilt,M.METAL)
  ticket.front(0,.704,.769,.851,.52,0x361f16)
  sign(ticket,0,.75,.779,.73,.195,'TICKETS',light,'Narrow',550,9,true)
  ticket.disk(0,1.73,.725,.107,.107,gold,M.METAL)
  for(let j=0;j<6;j++)ticket.disk(.065*cos(j*pi/3),1.73+.065*sin(j*pi/3),.731,.019,.019,black)
 }
 // Plaster crest, fluted piers and paired fretwork panels.
 for(let i=0;i<16;i++)f.box(-W+.22+i*(w-.44)/15,10.77,.02,.248,.38,.43,white,M.STUCCO)
 for(let side of [-1,1]){
  let x=side*2.15
  f.front(x,8.982,.096,1.82,2.02,0xf2ede1,M.SIGN,grill())
  for(let y of [7.91,10.073])f.box(x,y,.132,1.97,.121,.24,creamW,M.STUCCO)
  f.box(side*1.09,8.764,.14,.52,3.72,.335,creamW,M.STUCCO)
  if(mid){
   for(let j=-2;j<=2;j++)f.box(side*1.09+j*.087,8.56,.32,.029,3.69,.048,0xcec5b8)
   f.box(side*1.09,10.42,.206,.66,.18,.46,creamW)
   for(let j=-1;j<=1;j+=2)f.ball(side*1.09+j*.167,10.4,.449,.148,white)
  }
 }
 f.box(0,10.88,.08,2.738,.65,.46,white,M.STUCCO)
 f.box(0,11.28,.096,2.94,.154,.58,creamW)
 f.arch(0,10.66,.154,2.35,1.39,white,M.STUCCO)
 f.ring(0,10.957,.228,1.069,1.018,.115,creamW)
 f.disk(0,11.03,.355,.488,.488,0xddd5c9)
 f.ring(0,11.03,.371,.409,.409,.088,creamW,24,0,TAU)
 f.disk(0,11.03,.391,.294,.294,creamW)
 // Marquee plan is a shallow V; both halves have their own curved mesh backing.
 const R=3.84,D=3.19
 b.tri(f.p(-R,3.575,.114),f.p(R,3.575,.114),f.p(0,3.575,D),0xb6633a,M.METAL)
 b.tri(f.p(-R,3.461,.118),f.p(0,3.461,D),f.p(R,3.461,.118),0xd6a267,0,[0,-1,0])
 f.flat(0,3.461,-1.58,6.12,3.448,0xa37148)
 for(let s of [-1,1]){
  let q=segment(b,...(s<0? [f.x-R,f.z+.12,f.x,f.z+D] : [f.x,f.z+D,f.x+R,f.z+.12]))
  let L=q.len
  q.box(0,4.556,0,L,2.286,.22,red,M.METAL)
  q.box(0,4.55,.14,L-.153,2.149,.17,0x322f2a,M.METAL)
  q.front(0,4.55,.249,L-.274,1.943,0xfff3e1,M.LIT,sponsor())
  for(let yy of [3.43,5.694])q.box(0,yy,.243,L,.075,.109,0x862716,M.METAL)
  const length=12
  function top(i){return 6.38+.239*cos(i/length*pi*2)+.27*(1-i/length)}
  for(let i=0;i<length;i++){
   let x1=(i/length-.5)*L*s,x2=((i+1)/length-.5)*L*s
   b.quad(q.p(x1,5.725,0),q.p(x2,5.725,0),q.p(x2,top(i+1),0),q.p(x1,top(i),0),0x594835,M.FENCE,null,[0,0,.187,.47])
   q.pipe([x1,top(i),.036],[x2,top(i+1),.036],.04,black,M.METAL,.04,5,false)
  }
  q.front(0,6.201,.135,L*.989,1.445,0xffffff,M.LIT,logo())
  if(mid)for(let i=0;i<21;i++)q.ball(-L*.461+L*.922*i/20,3.437,.313,.038,light,M.GLOW,.038,.034,5)
 }
 f.box(0,5.156,D+.18,.598,3.63,.42,0xa7a19a,M.METAL)
 f.front(0,5.156,D+.396,.52,3.57,0xffe2aa,M.GLOW)
 for(let i=0;i<11;i++){
  let y=3.512+i*.319
  for(let s of [-1,1]){
   f.beam([0,y,D+.427],[s*.204,y+.084,D+.427],.106,.049,red,M.METAL)
   if(mid)f.ball(.265*s,y+.071,D+.46,.042,light,M.GLOW,.05,.069,6)
  }
 }
 if(near){
  f.box(0,3.38,.3,.39,.073,6.25,gilt,M.METAL)
  for(let x=-3;x<3.12;x+=.635)for(let z=-2.47;z<D-.36-abs(x)*.945;z+=.71){
   f.pole(x,z,3.411,.017,.081,light,M.GLOW,.082,7)
  }
 }
}
