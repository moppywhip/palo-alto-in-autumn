// The front hall is visible from both the street and the back bar.
// The square wood posts, air supply over the tables, fans, reversed
// cloth banners and cove follow the venue's event and trivia photographs.
import {M,pi,TAU,rng} from './palette.js'
import {pic,textFit} from './atlas.js'
import {columns} from './patioPlan.js'
import {screens} from './patioTelevision.js'
import {passage} from './patioDance.js'
import {longBar} from './patioBar.js'
const wood=M.PLANK,steel=M.METAL
const nut=0x5b2d19,oak=0x834427,cedar=0x72442d,gold=0xcda968
const zinc=0x43413f,black=0x242126,light=0xffc077
function duct(f,l){
 const gray=0xc1b9aa,r=.231,h=3.012
 f.pipe([0,h,.04],[0,h,-16.794],r,gray,steel,r,16)
 f.pipe([0,h,-16.732],[4.411,h,-16.732],r,gray,steel,r,16)
 for(let d of [3.077,8.139,13.429])f.pipe([0,h,-d],[3.286,h,-d],.172,gray,steel,.169,12)
 if(!l)return
 for(let i=0;i<32;i++)f.pipe([0,h,-.519*i],[0,h,-.519*i-.029],r+.0025,0x98958f,steel,r+.0025,16,false)
 for(let d of [1.381,6.001,10.728,15.836]){
  f.box(-.211,h-.003,-d,.202,.19,.367,gray,steel)
  f.box(-.318,h-.003,-d,.023,.162,.339,zinc,steel)
  if(l===2)for(let j=-2;j<=2;j++)f.box(-.334,h+.033*j,-d,.028,.012,.337,0xbcb7ad,steel)
 }
 for(let d of [2.141,5.274,9.934,14.496])for(let x of [-r,r]){
  f.pole(x,-d,h,.428,.009,zinc,steel,.009,6)
 }
}
function flag(i,back){
 return pic('412 flag '+i+' '+Number(back),142,171,(g,w,h)=>{
  const names=['WARRIORS','GIANTS','SHARKS','BAY AREA']
  const a=['#2255a6','#131618','#136c68','#a42928'][i],b=['#ffc73c','#ed742e','#e7e4ca','#fff0ca'][i]
  const line=(x,y,X,Y,c,d=2)=>{
   g.strokeStyle=c;g.lineWidth=d;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
  }
  const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
  const figure=(x,y,s,c)=>{g.fillStyle=c;g.fillRect(x,y,s,s)}
  g.save()
  if(back){g.translate(w,0);g.scale(-1,1)}
  g.fillStyle=a;g.fillRect(0,0,w,h)
  for(let x of [7,w-7])line(x,8,x,h-9,b,2)
  for(let y of [9,157])line(5,y,w-5,y,b,2)
  textFit(g,names[i],w/2,29,w-25,18,'Narrow',780,b,4)
  textFit(g,['BASKETBALL','SAN FRANCISCO','SAN JOSE','FOOTBALL'][i],w/2,143,w-29,12,'Narrow',700,b,6)
  if(i===0){
   dot(71,87,43,b);dot(71,87,40,a);dot(71,87,35,b)
   for(let j of [-1,1]){
    g.strokeStyle=a;g.lineWidth=3;g.beginPath();g.arc(71+j*58,87,44,j>0?2.322:-.821,j>0?3.963:.821);g.stroke()
   }
   line(71,48,71,125,a,3);line(29,87,113,87,a,3)
  }else if(i===1){
   for(let s of [-1,1]){
    line(71-s*33,119,71+s*19,71,b,6)
    line(71+s*10,81,71+s*40,51,b,11)
    dot(71+s*40,51,5.5,b);dot(71-s*33,119,5,b)
   }
   dot(71,82,24,a);dot(71,82,19,'#e9dbcc')
   for(let j of [-1,1])for(let k=-3;k<=3;k++)line(71+8*j+j*k*k*.57-1,82+4*k,71+8*j+j*k*k*.57+2,82+4*k+2,'#9b3028',1.7)
  }else if(i===2){
   for(let s of [-1,1]){
    line(71+s*34,48,71-s*20,111,b,7)
    line(71-s*18,111,71-s*43,111,b,11)
   }
   g.fillStyle='#11181a';g.fillRect(58,113,27,9)
   line(58,113,85,113,'#b8bebb',2)
  }else{
   g.save();g.translate(71,88);g.rotate(-.688);g.scale(1.253,.732)
   dot(0,0,35,b);dot(0,0,31,a)
   line(-24,0,24,0,b,3)
   for(let j=-2;j<=2;j++)line(j*8,-7,j*8,7,b,2)
   g.restore()
  }
  for(let x of [10,w-14])figure(x,9,4,'#efd68a')
  g.restore()
 })
}
function flagLine(f,l){
 if(!l)return
 for(let [x,d,i,a]of [
  [-3.692,2.737,0,.013],[-1.672,3.649,1,-.042],[.793,4.787,2,.02],
  [-3.861,7.232,0,-.046],[-1.741,8.561,1,.04],[.863,10.19,2,.115],
  [-3.727,12.913,3,.068],[-1.583,14.263,1,-.088]
 ]){
  const q=f.sub(x,-d,a,2.918)
  q.box(0,.421,0,.763,.022,.027,gold,steel)
  q.front(0,0,.005,.615,.837,0xf9f4e1,M.SIGN,flag(i,false))
  const p=q.sub(0,0,pi)
  p.front(0,0,.006,.615,.837,0xf4eee5,M.SIGN,flag(i,true))
  for(let s of [-1,1])q.pole(.28*s,0,.429,.082,.008,black,steel,.008,6)
 }
}
function motor(f,l){
 f.pole(0,0,.109,.524,.018,zinc,steel,.021,6)
 f.pole(0,0,.019,.089,.108,black,steel,.11,11)
 f.pole(0,0,.103,.035,.083,black,steel,.052,9)
 for(let i=0;i<5;i++){
  const p=f.sub(0,0,i*TAU/5)
  p.box(.174,.056,0,.243,.017,.042,black,steel)
  p.box(.429,.059,.014,.403,.019,.113,0x372a24,wood)
  if(l)p.pole(.61,.014,.049,.018,.051,0x382d25,wood,.054,8)
 }
}
function archive(i){
 return pic('412 pennant '+i,128,117,(g,w,h)=>{
  const r=rng(412+i)
  const c=['#a42623','#135580','#ba732a','#4f6051'][i]
  g.fillStyle='#eee1c3';g.fillRect(0,0,w,h)
  const rect=(x,y,d,z,t)=>{g.fillStyle=t;g.fillRect(x,y,d,z)}
  rect(6,5,w-12,80,c)
  if(i%2===0){
   rect(6,55,w-12,30,'#645b40')
   for(let j=0;j<17;j++){
    let x=r.b(4,119),y=r.b(53,75)
    rect(x,y,3,5,'#362730');rect(x-1,y-7,6,8,j%2?'#eee1c9':c)
    rect(x,y-11,4,3,'#bb8150')
   }
   for(let j=0;j<12;j++)rect(8+j*9.6,31+r.b(-14,8),6.3,32,'#2f2621b4')
  }else{
   rect(50,11,26,40,'#39312e')
   rect(26,20,77,17,'#efe5cc');rect(39,18,52,61,'#efe5cc')
   textFit(g,i===1?'14':'22',65,50,38,36,'Narrow',800,c)
  }
  textFit(g,['PALO ALTO','BASEBALL','STADIUM','BASKETBALL'][i],w/2,98,102,12,'Narrow',720,'#503423',3)
 })
}
function picture(q,i,l,w,h){
 q.box(0,0,0,w,h,.039,0x33271d,wood)
 q.front(0,0,.025,w-.059,h-.046,0xffebda,M.SIGN,archive(i%4))
 if(l===2)q.box(0,-h/2,.006,w,.012,.057,0x9a7c5b,steel)
}
function cornice(q,w,l){
 q.box(0,2.479,0,w,.117,.194,cedar,wood)
 q.box(0,2.564,.039,w,.062,.204,nut,wood)
 q.box(0,2.6,.064,w-.033,.018,.117,0xffd4ab,M.GLOW)
 if(l===2)q.box(0,2.417,.083,w,.021,.073,gold,wood)
}
export function mainHall(f,l){
 // Brick to the left as you enter. A row of substantial open wood
 // piers separates the dining tables from the long counter opposite.
 f.box(-5.217,1.221,-8.948,.215,2.446,17.467,0xa2563d,M.BRICK)
 f.box(-5.068,.934,-8.526,.094,.139,11.464,cedar,wood)
 cornice(f.sub(-5.137,-8.929,-pi/2),17.431,l)
 cornice(f.sub(5.371,-8.934,pi/2),17.497,l)
 cornice(f.sub(-.023,-.264,pi,.004),10.914,l)
 cornice(f.sub(2.034,-17.621,0,.004),6.687,l)
 for(let [j,d]of columns.entries()){
  const t=f.sub(1.57,-d)
  t.box(0,1.261,0,.236,2.546,.247,cedar,wood)
  t.box(0,.256,0,.293,.541,.286,nut,wood)
  t.box(0,2.343,0,.299,.221,.323,nut,wood)
  if(l===2){
   t.box(0,.541,.006,.311,.053,.324,oak,wood)
   t.box(0,2.244,.009,.315,.068,.345,oak,wood)
   t.front(0,1.377,.126,.161,1.501,0x62301c,wood)
  }
 }
 const beam=f.sub(1.557,-8.675,pi/2)
 beam.box(0,2.512,0,14.64,.388,.326,nut,wood)
 beam.box(0,2.96,0,14.597,.652,.283,0xf1dfc6,M.STUCCO)
 beam.box(0,3.333,0,14.613,.173,.359,0xe9d6bd,M.STUCCO)
 cornice(beam.sub(0,.131),14.731,l)
 duct(f.sub(.156,-.399),l)
 for(let [i,d]of [5.538,10.363,15.834].entries())motor(f.sub(-1.696,-d,.482+.125*i,2.809),l)
 flagLine(f,l)
 if(l){
  for(let i=0;i<12;i++){
   const t=f.sub(-5.28,-(1.043+i*1.388),-pi/2,3.093)
   picture(t,i,l,i%3===0?.691:.518,.502)
  }
  for(let [x,i]of [[-3.755,1],[-2.04,2],[1.816,0],[3.689,3]])picture(f.sub(x,-.452,pi,2.989),i,l,.881,.488)
  for(let j=0;j<6;j++)picture(f.sub(1.388,-(2.184+2.567*j),pi/2,2.981),3*j,l,.657,.492)
  for(let [x,d]of [[-3.574,5.626],[-1.644,2.097],[3.51,2.418],[-1.439,12.899],[-3.12,14.871],[-3.214,17.037],[-3.661,20.471]]){
   f.pole(x,-d,3.375,.052,.1,0xac9d84,steel,.097,10)
   f.pole(x,-d,3.366,.013,.077,light,M.GLOW,.081,10)
  }
 }
 longBar(f,l)
 screens(f,l)
 passage(f,l)
}
