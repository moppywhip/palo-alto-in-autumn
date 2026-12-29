// Original prints for the covered passage. The aerial and
// laser measurements give the vault position but not the wall art.
// Use four local landscapes, each in five panels.
import {pi,TAU,sin,cos,rng} from '../palette.js'
import {pic,textFit} from '../atlas.js'

function scene(g,k){
 const R=rng(10427+127*k)
 const dot=(x,y,w,h,c,a=0)=>{
  g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fillStyle=c;g.fill()
 }
 const fill=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 const line=(x,y,u,v,c,d=1)=>{
  g.strokeStyle=c;g.lineWidth=d;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
 }
 const poly=(pts,c)=>{
  g.beginPath();g.moveTo(...pts[0])
  for(let p of pts.slice(1))g.lineTo(...p)
  g.closePath();g.fillStyle=c;g.fill()
 }
 const gradient=(a,b,h=290)=>{
  let f=g.createLinearGradient(0,0,0,h)
  f.addColorStop(0,a);f.addColorStop(1,b);fill(0,0,1000,h,f)
 }
 const sky=['#90bdc3','#dfa979','#7798ad','#c66d49']
 const ice=['#f4dfaa','#ffe0a6','#f5b18e','#f8c97c']
 gradient(sky[k],ice[k],290)
 fill(0,152,1000,138,ice[k])
 const sun=[316,729,464,217][k]
 dot(sun,80,38,38,'#fff0bc')
 for(let i=0;i<38;i++){
  let x=R()*1000,y=R.b(26,117),s=R.b(8,62)
  dot(x,y,s,s*.112,i%7?'#ffffff4d':'#ffe5b9aa',R.b(-.05,.021))
 }
 function ridge(y,c,k,f){
  let p=[[0,290]]
  for(let i=0;i<103;i++){
   let x=i*10
   let z=k*(.417*sin(.019*x+f)+.354*sin(.0273*x+.7*f)+.871*sin(.009*x+f)+.15*cos(.063*x+f))
   p.push([x,y+z+R.b(-1.5,1.5)])
  }
  p.push([1015,290])
  poly(p,c)
 }
 const distant=['#71918a','#a37770','#70586e','#91605a']
 const near=['#526e6e','#694f53','#484d61','#584950']
 ridge(114,distant[k],k===1?24:15,9*k)
 ridge(141,near[k],23,7*k+5)
 function branch(x,y,z,a,c,d){
  let X=x+cos(a)*z,Y=y+sin(a)*z
  line(x,y,X,Y,c,d)
  return [X,Y]
 }
 function tree(x,y,h,palette){
  const w=h*.49
  const bark=palette[0]
  line(x,y,x+w*.071,y-h*.53,bark,h*.058)
  for(let j=0;j<8;j++){
   let a=-pi*.5+R.b(-.771,.768)
   let [u,v]=branch(x+.018*h,y-h*.302,h*R.b(.36,.55),a,bark,h*.026)
   dot(u,v,.367*w,.316*w,palette[1])
   for(let z=0;z<12;z++){
    let y=R.b(-.337,.187)
    let t=R.b(.104,.232)
    dot(u+R.b(-.28,.31)*w,v+y*w,w*t,w*t*.738,palette[y<-.019?3:2],R.b(-1.02,1.132))
   }
  }
 }
 function palm(x,y,h){
  g.save();g.translate(x,y);g.scale(h/128,h/128)
  let ink='#293f37',light='#496249'
  poly([[-3.7,0],[3.6,0],[2,-114],[-2,-114]],'#503e33')
  for(let j=0;j<18;j++)line(-3,-3-j*5.6,3,-5-j*5.6,'#967957',1.7)
  for(let j=0;j<18;j++){
   const a=TAU*j/18,h=R.b(.74,1.117)
   const u=cos(a),v=sin(a),c=j%3===1?light:ink
   g.beginPath();g.moveTo(0,-113)
   g.quadraticCurveTo(u*24*h,-118+v*21*h,u*28*h,-103+v*28*h)
   g.quadraticCurveTo(u*22*h,-109+v*18*h,0,-113);g.fillStyle=c;g.fill()
   for(let i=2;i<8;i++)line(u*i*3.3*h,-114+v*i*2.9*h,u*i*3.4*h-4,-107+v*i*3*h,c,1.57)
  }
  g.restore()
 }
 const oak=['#413f35','#2d4a42','#536447','#75805a']
 const fire=['#473631','#a03f20','#ce5128','#e89a3b']
 const leaf=['#37352a','#8e5d36','#a57538','#d4aa54']
 if(k===0){
  // Palm Drive and the campus skyline.
  fill(0,158,1000,132,'#b7af73')
  for(let i=0;i<49;i++)tree(R.b(.1,1000),R.b(163,174),R.b(17,48),oak)
  for(let i=0;i<3;i++){
   let x=309+i*158
   fill(x,133,156,35,'#c99461')
   poly([[x-4,138],[x+16,122],[x+132,122],[x+161,138]],'#96442d')
   for(let j=0;j<12;j++){
    let u=x+6+12*j
    dot(u,149,4,5,'#794634')
    fill(u-4,149,8,19,'#75452e')
   }
  }
  let X=665
  fill(X,52,21,103,'#e4b268')
  fill(X+14,52,9,103,'#bf784a')
  fill(X-3,47,29,13,'#d69a58')
  for(let i=0;i<4;i++)fill(X+i*6,50,3,7,'#814025')
  poly([[X-5,47],[X+12,29],[X+29,47]],'#b94d2c')
  fill(X+11,22,2,11,'#644530')
  poly([[470,164],[531,164],[795,290],[205,290]],'#d5b587')
  poly([[478,164],[522,164],[681,290],[334,290]],'#ac8c6b')
  for(let side of [-1,1])for(let j=0;j<8;j++){
   let w=1.406**j
   palm(500+side*(32+w*55.5),165+w*14,34*w)
  }
  for(let j=0;j<28;j++){
   let x=R.b(2,276)
   tree(j%2?x:1000-x,R.b(232,326),R.b(33,74),j%3?fire:leaf)
  }
 }else if(k===1){
  // Rolling yellow grass and live oaks on the Dish.
  ridge(161,'#d69953',31,1)
  ridge(199,'#c47536',43,4)
  ridge(218,'#ecbd62',28,2)
  let x=421,y=124
  for(let i of [-1,1])line(x,y,x+13*i,y+42,'#694c42',4)
  dot(x,y,33,9,'#efdcc6',-.663)
  line(x-26,y+17,x-16,y-24,'#f4dbc7',2)
  line(x+19,y-17,x-16,y-24,'#f4dbc7',2)
  line(x-2,y-1,x-16,y-24,'#704e47',1.4)
  for(let j=0;j<15;j++){
   let t=R.b(50,970)
   tree(t,193+22*sin(t*.012),R.b(11,32),oak)
  }
  for(let j=0;j<427;j++){
   let x=R()*1000,y=R.b(211,299)
   line(x,y,x+R.b(-11,6),y-R.b(.6,16),R.pick(['#efd07b','#c3803c','#cd9d3b','#b7762e']),R.b(.4,1.9))
  }
  tree(147,292,186,oak)
  tree(852,287,244,oak)
 }else if(k===2){
  // Reflected evening color at the Baylands.
  fill(0,151,1000,158,'#6a8998')
  for(let j=0;j<368;j++){
   let x=R()*1000,y=R.b(153,287)
   dot(x,y,R.b(1.5,26),R.b(.26,1.29),R.pick(['#db9f83','#93a8ab','#7e8a9a','#4c6373']))
  }
  for(let j=0;j<221;j++)dot(463+R.b(-94,95),R.b(151,277),R.b(4,29),R.b(.12,1.98),R.pick(['#fcdfab','#f6bac2','#b6977a']))
  for(let i=0;i<16;i++){
   const x=193+i*29+R.b(-18,16),y=76+12*sin(i*12.864)+R.b(-11,9)
   for(let s of [-1,1]){
    line(x,y,x+6*s,y-5,'#474059',2)
    line(x+5*s,y-5,x+13*s,y-3,'#474059',1.1)
   }
  }
  for(let [x,y]of [[283,211],[767,189]]){
   line(x-3,y,x-3,y+23,'#342e37',1.5)
   line(x+4,y,x+8,y+27,'#342e37',1.5)
   dot(x,y,21,9,'#f9e9d1',.162)
   g.beginPath();g.moveTo(x-15,y)
   g.bezierCurveTo(x-15,y-15,x+11,y-35,x-14,y-36);g.strokeStyle='#ffeac8';g.lineWidth=4.7;g.stroke()
   dot(x-14,y-36,6,4,'#f8edce')
   poly([[x-17,y-38],[x-31,y-36],[x-17,y-34]],'#ce6935')
  }
  ridge(261,'#695b53',24,5)
  for(let i=0;i<324;i++){
   let x=R()*1000,y=271+R.b(-22,31)
   const height=33*(1+cos(x*.042))+.048*Math.abs(x-503)
   let v=R.b(-12,16),w=height*R.b(.37,.92)
   const c=R.pick(['#564045','#3c3944','#825246'])
   line(x,y,x+v,y-w,c,1.7);dot(x+v,y-w,2.1,9,c,v*.018)
  }
 }else{
  // The creek at dusk, with the last sun in the leaves.
  for(let j=0;j<32;j++){
   tree(j*33,205,R.b(49,111),j%2?oak:leaf)
  }
  fill(0,196,1000,94,'#847865')
  for(let j=0;j<243;j++){
   let x=R()*1000,y=R.b(198,290)
   dot(x,y,R.b(4,24),R.b(.4,1.7),R.pick(['#455957','#b18b54','#c59966','#939486']))
  }
  for(let j=0;j<13;j++){
   const x=j*86+13*sin(3.114*j)
   if(Math.abs(x-495)>144)tree(x,R.b(203,241),R.b(142,241),j%3?fire:leaf)
  }
  for(let j=0;j<420;j++){
   let x=R()*1000
   let y=R.b(221,282)+56*cos(.0066*x+3.23)
   dot(x,y,R.b(4,16),R.b(2,5),R.pick(['#886039','#c05528','#bf7434','#585a45','#754424']),R.b(-.196,.327))
  }
 }
 for(let i=0;i<1100;i++){
  let x=R()*1000,y=R()*290
  fill(x,y,R.b(.41,2.5),R.b(.22,1.3),i%2?'#fff6de31':'#37251120')
 }
}
export function panorama(k,i){
 const [u,v,U,V]=pic('ssc:palantine:view:'+k,1000,290,g=>scene(g,k))
 return [u+(U-u)*(.009+i*.2),v,u+(U-u)*(.19+i*.2),V]
}

// The windows opposite the landscapes contain smaller seasonal
// tenant cards. Distinguish their silhouettes from across the walk.
export function campaign(k){
 return pic('ssc:palantine:card:'+k,189,234,(g,w,h)=>{
  const R=rng(k*419+78),c=['#c5cfbd','#e3aa5c','#766458','#657561','#e4cdb9','#e7ceac','#8cc0c3','#e7d2cd'][k]
  const white='#f4ecdc',ink='#282e2e',orange='#be4727',brown='#6a4135',brass='#c49551'
  function fill(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
  function dot(x,y,w,h,a,c){g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fillStyle=c;g.fill()}
  function stroke(c,d,x,y,X,Y){g.strokeStyle=c;g.lineWidth=d;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
  fill(c,0,0,w,h)
  dot(94,174,71,11,.093,'#00000029')
  if(k===0){
   g.translate(96,118);g.rotate(.333)
   fill(white,-67,9,131,13)
   for(let i=0;i<7;i++)dot(-58+i*19,18,9,9,0,white)
   for(let i=0;i<7;i++)dot(-58+i*19,18,6,4,0,ink)
   dot(27,1,43,13,.136,white)
   dot(-23,-9,41,24,.122,'#d2c8b2')
   fill('#f3ead9',-64,-27,44,38)
   dot(-11,-26,21,9,.213,ink)
   for(let i=0;i<4;i++)stroke(ink,3,5+i*6,-23+i*4,16+i*6,-31+i*4)
   stroke(orange,5,-66,-17,-47,-13)
  }else if(k===1||k===5||k===7){
   let coat=k===1?orange:k===5?'#bc8758':'#423939'
   for(let s of [-1,1])stroke(coat,27,95+s*28,67,95+s*64,161)
   fill(coat,53,66,83,111)
   dot(95,62,34,31,0,k===5?brown:coat)
   dot(95,64,23,19,0,ink)
   stroke(white,2,95,81,95,175)
   for(let s of [-1,1]){
    stroke(ink,2,95+s*34,122,95+s*17,142)
    if(k===5)stroke(brown,5,95+s*17,91,95+s*42,56)
    for(let j=0;j<10&&k===7;j++)stroke('#6a5851',2,95+s*3,89+j*8,95+s*36,89+j*8)
   }
  }else if(k===2){
   fill(ink,72,28,6,75);fill(ink,113,28,6,75);fill(ink,70,25,50,6)
   fill(ink,42,79,104,105)
   for(let j=0;j<6;j++)fill('#555c62',46,84+j*17,94,13)
   for(let j=0;j<2;j++)dot(58+j*71,188,8,8,0,ink)
   fill(brown,116,72,17,31)
  }else if(k===3||k===4){
   for(let i=0;i<24;i++){
    let x=R.b(25,163),y=R.b(26,146)
    stroke('#a4964e',1.7,89,173,x,y)
    dot(x,y,4,16,(x-95)*.011,k===3?'#b4a7c4':'#a9514a')
   }
   fill(white,62,90,69,89);fill(brass,71,77,51,15)
   fill(k===3?'#d69437':brown,62,105,69,49)
   textFit(g,k===3?'AMANDE':'COLOR',96,129,58,13,'Sans',653,white,1)
  }else{
   for(let i=0;i<5;i++){
    const y=145+13*i
    g.beginPath();g.moveTo(0,y)
    for(let u=0;u<205;u+=12)g.lineTo(u,y+7*sin(.062*u+i*.38))
    g.lineTo(196,238);g.lineTo(0,238);g.closePath();g.fillStyle=i%2?'#487884':'#f8e8cd';g.fill()
   }
   dot(47,54,21,21,0,'#f9c36d')
   dot(99,120,23,95,.333,white)
   stroke(brown,2,129,31,69,209)
   for(let i=0;i<4;i++)stroke(i===1?orange:brass,6,67-1.8*i,141+6*i,110-1.8*i,157+6*i)
  }
 })
}
