// Small pastries for the two glass-front cases and for the café tables.
// Their size is tied to the serving plates and the folded paper labels.
import {pi,TAU,sin,cos,rng,tint,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {paper} from './millwork.js'

const gilt=0xd6a758,shell=0xffebd1,ganache=0x512718
const berries=[0x342143,0x331e31,0x9f2028,0x5f1720,0xb41926,0x46354a]
const colors=[0x891726,0xc38849,0xcfd996,0x874024,0xe2b54f,0xf3c699,0xa32b2c,0xf5d2b1]
export const cartouche=(full=true)=>pic('107 crest '+(full?1:0),full?374:155,174,(g,w,h)=>{
 g.translate(w/2,93)
 g.strokeStyle='#fff'
 g.fillStyle='#fff'
 g.lineWidth=3
 for(let r of [55,61]){
  g.beginPath();g.arc(0,0,r,0,TAU);g.stroke()
 }
 textFit(g,'M',0,0,84,77,'Fraunces',580,'#fff',0,true)
 g.beginPath()
 for(let [x,y]of [[-28,-79],[-16,-70],[-14,-82],[-6,-72],[0,-89],[6,-72],[15,-82],[17,-70],[28,-79],[21,-64],[-21,-64]])g.lineTo(x,y)
 g.closePath();g.fill()
 if(!full)return
 for(let s of [-1,1]){
  g.save();g.scale(s,1)
  for(let d of [0,10]){
   g.beginPath();g.moveTo(48,56-d)
   g.bezierCurveTo(99,45-d,84,-27-d,128,-29-d)
   g.bezierCurveTo(191,-29-d,206,63-d,136,66-d)
   g.bezierCurveTo(93,64-d,104,7-d,138,8-d)
   g.bezierCurveTo(159,8-d,161,38-d,145,36-d)
   g.stroke()
  }
  g.beginPath();g.moveTo(21,66)
  g.bezierCurveTo(92,54,50,-55,96,-48);g.quadraticCurveTo(116,-46,103,-34);g.stroke()
  g.beginPath();g.moveTo(67,-21);g.quadraticCurveTo(42,-39,65,-57);g.quadraticCurveTo(74,-47,67,-21);g.fill()
  g.restore()
 }
 for(let i=-2;i<=2;i++){
  g.beginPath()
  for(let j=0;j<10;j++){let a=j*pi/5-pi/2,r=j%2?3:8;g.lineTo(23*i+r*cos(a),72+r*sin(a))}
  g.fill()
 }
})

const names=[
 'Fruit Tart','Butter Croissant','Pistachio Tart','Opera Classic','Mango Passion Fruit',
 'Macaron','Strawberry Tart','Éclair Vanille','Éclair Chocolat','Pain au Chocolat',
 'Ube Tart','Bisou','Spiral Croissant','Tiramisu','Choux à la Crème','Crème Brûlée'
]
function rosette(f,x,y,z,c,n=5){
 for(let i=0;i<n;i++){
  const a=i*TAU/n,r=.011
  f.pipe([x+.009*cos(a),y,z+.009*sin(a)],[x+.006*cos(a+.9),y+.023+i*.002,z+.006*sin(a+.9)],r,c,M.MATTE,.003,5)
 }
}
function tart(v,k,l,R){
 const c=colors[k%8],n=l===2?12:7
 const r=.049+R()*.004
 v.pole(0,0,.002,.026,r*.935,0xc28b53,M.MATTE,r,n)
 v.pole(0,0,.022,.006,r-.004,k===15?0xb96013:shell,M.MATTE,r-.004,n)
 if(!l||k===15)return
 if(k===0){
  for(let i=0;i<6;i++){
   let a=i*2.399,h=i>=4?.054:.041
   const d=i>=4?.014:.032
   v.ball(d*cos(a),h,d*sin(a),.015,berries[i],M.METAL,i>=4?.021:.014,.015,5)
  }
  v.pipe([.016,.034,-.021],[-.006,.075,-.038],.014,gilt,M.METAL,.008,5)
  return
 }
 const fruit=k===10?0x985d91:c
 v.ball(0,.029,0,r-.002,fruit,M.METAL,.043,r-.002,8)
 if(l===2){
  for(let i=0;i<11;i++){
   const a=TAU*i/11
   v.pole(.043*cos(a),.043*sin(a),.026,.011,.006,R.pick([0xe0bf6d,0xfff0bf,0xc39457]),M.MATTE,.009,5)
  }
  if(k===6||k===10)rosette(v,0,.068,0,0xfff0d0)
  else{
   v.pole(0,0,.07,.006,.018,k===2?ganache:shell,M.METAL,.018,8)
   v.ball(.008,.077,0,.005,gilt,M.CHROME,.004,.009,4)
  }
 }
}
function pastry(v,k,l,R){
 if([0,2,4,6,10,15].includes(k)){tart(v,k,l,R);return}
 if(k===1||k===9){
  const n=k===1?9:7
  for(let j=0;j<n;j++){
   const a=j-(n-1)/2,r=k===1?.042-.0065*Math.abs(a):.033
   const p=v.sub(a*.015,.002*a*a,a*.134)
   p.pipe([-.011,r*.907,0],[.011,r*.907,0],r,tint(0xcd7433,R.b(.9,1.13)),M.MATTE,r*.87,l===2?8:5)
  }
  if(k===9)for(let s of [-1,1])v.ball(.061,.021,.023+s*.014,.011,ganache,M.MATTE,.016,.012,6)
  return
 }
 if(k===3){
  for(let i=0;i<7;i++)v.box(0,.0055+i*.01,0,.123,.01,.061,i%2?shell:i===6?ganache:0x905537,i===6?M.METAL:M.MATTE,i===6?31:15)
  v.pipe([.009,.072,-.014],[.037,.097,-.026],.01,gilt,M.METAL,.005,5)
  return
 }
 if(k===7||k===8){
  v.ball(0,.02,0,.073,0xc98e53,M.MATTE,.023,.031)
  v.ball(0,.03,0,.071,k===7?0xe2bc8b:ganache,M.METAL,.017,.028)
  for(let i=0;i<5;i++)v.ball(i*.022-.044,.054,-.005*cos(i*3.14),.015,k===7?shell:0x995e4a,M.MATTE,.019,.018,5)
  v.disk(-.041,.072,.008,.014,.014,ganache,M.METAL,8)
  return
 }
 if(k===11){
  for(let i=0;i<3;i++)v.pole(0,0,.002+.026*i,.024,.053-.01*i,0xf8cbbe,M.MATTE,.052-.01*i,12)
  v.ball(.011,.086,-.007,.013,0x93494c,M.MATTE,.021,.009,6)
  return
 }
 if(k===12){
  v.pipe([0,.065,-.034],[0,.065,.034],.068,0xb86d34,M.MATTE,.067,14)
  if(l===2)for(let i=0;i<5;i++)v.ring(0,.065,.034+i*.0003,.056-i*.011,.056-i*.011,.0058,0xe0a555,M.MATTE,13,0,TAU)
  v.ball(.016,.121,.016,.046,R.pick([0xc1b065,0x642916]),M.METAL,.023,.029)
  if(l===2)v.ball(.041,.096,.029,.013,ganache,M.METAL,.031,.01,6)
  return
 }
 if(k===13){
  v.pole(0,0,.001,.071,.078,0x9f6c56,M.MATTE,.077,14)
  for(let i=0;i<13;i++){
   let a=TAU*i/13
   v.pole(.073*sin(a),.073*cos(a),.001,.076,.013,0xd3935e,M.MATTE,.015,6)
  }
  v.pole(0,0,.032,.019,.091,0x762734,M.FABRIC,.091,14)
  for(let s of [-1,1])v.ball(s*.019,.039,.096,.021,0x842731,M.FABRIC,.011,.008,5)
  return
 }
 if(k===14){
  v.ball(0,.037,0,.054,0xb57c43,M.MATTE,.041,.054)
  v.pole(0,0,.062,.013,.041,shell,M.MATTE,.034,9)
  rosette(v,0,.071,0,paper)
  v.ball(.029,.086,0,.015,0x9e1529,M.METAL,.017,.011,6)
  return
 }
 const c=R.pick([0xe9bae0,0xd0827f,0x96b889,0xffe2bf,0xc28953])
 v.pole(0,0,.016,.013,.031,shell,M.MATTE,.031,9)
 for(let i of [0,1])v.ball(0,.013+i*.019,0,.034,c,M.MATTE,.013,.034,8)
}
export function trays(q,l){
 const r=rng(365447)
 for(let j=0;j<2;j++)for(let i=0;i<8;i++){
  const k=[[12,9,14,5,1,15,8,13],[3,0,4,7,11,2,10,6]][j][i]
  const p=q.sub(-2.84+i*.521,.151*j*2-.154+r.b(-.013,.013),r.b(-.066,.044),.921)
  const A=j===0,h=A?.135+.069*(i%3):i%3===1?.066:.012
  if(A||h>.054){
   p.pole(0,0,.001,.012,.093,tint(shell,.921),M.TRAVERTINE,.086,10)
   p.pole(0,0,.01,h-.009,.036,0xf2ded3,M.TRAVERTINE,.024,8)
   p.pole(0,0,h-.02,.022,.018,shell,M.TRAVERTINE,.079,9)
  }
  p.pole(0,0,h,.013,.124,gilt,M.METAL,.153,14)
  p.pole(0,0,h+.012,.007,.153,0xfff6df,M.TRAVERTINE,.151,14)
  if(!l)continue
  const m=k===13?1:k===5?8:k===12||k===7||k===8||k===1?2:3
  for(let t=0;t<m;t++){
   const a=TAU*t/m+.637
   const x=m===1||m===2?0:m>4?Math.cos(a)*.103:.071*cos(a)
   const z=m===2?t*.105-.052:m>4?.103*sin(a):m===1?0:.071*sin(a)
   const v=p.sub(x,z,r.b(-.237,.228),h+.021)
   if(k!==5)v.box(0,.001,0,k===13?.195:k===3||k===8||k===7?.148:.112,.002,k===13?.191:m===2?.094:.105,0xe8c383,M.METAL,16)
   if(l>1||!A)pastry(v,k,l,r)
   else v.pole(0,0,0,.091,.055,colors[k%8],M.MATTE,.049,8)
  }
  if(l===2){
   const f=p.sub(.146,.075)
   f.pole(0,0,0,h+.076,.005,gilt,M.METAL)
   f.box(0,h+.071,0,.159,.074,.013,gilt,M.METAL)
   f.front(0,h+.071,.008,.152,.067,paper)
   sign(f,0,h+.077,.01,.144,.029,names[k],0x56372b,'Fraunces',590,0)
   f.front(0,h+.054,.009,.061,.003,gilt)
  }
 }
}
export function dessert(v,l){
 v.box(0,.006,0,.164,.016,.164,paper,M.TRAVERTINE)
 v.box(0,.014,0,.129,.003,.129,0xe6bb65,M.METAL,16)
 v.pole(0,0,.017,.044,.047,0x891827,M.METAL,.046,12)
 v.ball(0,.059,0,.046,0x911326,M.METAL,.012,.046,8)
 for(let i=0;i<3;i++)v.ball(.018*sin(i*2),.077,.019*cos(i*2),.012,berries[i],M.METAL,.013,.012,6)
}
