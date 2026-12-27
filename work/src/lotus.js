// Original brushwork for the river and karst scene at 185 University,
// plus porcelain orchids and the lattice behind the bentwood chairs.
import {M,pi,TAU,cos,sin,min,max,clamp,mix,rng,hex,tint} from './palette.js'
import {pic} from './atlas.js'
import {unit} from './mesh.js'

export function river(){
 return pic('lotus-skiff',878,316,(c,W,H)=>{
  const r=rng(8499529)
  const shade=c.createLinearGradient(0,0,0,H)
  shade.addColorStop(0,'#c9ded6');shade.addColorStop(.42,'#ffead0')
  shade.addColorStop(.448,'#78b3ae');shade.addColorStop(1,'#175859')
  c.fillStyle=shade;c.fillRect(0,0,W,H)
  function ellipse(x,y,w,h,a,color){
   c.beginPath();c.ellipse(x,y,w,h,a,0,TAU);c.fillStyle=color;c.fill()
  }
  function polygon(pts,color){
   c.beginPath();for(let [x,y] of pts)c.lineTo(x,y)
   c.closePath();c.fillStyle=color;c.fill()
  }
  function dab(x,y,d,a,color){
   ellipse(x,y,d*r.b(.502,.945),d*r.b(.17,.413),a+r.b(-.21,.21),color)
  }
  ellipse(523,65,39,39,0,'#f5aa78')
  for(let j=0;j<48;j++)dab(r()*W,r.b(0,96),r.b(9,72),0,'#fff9e332')
  for(let j=0;j<9;j++){
   const near=j/8
   const x=458+r.b(-65,99)-20*(j-3),y=141+j*.38
   const w=r.b(46,152),h=r.b(28,78)
   let tone=r.pick(['#95af98','#75a799','#82a592','#aac2a7','#9bb9a2'])
   polygon([[x-w,y],[x-w*.34,y-h*.827],[x-15,y-h],[x+19,y-h-2],[x+w*.4,y-h*.77],[x+w,y]],tone)
   for(let i=0;i<78;i++){
    const n=(i/78-.5)*1.73
    dab(x+n*w,y-(1-n*n)*h+10,12,pi*.5,tone)
   }
  }
  for(let i=0;i<1170;i++){
   const y=r.b(145,H),cx=510-.34*(y-145)
   const k=clamp((y-145)/146)
   let dx=r.b(-1,1)*W*.55
   c.fillStyle=Math.abs(dx)<(y-145)*.741+23?r.pick(['#fffadc','#ffdf96','#fbf2d8','#f2e5c7']):r.pick(['#94b598','#5c9d95','#f2ded1','#87bcb0','#decc9f'])
   c.globalAlpha=r.b(.225,.915)
   c.fillRect(cx+dx,y,r.b(1,10+16*k),r.b(.31,1.96))
  }
  c.globalAlpha=1
  function hill(x,y,w,h,rock,bright,leaf){
   let top=[]
   for(let j=0;j<=48;j++){
    let t=j/48
    let v=Math.pow(Math.sin(pi*t),.484)
    top.push([x-w+2*w*t,y-h*v*(.98+.037*sin(t*9)+.039*sin(t*19)+r.b(-.043,.051))])
   }
   polygon(top,rock)
   for(let j=1;j<48;j++){
    let [u,v]=top[j]
    c.globalAlpha=r.b(.18,.58)
    let d=r.b(.06,.91)*(y-v)
    polygon([[u,v],[u+4,v+3],[u+d*.283,v+d*.487],[u+d*.163+3,v+d],[u+d*.112,v+d*.597]],j%2?bright:leaf)
    dab(u,v+1,r.b(3,11),pi*.31,r.pick([rock,leaf,leaf]))
    c.globalAlpha=1
    for(let a=0;a<9;a++)dab(u+r.b(-7,10),r.b(mix(v,y,.28),y),r.b(2,8),-.551,r.pick([leaf,rock,bright]))
   }
   c.globalAlpha=.53
   for(let j=0;j<77;j++){
    let a=r.b(-1,1)
    dab(x+w*a,y+r.b(1,37*(1-a*a)+1),r.b(4,16),0,r.pick([leaf,rock]))
   }
   c.globalAlpha=1
  }
  hill(335,147,139,87,'#54886d','#86b893','#387966')
  hill(661,147,117,118,'#48817a','#8da465','#386552')
  hill(142,161,176,137,'#1f5754','#597851','#315e36')
  hill(846,175,167,151,'#1b4b49','#637d39','#37673b')
  hill(11,178,163,110,'#173d36','#42652c','#32542f')
  const lotus=(x,y,s)=>{
   ellipse(x,y+s*.541,1.56*s,.517*s,.067,r.pick(['#3e7751','#95a257','#557236','#63864b']))
   for(let j=-3;j<=3;j++){
    let a=j*.377
    ellipse(x+sin(a)*s*.84,y-cos(a)*s*.371,.36*s,s*.839,a,r.pick(['#fc9daa','#bb3457','#ffc1c1','#d95973']))
   }
   ellipse(x,y,.38*s,.29*s,.036,'#f9cc6b')
   for(let a of [-.819,0,.813])ellipse(x+sin(a)*.453*s,y+.062*s,s*.337,s*.599,a,r.pick(['#fff6d8','#ffb4af','#f490aa']))
  }
  for(let j=0;j<159;j++){
   let y=r.b(185,324),k=clamp((y-173)/145),x=r.b(-23,38)+r.b(0,205+k*37)
   if(r()>.5)x=W-x
   ellipse(x,y,r.b(7,26)*k+2,7*k+1,.056,r.pick(['#92a458','#77944e','#3e7448','#3f7356','#628452']))
   if(j%4===0)lotus(x,y,2+11*k)
  }
  // A small sampan and its reflection catch the warm strip of sky.
  polygon([[468,177],[551,177],[531,194],[491,193]],'#603522')
  polygon([[459,172],[514,177],[568,170],[530,181],[495,181]],'#ba5d2b')
  polygon([[498,176],[505,150],[517,150],[526,176]],'#efa349')
  ellipse(511,150,7,9,0,'#733e25')
  polygon([[492,148],[509,134],[531,147]],'#ffdeb2')
  polygon([[515,158],[516,155],[569,205],[559,202]],'#6b473a')
  for(let j=0;j<48;j++)dab(r.b(480,538),r.b(194,216),r.b(1,11),0,r.pick(['#bb653a','#ffc09c','#f5be47','#f7e6ca']))
  c.globalAlpha=.105
  for(let j=0;j<7200;j++)dab(r()*W,r()*H,r.b(1,6),.66,r.pick(['#15172a','#fff7e8']))
  c.globalAlpha=1
 })
}
export function cane(){
 return pic('cane-almond',146,162,(c,w,h)=>{
  c.save()
  c.beginPath();c.ellipse(73,81,69,78,0,0,TAU);c.clip()
  c.fillStyle='#d9bb8a';c.fillRect(0,0,w,h)
  for(let i=0;i<w;i+=7)for(let j=0;j<h;j+=7){
   c.fillStyle='#9b7752';c.fillRect(i,j,3.8,4)
   c.fillStyle='#48321f';c.fillRect(i,j,3,2.9)
   c.fillStyle='#f7e8be';c.fillRect(i-1,j+4.2,4,1)
  }
  c.restore()
 })
}


function bloom(id){
 return pic('cascade'+id,206,206,(c,w,h)=>{
  const r=rng(id+1308)
  let color=id===1?['#8e1362','#bb2489','#ed50a1','#fba9c8']:id===2?['#922447','#cd3c6b','#f07a8a','#ffb6c1']:id===3?['#da662b','#efa732','#fac739','#ffec8c']:['#af765b','#eab891','#fff7e2','#fffceb']
  for(let j=0;j<13;j++){
   let u=j*2.4,d=84*Math.sqrt(j/14)
   c.save();c.translate(103+d*cos(u),103+d*sin(u))
   c.rotate(j*.355)
   c.scale(r.b(.612,1.011),r.b(.683,.92))
   for(let k=0;k<6;k++){
    c.rotate(1.047198)
    let p=c.createRadialGradient(1,1,4,1,2,36)
    p.addColorStop(0,color[0]);p.addColorStop(.647,color[1]);p.addColorStop(.94,color[2]);p.addColorStop(1,color[3])
    c.fillStyle=p;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-17,6,-21,34,1,36)
    c.bezierCurveTo(27,33,18,11,0,0);c.fill()
    c.strokeStyle=color[2];c.lineWidth=.77;c.beginPath();c.moveTo(0,3);c.lineTo(0,17);c.stroke()
   }
   c.fillStyle=r.pick(['#fbe799','#fce0be','#fbeaba']);c.beginPath();c.arc(0,0,5,0,TAU);c.fill()
   c.restore()
  }
 })
}
export function flowers(f,x,y,z,w,l,r,bright=false){
 let n=l===2?4:2
 const color=bright?r.pick([1,1,2,2,0,3]):r.pick([0,0,0,1,2,0,2])
 const [u,v,U,V]=bloom(color)
 const tone=r.pick([0x305135,0x466034,0x5f7233,0x426338])
 for(let j=0;j<n;j++){
  const a=j*2.3947+x*1.157+z*2.73
  const q=f.sub(x+w*.33*sin(a),z+w*.33*cos(a),a)
  let A=.51*w,B=.524*w,d=r.b(.13,.36)*w,Y=y+r.b(-.42,.231)*w
  q.b.quad(q.p(-A,Y-B,d),q.p(A,Y-B,d),q.p(A,Y+B,-d),q.p(-A,Y+B,-d),0xfff6f0,21,unit(-q.v,-.57,q.u),[u,v,U,V])
  if(l>1){
   let g=q.sub(.31*w,-.59*w)
   for(let k=0;k<3;k++){
    let a=k*.866,x=cos(a)*w*.344,z=sin(a)*w*.338
    let tip=g.p(x,Y-w*.424,z),stem=g.p(-x*.625,Y+.663*w,-z*.52)
    let L=g.p(-z*.413,Y+.171*w,x*.412),R=g.p(z*.413,Y+.156*w,-x*.414)
    g.b.tri(stem,L,tip,tone,0)
    g.b.tri(stem,tip,R,tint(tone,1.393),0)
   }
  }
 }
}
export function ceilingBouquet(f,l){
 const r=rng(185839)
 const enamel=0xb1c0c1
 // Radial, high blue recess and a suspended basket with loose sprays.
 f.pole(0,0,3.809,.084,2.117,enamel,M.AGGREGATE,2.117,52)
 for(let j=0;j<44;j++){
  const a=j*TAU/44
  const q=f.sub(0,0,a)
  q.box(0,3.699,2.115,.316,.404,.089,0xa3b4bb,M.AGGREGATE)
  q.box(0,3.467,2.127,.323,.079,.131,0xefe7dc,1)
  if(j%4===0)q.pole(0,1.992,3.782,.037,.043,0xffe1ad,20,.041,8)
 }
 f.pole(0,0,3.67,.126,1.119,0x4b4836,17,1.078,28)
 f.pole(0,0,3.062,.556,.514,0xa43057,0,1.066,15)
 for(let i=0;i<24;i++){
  let q=f.sub(0,0,TAU*i/24)
  q.pipe([0,3.653,1.121],[0,2.743,.153],.019,0x952059,17,.014,5)
 }
 const count=l===2?218:81
 for(let j=0;j<count;j++){
  let u=(j+.5)/count,a=j*2.399963,k=Math.sqrt(u)
  let x=cos(a)*1.128*k,z=sin(a)*1.128*k,y=2.708+k*.793+r.b(-.135,.047)
  flowers(f,x,y,z,r.b(.184,.386)*(l===2?1:1.572),l,r,true)
  if(l===2&&j%4===0){
   let drop=r.b(.16,.423)
   f.pipe([x,y,z],[x-.043,y-drop,z+.021],.004,0x4b6338,0,.003,4)
   flowers(f,x-.043,y-drop,z+.021,r.b(.092,.153),l,r,true)
  }
 }
}

