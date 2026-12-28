// Stepped tester tables and the aisle along the east wall.
// Every product is modeled in place, from the lipstick caps to
// the tilted mirrors of open compacts.
import {M,pi,rng,cos,tint} from './palette.js'
import {sign} from './atlas.js'
import {groups,testerLine,campaign,brass,gold,black,white} from './hamilton200Print.js'
import {pair} from './hamilton200Plan.js'

const m=M.METAL,c=M.CHROME,plastic=M.MATTE,lacquer=M.GLAZE
const cool=0xe1edf0,warm=0xffecd5,steel=0x70716f,coffee=0x483637
export function brushes(q,l,id,r){
 // Steel ferrules, tapered timber shafts and two sizes of bristle dome.
 const count=id%2?3:4
 q.box(0,.023,0,.096,.047,.063,black,m,31)
 q.front(0,.025,.032,.073,.007,white,m)
 for(let i=0;i<count;i++){
  const x=(i-(count-1)*.5)*.023,z=i%2?.014:-.011
  const y=r.b(.142,.192)
  if(l<2){
   q.box(x,.5*y,z,.014,y,.014,black,m)
   q.box(x,y,z,.024,.041,.023,coffee,plastic)
   continue
  }
  const X=x*1.786,k=i%2?gold:steel
  q.pipe([x,.034,z],[X,y,z*1.419],.006,black,m,.008,5,false)
  q.pole(X,z*1.419,y-.041,.042,.01,k,c,.012,5,false)
  q.pole(X,z*1.419,y,.029,.012,coffee,M.FABRIC,.019,6,false)
  q.pole(X,z*1.419,y+.029,.012,.019,i%2?0x936151:0x816043,M.FABRIC,.007,6)
 }
}
function single(q,l,i,id,r,stand=true){
 const h=r.b(.138,.176),x=(i%3-1)*.008
 const [,,,,colors]=groups[id]
 const col=colors[i%colors.length]
 q.box(0,.019,0,.048,.037,.055,black,m)
 q.pole(x,0,.028,.078,.015,id%2?brass:black,m,.016,7,false)
 q.pole(x,0,.103,.028,.014,gold,m,.014,7,false)
 q.pole(x,0,.131,h-.118,.013,col,plastic,.011,8)
 if(!stand)return
 // Tip of the sample beside its capped stock.
 const p=q.sub(-x,.055)
 p.pole(0,0,.009,.067,.018,black,m,.016,8)
 p.pole(0,0,.073,.032,.012,brass,m,.012,8)
 p.pole(0,0,.104,.027,.011,tint(col,1.031),plastic,.009,7)
}
function compact(q,l,i,k,tr){
 const flat=i%4===1
 q.pole(0,0,.003,.014,.047,black,m,.048,10)
 q.pole(0,0,.016,.007,.046,tr,m,.046,10)
 q.pole(0,0,.023,.002,.039,k,M.MATTE,.039,10)
 if(flat)return
 const y=.079
 q.disk(0,y,-.039,.053,.054,black,m,13)
 q.disk(0,y,-.038,.047,.046,tr,m,13)
 q.disk(0,y,-.037,.041,.041,cool,c,13)
 if(l===2)q.pipe([-.025,.023,-.039],[.025,.023,-.039],.005,tr,m)
}
function gel(q,l,r,id,k,tr){
 const goldBand=id===6||id===11
 const h=r.b(.121,.175),rad=r.b(.031,.042)
 q.pole(0,0,0,h,rad,k,lacquer,rad,8)
 q.pole(0,0,h,.033,rad*.547,tr,m,rad*.414,7)
 if(l===2){
  if(goldBand)q.box(.011,h+.038,.002,.051,.013,.019,black,m,29)
  q.front(0,h*.459,rad+.001,rad*1.491,h*.487,white,plastic)
  q.front(0,h*.501,rad+.002,rad*1.121,.007,black,m)
  q.front(0,h*.433,rad+.002,rad*.873,.004,steel,m)
 }
}
function warmCase(q,r,k,tr,free){
 const h=r.b(.084,.11)
 // Low wide cream jars, flared pots and matte tinted screw caps.
 q.pole(0,0,0,h*.745,.048,k,plastic,.052,8)
 q.pole(0,0,h*.742,.023,.053,tr,m,.052,9)
 q.front(0,h*.381,.053,.069,.026,free?white:coffee,plastic)
 if(free)q.front(0,h*.396,.054,.051,.008,black,m)
}
function tube(q,r,k){
 const h=r.b(.142,.179)
 q.pole(0,0,.003,.031,.018,tint(k,.74),plastic,.017,6)
 q.pole(0,0,.029,h-.032,.022,k,plastic,.039,7)
 q.box(0,h,.002,.077,.012,.063,k,plastic,21)
 q.front(0,h*.693,.039,.059,.018,white,plastic)
 q.front(0,h*.692,.041,.041,.009,coffee,m)
}
function perfume(q,l,r,i,k,tr){
 const h=r.b(.072,.13),wide=i%3===0,rad=wide?.043:.036
 if(wide){
  q.pole(0,0,.003,h,rad,k,lacquer,rad,10)
  q.pole(0,0,h,.025,rad,gold,lacquer,.014,10,false)
 }else{
  const b=i%4?.074:.093
  q.box(0,h/2,0,b,h,.041,k,lacquer,31)
  q.box(0,.009,0,b+.005,.018,.046,0xc2bdba,c,31)
  q.front(-.423*b,.512*h,.021,.006,h*.85,cool,c)
  q.pole(0,0,h,.017,.017,gold,m,.016,8)
 }
 q.pole(0,0,h+.016,.029,.024,tr,m,.024,8)
 if(i%4===1)q.ball(0,h+.047,0,.029,gold,c,.018,.023,7)
 else if(i%4===2)q.box(0,h+.043,0,.072,.028,.037,black,m,31)
 if(l===2){
  const z=wide?.043:.022
  q.front(0,h*.569,z,.054,.046,white,m)
  q.front(0,h*.607,z+.001,.034,.006,black,m)
  q.front(0,h*.464,z+.001,.014,.004,steel,m)
 }
}
function carton(v,l,r,h,col,tr,k,wide=.081){
 // Some products are still boxed. Use the same color as the row of
 // testers and keep a little space between the individual boxes.
 const w=wide*r.b(.783,1.079),d=r.b(.055,.077)
 v.box(0,h/2,0,w,h,d,k,plastic,31)
 v.front(0,h*.905,d*.5+.001,w,.029,tr,m)
 if(l===2){
  v.front(0,h*.672,d*.5+.002,w*.793,.021,white,plastic)
  v.front(0,h*.657,d*.5+.003,w*.463,.006,black,m)
  v.front(0,h*.203,d*.5+.001,w*.722,.009,col,m)
 }
}
function tintStick(v,r,i,k,tr){
 const h=r.b(.094,.132)
 if(i%2===1){
  v.pole(0,0,.008,h,.017,k,lacquer,.016,7)
  v.pole(0,0,h,.048,.016,tr,m,.016,7)
 }else{
  v.box(0,h/2,0,.045,h,.047,k,lacquer,31)
  v.box(0,h+.025,0,.047,.051,.051,tr,m,31)
 }
 v.front(0,h*.521,.025,.03,.014,white,m)
 if(i%3===1){
  v.pole(-.039,.037,.004,h*.637,.014,black,m,.014,6)
  v.pole(-.039,.037,h*.64,.023,.013,tr,m,.012,6)
  v.pole(-.039,.037,h*.64+.023,.014,.011,k,plastic,.01,6)
 }
}
function nail(v,r,i,k,tr){
 const y=r.b(.045,.068)
 v.box(0,y*.507,0,.048,y,.05,k,lacquer,31)
 v.pole(0,0,y,.066,.02,i%2?black:tr,m,.018,7)
 v.front(0,y*.441,.026,.024,.015,white,m)
 v.front(0,y*.477,.027,.017,.003,coffee,m)
}
export function testPart(v,l,r,id,i,row,size=1){
 const [, ,tone,tr,palette]=groups[id],j=(i+row*3)%palette.length
 const color=tint(palette[j],r.b(.929,1.076))
 if(l<2||size===0){
  carton(v,1,r,r.b(.117,.194),tone,tr,color)
 }else if(id>=17)perfume(v,l,r,i+row*4,color,i%2?tr:gold)
 else if(id===12||id===5)brushes(v,l,id,r)
 else if(id===0)single(v,l,i,id,r,row%2===0)
 else if(id===9)nail(v,r,i,color,tr)
 else if(id===3||id===1||id===2&&row>=2)tintStick(v,r,i,color,tr)
 else if(id===2||id===4||id===10)compact(v,l,i,color,tr)
 else if(id===6||id===11&&row%2===0||id===8&&row===1)gel(v,l,r,id,color,i%3?tr:steel)
 else if(id===7&&row<2||id===13)tube(v,r,color)
 else warmCase(v,r,color,id===8||i%3===1?white:tr,i%2)
}
function run(q,l,w,id,key,row,z,box=false){
 const [,,col,tr,palette]=groups[id]
 const cases=box||row===0
 const n=Math.floor(w/(cases?.105:id>=17?.223:.144))
 const r=rng(2335+key*357+row*76),i0=(row+key)%7
 const k=1+Math.floor(r()*4),space=w/n
 for(let i=0;i<n;i++){
  if(i>1&&i<n-1&&(i+k===n||i===k)&&r()<.527)continue
  const x=(i-(n-1)/2)*space
  const j=cases?i+i0:i
  const angle=Math.abs(r.b(-.146,.143))*(i%2?1:-1)
  const p=q.sub(x,z+r.b(-.015,.013),angle)
  if(cases)carton(p,l,r,.147+.013*cos(row+i*.627),col,tr,palette[j%palette.length])
  else{
   const simple=l===1||i%5===3&&row<2
   testPart(p,l,r,id,j,row,simple?0:1)
   if(l===2&&i%2&&id>=17)carton(p.sub(-.037,-.126),l,r,r.b(.139,.216),col,tr,white,.091)
  }
 }
}
function shelfTicket(q,w,id,tr){
 // Tiny printed sampler keys face the customer above the drawers.
 const n=Math.min(10,Math.max(5,Math.round(w/.184)))
 const length=Math.min(.681,w*.41)
 q.front(0,0,0,length,.066,white,M.SIGN,testerLine(id,n))
 for(let s of pair)q.front(s*(w*.387),0,.001,w*.154,.009,tr,m)
}
function testerTable(q,l,id,w,key){
 const [brand,,col,tr,palette]=groups[id]
 const cream=col===black?white:tr
 q.box(0,.339,.251,w,.5,.496,col,m,29)
 q.front(0,.159,.501,w-.022,.084,tint(tr,.816),m)
 q.box(0,.601,.264,w+.025,.068,.526,cream,m,29)
 for(let side of pair){
  q.front(side*w*.244,.344,.508,w*.468,.248,tint(col,1.19),plastic)
  q.box(side*w*.244,.411,.515,.231,.012,.029,steel,m)
 }
 // Lower tiers project further. Dark wells frame the card and testers.
 const skin=id===6||id===7||id===8||id===11
 const rows=skin?4:3
 let y=.612
 for(let j=0;j<rows;j++){
  const dz=.497-j*.115,h=skin?.219:.196,z=.458-j*.115
  if(j){
   q.box(0,y-.052,dz*.5+.002,w,.183,dz-.002,col,m,29)
   q.box(0,y+.034,dz*.5+.005,w+.015,.039,dz+.009,cream,m,29)
  }
  if(l&&j===0){
   const r=rng(id*922+key)
   const color=r.pick(palette),idx=key%2
   q.box(w*.344,.682,.392,.321,.089,.025,tint(color,.89),plastic)
   q.front(w*.344,.683,.406,.291,.081,white,M.SIGN,testerLine(id,6))
   q.front(-w*.121,.641,.504,w*.502,.029,warm,M.GLOW)
   if(l===2&&!idx)q.box(-w*.352,.687,.397,.233,.088,.018,color,plastic,29)
  }
  if(l)run(q.sub(0,0,0,j===0?.635:y+.055),l,j===0?w-.129:w-.102,id,key,j,j===0?.462:z,false)
  y+=h
 }
 const Y=y+.004
 q.box(0,Y-.094,.044,w,.156,.086,col,m,29)
 q.box(0,Y+.067,.051,w,.202,.098,col,m,29)
 q.front(0,Y-.029,.106,w-.016,.014,cool,M.GLOW)
 sign(q,0,Y+.087,.109,w*.83,.119,brand,cream,'Sans',574,6,true)
 if(!l)return
 q.box(0,.54,.511,w-.038,.084,.018,black,m,29)
 shelfTicket(q.sub(0,.523,0,.539),w,id,tr)
 if(!skin){
  // A tray of flat, numbered shades along the lip of the top riser.
  const n=Math.round(w/.096)
  for(let i=0;i<n;i++)q.front(((i+.5)/n-.5)*(w-.035),Y+.003,.11,.074,.024,palette[i%palette.length],plastic)
 }
}
export function island(q,l,w,left,right,key){
 q.box(0,.046,0,w-.112,.086,.859,black,m,29)
 testerTable(q,l,left,w,key*2+1)
 testerTable(q.sub(0,0,pi),l,right,w,key*2+2)
 for(let s of pair){
  const p=q.sub(s*(w*.5+.019),0,-s*pi/2)
  p.box(0,.694,0,1.045,1.269,.044,black,m,29)
  if(!l)continue
  p.box(0,.671,.028,.659,1.206,.037,white,m,29)
  const i=[2,0,1,4,5,3][(key+(s+1)*.5)%6]
  p.front(0,.671,.048,.635,1.172,white,M.SIGN,campaign(i))
 }
}
export function wallCase(q,l,w,id,key){
 const [brand,title,col,tr,palette]=groups[id]
 const tall=w>1.345,fragrance=id>=17,h=tall?2.683:2.33
 const head=title
 q.box(0,h*.5,.038,w,h,.117,col,m,29)
 q.box(0,.214,.263,w,.394,.519,black,m,29)
 q.box(0,.448,.271,w+.018,.061,.571,tr,m,29)
 q.box(0,h-.233,.17,w,.452,.292,black,m,29)
 q.front(0,h-.215,.319,w-.069,.394,col,m)
 sign(q,0,h-.218,.323,w*.82,Math.min(.194,w*.128),brand,white,'Sans',626,5,true)
 for(let s of pair){
  q.box(s*(w*.5-.016),.498*h,.254,.046,h-.029,.496,black,m)
  q.box(s*(w*.5-.047),.498*h,.478,.014,h-.341,.018,warm,M.GLOW)
 }
 if(!l)return
 const narrow=w<1.511
 const pct=fragrance?.722:narrow?.895:.737
 const panel=(w-.143)*pct
 const center=narrow?0:((key%2)?.5:-.5)*(w-.126-panel)
 const angle=narrow?0:-(Math.sign(center))
 const a=q.sub(center,0)
 a.box(0,h*.5-.019,.117,panel,h-.758,.062,fragrance?0xebe2d3:0xf1e8df,m)
 for(let s of pair)a.box(s*panel*.5,h*.5,.161,.036,h-.791,.119,tr,m)
 const n=fragrance?4:tall?5:4
 const step=(h-.894)/(n+.38)
 for(let j=0;j<n;j++){
  const y=.517+j*step
  const v=a.sub(0,0,0,y)
  v.box(0,0,.321,panel-.015,.048,.433,black,m,29)
  v.box(0,.027,.32,panel-.026,.017,.426,white,m,29)
  v.front(0,.006,.539,panel-.019,.017,warm,M.GLOW)
  run(v.sub(0,0,0,.038),l,panel-.087,id,key+23,j,.401,false)
  if(l===2){
   const ord=palette[j%palette.length]
   for(let i=-2;i<=2;i++){
    v.front(i*panel*.183,-.028,.542,.057,.035,white,m)
    v.front(i*panel*.183,-.029,.544,.039,.014,i===1?ord:col,m)
   }
  }
 }
 if(!narrow){
  const width=w-.234-panel,u=q.sub(angle*(w*.5-width*.5-.071),.253)
  const j=fragrance?(id===17?4:1):id===8||id===11?5:id===6?3:2
  const h1=Math.min(width*2,1.469)
  u.box(0,1.429,0,width+.016,1.884,.124,black,m)
  u.front(0,1.555,.066,width-.014,h1,white,M.LIT,campaign(j))
  sign(u,0,.793,.065,width*.833,.065,head,white,'Sans',633,3,true)
  for(let r=0;r<4;r++){
   const x=.089*(r-1.5)
   u.box(x,.609,.146,.073,.139,.086,palette[r%palette.length],m)
   u.front(x,.631,.191,.062,.032,white,m)
  }
 }
 q.front(0,.179,.525,w-.088,.043,tr,m)
}
