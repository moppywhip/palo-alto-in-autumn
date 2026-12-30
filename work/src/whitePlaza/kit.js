// Varsity and souvenir clothing. On a suspended jersey the weight is
// taken at the shoulders, leaving a loose ribbed hem and an open neck.
import {M,rng,pi,cos,sin,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {blockS,varsity} from './cardinal.js'

export const cardinal=0x9d1820,ivory=0xf6efe1,charcoal=0x27262b,grey=0xa2a2a2
const rackBlack=0x342c2a,oak=0xa86a35
export const home=[cardinal,0x9f1620,0x7f1119,charcoal,ivory,0xc0bfba,0x374146]
const away=[ivory,0xada8a3,0x6b6560,0x383739,0x54161a,0x885857,0xa3816e]
const pale=c=>c===ivory||c===grey||c===0xc0bfba||c===0xada8a3||c===0xa3816e
const textile=M.FABRIC
const both=[-1,1]
// A seam is a strip of elliptical sections. Carry the shoulder over
// the hanger and taper the sleeve to the wrist. The two normals at the
// elbow turn together so a grazing view does not reveal an open join.
function sleeve(f,s,H,short,jersey,c,edge){
 const p=[[.149,H-.067,.073,.043],[.214,H-.095,.075,.047],[.267,H-.141,.066,.054],
  [.281,H-.177,.065,.056],[.29,H-.202,.062,.055],[.299,H-.228,.061,.054]]
 if(!short)p.push([.302,.353,.06,.049],[.289,.291,.054,.052],[.271,.165,.056,.047],[.267,.113,.05,.044],[.256,.102,.048,.046],[.24,.038,.043,.041])
 const point=(i,j)=>{
  const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)]
  const [x,y,w,r]=p[i],dx=b[0]-a[0],dy=b[1]-a[1],k=w/Math.hypot(dx,dy)
  const v=j*pi*.25
  return f.p(s*(x-k*dy*cos(v)),y+k*dx*cos(v),.009+i*.003+r*sin(v))
 }
 for(let i=0;i<p.length-1;i++){
  const col=jersey&&(i===2||i===4)?edge:tint(c,i===p.length-2?.818:i%2?.979:1)
  for(let j=0;j<8;j++){
   let a=s>0?j:j+1,b=s>0?j+1:j
   f.b.quad(point(i,a),point(i,b),point(i+1,b),point(i+1,a),col,textile)
  }
 }
 const u=p.length-1
 for(let i=1;i<=5;i+=2){
  f.b.quad(point(u,0),point(u,i),point(u,i+1),point(u,i+2),tint(c,.429),textile)
 }
}
export function sweater(f,c,k,l,back=false){
 const light=pale(c),print=light?cardinal:ivory
 const jersey=k%4===2,hood=k%4===1,tee=k%4===3
 const H=hood?.669:tee?.605:.637
 if(!l){
  f.box(0,H*.489,0,.438,H*.942,.096,c,textile)
  f.box(0,H*.785,0,.574,.165,.112,c,textile)
  return
 }
 const cloth=(j,i,s)=>{
  const r=i/6,x=r*2-1
  const t=j/3
  const z=.036+(.013+.009*t)*cos(i*2.41+.882+t*.38)
  const y=H*t+(1-t)*.008*cos(i*3.065)-.089*t**6*x*x
  return f.p(x*(.208+t*.042+.017*sin(t*pi)),y,z*s+.013*sin(x*4.12+t*2))
 }
 for(let s of both){
  for(let j=0;j<3;j++)for(let i=0;i<6;i++){
   const a=s>0?i:i+1,b=s>0?i+1:i
   f.b.quad(cloth(j,a,s),cloth(j,b,s),cloth(j+1,b,s),cloth(j+1,a,s),c,textile)
  }
  for(let i=0;i<6;i++){
   const a=s>0?i:i+1,b=s>0?i+1:i,y=s>0?3:0
   f.b.quad(cloth(y,a,1),cloth(y,b,1),cloth(y,b,-1),cloth(y,a,-1),c,textile)
  }
  const side=s>0?6:0
  for(let j=0;j<3;j++){
   f.b.quad(cloth(j,side,s),cloth(j,side,-s),cloth(j+1,side,-s),cloth(j+1,side,s),tint(c,.884),textile)
  }
  if(l===2)sleeve(f,s,H,tee||jersey,jersey,c,print)
  else{
   f.pipe([s*.175,H-.062,0],[s*.297,H-.225,.021],.078,c,textile,.061,7)
   if(!tee&&!jersey)f.pipe([s*.299,H-.224,.019],[s*.235,.055,.042],.068,c,textile,.051,7)
  }
 }
 f.box(0,.016,0,.419,.042,.088,tint(c,.863),textile)
 f.pole(0,0,H-.036,.035,.089,tint(c,.82),textile,.082,10)
 f.pole(0,0,H-.002,.003,.072,tint(c,.319),textile,.075,10)
 const front=back?f.sub(0,0,pi):f
 if(jersey){
  sign(front,0,.318,.067,.278,.222,(k%3===2?'12':k%3===0?'26':'8'),print,'Rockwell',900,3)
  sign(front,0,.495,.065,.306,.084,varsity(light))
 }else if(tee){
  sign(front,0,.36,.075,.189,.237,blockS(light))
 }else{
  sign(front,0,.409,.075,.354,.122,varsity(light))
  if(hood){
   const pocket=tint(c,.894)
   front.b.quad(front.p(-.139,.071,.065),front.p(.139,.071,.065),front.p(.093,.205,.072),front.p(-.093,.205,.072),pocket,textile)
   front.box(0,.073,.061,.277,.017,.028,pocket,textile)
   front.pole(0,-.014,H-.083,.112,.134,tint(c,.756),textile,.088,9)
   for(let s of both)front.pipe([s*.067,H-.009,.088],[s*.108,.468,.084],.004,ivory,textile,.004,4)
  }else sign(front,0,.265,.072,.074,.092,blockS(!light))
 }
 if(l===2){
  front.box(-.176,.081,.055,.031,.072,.007,0xd8cbb4,M.MATTE)
  front.box(-.175,.073,.06,.026,.016,.003,0x6c564a,M.MATTE)
 }
}
function hang(q,c,k,l){
 q.pipe([0,.846,-.053],[0,.846,.055],.009,rackBlack,M.METAL,.009,6)
 q.box(0,.749,0,.009,.171,.011,rackBlack,M.METAL)
 for(let s of both)q.beam([0,.694,0],[s*.224,.546,0],.023,.019,oak,M.MAPLE)
 sweater(q,c,k,l)
}
// Four-way garment racks have independently stocked bars and adjustable
// rails. The narrow, parallel folds recede behind each outward facing top.
export function fourWay(q,k,l){
 const gen=rng(753+k),c=k%5?home:away
 const y=1.537
 q.box(0,.799,0,.057,1.495,.061,rackBlack,M.METAL)
 for(let i=0;i<4;i++){
  const f=q.sub(0,0,i*pi/2),z=.539+(i%2?.047:0),h=y+i%2*.134
  f.box(0,.063,.318,.039,.083,.634,rackBlack,M.METAL)
  f.box(0,.043,.566,.064,.086,.078,0x181615,M.MATTE)
  f.box(0,h,.29,.029,.033,.623,rackBlack,M.METAL)
  f.box(0,h+.011,.603,.04,.067,.034,0x97734d,M.METAL)
  const color=c[(k+i)%c.length]
  if(l){
   for(let j=1;j<=5;j++){
    const x=gen.b(-.021,.021),g=f.sub(x,z-j*.053,gen.b(-.022,.022),h-.814)
    const a=tint(color,gen.b(.68,1.028)),height=.611+gen.b(-.037,.042)
    g.box(0,.748,0,.013,.146,.014,0xa39b92,M.METAL)
    for(let s of both){
     g.beam([0,.714,0],[s*.226,.549,0],.024,.023,oak,M.MAPLE)
     g.beam([0,height-.045,.002],[s*.246,height-.132,.004],.111,.047,a,textile)
     const t=[s*.261+k%2*.004,height-.144,.004]
     g.pipe([s*.21,height-.091,.001],t,.036,a,textile,.034,6,false)
     const lower=(k+i)%4<2?.049:height-.236
     g.pipe(t,[s*.237,lower,.011],.035,a,textile,.027,6)
    }
    g.box(0,height/2-.051,0,.412,height-.091,.042,tint(a,.965),textile)
    if(l===2)g.box(0,.009,.001,.423,.043,.048,a,textile)
   }
  }
  hang(f.sub(0,z,gen.b(-.029,.029),h-.824),color,k+i,l)
 }
}
export function foldedKit(q,c,k,l,n){
 for(let j=0;j<n;j++){
  const v=q.sub(.006*sin(j*3+k),0,.031*cos(j*29+k),j*.058)
  v.box(0,.023,0,.341,.051,.335,tint(c,.901+.086*sin(j+2.4)),textile,31)
  if(l){
   v.box(0,.038,.163,.339,.035,.017,c,textile)
   v.box(-.102,.027,.172,.033,.031,.004,ivory,M.MATTE)
   if(j===n-1){
    v.flat(0,.054,0,.281,.093,0xffffff,M.SIGN,varsity(pale(c)))
    v.box(0,.058,-.123,.142,.028,.042,tint(c,.733),textile)
   }
  }
 }
}
export function island(q,k,l){
 const c=k%3?home:away
 q.box(0,.054,0,2.096,.109,.936,0x443837,M.MATTE)
 for(let x of [-1,1])for(let s of both)q.box(x,.468,s*.432,.063,.893,.059,rackBlack,M.METAL)
 for(let j=0;j<2;j++){
  const y=.123+j*.736
  q.box(0,y,0,2.173,.061,.973,oak,M.MAPLE)
  for(let s of both)for(let i=0;i<5;i++){
   const f=q.sub(.401*(i-2),.229*s,s<0?pi:0,y+.037)
   const t=k+i+j+(s<0?1:0)
   foldedKit(f,c[t%c.length],t,l,(j?2:5)+t%3)
  }
 }
}
export function cap(q,c,l){
 const top=tint(c,.889)
 q.pole(0,0,0,.078,.094,top,textile,.098,10)
 q.pole(0,0,.078,.044,.098,c,textile,.063,10)
 q.pole(0,0,.122,.012,.063,c,textile,.025,10)
 q.box(0,.022,.113,.167,.016,.099,c,textile)
 if(l){
  q.pole(0,0,.132,.008,.012,top,textile,.012,6)
  sign(q,0,.067,.102,.048,.06,blockS(pale(c)))
 }
}
