// Cast-iron corners on University. Each pair of faces looks back into
// the junction. The arm-local +z axis sees vehicles on the far approach,
// the other face along -x sees the cross street.
import {pi,TAU,cos,sin,round,M} from './palette.js'
import {pic,textFit} from './atlas.js'
const iron=0x23292a,green=0x303932,light=0x575c56,top=8.312
const signs=0xf7f4ea
export function emersonFoot(axis,theta){
 if(axis)return cos(theta)>0?[-7.481,-8.789]:[7.129,9.169]
 return sin(theta)>0?[7.024,-9.128]:[-7.383,8.774]
}
function marker(f,name,y){
 const tokens=name.toUpperCase().split(' '),type=tokens.pop(),street=tokens.join(' ')
 const suffix=type==='AVENUE'?'AVE':'ST',u=type==='AVENUE'
 const w=(u?1.716:1.297)+(street.length-7)*.041,h=.236
 const W=round(w/h*50)
 const uv=pic('ivory/'+name,W,50,(c,width,height)=>{
  c.fillStyle='#ebe8df'
  c.fillRect(0,0,width,height)
  c.strokeStyle='#292a2a';c.lineWidth=1.57;c.strokeRect(2,2,width-4,height-4)
  let pad=u?59:37
  textFit(c,street,(width-pad+4)*.5,26,width-pad-14,35,'Narrow',620,'#171b20',2)
  textFit(c,suffix,width-pad*.5-3,19,pad-10,21,'Narrow',620,'#202324',1)
 })
 f.box(0,y,.108,w+.017,h+.023,.028,light,M.METAL)
 f.front(0,y,.124,w,h,0xffffff,M.SIGN,uv)
 const back=f.sub(0,-.108,pi)
 back.box(0,y,0,w+.017,h+.023,.028,light,M.METAL)
 back.front(0,y,.016,w,h,0xffffff,M.SIGN,uv)
 for(let j of [-1,1])f.box(.211*j,y,.089,.078,h,.041,green,M.METAL)
}
function parking(f){
 const plate=pic('turquoiseParking',224,199,(c,w,h)=>{
  c.fillStyle='#028b92';c.fillRect(0,0,w,h)
  c.strokeStyle=c.fillStyle='#f5faf4'
  c.lineWidth=3;c.strokeRect(5,5,w-10,h-10)
  textFit(c,'P',64,80,94,109,'Sans',770,'#f5faf4')
  textFit(c,'PARKING',111,162,175,26,'Narrow',650,'#f5faf4',3)
  c.save();c.lineWidth=10;c.lineCap='square'
  const path=(...points)=>{
   c.beginPath();c.moveTo(...points[0])
   for(let p of points.slice(1))c.lineTo(...p)
   c.stroke()
  }
  path([122,100],[197,100]);path([181,82],[198,100],[181,117])
  path([136,100],[136,49]);path([117,64],[136,43],[155,64])
  c.restore()
 })
 f.box(0,5.229,.156,.85,.751,.039,0xb9bfbf,M.METAL)
 f.front(0,5.229,.179,.844,.739,0xffffff,M.SIGN,plate)
 for(let d of [-1,1]){
  f.box(0,5.229+d*.239,.103,.157,.074,.09,light,M.METAL)
  f.disk(0,5.229+d*.309,.182,.009,.009,0x737873,M.METAL,5)
 }
}
function flag(f,code,level){
 const w=.691,h=1.786,P=5.614
 const ink=pic('downtownFlag/'+code,144,373,(c,W,H)=>{
  let cream=code?'#efeacc':'#f5f1e0',deep=code?'#274736':'#28414c'
  c.fillStyle=code?'#aebb5c':'#6c9faa';c.fillRect(0,0,W,H)
  c.fillStyle=cream;c.beginPath();c.arc(72,81,55,0,TAU);c.fill()
  c.fillStyle=deep
  for(let j=0;j<3;j++){
   let x=42+j*29,y=[92,45,76][j]
   c.fillRect(x-2,y,4,136-y)
   for(let i=0;i<5;i++){
    let a=i===0?7:12,d=a+i*1.8
    let t=y+(136-y)*i*.149
    c.beginPath();c.moveTo(x,t-9)
    c.lineTo(x+d,t+13);c.lineTo(x-d,t+13);c.fill()
   }
  }
  c.fillRect(0,127,W,8)
  textFit(c,'DOWNTOWN',72,165,121,17,'Narrow',640,deep,2)
  textFit(c,'Palo',72,215,121,51,'Fraunces',580,cream)
  textFit(c,'Alto',72,272,124,52,'Fraunces',580,cream)
  c.fillStyle=deep;c.fillRect(0,318,W,55)
  textFit(c,'CALIFORNIA',72,345,120,14,'Narrow',630,cream,3)
 })
 for(let d of [P,P+h])f.pipe([0,d,0],[w+.212,d,0],.023,light,M.METAL,.019,8)
 let segs=level===2?9:3
 // Keep the cotton very slightly slack between the mounting arms.
 for(let d of [0,pi]){
  let p=f.sub(d?w+.35:0,0,d)
  for(let j=0;j<segs;j++){
   let t=j/segs,T=(j+1)/segs
   const pt=(t,y)=>p.p(.175+w*t,P+y*h,.004+.018*sin(t*TAU)-.014*sin(t*2*TAU))
   let uv=[ink[0]+t*(ink[2]-ink[0]),ink[1],ink[0]+T*(ink[2]-ink[0]),ink[3]]
   p.b.quad(pt(t,0),pt(T,0),pt(T,1),pt(t,1),0xffffff,M.SIGN,null,[uv[0],uv[1],uv[2],uv[3]])
  }
 }
}
function lamp(f,l){
 const E=1.706,n=l===2?19:7
 const curve=t=>[0,top+.419*t+.437*sin(t*pi*.866),E*t]
 let a=curve(0)
 for(let j=1;j<=n;j++){
  let b=curve(j/n)
  f.pipe(a,b,.039-.013*j/n,green,M.METAL,.039-.013*j/n,7,false)
  a=b
 }
 f.pipe([0,top-.301,0],curve(.53),.017,green,M.METAL,.02,6)
 const Y=a[1]
 for(let [h,z,r,R,col] of [[.027,-.019,.053,.068,light],[.143,-.148,.049,.029,green],[.086,-.233,.157,.05,green],[.129,-.361,.239,.148,green],[.029,-.392,.253,.25,light],[.035,-.429,.198,.201,0xffedbf]]){
  f.pole(0,E,Y+z,h,r,col,col===0xffedbf?M.GLOW:M.METAL,R,13)
 }
 f.ball(0,Y-.43,E,.173,0xffdfa2,M.GLOW,.148,.173,9)
 if(l===2)for(let j=0;j<6;j++){
  let a=TAU*j/6
  f.pipe([.212*cos(a),Y-.421,E+.212*sin(a)],[.057*cos(a),Y-.582,E+.057*sin(a)],.008,iron)
 }
 f.pole(0,E,Y-.62,.07,.05,iron,M.METAL,.074,8)
}
export function avenueSignal(f,{axis,cross,name,main},l,head,pedestrian){
 const n=l===2?17:9
 f.pole(0,0,0,top,.117,iron,M.METAL,.073,n)
 if(l){
  for(let [y,r,h,R] of [[0,.296,.064,.276],[.069,.251,.047,.244],[.111,.246,.078,.218],[.191,.226,.316,.169],[.503,.179,.048,.175],[.551,.163,.135,.124],[.681,.144,.037,.136],[.712,.121,.13,.104]]){
   f.pole(0,0,y,h,r,green,M.METAL,R,n)
  }
  for(let y of [.072,.109,.138,.457,.534,.668,.731,.885,1.612,2.608,3.232,4.42,5.626,7.425,top-.041]){
   let r=y<.191?.253:y<.567?.182:y<.9?.141:.141-y*.004
   f.pole(0,0,y,.027,r,light,M.METAL,r,n)
  }
  if(l===2)for(let i=0;i<16;i++){
   let a=i*TAU/16,x=cos(a),z=sin(a)
   f.pipe([.215*x,.19,.215*z],[.167*x,.484,.167*z],.016,iron,M.METAL,.011,5)
   if((i&1)===0)f.pole(.249*x,.249*z,.064,.042,.026,light,M.METAL,.023,6)
  }
  f.pole(0,0,top,.046,.118,green,M.METAL,.107,n)
  f.ball(0,top+.113,0,.069,green,M.METAL,.112,.069,n)
 }
 for(let i of [0,1]){
  const g=f.sub(0,0,i*pi/2)
  const direction=i?!axis:axis
  head(g.sub(.017*(i?1:-1),.309,0,3.683),l,direction)
  pedestrian(g.sub(.013*(i?1:-1),.158),l,direction)
  if(!l)continue
  for(let y of [1.09,1.422,2.489,2.86,3.216,4.166]){
   const z=y>3?.435:y<2?.278:.356
   g.pipe([0,y,.028],[0,y,z],y>3?.038:.029,green,M.METAL,.035,7)
  }
  marker(g,i?name:cross,i?4.417:4.688)
 }
 if(!l)return
 const emFacing=f.sub(0,0,axis?pi/2:0)
 if(main){
  // Face the parking plate to Emerson, on the two sides that carry
  // inward traffic. Aim the pendant arm into the intersection.
  parking(emFacing.sub(0,0,pi))
  flag(f.sub(0,0,axis?pi:0),axis?1:0,l)
 }
 lamp(f.sub(0,0,pi/4),l)
}

