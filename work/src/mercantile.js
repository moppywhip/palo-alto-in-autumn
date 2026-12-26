// Displays for the 281 shop. Original autumn animals, folded flannel,
// stationery, water bottles and self-care packaging. Coordinates in metres,
// shelf origin is at the floor, the stocked side faces +Z.
import {M,cos,sin,pi,TAU,rng,tint,hex} from './palette.js'
import {sign,textFit,pic} from './atlas.js'
const ink=0x3c353c,milk=0xfff9ed,blush=0xf3ab9d,rose=0xd42b43
const sets=[
 [0xf09fa3,0xf39076,0xfad298,0xbcdac7,0xf399a2],
 [0xbcdcde,0x75b8c5,0xfdf5d7,0xb2d4e3,0xdef2ee],
 [0xe7b9d8,0xe390a9,0xbca1cf,0xf2d6c9,0xf4add1],
 [0xe6c781,0xefac60,0xd68a5d,0xdf8d7a,0xf2e5d1],
 [0x937fb0,0xa795c0,0xd3c4e1,0x898ab3,0xf6d0cb],
 [0x8ab092,0xb9d9b9,0x92ac80,0xcee29f,0x89bca9]]
const foxes=[0xd5773f,0xe3aa58,0x9a6654,0xdc9f86,0xdebb90,0x986f58]
const words=['BERRY','CLOUD','PETAL','HONEY','DREAM','MEADOW']
function wrapper(k){
 return pic('carton281'+k,90,115,(c,w,h)=>{
  const s=sets[k]
  c.fillStyle=hex(s[0]);c.fillRect(0,0,w,h)
  c.fillStyle=hex(s[1]);c.fillRect(0,0,w,31)
  textFit(c,words[k],45,15,75,16,'Sans',764,'#fff',4)
  c.fillStyle='#fff3e7'
  for(let x of [25,65]){
   c.beginPath();c.arc(x,59,k%2?9:13,0,TAU);c.fill()
  }
  c.beginPath();c.ellipse(45,69,28,24,0,0,TAU);c.fill()
  c.fillStyle='#55403d'
  for(let x of [33,57]){
   c.beginPath();c.arc(x,66,3,0,TAU);c.fill()
  }
  c.beginPath();c.arc(45,72,6,0,pi);c.fill()
  c.fillStyle='#fff9d2';c.fillRect(15,101,60,5)
 })
}
const price=()=>pic('tags281',172,32,(c,w,h)=>{
 c.fillStyle='#fff9e4';c.fillRect(0,0,w,h)
 c.fillStyle='#db2731';c.fillRect(0,0,27,h)
 for(let i=0;i<16;i++){
  c.fillStyle='#312a2d';c.fillRect(33+i*3,6,1+i%2,h-13)
 }
 textFit(c,'$ 9.99',124,16,66,21,'Sans',706,'#333')
})
function plush(q,r,k,l){
 // Hand-sewn forest animals, with contrasting chest and whisker pads.
 const c=foxes[k],d=k%3,p=d===1?.978:1
 q.ball(0,.119*r,0,.112*r,c,M.FABRIC,.126*r,.109*r,8)
 q.ball(0,.284*r,0,.141*r,c,M.FABRIC,.136*r*p,.124*r,9)
 for(let s of [-1,1]){
  q.ball(.097*r*s,.394*r,-.013*r,.049*r,c,M.FABRIC,r*(d===2?.097:.059),.038*r,6)
  q.ball(.074*r*s,.052*r,.069*r,.059*r,c,M.FABRIC,.051*r,.054*r,6)
 }
 if(l===1)return
 for(let s of [-1,1]){
  q.disk(s*.096*r,.394*r,.029*r,.027*r,(d===2?.062:.033)*r,blush,M.FABRIC,8)
  q.ball(s*.112*r,.165*r,.023*r,.045*r,c,M.FABRIC,.069*r,.048*r,6)
  q.ball(.058*r*s,.301*r,.108*r,.014*r,ink,M.MATTE,.019*r,.013*r,6)
  q.disk(s*.057*r,.306*r,.122*r,.0041*r,.0041*r,milk,M.STONE,5)
  q.disk(s*.082*r,.273*r,.101*r,.019*r,.009*r,blush,M.FABRIC,6)
 }
 q.ball(0,.261*r,.107*r,.057*r,milk,M.FABRIC,.037*r,.032*r,6)
 q.ball(0,.274*r,.138*r,.024*r,ink,M.FABRIC,.014*r,.011*r,6)
 q.ball(0,.123*r,.089*r,.073*r,0xffe3ca,M.FABRIC,.089*r,.033*r,6)
 q.pole(0,0,.174*r,.037*r,.103*r,k%2?rose:0x55784f,M.FABRIC,.119*r,9)
}
function cartons(q,w,depth,y,big,l,k,R,idx){
 const n=Math.max(2,Math.round(w/(big?.217:.15))),dx=w/n,h=big?.239:.167
 let z=depth*.5-.113
 if(l<2){
  q.box(0,y+h*.5,z,w-.089,h,.186,sets[k][idx%5],M.FABRIC)
  return
 }
 const first=R()>.815?1:0
 for(let i=first;i<n;i++){
  let u=(i+.5-n*.5)*dx,a=(k+Math.floor(i*2/n))%6
  const d=Math.min(.166,.942*dx)
  let v=q.sub(u,z+R.b(-.019,.022),R.b(-.033,.033))
  v.box(0,y+h/2,0,.974*dx,h,d,sets[a][idx%5],M.FABRIC)
  v.front(0,y+h/2,d*.5+.002,.924*dx,h-.006,milk,M.SIGN,wrapper(a))
  if(first&&i>n/2)continue
  v.box(0,y+h/2,-d-.011,.973*dx,h,d,sets[a][(idx+1)%5],M.FABRIC)
 }
}
function bottles(q,w,z,y,k,R){
 const n=Math.floor(w/.118)
 for(let i=0;i<n;i++){
  if(R()<.055)continue
  const x=(i+.5-n/2)*.119,c=sets[k][(i>>2)%5],h=.169+.058*(i%6<3)
  q.pole(x,z,y,h,.046,tint(c,R.b(.884,1.11)),M.METAL,.045,7)
  q.pole(x,z,y+h,.029,.044,milk,M.STONE,.026,7)
  q.pole(x,z,y+h+.029,.026,.034,ink,M.METAL,.034,7)
  q.front(x,y+.102,z+.047,.053,.021,milk,M.STONE)
 }
}
function candyWall(q,w,d,h,rows,l,k,j,R){
 const step=h/rows
 for(let r=0;r<rows;r++){
  let y=.09+step*r,k0=(k+(r>>1))%6
  let section=(j*3+Math.floor(j/4)+Math.floor(r/4))%7
  if(l===2&&section===1&&r%2===0)notebooks(q,w,d,y+.017,j,k0,R)
  else if(l===2&&section===2&&r%2===1)bottles(q,w-.096,d*.5-.132,y+.017,k0,R)
  else if(l===2&&(section===2||section===3||section===6||section===1))folios(q,w,d,y+.019,k0,R,r,section===2?1:section===6?2:0)
  else if(l===2&&(section===5||section===4&&r%3===0)){
   let n=Math.ceil(w/.207),dx=(w-.071)/n
   for(let i=0;i<n;i++){
    let x=(i+.5-n/2)*dx,top=y+.019
    for(let t=0;t<3;t++){
     q.box(x,top+.043+t*.085,d/2-.126,dx-.012,.08,.224,sets[k0][(i+t)%5],M.FABRIC)
     q.front(x,top+.044+t*.085,d/2-.012,.056,.032,milk,M.STUCCO)
    }
   }
  }else cartons(q,w-.057,d,y+.019,true,l,k0,R,r)
  if(!l)continue
  q.box(0,y,d*.233,w,.031,d*.512,milk,M.METAL)
  q.box(0,y,d*.51,w,.044,.013,0xe4d8c6,M.METAL)
  if(l===2){
   for(let i=-1;i<=1;i++)q.front(w*i*.317,y,d*.52+.007,.153,.037,milk,M.SIGN,price())
  }
 }
}


export function stock(q,w,d,j,l,form=0){
 const R=rng(381+j*11),k=(j*7+3+Math.floor(j/2))%6
 const wall=form===2,h=wall?2.176:form?.911:1.034,rows=wall?7:3
 const back=wall?-d*.45:0
 q.box(0,.047,0,w-.083,.087,d-.074,0xc5b6a9,M.METAL)
 q.box(0,h/2,back,w,h,.061,wall?0xf6e4c7:milk,M.STUCCO)
 q.box(0,h-.014,0,w+.017,.062,d+.012,milk,M.METAL)
 for(let s of [-1,1]){
  q.box((w/2-.021)*s,h/2,0,.052,h,d,milk,M.STUCCO)
  if(!wall)q.box(w*s*.25,h/2,0,.024,h,d-.021,milk,M.METAL)
 }
 if(!l){
  q.box(0,h/2,0,w-.061,h-.096,d-.063,sets[k][0],M.FABRIC)
  return
 }
 for(let s of wall?[0]:[0,pi]){
  const v=q.sub(0,0,s)
  candyWall(v,w,d,h-.079,rows,l,k,j,R)
  if(!wall){
   v.box(0,h+.159,-.036,w-.127,.288,.202,sets[k][2],M.FABRIC)
   v.box(0,h+.292,-.024,w-.104,.043,.247,milk,M.METAL)
   if(j%4===0||form===1||j===27||j===7){
    let n=Math.max(3,Math.floor(w/.389))
    for(let p=0;p<n;p++){
     let u=(p+.5-n/2)*(w-.085)/n
     const r=R.b(.821,1.235)
     plush(v.sub(u,d*.292,R.b(-.286,.268),h+.017),r,(p+j+(s?2:0))%6,l)
    }
   }else if(l===2&&j%4===3){
    const n=Math.floor(w/.336)
    for(let i=0;i<n;i++)teaSet(v,(i+.5-n*.5)*.333,h+.021,d*.323,k,i)
   }else if(l===2&&j%4===1)bottles(v,w-.187,d*.346,h+.019,k,R)
   else cartons(v,w-.161,d,h+.027,false,l,k,R,j)
  }
 }
 if(wall){
  let v=q.sub(0,d/2)
  v.box(0,2.328,-d/2,w,.276,d,sets[k][0],M.METAL)
  sign(v,0,2.339,.007,1.131,.174,words[k],milk,'Sans',712,11)
  v.box(0,2.198,-.054,w-.031,.021,.093,0xffe7d9,M.GLOW)
 }else{
  q.box(0,h+.154,0,w-.141,.242,.175,sets[k][3],M.METAL)
  if(l===2){
   const n=Math.floor(w/.238)
   for(let i=0;i<n;i++){
    let a=(i+.5-n*.5)*.238
    if(Math.abs(a)>.923&&i<3&&j%2)continue
    const kind=(k+Math.floor(i*.5))%6
    q.box(a,h+.414,.006,.227,.218,.181,sets[kind][3],M.FABRIC)
    for(let s of [-1,1]){
     let v=q.sub(a,s*.099,s<0?pi:0)
     v.front(0,h+.414,0,.218,.208,milk,M.SIGN,j%4?package281(j%3,kind):wrapper(kind))
    }
   }
  }
  for(let s of [-1,1]){
   let v=q.sub(s*(w/2+.028),0,-s*pi/2)
   v.box(0,.639,0,d-.106,.541,.029,sets[k][0],M.FABRIC)
   v.front(0,.639,.017,.401,.509,milk,M.SIGN,wrapper(k))
  }
 }
}


const bare=[0x966854,0xe5a891,0xd2ae83,0xc38578,0x815447,0xb67e70]
const labels=['ROSE','OCEAN','PLUM','CITRUS','IRIS','HERBAL']
function package281(style,k){
 return pic('illustration281'+style+'-'+k,132,112,(c,w,h)=>{
  const colors=sets[k],base=hex(colors[1])
  c.fillStyle=style===0?'#eceac7':style===1?'#fbf4ee':base
  c.fillRect(0,0,w,h)
  if(style===0){
   // Pencil cases with leather pull and dashed stitching
   c.fillStyle=base;c.fillRect(0,0,w,17)
   c.fillStyle=hex(bare[k]);c.fillRect(0,26,w,67)
   for(let i=0;i<17;i++){
    c.fillStyle='#edd6a9';c.fillRect(i*8,14,4,3);c.fillRect(i*8,86,4,2)
    c.fillStyle='#723e35';c.fillRect(i*8,21,7,5)
   }
   c.fillStyle='#e0c783';c.fillRect(81,23,11,26)
   textFit(c,'NOTES',43,53,62,13,'Fraunces',711,'#fdf1cd',13)
   c.fillStyle='#716458';c.fillRect(3,96,125,5)
  }else if(style===1){
   // Tea leaves and blossoms
   c.fillStyle=base
   for(let i=0;i<3;i++)for(let j=0;j<9;j++){
    let a=j*TAU/9+i
    c.fillStyle=hex(colors[(j+i)%5])
    c.beginPath()
    c.ellipse([21,103,119][i]+Math.cos(a)*14,[36,72,16][i]+Math.sin(a)*14,10,6,a,0,TAU)
    c.fill()
   }
   c.fillStyle=hex(bare[k]);c.fillRect(0,85,132,27)
   textFit(c,labels[k],64,54,67,18,'Fraunces',645,'#683e2a',3)
   textFit(c,'BODY CARE',65,97,87,12,'Sans',720,'#fffef6',9)
  }else{
   for(let j=0;j<3;j++)for(let i=0;i<4;i++){
    c.fillStyle=hex(j?colors[(i+2*j)%5]:bare[(i+k)%6])
    c.beginPath();c.arc(18+i*32,22+j*27,12,0,TAU);c.fill()
    c.lineWidth=2;c.strokeStyle='#fff1d9';c.stroke()
   }
   c.fillStyle='#efe4d2';c.fillRect(5,93,122,15)
   textFit(c,'TINT',66,101,54,12,'Sans',778,'#633d36',14)
  }
 })
}
function notebooks(q,w,d,y,j,k,R){
 // Several books in piles on one shelf, bound spines facing outward.
 const n=Math.floor(w/.284),dx=(w-.121)/n
 for(let i=0;i<n;i++){
  const count=Math.floor(R.b(2,6)),u=(i+.5-n/2)*dx,offset=R.b(-.021,.008)
  for(let t=0;t<count;t++){
   let c=sets[(k+(i>>2))%6][(i+t)%5],v=q.sub(u,d*.5-.116+offset,R.b(-.031,.031))
   v.box(0,y+.021+t*.047,0,dx-.008,.045,.2,c,M.FABRIC)
   v.front(-.025,y+.024+t*.047,.101,.109,.018,milk,M.STUCCO)
   v.box(dx*.334,y+.029+t*.047,.001,.013,.041,.209,0x947664,M.FABRIC)
  }
 }
}
function teaSet(q,x,y,z,k,j){
 let v=q.sub(x,z,j%2?.207:-.266),c=sets[k][j%5]
 v.pole(0,0,y,.187,.083,c,M.STONE,.097,10)
 v.pole(0,0,y+.185,.016,.102,milk,M.STONE,.099,10)
 v.pole(0,0,y+.201,.002,.088,tint(c,.664),M.STONE,.089,10)
 // Rounded open handle
 const edge=i=>[.073+.097*sin(i*pi/5),y+.102+.065*cos(i*pi/5),0]
 for(let i=0;i<5;i++)v.pipe(edge(i),edge(i+1),.014,c,M.STONE,.014,5)
 v.disk(0,y+.118,.096,.026,.023,0xece0cd,M.STONE,8)
}
function folios(q,w,d,y,k,R,idx,kind){
 let n=Math.floor(w/(kind===2?.269:.205)),dx=(w-.082)/n
 for(let j=0;j<n;j++){
  let x=(j+.5-n/2)*dx,c=(k+(j>>2))%6,b=R.b(.155,.194),z=d*.5-.134+R.b(-.014,.021)
  let v=q.sub(x,z),h=kind===2?.168:.207
  v.box(0,y+h/2,0,dx-.011,h,b,sets[c][1],M.FABRIC)
  v.front(0,y+h/2,b*.5+.001,dx-.015,h-.008,milk,M.SIGN,package281(kind,c))
  if(kind===1)v.box(0,y+h+.011,-.06,dx-.051,.022,.036,tint(sets[c][2],.77),M.METAL)
 }
}

