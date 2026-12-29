// Ink studies for the two rooms at Qualia and the engravings in the
// parallel hallways of the hotel. Keep the works on their own supports
// so a frame casts a reveal onto the mat and onto the wall.
import {pic} from './atlas.js'
import {M,pi,TAU,rng,cos,sin,max} from './palette.js'

function field(p,r,w,h,sky){
 p.fillStyle=sky;p.fillRect(0,0,w,h)
 for(let i=0;i<2100;i++){
  p.fillStyle=r.pick(['#311b1510','#fff0cc29','#72594c0d'])
  p.fillRect(r()*w,r()*h,r.b(.25,3),r.b(.22,1.05))
 }
}
function stroke(p,x,y,X,Y,color,t){
 p.strokeStyle=color;p.lineWidth=t
 p.beginPath();p.moveTo(x,y);p.lineTo(X,Y);p.stroke()
}
function petal(p,x,y,u,v,a,c){
 p.beginPath();p.ellipse(x,y,u,v,a,0,TAU);p.fillStyle=c;p.fill()
}
function willow(p,r,x,y,a,t,n,c){
 if(t<1||!n)return
 const X=x+cos(a)*t,Y=y+sin(a)*t
 stroke(p,x,y,X,Y,c,max(.31,.055*t))
 for(let j=0;j<2;j++)willow(p,r,X,Y,a+r.b(-.4,.141)+.6*j-.12,t*r.b(.46,.862),n-1,c)
}
export function creek(i,w,h){
 return pic('peninsula-watercolor-'+i,w,h,(p,W,H)=>{
  const r=rng(2286+i),glow=i%2?['#b5b0a4','#5d665f','#214043']:['#bd957b','#7e5a43','#372c2b']
  field(p,r,W,H,i%2?'#d3d1c0':'#f2dcb6')
  for(let j=0;j<3;j++){
   let hill=H*(.372+.092*j)
   const m=r.b(.02,.038)
   for(let x=0;x<W;x+=1.22){
    let y=hill+H*(.096*sin(m*x+i+j)+.024*sin(.075*x-j))+r.b(-2.1,2)
    stroke(p,x,y,x,hill+H*.194,glow[j]+'b3',1.45)
    if(r()<.68)stroke(p,x,y,x+r.b(-2,4),y-r.b(1,8),glow[j]+'bd',r.b(.21,1.2))
   }
  }
  const u=r.b(.268,.72)*W
  for(let k=0;k<1100;k++){
   let x=r()*W,y=r.b(.606,.998)*H
   let d=x-u-19*sin(i+y*.062)
   stroke(p,x,y,x+5*r()+2,y+r()-.5,d*d<1.89*(y-H*.566)**2?r.pick(['#7e8d8c82','#96a5ab74','#ffe8ba88']):r.pick([glow[2]+'71',glow[1]+'5e','#bb88526b']),r.b(.5,1.8))
  }
  for(let k=0;k<9;k++){
   const x=(u>W*.5?r():1-r()*.57)*W,Y=r.b(.72,.903)*H,D=r.b(.162,.54)*H
   if((x-u)**2<W*W*.063)continue
   stroke(p,x,Y,x+4,Y-D,glow[2],2.79)
   willow(p,r,x+4,Y-D,-1.5,.162*H,6,glow[2])
   willow(p,r,x+2,Y-D*.52,-.4,.092*H,4,glow[2])
   for(let j=0;j<140;j++){
    let a=r()*TAU,b=r()*.25*W
    petal(p,x+4+cos(a)*b,Y-D-.137*H+sin(a)*b*.54,r.b(.6,3),r.b(.3,1.38),r()*2,glow[j%3]+'99')
   }
  }
 })
}
function study(i,w,h){
 return pic('qualia-'+i,w,h,(p,W,H)=>{
  const r=rng(i*7531+861),series=i<3?0:i<10?1:i===16||i===17?3:2
  if(series===0){
   field(p,r,W,H,'#e0dbce')
   const y=[.495,.349,.687][i]
   const wash=p.createLinearGradient(0,H*.23,0,H*.83)
   wash.addColorStop(0,'#b7b6b0');wash.addColorStop(1,'#d7d5cc')
   p.fillStyle=wash;p.fillRect(4,.279*H,W-8,H*.466)
   p.beginPath();p.rect(4,.279*H,W-8,H*.466);p.clip()
   for(let j=0;j<=i*4+1;j++)willow(p,r,i===2?W*.48:W+9,y*H+r()*25,i===2?r.b(-1.8,-.91):r.b(2.935,3.75),r.b(.13,.38)*W,7,r.pick(['#171a1ccc','#514940a5','#5141406e']))
   return
  }
  if(series===1||series===2){
   const dark=i===9||i===13||i===8||i>16&&i%3!==0,ink=dark?'#ded7d3':'#302423'
   field(p,r,W,H,dark?'#151522':'#e4dccc')
   const x0=W*r.b(.31,.79),y0=H*r.b(.318,.652)
   p.beginPath();p.rect(.058*W,.056*H,W*.884,H*.89);p.clip()
   for(let j=0;j<157;j++){
    const a=r()*TAU,b=r()**1.9
    const y=y0+sin(a)*H*b*.643,x=x0+cos(a)*W*b*.496+23*sin(y*.058+i)
    let s=series===2?r.b(.234,5.441):r.b(.2,1.167)
    stroke(p,x,y,x+r.b(-11,8),y+r.b(-16,14),ink+r.pick(['25','cc','5e']),s)
    if(j%7===0)willow(p,r,x,y,a,W*r.b(.044,.11),4,ink+'a8')
    if(i%3===0)petal(p,x,y,6*r(),r.b(.3,3),a,dark?'#f16c3893':'#ab421f98')
   }
   return
  }
  // Fan-shaped field of flowers with a gold lower rim.
  field(p,r,W,H,'#ebe3d4')
  const cx=W*.5,cy=-W*.053
  p.beginPath();p.arc(cx,cy,W*.498,.25,pi-.25);p.closePath();p.clip()
  field(p,r,W,H,i===16?'#849794':'#d6b891')
  for(let k=0;k<385;k++){
   let a=r.b(.05,pi-.05),t=r.b(.239,.526)
   let x=cx+W*t*cos(a),y=cy+W*t*sin(a)
   stroke(p,x,y,x+5*sin(3*a),y+9,'#4656458b',r.b(.46,1.68))
   for(let j=0;j<6;j++)petal(p,x+2*cos(j),y+2*sin(j),r.b(1.631,3.226),r.b(.587,1.412),j,r.pick(['#b2532c85','#732517ae','#e8af68ac','#db6d37b4']))
  }
  for(let t of [.454,.465,.473,.487]){
   p.beginPath();p.arc(cx,cy,W*t,0,pi);p.strokeStyle='#e4b052';p.lineWidth=2;p.stroke()
  }
 })
}
export function artwork(q,l,x,y,w,h,i,gallery=false){
 const frame=gallery?(i===16?0xb38453:i<3?0xf2f1ed:0x302724):0x663c23
 const edge=gallery?.019:.046,depth=gallery?.033:.064
 q.box(x,y,depth*.39,w,h,depth*.772,frame,M.PLANK)
 if(!l)return
 const a=gallery&&i<3?.016:gallery?.026:.094
 const u=w-edge*2-a*2,v=h-edge*2-a*2
 const W=Math.round(gallery&&i>8?236:148),H=Math.round(W*v/u)
 q.front(x,y,depth*.855,w-edge*1.84,h-edge*1.84,0xfffaea,M.FABRIC)
 q.front(x,y,depth*.96,u,v,0xffffff,M.SIGN,(gallery?study:creek)(i,W,H))
 for(let s of [-1,1]){
  q.box(x+s*(w-edge)*.5,y,depth*.86,edge,h,depth*.59,frame,M.PLANK)
  q.box(x,y+s*(h-edge)*.5,depth*.86,w-2*edge,edge,depth*.59,frame,M.PLANK)
  if(!gallery){
   q.box(x,y+s*(h*.5-edge),depth*.91,w-2*edge,.012,.012,0xcea056,M.METAL)
   q.box(x+s*(w*.5-edge),y,depth*.91,.012,h-2*edge,.012,0xcea056,M.METAL)
  }
 }
 if(gallery&&i>2){
  let v=q.sub(x+w*.5+.144,.01,0,1.271)
  v.box(0,0,0,.142,.088,.01,0xfaf6ed,M.MATTE)
  for(let j of [0,1,2,3])v.box(-.015,j*.011-.011,.008,j===3?.089:.052,.004,.002,0x515450,M.MATTE)
 }
}
