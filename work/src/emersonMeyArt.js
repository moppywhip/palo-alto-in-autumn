// Printed details for the two Emerson dining rooms. These are original
// drawings sized for the frame, tile or sign they sit on. One atlas entry
// covers every repeat of a pattern.
import {pic,textFit} from './atlas.js'
import {pi,TAU,cos,sin,rng} from './palette.js'

function polygon(c,fill,points){
 c.beginPath()
 for(let [i,[x,y]] of points.entries())if(!i)c.moveTo(x,y);else c.lineTo(x,y)
 c.closePath();c.fillStyle=fill;c.fill()
}
function box(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function oval(c,x,y,w,h,color){
 c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);c.fillStyle=color;c.fill()
}
function star(c,x,y,r,R,n,fill){
 const pts=[]
 for(let i=0;i<2*n;i++){
  const a=i*pi/n,k=i%2?r:R
  pts.push([x+k*cos(a),y+k*sin(a)])
 }
 polygon(c,fill,pts)
}
export const flameSign=blade=>pic('632 flame '+(blade?'blade':'window'),256,302,(c,w,h)=>{
 // A red enamel roundel with a cut-out, above two lines of type.
 const ink=blade?'#ffe6a2':'#ebae43'
 c.save()
 c.translate(w/2,58)
 c.beginPath();c.arc(0,0,47,0,TAU)
 c.moveTo(-35,25);c.bezierCurveTo(-30,20,-28,13,-29,6)
 c.bezierCurveTo(-24,11,-23,18,-23,21)
 c.bezierCurveTo(-18,8,-22,4,-15,-9)
 c.bezierCurveTo(-15,-3,-11,6,-7,8)
 c.bezierCurveTo(-5,-11,0,-19,10,-26)
 c.bezierCurveTo(2,-3,18,2,17,18)
 c.bezierCurveTo(23,12,25,6,25,0)
 c.bezierCurveTo(29,5,32,11,33,19)
 c.arc(0,0,39,.557,-3.789,true)
 c.closePath();c.fillStyle=blade?'#ff6951':'#cf3024';c.fill('evenodd')
 c.restore()
 textFit(c,'meze',128,149,196,58,'Sans',900,ink,-3)
 textFit(c,'kebab',128,214,216,62,'Sans',900,ink,-3)
 if(blade)textFit(c,'GRILL . FEAST . REPEAT',128,271,224,19,'Sans',780,'#ffdf9d',3)
})
export const mosaic=()=>pic('632 saffron and ink',224,224,(c,w,h)=>{
 const dark='#2e3436',navy='#293a4b',honey='#ddae57',ivory='#f6ebd3'
 box(c,0,0,w,h,ivory)
 c.translate(112,112)
 for(let j=0;j<4;j++){
  c.rotate(pi/2)
  star(c,112,112,28,41,8,navy)
  star(c,112,112,11,15,8,honey)
  star(c,112,0,22,29,8,dark)
  for(let s of [-1,1]){
   polygon(c,navy,[[78,s*33],[90,s*20],[109,s*31],[109,s*52],[93,s*56]])
   polygon(c,dark,[[87,s*58],[69,s*50],[53,s*69],[62,s*86],[81,s*78]])
   polygon(c,honey,[[108,s*58],[108,s*72],[99,s*84],[87,s*76],[91,s*61]])
  }
 }
 for(let j=0;j<16;j++){
  c.rotate(pi/8)
  polygon(c,honey,[[10,0],[37,-6.6],[59,-7.6],[70,0],[59,7.6],[37,6.6]])
  polygon(c,j%2?navy:dark,[[68,7],[74,0],[79,5],[83,16],[77,25],[62,22],[58,15]])
 }
 star(c,0,0,22,31,16,ivory)
 star(c,0,0,17,27,16,dark)
 const R=rng(632)
 for(let i=0;i<640;i++)box(c,R.b(-112,112),R.b(-112,112),1,1,i%3?'#fff4d850':'#302a1730')
 for(let s of [-1,1]){
  box(c,-112,s*110,224,1,'#948576')
  box(c,s*110,-112,1,224,'#948576')
 }
})
export const kilim=i=>pic('632 kilim '+i,256,128,(c,w,h)=>{
 const colors=i?['#973634','#f2dfbc','#213447','#d6663f','#5d231f']:['#94302b','#da9840','#e5d2ad','#344c4c','#743529']
 box(c,0,0,w,h,colors[4])
 for(let k=0;k<7;k++){
  let y=10+k*18
  box(c,0,y-7,w,15,colors[(k+1)%4])
  for(let x=-12;x<w+12;x+=24){
   star(c,x,y,4,8,4,colors[k%4])
   star(c,x+12,y,2,5,4,colors[4])
  }
 }
 for(let y of [4,124])box(c,0,y-1,w,2,colors[2])
})
export const rug=i=>pic('632 muted rug '+i,192,224,(c,w,h)=>{
 const R=rng(803+i)
 box(c,0,0,w,h,i?'#ac9180':'#967d6a')
 for(let k=2;k<22;k+=3){
  c.strokeStyle=['#cfb499','#805b49','#9c6c58','#977964','#776958'][k%5]
  c.lineWidth=1.5
  c.strokeRect(k,k,w-k*2,h-k*2)
 }
 for(let j=0;j<=8;j++)for(let k=0;k<5;k++){
  const u=30+k*29+(j%2)*14,y=34+j*19
  star(c,u,y,5,12,4,i?'#95806b':'#aa8a72')
  star(c,u,y,2,6,6,i?'#b49d8c':'#876754')
 }
 for(let i=0;i<4200;i++)box(c,R.b(0,w),R.b(0,h),R.b(.5,4),1,i%2?'#ebc99644':'#2e1e2333')
})
// Views for individual picture frames. Keep a single tall arch between
// the low strip of roofs and the small street scene. The paintings in
// the darker room use a cooler palette and broad dry-brush strokes.
function passage(c){
 box(c,0,0,160,180,'#5b382a')
 for(let j=0;j<6;j++){
  const x=69+j*6.3,y=74+j*6,r=61-9*j
  const wall=['#985725','#f6ae57','#b46529','#fff1b7','#b1743b','#603821'][j]
  oval(c,x,y,r,r,wall)
  box(c,x-r,y,r*2,181-y-j*11,wall)
  polygon(c,j%2?'#ffdc83':'#e88a2e',[[x-r,y],[x-r+6,y+5],[x-r+6,172-11*j],[x+r,164-11*j],[x+r,169-11*j],[x-r,181-11*j]])
 }
}
function coast(c,R,w,h,i){
 const sunset=i===7||i===11
 const sky=sunset?'#d89768':'#c2d9d8',sea=sunset?'#795c84':'#3f8995'
 box(c,0,0,w,h,sky)
 for(let j=0;j<5;j++)oval(c,R.b(0,w),R.b(20,63),R.b(22,92),R.b(4,14),sunset?'#ffdca0':'#dae6df')
 oval(c,w*.482,54,17,17,'#fff4c7')
 for(let j=0;j<17;j++)oval(c,R.b(0,w),91,R.b(27,87),R.b(5,27),R.pick(['#839492','#729294','#597481']))
 box(c,0,89,w,96,sea)
 for(let j=0;j<113;j++)box(c,R.b(0,w),R.b(91,175),R.b(2,35),R.b(1,3),R.pick(['#fffade94','#fff9df60','#07273069']))
 if(i===7||i===12){
  for(let x=R.b(-20,18);x<w;x+=R.b(41,83)){
   const y=R.b(111,137),H=R.b(21,54)
   polygon(c,'#382f34',[[x-17,y],[x+18,y],[x+12,y+8],[x-8,y+8]])
   box(c,x,y-H,1,H,'#422d31')
   polygon(c,'#fff7e3',[[x,y-H],[x,y-5],[x-16,y-5]])
   polygon(c,'#ded4ad',[[x+2,y-H+4],[x+2,y-6],[x+13,y-6]])
  }
  return
 }
 // A sunlit lane opens abruptly to the water between two stucco walls.
 const light=i===2?'#eecc96':'#e8e3db'
 for(let s of [-1,1]){
  c.save()
  if(s>0){c.translate(w,0);c.scale(-1,1)}
  const b=w*.334
  polygon(c,light,[[0,0],[b,R.b(-18,31)],[b,113],[0,161]])
  polygon(c,i===2?'#ac7974':'#b4aba1',[[0,15],[b,37],[b,44],[0,26]])
  box(c,b*.407,74,12,28,'#284353')
  box(c,b*.301,62,3,76,'#9c715c')
  for(let j=0;j<84;j++){
   const x=R.b(0,b),y=R.b(34,104)-.456*x
   oval(c,x,y,5,4,j%3?R.pick(['#416d43','#749159','#274831']):R.pick(['#b53241','#da6656','#913539']))
  }
  c.restore()
 }
 polygon(c,light,[[0,165],[w*.45,115],[w*.628,115],[w,157],[w,h],[0,h]])
 for(let j=0;j<6;j++)box(c,w*.16,125+j*10,w*.63,4,j%2?'#9a8580':'#cabbab')
}
function rooftops(c,R,w,i){
 box(c,0,0,w,182,i?'#edc48e':'#a4c4cc')
 for(let j=0;j<30;j++)oval(c,R.b(-12,w),R.b(46,111),R.b(8,37),R.b(11,36),R.pick(['#848864','#769481','#586e75','#c09a6e']))
 for(let k=0;k<4;k++)for(let x=-14;x<w;x+=R.b(25,47)){
  const y=R.b(53,71)+k*29,W=R.b(26,55),H=R.b(11,31)
  box(c,x,y,W,49,R.pick(['#efdea5','#f3dfcd','#c0aea9','#cccaca']))
  polygon(c,R.pick(['#ba4932','#9a3d28','#d36833','#cd8044']),[[x-2,y],[x+14,y-H],[x+W-7,y-H-4],[x+W+3,y+5]])
  polygon(c,'#efe0bf',[[x+W-16,y+2],[x+W-7,y-H-4],[x+W+2,y+3]])
  box(c,x+5,y+8,6,12,'#4c413c');box(c,x+17,y+10,5,13,'#424044')
 }
}
function stillLife(c,R,w,h,i){
 box(c,0,0,w,h,R.pick(['#242d3b','#363734','#392731','#224739']))
 c.translate(w*.493,h*.49)
 const color=['#b95324','#b3414a','#48707c','#cfac64'][i%4]
 for(let j=0;j<11;j++){
  c.save()
  c.rotate(R.b(-.83,.83))
  const u=R.b(-.22,.22)*w
  polygon(c,j%2?'#a88d68':'#566348',[[u-4,78],[u+2,58],[u+3,-57],[u,-52]])
  for(let k=0;k<11;k++){
   const y=R.b(-58,24),x=u+R.b(-16,19)
   oval(c,x,y,R.b(2,6),R.b(5,18),y<-8?color:R.pick(['#6c885f','#2c513a','#8c844a']))
   if(k%2===1)oval(c,x,y-3,2,4,'#f9d091')
  }
  c.restore()
 }
}
export const salonPrint=i=>pic('632 salon '+i,i%3===0?234:156,182,(c,w,h)=>{
 const R=rng(2217+i)
 if(i===1)passage(c)
 else if(i===0||i===8)rooftops(c,R,w,i)
 else if([2,3,7,11,12].includes(i))coast(c,R,w,h,i)
 else stillLife(c,R,w,h,i)
 for(let j=0;j<1170;j++)box(c,R.b(0,w),R.b(0,h),R.b(.6,4),R.b(.4,2),j%2?'#772b182b':'#ffedc54a')
})
export const fishMenu=()=>pic('640 dinner card',282,452,(c,w,h)=>{
 const ink='#30271f'
 box(c,0,0,w,h,'#fff8ec')
 textFit(c,'Meyhouse',56,26,84,34,'Script',520,ink,0)
 textFit(c,'Chef’s Tasting Menu',184,27,153,20,'Serif',700,ink)
 textFit(c,'P A L O   A L T O',56,51,83,10,'Sans',550,ink)
 for(let [y,title,items] of [
  [75,'Meze',['Atom','Girit','Ahtapot','Köpoğlu','Humus','Sığır Dili']],
  [183,'Salata & Çorba',['Domates Roka','Çorba']],
  [245,'Mangal ve Fırın',['Levrek','Pirzola','Orfoz','Lokum']],
  [321,'Meyhouse Signatures',['Whole Fish of the Day','Karışık Kebap']],
  [389,'Sebze',['Karnıyarık','Sebzeli Alinazik']]
 ]){
  box(c,10,y-15,w-20,1,'#998b6f')
  textFit(c,title,w/2,y,234,18,'Serif',735,ink)
  for(let [j,s] of items.entries())textFit(c,s,j%2?206:74,y+27+22*Math.floor(j/2),122,13,'"Helvetica Neue","Arial",sans-serif',510,ink)
 }
})

// White, interlocking strokes run across the glazed tiles of the host
// stand. Restrict the strokes to a rounded field and leave some of the
// brown slip showing through brush marks and the grout.
function brush(c,R,x,y,w,h,color){
 c.save();c.translate(x,y);c.scale(w,h)
 c.strokeStyle=color;c.lineCap='round';c.lineJoin='round'
 const curves=[
  [[-14,14],[-21,2,-15,-15,-4,-13],[9,-10,3,6,-6,2],[-11,0,-7,-6,-3,-4],[5,-1,4,12,14,10],[21,7,12,-16,10,-19]],
  [[-17,1],[-17,17,-2,12,-6,-2],[-12,-18,-19,-4,-12,1],[5,10,15,-2,11,-11],[7,-16,1,-11,5,-5],[11,5,23,4,21,13]],
  [[-20,-8],[-13,-11,-2,-19,7,-9],[14,1,8,10,3,6],[-4,-2,6,-5,11,1],[14,7,11,17,-1,15],[-17,10,-4,1,-17,-8]],
  [[-14,-16],[-15,-2,-2,-5,-6,10],[-10,17,-20,5,-9,1],[-3,-2,7,9,12,5],[20,-4,3,-21,8,-7],[12,1,18,11,16,18]]
 ]
 const choice=R.pick(curves)
 c.beginPath();c.moveTo(...choice[0])
 for(let j=1;j<choice.length;j++)c.bezierCurveTo(...choice[j])
 c.lineWidth=R.b(4.5,7.7);c.stroke()
 c.restore()
}
export const ceramicBrush=()=>pic('640 ceramic brush',332,174,(c,w,h)=>{
 const R=rng(640)
 for(let x=0;x<w;x+=26)for(let y=0;y<h;y+=26){
  box(c,x,y,26,26,R.pick(['#624637','#584338','#503932','#392f28','#714b37']))
  box(c,x+2,y+2,24,1,'#966e52')
 }
 c.save()
 c.beginPath();c.ellipse(162,85,153,81,0,0,TAU);c.clip()
 for(let i=0;i<4;i++)for(let j=0;j<8;j++)
  brush(c,R,27+39*j+R.b(-4,4),33+35*i+R.b(-7,7),i%2?-1.1:1,j%2?-1.11:1,'#eee6da')
 c.restore()
 for(let x=0;x<w;x+=26)box(c,x,0,1.7,h,'#352a2389')
 for(let y=0;y<h;y+=26)box(c,0,y,w,1.7,'#30292790')
 for(let j=0;j<2800;j++)box(c,R.b(0,w),R.b(0,h),R.b(.5,3),1,'#e7dbc64e')
})
export const blueSalon=i=>pic('640 rear wall '+i,176,188,(c,w,h)=>{
 const R=rng(762+i)
 box(c,0,0,w,h,'#e8d8c1')
 if(i===0){
  for(let j=0;j<3;j++)for(let k=0;k<3;k++)
   brush(c,R,49+j*41,54+k*39,R.b(.72,1.2),j%2?-1.12:1.17,'#272625')
 }else if(i===1){
  box(c,15,28,146,132,'#744236')
  c.translate(88,94);c.rotate(-.14)
  polygon(c,'#dfcca9',[[-64,0],[-19,-36],[14,-34],[40,-8],[62,-31],[52,3],[64,26],[34,10],[18,21],[-34,14]])
  oval(c,-8,-4,36,19,'#253f47')
  oval(c,-38,-7,9,9,'#e0a37a');oval(c,-38,-7,5,5,'#221c16')
  for(let i=0;i<7;i++)box(c,-19+i*7,-16,2,25,'#b89666')
 }else{
  for(let j=0;j<3;j++){
   box(c,11+j*52,11,49,124,['#733827','#2b3751','#1d5354'][j])
   for(let k=0;k<5;k++)star(c,35+52*j,26+k*23,6,12,6,'#c49868')
   box(c,11+j*52,154,49,23,['#2b3751','#733827','#1d5354'][j])
  }
 }
})
