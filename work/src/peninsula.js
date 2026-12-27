// 566 Emerson at Hamilton. The little diamonds continue from the
// street into the trim of the fountain counter. All signs drawn here.
import {pic,textFit} from './atlas.js'
import {pi,TAU,sin,cos} from './palette.js'

const ink='#183946',rust='#b4452e',bone='#ffeeca'
function line(p,d,c,w,end=false){
 p.beginPath()
 p.moveTo(d[0],d[1])
 for(let i=2;i<d.length;i+=2)p.lineTo(d[i],d[i+1])
 if(end){p.fillStyle=c;p.closePath();p.fill()}
 else{p.strokeStyle=c;p.lineWidth=w;p.stroke()}
}
function disc(p,x,y,r,c){
 p.fillStyle=c;p.beginPath();p.arc(x,y,r,0,TAU);p.fill()
}
function seal(p,x,y,s){
 p.save()
 p.translate(x,y);p.scale(s,s)
 disc(p,0,0,53,rust);disc(p,0,0,49,bone);disc(p,0,0,33,rust);disc(p,0,0,30,bone)
 textFit(p,'P',0,1,43,34,'Script',400,rust)
 for(let [str,d]of [['PALO ALTO',1],['CREAMERY',-1]]){
  for(let i=0;i<str.length;i++){
   let a=(i-(str.length-1)*.5)*d*.295
   p.save();p.rotate(a);textFit(p,str[i],0,-40*d,11,10,'Narrow',600,rust);p.restore()
  }
 }
 for(let s of [-1,1])disc(p,41*s,0,3,rust)
 p.restore()
}
export const decal=()=>pic('Emerson sunburst',114,114,p=>seal(p,57,57,1.06))
export function peninsula(){
 return pic('peninsula-grill',547,234,(p,w,h)=>{
  p.fillStyle=rust;p.fillRect(0,0,w,h)
  p.fillStyle=bone;p.fillRect(5,5,w-10,h-10)
  for(let s of [1,-1])for(let t of [1,-1]){
   p.save()
   p.translate(s<0?w:0,t<0?h:0);p.scale(s,t)
   line(p,[w/2+2,13,31,13,31,23,22,23,22,32,12,32,12,h/2+2],ink,2.24)
   line(p,[w/2+2,17,36,17,36,28,27,28,27,37,16,37,16,h/2+2],ink,1.32)
   line(p,[12,13,19,14,24,20,17,19],ink,1,true)
   disc(p,20,25,2.45,ink);disc(p,26,16,2.1,ink)
   p.restore()
  }
  p.save()
  p.translate(w/2,83);p.rotate(-.043)
  textFit(p,'Peninsula',0,0,329,89,'Script',400,ink)
  line(p,[-98,36,136,31,136,37,-109,44],ink,0,true)
  p.restore()
  p.fillStyle=ink;p.fillRect(246,122,54,65)
  for(let i=0;i<16;i++){
   let a=i*pi/8
   line(p,[273+8*cos(a-.317),147+7*sin(a-.317),
        273+26*cos(a),147+26*sin(a),
        273+8*cos(a+.317),147+7*sin(a+.317)],bone,1,true)
  }
  line(p,[263,144,268,167,274,177,274,183,265,186,283,186,276,183,276,177,281,167,286,144],bone,1,true)
  line(p,[269,148,275,168,278,148],ink,2.5)
  disc(p,275,140,10,bone);disc(p,277,130,3,rust)
  textFit(p,'FOUNTAIN',149,197,203,25,'Sans',650,rust,12)
  textFit(p,'&',275,198,32,25,'Serif',700,ink)
  textFit(p,'GRILL',359,197,124,25,'Sans',650,rust,14)
  seal(p,470,168,.646)
 })
}
export const mosaic=(long=false)=>pic(long?'creamery-facade':'creamery-pilaster',long?288:72,long?69:174,(c,w,h)=>{
 c.fillStyle='#dcc6a5';c.fillRect(0,0,w,h)
 if(long){
  for(let y=0;y<5;y++)for(let x=0;x<24;x++){
   c.fillStyle=(y+x)%2?'#61bcb0':'#166174'
   c.fillRect(.26+x*12,9.25+y*12,11.55,11.53)
  }
  c.fillStyle='#6d8da0';c.fillRect(0,0,w,1)
  for(let i=0;i<36;i++)line(c,[i*8,1,i*8+4,5,i*8,9,i*8-4,5],'#365470',1,true)
 }else{
  c.fillStyle='#d5af7a';c.fillRect(0,0,w,h)
  for(let i=0;i<4;i++)for(let j=0;j<10;j++){
   let x=18*i+9,y=17.4*j+8.7
   c.strokeStyle='#7b573e';c.lineWidth=.653;c.strokeRect(x-8.5,y-8.29,17,16.5)
   for(let a=0;a<4;a++){
    let dx=5.134*cos(pi*.5*a),dy=5.134*sin(pi*.5*a)
    disc(c,x+dx,y+dy,2.36,'#ab5231')
    disc(c,x+dx,y+dy,1.194,'#f6ce8e')
    line(c,[x+dx+dy,y+dy-dx,x+.82*dx,y+.82*dy],ink,1.11)
   }
   disc(c,x,y,3.59,'#fbedc3');disc(c,x,y,2.18,'#315165')
  }
 }
})
export const boothBand=()=>pic('PF tile wainscot',190,39,(p,w,h)=>{
 p.fillStyle='#13707a';p.fillRect(0,0,w,h)
 for(let i=0;i<5;i++){
  let x=i*38+19
  line(p,[x-19,19,x,.64,x+19,19,x,38.54],'#ac3c26',0,true)
  line(p,[x-19,19,x,.64,x+19,19,x,38.54,x-19,19],'#f5dcaf',1.392)
 }
})

