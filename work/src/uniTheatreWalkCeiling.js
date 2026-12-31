// Three raised bays, each with a pair of suspended mica shades. The
// stencil follows the roof pitch on both sides of the centre girder.
import {M,TAU,pi,abs,sin,cos,rng} from './palette.js'
import {pic} from './atlas.js'
import {house,lampAxis,pendants} from './uniTheatreWalkHousePlan.js'
import {ebony,bronze,walnut,honey,gild} from './uniTheatreWalkDecor.js'

const metal=M.METAL,oak=M.PLANK,paint=0xfff1d4,dark=0x553828,teak=0x815437
const sides=[-1,1]
const {half,top,eave}=house
export const bay=pendants[1]-pendants[0]
export const trusses=Array.from({length:4},(_,i)=>pendants[0]+bay*(i-.5))
const roof=x=>top-(top-eave)*abs(x)/half
const sage='#65795e',blue='#47626c',tan='#e8be83',red='#ab5133',ox='#8b4837',gold='#ffd277',cream='#ffe8bb'
function stamp(g,x,y,n,r,c,k){
 g.save();g.translate(x,y)
 for(let j=0;j<n;j++){
  g.rotate(TAU/n)
  g.fillStyle=c
  g.beginPath();g.ellipse(0,r*.581,r*.167,r*.411,0,0,TAU);g.fill()
  g.fillStyle=k
  g.beginPath();g.ellipse(0,r*.622,r*.094,r*.244,0,0,TAU);g.fill()
 }
 g.fillStyle=c;g.beginPath();g.arc(0,0,.311*r,0,TAU);g.fill()
 g.fillStyle=k;g.beginPath();g.arc(0,0,.144*r,0,TAU);g.fill()
 g.restore()
}
function scroll(g,x,y,r,w,n){
 g.save();g.translate(x,y);g.rotate(r)
 const a=w/n
 for(let i=0;i<n;i++){
  const t=i*a
  g.beginPath();g.moveTo(t,0)
  g.bezierCurveTo(t+5,13,t+12,17,t+17,14);g.bezierCurveTo(t+23,11,t+18,4,t+13,8)
  g.bezierCurveTo(t+16,12,t+19,9,t+16,12);g.lineTo(t+a,0)
  g.closePath();g.fillStyle=red;g.fill()
 }
 g.restore()
}
function rosette(g,x,y){
 g.save();g.translate(x,y)
 for(let i=0;i<4;i++){
  g.rotate(pi/2)
  for(let j=-3;j<=3;j++){
   g.save();g.translate(0,-121);g.rotate(.4*j)
   for(let [w,h,c]of [[18,32,blue],[14,27,sage],[11,21,cream],[6,12,red]]){
    g.beginPath();g.ellipse(0,-39,w,h,0,0,TAU);g.fillStyle=c;g.fill()
   }
   g.restore()
  }
  for(let s of sides){
   g.save();g.scale(s,1)
   g.strokeStyle=red;g.lineWidth=6
   g.beginPath();g.moveTo(6,-139);g.bezierCurveTo(49,-165,67,-117,43,-116)
   g.bezierCurveTo(23,-112,27,-138,36,-128);g.stroke()
   g.restore()
  }
  stamp(g,0,-123,8,21,ox,gold)
 }
 g.rotate(pi/4)
 for(let [a,c]of [[111,red],[104,cream],[69,sage],[63,tan],[49,blue],[42,red],[34,gold]]){
  g.fillStyle=c;g.fillRect(-a,-a,2*a,2*a)
 }
 for(let k=0;k<4;k++){
  g.rotate(pi/2)
  for(let i=-3;i<=3;i++){
   stamp(g,i*25,-88,5,11,i%2?red:sage,gold)
   g.fillStyle=sage;g.beginPath();g.ellipse(i*24+9,-111,8,15,0,0,TAU);g.fill()
   g.fillStyle=tan;g.beginPath();g.ellipse(i*24+9,-111,5,11,0,0,TAU);g.fill()
  }
 }
 g.restore()
}

function coffer(){
 return pic('221 ceiling palms',1144,890,(g,w,h)=>{
  const x=661,y=h*.5,W=482,H=679
  g.fillStyle='#cc9c67';g.fillRect(0,0,w,h)
  for(let [d,c]of [[24,blue],[19,red],[12,cream],[7,tan],[4,cream]]){
   g.fillStyle=c;g.fillRect(x-W/2-d,y-H/2-d,W+2*d,H+2*d)
  }
  scroll(g,x-W/2,y-H/2,0,W,17);scroll(g,x+W/2,y+H/2,pi,W,17)
  scroll(g,x-W/2,y+H/2,-pi*.5,H,23);scroll(g,x+W/2,y-H/2,pi*.5,H,23)
  rosette(g,x,y)
  for(let s of sides){
   stamp(g,x,y+s*264,8,38,tan,cream)
   stamp(g,x,y+s*264,8,24,red,gold)
  }
  for(let [X,L]of [[102,118],[259,126],[1048,119]]){
   g.save();g.translate(X,y)
   for(let [v,c]of [[0,blue],[6,cream],[11,red],[17,cream]]){
    g.fillStyle=c;g.fillRect(-L*.5+v,-357+v,L-2*v,714-2*v)
   }
   for(let s of sides){
    g.save();g.scale(1,s)
    g.fillStyle=red;g.beginPath();g.moveTo(-45,294)
    g.quadraticCurveTo(-13,314,-37,324);g.quadraticCurveTo(0,324,0,349)
    g.lineTo(54,351);g.lineTo(48,291);g.quadraticCurveTo(26,304,37,325);g.lineTo(0,344)
    g.lineTo(-51,350);g.fill()
    for(let j=-17;j<18;j++){
     g.beginPath();g.ellipse(L*.5-8,j*19,2.7,4.2,0,0,TAU);g.fill()
    }
    g.restore()
   }
   stamp(g,0,0,14,41,blue,red)
   for(let r of [28,25,21]){
    g.fillStyle=r===28?red:r===25?cream:blue;g.beginPath();g.arc(0,0,r,0,TAU);g.fill()
   }
   g.restore()
  }
  for(let s of sides){
   const a=x+s*(W*.5+54)
   g.fillStyle='#75806d';g.fillRect(a-29,71,58,h-142)
   for(let j=-4;j<=4;j++)stamp(g,a,y+j*77,8,j%2?23:18,j%2?gold:cream,red)
  }
  for(let s of sides){
   const Y=y+s*368
   g.fillStyle=blue;g.fillRect(0,Y-9,w,18)
   for(let X of [27,180,358,946,1123]){
    g.save();g.translate(X,Y);g.rotate(pi/4)
    g.fillStyle=red;g.fillRect(-22,-22,44,44)
    g.fillStyle=tan;g.fillRect(-19,-19,38,38)
    stamp(g,0,0,9,20,red,gold)
    g.restore()
   }
  }
 })
}
function timber(){
 return pic('221 stencil on beam',972,111,(g,w,h)=>{
  g.fillStyle='#ce975e';g.fillRect(0,0,w,h)
  g.fillStyle=tan;g.fillRect(0,11,w,h-22)
  g.fillStyle=ox;g.fillRect(0,13,w,4);g.fillRect(0,h-17,w,4)
  for(let x of [89,w*.5,w-89]){
   g.save();g.translate(x,h*.5)
   for(let s of sides){
    g.save();g.scale(s,1)
    g.strokeStyle=red;g.lineWidth=4.3;g.beginPath();g.moveTo(232,0)
    g.lineTo(81,0);g.quadraticCurveTo(43,7,53,23);g.bezierCurveTo(69,32,77,9,63,12);g.stroke()
    g.restore()
   }
   g.rotate(pi/4)
   for(let [r,c]of [[37,red],[32,cream],[21,sage],[18,blue],[12,gold]]){
    g.fillStyle=c;g.fillRect(-r,-r,r*2,r*2)
   }
   g.restore()
  }
 })
}

function mica(){
 return pic('221 amber mica',176,218,(g,w,h)=>{
  const R=rng(5123)
  g.fillStyle='#ffdfa0';g.fillRect(0,0,w,h)
  for(let i=0;i<3287;i++){
   const c=R.pick(['#b364394a','#fff8cc86','#d8994946','#ffebbf99'])
   g.fillStyle=c;g.beginPath();g.ellipse(R()*w,R()*h,R.b(1,7),R.b(2,10),R()*pi,0,TAU);g.fill()
  }
  for(let y of [0,h-5]){
   g.fillStyle='#855035c2';g.fillRect(0,y,w,5)
  }
 })
}

export function pendant(q,l,small=false){
 const r=small?.326:.841,n=small?8:12,H=small?.148:.576
 const post=(y,h,u,c=dark,m=metal,N=n,caps=false)=>q.pole(0,0,y,h,u,c,m,u,N,caps)
 const skirt=(a,Y,h,N)=>{
  if(l!==2){
   post(Y,h,a,0xffdea5,M.GLOW,N,true);return
  }
  const uv=mica()
  for(let j=0;j<N;j++){
   const t=TAU*j/N,T=t+TAU/N
   const x=a*sin(t),z=a*cos(t),X=a*sin(T),Z=a*cos(T)
   const p=(x,y,z)=>q.p(x,y,z)
   q.b.quad(p(x,Y,z),p(X,Y,Z),p(X,Y+h,Z),p(x,Y+h,z),0xffe8af,M.LIT,null,uv)
   q.b.tri(q.p(0,Y,0),q.p(X,Y,Z),q.p(x,Y,z),0xffdf9e,M.LIT,[0,-1,0],
    [(uv[0]+uv[2])*.5,uv[1],uv[2],uv[3],uv[0],uv[3]])
   q.pole(x,z,Y-.015,h+.03,small?.007:.014,dark,metal,small?.007:.014,4,false)
  }
  post(Y-.016,.031,a+.016)
  post(Y+h-.016,.032,a+.014)
 }
 skirt(r,0,H,n)
 if(small){
  post(-.086,.099,.207,0xdcb374,M.METAL,10,'start')
  post(H,.078,.092,bronze,metal,7)
  return
 }
 skirt(.464,-.264,.272,8)
 post(-.324,.068,.205,bronze,metal,11,'start')
 post(-.454,.138,.061,gild)
 post(H,.231,.115,bronze,metal,8)
 const drop=roof(lampAxis)-11.518
 post(H+.164,drop-H-.117,.027,dark,metal,6)
 for(let y of [.718,1.45,drop-.213])post(y,.064,.074,gild,metal,7)
 q.pole(0,0,drop-.127,.161,.053,gild,metal,.192,9,'start')
 if(l===2){
  for(let i=0;i<8;i++){
   const a=TAU*i/8
   q.pipe([0,-.023,0],[r*sin(a),-.021,r*cos(a)],.013,dark,metal,.011,4,false)
  }
  q.ball(0,-.463,0,.065,bronze,metal,.079,.065,6)
 }
}

export function coffers(q,l){
 const uv=l===2?coffer():null
 const p=(x,d,t=0)=>q.p(x,roof(x)-t,-d)
 for(let s of sides){
  const x=s>0?0:-half,X=s>0?half:0
  q.b.quad(p(x,34.262),p(X,34.262),p(X,0),p(x,0),0xe6c79e,M.STUCCO)
  if(uv)for(let d of pendants){
   const a=d-bay*.5,b=a+bay
   const u=s>0?uv:[uv[2],uv[1],uv[0],uv[3]]
   q.b.quad(p(x,b,.011),p(X,b,.011),p(X,a,.011),p(x,a,.011),paint,M.SIGN,null,u)
   pendant(q.sub(s*lampAxis,-d,0,11.518),l)
  }
  for(let d of trusses){
   q.beam([0,top-.157,-d],[s*half,roof(half)-.157,-d],.419,.928,teak,oak)
   for(let a of sides)q.beam([0,top-.31,-d+a*.542],[s*half,roof(half)-.31,-d+a*.542],.138,.17,0xe1b579,oak)
   if(uv)q.b.quad(p(x,d+.445,.398),p(X,d+.445,.398),p(X,d-.445,.398),p(x,d-.445,.398),
    paint,M.SIGN,null,timber())
  }
 }
 q.box(0,top-.287,-16.939,.593,.483,33.884,teak,oak,44)
 for(let s of sides)q.box(s*.318,top-.43,-16.939,.097,.138,33.884,honey,oak,44)
 for(let d of trusses){
  q.box(0,top-.471,-d,.67,.148,1.251,walnut,oak,47)
  q.box(0,top-.536,-d,.734,.068,1.301,gild,metal,47)
 }
}
