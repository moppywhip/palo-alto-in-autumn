// Painted gold window lettering, dining-room wallpaper, the Gallery
// picture rail and the small card beside the host. Draw at print scale.
import {pi,TAU,sin,cos,rng,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'

export function lettered(q,x,y,z,w,bar=false){
 const c=0xd5a858,h=w*(bar?.418:.588)
 const art=pic('585 • '+(bar?'bistro and bar':'dining'),bar?629:389,262,(g,W,H)=>{
  g.lineCap='round'
  g.lineJoin='round'
  g.strokeStyle='white'
  g.transform(1.7,-.193,.072,1.653,bar?5:-247,bar?65:55)
  function path(width,p,d){
   g.beginPath()
   g.moveTo(...p)
   for(let a of d)a.length===2?g.lineTo(...a):g.bezierCurveTo(...a)
   g.lineWidth=width;g.stroke()
  }
  if(bar){
   path(8,[46,17],[[34,41,4,85,3,101],[1,123,16,126,28,113],[56,82,46,57,32,66],[18,74,33,112,60,89]])
   path(7,[100,66],[[94,51,66,80,60,90],[45,122,61,128,77,109],[89,96,99,78,108,66],[95,84,76,128,102,112],[118,102,130,67,134,59],[130,74,143,67,151,69],[149,78,118,121,144,112]])
  }
  path(9,[177,32],[[187,35,218,35,234,28],[217,51,195,85,157,119],[172,116,196,119,214,119]])
  path(6,[245,59],[[227,65,213,93,218,108],[226,131,250,100,257,78],[267,46,238,58,243,79],[248,103,279,91,286,79]])
  path(8,[278,85],[[294,63,310,45,323,21],[304,46,271,94,267,105],[261,122,281,118,299,94]])
  path(7,[348,67],[[339,50,303,82,298,100],[294,123,309,122,324,106],[341,88,354,68,356,65],[348,81,324,116,338,115],[346,114,351,109,358,103]])
 })
 sign(q,x,y,z,w,h,art,c)
}

export function dinnerCard(q,l,w=.289){
 const print=pic('585 Bryant • dinner',392,525,(g,W,H)=>{
  const ink='#243928'
  g.fillStyle='#f2e9d8';g.fillRect(0,0,W,H)
  g.strokeStyle='#a79766';g.lineWidth=2;g.strokeRect(12,12,W-24,H-24)
  const line=(a,y,s,b=false,ww=319)=>textFit(g,a,196,y,ww,s,b?'Sans':'Serif',b?618:462,ink,b?2:.14)
  line('Zola',69,54,false,186)
  line('585  BRYANT STREET',101,13,true)
  line("HORS D’ŒUVRES",165,18,true)
  line("Soupe à l’oignon    16",202,21)
  line('P.E.I. mussels    28',233,21)
  line('LES PLATS',307,18,true)
  line('Hanger steak frites    44',344,21)
  line('Duck confit    48',377,21)
  line('King salmon    52',410,21)
  line('PALO ALTO',480,15,true)
  g.fillStyle='#aa8b5a'
  for(let y of [126,269,449])g.fillRect(75,y,W-150,2)
 })
 sign(q,0,0,.007,w,w*525/392,print,0xfff5e6)
}
const dot=(g,c,x,y,w,h,a=0)=>{
 g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fillStyle=c;g.fill()
}
function line(g,c,x,y,X,Y,d){
 g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=d;g.strokeStyle=c;g.stroke()
}
function garden(){
 return pic('Zola • meadow wall',547,647,(g,w,h)=>{
  const r=rng(585447)
  g.fillStyle='#29272b';g.fillRect(0,0,w,h)
  for(let j=0;j<21;j++){
   const X=w*r(),Y=h*r(),a=r.b(-.763,.764),n=r.b(127,351),K=r.b(-.521,.521)
   const U=27+j*13,c=r.pick(['#ebd6e5','#c39798','#db835d','#f5ece2','#b4b0c3'])
   const branch=(x,y)=>[X+x*cos(a)+y*sin(a)+y*y*K/315,Y-y*cos(a)+x*sin(a)]
   for(let i=0;i<15;i++){
    let t=(i/15)*n,u=(i+1)/15*n,d=(i%2?1:-1)*r.b(25,59)
    let leafShade=r.pick(['#7b8056','#9a9c81','#babc8d','#7b936a'])
    const filled=i>10&&r()<.64,rad=r.b(2.6,5.89),seeds=r.b(4,8)
    const swing=Math.atan2(-32,d)
    for(let dx of [-w,0,w])for(let dy of [-h,0,h]){
     let [x,y]=branch(0,t),[p,q]=branch(0,u),[b,v]=branch(d,t+36)
     x+=dx;y+=dy;p+=dx;q+=dy;b+=dx;v+=dy
     if(x< -113||x>w+113||y< -107||y>h+107)continue
     line(g,'#b3ab7e',x,y,p,q,1.54-i*.054)
     line(g,leafShade,x,y,b,v,1.016)
     if(filled){
      for(let j=0;j<seeds;j++){
       let angle=j*TAU/seeds
       dot(g,c,b+cos(angle)*rad,v+sin(angle)*rad,rad*.93,rad*.682,angle+U)
      }
      dot(g,'#a37330',b,v,rad*.473,rad*.513)
     }else{
      dot(g,leafShade,.268*x+.732*b,.268*y+.732*v,9.42,3.585,swing+a)
      dot(g,leafShade,.552*x+.448*b,.552*y+.448*v-3,7.64,2.463,swing+a+.912)
     }
    }
   }
  }
 })
}
export function florals(q,w,h){
 const tile=garden(),n=Math.ceil(w/1.864),m=Math.ceil(h/2.281)
 for(let j=0;j<n;j++)for(let k=0;k<m;k++)
  q.front(w*((j+.5)/n-.5),h*(k+.5)/m,0,w/n+.002,h/m+.002,0xfff1df,M.SIGN,tile)
}
function etching(j){
 return pic('585 etching '+j,237,294,(g,w,h)=>{
  const r=rng(j*3+595)
  const paper=['#d7b792','#e0c6a1','#d5b698','#d2b792','#d8bd9e']
  g.fillStyle=paper[j%5];g.fillRect(0,0,w,h)
  for(let k=0;k<6000;k++){
   g.fillStyle=k%2?'#7d512906':'#4028160f'
   g.fillRect(r()*w,r()*h,r.b(.42,2.41),1.13)
  }
  const ink='#583a30',red='#a45030',blue='#364656',olive='#657154',cream='#ecd5af'
  const stroke=(color,x,y,d,...knots)=>{
   g.beginPath();g.moveTo(x,y)
   for(const p of knots)p.length===2?g.lineTo(...p):g.bezierCurveTo(...p)
   g.strokeStyle=color;g.lineWidth=d;g.stroke()
  }
  g.save();g.beginPath();g.rect(21,24,w-42,h-48);g.clip();g.lineCap='round'
  if(j===0||j===11||j===12){
   // Three quick studies in sanguine. A turning dancer and two
   // longer gestures, one reflected across the diptych.
   if(j===12){g.translate(237,0);g.scale(-1,1)}
   if(j===0){g.translate(18,37);g.scale(.89,.82)}
   const a=j===11?red:'#994827'
   for(let pass=0;pass<29;pass++){
    g.save();g.translate(r.b(-3,4),r.b(-3,2));g.globalAlpha=r.b(.13,.46)
    const c=r()<.73?a:ink
    dot(g,c,122,53,10,13,-.38)
    stroke(c,114,66,4,[104,104,128,99,133,133],[150,152,141,160,129,170])
    stroke(c,112,83,8,[91,105,102,121,127,142])
    stroke(c,120,127,8,[164,161,142,175,129,170],[105,162,91,149,76,165])
    stroke(c,117,142,10,[118,180,65,181,102,202])
    if(j===0){
     stroke(c,131,148,5,[128,194,86,138,74,165],[64,182,90,202,71,221],[86,225])
     stroke(c,101,197,5,[136,216,167,174,173,205],[165,233])
     stroke(c,109,76,4,[81,78,71,115,63,111],[41,89])
     stroke(c,113,75,4,[150,48,174,136,181,115],[189,97])
    }else{
     stroke(c,97,195,4,[102,225,153,208,145,244],[159,247])
     stroke(c,134,165,6,[153,189,163,150,165,119],[169,101])
     stroke(c,110,85,5,[76,101,79,150,45,130],[36,133])
     if(j===12)stroke(c,118,72,4,[157,80,151,31,186,47],[189,37])
     else stroke(c,112,76,4,[174,86,161,123,189,146],[186,155])
    }
    g.restore()
   }
  }else if(j===2||j===13){
   const plum=j===2?blue:'#ad814b'
   // Wading bird, with long angled legs and a loosely hatched wing.
   if(j===13){g.translate(215,18);g.scale(-.83,.89)}
   for(let i=0;i<28;i++){
    const x=r.b(25,195),y=r.b(219,256)
    line(g,'#997458',x,y,x+r.b(14,78),y+r.b(-2,2),.87)
   }
   stroke(ink,90,135,3,[91,224],[102,229])
   stroke(ink,106,139,3,[112,173],[152,194],[148,201])
   stroke(plum,133,106,11,[138,84,114,87,123,78],[132,64,154,77,158,56])
   dot(g,ink,155,55,14,6,-.18)
   dot(g,red,152,51,8,2,-.22);dot(g,cream,158,54,1.6,1.6)
   stroke(ink,166,55,3,[204,62],[160,57])
   dot(g,plum,103,117,58,27,-.526)
   for(let k=0;k<291;k++){
    const x=r.b(70,135),y=117-(x-105)*.486+r.b(-23,24)
    line(g,r.pick(['#31282874','#d0ae924b','#21303177']),x,y,x-r.b(9,46),y+r.b(5,23),1.51)
   }
   for(let i=0;i<12;i++){
    const x=r.b(27,67)
    stroke(olive,x,248,1,[x-2,187,x+8,176,x-8,r.b(125,168)])
   }
  }else if(j===1||j===4){
   if(j===4){
    for(let s of [-1,1]){
     const x=118
     for(let i=0;i<4;i++)stroke(ink,x,140+i*9,4,[x+s*(82-8*i),128+i*25],[x+s*(86-6*i),167+i*22])
     stroke(red,x+s*37,133,7,[x+s*80,94],[x+s*69,73])
     dot(g,red,x+s*52,74,23,14,s*.64)
     dot(g,ink,x+s*24,109,5,6)
    }
    dot(g,red,118,147,56,39)
    for(let i=0;i<80;i++)dot(g,'#56272170',r.b(79,155),r.b(113,169),1.137,r.b(1,7),r.b(.7,1.97))
   }else{
    dot(g,olive,136,142,64,37,-.21)
    stroke(ink,201,129,4,[185,83,107,92,76,137],[36,103],[41,217],[81,161],[137,196,196,147,201,129])
    stroke(red,69,147,4,[131,172,146,118,197,142])
    dot(g,ink,174,124,6,6);dot(g,cream,176,123,2,2)
    for(let i=0;i<110;i++)dot(g,i%2?ink:cream,r.b(81,155),r.b(118,162),1.12,r.b(1.66,4),.632)
   }
  }else if(j===5){
   dot(g,'#b6815a',111,226,90,13)
   stroke(blue,83,57,22,[83,109],[69,146],[91,141],[102,151],[102,209],[59,213],[59,151],[78,102])
   for(let i=0;i<5;i++)line(g,blue,60+i*10,149,62+i*10,214,10.25)
   g.fillStyle=cream;g.fillRect(54,147,55,36)
   dot(g,red,81,163,10,12)
   stroke(ink,134,119,3,[126,210,195,163,184,119],[134,119])
   stroke(ink,159,171,3,[159,222]);dot(g,ink,159,222,27,5)
   dot(g,red,159,150,21,16)
  }else if(j===3||j===9){
  // Studies of wine country hills and the long shade from a row of vines.
  for(let n=0;n<4;n++){
   let y=x=>h*.31+39*n+12*sin(x*.016+j+2*n)+10*cos(.02*x-j)
   for(let x=26;x<212;x+=1.6){
    let t=y(x)
    line(g,ink,x,t,x+2.07,y(x+2),1.73)
    if(r()<.736)line(g,n===3?ink:red,x,t,x-2.816,t+r.b(3,10),.64)
   }
  }
  for(let i=0;i<3;i++){
   const x=j%2?65+22*i:152+14*i,y=166+7*i,h=83-r()*41
   line(g,ink,x,y,x+3,y-h,2.72)
   for(let k=0;k<66;k++){
    const t=r()
    dot(g,r()<.32?red:ink,x+2+r.b(-5,5)*sin(pi*t),y-t*h-21,.832,r.b(2,5.67),r.b(-.6,.6))
   }
  }
  }else{
   // Botanical plates in pencil with small washes of colour.
   const pigment=['#a2362b','#c78935','#556685','#933c4b','#a27564'][j%5]
   let n=j===10?9:4
   for(let i=0;i<n;i++){
    const x=r.b(53,185),y=r.b(64,153),s=r.b(14,27)
    stroke(olive,125,248,2,[135,213,x,176,x,y])
    for(let v=1;v<=5;v++){
     let u=x+(125-x)*v*.153,p=y+(248-y)*v*.169,d=v%2?-1:1
     dot(g,olive,u+d*12,p,16,r.b(2,6),-d*.471)
    }
    for(let k=0;k<10;k++){
     const t=k*TAU/10+1
     dot(g,k%3?pigment:ink,x+s*.67*cos(t),y+s*.67*sin(t),s*.51,s*r.b(.19,.373),t)
    }
    dot(g,'#deb46d',x,y,s*.428,s*.428)
    for(let k=0;k<36;k++)dot(g,ink,r.b(x-6,x+6),r.b(y-6,y+6),.743,.82)
   }
  }
  g.restore()
  g.strokeStyle='#926a4a';g.lineWidth=1.2;g.strokeRect(21,24,w-42,h-48)
 })
}
export function printFrame(q,l,x,y,w,h,j){
 let v=q.sub(x,0)
 v.box(0,y,.029,w,.094+h,.078,0x6d4328,M.MAPLE)
 v.box(0,y,.068,w-.027,h+.064,.031,0xc29464,M.METAL)
 v.box(0,y,.076,w-.065,h+.019,.031,0xf0d9be,M.MATTE)
 if(l)sign(v,0,y,.097,w-.133,h-.068,etching(j),0xfff1e3)
 if(l===2)v.front(0,y,.111,w-.065,h+.016,0x360000,78)
}
