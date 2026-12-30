// Original illustrations for the garden wallpaper, pair of dining-room
// prints, and three menu screens in suite 75. All coordinates are in ink.
import {pic,textFit} from './atlas.js'
import {pi,sin,cos,rng} from './palette.js'

function dot(c,x,y,w,h,col,angle=0){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(w,h)
 c.fillStyle=col;c.beginPath();c.arc(0,0,1,0,2*pi);c.fill();c.restore()
}
function line(c,points,width,col,close=false){
 c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.moveTo(...points[0])
 for(let j=1;j<points.length;j++)c.lineTo(...points[j])
 if(close){c.closePath();c.fillStyle=col;c.fill()}
 else c.stroke()
}
export function gardenPaper(){
 return pic('75 • mountains',471,394,(c,w,h)=>{
  const r=rng(75003),dark='#203932',gold='#efc47f',coral='#b65d44'
  c.fillStyle='#e1b976';c.fillRect(0,0,w,h)
  function pine(x,y,t){
   line(c,[[x,y],[x+.071*t,y-t*.51],[x-.067*t,y-t]],t*.035,dark)
   for(let i=0;i<8;i++){
    const m=1-i*.09,v=x+(i%2?-1:1)*t*r.b(.09,.341)*m,u=y-t*(.437+.076*i)
    line(c,[[x+.058*t*cos(i*.4),u+t*.138],[v,u]],2,dark)
    for(let j=0;j<19;j++){
     const a=(r()-.5)*.348*m*t,b=t*(.006+r()*.098)
     dot(c,v+a,u-b,t*.06*m,t*.029,r.pick([dark,'#244834','#47592f','#96a157','#667c4f']),a/t)
    }
   }
  }
  function hall(x,y,W,H,floors){
   c.save();c.translate(x,y);c.scale(W/78,H/43)
   for(let k=0;k<floors;k++){
    const t=k*-31,b=33-k*4
    c.fillStyle='#efca88';c.fillRect(-b,t-26,b*2,25)
    for(let i=-3;i<=3;i++){
     const X=b*i/3
     c.fillStyle=i===0?'#ae4738':coral;c.fillRect(X-1,t-26,2.1,23)
     if(i===3)continue
     c.fillStyle=i%2?'#345447':'#e59b5a'
     c.fillRect(X+1.6,t-22,b/3-2.6,16)
     for(let j=0;j<3;j++)c.fillRect(X+1.1+j*3,t-5,1,4)
    }
    line(c,[[-b-4,t-2],[b+4,t-2]],3.2,coral)
    line(c,[[-b-3,t],[b+3,t]],1.6,'#f5d69e')
    for(let j=0;j<3;j++){
     const f=t-21-j*2
     line(c,[[-b-9,f-9],[-b+2,f-6],[0,f-16],[b-2,f-6],[b+9,f-9],[b+4,f-2],[0,f],[-b-4,f]],.5,[coral,gold,dark][j],true)
    }
    for(let j=-6;j<=6;j++){
     const X=j*b/6
     line(c,[[X,t-9+Math.abs(j)*.07-18],[X*.52,t-37+Math.abs(j)*.36]],.69,'#b79360')
    }
   }
   c.restore()
  }
  for(let row=0;row<3;row++){
   const y=78+row*146
   for(let i=0;i<73;i++){
    const x=r.b(-20,w+20),v=y+r.b(-29,79)
    dot(c,x,v,r.b(29,76),r.b(16,57),r.pick(['#d7ba72','#84955c','#557352','#587d59','#7e8860','#415942','#a5a968']),r.b(-.5,.5))
   }
   const walk=Array.from({length:28},(_,i)=>[i*19,y+62+sin(i*.392+row)*27])
   line(c,walk,9,'#8d6e47');line(c,walk,5,'#efc884')
   for(let i=0;i<8;i++)pine(i*64+r.b(-23,23),y+r.b(-14,40),r.b(47,127))
   for(let i=0;i<3;i++)hall(83+i*151+r.b(-26,16),y+r.b(13,51),r.b(63,122),r.b(43,61),i===row?2:1)
   for(let i=0;i<8;i++)pine(i*66+r.b(-26,21),y+r.b(42,88),r.b(35,84))
   for(let i=0;i<461;i++)dot(c,r()*w,y+r.b(-57,87),r.b(.51,2.5),r.b(.54,1.48),r.pick([coral,gold,dark,'#ecad60']),r()*pi)
  }
 })
}
export function colorPrint(id){
 return pic('75 • dining print '+id,213,231,(c,w,h)=>{
  const r=rng(162+id),cols=['#13665a','#308b81','#e28f5a','#da4f3b','#ffe1a2','#f8e9bd']
  c.fillStyle='#fbeed9';c.fillRect(0,0,w,h)
  c.fillStyle='#e5bf82';c.fillRect(9,9,w-18,h-18)
  for(let i=0;i<5;i++){
   let points=[]
   for(let j=0;j<90;j++){
    const x=37+141*j/89,y=43+35*i+18*sin(.135*j+i*3)
    points.push([x,y])
   }
   line(c,points,29,cols[(id+i*4)%cols.length])
  }
  for(let i=0;i<36;i++){
   const x=r.b(41,167),y=r.b(42,189),t=r()*pi
   dot(c,x,y,23,9,r.pick(cols),t);dot(c,x,y,19,6,r.pick(cols),t+.156)
  }
  for(let i=0;i<6;i++){
   let p=[]
   for(let j=0;j<=72;j++){
    const t=j*.16,a=6+2.6*i+.291*j
    p.push([107+cos(t+i)*a*1.74,115+sin(t+i)*a*1.93])
   }
   line(c,p,2+i*.38,cols[i])
  }
 })
}
const fare=[
 ['THE RICE PLATE','House Specials',['Sweet & Sour Chicken','Lazi Chicken','Mapo Tofu','Broccoli & Beef']],
 ['PINEAPPLE BUN','Chicken Sandwiches',['Honey Hawthorn','Tingly Spicy','Super Savory','Hot & Sour Soup']],
 ['CHOP SUEY SUNDAES','Boba Drinks',['Mango Coconut','Boba Tea Sundae','Malted Milk Tea','HK Lemon Tea']]
]
export function menu75(k){
 return pic('75 • menu '+k,308,169,(g,w,h)=>{
  const ink='#124c46',[title,list,items]=fare[k]
  g.fillStyle='#fff7e8';g.fillRect(0,0,w,h)
  g.fillStyle=k===2?'#f7dd74':'#f5edd3';g.fillRect(0,0,165,h)
  textFit(g,title,83,24,155,17,'Narrow',740,ink,2)
  textFit(g,list,236,29,127,17,'Fraunces',749,ink)
  for(let i=0;i<items.length;i++){
   textFit(g,items[i],234,58+i*22,126,13,'Sans',573,ink)
   g.fillStyle='#e4cda0';g.fillRect(183,68+i*22,101,1)
  }
  g.fillStyle=ink;g.fillRect(182,141,99,20)
  textFit(g,'Mamahuhu',231,151,94,13,'Fraunces',900,'#fffbe8',-4,true)
  dot(g,82,124,63,25,'#357567')
  dot(g,82,118,62,23,'#fffaf2')
  if(k===2){
   line(g,[[53,85],[112,85],[101,132],[63,132]],1,'#119172',true)
   for(let j=0;j<5;j++)dot(g,82,85-9*j,33-j*5,9,'#fff8ec')
   for(let j=0;j<8;j++)dot(g,64+6*j,84+sin(j)*4,3.5,3.5,'#3d251e')
  }else if(k===1){
   dot(g,82,111,46,16,'#bb6a28');dot(g,82,100,54,13,'#568548')
   for(let j=0;j<11;j++)dot(g,43+8*j,91+4*sin(j),13,11,j%2?'#ae421a':'#d3621f',.5*j)
   dot(g,82,76,48,27,'#e39e31');dot(g,82,66,37,16,'#ffc455')
  }else{
   dot(g,103,107,28,21,'#e9dbae')
   const r=rng(7517)
   for(let j=0;j<41;j++)dot(g,r.b(36,82),r.b(84,124),r.b(5,12),r.b(4,10),r.pick(['#a54020','#be3311','#e69027','#f8b634']),r()*pi)
   for(let j=0;j<17;j++)dot(g,r.b(89,127),r.b(108,127),5,4,r.pick(['#69924f','#528451','#97b342']),r()*pi)
  }
 })
}
