// A small Bay Area and campus selection. These are original dust jackets
// and page edges. The layouts do not use art from the publishers.
import {M,rng,pi,cos,sin} from '../palette.js'
import {pic,textFit,sign} from '../atlas.js'

const titles=[
 ['PALO','ALTO','MALCOLM HARRIS'],
 ['THE WORLDS','I SEE','FEI-FEI LI'],
 ['THE','OVERSTORY','RICHARD POWERS'],
 ['MINDSET','','CAROL S. DWECK'],
 ['HUNGERED','','AMANDA RIZKALLA'],
 ['AUDITION','','KATIE KITAMURA'],
 ['WHEN BREATH','BECOMES AIR','PAUL KALANITHI'],
 ['THE RIGHT','TO OBLIVION','LOWRY PRESSLY'],
 ['EAST OF','EDEN','JOHN STEINBECK'],
 ['BEHAVE','','ROBERT M. SAPOLSKY'],
 ['THE JOY','LUCK CLUB','AMY TAN'],
 ['THE MAN','WHO LOVED','ONLY NUMBERS','PAUL HOFFMAN'],
 ['WILD','','CHERYL STRAYED'],
 ['THE ART','OF COMPUTER','PROGRAMMING','DONALD E. KNUTH'],
 ['GOLDEN','GATES','CONOR DOUGHERTY'],
 ['THE LEFT HAND','OF DARKNESS','URSULA K. LE GUIN'],
 ['THE SOUND','OF A WILD','SNAIL EATING','ELISABETH TOVA BAILEY'],
 ['THE AGE','OF INNOCENCE','EDITH WHARTON']
]
const stock=['#265358','#f5bf46','#694b67','#ab2a26','#ecdec5','#32475c','#588e95','#d6e2da','#92383a','#11192d','#447463','#fae699','#edd3b8','#003350','#db653c','#373242','#8da8b2','#6c313b']
const linen=0xf4e8d3
const rows=0x9f653e
const shade=0x553927
const color=i=>parseInt(stock[i%stock.length].slice(1),16)
export function cover(index){
 const k=index%titles.length
 return pic('Lasuen dust jacket '+k,136,202,(g,w,h)=>{
  const R=rng(k+67),title=titles[k]
  const fg=[1,4,7,11,12,14,16].includes(k)?'#2f2630':'#fff2db'
  const accent=stock[(k+5)%stock.length]
  g.fillStyle=stock[k];g.fillRect(0,0,w,h)
  if(k%3===0){
   for(let i=0;i<8;i++){
    g.fillStyle=i%2?accent:fg
    g.beginPath()
    g.moveTo(0,96+7*i);g.lineTo(w,58+9*i);g.lineTo(w,69+9*i);g.lineTo(0,97+i*7);g.fill()
   }
  }else if(k%3===1){
   const theta=k*.931
   for(let i=1;i<48;i++){
    const t=i/48*6.283+theta
    g.beginPath();g.moveTo(68+cos(t+theta)*11,112+sin(t+theta)*11)
    g.lineTo(68+cos(t)*55,118+sin(t)*38)
    g.strokeStyle=i%2?accent:fg;g.lineWidth=1.87;g.stroke()
   }
  }else{
   g.fillStyle=accent;g.beginPath();g.arc(86,112,42,0,pi*2);g.fill()
   for(let i=0;i<34;i++){
    g.fillStyle=i%3?'#292b2d':fg
    const y=R.b(87,140)
    g.fillRect(i*4,y,3,158-y)
   }
  }
  for(let i=0;i<3&&i<title.length-1;i++){
   if(title[i])textFit(g,title[i],69,24+19*i,115,19,k%2?'Narrow':'Serif',730,fg)
  }
  textFit(g,title.at(-1),69,h-21,113,12,'Sans',680,fg,.61)
  g.fillStyle='#25191648';g.fillRect(3,0,1.24,h)
 })
}
export function spine(k){
 return pic('Campus stacks '+k,392,90,(g,w,h)=>{
  const R=rng(88+k)
  let x=0
  g.fillStyle='#47322a';g.fillRect(0,0,w,h)
  while(x<w){
   const n=R.b(8,17),y=R.b(1,24),a=R.pick(stock)
   g.fillStyle=a;g.fillRect(x+.32,y,n-.61,h-y)
   g.fillStyle='#fcf1ce80';g.fillRect(x+.61,y+.51,n-1,.82)
   g.fillStyle='#2116223f';g.fillRect(x+n-2,y,2,h-y)
   g.save()
   g.translate(x+n/2,y+23);g.rotate(pi/2)
   textFit(g,R.pick(titles)[0],0,0,34,n*.524,'Sans',600,'#f6ede1')
   g.restore()
   g.fillStyle=R.pick(stock);g.fillRect(x+.66,h-19,n-1.33,4)
   g.fillStyle='#e4d4bf';g.fillRect(x+n*.242,h-9,n*.516,3)
   x+=n
  }
 })
}
export function stackOf(q,i,l,n=4){
 const c=color(i),top=n*.029
 q.box(0,top*.5,0,.172,top,.251,c,M.MATTE)
 if(l){
  for(let j=0;j<n;j++){
   const t=q.sub(.005*sin(i+j),.003*cos(j+i),.013*cos(j),j*.029)
   t.box(0,.014,0,.174,.021,.2515,linen,M.MATTE,15)
   t.box(-.082,.015,0,.016,.03,.252,c,M.MATTE,13)
  }
  q.flat(0,top+.002,0,.171,.252,0xffffff,M.POSTER,cover(i))
 }
}
export function display(q,i,l){
 q.box(0,.127,0,.176,.253,.038,color(i),M.MATTE)
 if(!l)return
 q.front(0,.127,.021,.174,.251,0xffffff,M.POSTER,cover(i))
 q.flat(0,.254,0,.16,.026,linen,M.MATTE)
 q.box(0,.064,-.049,.065,.128,.025,0xc99758,M.MAPLE)
}
export function bookTable(q,k,l){
 const county=k%2?3:4,L=.491*county
 q.box(0,.126,0,L-.127,.215,.771,rows,M.MAPLE)
 q.box(0,.287,0,L-.08,.107,.917,shade,M.MAPLE)
 for(let s of [-1,1]){
  q.box(s*(L*.5-.086),.518,0,.149,.489,.84,rows,M.MAPLE)
  q.box(0,.418,s*.368,L-.141,.362,.088,rows,M.MAPLE)
 }
 q.box(0,.739,0,L,.067,.957,0xc08c5a,M.MAPLE)
 for(let i=0;i<county*2;i++){
  const t=k*3+i,x=.237*(i-county+.5),s=q.sub(x,0)
  display(s.sub(0,0,0,.776),t,l)
  for(let b of [-1,1])stackOf(s.sub(0,b*.252,b>0?0:pi,.776),t+(b<0?3:0),l,t%4+2)
 }
}
export function shelves(f,{n,rows:N,title,seed},l){
 const w=1.117,h=N*.323+.227,W=w*n
 f.box(0,h*.5,0,W,h,.384,rows,M.MAPLE)
 f.box(0,h-.014,.049,W+.034,.062,.508,0xac7040,M.MAPLE)
 f.box(0,.045,.032,W-.013,.092,.419,shade,M.MAPLE)
 const gen=rng(seed)
 for(let i=0;i<n;i++){
  const q=f.sub((i+.5-n/2)*w,.188)
  for(let j=0;j<N;j++){
   const y=j*.323+.146
   q.box(0,y-.015,.014,w-.034,.033,.113,0xc59258,M.MAPLE)
   if(!l){
    q.front(0,y+.135,.025,w-.044,.263,color(i+j+seed),M.MATTE)
   }else if((i*13+j+seed)%4===0){
    for(let u=-2;u<=2;u++)display(q.sub(u*.202,.012,gen.b(-.05,.05),y),seed+i*13+j+u+2,l)
   }else{
    const gap=.048
    q.front(0,y+.145,.017,w-gap,.29,0xfdf9e4,M.POSTER,spine((seed+i*7+j)%24))
    if(l===2)for(let u=0;u<5;u++){
     const c=gen.pick(homeText),h=gen.b(.237,.296)
     const x=(u-2)*.219+gen.b(-.046,.061)
     q.box(x,y+h/2,.023,.034,h,.026,c,M.MATTE,31)
     q.front(x,y+.03,.039,.024,.026,linen,M.MATTE)
    }
   }
  }
  q.box(-w/2,h*.51,.025,.034,h-.04,.099,rows,M.MAPLE)
 }
 if(title){
  const span=Math.min(W-.063,Math.max(.724,title.length*.086))
  f.box(0,h+.078,.104,span+.087,.201,.072,0x332d2b,M.MAPLE)
  sign(f,0,h+.08,.144,span,.107,title,ivory,'Serif',620,1.4)
 }
}
const homeText=[0x8a1a1c,0x272a2f,0x733d32,0x5c8091,0x544436,0xaf803a],ivory=0xffefde
