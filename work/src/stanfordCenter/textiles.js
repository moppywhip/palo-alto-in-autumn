import {pic} from '../atlas.js'
import {M,pi,rng,sin,cos} from '../palette.js'

const colors=['#f8f5ed','#d1c0a4','#63706d','#53585a','#758a9a','#c78f62']
function arrangement(c,x,y,w,t){
 // Draw small isometric projections of the same seat and arm modules
 // used on the floor. Depth sort boxes within each illustrated room.
 const rows=[['...','aSSa'],['aSSSa','.L...'],['aSSS','...S','...a'],['aSSSa','.L.L.']][t]
 const list=[]
 function box(i,j,k,W,D,H,base){
  const point=(a,b,h)=>[x+w*.816*(a-b),y+w*(.39*(a+b)-h)]
  const block=(c1,...p)=>{
   c.beginPath();c.moveTo(...p[0]);for(let v of p.slice(1))c.lineTo(...v)
   c.closePath();c.fillStyle=c1;c.fill();c.strokeStyle='#796952';c.lineWidth=.79;c.stroke()
  }
  const [u,v]=[i+W,j+D],A=point(i,v,k+H),B=point(u,v,k+H),C=point(u,j,k+H)
  block('#a89b83',C,B,point(u,v,k),point(u,j,k))
  block('#d2c5ad',A,B,point(u,v,k),point(i,v,k))
  block(base,A,point(i,j,k+H),C,B)
 }
 for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++){
  const a=rows[j][i]
  if(a==='.')continue
  list.push([i,j,a])
 }
 for(let [i,j,a]of list.sort((a,b)=>a[0]+a[1]-b[0]-b[1])){
  if(a==='a')box(i===0?.747:i,j,0,i===0?.253:rows[j]==='...a'?1:.24,rows[j]==='...a'?.236:1,.83,colors[1])
  else{
   box(i,j,0,1,1,.36,colors[1])
   if(a==='S')box(i,j,.36,1,.218,.636,colors[0])
   box(i,j+(a==='S'?.218:0),.36,1,a==='S'?.782:1,.197,colors[0])
  }
 }
}
function sofaPrint(n){
 return pic('sofa projection '+n,536,268,(c,w,h)=>{
  c.fillStyle=n?'#00575b':'#ece9df';c.fillRect(0,0,w,h)
  c.fillStyle=n?'#fcfdf0':'#194747';c.font='bold 19px Sans';c.textAlign='center'
  c.fillText(n?'SACTIONALS':'SEATS   +   SIDES',w*.5,37)
  if(n)for(let i=0;i<4;i++)arrangement(c,53+129*i,102-(i===0?27:0),28,i)
  else{
   arrangement(c,87,65,48,1);arrangement(c,354,72,45,2)
  }
  for(let i=0;i<12;i++){
   c.fillStyle=colors[(i+2*n)%6];c.fillRect(36+i*39,228,32,17)
  }
 })
}
function cotton(n){
 return pic('botanical study '+n,237,314,(g,w,h)=>{
  const r=rng(231.462+n)
  g.fillStyle=['#ac9f8e','#6e7367','#aca395','#727870'][n%4]
  g.fillRect(0,0,w,h)
  function line(x,y,X,Y,s){
   g.lineWidth=s;g.strokeStyle='#413a2a';g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
  }
  function dot(x,y,a,b,t,c){
   g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,t,0,pi*2);g.fill()
  }
  let a=-.7+r(),x=102+42*r(),y=h
  for(let i=0;i<7;i++){
   const X=x+18*sin(a),Y=y-37*cos(a)
   line(x,y,X,Y,3.5-.312*i)
   const s=i%2?-1:1
   let U=X+s*(24+r()*39),V=Y-12-r()*19
   line(X,Y,U,V,1.87)
   dot(U-7*s,V,17,8,-s*.41,'#5c4435')
   if(i===1||i===4)dot(U,V-7,31,8,-s*.65,'#535144')
   else for(let k=0;k<4;k++)dot(U+cos(k*P)*9,V+sin(k*P)*9-11,11+3*r(),14+2*r(),r(),['#e2d4bd','#d7c6a8','#fff6e8','#f1e5d3'][k])
   x=X;y=Y;a=(107-X)*.01+r()*.531-.216
  }
  g.globalAlpha=.174
  for(let i=0;i<2500;i++)dot(r()*w,r()*h,r()*.723,r()*.91,0,i%2?'#fffae8':'#493626')
 })
}
const P=.5*pi
export function illustration(p,l,w,d,[i,top,bottom]){
 const y=(top+bottom)/2,h=top-bottom,trim=i<0?0x714e2f:0x314747
 p.box(0,y,0,w,h,d,trim,M.METAL)
 p.front(0,y,d*.5+.002,w-.041,h-.041,0xf3e9da,M.MATTE)
 if(l)p.front(0,y,d*.5+.004,w-.159,h-.149,0xffffff,M.SIGN,i<0?cotton(-1-i):sofaPrint(i))
}
