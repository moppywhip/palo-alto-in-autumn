// A short plain fascia over the two banks of folding doors at Sekoya.
// The taller return on the left is the end of a stepped, common parapet.
import {M,pi,sin,tint} from './palette.js'
import {sign,textFit,pic} from './atlas.js'
import {room,counter,glazing,entry} from './display.js'
import {shell,service,downpipe,shutter,units,enamel,ink} from './calAshMasonry.js'
import {shelves} from './calAshShop.js'
import {chair} from './calAshPatios.js'

const a=-38.837,b=-31.189,z=13.293,end=45.376,W=b-a
const navy=0x1b343e,blue=0x244e60,walnut=0x614338,gold=0xd2a36e,wax=0xf2e3c4
const copper=0x995332,oak=0xb0865f,plaster=0xdbc498,olive=0x61734a
export function crook(q,l,x,y,z,c=ink,reach=.56){
 if(!l)return
 const n=l===2?6:3,a=q.sub(x,z,0,y)
 const p=t=>[0,.243*sin(pi*t)+.128*t,t*reach]
 a.disk(0,0,.007,.078,.076,c,M.METAL,8)
 for(let i=0;i<n;i++)a.pipe(p(i/n),p((i+1)/n),.014,c,M.METAL,.014,4,false)
 a.pole(0,reach,.017,.124,.159,c,M.METAL,.043,l===2?9:6,false)
 if(l===2){
  a.pole(0,reach,.011,.017,.165,c,M.METAL,.163,8,false)
  a.pole(0,reach,.006,.017,.147,0xffde9c,M.GLOW,.141,8)
 }
}
function menu(q,l){
 if(!l)return
 const plate=pic('417 card',185,251,(g,w,h)=>{
  g.fillStyle='#e9e3ce';g.fillRect(0,0,w,h)
  textFit(g,'SEKOYA',92,20,105,21,'Serif',560,'#554839',9)
  for(let i=0;i<3;i++){
   textFit(g,['DINNER','COCKTAILS','WINE'][i],92,45+69*i,91,13,'Sans',700,'#744734',5)
   g.fillStyle='#837467'
   for(let j=0;j<6;j++){
    g.fillRect(19,58+69*i+7*j,105+27*sin(i+j*1.12),2)
    g.fillRect(155,58+69*i+7*j,10,2)
   }
  }
 })
 q.box(-3.324,1.447,.083,.626,.922,.117,0x9d8158,M.METAL,31)
 q.front(-3.324,1.447,.148,.557,.824,enamel,M.SIGN,plate)
}
function doors(q,l){
 const w=5.623,d=.34,h=3.048,x=.121
 for(let s of [-1,1]){
  const t=s*(W/2-w/2)-x
  q.box(s*(W/2-Math.abs(t)/2),1.586,-.284,Math.abs(t),3.173,.581,navy,M.STUCCO,13)
  q.box(s*(W/2-Math.abs(t)/2),.198,.029,Math.abs(t),.397,.071,0x485058,M.CONCRETE,29)
 }
 q.box(0,4.074,-.378,W,2.079,.788,navy,M.STUCCO,61)
 q.box(-1.592,5.867,-.418,4.46,1.727,.866,navy,M.STUCCO,29)
 q.box(-1.592,6.729,-.46,4.476,.052,.997,0x222d35,M.METAL,31)
 q.box(2.211,5.127,-.346,3.239,.069,.808,0x273038,M.METAL,31)
 q.box(-.042,3.144,.579,W-.872,.302,1.213,ink,M.MATTE,63)
 q.box(-.042,2.984,1.17,W-.883,.117,.041,0x2a3033,M.FABRIC,31)
 const p=q.sub(x,-d)
 if(!l)return p.front(0,1.531,0,w,3.064,0x453833,M.GLASS)
 const w1=w/6
 for(let side of [-1,1])glazing(p,side*2*w1,2*w1,.201,h,2,walnut,l,0,0,.067,.294)
 entry(p,0,0,2*w1,h,walnut,l,'',true,2.78,.157,true)
 for(let v of [-.145,.145])p.box(v,1.33,.179,.031,1.25,.045,gold,M.METAL,31)
 p.box(0,.19,.114,w,.081,.224,gold,M.METAL,31)
 sign(q,2.086,3.808,.039,2.522,.457,'SEKOYA',gold,'Serif',540,14,false,true)
 sign(q,3.476,3.248,.042,.449,.186,'417',wax,'Sans',640,4)
 q.ring(3.456,2.806,.038,.069,.074,.016,enamel,M.METAL,10,0,2*pi)
 for(let x of [1.491,2.601])crook(q,l,x,4.304,.047)
 menu(q,l)
 inside(p,l)
}
function silks(q,l,x,z,h,c){
 q.pole(x,z,h+.241,3.183-h,.013,ink,M.METAL,.013,4,false)
 q.pole(x,z,h,.206,.196,c,M.GLOW,.178,7,'end')
 for(let i=0;i<3;i++){
  let r=.312-i*.057
  q.pole(x,z,h+.048+i*.098,.087,r,c,M.MATTE,r+.024,9,false)
 }
 if(l===2)q.pole(x,z,h+.329,.121,.05,copper,M.METAL,.047,7,'end')
}
function inside(q,l){
 room(q,W-.322,3.39,14.545,plaster,0xb99b79,0x5e5043)
 q.box(0,3.275,-.47,W-.11,.288,1.054,0x714c37,M.PLANK,49)
 const seat=q.sub(-3.103,-8.231,pi/2)
 seat.box(0,.393,0,9.604,.476,.679,blue,M.FABRIC,31)
 seat.box(0,.927,-.213,9.626,.789,.271,blue,M.FABRIC,31)
 for(let k=0;k<5;k++){
  const z=-4.451-k*1.889,p=q.sub(-2.254,z)
  p.box(0,.908,0,.811,.067,1.781,oak,M.PLANK,31)
  p.pole(0,0,.161,.731,.063,ink,M.METAL,.072,6,false)
  for(let s of [-1,1]){
   chair(p.sub(.729,s*.398,pi/2,.158),1,0x2e2c2a)
   if(l!==2)continue
   for(let b of [-1,1]){
    p.pole(.214*b,.393*s,.946,.018,.143,wax,M.GLAZE,.133,7,'end')
    p.box(.181*b,.963,.392*s,.148,.022,.08,enamel,M.FABRIC,31)
   }
  }
  p.box(-1.109,1.346,.019,.277,.368,.063,walnut,M.PLANK,31)
  silks(p,l,.012,0,1.981+.136*(k%2),0xe1a452)
 }
 const lounge=q.sub(1.667,-2.444)
 lounge.flat(0,.165,0,2.89,3.819,olive,M.FABRIC)
 for(let i=0;i<3;i++){
  const v=lounge.sub(0,0,.662*i-2.177).sub(0,-1.111)
  v.box(0,.352,0,.793,.419,.765,0xb3aa93,M.FABRIC,31)
  v.box(0,.731,-.287,.791,.48,.146,0xa09480,M.FABRIC,31)
 }
 lounge.pole(0,0,.18,.437,.187,walnut,M.PLANK,.189,8,false)
 lounge.pole(0,0,.609,.068,.58,oak,M.PLANK,.581,10,'end')
 silks(lounge,l,.127,.554,2.062,0xb57859)
 silks(lounge,l,-.281,-.621,1.884,0xe29956)
 for(let i=0;i<2;i++)chair(lounge.sub(-.83,.451-i*.922,-pi/2,.16),1,0xbb5d37)
 const back=q.sub(2.572,-8.582,pi/2)
 counter(back,7.033,1.156,.816,walnut,0xcbb697)
 for(let i=0;i<4;i++)chair(back.sub(i*1.364-2.113,1.006,pi,.391),1,0xb68948)
 const wine=q.sub(2.231,-14.173)
 shelves(wine,l,2.603,2.628,4,'wine',417)
}
function roof(f,l){
 const q=shell(f,a,b,z,40.062,3.944,0xbaa589)
 f.box(-35.593,1.956,42.699,6.489,3.91,5.354,0xbda58b,M.STUCCO,29)
 const inner=shell(f,a+.008,b-.008,z+.272,32.46,4.391,0xbcad9c)
 for(let i=0;i<9;i++){
  const x=i/9-0.5,X=(i+1)/9-.5,top=t=>4.965-2.042*t*t
  const pt=(t,z)=>inner.p(t*W,top(t),z)
  inner.b.quad(pt(x,0),pt(X,0),pt(X,-18.888),pt(x,-18.888),0xc2baab,M.ROOF)
  inner.b.quad(pt(x,-18.888),pt(X,-18.888),inner.p(X*W,4.39,-18.888),inner.p(x*W,4.39,-18.888),0xb6a38a,M.STUCCO)
 }
 if(l){
  for(let t of [-2.591,2.491])downpipe(f.sub((a+b)/2,end),l,t,3.887)
  service(f.sub((a+b)/2,end),l,1.371,.054,0x785949)
  shutter(f.sub(a,0,pi/2),l,35.534,2.411,.062,1.032,.593,0x717376)
  units(f,l,4.945,[[-37.314,23.934,1.034,2.468,.374],[-34.827,24.014,1.361,2.894,.472]])
  units(f,l,3.941,[[-34.209,42.136,1.304,3.207,.531],[-36.008,35.784,2.341,2.092,.263]])
 }
 return q
}
export function sekoya(f,l){
 const q=roof(f,l)
 doors(q,l)
}
