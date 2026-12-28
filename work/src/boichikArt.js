// Ink drawings for the little wall of cuttings, counter cards and window.
import {TAU,pi,sin,cos,rng} from './palette.js'
import {pic,textFit} from './atlas.js'
const ink='#202b50',news='#282624',brown='#844722',wheat='#d3924b',paper='#fffaf1'
function dot(c,x,y,w,h,k,a=0){
 c.fillStyle=k
 c.beginPath()
 c.ellipse(x,y,w,h,a,0,TAU)
 c.fill()
}
function sesame(c,x,y,R,t=1,k=ink,spots=paper,n=27){
 const r=rng(116+n)
 c.save()
 c.translate(x,y)
 c.scale(R,R*t)
 c.beginPath()
 for(let d of [1,.28]){
  let s=d<.5?-1:1
  for(let j=0;j<=44;j++){
   let a=j*TAU/44,u=d*(1+.024*sin(3*a)+.013*cos(7*a)+.036*cos(2*a))
   if(!j)c.moveTo(u,0)
   else c.lineTo(u*cos(a),s*u*sin(a))
  }
 }
 c.fillStyle=k;c.fill()
 for(let i=0;i<n;i++){
  const a=(i+r.b(.063,.954))*TAU/n,D=r.b(.39,.865),w=r.b(.037,.061)
  dot(c,D*cos(a),D*sin(a),w,w*r.b(.66,1),spots,r.b(.1,3))
 }
 c.restore()
}
function name(c,x,y,w,k=ink){
 const t=w/17.47
 textFit(c,'b',x-w*.5+t*.767,y,t*1.473,t*2.386,'Serif',740,k)
 sesame(c,x-w*.5+t*2.386,y+t*.319,t*.799,1,k,paper,13)
 textFit(c,'ichik bagels',x+t*1.745,y+t*.168,t*13.89,t*2.721,'Serif',740,k,-2)
}
export const lettering=()=>pic('boichik • signboard',547,97,(c,w,h)=>name(c,w/2,h*.428,w*.943))
export const windowLogo=()=>pic('boichik • market tote',206,204,(c,w,h)=>{
 const r=rng(115)
 const arc=(text,y,f)=>{
  for(let i=0;i<text.length;i++){
   c.save()
   c.translate(w/2,h/2)
   c.rotate((i-(text.length-1)/2)*f)
   textFit(c,text[i],0,y,15.8,19.5,'Serif',730,ink)
   c.restore()
  }
 }
 arc('boichik bagels',-79,.197)
 arc('PALO ALTO',77,-.193)
 sesame(c,103,102,60,.987,ink,paper,39)
 for(let i=0;i<16;i++)dot(c,r.b(8,193),r.b(8,193),.6,.4,'#785429')
})
export const rosettes=()=>pic('boichik • porcelain',328,341,(c,w,h)=>{
 const R=w/20/Math.sqrt(3),r=rng(11005)
 c.fillStyle='#928577';c.fillRect(0,0,w,h)
 for(let j=-1;j<26;j++)for(let i=-1;i<22;i++){
  const x=i+.5*(j&1),y=j,black=[[-1,1],[-1,-1],[1,-1],[1,1],[2,0],[-2,0]].some(([u,v])=>
   !((2*x+u+4)%10)&&!((j+v+2)%6))
  c.beginPath()
  for(let k=0;k<6;k++){
   const a=pi*(k/3+.5)
   c.lineTo(w*x/20+R*cos(a)*.914,h*y/24+R*sin(a)*.914)
  }
  c.fillStyle=black?r.pick(['#242627','#312f2d','#232220']):r.pick(['#fff9ee','#f6f2e8','#fffcf5','#faf4ee'])
  c.fill()
 }
})
function sketch(c,x,y,w,h,id){
 const r=rng(11600+id)
 c.save()
 c.translate(x,y)
 c.beginPath();c.rect(0,0,w,h);c.clip()
 if(id%4===2){
  c.fillStyle='#efd9c2';c.fillRect(0,0,w,h)
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){
   const u=w*(i+.154+.38*(j&1))*.29,v=h*(j+.517)*.361,s=w*r.b(.131,.178)
   dot(c,u+6,v+14,s,s*.598,'#5c2a19',-.197)
   sesame(c,u,v+6,s,.75,r.pick([wheat,'#98552c','#c2783c']),r()<.31?paper:brown,36)
  }
 }else if(id%4===3){
  c.fillStyle='#e4d6b9';c.fillRect(0,0,w,h)
  dot(c,w*.769,h*.165,w*.081,w*.081,'#f8eace')
  for(let j=0;j<12;j++){
   const X=j*w*.095,Y=h*r.b(.29,.71),p=w*r.b(.079,.171)
   c.fillStyle=r.pick(['#a3a9a0','#9d8263','#798389','#c0906f','#725244'])
   c.fillRect(X,Y,p,h-Y)
   c.fillRect(X+p*.31,Y-h*.09,p*.365,h*.235)
   for(let y=Y+6;y<h;y+=9)for(let i=0;i<3;i++){
    c.fillStyle=r()<.3?'#eeddab':'#4e4945'
    c.fillRect(X+(i+.5)*p/3,y,2,3)
   }
  }
  c.fillStyle='#b9b4a1';c.fillRect(0,h*.83,w,h*.23)
 }else{
  // Pen-and-wash profile studies in the queue.
  c.fillStyle=id%4?'#dbb790':'#efe9de';c.fillRect(0,0,w,h)
  c.strokeStyle='#4a423c';c.lineWidth=1.2
  const n=id%4?5:7
  for(let i=n-1;i>=0;i--){
   const x=(.58+i)*w/n,y=h*(id%4?.23+r.b(-.072,.14):.153+.043*i/n),t=h/(id%4?3.5:9)*(1-i/(n*3)),scarf=r.pick(['#7b5946','#bf7e53','#635854','#284352'])
   dot(c,x,y+t*6.173,t*.76,t*.162,'#897d70')
   c.fillStyle=id%4?scarf:news
   for(let s of [-1,1]){
    c.beginPath();c.moveTo(x,y+t*2.65);c.lineTo(x+s*t*.267,y+3*t)
    c.lineTo(x+s*t*r.b(.29,.78),y+6*t);c.lineTo(x+s*t*.22,y+6.09*t);c.fill()
   }
   c.fillStyle=id%4?scarf:r.pick(['#42484d','#91887b','#bab7af','#485761'])
   c.beginPath();c.roundRect(x-t*.662,y+t*.398,t*1.313,t*2.985,t*.53);c.fill();c.stroke()
   dot(c,x,y,t*.401,t*.533,id%4?r.pick(['#b37953','#edb389','#69402c']):'#f4e9db')
   dot(c,x-t*.089,y-t*.277,t*.466,t*.3,r.pick([news,'#54443f',scarf]))
   dot(c,x+t*.267,y-t*.051,t*.053,t*.06,news)
   c.beginPath();c.moveTo(x-t*.38,y+t*.81);c.lineTo(x+t*.48,y+t*2.12)
   c.lineTo(x+t*.882,y+t*1.33);c.stroke()
  }
 }
 c.restore()
}
export function clippings(i){
 const wide=[0,1,2,3,5,6,7].includes(i),W=wide?244:162,H=i===6?224:wide?143:208
 return pic('boichik • frame '+i,W,H,(c,w,h)=>{
  c.fillStyle=i>5?'#efe8d4':'#fff9ee';c.fillRect(0,0,w,h)
  if(i<4||i===5){
   sketch(c,10,10,w-20,h-29,[0,2,3,4,2,5][i])
   name(c,w-43,h-11,68,news)
  }else if(i===4){
   textFit(c,'THE NEW YORKER',w/2,28,w-27,24,'Serif',500,news)
   sketch(c,12,51,w-24,h-66,3)
  }else if(i===7||i===8){
   sesame(c,w*.368,h*.44,w*.139,1,news,paper)
   sesame(c,w*.677,h*.46,w*.113,.928,brown,paper)
   name(c,w*.517,h*.793,w*.358,news)
  }else{
   const r=rng(i*77+339),t=i===6?4:3,w0=(w-16)/t
   if(i===9)sketch(c,8,6,w-16,62,2)
   if(i===10)sketch(c,w0+8,h*.18,w-16-w0,h*.47,3)
   textFit(c,i===6?'Food':i===9?'Bagels in the Bay':'Palo Alto',w/2,i===9?81:17,w-23,17,'Serif',670,news)
   if(i===6){
    sketch(c,8,28,w0*2-5,47,2)
    sketch(c,w0*2+8,55,w0*2-2,61,0)
   }
   c.fillStyle='#726e67'
   for(let j=0;j<t;j++)for(let y=i===9?94:28;y<h-7;y+=4){
    if(i===6&&(j<2&&y<78||j>=2&&y>51&&y<121)||i===10&&j>0&&y>=h*.162&&y<=h*.675)continue
    c.fillRect(8+w0*j,y,r.b(.686,.92)*w0,r.b(.811,2))
   }
   if(i===6)sketch(c,6,134,w0*3-2,61,7)
   if(i===9)sketch(c,w0+8,97,w0*1.989,52,1)
   if(i===10)sesame(c,w*.598,h*.725,23,.69,ink)
  }
 })
}
export const priceCard=()=>pic('boichik • line menu',217,287,(c,w,h)=>{
 c.fillStyle='#faf8f4';c.fillRect(0,0,w,h)
 name(c,w/2,28,134)
 const section=(y,title,a,b)=>{
  c.fillStyle='#73654e'
  c.fillRect(14,y,w-28,.986)
  textFit(c,title,w/2,y+14,w-22,10,'Sans',640,news,7)
  textFit(c,a,w/2,y+36,w-25,9,'Serif',500,news,1)
  textFit(c,b,w/2,y+54,w-25,9,'Serif',500,news,1)
 }
 section(56,'BAGELS','Plain   Sesame   Poppy   Everything','Pumpernickel   Onion   Salt')
 section(128,'SCHMEARS','Plain   Chive   Lox','Green Garlic   Strawberry')
 section(201,'SANDWICHES','Classic   Mensch','Build your own')
})
export const guideCard=()=>pic('boichik • queue',154,214,(c,w,h)=>{
 c.fillStyle='#fffcfa';c.fillRect(0,0,w,h)
 for(let [i,s] of ['Enter','here','to','order'].entries())
  textFit(c,s,w/2,34+47*i,w-26,29,'Serif',620,ink)
})
