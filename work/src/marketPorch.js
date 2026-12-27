// Canvas flower stand, red cart queues and the open pergola at the end
// of Hummingbird Way. The same cart is also pushed inside the grocery.
import {pi,TAU,sin,cos,round,max,min,rng,M,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {village,arcadeGrade,lotGrade} from './villagePlan.js'
import {flowers} from './lotus.js'
import {hoop} from './props.js'
import {tuft} from './garden.js'
const red=0xb71915,rail=0xe5261b,orange=0xf2681c,tire=0x272827,steel=0x777876,ink=0x392a20,
      cream=0xffe4be,metal=0x4c4a40,drift=0x9d8d74,oak=0x66513a,bronze=0x86623d
function mesh(){
 return pic('trolley mesh',124,72,(g,w,h)=>{
  g.fillStyle='#ec261b'
  for(let j=0;j<17;j++)g.fillRect(j*w/16,0,2,h)
  for(let j=0;j<8;j++)g.fillRect(0,j*h/7,w,1.83)
 })
}
export function cart(q,l,nested=false,full=false){
 if(!l){q.box(.054,.697,0,.886,.375,.549,red,M.METAL);return}
 for(let s of [-1,1]){
  const z=.276*s
  q.pipe([-.331,.218,z*.84],[.429,.218,z*.74],.015,red,M.METAL,.014,5)
  q.pipe([-.37,.992,z],[-.156,.218,z*.843],.019,rail,M.METAL,.019,6)
  q.pipe([-.167,.225,z*.843],[.257,.505,z*.763],.014,red,M.METAL,.013,5)
  for(let t of [-1,1]){
   if(nested&&t===1)continue
   let x=t===1?.418:-.309,zz=z*(t===1?.738:.839)
   q.box(x,.148,zz,.067,.138,.073,metal,M.METAL)
   for(let d of [-1,1]){
    q.disk(x,.07,zz+d*.029,.069,.069,tire,M.MATTE,10)
    if(l===2)q.disk(x,.07,zz+d*.031,.032,.032,steel,M.METAL,8)
   }
  }
  q.pipe([-.318,.941,z],[.492,.883,z*.769],.017,rail,M.METAL,.014,5)
  q.pipe([-.245,.511,z*.916],[.427,.523,z*.72],.014,red,M.METAL,.014,5)
  q.pipe([.427,.522,z*.72],[.496,.883,z*.77],.012,red,M.METAL,.013,5)
  let a=q.p(-.246,.512,z*.921),b=q.p(.432,.52,z*.727),c=q.p(.497,.89,z*.768),d=q.p(-.314,.939,z)
  q.b.quad(a,b,c,d,0xffeeee,M.SIGN,[-s*q.v,0,s*q.u],mesh())
  if(l===2&&!nested){
   for(let i=1;i<5;i++){
    const k=i/5
    q.pipe([-.244+k*.67,.512,z*(.918-.193*k)],[-.318+k*.81,.942-.058*k,z*(1-.234*k)],.006,rail,M.METAL,.006,4)
   }
   q.sub(0,z*1.014,s<0?pi:0).box(0,.737,0,.297,.119,.023,red,M.METAL)
   sign(q.sub(0,z*1.014,s<0?pi:0),0,.738,.014,.279,.088,'TRADER JOE’S',cream,'Fraunces',800,0)
  }
 }
 q.pipe([-.418,.996,-.315],[-.418,.996,.315],.027,red,M.METAL,.027,7)
 q.pipe([.432,.215,-.204],[.432,.215,.204],.013,red,M.METAL,.013,5)
 q.box(-.179,.835,0,.155,.03,.474,red,M.METAL)
 q.front(0,.765,.001,.048,.241,rail,M.METAL)
 let side=q.sub(.466,0,-pi/2)
 side.front(0,.707,0,.4,.358,0xfff4f2,M.SIGN,mesh())
 q.flat(.081,.512,0,.676,.435,0xffffff,M.SIGN,mesh())
 if(full){
  q.box(.267,.713,0,.219,.397,.298,0xb58950,M.MATTE)
  q.box(.253,.889,.014,.217,.348,.113,0x688448,M.MATTE)
  q.ball(-.011,.663,.062,.142,0x57672a,M.STONE,.131,.134,8)
  q.box(.023,.729,-.111,.165,.293,.153,0xe7d9a4,M.MATTE)
 }
}
export function bucket(f,x,y,z,l,seed,light=false){
 let r=rng(seed),h=r.b(.294,.371),w=r.b(.134,.175),c=r.pick([0x504942,0x2e2d28,0x353735,0x69533f])
 f.pole(x,z,y,h,w*.738,c,M.METAL,w,9)
 f.pole(x,z,y+h-.038,.039,w*1.043,tint(c,1.33),M.METAL,w*1.046,10)
 f.pole(x,z,y+h,.266,w*.554,light?0xe5d199:0x918461,M.FABRIC,w*.978,7)
 if(!l)return
 for(let j=0;j<(l===2?5:2);j++){
  let a=j*2.4,p=x+.103*cos(a),q=z+.103*sin(a),k=r.b(.213,.387)
  f.pipe([x,y+h,z],[p,y+h+k,q],.006,0x54703c,M.PLANK,.005,4)
  flowers(f,p,y+h+k,q,.141,l,r,light)
 }
}
function garden(q,l){
 const p=q.sub(264.477,91.831)
 const w=6.084
 q.box(264.477,2.739,91.02,w+.169,.148,.166,metal,M.METAL)
 // Quarter-cylinder awning over a stepped stand, cut without an end post.
 for(let i=0;i<12;i++){
  function at(s,j){
   const a=pi*j/24
   return p.p(w*s/2,2.478+.553*cos(a),-.759+sin(a)*1.365)
  }
  p.b.quad(at(-1,i+1),at(1,i+1),at(1,i),at(-1,i),tint(0xd22621,1-.027*i),M.FABRIC)
  for(let s of [-1,1])p.b.tri(at(s,i),at(s,i+1),p.p(s*w/2,2.478,-.759),red,M.FABRIC)
 }
 p.box(0,2.407,.591,w,.151,.045,red,M.FABRIC)
 p.box(0,2.331,.592,w,.024,.048,0x97211c,M.FABRIC)
 for(let i=0;i<3;i++){
  let z=.461-i*.458,h=.449+i*.363
  p.box(0,h*.5+.281,z,w-.073,h,.486,0x59402a,M.PLANK)
  p.box(0,h+.298,z,w,.071,.516,oak,M.PLANK)
  if(!l)continue
  for(let j=0;j<14;j++){
   let x=(j-6.5)*.415
   bucket(p,x,h+.332,z,l,193*j+i*17,i===1)
   if(j%3===1){
    p.box(x,h+.367,z+.263,.264,.109,.021,0xf4c964,M.PLANK,31)
    sign(p,x,h+.368,z+.275,.224,.086,['Bouquets','Tulips','Roses'][i],ink,'Script',400,1)
   }
  }
 }
 for(let j=0;j<2;j++){
  let x=260.157+j*.541
  q.pole(x,91.764,.283,.906,.241,red,M.METAL,.243,12)
  q.pole(x,91.764,1.192,.062,.258,rail,M.METAL,.252,12)
  q.pole(x,91.764,1.257,.034,.179,0x392526,M.METAL,.186,12)
 }
}
const railPosts=[65.102,69.077,73.329,78.518,83.544,89.431]
const cycleSpots=[84.853,85.737,86.61,87.488,88.385]
const rows=[[256.9,91.858,13],[257.33,92.655,16],[257.3,93.456,15],[256.859,94.296,10]]
function renderPorch(b,unused,l){
 let f=village(b)
 for(let z of railPosts){
  f.box(252.158,1.624,z,.264,2.726,.259,drift,M.PLANK)
  f.box(253.89,2.848,z,3.698,.231,.198,drift,M.PLANK)
  f.box(252.158,.451,z,.33,.363,.336,0x807661,M.STONE)
  if(l){
   f.beam([252.201,2.294,z],[252.812,2.821,z],.121,.168,oak,M.PLANK)
   for(let a of [-.099,.099])f.sub(252.158,z,pi/2).disk(a,2.818,.149,.019,.019,metal,M.METAL,6)
  }
 }
 f.box(252.158,2.899,77.235,.297,.288,24.992,0x93836d,M.PLANK)
 f.box(255.354,2.913,77.235,.177,.197,24.996,0x8e7a62,M.PLANK)
 const g=f.sub(252.158,71.113,pi/2)
 g.box(0,2.91,.152,.681,.237,.079,oak,M.PLANK)
 sign(g,0,2.911,.194,.518,.183,'140',0xffefbb,'Fraunces',570,6)
 if(l)for(let i=0;i<=68;i++){
  const z=64.989+i*.359
  f.box(253.794,3.052,z,3.981,.112,.126,tint(drift,.978+.068*sin(27*i)),M.PLANK)
  if(i%11===4)f.box(253.813,2.941,z,1.181,.07,.134,0xffdeaa,M.GLOW)
 }
 for(let z of [78.518,83.544,89.431]){
  const v=f.sub(252.158,z,pi/2)
  v.box(0,1.641,.155,.304,.471,.036,0x184b78,M.METAL)
  const uv=pic('tc-ada-panel',71,114,(c,w,h)=>{
   c.strokeStyle='#fff';c.lineWidth=3;c.strokeRect(2,2,w-4,h-4)
   c.beginPath();c.arc(31,53,17,0,TAU);c.stroke()
   c.fillStyle='#fff';c.beginPath();c.arc(32,17,6,0,TAU);c.fill()
   c.lineWidth=5;c.beginPath();c.moveTo(32,25);c.lineTo(34,46);c.lineTo(49,46);c.lineTo(56,62);c.stroke()
   textFit(c,'PARKING',35,85,56,16,'Narrow',695)
   textFit(c,'ONLY',35,100,45,13,'Narrow',700)
  })
  v.front(0,1.641,.174,.304,.471,0xffffff,M.SIGN,uv)
 }
 for(let [j,z]of cycleSpots.entries())hoop(f.sub(255.105,z,0,arcadeGrade),l,j===1?0:[0x273139,0,0x864525,0x6094b1,0x642126][j])
 for(let [x,z,n] of rows){
  const q=f.sub(x,z,0,arcadeGrade)
  if(!l)q.box(.054+(n-1)*.121,.697,0,.886+(n-1)*.242,.375,.549,red,M.METAL)
  else for(let j=0;j<n;j++)cart(q.sub(j*.242,0),l,j>0)
 }
 if(l){
  for(let z of [91.461,92.266,93.06,93.841,94.683]){
   for(let x of [256.23,258.16,260.055])f.pole(x,z,.304,.637,.027,steel,M.CHROME,.027,7)
   f.pipe([256.23,.941,z],[260.057,.941,z],.03,metal,M.CHROME,.03,7)
  }
  for(let z of [80.206,81.001,82.022,83.142,84.254,85.355,86.493,87.548,88.3])f.sub(248.316,z,-.49).flat(0,.181,0,1.283,.041,0x395c96,M.WHITELINE)
 }
 garden(f,l)
}
export function marketApproach(world,insert){
 const nav=world.nav,q=village(null)
 const p=q.sub(256.2,84.28)
 insert(p.x,p.z,renderPorch,null,26)
 for(let z of railPosts)nav.rect(q,252.158,z,.28,.269)
 for(let z of cycleSpots)nav.rect(q,255.105,z,1.839,.451)
 for(let [x,z,n]of rows)nav.rect(q,x+.121*(n-1),z,.983+.242*(n-1),.621)
 nav.rect(q,258.144,93.034,3.934,3.225,.068)
 nav.rect(q,264.462,91.851,6.078,1.389,.091)
 nav.rect(q,260.43,91.784,1.093,.488,.092)
}
