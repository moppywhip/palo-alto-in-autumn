// Small original drawings for the matted prints in the dining rooms.
// Keep variation in the subjects as well as the frame dimensions.
import {pic} from './atlas.js'
import {pi,rng,cos,sin} from './palette.js'
function paper(g){
 const fill=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 const disc=(c,x,y,w,h=w,a=0)=>{
  g.fillStyle=c
  g.beginPath()
  g.ellipse(x,y,w,h,a,0,pi*2)
  g.fill()
 }
 const path=(c,...a)=>{
  g.fillStyle=c
  g.beginPath()
  for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1])
  g.closePath()
  g.fill()
 }
 return {disc,fill,path}
}
export function island(index){
 return pic('800 sea '+index,178,132,(p,w,h)=>{
  const R=rng(6823+index*17),{disc,fill,path}=paper(p)
  const light='#e8e5d9',ink='#252827',silver='#a6a79c',mid='#6c716c'
  const y=R.b(47,83)
  if(index%2){p.translate(w,0);p.scale(-1,1)}
  fill('#cfd2ce',0,0,w,h)
  disc(light,R.b(22,w-.24*w),28,14)
  for(let i=0;i<5;i++){
   let u=R.b(-20,180),v=R.b(6,37)
   for(let j=0;j<14;j++)disc('#ebece4',u+R.b(-18,18),v+R.b(-2,2),R.b(4,15),R.b(1,3))
  }
  for(let i=0;i<4;i++){
   let u=R.b(-10,182)
   path(i%2?silver:mid,u-64,y,u-34,y-6,u-17,y-5,u,y-R.b(9,25),u+51,y)
  }
  fill(index%3===0?ink:mid,0,y,w,135-y)
  for(let j=0;j<230;j++){
   const u=R.b(0,w),v=R.b(y,h)
   fill(R.pick([silver,ink,mid,light]),u,v,R.b(2,15),R.b(.4,1.2))
  }
  if(index%3===0){
   const x=56,y0=y+25
   path(ink,-4,y0+3,28,y0-6,47,y0-9,89,y0+8,117,h,-4,h)
   path(light,x-14,y0,x-7,26,x+6,26,x+12,y0)
   path(mid,x-2,29,x+6,26,x+12,y0,x+3,y0)
   fill(ink,x-12,23,24,5);fill(ink,x-8,10,16,13)
   fill(light,x-5,12,6,9);path(ink,x-12,11,x,3,x+13,11)
   for(let i=0;i<3;i++)fill(ink,x-5,38+i*17,3,6)
  }else if(index%3===1){
   path(ink,-5,h,0,y-11,73,y-7,107,y+29,146,h)
   for(let j=0;j<18;j++){
    let x=R.b(-21,75),k=y+j*3-12,t=R.b(19,41)
    fill(light,x,k-t,28,t)
    disc(light,x+14,k-t,14,11)
    path(mid,x+19,k-t-10,x+28,k-t-2,x+28,k,x+18,k)
    fill(ink,x+3,k-13,6,13);disc(ink,x+6,k-13,3)
    fill(mid,x+11,k-19,4,6)
   }
  }
  const x=R.b(116,153)
  fill(ink,x,y-34,1.5,57)
  path(light,x-2,y-31,x-23,y+11,x-2,y+12)
  path(light,x+4,y-20,x+4,y+11,x+16,y+12)
  path(ink,x-28,y+14,x+20,y+14,x+13,y+21,x-16,y+21)
  fill(light,x-23,y+16,39,1)
  for(let i=0;i<1600;i++)fill(i%2?'#ffffff24':'#15151033',R.b(0,w),R.b(0,h),.76,.74)
 })
}

export function fieldPrint(index){
 return pic('Alley landscape '+index,171,129,(g,w,h)=>{
  const r=rng(361+index*11),{fill,path,disc}=paper(g)
  const c=['#b25f45','#e19944','#bd4c21','#995e2e','#be6d3c','#976836']
  const blue=['#3e6867','#385e70','#395063','#47503a','#252e38','#297280']
  let y=r.b(32,69),hue=Math.abs(index)%6
  if(index%2===1){g.translate(w,0);g.scale(-1,1)}
  const sky=g.createLinearGradient(0,0,0,y+9)
  sky.addColorStop(0,blue[hue]);sky.addColorStop(1,index%3?'#e9bc76':'#bebcc0')
  fill(sky,0,0,w,h)
  disc('#ffed98',r.b(29,137),y-19,r.b(7,20))
  for(let j=0;j<6;j++){
   let k=r.b(13,150)
   let v=y+j*9
   path(j<2?blue[(hue+3*j)%6]:c[(hue+j)%6],-1,v,k-39,v-2,k,v-13,k+17,v-11,174,v-2,175,131,-2,131)
  }
  const a=r.b(56,140)
  for(let i=0;i<20;i++){
   let k=a+i*19-175
   path(i%2?'#ebaa4a':'#413520',a+i*2-19,y+28,k,131,k+9,131)
  }
  for(let j=0;j<10;j++){
   let u=r.b(3,168),v=y+r.b(16,27),s=r.b(5,27)
   fill('#453024',u,v-s,2,s)
   disc(blue[hue],u,v-s,s*.214,s*.95)
   disc('#83802e',u-1.5,v-s-2,s*.128,s*.81)
  }
  const x=a-52
  fill('#e8d3a3',x,y+9,31,19)
  fill(blue[hue],x+23,y+9,8,19)
  path(c[hue],x-3,y+10,x+3,y+2,x+27,y+2,x+35,y+10)
  for(let j=0;j<3;j++)fill('#573627',x+4+7*j,y+14,4,5+9*(j%2))
  for(let j=0;j<850;j++){
   let u=r.b(0,w),v=r.b(y,131)
   fill(j%2?'#ffffff29':'#371c1544',u,v,r.b(2,5),r.b(.5,1.4))
  }
 })
}
