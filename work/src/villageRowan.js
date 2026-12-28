// The left-hand door, two-colour R and poster wall at 20B.
import {M,pi,TAU,sin,cos,rng} from './palette.js'
import {shopDoor,envelope} from './villageRoom.js'
import {rowan as s} from './villageSuitePlan.js'
import {cushion} from './upholstery.js'
import {pic,textFit,sign} from './atlas.js'
import {glass,tablet,counter} from './display.js'
const pink=0xf8b8bd,salmon=0xe44968,red=0xd61453,blue=0x376ec4,yellow=0xf9d93d,beige=0xc7a886,
 white=0xfffaf1,pearl=0xe5ded4,gold=0xffbd4c,silver=0xccc6b9,ink=0x251b20,mint=0x89b9b1
const dot=(p,x,y,w,h,c)=>{p.beginPath();p.ellipse(x,y,w,h,0,0,TAU);p.fillStyle=c;p.fill()}
function hoop(p,x,y,w,h,ang){
 p.save();p.translate(x,y);p.rotate(ang)
 const g=p.createLinearGradient(-w,0,w,0)
 for(let [a,c] of [[0,'#75401a'],[.21,'#fac345'],[.293,'#fff99f'],[.484,'#a3601d'],[.701,'#fffddc'],[1,'#a26430']])g.addColorStop(a,c)
 p.beginPath();p.ellipse(0,0,w,h,0,0,TAU)
 p.strokeStyle=g;p.lineWidth=w*.47;p.stroke()
 p.restore()
}
function ear(p,k){
 const light=k===1
 p.save()
 if(light){p.translate(124,7);p.scale(-1,.953)}
 p.fillStyle=light?'#f2c3a6':'#a25e45'
 p.beginPath();p.moveTo(-31,13)
 p.bezierCurveTo(157,-67,151,116,68,154)
 p.bezierCurveTo(3,169,32,114,-51,119)
 p.closePath();p.fill()
 p.beginPath();p.moveTo(30,85);p.bezierCurveTo(46,-17,153,4,80,109)
 p.bezierCurveTo(27,162,77,66,30,85);p.fillStyle=light?'#c1836a':'#61332a';p.fill()
 p.lineWidth=6;p.strokeStyle=light?'#fbe0ba':'#d78e66'
 p.beginPath();p.moveTo(21,43);p.bezierCurveTo(34,-7,149,-4,84,102);p.stroke()
 p.beginPath();p.moveTo(68,91);p.bezierCurveTo(80,60,85,60,65,38);p.stroke()
 for(let j=0;j<3;j++){
  const x=61+12*j,y=136-8*j
  dot(p,x,y,7,7,'#a76829')
  dot(p,x,y,5,5,'#ffe887')
  dot(p,x-2,y-2,2,2,'#fff')
 }
 hoop(p,97,99,6,9,-.433)
 hoop(p,52,155,10,18,-.211)
 p.restore()
}
function crest(p,x,y,d,c){
 p.save();p.translate(x,y);p.scale(d,d)
 p.beginPath();p.moveTo(-32,41);p.lineTo(-32,-5)
 p.bezierCurveTo(-32,-53,32,-53,32,-7);p.bezierCurveTo(32,11,22,18,13,22)
 p.lineTo(30,41);p.closePath()
 p.moveTo(0,-18);p.ellipse(0,-5,12,13,0,-pi*.5,-pi*.5-TAU,true)
 p.fillStyle=c;p.fill('evenodd');p.restore()
}
function wallTile(i){
 return pic('rowan-illustration-'+i,124,191,(p,w,h)=>{
  const black='#281e29',snow='#fff7ef',rose='#f34b79',pale='#ffef80',sky='#d2eef6'
  const c=[black,pale,'#a9c9a3',sky,'#f9d4cc','#fff1ef','#453a68','#eed3c5',snow,rose,pale,'#f2ad99'][i]
  p.fillStyle=c;p.fillRect(0,0,w,h)
  const word=(y,t,s,color=black,font='Sans')=>textFit(p,t,62,y,113,s,font,790,color,-3)
  if(i===0||i===6)ear(p,i===0?0:1)
  if(i===1){
   for(let j=0;j<5;j++){
    word(28+34*j,'ROWAN',32,black,'Narrow')
    word(24+34*j,'ROWAN',32,j%2?sky:snow,'Narrow')
   }
  }else if(i===2){
   crest(p,62,79,1.377,'#e6f1fb');word(143,'Rowan',39)
  }else if(i===3){
   p.fillStyle=snow;p.beginPath()
   for(let j=0;j<36;j++)p.lineTo(62+cos(j*pi/18)*(j%2?26:121),80+sin(j*pi/18)*(j%2?39:143))
   p.fill();word(71,'Shine',25,black,'Fraunces');word(99,'through.',24,black,'Fraunces')
  }else if(i===4){
   for(let j=0;j<5;j++){
    const t=['LIFE','ROCKS','WHEN','YOU’RE','A GEM'][j]
    for(let k=4;k>=0;k--)word(28+31*j+1.63*k,t,27,[pale,black,'#773046',rose,sky][k],'Narrow')
   }
  }else if(i===5){
   p.save();p.translate(62,87)
   for(let j=0;j<7;j++){
    p.rotate(pi/7);p.beginPath();p.ellipse(0,0,58,21,.07,0,TAU);p.lineWidth=3;p.strokeStyle='#913457';p.stroke()
   }
   p.restore();hoop(p,61,86,23,43,-.24)
  }else if(i===7){
   hoop(p,52,97,29,46,.33);hoop(p,66,91,22,52,.238);word(28,'Rowan',31)
  }else if(i===8){
   for(let y=0;y<13;y++)for(let x=0;x<8;x++)if((x+y)%2){p.fillStyle=black;p.fillRect(x*15.5,y*15.5,16,16)}
   crest(p,59,98,.743,rose)
  }else if(i===9){
   word(66,'Piercing',29,black,'Fraunces');word(96,'by nurses.',27,snow,'Fraunces')
   word(147,'Rowan',33,black)
  }else if(i===10){
   const r=rng(38)
   for(let j=0;j<62;j++){
    p.save();p.translate(r()*124,r()*191);p.rotate(.56);p.fillStyle=rose;p.fillRect(0,0,9,4);p.restore()
   }
   crest(p,60,91,1.172,'#e2325f')
  }else if(i===11){
   for(let j=0;j<9;j++){
    const y=31+53*Math.floor(j/3),x=24+38*(j%3)
    dot(p,x,y,17,17,j%2?sky:pale);textFit(p,String(j+1),x,y,21,18,'Fraunces',680,black)
   }
  }
  if(i%3===0||i===5||i===11||i===7)textFit(p,'Rowan',25,178,39,12,'Sans',800,i%6===0?snow:black,-6)
 })
}
export function rowanLogo(){
 return pic('rowan-candy',308,82,(p,w,h)=>{
  p.fillStyle='#fff6ee';p.fillRect(0,0,w,h)
  for(let i=0;i<2;i++)textFit(p,'Rowan',w/2+i*3,h*.527-i*3,w-19,h*.789,'Sans',800,i?'#ef1c54':'#a71847',-7)
 })
}
export function rowanFront(f,v,l){
 shopDoor(f,v,l,s,{b:.147,h:2.29,hardware:silver,glassStrength:.216,spacing:1.587})
 const x=s.offset,z=.174
 f.box(x,2.541,z,.354,.173,.036,white,M.METAL)
 sign(f,x,2.54,z+.022,.308,.146,'20B',ink,'Narrow',790,2)
 if(l){
  f.disk(-.351,1.521,.026,.016,.016,white,M.MATTE,10)
  f.ring(-.355,1.44,.026,.041,.041,.009,white,M.MATTE,20,1.521,TAU-.023)
  f.front(-.351,1.478,.026,.013,.068,white)
  f.front(-.332,1.449,.026,.048,.013,white)
  f.beam([-.309,1.454,.026],[-.289,1.417,.026],.011,.01,white)
  f.box(-.342,1.465,.009,.18,.187,.011,blue,M.MATTE)
 }
}
function collage(q,cols,w,start,l){
 if(!l)return
 const d=w/cols
 for(let y=0;y<3;y++)for(let i=0;i<cols;i++){
  const n=(i*5+start+[0,4,8][y]+(i%3===0?2:0))%12
  q.front((i+.5-cols/2)*d,.559+y*.851,.008,d,.851,white,M.SIGN,wallTile(n))
 }
}
function bubble(q,l){
 // A deep blue edge is visible when you approach from the arcade.
 const n=l===2?64:32
 const neck=-.832,X=-.091,Y=1.188
 const arc=(a,z,r)=>(q.p(X+r*cos(a),Y+r*sin(a),z))
 const outer=[],inner=[],F=.137,B=-.162
 for(let i=0;i<=n;i++){
  const a=neck+(pi-neck)*i/n
  outer.push(z=>arc(a,z,.827));inner.push(z=>arc(a,z,.361))
 }
 const H=Y+.827*sin(neck),W=X+.827*cos(neck)
 for(let i=1;i<=8;i++){
  let x=X-.827,y=Y+(H-Y)*i/8
  outer.push(z=>q.p(x,y,z));inner.push(z=>arc(Math.atan2(y-Y,x-X),z,.361))
 }
 const corner=outer.length-1
 for(let i=1;i<12;i++){
  let x=(X-.827)+(W-X+.827)*i/12
  outer.push(z=>q.p(x,H,z));inner.push(z=>arc(Math.atan2(H-Y,x-X),z,.361))
 }
 for(let i=0;i<outer.length;i++){
  const j=(i+1)%outer.length
  q.b.quad(inner[i](F),outer[i](F),outer[j](F),inner[j](F),yellow,M.MATTE)
  q.b.quad(inner[j](B),outer[j](B),outer[i](B),inner[i](B),blue,M.MATTE)
  if(i<corner)q.b.quad(outer[i](B),outer[j](B),outer[j](F),outer[i](F),blue,M.MATTE)
  q.b.quad(inner[j](B),inner[i](B),inner[i](F),inner[j](F),yellow,M.MATTE)
 }
 const L=z=>q.p(X-.827,.262,z),R=z=>q.p(1.039,.262,z)
 q.b.quad(L(F),R(F),outer[0](F),outer[corner](F),yellow,M.MATTE)
 q.b.quad(R(B),L(B),outer[corner](B),outer[0](B),blue,M.MATTE)
 for(let [a,b] of [[outer[corner],L],[L,R],[R,outer[0]]])q.b.quad(a(B),b(B),b(F),a(F),blue,M.MATTE)
 q.box(-.341,.172,0,.878,.207,.134,blue,M.METAL)
 q.flat(0,.02,0,2.179,.411,pink,M.MATTE)
}


// Seat assembly shared across two stations. The broad round foot and
// hydraulic piston read in the full-height mirror across the aisle.
function chair(q,l){
 const levels=[[0,.043,.334,.329,ink],[.043,.042,.324,.144,silver],[.084,.187,.101,.096,silver],[.265,.031,.103,.101,ink],[.296,.219,.058,.058,silver],[.51,.029,.195,.204,silver]]
 for(const [y,h,r,a,c]of levels)q.pole(0,0,y,h,r,c,c===silver?M.CHROME:M.METAL,a,l?20:9)
 const pad=(x,y,z,w,h,d,r,roll=0)=>cushion(q,l,x,y,z,w,h,d,beige,-1,roll,0,r,.008,M.MATTE)
 pad(0,.579,.064,.563,.127,.536,.05)
 pad(0,1.324,-.307,.345,.228,.145,.05,-.123)
 q.box(0,.964,-.289,.115,.648,.029,silver,M.CHROME)
 for(const k of [-1,1]){
  pad(k*.158,.883,-.241,.243,.482,.116,.045,-.107)
  pad(k*.342,.799,.024,.118,.28,.479,.033)
  if(l){
   q.box(k*.314,.657,-.037,.043,.197,.107,silver,M.METAL)
   q.box(k*.342,.941,.024,.101,.021,.4,silver,M.CHROME)
   q.pipe([k*.194,.513,.281],[k*.194,.279,.478],.014,silver,M.CHROME,.014,8)
   q.box(k*.112,.805,-.316,.038,.291,.018,silver,M.CHROME)
  }
 }
 if(l){
  q.box(0,.277,.483,.493,.027,.137,silver,M.CHROME)
  q.box(0,1.281,-.384,.072,.133,.011,silver,M.CHROME)
  q.pipe([0,.137,.062],[0,.111,.313],.017,ink,M.METAL)
 }
}
function tray(q,l){
 q.pole(0,0,.082,.954,.023,silver,M.CHROME,.019,9)
 q.box(0,1.014,0,.537,.045,.383,silver,M.CHROME)
 q.flat(0,1.038,0,.48,.349,0xeadedd,M.MATTE)
 for(let j of [-1,1]){
  q.box(0,.067,.224*j,.497,.035,.041,silver,M.CHROME)
  q.pipe([0,.123,0],[0,.063,.232*j],.019,silver,M.METAL,.019,7)
  for(let k of [-1,1])q.pipe([.208*k,.034,.217*j],[.208*k,.034,.249*j],.029,ink,M.METAL,.03,6)
 }
 if(!l)return
 for(let j=0;j<3;j++){
  const x=-.145+j*.107
  q.pole(x,-.108,1.04,.109,.035,white,M.MATTE,.034,8)
  q.pole(x,-.108,1.145,.036,.019,[mint,pink,pink][j],M.MATTE,.019,8)
 }
 q.box(.167,1.084,-.031,.132,.089,.17,pink,M.MATTE)
 q.flat(.171,1.132,-.031,.093,.117,white,M.SIGN,wallTile(2))
}
function jewelry(q,w,d,l,rows,n){
 const r=rng(84+n)
 for(let i=0;i<rows;i++){
  let y=.492+i*.272
  q.box(0,y-.031,0,w,.044,d,pearl,M.STONE)
  if(!l)continue
  const columns=Math.round(w/.159)
  q.front(0,y-.028,d*.51,w-.133,.016,white,M.GLOW)
  for(let j=0;j<columns;j++){
   let x=((j+.5)/columns-.5)*(w-.044),z=d*.177
   q.box(x,y+.079,z,.138,.181,.027,r.pick([pink,white,white,pearl]),M.MATTE,31)
   if(l===2){
    const c=j%5===2?silver:gold
    for(let k of [-1,1]){
     q.ring(x+.029*k,y+.067,z+.019,.019,.026,.005,c,M.METAL,10,0,TAU)
     q.disk(x+.029*k,y+.093,z+.021,.009,.011,c,M.GLOW,7)
    }
   }
  }
 }
}
function lightBox(q,w,d,l,n,k){
 q=q.sub(0,0,k*pi/2)
 q.box(0,1.212,-d*.411,w,2.396,.068,white,M.MATTE)
 q.box(0,.217,0,w,.392,d-.018,pink,M.MATTE)
 jewelry(q,w-.059,d-.023,l,4,k)
 glass(q,0,w-.016,.372,1.565,d*.476,.147)
 if(l)for(let j=-Math.floor(w*.707);j<=Math.floor(w*.707);j++){
  const a=w/(1+2*Math.floor(w*.707))
  q.front(a*j,1.913,-d*.328,a-.037,.777,white,M.SIGN,wallTile((n+2*(j+2))%12))
  q.box(a*j,2.349,-d*.207,a-.051,.027,.039,white,M.GLOW)
 }
}
function lookingGlass(q,l){
 q=q.sub(0,0,-pi/2)
 q.box(0,1.322,-.019,5.03,2.62,.047,pink,M.MATTE)
 for(const j of [-1,1]){
  const x=j*1.205
  q.arch(x,.131,.025,2.009,2.361,pearl,M.METAL,28)
  q.arch(x,.163,.04,1.933,2.285,silver,M.CHROME,28)
  if(l)q.ring(x,1.479,.053,.978,.98,.013,white,M.GLOW,28)
 }
}
export function rowanStock(f,l){
 envelope(f,s,0xc6c3bb,pink,0xfadde1,white,salmon)
 for(let i=0;i<5;i++){
  const z=-.976-2.154*i
  f.box(0,2.666,z-.031,5.578,.161,.167,white,M.MATTE)
  if(l){
   f.box(0,2.587,z-.024,4.677,.036,.089,white,M.GLOW)
   for(let k of [-1,1])f.pole(k*1.953,z-.691,2.719,.033,.067,white,M.GLOW,.074,12)
  }
 }
 collage(f.sub(2.773,-7.298,pi/2),10,5.873,2,l)
 collage(f.sub(-2.774,-1.498,-pi/2),5,2.773,0,l)
 collage(f.sub(0,-s.depth+.012),9,5.482,1,l)
 for(let [id,x,z,w,d]of s.pieces){
  const q=f.sub(x,z)
  if(id==='letter')bubble(q,l)
  if(id==='chair')chair(q.sub(0,0,x>0?1.076:-.773),l)
  if(id==='tray')tray(q,l)
  if(id==='mirror')lookingGlass(q,l)
  if(id==='left')lightBox(q,d,w,l,1,-1)
  if(id==='right')lightBox(q,d,w,l,3,1)
  if(id==='wash'){
   counter(q,w-.132,.914,d-.065,pink,white,M.MATTE,0)
   if(l){
    for(let i=-3;i<=3;i++){
     const a=i*.727
     q.box(a,.517,d/2-.028,.715,.674,.019,0xf1c7be,M.MATTE)
     q.front(a+.228,.806,d/2-.012,.132,.021,gold,M.METAL)
    }
    for(let k of [-1,1]){
     const a=1.471*k
     q.ball(a,.984,0,.293,white,M.STONE,.115,.193,18)
     q.pole(a,-.234,.92,.237,.019,gold,M.METAL,.017,9)
     q.pipe([a,1.148,-.234],[a,1.148,-.075],.018,gold,M.METAL,.017,9)
    }
   }
  }
  if(id==='desk'){
   counter(q,w-.077,.978,d-.081,pink,white,M.MATTE,0)
   tablet(q,-.516,.044,.991,l)
   sign(q,0,.493,d*.5-.032,1.016,.315,'Rowan',red,'Sans',800,-6)
   if(l)q.front(.499,1.189,.151,.263,.389,white,M.SIGN,wallTile(5))
  }
  if(id==='studs'){
   q.box(0,.479,0,w-.123,.937,d-.119,pink,M.MATTE)
   q.box(0,.946,0,w-.041,.053,d-.04,white,M.MATTE)
   for(let k of [-1,1]){
    const v=q.sub(0,.346*k,k<0?pi:0,.551)
    jewelry(v,w-.079,.49,l,1,k)
    glass(v,0,w-.088,.401,.697,.233,.092)
    for(let j of [-1,1]){
     for(let end of [-1,1])v.box(j*(w/2-.042),.541,.223*end,.019,.308,.019,0xc69856,M.METAL)
     v.box(j*(w/2-.042),.687,0,.021,.021,.461,0xbf995c,M.METAL)
    }
   }
   if(l)q.front(0,1.273,0,.441,.642,white,M.SIGN,wallTile(9))
  }
 }
}
