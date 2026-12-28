// Small landscape prints and wall graphics in the local shops. Their paper
// coordinates stay with the frame, even in reflections and distant meshes.
import {pic} from './atlas.js'
import {rng,pi,sin,cos,abs} from './palette.js'

const colors=[
 ['#efe1bc','#f6d7b7','#ca6750','#d68552','#b75146','#693e42','#2a4341','#233435'],
 ['#619aaa','#efd4a5','#fff3c1','#b56e42','#957450','#325453','#254344','#1b302b'],
 ['#c4bfad','#fbdfa1','#f89659','#ad8158','#bf6040','#914330','#493939','#36372b'],
 ['#455883','#f1ae80','#fcdeab','#a37087','#854e5f','#484660','#273352','#182538'],
 ['#77a6b7','#dae0cc','#fff1be','#82999d','#567184','#2c586e','#143644','#192a36'],
 ['#c08b61','#eed3b2','#f6b338','#6e7e6b','#294541','#264540','#1c3838','#17352f'],
 ['#f6dfb4','#d4cbaa','#ba463b','#9a8769','#656c57','#365148','#283b37','#2a322a'],
 ['#7d9aae','#f2c9ad','#ffe2a2','#ad868f','#886777','#604656','#31354c','#141d28']
]
export function printView(i,style='paper'){
 const tall=style==='tall',peaks=style==='peak',mural=style==='sky',strip=style==='strip'
 const w=tall?166:strip?423:peaks?424:mural?512:224,h=tall?214:strip?91:peaks?246:mural?187:121
 return pic('woodcut-'+style+'-'+i,w,h,(ctx,W,H)=>{
  const r=rng(517+i*3+style.length),c=colors[i%colors.length]
  const fill=(x,y,w,h,ink)=>{ctx.fillStyle=ink;ctx.fillRect(x,y,w,h)}
  const dot=(x,y,a,b,ink)=>{
   ctx.fillStyle=ink;ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,2*pi);ctx.fill()
  }
  const poly=(p,ink)=>{
   ctx.beginPath();for(let [x,y]of p)ctx.lineTo(x,y);ctx.closePath()
   ctx.fillStyle=ink;ctx.fill()
  }
  let grad=ctx.createLinearGradient(0,0,0,H*.631)
  grad.addColorStop(0,c[0]);grad.addColorStop(1,c[1]);fill(0,0,W,H,grad)
  const suns=W*r.b(.202,.798),sy=H*r.b(.185,.369),sr=H*(mural?.154:.107)
  dot(suns,sy,sr,sr,c[2])
  for(let j=0;j<11;j++){
   const x=r()*W,y=r.b(.03,.451)*H
   dot(x,y,r.b(.027,.164)*W,r.b(.003,.016)*H,'#fff8d63e')
  }
  const slope=peaks||strip?1:.32
  for(let row=0;row<4;row++){
   let z=r.b(1,4),A=[]
   for(let x=0;x<=W+3;x+=3){
    const u=x/W
    let y=.396+.119*row+.091*cos(6*u+z*5)+.046*sin(u*11.2+z)
    y-=slope*abs(.124*sin(15*u+z)+.064*cos(26*u+z))*(row===0?1.25:.56)
    A.push([x,(y+r.b(-.012,.012)*slope)*H])
   }
   poly([[0,H],...A,[W,H]],c[row+3])
   if(!row&&(peaks||strip))for(let j=1;j<A.length;j++){
    const [x,y]=A[j]
    if(y<.326*H)poly([A[j-1],A[j],[x-6,y+r.b(.016,.116)*H]],'#f6e5c9')
   }
  }
  if(mural){
   for(let j=0;j<5;j++){
    const x=W*r.b(.074,.93),y=H*r.b(.39,.55),q=r.b(1,2.5)
    fill(x-2*q,y,4*q,H-y,c[5])
    for(let s of [-1,1])for(let a=0;a<4;a++){
     let u=x+cos(.67*a)*18*s*q,v=y+sin(.67*a-1.3)*13*q
     poly([[x,y-1],[x+s*6*q,y-6*q],[u,v],[x+s*6*q,y],[x,y+4]],c[6])
    }
   }
  }else{
   if(!strip&&!peaks){
    const len=H*r.b(.027,.148),x=r.b(-.3,.12)*W
    dot(x+W*.387,.798*H,W*.65,len,c[1])
    for(let j=0;j<18;j++)fill(r()*W,H*.781+len*r.b(-.63,.931),r.b(.001,.161)*W,H*.008,c[3])
   }
   for(let k=0;k<3;k++){
    const side=r()>.5?-1:1,x=side===1?r()*.27*W:W*(1-r()*.254),a=H*r.b(.29,.782)
    const p=(j,t)=>[x+t*a,H-a+j*a]
    poly([p(0,0),p(1,-.027),p(1,.023)],c[7])
    for(let j=0;j<16;j++){
     let s=j*.045,d=(.04+s*.226)*r.b(.7,1.17)
     poly([p(s-.026,0),p(s+.147,-d),p(s+.081,0),p(s+.14,d*.91)],c[7])
    }
   }
   poly([[0,H*.78],[W*.34,H*.91],[W*.541,H*.94],[W,.82*H],[W,H],[0,H]],c[7])
  }
  for(let k=0;k<W*H/17;k++)fill(r()*W,r()*H,1,1.45,r()>.52?'#fff9d419':'#301a1331')
 })
}
