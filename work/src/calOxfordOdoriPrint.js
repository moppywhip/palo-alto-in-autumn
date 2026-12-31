// Original ink drawing for the wave wall and separate illustrations
// for the three shop window posters. No photo textures are packed.
import {pic,textFit} from './atlas.js'
import {pi,rng,cos,sin} from './palette.js'
function ellipse(g,x,y,w,h,c,theta=0){
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,theta,0,pi*2);g.fill()
}
function line(g,pts,c,width=1,fill=false){
 g.beginPath();g.moveTo(...pts[0]);for(let p of pts.slice(1))g.lineTo(...p)
 if(fill){g.fillStyle=c;g.fill()}
 else{g.strokeStyle=c;g.lineWidth=width;g.stroke()}
}
export function wave(){
 return pic('Odori • west wind',1216,288,(g,w,h)=>{
  const r=rng(14861),foam='#f6efcf',deep='#19365b',blue='#416c91'
  g.fillStyle='#e6d3a9';g.fillRect(0,0,w,h)
  ellipse(g,947,91,58,58,'#c86b46')
  for(let i=0;i<64;i++){
   const x=r.b(0,w),y=r.b(8,183)
   ellipse(g,x,y,r.b(4,161),r.b(.5,2.6),i%4?'#ecdeb9':'#efdbae')
  }
  line(g,[[405,192],[537,144],[593,155],[635,132],[712,139],[799,97],[834,117],
   [859,114],[904,154],[1039,142],[1117,170],[w,160],[w,h],[421,h]],'#70889b',1,true)
  line(g,[[783,105],[799,97],[832,116],[817,112],[811,116],[798,107],[784,113]],foam,1,true)
  g.fillStyle='#517c96';g.fillRect(0,167,w,h-167)
  for(let j=0;j<6;j++){
   const pts=[]
   for(let x=0;x<=w;x+=8)pts.push([x,172+j*14+5.6*sin(x*.023+j*.257)+2.5*sin(x*.063+j*.024)])
   line(g,pts,j%2?blue:foam,3)
  }
  function curl(x,y,s){
   g.save();g.translate(x,y);g.scale(s,s)
   for(let k=11;k>=0;k--){
    const t=k/11,u=1-t,p=[]
    for(let j=-3;j<=24;j++){
     const a=j/24
     p.push([-85+246*a-12*u*a,178+65*u-(t*126+14)*(a*a*(3-2*a))+7*sin(8*a)])
    }
    for(let j=0;j<=61;j++){
     const a=pi*(1.037+1.531*j/61),b=107+13*t-k*j*.007
     p.push([268+cos(a)*b+99*(1-t)*j/61,105+b*.8*sin(a)+u*119])
    }
    p.push([521,295],[521,389],[-177,389])
    line(g,p,[deep,'#294c76',blue,'#7299a5'][k%4],1,true)
    line(g,p,foam,k===11?6:1.8)
   }
   for(let i=0;i<86;i++){
    const a=pi*r.b(1.092,2.319),b=r.b(109,145)
    const x=270+cos(a)*b,y=105+.8*b*sin(a)
    ellipse(g,x,y,r.b(2,13),r.b(1,3),foam,a+.883)
   }
   for(let i=0;i<54;i++)ellipse(g,r.b(165,406),r.b(-24,33),r.b(.6,2.9),r.b(.6,2.9),foam)
   g.restore()
  }
  curl(10,37,1.024);curl(465,105,.764);curl(933,139,.62)
  for(let i=0;i<16;i++){
   const pts=[]
   for(let x=0;x<=w;x+=8)pts.push([x,245+i*4-16*sin(x*.008+i*.077)-10*cos(x*.018+i*.039)])
   line(g,[...pts,[w,h+52],[0,h+52]],i%3===0?'#5a94ab':deep,1,true)
   line(g,pts,i%3?blue:foam,i%4?1.3:3)
  }
 })
}
function nigiri(g,x,y,s,i){
 const fish=['#bd412e','#dd7857','#dab889','#b44e4d','#de9850','#d6673b']
 const seaweed='#283336'
 g.save();g.translate(x,y);g.scale(s,s);g.rotate(i%2?.11:-.16)
 ellipse(g,1,7,27,10,'#8c6c4c')
 ellipse(g,0,3,24,11,'#efe1bd')
 ellipse(g,0,1,23,10,'#fffae4')
 ellipse(g,0,-5,30,11,fish[i%6])
 for(let j=-2;j<=2;j++)ellipse(g,j*9,-5,1.17,8.9,'#fcbe98',-.308)
 if(i%3===1)g.fillStyle=seaweed,g.fillRect(-4,-15,8,27)
 g.restore()
}
export const plates=mode=>pic('Odori window plate '+mode,mode===2?142:286,mode===0?179:216,(g,w,h)=>{
 const set=mode===0
 g.fillStyle=set?'#f9f1d8':'#342628';g.fillRect(0,0,w,h)
 if(set){
  textFit(g,'NIGIRI  •  SASHIMI  •  ROLLS',w/2,21,w-26,17,'Serif',628,'#a62b28',4)
  for(let i=0;i<3;i++)for(let j=0;j<4;j++){
   const x=39+69*j,y=48+i*46
   nigiri(g,x,y,.791,4*i+j)
   for(let k=0;k<5;k++){g.fillStyle='#76544d';g.fillRect(x-13+k*5,y+18,4,2)}
  }
 }else{
  ellipse(g,w*.5,h*.54,w*.511,h*.561,'#161b22')
  for(let i=0;i<10;i++)ellipse(g,w*.316+i*w*.061,61,24,36,'#647238',-.82+.176*i)
  for(let i=0;i<7;i++)nigiri(g,mode===2?81-27*sin(i*2):71+i*26,47+i*23,mode===2?1.611:2.117,7-i)
 }
})
