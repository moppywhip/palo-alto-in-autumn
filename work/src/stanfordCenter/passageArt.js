// Original five-part Parisian street for the mural wall of Gourmet
// Alley. All brushwork is drawn at atlas build time, including the
// distant lane. No lane geometry, collisions or hidden shop interiors.
import {pi,rng} from '../palette.js'
import {pic} from '../atlas.js'
const ink='#352e2c',coal='#303237',shale='#565c62',white='#f6dfb4',sun='#ffebc4',clay='#bb6441',timber='#673922'
const lichen='#5e6445',blue='#37545e'
export function passageArt(k){
 return pic('Clarion • Painted street '+k,699,626,(g,w,h)=>{
  const R=rng(919+17*k),full=2*pi
  const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
  function dot(x,y,r,c,t=r){
   g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,t,0,0,full);g.fill()
  }
  function stroke(c,n,...xy){
   g.beginPath();g.lineWidth=n;g.lineJoin='round';g.strokeStyle=c
   for(let i=0;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1])
   g.stroke()
  }
  function poly(c,...xy){
   g.beginPath();g.fillStyle=c
   for(let j=0;j<xy.length;j+=2)g.lineTo(xy[j],xy[j+1])
   g.closePath();g.fill()
  }
  function type(s,x,y,sz,c=white){
   g.font='600 '+sz+'px Georgia';g.fillStyle=c;g.textAlign='center'
   g.fillText(s,x,y)
  }
  function fade(x,y,w,h,c,C){
   let r=g.createLinearGradient(x,y,x+w*.21,y+h)
   r.addColorStop(0,c);r.addColorStop(1,C)
   rect(x,y,w,h,r)
  }
  function flowers(x,y,w){
   rect(x,y,w,21,'#873b2e')
   rect(x-5,y-3,w+10,8,clay)
   for(let j=0;j<88;j++){
    const a=x+R.b(-6,w+6),b=y+R.b(-24,2),c=R.pick(['#333d2d',lichen,'#577044','#86934e'])
    dot(a,b,R.b(4,12),c,R.b(4,8))
    if(R()>.56)dot(a,b-3,R.b(3,6),R.pick(['#be372d','#d93228','#eb7858','#ea5460',white]))
   }
  }
  function casement(x,y,w,h,c,shutter=0,box=false){
   poly('#674f4145',x,y,x+w+12,y,x+w+24,y+h+28,x+18,y+h+29)
   rect(x-7,y-7,w+14,h+13,'#917358')
   rect(x-4,y-4,w+9,h+8,white)
   fade(x,y,w,h,coal,blue)
   for(let j=0;j<2;j++){
    const a=x+j*w*.5
    for(let i=0;i<4;i++){
     const b=y+i*h/4
     poly(i===3?'#734f3e69':'#efe8cb3e',a+3,b+1,a+w*.5-3,b+1,a+w*.5-3,b+h*.085,a+3,b+h*.217)
     rect(a,b,w*.5,2,c)
    }
   }
   rect(x+w*.5-2,y,5,h,c)
   if(shutter)for(let s of [-1,1]){
    const X=x+w*.5+s*.808*w-w*.248,Y=y-.5
    rect(X+6,Y+8,w*.49,h,'#30241f70')
    rect(X,Y,w*.49,h,shutter)
    for(let j=0;j<19;j++)rect(X+4,Y+6+(h-8)*j/19,w*.49-8,2,'#1d211e78')
    for(let t of [.124,.864])rect(X+1,Y+t*h,w*.49-3,3,coal)
   }
   rect(x-11,y+h,w+27,7,'#d6c09c')
   if(box)flowers(x-3,y+h-15,w+8)
  }
  function balcony(x,y,w){
   poly('#41362f5b',x,y+8,x+w,y+8,x+w+38,y+46,x+40,y+46)
   rect(x-8,y-4,w+16,16,shale)
   rect(x-9,y-4,w+17,4,white)
   for(let i=0;i<w;i+=12){
    stroke(ink,2,x+i,y-66,x+i,y-4)
    if(i+9<w){
     g.strokeStyle=ink;g.lineWidth=1.6;g.beginPath()
     g.ellipse(x+i+6,y-25,5,14,0,0,2*pi);g.stroke()
    }
   }
   for(let h of [8,56,66])rect(x-2,y-h,w+5,3,ink)
  }
  function canvas(x,y,w,c){
   poly('#2a191b63',x,y+22,x+w,y+22,x+w+20,y+112,x+15,y+98)
   poly(c,x,y,x+w,y,x+w+12,y+52,x-12,y+52)
   for(let i=0;i<10;i+=2){
    const a=t=>x-12+t*(w+24)*.1
    poly(sun,x+w*i*.1,y,x+w*(i+1)*.1,y,a(i+1),y+52,a(i),y+52)
   }
   rect(x-12,y+51,w+24,12,c)
   for(let i=0;i<13;i++)dot(x-12+(i+.5)*(w+24)/13,y+62,(w+24)/26,c,9)
  }
  function arch(x,y,w,h,c){
   g.beginPath();g.moveTo(x,y+h);g.lineTo(x,y+w*.5)
   g.arc(x+w*.5,y+w*.5,w*.5,pi,full)
   g.lineTo(x+w,y+h);g.closePath();g.fillStyle=c;g.fill()
  }
  function doorway(x,y,w,h,c){
   arch(x-8,y-11,w+16,h+11,white)
   arch(x,y,w,h,ink)
   rect(x+5,y+w*.49,w-10,h-w*.49,c)
   for(let j=0;j<4;j++){
    const a=x+w*(j%2)*.475+9,b=y+.535*w+Math.floor(j/2)*(h-w*.5)*.493
    rect(a,b,w*.393,(h-w*.5)*.411,ink)
    rect(a+3,b+4,w*.373,(h-w*.5)*.412,c)
    stroke('#ddd1a963',2,a+5,b+5,a+w*.362,b+5)
   }
   rect(x+w*.5,y+w*.488,2,h-w*.488,ink)
   dot(x+w*.429,y+h*.674,5,'#e3b857')
   rect(x-14,y+h-9,w+32,13,'#928472')
   rect(x-18,y+h-7,w+34,3,white)
  }
  const walls=['#e2bd97','#cfa481','#efcfaa','#d3b786','#e3c4a2']
  const trims=['#325f59','#784632','#405366','#753b2f','#576245']
  const base=walls[k],trim=trims[k]
  fade(0,0,w,h,base,'#ac8468')
  for(let j=0;j<1070;j++){
   const x=R()*w,y=R()*h
   dot(x,y,R.b(3,24),R()>.43?'#653a2212':'#fffad117',R.b(3,10))
  }
  for(let y=3;y<605;y+=34){
   let width=y%4?43:62
   for(let x of [0,w-width]){
    rect(x,y,width,32,'#d5b78e')
    rect(x,y+32,width,2,'#88654d')
   }
  }
  rect(0,586,w,25,'#998170');rect(0,611,w,18,'#554b43')
  poly('#2d2c3559',0,0,w,0,w,74,0,38)
  for(let x of [84,260,435,603])stroke(ink,5,x,0,x-23,11,x-7,30)
  for(let i=0;i<3;i++)rect(0,2+i*9,w,5,['#d3b28d',coal,white][i])
  for(let j=0;j<3;j++)casement(109+j*197,91,85,141,white,trim,k%2!==1)
  if(k%2)balcony(74,253,556)
  else rect(0,255,w,8,'#daceac')
  if(k===2){
   doorway(78,317,108,286,blue)
   casement(501,336,94,158,sun,trim,true)
   // An arch opening on a receding lane. Every lintel and paving seam
   // shares a vanishing point just above the height of a seated person.
   arch(210,254,257,353,white)
   arch(223,266,231,341,coal)
   g.save();g.clip()
   const X=359,Y=468
   fade(221,260,235,346,'#76a1b6','#f2d7a2')
   // Each plane is bounded by its own near and far corner. Bring
   // the far windows forward with the facade they belong to.
   poly('#bd9c79',X,Y,535,641,171,641)
   rect(315,389,82,102,'#cb9169')
   poly('#5c4944',306,394,355,357,406,394)
   for(let j=0;j<3;j++)for(let i=0;i<3;i++)rect(325+i*23,401+j*26,9,15,'#4a4e48')
   arch(345,442,18,48,'#312f29')
   for(let s of [-1,1])for(let i=5;i>=1;i--){
    const a=.71**(i-1),b=.71**i
    const q=(d,h)=>[X+167*d*s,Y+d*h]
    const t=s===-1?-251+(i%3)*26:-313+(i%2)*71
    const end=142
    let c=s===-1?['#ca9f72','#dcac78','#e0c2a2'][i%3]:['#885d48','#705448','#806353'][i%3]
    const side=(h,H,shade,A=a,B=b)=>poly(shade,...q(A,h),...q(B,h),...q(B,H),...q(A,H))
    side(t,end,c)
    side(t-7,t+5,ink)
    side(t+5,t+13,'#43353170')
    side(122,139,'#48393266')
    side(11,16,'#59453194')
    stroke('#64463a',1,...q(a,t),...q(a,end))
    for(let j=0;j<2;j++){
     let y=t+42+j*86
     const X0=a*.961,X1=b+(a-b)*.198
     side(y,y+59,ink,X0,X1)
     side(y+7,y+53,s===1?'#b49865':'#58666a',X0*.985,X1*1.019)
     side(y+32,y+35,ink,X0,X1)
     side(y+58,y+66,'#ccae87',X0*1.033,X1*.948)
     side(y,y+61,ink,X0*.914,X1*1.118)
    }
    side(36,127,s>0?ink:blue,a*.963,b*1.061)
    side(26,39,i%2?'#a94321':'#e5ba5c')
    side(149,162,'#56443c')
   }
   for(let i=0;i<12;i++)stroke('#9e8062',1,X,Y,193+i*30,613)
   for(let i=1;i<13;i++)rect(X-147/i,Y+142/i,294/i,1.6,'#887862')
   stroke('#796746',4,347,423,347,489)
   for(let j=0;j<118;j++)dot(346+R.b(-21,22),424+R.b(-22,22),R.b(4,6),R.pick(['#908349',lichen,'#839040','#525a38']))
   g.restore()
   for(let x of [211,452])rect(x,369,13,240,'#957153')
   rect(492,272,136,40,blue)
   type('RUE DU CHAT',560,297,15)
  }else if(k===1||k===4){
   for(let i=0;i<2;i++)casement(137+i*360,339,83,136,white,trim,k===4)
   doorway(281,285,143,322,trim)
   if(k===1){
    stroke(ink,6,99,556,104,407,111,344,130,316)
    for(let t of [-1,1])stroke(ink,3,108,404,144+t*48,373)
    for(let j=0;j<280;j++){
     let x=R.b(49,259),y=R.b(291,489)
     if(Math.hypot(119-x,(y-351)*.982)<99)dot(x,y,R.b(4,14),R.pick(['#85904c',lichen,'#38432e','#607543']))
    }
    poly(timber,61,537,157,537,141,603,72,603)
    rect(57,532,107,13,clay)
   }else{
    rect(457,548,168,53,timber);flowers(462,544,157)
   }
  }else{
   rect(53,291,591,315,trim);rect(64,304,571,266,ink)
   for(let i=0;i<4;i++){
    const x=78+i*141
    fade(x,351,123,201,'#1e2830','#a7794f')
    rect(x,510,123,8,timber)
    for(let j=0;j<6;j++){
     if(k===0){
      let y=R.b(448,499)
      rect(x+j*19+5,y,17,511-y,R.pick([clay,blue,lichen,timber,white]))
     }else{
      dot(x+13+j*18,R.b(470,501),11,R.pick(['#efde9d','#cc9454','#9a642d']),R.b(16,30))
     }
    }
    poly('#d2e4d834',x,364,x+71,364,x+31,483,x,535)
    rect(x+54,350,6,206,ink)
   }
   rect(58,280,584,46,trim)
   type(k===0?'LIBRAIRIE':'BOULANGERIE',347,312,30)
   canvas(59,328,581,k===0?blue:clay)
   for(let x of [196,471]){
    dot(x,396,13,'#f6d19e')
    poly('#ad8940',x-23,400,x+22,400,x+2,374)
   }
  }
  // Atmospheric wash, scratches and stipple to soften the silhouettes.
  fade(0,0,w,h,'#82593f14','#cfa07418')
  for(let j=0;j<10343;j++){
   const x=R()*w,y=R()*h
   rect(x,y,R.b(.6,4),R.b(.4,1.9),R()>.5?'#fff9cf38':'#3c271124')
  }
 })
}
