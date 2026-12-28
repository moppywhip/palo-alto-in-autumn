// Furniture, wall gardens, fittings and lettering inside 271 University.
import {M,pi,TAU,cos,sin,rng,tint,abs,sqrt,mix} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,paper,bronze,silver} from './millwork.js'
import {surface,lathe} from './tableware.js'
import {menuCard} from './unionCard.js'

const brass=0xb48a55,copper=0xaf612f,oak=0x92623b,walnut=0x623d29
const ink=0x281f1b,butter=0xffebbe,bulb=0xffd890
// Signed packed material bytes 139, 140, 141 and 143.
export const block=-117,painted=-116,hide=-115,formwork=-113
const pad=0x302c27
// Stamped bistro chairs. The back hoop rounds onto the shoulders of
// the fan-shaped steel splat, leaving two windows on either side.
export function chair(p,l,j){
 const skin=[0x8f2028,0x90182b,0x9b212b,0x7d1823,0x96212b,0x88162b,0x94adb1,0x9ab4b8][j%8]
 const n=l===2?8:5
 const foot=(x,d,u)=>[x*(.213-.054*u),.009+.407*u,d*(.213-.047*u)]
 for(let x of [-1,1])for(let d of [-1,1]){
  const a=foot(x,d,0),b=foot(x,d,1)
  p.pipe(a,b,.0124,skin,M.GLAZE,.026,n)
  if(l===2){
   p.beam(a,b,.024,.032,skin,M.METAL)
   p.pole(a[0],a[2],0,.018,.014,ink,M.METAL)
  }
 }
 for(let x of [-1,1]){
  p.pipe(foot(x,-1,.353),foot(x,1,.353),.009,skin,M.METAL,.009,n)
  p.pipe(foot(x,-1,.91),foot(-x,1,.91),.011,skin,M.METAL,.011,n)
 }
 const rnd=a=>Math.sign(a)*Math.pow(abs(a),.413)
 const form=(a,r,y,c)=>[rnd(cos(a))*r,y,rnd(sin(a))*r*.948,c]
 lathe(p,[[.002,.382],[.18,.383],[.195,.391],[.203,.417],[.2,.428],[.009,.43]],skin,M.GLAZE,l===2?20:12,form)
 lathe(p,[[.155,.424],[.17,.426],[.181,.436],[.175,.454],[.139,.464],[.003,.464]],pad,hide,l===2?20:12,form)
 const back=(s,y,t)=>[s*(.174-.005*y),y,-.201-.058*(y-.408)+s*s*.061+t]
 for(let s of [-1,1]){
  const path=[back(s,.385,.014),back(s*1.078,.457,.003),back(s*1.008,.761,.002),back(s*.929,.806,0),back(s*.778,.826,0),back(s*.439,.834,0),back(0,.835,0)]
  for(let k=1;k<path.length;k++)p.pipe(path[k-1],path[k],.012,skin,M.GLAZE,.012,n,false)
  if(l===2){
   for(let k of [2,3,4])p.ball(...path[k],.012,skin,M.GLAZE,.012,.012,5)
   p.pipe(back(s*.283,.419,0),back(s*.519,.824,0),.0065,skin,M.METAL,.006,n)
   p.ball(...back(.255*s,.477,.005),.005,brass,M.METAL,.005,.005,5)
  }
 }
 for(let k of [-1,1])surface(p,l===2?8:4,4,(u,t)=>{
  const y=.391+.448*t,s=(2*u-1)*(.254+.275*t)
  const [x,Y,z]=back(s,y,k*.0021)
  return [x,Y,z-.006*sin(pi*t),skin]
 },M.GLAZE,false,k>0)
 if(l===2)for(let s of [-1,1])p.pipe([s*.017,.79,-.223],[s*.013,.533,-.208],.0032,tint(skin,.79),M.METAL)
}

export function stool(p,l,top=.716){
 const y=top-.108,leg=0x38271e
 for(let i=0;i<4;i++){
  const g=p.sub(0,0,i*pi/2+pi/4)
  g.beam([0,.008,.214],[0,y,.154],.039,.041,leg,M.MAPLE)
  if(l===2){
   g.pole(0,.214,0,.018,.021,ink,M.METAL,.023,7)
   g.box(0,y-.065,.157,.047,.113,.049,leg,M.MAPLE)
  }
 }
 const N=l===2?24:12
 lathe(p,[[.009,y-.037],[.163,y-.036],[.201,y-.022],[.212,y+.008],[.21,y+.03],[.031,y+.04]],leg,M.PLANK,N)
 lathe(p,[[.159,y],[.21,y+.006],[.222,y+.031],[.221,y+.072],[.194,top-.012],[.129,top-.002],[.002,top]],pad,hide,N)
 for(let j=0;j<N;j++){
  const a=TAU*j/N,A=TAU*(j+1)/N
  if(l===2)p.ball(.222*cos(a),y+.031,.222*sin(a),.0079,brass,M.CHROME,.0079,.0079,5)
  p.pipe([.196*cos(a),.238,.196*sin(a)],[.196*cos(A),.238,.196*sin(A)],.012,bronze,M.METAL,.012,6,false)
 }
}
export function slab(p,j,l){
 const R=rng(371+j)
 // Keep the joint dark between pushed pairs, even under the skylights.
 p.box(0,.761,0,.82,.019,.052,0x30201b,M.PLANK)
 // Each pushed pair has its own bookmatched pieces and a narrow joint.
 for(let d of [-1,1]){
  const t=p.sub(0,d*.342)
  for(let k=-1;k<=1;k++){
   let h=k===0?.286:.276,x=k*.282
   const c=tint(j<2?0x85503b:j%2?0xa37152:0xa06b4f,R.b(.942,1.056))
   t.box(x,.75,0,h,.067,.68,c,block)
   t.box(x,.7847,0,h-.0021,.0036,.678,c,block)
   if(l===2){
    for(let s of [-1,1])t.box(x,.783,s*.339,h-.002,.004,.0024,tint(c,1.066),block)
   }
  }
  t.box(0,.717,.002,.729,.029,.532,walnut,M.PLANK)
 }
}
export function cruet(p,j,l){
 const f=p.sub(0,0,j%2?.037:-.021,.787)
 // A slim caddy at the joint, two small shakers and a rolled paper card.
 f.box(0,.0045,0,.148,.009,.091,walnut,M.PLANK)
 for(let d of [-1,1]){
  const q=f.sub(.043*d,.012)
  const c=d>0?0xf2e8cd:0x44322a
  lathe(q,[[.003,.01],[.021,.01],[.023,.018],[.021,.058],[.016,.069],[.015,.075]],c,M.MATTE,l===2?12:7)
  lathe(q,[[.017,.068],[.018,.071],[.017,.077],[.014,.082],[.002,.085]],silver,M.CHROME,l===2?12:7)
  if(l===2){
   const shell=0x164d00
   lathe(q,[[.022,.011],[.0246,.014],[.024,.026],[.022,.059],[.016,.068]],shell,78,10)
   for(let i=0;i<6;i++)q.pole(cos(i*pi/3)*.008,sin(i*pi/3)*.008,.083,.002,.0013,ink,M.MATTE,.001,4)
  }
 }
 if(j===4||j===0||j===7||j===10||j===13||j===16){
  // Low arrangements of pale pinks between the two sets of tumblers.
  const R=rng(5919+j),v=f.sub(0,-.039,0,.008)
  lathe(v,[[.019,0],[.029,.004],[.033,.055],[.022,.076],[.019,.094],[.022,.1]],0x92b6aa,M.GLAZE,l===2?14:7)
  for(let i=0;i<8;i++){
   const a=i*TAU/7,r=i===7?0:R.b(.031,.052)
   const x=cos(a)*r,z=sin(a)*r*.681,y=i===7?.211:R.b(.138,.196)
   v.pipe([0,.078,0],[x,y,z],.0029,0x5b763b,M.MATTE,.0017,4,false)
   const c=R.pick([0xe7909a,0xe98482,0xffded0,0xfff3d6])
   if(l===2){
    const g=v.sub(x,z,a,y)
    for(let k=0;k<7;k++){
     const h=g.sub(0,0,TAU*k/7)
     h.ball(.013,0,0,.014,c,M.FABRIC,.009,.009,5)
    }
    g.ball(0,.005,0,.011,0xeeac5b,M.FABRIC,.009,.011,6)
    g.pipe([-.017,-.037,0],[.023,-.006,.007],.011,0x5f843b,M.MATTE,.002,6)
   }else v.ball(x,y,z,.02,c,M.FABRIC,.016,.022,6)
  }
  return
 }
 if(j<6){
  const g=f.sub(0,-.082,-pi/2+.063*j)
  g.box(0,.006,0,.131,.012,.054,0x946a48,M.MAPLE)
  g.box(0,.079,0,.103,.148,.004,paper,M.FABRIC)
  if(l===2)for(let a of [0,pi])g.sub(0,0,a).front(0,.081,.0028,.101,.141,0xffffff,M.SIGN,menuCard())
  const v=f.sub(.015,.091)
  lathe(v,[[.035,.001],[.041,.007],[.042,.107],[.039,.111],[.036,.108],[.034,.074]],0x7d1930,M.GLAZE,12)
  v.pole(0,0,.069,.012,.036,0xebe0c9,M.MATTE,.035,12)
  v.pole(0,0,.081,.008,.0014,ink,M.MATTE)
  return
 }
 let g=f.sub(0,-.035)
 g.pole(0,0,.009,.017,.024,brass,M.METAL,.021,10)
 g.pole(0,0,.024,.099,.003,brass,M.METAL)
 g.box(0,.158,0,.094,.083,.004,paper,M.MATTE)
 for(let s of [0,pi]){
  let a=g.sub(0,0,s)
  sign(a,0,.169,.0036,.051,.034,String(j+1),ink,'Serif',530)
  if(l===2)sign(a,0,.14,.0036,.079,.008,'LOCAL UNION 271',walnut,'Narrow',689)
 }
}
export function linenRoll(f,l){
 f.pole(0,0,0,.013,.087,paper,M.GLAZE,.105,l===2?16:9)
 const g=f.sub(-.014,.006,-1.412,.012)
 const glass=f.sub(.131,-.128)
 lathe(glass,[[.026,.002],[.028,.009],[.032,.077],[.034,.092]],0x204d00,78,l===2?14:7)
 lathe(glass,[[.032,.089],[.034,.091],[.033,.093],[.031,.091]],0xc6d7cd,M.CHROME,l===2?14:7)
 if(l===2){
  for(let i=0;i<8;i++){
   const t=glass.sub(0,0,TAU*i/8)
   t.pipe([.029,.009,0],[.032,.074,0],.00072,0xcdd9cc,M.CHROME,.00041,4,false)
  }
 }
 g.pipe([-.101,.021,0],[.098,.021,0],.023,0x302c33,M.FABRIC,.022,10)
 g.pipe([-.027,.021,0],[.019,.021,0],.024,0x564343,M.MATTE,.0235,12)
 if(l===2){
  g.pipe([-.023,.021,0],[-.021,.021,0],.0243,ink,M.MATTE,.0243,12)
  for(let j=0;j<4;j++)g.pipe([.071,.018,-.008+j*.004],[.128,.031,-.008+j*.004],.00186,silver,M.CHROME,.00061,5)
  g.pipe([-.125,.016,0],[-.081,.021,0],.006,silver,M.CHROME,.004,7)
 }
}
export function filaments(p,l,R){
 p.pole(0,0,5.758,.061,.108,iron,M.METAL,.116,10)
 for(let j=0;j<5;j++){
  const angle=TAU*j/5,dist=j===0?.031:.237
  const f=p.sub(cos(angle)*dist,sin(angle)*dist,angle)
  const y=3.173+.139*j+R.b(-.118,.092)
  f.pipe([0,y,0],[-.83*dist,5.77,0],.0041,0x342e26,M.MATTE,.0036,6)
  f.pole(0,0,y-.039,.067,.03,bronze,M.METAL,.019,8)
  f.pole(0,0,y-.063,.033,.031,brass,M.METAL,.03,8)
  if(l===2){
   for(let h of [.028,.039,.061])f.pole(0,0,y-h,.004,.0317,ink,M.METAL,.032,8)
   let q=f.sub(0,0,0,y)
   lathe(q,[[.003,-.191],[.025,-.186],[.043,-.17],[.049,-.142],[.047,-.113],[.028,-.076],[.025,-.054]],0x0d4d00,78,12)
   for(let x of [-.016,.016]){
    q.pipe([x*.33,-.063,0],[x,-.149,0],.0031,butter,M.GLOW,.0031,5)
    q.pipe([x,-.149,0],[0,-.101,0],.0026,bulb,M.GLOW,.0026,4)
   }
   q.ball(0,-.126,0,.0197,0xffb243,M.GLOW,.036,.018,6)
   q.pipe([-.028,-.086,.016],[-.041,-.138,.02],.0025,0xfff5de,M.CHROME,.0016,5)
  }else f.ball(0,y-.127,0,.033,bulb,M.GLOW,.057,.033,6)
 }
}


// A folded pothos leaf follows a curved midrib. The two rounded lobes
// sit above the stem. Small leaves along the vine hang down by the tip.
export function leaf(p,R,l,length,rise){
 const bend=length*R.b(.106,.421),w=length*R.b(.242,.376)
 const c=R.pick([0x67903f,0x4d7e49,0x839f48,0x437244,0x507943,0x75853c,0x365f31,0x385f27])
 const stripe=R()<.248,twist=R.b(-.831,.793)
 const rows=l===2?7:4,b=p.b
 const center=(t,s)=>{
  const arc=sin(pi*t),lobe=Math.pow(Math.max(0,arc),.736)*(1.367-.937*t)
  const r=w*lobe+.00037
  const x=length*t-Math.abs(s)*w*.371*lobe*(1-t)
  const y=rise*t+(bend+Math.min(length*.26,Math.abs(rise)*.313))*arc
  const a=twist*(.371+.791*t)+.221*sin(3.72*t)
  return [x,y+s*r*sin(a)-Math.abs(s)*r*.274,cos(a)*r*s]
 }
 for(let d of [-1,1]){
  let m=p.p(...center(0,0)),edge=p.p(...center(0,d))
  for(let j=1;j<=rows;j++){
   const t=j/rows,u=p.p(...center(t,0)),v=p.p(...center(t,d))
   const variegated=stripe&&d<0&&t>.29&&t<.719
   const col=tint(variegated?0xa0ad61:c,.785+.295*t+(d>0?.107:0))
   if(d>0)b.quad(m,edge,v,u,col,M.MATTE)
   else b.quad(edge,m,u,v,col,M.MATTE)
   if(l===2&&d<0&&j<rows&&length>.134){
    const a=center((j-1)/rows,0),e=center(t,0)
    a[1]+=.001;e[1]+=.001
    p.pipe(a,e,.00147,tint(c,1.48),M.MATTE,.00071,3,false)
   }
   m=u;edge=v
  }
 }
}
// Narrow, cream-striped leaves arch out of a rosette. Keep a separate
// bend for every ribbon so that the tips curl below the planter.
export function ribbon(f,R,l){
 const angle=R.b(-.286,3.411),length=R.b(.152,.396)
 const q=f.sub(0,0,angle)
 const height=R.b(.096,.298),bend=R.b(.085,.277),scale=R.b(.009,.021)
 const stripe=R()<.638,green=R.pick([0x679039,0x789453,0x82a144,0x628039])
 const steps=l===2?9:5
 const point=(t,s)=>{
  const w=scale*(.039+.953*Math.pow(1-t,.443))*s
  const rot=t*1.749+.083
  return q.p(length*t*t+.016*t,height*sin(t*2.268)-bend*t*t+sin(rot)*w,cos(rot)*w)
 }
 for(let j=1;j<=steps;j++){
  const u=(j-1)/steps,t=j/steps
  const c=tint(green,.71+.387*t)
  const rails=stripe&&l===2?[-1,-.343,.326,1]:[-1,1]
  for(let i=1;i<rails.length;i++){
   const a=rails[i-1],z=rails[i]
   q.b.quad(point(u,a),point(u,z),point(t,z),point(t,a),i===2?0xb9c887:c,M.MATTE)
  }
 }
}
export function trail(p,R,l,count){
 let a=R.b(0,6.28),x=0,z=0,y=0
 for(let i=0;i<count;i++){
  a+=.41
  const u=x+sin(a)*.024,v=z+.015*cos(a),h=y-.067
  p.pipe([x,y,z],[u,h,v],.0047,0x56662f,M.MATTE,.003,4,false)
  x=u;z=v;y=h
  for(let d of [-1,1]){
   const q=p.sub(x,z,pi/2+d*1.08+R.b(-.74,.71),y)
   leaf(q,R,l,R.b(.063,.157),R.b(-.106,-.025))
  }
 }
}
export function trough(f,w,l,R,drop){
 f.box(0,0,.103,w,.154,.216,walnut,M.PLANK)
 f.box(0,.079,.119,w+.022,.023,.231,oak,M.MAPLE)
 f.box(0,.095,.117,w-.041,.014,.196,ink,M.MATTE)
 for(let x of [-.368,.368])f.box(w*x,-.081,.052,.052,.228,.096,bronze,M.METAL)
 if(!l)return
 const k=Math.ceil(w*3.821)
 for(let j=0;j<k;j++){
  const x=w*((j+.5)/k-.5)
  const t=f.sub(x,.161,0,.093)
  if(j%4===1||k===2&&j===0){
   for(let i=0;i<(l===2?25:12);i++)ribbon(t,R,l)
   continue
  }
  for(let i=0;i<(l===2?16:9);i++){
   const q=f.sub(x+R.b(-.067,.062),R.b(.069,.195),R.b(-.045,3.111),.097)
   const h=i%4?R.b(-.112,.226):R.b(.187,.349)
   leaf(q,R,l,R.b(.139,.284),h)
  }
  if(j%3!==2||j===k-1)trail(f.sub(x,.22,0,.088),R,l,Math.ceil((l===2?1:.782)*drop*R.b(.46,1.166)))
 }
}
// The small arrow is over the kitchen pass, between the square grilles.
const arrow=()=>pic('271 kitchen arrow',397,152,(c,w,h)=>{
 const R=rng(1561)
 c.fillStyle='#d69030';c.fillRect(0,0,w,h)
 for(let i=0;i<147;i++){
  c.fillStyle=i%3?'#8b531f48':'#82452383'
  c.fillRect(R()*w-76,R()*h,R.b(16,167),R.b(.46,1.67))
 }
 c.strokeStyle='#5b2c19';c.lineWidth=5;c.strokeRect(4,4,w-8,h-8)
 for(let [ink,k] of [['#4e2113',5],['#fff1a5',-2],['#bd3316',0]]){
  textFit(c,'EAT!',w*.5+k,h*.433+k,w*.866,h*.736,'Narrow',893,ink,13,true)
 }
 c.fillStyle='#862311'
 c.fillRect(57,122,293,9);c.beginPath();c.moveTo(33,127);c.lineTo(78,109);c.lineTo(78,142);c.closePath();c.fill()
})
export function marquee(p){
 const w=1.346,h=.546
 p.box(0,0,0,w+.068,h+.079,.14,0x825439,M.MAPLE)
 p.front(0,0,.075,w,h,0xf0d49d,M.LIT,arrow())
 for(let s of [-1,1]){
  p.box(.5*w*s,0,.077,.022,h+.029,.038,brass,M.METAL)
  p.box(0,.5*h*s,.079,w+.028,.022,.039,brass,M.METAL)
  for(let j=0;j<=10;j++)p.ball((j-5)*w*.095,.487*h*s,.099,.0114,bulb,M.GLOW,.012,.009,5)
 }
}
export function sconce(f,l){
 f.box(0,0,0,.097,.186,.077,bronze,M.METAL)
 f.pipe([0,0,0],[0,.123,.147],.012,iron,M.METAL)
 f.pipe([0,.123,.147],[0,.081,.214],.013,iron,M.METAL)
 f.pole(0,.212,.039,.071,.039,bronze,M.METAL,.021,8)
 f.pole(0,.212,.016,.035,.089,brass,M.METAL,.037,10)
 f.ball(0,-.024,.212,.036,0xffc867,M.GLOW,.058,.041,8)
 if(l===2)for(let i=0;i<8;i++){
  let p=f.sub(0,.212,TAU*i/8)
  p.pipe([.074,.019,0],[.041,-.089,0],.003,bronze,M.METAL,.003,4)
 }
}


export function corbel(f,l){
 // A plaster bracket rolls out from a short dentil course to the
 // spring of the arch. Lay the low diamond relief on the curved face.
 const q=f.sub(0,0,0,3.823)
 const depth=t=>.156+.371*(1-(1-t)**3.1)
 const pos=(x,t,h=0)=>[x,.057+.903*t,depth(t)+h]
 const N=l===2?14:8
 for(let j=0;j<N;j++){
  const t=j/N,u=(j+1)/N
  const A=q.p(...pos(-.217,t)),B=q.p(...pos(.217,t))
  const C=q.p(...pos(.217,u)),D=q.p(...pos(-.217,u))
  q.b.quad(A,B,C,D,boneColor,M.STUCCO)
  q.b.quad(q.p(-.217,pos(0,t)[1],0),A,D,q.p(-.217,pos(0,u)[1],0),paper,M.STUCCO)
  q.b.quad(B,q.p(.217,pos(0,t)[1],0),q.p(.217,pos(0,u)[1],0),C,paper,M.STUCCO)
  if(l===2)for(let s of [-1,1])for(let x of [.157,.205])
   q.pipe(pos(x*s,t),pos(x*s,u),.013,paper,M.STUCCO,.013,6,false)
 }
 q.box(0,.028,.101,.472,.064,.212,paper,M.STUCCO)
 q.box(0,.014,.082,.49,.024,.185,boneColor,M.STUCCO)
 q.box(0,.994,.251,.462,.069,.583,paper,M.STUCCO)
 q.box(0,1.055,.228,.471,.061,.636,paper,M.STUCCO)
 if(l!==2)return
 for(let k=-4;k<=4;k++)q.box(k*.052,-.021,.098,.034,.061,.112,paper,M.STUCCO)
 const rod=(x,t,v,u,h,r)=>q.pipe(pos(x,t,h),pos(v,u,h),r,paper,M.STUCCO,r,5,false)
 for(let t of [.092,.912])rod(-.21,t,.21,t,.006,.011)
 for(let j=0;j<10;j++){
  const t=.092+.082*j,u=t+.082
  for(let i=0;i<3;i++){
   const x=-.147+.098*i,w=x+.098
   // Alternating diagonal ribs and rosettes framed by two narrow vines.
   rod(x,t,w,u,.008,.0078)
   rod(x,u,w,t,.007,.0078)
   if((j+i)%2===0){
    const a=pos(x+.049,t+.041,.014)
    q.ball(...a,.023,0xe8e4dc,M.STUCCO,.029,.014,6)
    q.ball(a[0],a[1],a[2]+.012,.012,paper,M.STUCCO,.014,.008,5)
   }
  }
  for(let d of [-1,1]){
   const x=d*.181,dx=(j%2?1:-1)*.017
   rod(x+dx,t,x-dx,u,.006,.008)
   q.ball(...pos(x,t+.043,.009),.012,paper,M.STUCCO,.022,.009,5)
  }
 }
}
const boneColor=0xede9df

export function track(f,l){
 for(let s of [-1,1]){
  const q=f.sub(s*2.299,0)
  q.box(0,5.912,0,.064,.051,2.703,paper,M.METAL)
  if(l===2){
   for(let j of [-1,0,1]){
    let p=q.sub(0,j*1.159)
    p.pole(0,0,5.83,.072,.011,silver,M.METAL,.013,6)
    p.pipe([0,5.849,0],[s*.076,5.716,0],.057,paper,M.METAL,.059,9)
    p.pipe([s*.079,5.709,0],[s*.081,5.7,0],.041,0xffe8c8,M.GLOW,.042,9)
   }
  }
 }
}
