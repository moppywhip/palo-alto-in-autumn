// Six original sports tableaux for the overhead screens. A repeated
// game can be seen from opposite sides of the same table. No footage.
import {M,pi,TAU,rng} from './palette.js'
import {pic,textFit} from './atlas.js'
const red='#c52831',white='#fffdee',orange='#ff7229',gold='#ffc12c',blue='#214890',night='#101929',teal='#0b899a'
function broadcast(game){
 return pic('412 game '+game,256,144,(g,w,h)=>{
  let random=rng(41223+game)
  const rect=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)}
  const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
  const path=(pairs,c,d=0)=>{
   g.beginPath();g.moveTo(...pairs[0])
   for(let v of pairs.slice(1))g.lineTo(...v)
   if(!d){g.fillStyle=c;g.fill()}else{g.strokeStyle=c;g.lineWidth=d;g.stroke()}
  }
  const line=(u,v,x,y,c,d=1)=>path([[u,v],[x,y]],c,d)
  function circle(x,y,r,c,d){
   g.lineWidth=d;g.strokeStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke()
  }
  function player(x,y,c,shorts,z=1,angle=1,helmet=false){
   const skin=random.pick(['#7c3826','#b56950','#683929','#f3b578','#ab6d4b'])
   g.save();g.translate(x,y);g.scale(z*angle,z)
   line(-5,-.4,5,1,'#19283564',2.8)
   const k=random.b(-1.6,1.6)
   for(let s of [-1,1]){
    line(s*1.8,-6.4,k+3.4*s,-.6,shorts,2.1)
    line(k+3.4*s,-.64,k+3.4*s+1.8,-.57,white,1.1)
   }
   path([[-3,-11],[3,-11.5],[2,-5.4],[-2.25,-5.5]],c)
   line(-2,-5.9,2.5,-5.9,shorts,2.5)
   for(let s of [-1,1]){
    const v=random.b(-12,-5)
    line(2*s,-10.3,s*4.4,v,c,2.4)
    line(s*4.4,v,s*5.5+1,v-1.6,skin,1.7)
   }
   dot(.56,-12.64,2,skin)
   dot(.26,-13.3,helmet?2.59:1.68,helmet?shorts:'#302826')
   rect(-.7,-10.3,1.29,2.83,c===white?shorts:white)
   g.restore()
  }
  function grandstand(y){
   rect(0,0,w,y,night)
   for(let i=0;i<557;i++)rect(w*random(),random()*y,random.b(1.3,3.1),random.b(1.32,3.78),random.pick([teal,red,blue,white,'#5b5163','#383443','#292643',gold]))
   for(let j=0;j<11;j++)rect(26*j,y-4,25,5,random.pick([teal,blue,'#18476b','#7b2051']))
  }
  let home,away,points,label
  if(game===0||game===4){
   const shift=game===0?0:34
   home=game===0?red:blue;away=game===0?gold:teal
   label=game===0?'3RD    8:11':'2ND    6:22';points=game===0?[17,14]:[7,10]
   rect(0,0,w,h,'#518837')
   let lane=x=>[x-14,x*1.337-62]
   for(let j=0;j<=8;j++){
    let [x,u]=lane(33*j-shift)
    if(j%2===0)path([[x,20],[x+33,20],[u+44,h],[u,h]],'#448037')
    line(x,20,u,h,white,j%2===0?1.3:.74)
    for(let i=1;i<=4;i++)for(let z of [.39,.64]){
     let v=(x+33*i/5)*(1-z)+(u+44*i/5)*z
     line(v,19+124*z,v,23+124*z,white,.7)
    }
    if(j%2===0)textFit(g,String(50-10*Math.abs(j/2-2)),x*.3+u*.7,112,22,12,'Narrow',800,white,5)
   }
   line(126,20,103,h,'#1c4ce4',1.81);line(180,20,185,h,'#edc039',1.95)
   grandstand(19)
   for(let side of [-1,1]){
    const list=side>0?[[145,40],[126,63],[129,69],[124,81],[123,91],[159,64],[163,85],[194,103],[212,47],[138,109],[224,86]]:[[79,41],[108,60],[107,67],[105,74],[103,81],[101,89],[83,77],[61,73],[82,103],[88,63],[96,114]]
    for(let [x,y]of list)player(x+(game===4?random.b(-12,8):0),y,side<0?home:white,side<0?white:away,.41+y/216,-side,true)
   }
  }else if(game===1){
   home=blue;away=red;points=[74,68];label='4TH   9:03'
   rect(0,0,w,h,'#d2a369')
   for(let i=0;i<255;i++)rect(random()*w-5,random()*h,random.b(16,52),2.23,random.pick(['#eead765a','#ffda9170','#aa602236']))
   path([[130,49],[256,49],[256,101],[148,100]],'#24558f')
   circle(129,74,25,white,1.9);circle(209,71,85,white,1.75)
   line(0,26,256,26,blue,3);line(18,26,1,144,white,2)
   for(let i=0;i<9;i++)player(47+(i%4)*43+random()*21,44+9*i,i%2?white:red,i%2?blue:red,1.1+i*.056,i<6?1:-1)
   line(246,26,224,36,night,4)
   rect(218,21,4,27,'#deeaff')
   rect(208,38,14,3,orange)
   for(let i=0;i<6;i++)line(209+1.7*i,40,211+i*1.6,50,'#eee3d8',1)
   dot(169,24,4,orange)
   grandstand(22)
  }else if(game===2){
   home=teal;away=blue;points=[2,1];label='2ND    83:11'
   rect(0,0,w,h,'#428f38')
   for(let j=-1;j<=4;j++)path([[j*56,0],[j*56+28,0],[j*71+5,144],[j*71-32,144]],'#549e46')
   path([[249,29],[162,29],[143,112],[257,112]],white,1.8)
   circle(163,68,26,white,1.4)
   path([[235,41],[252,39],[252,80],[225,83],[235,41]],white,2)
   for(let j=0;j<=6;j++)line(235-j*1.6,42+j*6.7,251,40+j*6.7,white,.55)
   player(218,74,orange,blue,.91,-1)
   for(let i=0;i<14;i++)player(22+(i%4)*47+random()*17,28+i*6,i%2?teal:white,i%2?white:blue,.462+i*.046,i%2?1:-1)
   dot(144,73,2.837,white)
   grandstand(17)
  }else if(game===3){
   home=orange;away=blue;points=[4,6];label='TOP  7'
   rect(0,0,w,h,'#37723d')
   for(let i=0;i<5;i++)path([[60*i,0],[60*i+36,0],[30*i+78,144],[30*i+61,144]],'#468745')
   path([[126,130],[28,77],[128,31],[227,77]],'#b7754f')
   path([[126,119],[54,77],[128,41],[201,77]],'#47803a')
   line(-4,55,126,128,white,1.7);line(126,128,262,54,white,1.7)
   for(let [x,y]of [[43,80],[128,38],[212,80],[126,124]])rect(x-2,y-1,5,3,white)
   dot(128,82,11,'#bf805c')
   for(let [x,y]of [[47,75],[89,46],[152,43],[202,81],[134,30],[131,83]])player(x,y,white,blue,.5+.005*y)
   player(144,127,orange,night,1.198,-1,true)
   player(122,124,blue,night,1.12,-1,true)
   line(137,115,148,104,'#f2dcb8',2.5)
   grandstand(16)
  }else{
   home=red;away=blue;points=[1,1];label='2ND   10:54'
   rect(0,0,w,h,'#d0deed')
   circle(132,78,33,red,1.2);dot(132,78,5,red)
   line(125,10,142,h,red,2);line(58,10,71,h,blue,3);line(190,10,210,h,blue,3)
   for(let i=0;i<10;i++){
    let x=(i%4)*52+42+random()*20,y=36+i*8
    player(x,y,i%2?red:white,i%2?night:blue,.971)
    line(x+3,y-8,x+8,y+3,night,1.28);line(x+8,y+3,x+14,y+2,'#483d3a',1.8)
   }
   dot(117,93,2.2,night)
   grandstand(22)
  }
  rect(6,6,27,11,night);textFit(g,'LIVE',19.5,11.6,21,7,'Sans',700,white,5)
  rect(226,6,24,11,blue);textFit(g,'HD',238,11.3,19,7,'Narrow',700,white,3)
  rect(0,h-16,w,16,night)
  for(let [i,c]of [home,away].entries()){
   const x=48+i*47
   rect(x,h-16,45,16,c);rect(x+25,h-16,20,16,'#18212e')
   textFit(g,i?'AWAY':'HOME',x+12,h-8,21,7,'Narrow',700,white,1)
   textFit(g,String(points[i]),x+35,h-8,16,9,'Narrow',800,white,2)
  }
  textFit(g,label,170,h-8,50,7,'Narrow',640,white,3)
  rect(0,h-1,w,1,teal)
 })
}
const barScreens=[
 [4.766,5.118,2.531,pi/2,1.311,4],
 ...[3.022,5.177,7.326,9.557,11.803,14.268].map((d,i)=>[-4.869,d,2.492,-pi/2,1.437,[1,0,2,3,0,5][i]]),
 [4.781,11.899,2.538,pi/2,1.269,0],
 ...[2.861,5.826,8.664,11.516,14.431].map((d,i)=>[1.236,d,2.47,pi/2,1.544,[2,4,1,5,0][i]]),
 [.148,17.373,2.137,0,2.116,0]
]
const courtScreens=[
 [-2.813,30.882,2.329,0,1.367,1],
 [-8.614,30.724,2.414,.112,1.189,0],
 [-10.64,30.759,2.456,0,1.413,1],
 [-12.617,30.726,2.421,-.153,1.169,3],
 [-15.573,30.862,2.388,.068,1.337,2],
 [-18.144,30.79,2.242,-.277,1.566,4],
 [.033,32.005,2.443,-pi/2,1.351,0]
]
export const screenCount=barScreens.length+courtScreens.length
export function screens(f,l,rear=false){
 for(let [u,d,y,a,w,game]of rear?courtScreens:barScreens){
  const t=f.sub(u,-d,a,y),h=w*.5625
  t.box(0,0,-.137,.278,.237,.24,0x4b403a,M.METAL)
  t.box(0,.007,-.058,w+.052,h+.057,.116,0x161c20,M.MATTE)
  t.front(0,0,.003,w,h,0xe7f2ff,M.LIT,broadcast(game))
  if(!l)continue
  t.box(.004,-h*.5-.011,-.002,.148,.018,.013,0x565159,M.CHROME)
  t.disk(w*.5-.045,-h*.5-.01,.008,.005,.005,0x2aedc8,M.GLOW,5)
  if(l===2){
   t.box(0,h*.5+.022,-.019,w+.036,.006,.058,0x51484e,M.METAL)
   t.pipe([-.087,.012,-.119],[-.093,-.144,-.229],.019,0x282729,M.METAL,.012,5)
  }
 }
}
