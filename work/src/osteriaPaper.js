import {pi,TAU,sin,cos,rng,max,min,ceil,M} from './palette.js'
import {studioPrint} from './album.js'
import {pic} from './atlas.js'

// A repeating screen-print after the vines in the bar window. Cluster
// a few light peonies among more numerous small dark blooms. Everything,
// including the fine stems and flecks, wraps over both edges of the tile.
function paint(p,color,x,y,r,h,a){
 p.fillStyle=color;p.beginPath();p.ellipse(x,y,r,h,a,0,TAU);p.fill()
}
function twig(p,c,x,y,X,Y,w){
 p.strokeStyle=c;p.lineWidth=w;p.beginPath();p.moveTo(x,y);p.lineTo(X,Y);p.stroke()
}
function print(){
 return pic('osteria-rambling-rose',584,636,(g,w,h)=>{
  const r=rng(247189)
  g.fillStyle='#322d32';g.fillRect(0,0,w,h)
  for(let j=0;j<27500;j++){
   g.fillStyle=j%2?'#baa88325':'#06081049'
   g.fillRect(w*r(),h*r(),r.b(.4,3.7),r.b(.7,4.3))
  }
  const draw=(x,y,range,fn)=>{
   const s=[0],t=[0]
   if(x<range)s.push(w)
   if(w-x<range)s.push(-w)
   if(y<range)t.push(h)
   if(h-y<range)t.push(-h)
   for(let a of s)for(let b of t)fn(x+a,y+b)
  }
  const leaf=['#353831','#556041','#666941','#9d8852','#808959','#757f55','#474d38']
  for(let j=0;j<71;j++){
   const X=w*r(),Y=h*r(),angle=TAU*r(),turn=r.b(-.155,.156)
   let x=0,y=0
   for(let k=0;k<15;k++){
    const a=angle+k*turn,dx=15*cos(a),dy=15*sin(a)
    let u=(X+x+w)%w,v=(Y+y+h)%h
    const b=a+(k%2?1:-1)*r.b(.519,1.407),z=r.b(9,22),U=z*cos(b),V=z*sin(b)
    const c=r.pick(leaf),C=r.pick(leaf)
    draw(u,v,49,(x,y)=>{
     twig(g,'#211d27',x,y,x+dx,y+dy,3.7)
     twig(g,'#736842',x,y,x+dx,y+dy,1.441)
     paint(g,'#26212a',x+U,y+V,z+1.09,z*.384,b)
     paint(g,c,x+U,y+V,z,z*.313,b)
     paint(g,C,x+.921*U,y+.889*V,z*.781,z*.161,b)
     twig(g,'#362d28a8',x,y,x+U*1.901,y+V*1.901,1.28)
    })
    x+=dx;y+=dy
   }
  }
  const colors=[
   ['#704337','#a86750','#c59575','#efcab1','#f4d9be'],
   ['#662e39','#9c3b4a','#ce5961','#e18d8e','#f4b5aa'],
   ['#69523b','#a47d57','#d1ae7d','#f3dfa8','#ffeac0'],
   ['#552935','#792638','#9a3b54','#c45269','#db7a76']
  ]
  for(let j=0;j<74;j++){
   const x=(j%5+r.b(.079,.895))*w/5,y=(j/5|0)*h/15+r.b(9,39)
   const R=j<50?r.b(7,16):r.b(22,49),C=colors[j%4]
   draw(x,y,R*1.2,(u,v)=>paint(g,'#291d29bf',u+2,v+2,R,R*.965,.112))
   for(let i=0;i<26;i++){
    const a=1.978*i+.527*j,t=1-i/29,D=t*.72*R,W=t*.513*R,H=t*R*.334
    const c=r.pick([1,1,0,2]),d=r.pick([2,3,4]),u=D*cos(a),v=.927*D*sin(a)
    draw(x,y,R*1.18,(x,y)=>{
     paint(g,C[0],x+u,y+v,W,H,a+pi/2)
     paint(g,C[c],x+u-.78,y+v-1,W*.911,H*.794,a+pi*.513)
     paint(g,C[d],x+u*1.141,y+v*1.164,W*.667,H*.234,a+pi*.495)
    })
   }
   for(let i=0;i<8;i++){
    const U=r.b(-.144,.141)*R,V=r.b(-.151,.167)*R
    draw(x,y,16,(x,y)=>paint(g,i%3?'#b98a58':'#f6dca8',x+U,y+V,1.46,1.92,.189*i))
   }
  }
  for(let j=0;j<24000;j++){
   g.fillStyle=j%3?'#18142832':'#d9b28c2d'
   g.fillRect(r()*w,r()*h,r.b(.5,2.1),r.b(.5,2.5))
  }
 })
}
export function roses(q,l,x,y,z,w,h){
 const n=ceil(w/1.922),m=max(1,Math.round(h/1.921)),tile=print()
 for(let i=0;i<n;i++)for(let j=0;j<m;j++)
  q.front(x+((i+.5)/n-.5)*w,y+((j+.5)/m-.5)*h,z,w/n,h/m,0xfff9f5,M.SIGN,tile)
}
export const bottleGreen=0x324338,brass=0xb98943,oak=0x603321,mahogany=0x43221a
export function dado(q,w,l,wall=bottleGreen,floral=false){
 q.front(0,1.95,0,w,3.899,wall,M.MATTE)
 if(floral&&l)roses(q,l,0,2.403,.007,w,2.903)
 q.box(0,.459,.027,w,.933,.054,oak,M.PLANK)
 q.box(0,.968,.038,w,.123,.082,mahogany,M.PLANK)
 q.box(0,3.731,.034,w,.342,.077,mahogany,M.PLANK)
 if(!l)return
 for(let [y,h,d] of [[.092,.179,.088],[.954,.033,.102],[1.036,.021,.131],[3.519,.119,.076],[3.627,.066,.11],[3.804,.179,.177],[3.879,.04,.228]])
  q.box(0,y,d/2,w,h,d,y===1.036?brass:y>3.6?oak:mahogany,y===1.036?M.METAL:M.PLANK)
 const n=ceil(w/.687)
 for(let j=0;j<n;j++){
  let a=q.sub(w*((j+.5)/n-.5),.057)
  for(let s of [-1,1]){
   a.box((w/n-.079)*s*.5,.513,.004,.037,.657,.029,mahogany,M.PLANK)
   a.box(0,.511+s*.318,.004,w/n-.119,.034,.029,mahogany,M.PLANK)
  }
 }
}
// Monochrome miniature engravings alternate with sepia photographs
// of the cast, in a mixture of square, oval and portrait frames.
function album(i,w,h){
 return pic('osteria-album-'+i,w,h,(g,W,H)=>{
  const r=rng(247019+i)
  const ink='#342420',light='#d2b589',gray='#826346'
  g.fillStyle=light;g.fillRect(0,0,W,H)
  if(i%6===3){
   // Hand-inked contours, vine stakes and a long row of cypresses
   // along the ridge of an imagined Tuscan valley.
   const hill=(j,x)=>H*(.29+j*.073+.098*sin(x/W*4.86-j*1.14+i))
   for(let t=0;t<6;t++){
    const y=H*(.08+t*.04)
    twig(g,'#ca9e76',W*.031,y,W*.967,y+(r()-.5)*3,r.b(.048,.893))
   }
   for(let j=0;j<11;j++){
    for(let k=0;k<W;k++){
     let y=hill(j,k)
     twig(g,['#957157',light,'#a77a4e','#6c5243'][j%4],k,y,k,H,1.5)
     twig(g,ink,k,y,k+1,hill(j,k+1),r.b(.58,1.326))
     if(k%(3+j%2)===0)twig(g,'#312520aa',k,y,k+(j%2?1:-1)*(j+2),y+21,.83)
    }
    if(j===2||j===6){
     for(let a=0;a<13;a++){
      const x=W*(a*.036+(j===2?.142:.581)),y=hill(j,x),h=H*r.b(.079,.228)
      paint(g,ink,x,y-h*.383,.018*W,h*.537,-.025)
      twig(g,ink,x,y-h,x,y+3,1.3)
     }
    }
    if(j===3){
     for(let k=0;k<3;k++){
      const x=(.523+.056*k)*W,y=hill(j,x)-(.08+k%2*.132)*H
      g.fillStyle=light;g.fillRect(x,y,W*.056,H*.152)
      twig(g,ink,x,y,x,y+H*.132,1.54)
      twig(g,ink,x-2,y,x+W*.069,y,2.5)
      for(let a=0;a<2;a++)twig(g,ink,x+W*.021,y+4+a*5,x+W*.021,y+7+a*5,2)
     }
    }
   }
  }else if(i%3===0){
   for(let j=5;j>=0;j--){
    let x=W*(.5-.61/(j+1)),y=H*(.439-.231/(j+1)),w=W*.524/(j+1),h=H*.57/(j+1)
    g.fillStyle=j%2?'#c4a26d':gray
    g.fillRect(x,y,w,h)
    g.fillStyle=ink
    for(let a=0;a<4;a++)for(let b=0;b<3;b++)g.fillRect(x+w*(.073+.246*a),y+h*(.043+.303*b),w*.101,h*.216)
    twig(g,ink,x,y,x+w,y,3)
    twig(g,ink,x,y+h*.644,x+w,y+h*.644,4)
   }
   for(let k=0;k<8;k++){
    const x=W*r.b(.44,.92),y=H*r.b(.49,.782)
    twig(g,ink,x,y,x-1,y-23,2.7)
    for(let j=0;j<80;j++)paint(g,r.pick([ink,gray,'#674328']),x+r.b(-21,19),y+r.b(-39,-23),2.7,2.13,.365*j)
   }
  }else{
   studioPrint(g,W,H,i,1+(i*3+1)%4)
  }
  for(let j=0;j<2003;j++){
   g.fillStyle=j%3?'#291e1336':'#eac9953d'
   g.fillRect(r()*w,r()*h,r.b(.17,2.131),r.b(.21,1.27))
  }
  g.strokeStyle='#efd9ad';g.lineWidth=5;g.strokeRect(0,0,w,h)
 })
}
export function framed(q,l,x,y,w,h,i){
 const v=q.sub(x,.016,0,y),rim=[brass,mahogany,0x927349,0xa47338][i%4]
 const oval=i%5===3
 if(!l)return
 if(oval){
  v.disk(0,0,.049,w*.547,h*.531,brass,M.METAL,27)
  const tile=album(i,122,141)
  const n=33,uv=(u,v)=>[tile[0]+(tile[2]-tile[0])*u,tile[1]+(tile[3]-tile[1])*v]
  const p=j=>[.5+.5*cos(TAU*j/n),.5+.5*sin(TAU*j/n)]
  for(let j=0;j<n;j++){
   let [u,t]=p(j),[U,T]=p(j+1)
   v.b.tri(v.p(0,0,.056),v.p((u-.5)*w,(t-.5)*h,.056),v.p((U-.5)*w,(T-.5)*h,.056),0xffffff,M.SIGN,[-v.v,0,v.u],[...uv(.5,.5),...uv(u,t),...uv(U,T)])
  }
  return
 }
 v.box(0,0,.024,w,h,.042,0xebd7ac,M.MATTE)
 v.front(0,0,.047,w*.753,h*.756,0xf9ecd8,M.SIGN,album(i,179,max(118,min(202,Math.round(179*h/w)))))
 for(let s of [-1,1])for(let [t,c,d]of [[.046,rim,.067],[.085,brass,.061]]){
  let edge=t===.046?.039:.009
  v.box((w-t)*.5*s,0,d*.5,edge,h-t+edge,d,c,M.METAL)
  v.box(0,(h-t)*s*.5,d*.5,w-t+edge,edge,d,c,M.METAL)
 }
}
