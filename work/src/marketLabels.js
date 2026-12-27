// Bespoke illustrated packaging and marker pen cards for the grocery.
// Labels share atlas rectangles across products, never across departments.
import {M,hex,pi,TAU,sin,cos,rng,tint} from './palette.js'
import {textFit,pic,sign} from './atlas.js'
export const colors=[
 [0x9f3722,0xf4ba4c,0xffedc7],[0xf6e0bd,0x42491e,0x5e2d1d],[0x385064,0xee8252,0xffe5ba],[0x6a803d,0xfcca5b,0xffefd7],
 [0xdca542,0xbd2b23,0x553024],[0x553c3a,0xb49863,0xffedd4],[0xeff0d2,0x268571,0x234032],[0xbd4544,0xeb9d81,0xffebd4],
 [0x80ac9a,0x9c3930,0x14362e],[0x424578,0x9bd7ce,0xffe8b7],[0xe3805a,0xffffd5,0x3f2022],[0xf0dcca,0x43393a,0x773421]
]
export const products=[
 ['OLIVE OIL','Extra virgin'],['PENNE','Rigate'],['TOMATO','Basil sauce'],['RISOTTO','Mushroom'],
 ['SOUP','Butternut'],['SARDINES','In olive oil'],['CHICKPEAS','In brine'],['CORN','Sweet'],
 ['OATS','Old fashioned'],['GRANOLA','Maple nut'],['CEREAL','Honey rings'],['MUESLI','Almond'],
 ['CRACKERS','Fig & olive'],['ALMONDS','Dry roasted'],['PISTACHIOS','Sea salt'],['POPCORN','Kettle'],
 ['CHIPS','Blue corn'],['PRETZELS','Honey wheat'],['PEANUTS','Roasted'],['SALSA','Pico'],
 ['COFFEE','House blend'],['CHAI','Black tea'],['MATCHA','Green tea'],['COCOA','Dark'],
 ['CHOCOLATE','Hazelnut'],['COOKIES','Ginger'],['WAFERS','Vanilla'],['BARS','Peanut'],
 ['PEAS','Petite'],['RICE','Fried'],['PASTA','Gnocchi'],['DUMPLINGS','Mushroom'],
 ['WAFFLES','Belgian'],['ICE CREAM','Vanilla'],['SORBET','Mango'],['BERRIES','Mixed'],
 ['GREENS','Baby spinach'],['CARROTS','Baby'],['SALAD','Arugula'],['KALE','Tuscan'],
 ['HUMMUS','Roasted garlic'],['CHEDDAR','Aged'],['FETA','Sheep milk'],['SALAD','Caesar'],
 ['MILK','Organic'],['YOGURT','Plain'],['OAT','Vanilla'],['BUTTER','Cultured'],
 ['JUICE','Tangerine'],['LEMONADE','Fresh'],['WATER','Sparkling'],['SODA','Ginger'],
 ['ZINFANDEL','California'],['PINOT','Noir'],['CABERNET','Reserve'],['SYRAH','Paso Robles']
]
const imageKind=k=>[2,3,1,4,2,4,3,3,2,3,1,2,4,1][Math.floor(k/4)]
export const scheme=k=>colors[(k*7+Math.floor(k/5))%colors.length]
export function wrapper(k){
 const [name,sub]=products[k],inks=scheme(k),[ground,accent,letter]=inks.map(hex)
 return pic('market wrapper '+name+' '+sub,89,105,(c,w,h)=>{
  let r=rng(55+k*25)
  c.fillStyle=ground;c.fillRect(0,0,w,h);c.fillStyle=accent
  c.fillRect(2,3,w-4,6);c.fillRect(2,h-8,w-4,4)
  c.strokeStyle=letter;c.lineWidth=.8;c.strokeRect(5,5,w-10,h-10)
  textFit(c,'T R A D E R   J O E ’ S',w/2,15,w*.784,8,'Fraunces',800,letter,0)
  textFit(c,name,w/2,31,w*.79,21,k%3?'Narrow':'Fraunces',700,letter,k%4)
  c.fillStyle=accent;c.beginPath()
  c.ellipse(w/2,61,24,17,k%3===1?.316:-.324,0,TAU);c.fill()
  for(let j=0;j<imageKind(k)+1;j++){
   let x=r.b(28,59),y=r.b(51,73)
   c.fillStyle=hex([0x973023,0xebb336,0xf5cca1,0xe8e9be,0x86ae4a][j])
   c.beginPath();c.ellipse(x,y,7.4,9.1,r.b(-1.9,2),0,TAU);c.fill()
   c.fillStyle=j%2?'#3a622e':'#916d32'
   c.beginPath();c.ellipse(x+5,y-7,4.951,2.168,-.72,0,TAU);c.fill()
  }
  textFit(c,sub,w/2,h-16,w*.829,12,'Fraunces',570,letter,1)
 })
}
const chalk=['#f3b533','#e06f5c','#71c7ad','#feeac6','#e6969f','#b1d15f']
export function chalkboard(f,x,y,z,w,h,title,sub='',seed=0){
 const art=pic('market chalk '+title+sub,219,142,(c,W,H)=>{
  const R=rng(5793+seed),field='#24242b'
  c.fillStyle=field;c.fillRect(0,0,W,H)
  c.strokeStyle=chalk[(seed+2)%6];c.lineWidth=3
  for(let side of [0,1]){
   c.beginPath()
   for(let i=0;i<27;i++){
    const x=W*i/26,y=6+(i%2)*12
    c.lineTo(x,side?y:H-y)
   }
   c.stroke()
   c.fillStyle='#ffe3be'
   for(let j=0;j<13;j++)c.fillRect((j+.5)*W/13-1,side?5:H-8,3,3)
  }
  const count=title.length
  for(let i=0;i<count;i++){
   let dx=(i+.5)/count
   c.save();c.translate(W*(.061+.878*dx),(sub?.439:.5)*H+R.b(-3,3));c.rotate(R.b(-.066,.064))
   textFit(c,title[i],0,0,.893*W/count,sub?55:73,'Narrow',600,chalk[(seed+i)%6],0)
   c.restore()
  }
  if(sub)textFit(c,sub,W*.5,H*.706,W*.919,32,'Script',400,'#ffefdd',0)
  // Small, irregular misses in the chalk.
  c.globalAlpha=.41;c.fillStyle=field
  for(let j=0;j<490;j++)c.fillRect(R()*W,R()*H,R.b(.29,1.761),R.b(.4,1.347))
 })
 f.box(x,y,z,w+.046,h+.034,.034,0x674431,M.PLANK)
 f.front(x,y,z+.019,w,h,0xffffff,M.SIGN,art)
}
export function marketCard(f,x,y,z,w,name,k,l){
 const bg=k%4?0xffd33e:0xffefd4,h=w*.623
 f.box(x,y,z,w,h,.009,bg,M.MATTE,31)
 if(l!==2)return
 const uv=pic('market-price '+name,93,56,(c,W,H)=>{
  textFit(c,name,W*.5,H*.29,W*.95,19,'Narrow',760,'#26252b',0)
  textFit(c,['99¢','1.99','3.49','2.79','5.99','4.29','3.99'][k%7],W*.564,H*.71,W*.79,22,'Fraunces',760,'#8d3229',0)
 })
 f.front(x,y,z+.007,w,h,0xffffff,M.SIGN,uv)
}


// Panoramic frieze above the open cases, stylized views of the valley.
export function landscapePrint(id){
 return pic('peninsula frieze '+id,383,113,(c,w,h)=>{
  let r=rng(930+id)
  const box=(x,y,W,H,C)=>{c.fillStyle=C;c.fillRect(x,y,W,H)}
  const shape=(P,C)=>{c.fillStyle=C;c.beginPath();for(let [x,y] of P)c.lineTo(x,y);c.closePath();c.fill()}
  const oval=(x,y,W,H,C)=>{c.fillStyle=C;c.beginPath();c.ellipse(x,y,W,H,0,0,TAU);c.fill()}
  const sky=c.createLinearGradient(0,0,0,90)
  sky.addColorStop(0,id===1?'#d88c66':'#6da3b8')
  sky.addColorStop(.81,'#ffe9ad')
  box(0,0,w,h,sky)
  oval(49+id*59,33,14,14,'#ffe898')
  for(let k=0;k<3;k++){
   let line=[[0,h]]
   for(let i=0;i<=w+5;i+=5)line.push([i,44+16*k+5*cos(6*k+.059*i)+7*sin(.03*i+id+k)+3*r()])
   shape([...line,[w,h]],['#9b9583','#77866f','#567362'][k])
  }
  box(0,81,w,32,'#deaa57')
  for(let i=0;i<6;i++)shape([[i*73,112],[170,82],[181,82],[i*81+17,112]],'#bc8c42')
  function hall(x,y,W,H){
   box(x-W/2,y-H,W,H,'#e8c08d')
   box(x+W*.294,y-H,W*.209,H,'#b57554')
   shape([[x-W*.544,y-H],[x-W*.421,y-H-7],[x+W*.393,y-H-7],[x+W*.541,y-H]],'#9e4b2d')
   for(let i=-W*.4;i<W*.39;i+=8){
    box(x+i-2.5,y-H*.4,5,H*.4,'#633d2e')
    oval(x+i,y-H*.408,2.5,3,'#633d2e')
   }
  }
  if(id%2===0){
   hall(194,85,221,18);hall(208+id*6,84,25,51)
   box(208+id*6-9,20,18,6,'#ca8856')
   hall(208+id*6,23,17,6)
   oval(208+id*6,43,5,5,'#fff1ce')
  }
  for(let i=0;i<18;i++){
   const x=r.b(-15,w+15),y=r.b(82,103),H=r.b(18,62)
   if(id%2===0&&x>138&&x<274)continue
   box(x-1,y-H,3,H,'#64432e')
   let C=r.pick(['#344e3c','#61713e','#426554','#986039'])
   if(id>2){
    for(let j=0;j<5;j++)shape([[x,y-H+9*j],[x-9,y-H+15+8*j],[x+11,y-H+17+8*j]],C)
   }else if(id===0){
    for(let j=0;j<7;j++){
     const a=TAU*j/7
     shape([[x,y-H],[x+11*cos(a-.42),y-H+9*sin(a-.42)],[x+20*cos(a),y-H+16*sin(a)+7]],C)
    }
   }else oval(x,y-H*.81,H*.424,H*.501,C)
  }
  // Flecks of light in the grass and an ink border.
  for(let i=0;i<134;i++)box(r()*w,r.b(98,h),r.b(1,5),1,r.pick(['#473526','#f1db9e','#ece3ab']))
  c.strokeStyle='#f0c78e';c.lineWidth=2;c.strokeRect(3,3,w-6,h-6)
 })
}

