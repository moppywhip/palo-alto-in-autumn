// New trade editions, local interest and children's books. Illustrations
// and typography drawn for this shop, with separate relief for the pages.
import {M,pi,TAU,hex,rng,sin,cos,min,max,tint} from './palette.js'
import {pic,textFit} from './atlas.js'

const jackets=[
 ['Palo Alto','Malcolm Harris'],['The Age of','MIRACLES','Karen Thompson Walker'],
 ['Golden','Poppies','Laila Ibrahim'],['There There','Tommy Orange'],
 ['The Left Hand','of Darkness','Ursula K. Le Guin'],['The Wild','Trees','Richard Preston'],
 ['Interior','Chinatown','Charles Yu'],['CLOUD','ATLAS','David Mitchell'],
 ['The Moon','Is Down','John Steinbeck'],['The Namesake','Jhumpa Lahiri'],
 ['PACIFIC','EDGE','Kim Stanley Robinson'],['The Waves','Virginia Woolf'],
 ['Tomorrow, and','Tomorrow, and Tomorrow','Gabrielle Zevin'],['The House','of the Spirits','Isabel Allende'],
 ['The Worlds','I See','Fei-Fei Li'],['Remarkably','Bright Creatures','Shelby Van Pelt'],
 ['The Last','Bookstore on Earth','Lily Braun-Arnold'],['Sea of','Tranquility','Emily St. John Mandel'],
 ['Crying in','H Mart','Michelle Zauner'],['The Backyard','Bird Chronicles','Amy Tan'],
 ['A California','Childhood','James Franco'],['The Serviceberry','Robin Wall Kimmerer'],
 ['Coyote','America','Dan Flores'],['The Creative','Act','Rick Rubin'],
 ['Cook This','Book','Molly Baz'],['California','Cooking','Diane Rossen Worthington'],
 ['The Wok','J. Kenji López-Alt'],['My Life','in France','Julia Child'],
 ['Salt Fat','Acid Heat','Samin Nosrat'],['The Art','of Simple Food','Alice Waters'],
 ['The World','of Yesterday','Stefan Zweig'],['The Storied Life','of A. J. Fikry','Gabrielle Zevin'],
 ['The Blue','Castle','L. M. Montgomery'],['A Wrinkle','in Time','Madeleine L’Engle'],
 ['A Single','Shard','Linda Sue Park'],['The Wind','in the Willows','Kenneth Grahame'],
 ['The Snowy','Day','Ezra Jack Keats'],['The Wild','Robot','Peter Brown'],
 ['A Little','Princess','F. H. Burnett'],['The One and','Only Ivan','Katherine Applegate'],
 ['Inside Out','& Back Again','Thanhhà Lại'],['The First Rule','of Punk','Celia C. Pérez'],
 ['The Book of','Three','Lloyd Alexander'],['A Wizard','of Earthsea','Ursula K. Le Guin'],
 ['A Tree Grows','in Brooklyn','Betty Smith'],['The War','That Saved My Life','K. Bradley'],
 ['When You','Reach Me','Rebecca Stead'],['The Last','Mapmaker','Christina Soontornvat']
]
const swatches=[
 [0xfece42,0x122638,0x297480,0xe4553b],[0xfaedca,0x1e433d,0xec7c47,0x559f79],
 [0x264073,0xffedc3,0xd75748,0x69bbc6],[0x9edbe3,0x342b4c,0xf3e566,0xc84e3f],
 [0xae3447,0xffd4aa,0x521c3a,0xf4a444],[0x1f484e,0xfef9e8,0xfda654,0x428670],
 [0x572b60,0xffdda0,0x893c6b,0xf08c7d],[0x28303e,0xffdf47,0x567290,0xe35b4b],
 [0xe87646,0x16283c,0x91c1ab,0xf9eaab],[0xddeaca,0x31233c,0x73a7ad,0xe1646c],
 [0xdae1f9,0x2b3270,0xeaa573,0xb25850],[0xeeaed4,0x5b274b,0x69804b,0xe55839],
 [0xfff0da,0x20284c,0x88a2c7,0x364451]
]
const colors=i=>swatches[(7*i+5*Math.floor(i/9))%swatches.length]
const dot=(c,x,y,z,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,z,0,TAU);c.fill()}
const poly=(c,points,C)=>{
 c.fillStyle=C;c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p)
 c.closePath();c.fill()
}
function landscape(c,k,palette,r){
 const [base,ink,a,b]=palette
 switch(k%18){
 case 0: // Rooftops and towers
  dot(c,39,117,24,b)
  for(let u=0;u<3;u++){
   let x=-.6
   while(x<149){
    let w=r.b(7.5,19),y=93+u*24+r.b(0,31),col=[a,ink,b][u]
    c.fillStyle=col;c.fillRect(x,y,w,193-y)
    if(r()<.52)poly(c,[[x,y],[x+w/2,y-9],[x+w,y]],col)
    c.fillStyle=base
    for(let i=x+3;i<x+w-2;i+=5)for(let t=y+4;t<191;t+=6)if(r()>.53)c.fillRect(i,t,2,3)
    x+=w+1
   }
  }break
 case 1: // Solar system
  for(let j=1;j<8;j++){
   c.strokeStyle=a;c.lineWidth=.97;c.beginPath()
   c.ellipse(76,132,16*j,8.9*j,-.37,0,TAU);c.stroke()
   const t=r()*TAU
   dot(c,76+j*(14.918*cos(t)+3.21*sin(t)),132+j*(8.297*sin(t)-5.8*cos(t)),r.b(2.1,6),r.pick([ink,b]))
  }
  dot(c,76,132,21,b);dot(c,69,126,15,a);break
 case 2: // Cut-paper flower heads
  for(let j=0;j<13;j++){
   const x=r.b(0,152),y=r.b(98,184)
   c.strokeStyle=ink;c.lineWidth=1.7;c.beginPath();c.moveTo(x,y);c.lineTo(x+r.b(-27,27),198);c.stroke()
   const color=r.pick([a,b]),w=r.b(4.1,9)
   for(let i=0;i<5;i++)dot(c,x+1.2*w*sin(i*TAU/5),y+1.2*w*cos(i*TAU/5),w,color)
   dot(c,x,y,w*.78,ink)
  }break
 case 3: // Roads
  for(let j=0;j<8;j++){
   c.beginPath();c.moveTo(155-15*j,200)
   c.bezierCurveTo(-2-12*j,122,211-11*j,159,117-9*j,81)
   c.lineWidth=6-j*.38;c.strokeStyle=[a,b,ink][(j+k)%3];c.stroke()
  }break
 case 4:
  dot(c,86,128,48,ink)
  for(let j=0;j<4;j++){
   const z=109+j*19,Y=i=>z+r.b(-21,20)
   poly(c,[[0,Y()],[21,Y()],[37,Y()],[61,Y()],[77,Y()],[107,Y()],[137,Y()],[152,Y()],[152,196],[0,196]],[a,b,base,a][j])
  }break
 case 5:
  dot(c,46,107,24,b)
  for(let j=0;j<26;j++){
   const x=r()*162,y=r.b(87,172),w=r.b(4,17)
   let C=r.pick([ink,a,b])
   for(let s=0;s<4;s++)poly(c,[[x,y+s*9],[x-w,191],[x+w,191]],C)
  }break
 case 6:
  for(let j=0;j<16;j++){
   let x=(j%4)*41,y=95+23*Math.floor(j/4)
   poly(c,[[x,y+23],[x+19,y],[x+41,y+23]],r.pick([ink,a,b]))
   dot(c,x+21,y+17,3,j%2?base:b)
  }break
 case 7:
  for(let j=0;j<33;j++)dot(c,r()*155,r.b(86,194),r.b(.5,1.9),ink)
  dot(c,74,139,51,b);dot(c,69,136,45,a);dot(c,55,125,33,base)
  dot(c,44,122,13,ink);break
 case 8:
  dot(c,99,124,38,b)
  for(let j=0;j<12;j++){
   c.beginPath();c.moveTo(-4,125+j*6)
   for(let x=0;x<=160;x++)c.lineTo(x,125+j*6+5*sin(.11*x+.671*j))
   c.lineWidth=4.7;c.strokeStyle=[base,ink,a][j%3];c.stroke()
  }break
 case 9: // Broad leaves
  for(let j=0;j<8;j++){
   const x=j*24-19,y=r.b(81,143)
   c.fillStyle=j%2?b:a;c.beginPath();c.moveTo(x,201)
   c.bezierCurveTo(x-34,171,x-22,y+52,x+9,y)
   c.bezierCurveTo(x+17,y+54,x+31,154,x,201);c.fill()
   c.strokeStyle=ink;c.lineWidth=1.3;c.beginPath();c.moveTo(x,193);c.lineTo(x+8,y+12);c.stroke()
  }break
 case 10:
  for(let j=0;j<5;j++){
   dot(c,76,140,50-10*j,[ink,b,a,base,b][j])
  }
  poly(c,[[74,144],[66,141],[95,92],[82,140],[58,184]],ink);break
 case 11:
  for(let j=0;j<8;j++){
   let x=16*j
   poly(c,[[x,78],[131-x*.5,132],[x+34,190],[x+11,190],[142-x*.5,132]],j%2?ink:b)
  }
  break
 case 12:
  for(let j=0;j<16;j++){
   c.fillStyle=[ink,b,a][j%3]
   c.fillRect(8+j*9,150+35*sin(j*.477),8,123)
   c.fillRect(8+j*9,71,8,55+35*sin(j*.477))
  }break
 case 13:
  for(let j=0;j<10;j++){
   const x=j*17,y=87+76*r()
   poly(c,[[x-17,y],[x-4,y+6],[x,y+18],[x+6,y+6],[x+17,y],[x+4,y+1],[x,y+6],[x-5,y+1]],j%2?b:ink)
  }break
 case 14:
  for(let j=0;j<45;j++){
   const x=r()*152,y=r.b(86,186)
   c.fillStyle=j%2?ink:b;c.fillRect(x,y,6,6)
   if(j%2){
    c.beginPath();c.moveTo(x,y);c.lineTo(x-18,y+20)
    c.strokeStyle=a;c.lineWidth=1.7;c.stroke()
   }
  }break
 case 15:
  for(let j=0;j<8;j++){
   let x=j*23-6,y=121+15*cos(j)
   dot(c,x,y,19,j%2?ink:a)
   dot(c,x+5,y+27,24,j%2?b:ink)
   dot(c,x-1,y+53,14,j%2?ink:a)
  }break
 case 16:
  for(let j=0;j<3;j++){
   let x=44+j*37,y=104+j*24
   dot(c,x,y,32,j%2?ink:b)
   for(let u=-3;u<=3;u++){
    let dy=u*8,d=Math.sqrt(32*32-dy*dy);c.fillStyle=base;c.fillRect(x-d,y+dy,d*2,3)
   }
  }break
 case 17:
  for(let j=0;j<4;j++){
   c.strokeStyle=[a,ink,b,ink][j];c.lineWidth=11;c.beginPath()
   c.arc(29+37*j,149-j%2*22,28,pi*(j%2),pi*(1+j%2));c.stroke()
   dot(c,29+37*j,137,6,b)
  }break
 }
}
export function trade(i){
 i%=jackets.length
 return pic('inc-edition-'+i,152,224,(c,w,h)=>{
  const [base,ink,a,b]=colors(i).map(hex),r=rng(116+i)
  c.fillStyle=base;c.fillRect(0,0,w,h)
  c.save();c.beginPath();c.rect(0,72,w,119);c.clip()
  landscape(c,i,[base,ink,a,b],r)
  c.restore()
  const words=jackets[i],font=['Fraunces','Sans','Narrow'][i%3],F=i%3===0?570:790
  const single=words.length===2,upper=i%5===1||i%5===2
  let name=s=>upper?s.toUpperCase():s
  textFit(c,name(words[0]),76,single?46:24,137,single?52:28,font,F,ink,i%2?0:-3)
  if(!single)textFit(c,name(words[1]),76,55,137,26,font,F,ink,-1)
  textFit(c,words.at(-1).toUpperCase(),76,206,134,16,'Narrow',570,ink,8)
  if(i%3===0){
   c.fillStyle=ink;c.fillRect(21,78,110,1.45)
  }
 })
}

const weeklies=['TIME','San Francisco','The Atlantic','NATURE','VOGUE','sunset','Travel','THE PLANET','Science','THE WEEK','Dwell','COAST','The Journal','WIRED','Fortune','EATING WELL','Architecture','Westward','PHOTOGRAPHY','Scientific American']
export function magazine(i){
 i%=weeklies.length
 return pic('inc-magazine-'+i,136,178,(c,w,h)=>{
  const pal=colors((i*5+16)%41).map(hex)
  let [bg,ink,a,b]=pal
  c.fillStyle=bg;c.fillRect(0,0,w,h)
  c.save();c.translate(-8,-28);landscape(c,(i*5+3)%18,pal,rng(i*33+67));c.restore()
  c.fillStyle=bg;c.fillRect(0,0,w,49)
  textFit(c,weeklies[i],w/2,24,127,38,i%2?'Fraunces':'Narrow',700,ink,3)
  textFit(c,['AUTUMN  •  CALIFORNIA','THE BAY ISSUE','FALL EDITION'][i%3],w/2,51,112,7,'Sans',620,ink,7)
  c.fillStyle=i%2?b:ink;c.fillRect(0,137,w,41)
  textFit(c,['On the road','A changing coast','Sunset to sunrise','The long weekend'][i%4],54,155,95,17,'Sans',690,i%2?'#101924':bg)
  c.fillStyle='#fffaef';c.fillRect(112,150,18,19)
  for(let j=0;j<12;j++){c.fillStyle=ink;c.fillRect(113+1.387*j,152,j%2?.458:.933,13)}
 })
}
export function faceBook(f,i,w,h,l,issue=false){
 const d=(issue?.045:.142)*w,C=colors(i)[0]
 const p=(x,y,z)=>f.p(x*w/2,y*h,z*d/2-.117*y*h)
 const a=p(-1,0,1),b=p(1,0,1),c=p(1,1,1),e=p(-1,1,1)
 f.b.quad(a,b,c,e,0xfff9f5,M.SIGN,null,issue?magazine(i):trade(i))
 if(l===2){
  const A=p(-1,0,-1),B=p(1,0,-1),C1=p(1,1,-1),D=p(-1,1,-1)
  f.b.quad(A,a,e,D,C,M.MATTE)
  f.b.quad(b,B,C1,c,0xe5dec6,M.MATTE)
  f.b.quad(e,c,C1,D,0xf3eed4,M.MATTE)
  f.b.quad(B,A,D,C1,C,M.MATTE)
 }
}
export function stack(f,seed,w,d,i,l){
 const r=rng(25169+seed),n=2+Math.floor(r()*6),h=r.b(.021,.046),C=colors(i)[0]
 if(l<2)f.box(0,n*h/2,0,w,n*h,d,C,M.PLANK,31)
 else for(let j=0;j<n;j++){
  const q=f.sub(r.b(-.008,.008),r.b(-.007,.007),r.b(-.069,.088),j*h)
  q.box(0,h*.5,0,w,h-.0005,d,tint(C,r.b(.866,1.084)),M.MATTE,31)
  q.front(0,h*.5,d*.5+.001,w-.007,h*.732,0xf8ebd1,M.MATTE)
  if(j===n-1)q.flat(0,h+.0015,0,w,d,0xfff8e6,M.SIGN,trade(i))
 }
 return n*h
}
// The shelf strip is drawn once for the lower detail levels. At normal
// reading distance, bring individual bindings forward by the right depth.
const runs=[]
function lineup(i){
 if(runs[i])return runs[i]
 const r=rng(497+i),A=[]
 let x=0
 while(x<1){
  const j=Math.floor(r()*jackets.length)
  const width=min(1-x,r.b(.022,.071))
  const u=x+width>.977?1-x:width
  A.push([x,u,r.b(.673,.993),j,r.b(-.039,.007)])
  x+=u
 }
 return runs[i]=A
}
function spines(i){
 return pic('trade-shelf-'+i,464,142,(c,w,h)=>{
  c.fillStyle='#43372b';c.fillRect(0,0,w,h)
  for(const [x,u,y,j]of lineup(i)){
   const [base,ink,other,light]=colors(j).map(hex),a=w*x,b=w*u
   c.fillStyle=base;c.fillRect(a+1,h*(1-y),b-.58,h*y)
   c.fillStyle=other;c.fillRect(a+2,h-26,b-3,4)
   c.fillStyle=ink;c.beginPath();c.arc(a+b*.5,h-11,2.811,0,TAU);c.fill()
   c.save();c.translate(a+b*.5,h*(1-.5*y)-9);c.rotate(pi*.5)
   const name=jackets[j].slice(0,-1).join(' ')
   textFit(c,j%3?name:name.toUpperCase(),0,0,h*y-39,b*.635,j%2?'Fraunces':'Narrow',710,ink,3)
   c.restore()
  }
 })
}
export function bindings(f,w,h,k,l){
 const i=k%23,uv=spines(i)
 if(!l)return f.front(0,h/2,-.035,w,h,0xfffbf0,M.SIGN,uv)
 const [L,B,R,T]=uv,W=R-L,H=T-B
 if(l===1)f.front(0,h/2,-.046,w,h,0xcac3b9,M.SIGN,uv)
 let idx=0
 for(const [x,u,t,j,z]of lineup(i)){
  if(l===1&&idx++%4!==1)continue
  let a=w*(x-.5),b=a+w*u,y=h*t
  const U=L+x*W
  f.front((a+b)*.5,y/2,z,u*w,y,0xfff8ee,M.SIGN,[U,B,U+W*u,B+H*t])
  if(l<2)continue
  f.flat((a+b)*.5,y,(z-.158)/2,u*w*.87,z+.158,tint(0xf7eedf,.792+t*.12),M.MATTE)
  const p=f.p(a,y,z),q=f.p(a,0,z)
  f.b.quad(f.p(a,0,-.16),q,p,f.p(a,y,-.16),colors(j)[0],M.MATTE)
  f.b.quad(f.p(b,0,z),f.p(b,0,-.16),f.p(b,y,-.16),f.p(b,y,z),colors(j)[0],M.MATTE)
 }
}
