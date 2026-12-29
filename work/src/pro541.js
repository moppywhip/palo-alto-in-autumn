// Ramona elevation and the former savings and loan next door.
import {pi,TAU,cos,sin,atan2,hypot,round,rng,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {paper,shell,shade} from './millwork.js'
import {glazing,glass} from './display.js'
import {bush} from './garden.js'
import {arcade} from './ramona.js'
import {walls,redTile} from './laneDetails.js'
import {pro,proFrame,outside541} from './proPlan.js'
import {diningRoom} from './proInterior.js'

const wall=0xf4eada,ink=0x24231f,joist=0x384e44,cacao=0x48332b,tan=0xdda65c,clay=0x9f583d,trim=0x2f3f36
function gilt(f,l){
 if(!l)return
 const lettering=pic('pro541-bronze',185,241,(g,w,h)=>{
  g.translate(.49*w,.5*h)
  g.rotate(-.281)
  for(let [u,v,c] of [[1,5,'#462d1d'],[0,3,'#c68639'],[-1,-1,'#ffefad']]){
   textFit(g,'The',u-11,v-44,124,72,'Script',800,c,-2,true)
   textFit(g,'Pro',u-6,v+33,155,105,'Script',800,c,-3,true)
   g.beginPath();g.lineWidth=7;g.lineCap='round';g.strokeStyle=c
   g.moveTo(u-70,v+92);g.quadraticCurveTo(u-13,v+69,u+66,v+77);g.stroke()
  }
 })
 f.front(.021,4.734,.027,1.074,1.605,0x503820,M.SIGN,lettering)
 f.front(0,4.763,.117,1.074,1.605,paper,M.SIGN,lettering)
}
function upper(f,l){
 const w=10.646,W=1.219,H=5.806,B=3.89,X=[-4.104,-1.698,1.698,4.104]
 walls(f,-w*.5,w*.5,3.465,6.168,X.map(x=>[x,W,B,H]),wall)
 const v=f.sub(0,-.244,pi)
 walls(v,-w*.5,w*.5,3.296,5.736,X.map(x=>[x,W,B,H-.163]),0x444443)
 f.box(0,3.717,.045,w,.219,.319,joist,M.PLANK)
 for(let x of X){
  glazing(f,x,W,B,H,2,trim,l,-.111,5.072,.043,.183)
  for(let s of [-1,1]){
   f.box(x+s*(W/2+.032),4.852,-.034,.116,2.092,.391,joist,M.PLANK)
   if(l){
    f.box(x+s*.653,5.746,.139,.173,.189,.198,trim,M.PLANK)
    f.box(x+s*.631,3.514,.177,.128,.209,.369,cacao,M.PLANK)
    f.box(x+s*.322,4.821,-.071,.017,H-B,.033,trim,M.METAL)
   }
  }
  f.box(x,5.837,.024,1.469,.097,.39,joist,M.PLANK)
  f.box(x,3.855,.036,1.493,.095,.427,joist,M.PLANK)
  if(l)for(let y of [4.483,5.507])f.box(x,y,-.077,W,.018,.047,trim,M.METAL)
 }
 gilt(f,l)
 redTile(f,l,w+.104,6.017,-3.911,4.587,1.316,clay,.68)
}
// Draw successive half-turns of the wrought iron in the fanlight. Each
// scroll is tangent to a radial bar and coils toward its neighbour.
function scroll(q,a,radius,direction,scale){
 const pt=(u,v)=>[(radius+u)*cos(a)-v*sin(a),2.763+(radius+u)*sin(a)+v*cos(a),.078]
 let p=pt(-.178*scale,0)
 for(let j=0;j<=10;j++){
  let t=j*.654,r=.061*(1-j*.07)
  let P=pt(sin(t)*r*scale,(.061-r*cos(t))*scale*direction)
  q.beam(p,P,.014,.016,ink,M.METAL)
  p=P
 }
}
function fan(q,l){
 let n=l===2?32:16
 const R=2.066,Y=2.763
 for(let i=0;i<n;i++){
  const p=j=>q.p(R*cos(j*pi/n),Y+R*sin(j*pi/n),-.014)
  q.b.tri(q.p(0,Y,-.014),p(i),p(i+1),0x410000,78,[q.v*-1,0,q.u])
 }
 q.box(0,Y,.013,4.123,.054,.146,ink,M.METAL)
 if(!l)return
 for(let r of [.464,1.176,2.026])q.ring(0,Y,.078,r,r,.027,ink,M.METAL,n)
 for(let j=0;j<=14;j++){
  let a=j*pi/14
  q.beam([.46*cos(a),Y+.46*sin(a),.079],[2.057*cos(a),Y+2.057*sin(a),.079],.026,.031,ink,M.METAL)
  if(j%2===1)q.beam([.036*cos(a),Y+.036*sin(a),.081],[.446*cos(a),Y+.446*sin(a),.081],.019,.02,ink,M.METAL)
  if(l===2)for(let s of j===0?[1]:j===14?[-1]:[-1,1]){
   for(let d of [.873,1.457,1.878])scroll(q,a,d,s,d*.617+.145)
  }
 }
}
function proTile(f,l,w){
 f.box(0,.39,0,w,.473,.165,0x507765,M.STONE)
 if(!l)return
 let pattern=pic('ramona-glaze',186,58,(g,W,H)=>{
  g.fillStyle='#cdbe91';g.fillRect(0,0,W,H)
  function tile(c,...p){
   g.fillStyle=c;g.beginPath()
   for(let j=0;j<p.length;j+=2)g.lineTo(p[j],p[j+1])
   g.closePath();g.fill()
  }
  for(let k=0;k<=4;k++){
   g.save();g.translate(k*46,0)
   for(let y of [1,50]){
    g.fillStyle='#a26440';g.fillRect(1,y,22,7)
    g.fillStyle='#3b4f54';g.fillRect(24,y,21,7)
   }
   tile('#47675c',-7,8,7,8,2,14,-2,14)
   tile('#47675c',-7,50,7,50,2,44,-2,44)
   tile('#667957',-4,17,0,15,4,17,4,40,0,43,-4,40)
   tile('#6c8956',7,17,13,10,31,10,39,17,32,21,14,21)
   tile('#6c8956',7,42,13,48,31,48,39,42,32,37,14,37)
   tile('#849853',6,19,12,23,12,35,6,39)
   tile('#849853',40,19,34,23,34,35,40,39)
   tile('#7a925d',14,23,32,23,32,35,14,35)
   g.restore()
  }
 })
 for(let j=0,n=round(w/1.377);j<n;j++)f.front(w*((j+.5)/n-.5),.386,.084,w/n+.003,.471,paper,M.SIGN,pattern)
 f.box(0,.661,.037,w,.076,.198,0x785849,M.PLANK)
}
function dugoutWindow(a,l){
 const A=5.307,w=4.173,B=2.763
 walls(a,-A*.5,A*.5,.052,6.081,[[0,w,.102,6.081]],wall)
 const q=arcade(a,w,.101,B,2.074,6.045,.659,l,wall,true)
 const jamb=a.sub(0,-.673,pi)
 for(let s of [-1,1]){
  a.box(s*(A+w)*.25,3.061,-.346,(A-w)*.5,5.892,.663,wall,M.STUCCO)
  if(l){
   let p=a.sub(s*2.241,.014)
   for(let [y,width,t,d] of [[B,.535,.068,.153],[B-.083,.473,.087,.128],[B-.26,.407,.284,.085],[B-.42,.297,.142,.056],[B-.515,.213,.075,.048]]){
    p.box(0,y,0,width,t,2*d,wall,M.STONE)
   }
   p.ring(0,B-.262,.091,.157,.128,.038,wall,M.STONE,12,pi,TAU)
   for(let k of [-1,1])p.disk(k*.113,B-.219,.096,.052,.061,0xe6d9c4,M.STUCCO,12)
  }
 }
 for(let [r,d,z] of [[2.132,.092,.047],[2.227,.151,.051],[2.334,.053,.071]])a.ring(0,B,z,r,r,d,wall,M.STONE,29)
 a.box(0,4.979,.112,.298,.337,.202,wall,M.STONE)
 a.box(0,5.124,.121,.364,.059,.227,wall,M.STONE)
 fan(q,l)
 q.box(0,B-.165,.031,w,.267,.178,trim,M.PLANK)
 if(l){
  sign(q,-.241,B-.169,.125,1.066,.184,'THE PRO',0x705021,'Sans',700,7)
  sign(q,-.246,B-.156,.138,1.066,.184,'THE PRO',tan,'Sans',700,7)
 }
 // The emergent bay has two casements, an angled pane and a setback.
 const c=-.728
 proTile(q.sub(c,.283),l,2.681)
 glazing(q,c,2.681,.708,2.483,2,trim,l,.269,0,.076,.255)
 q.box(c,2.51,.161,2.765,.063,.505,trim,M.PLANK)
 const sw=.269
 for(let s of [-1,1]){
  const p=q.sub(c+s*1.331,.134,s*pi/2)
  glass(p,0,sw,.69,2.479)
  p.box(0,.418,-.034,sw,.571,.092,cacao,M.PLANK)
 }
 const door=q.sub(1.364,-.062)
 glazing(door,0,1.362,.176,2.476,1,ink,l,0,0,.091,.372)
 door.box(0,.384,0,1.363,.459,.109,cacao,M.PLANK)
 if(l){
  door.box(0,1.121,-.111,1.226,.087,.136,ink,M.METAL)
  door.box(.361,2.418,-.177,.552,.096,.223,ink,M.METAL)
  jamb.box(-1.331,2.615,.132,.442,.197,.133,ink,M.METAL)
  sign(jamb,-1.331,2.613,.205,.324,.145,'EXIT',0xed391b,'Sans',840,2,true)
 }
 redTile(a,l,A+.016,5.985,-3.621,4.128,1.131,clay,.526)
}
function terrace(q,l){
 const green=0x1a6558
 q.pole(0,0,0,.057,.236,trim,M.METAL,.213,11)
 q.pole(0,0,.054,.681,.049,green,M.METAL,.049,8)
 q.pole(0,0,.717,.042,.359,green,M.METAL,.36,l?24:10)
 if(!l)return
 for(let s of [-1,1]){
  let t=q.sub(s*.669,0,s*pi/2)
  t.box(0,.457,0,.369,.045,.381,green,M.METAL)
  for(let k of [-1,1]){
   for(let j of [-1,1])t.beam([j*.228,0,k*.219],[j*.159,.449,k*.158],.036,.027,green,M.METAL)
   t.pipe([k*.17,.463,.081],[k*.193,.788,-.141],.018,green,M.METAL)
   t.pipe([k*.192,.789,-.142],[k*.115,.796,-.201],.018,green,M.METAL)
  }
  t.box(0,.785,-.203,.251,.048,.032,green,M.METAL)
  t.beam([0,.445,-.158],[0,.765,-.207],.122,.029,green,M.METAL)
 }
}
function patio(q,l){
 for(let u of outside541)terrace(q.sub(u,.832),l)
 if(!l)return
 const r=rng(431119)
 for(let u of [-4.922,4.766]){
  const t=q.sub(u,.416)
  t.pole(0,0,0,.507,.217,0x37867e,M.STONE,.323,14)
  t.pole(0,0,.471,.103,.333,0x338979,M.STONE,.328,14)
  t.pole(0,0,.563,.011,.302,0x493428,M.SOIL,.303,12)
  bush(t,0,.571,0,.369,.563,0x3c632f,r,l)
  t.pole(0,0,.68,.415,.023,0x3d3727,M.METAL)
  t.box(0,1.379,0,.743,.836,.068,trim,M.METAL)
  t.front(0,1.371,.036,.704,.79,0xefdebf,M.MATTE)
  t.front(0,1.543,.047,.583,.334,paper,M.SIGN,pic('patio-541',145,82,(g,w,h)=>{
   textFit(g,'The Pro',w*.5,h*.47,w*.93,h*.75,'Script',800,'#9b3120',-2,true)
  }))
  sign(t,0,1.312,.047,.613,.052,'SPORTS BAR',0x306558,'Sans',770,8)
  sign(t,0,1.191,.047,.571,.044,'541 RAMONA',0x362922,'Sans',650,7)
 }
}
export function thePro(b,r,l){
 const q=proFrame(b),f=q.sub(0,0,0,-pro.y),door=q.sub(0,-pro.offset)
 shell(b,[r[0],2,6.01,0,r[4]],l,wall,M.STUCCO,['W'])
 const W=9.487,D=2.844,w=(W-D)*.5,T=3.236
 for(let s of [-1,1]){
  let x=s*(W+D)*.25
  let v=f.sub(x,-.047)
  proTile(v,l,w)
  glazing(v,0,w,.691,T,2,ink,l,0,0,.071,.227)
  f.box(s*5.032,1.761,-.148,.576,3.441,.336,wall,M.STUCCO)
  f.box(x,3.268,.067,w+.031,.124,.197,trim,M.PLANK)
  let X=D*.5-.768,d=pro.offset-.047,u=hypot(X,d)
  let t=f.sub(s*(D-X)*.5,-.047-d*.5,s*atan2(d,X))
  proTile(t,l,u)
  glazing(t,0,u,.693,T,1,ink,l,0,0,.063,.189)
  door.box(s*.683,1.53,0,.187,3.098,.196,ink,M.PLANK)
  shade(f,x,3.406,w+.153,.019,.662,0x23251f,l,'','Sans',0,.249,.122)
 }
 f.box(0,3.369,-.649,W,.199,1.405,trim,M.STUCCO)
 f.box(0,3.418,-.789,W+.106,.132,1.706,0xb07b45,M.PLANK)
 shade(f,0,3.433,D,.034,1.358,0x242420,l,'','Sans',0,.181,.171)
 pro.entrance(b,l,undefined,(p,L,s,w,h)=>{
  if(L)p.box(0,.762,.032,w-.135,.084,.051,cacao,M.PLANK)
 })
 glazing(door,0,1.19,2.535,T-pro.y,1,ink,l,0,0,.104,.24)
 if(l){
  sign(door,0,2.809,.056,.594,.208,'541',paper,'Sans',700,4)
  const back=door.sub(0,-.112,pi)
  back.box(0,2.964,.069,.465,.195,.123,ink,M.METAL)
  sign(back,0,2.963,.133,.337,.149,'EXIT',0xe22516,'Sans',800,2,true)
  for(let i=-3;i<=3;i++)q.pole(i*1.134,-.839,3.078,.028,.054,0xffecb5,M.GLOW)
  const mat=pic('541-entrance',294,167,(g,w,h)=>{
   g.fillStyle='#393733';g.fillRect(0,0,w,h)
   textFit(g,'The Pro',w*.5,h*.49,w*.82,h*.65,'Script',800,'#dbd2b4',-3,true)
  })
  q.flat(0,.007,-.633,1.214,.811,paper,M.SIGN,mat)
 }
 upper(f,l)
 dugoutWindow(f.sub(7.929,0),l)
 patio(q,l)
 diningRoom(q,l)
}
