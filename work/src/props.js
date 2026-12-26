import {Frame,segment,unit,up} from './mesh.js'
import {pi,TAU,cos,sin,atan2,hypot,abs,min,max,clamp,round,floor,rng,tint,blend,M,cream,gold,rail,coal,brick} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {pots,bush,blooms,bed,greens}from './garden.js'
export const iron=0x29403c,steel=0x666f6b,amber=0xffd48a,brown=0xa36639
export function bench(f,L=1.94,level=2,wood=brown,metal=iron){
 // Centre on grade. Local positive Z is the front of the seat.
 if(!level)return
 if(level===1){
  f.box(0,.434,0,L,.078,.507,wood,M.PLANK)
  f.box(0,.685,-.212,L,.424,.064,wood,M.PLANK)
 }else{
  for(let j=0;j<6;j++)f.box(0,.43+.029*cos(j*1.37),.226-j*.09,L,.063,.075,tint(wood,.92+.1*cos(j*4)),M.PLANK)
  for(let j=0;j<5;j++)f.box(0,.538+j*.097,-.209-j*.018,L,.078,.051,tint(wood,.912+.12*cos(j*3.64)),M.PLANK)
 }
 for(let s of [-1,1]){
  let x=s*(L*.5-.183)
  f.beam([x,.04,-.239],[x,.408,.128],.067,.068,metal,M.METAL)
  f.beam([x,.04,.231],[x,.405,-.123],.061,.067,metal,M.METAL)
  f.box(x,.386,0,.076,.087,.52,metal,M.METAL)
  if(level===2){
   f.beam([x,.379,-.203],[x,.979,-.351],.059,.067,metal,M.METAL)
   f.pipe([x,.413,.193],[x,.632,.18],.027,metal,M.METAL)
   f.pipe([x,.631,.18],[x,.631,-.251],.034,metal,M.METAL)
   for(let z of [-.21,.21])f.box(x,.038,z,.133,.062,.171,metal,M.METAL)
  }
 }
}
export function canopy(f,w,top,col,level,striped=true){
 const N=12,mat=M.FABRIC
 f.pole(0,0,0,top+.112,.04,0x94704c,M.PLANK,.039,8)
 f.pole(0,0,0,.086,.26,iron,M.METAL,.207,9)
 f.ball(0,top+.082,0,.07,0xc49858)
 const v=(i,k)=>f.p(w*k*cos(i*TAU/N),top-(.54*k*k+.24*k)*w*.51,w*k*sin(i*TAU/N))
 for(let j=0;j<N;j++){
  let c=j%2&&striped?0xefe1c2:col
  const a=v(j,1),b=v(j+1,1),A=v(j,.53),B=v(j+1,.53)
  f.b.tri(f.p(0,top,0),B,A,tint(c,1.065),mat)
  f.b.quad(a,b,B,A,c,mat)
  f.b.quad([a[0],a[1]-.16,a[2]],[b[0],b[1]-.16,b[2]],b,a,tint(c,.906),mat)
  if(level===2)f.b.tube(f.p(0,top-.43,0),A,.014,.012,0xcab592,M.METAL,4,false)
 }
}
export function chair(f,level,c=0x915137,legs=iron){
 if(!level)return
 f.box(0,.433,0,.396,.062,.415,c,M.PLANK)
 if(level===1){f.box(0,.69,-.18,.39,.427,.044,c,M.PLANK);return}
 for(let s of [-.153,.153]){
  f.beam([s,0,.208],[s,.869,-.226],.03,.032,legs,M.METAL)
  f.beam([s,0,-.193],[s,.438,.183],.031,.033,legs,M.METAL)
 }
 for(let j=0;j<3;j++)f.box(0,.811-j*.079,-.212+j*.031,.426,.062,.039,c,M.PLANK)
}
export function cafePlan(f,r,n=3){
 let list=[]
 for(let j=0;j<n;j++){
  const a=j*TAU/n+r.b(-.08,.08),z=r.b(.677,.797)
  list.push([f.sub(z*sin(a),-z*cos(a),a+r.b(-.16,.16)),a])
 }
 return list
}
export function cafe(f,lv,r,n=3,shade=0,table=0x976743,metal=iron,layout){
 if(!lv)return
 f.pole(0,0,.721,.069,.499,table,M.PLANK,.499,16)
 f.pole(0,0,0,.734,.048,metal,M.METAL,.051,7)
 f.pole(0,0,.001,.058,.276,metal,M.METAL,.19,8)
 if(shade)canopy(f,1.674,2.891,shade,lv,r()<.47)
 for(let [seat,a] of layout||cafePlan(f,r,n)){
  chair(seat,lv,table,metal)
  if(lv===2&&r()>.39){
   let t=f.sub(.314*sin(a),-.314*cos(a))
   t.pole(0,0,.793,.023,.108,cream,0,.102,10)
   t.pole(0,0,.811,.111,.05,r.pick([cream,cream,0xb49e73]),M.FABRIC,.07,9)
   t.pole(0,0,.922,.006,.063,0x633e2e,0,.064,9)
   t.ball(.064,.874,0,.022,cream,0,.028,.015,5)
  }
 }
}
export function sconce(f,y,z,lv){
 f.box(0,y+.61,z,.119,.092,.798,iron,M.METAL)
 f.box(0,y+.21,z+.305,.288,.543,.288,0xffce77,M.GLOW)
 f.pole(0,z+.305,y+.497,.21,.337,iron,M.METAL,.069,4)
 f.pole(0,z+.305,y-.209,.167,.067,iron,M.METAL,.258,4)
 if(lv===2)for(let i of [-1,1])for(let j of [-1,1])f.box(.142*i,y+.226,z+.307+.144*j,.038,.551,.042,iron)
}
export function strand(f,length,level,drop=.632,Y=4.61){
 if(!level)return
 const n=round(length/.737),p=i=>[-length/2+length*i/n,Y-drop*(1-(i*2/n-1)**2),0]
 for(let j=1;j<=n;j++){
  f.pipe(p(j-1),p(j),.012,0x393e30,0,.012,4,false)
  if(j===n)continue
  let [x,y]=p(j)
  if(level===2)f.pole(x,0,y-.088,.112,.031,iron,0,.021,5)
  f.ball(x,y-.129,0,.06,0xffcf74,M.GLOW,.073,.061,level===1?4:6)
 }
}
export function lantern(f,l,paired=false,h=4.091){
 const dark=0x263932
 f.pole(0,0,0,h,.104,dark,M.METAL,.059,l===2?12:7)
 if(l>0){
  for(let [y,d,r,t] of [[0,.16,.255,.245],[.16,.48,.205,.154],[.65,.08,.179,.159],[.72,.21,.153,.096],[h-.208,.092,.094,.096],[h-.113,.157,.09,.141]])f.pole(0,0,y,d,r,dark,M.METAL,t,10)
  if(l===2)for(let i=0;i<10;i++){
   let a=i*TAU/10
   f.pipe([.097*cos(a),.16,.097*sin(a)],[.074*cos(a),h-.312,.074*sin(a)],.012,0x475346,M.METAL,.008,5)
  }
 }
 for(let x of paired?[-.68,.68]:[0]){
  const q=f.sub(x,0)
  if(paired){
   f.pipe([0,h-.559,0],[x,h+.025,0],.052,dark,M.METAL)
   f.pipe([0,h+.038,0],[x,h+.038,0],.059,dark,M.METAL)
  }
  q.pole(0,0,h,.182,.099,dark,M.METAL,.166,8)
  q.pole(0,0,h+.183,.409,.127,0xffdf9f,M.GLOW,.251,8)
  q.ball(0,h+.564,0,.248,0xffe5b6,M.GLOW,.242,.249,8)
  q.pole(0,0,h+.633,.163,.28,dark,M.METAL,.102,8)
  q.pole(0,0,h+.766,.152,.081,dark,M.METAL,.031,7)
  if(l===2)for(let i=0;i<4;i++){
   let a=i*pi/2
   q.pipe([.143*cos(a),h+.165,.143*sin(a)],[.27*cos(a),h+.644,.27*sin(a)],.013,dark,M.METAL,.012,4)
  }
 }
}
export function bin(f,l){
 f.pole(0,0,.022,.94,.297,iron,M.METAL,.33,12)
 f.pole(0,0,.882,.057,.346,0x22302c,M.METAL,.353,12)
 f.pole(0,0,.93,.057,.337,0x49554b,M.METAL,.214,12)
 f.pole(0,0,.988,.011,.211,0x23221c,0,.217,12)
 if(l===2)for(let j=0;j<20;j++){
  let a=j*TAU/20;f.box(.307*cos(a),.483,.307*sin(a),.054,.691,.054,0x46554a,M.METAL)
 }
}
export function cycle(f,l,color=0x8f442b){
 if(l===0)return
 const w=.337
 const tan=0x915e39,frame=0x273232
 const pipe=(x,y,X,Y,r=.023,c=color,z=0)=>f.pipe([x,y,z],[X,Y,z],r,c,M.METAL,r,5)
 for(let x of [-.552,.552]){
  f.ring(x,w,0,w-.042,w-.042,.043,0x252728,0,22,0,TAU)
  if(l===2){
   f.ring(x,w,.003,w-.05,w-.05,.015,0xbeb9a6,M.METAL,22,0,TAU)
   for(let i=0;i<10;i++)pipe(x,w,x+w*.914*cos(i*pi/5),w+w*.914*sin(i*pi/5),.004,0xc5bc9e)
  }
  f.pipe([x,w,-.066],[x,w,.066],.041,steel)
 }
 pipe(-.551,w,-.036,.323);pipe(-.552,w,-.217,.718)
 pipe(-.219,.715,.29,.774,.032);pipe(-.032,.321,.335,.698,.032)
 pipe(-.038,.32,-.217,.836,.029);pipe(.29,.82,.551,w,.026)
 f.ball(-.21,.896,0,.141,tan,M.PLANK,.043,.064,7)
 pipe(.302,.805,.239,1.038,.016,steel)
 f.pipe([.259,1.027,-.239],[.259,1.027,.239],.017,frame,M.METAL)
 for(let z of [-.215,.215])pipe(.258,1.024,.11,1.01,.024,tan,z)
 f.ring(-.036,.323,.055,.077,.077,.023,iron,M.METAL,11,0,TAU)
 pipe(-.55,w,-.036,.28,.012,frame,.049)
 f.box(-.533,.704,0,.438,.04,.236,tan,M.PLANK)
}
export function hoop(f,l,bike=0){
 if(l===0)return
 for(let x of [-.331,.331])f.pole(x,0,.02,.596,.034,0x606c66,M.METAL,.033,6)
 for(let i=0;i<9;i++){
  let a=i*pi/9,b=a+pi/9
  f.pipe([.33*cos(a),.61+.263*sin(a),0],[.33*cos(b),.61+.263*sin(b),0],.032,0x6e7a71,M.METAL,.032,6)
 }
 if(bike)cycle(f.sub(.048,.14,.047),l,bike)
}
