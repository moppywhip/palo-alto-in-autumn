// CorePower Yoga, suite 105. The front room follows the west side of the
// bakery, then opens out over almost twice its width at the back.
import {M,pi,sin,cos,tint,rng} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {shopDoor,envelope,placard} from './villageRoom.js'
import {yoga} from './villageSuitePlan.js'
import {coreType,studioBill,dial} from './studioPrint.js'
import {tablet,tracklights,counter} from './display.js'
import {cushion} from './upholstery.js'
import {sprig} from './villageParlor.js'
const milk=0xf8f6ed,bone=0xd9cfc0,warm=0xf4e7cc,gray=0x666360,graphite=0x29272a,
 zinc=0xbebcbc,orange=0xd27930,walnut=0x744735,acacia=0xc0966b
const pigment=[0x3a4656,0x604659,0xa8aea3,0x907186,0x324142,0xc49d79,0xb25648,0x3a7779]
export function yogaFront(f,v,l){
 shopDoor(f,v,l,yoga,{b:.198,h:2.247,spacing:1.58,bar:1.944,glassStrength:.174})
 f.front(1.649,1.577,.022,.991,.349,0xffffff,M.SIGN,coreType())
 if(l)placard(f,-1.996,1.359,-.141,.251,.359,studioBill(true))
}
// Horizontal rolled hand towels, with a folded end and a small hollow.
function towels(q,x,y,z,rows,l,cols=rows){
 for(let j=0;j<rows;j++)for(let i=0;i<cols-j;i++){
  const X=x+(i-(cols-j-1)*.5)*.103,h=y+.053+j*.09,Z=z+.007*sin(31.1*i-5.4*j)
  q.pipe([X,h,Z-.24],[X,h,Z],.051,milk,M.FABRIC,.051,l===2?11:6)
  if(l===2){
   q.disk(X,h,Z+.002,.038,.038,0xdbcdbc,M.FABRIC,10)
   q.disk(X+.002,h,Z+.004,.033,.033,0xf2f0e9,M.FABRIC,9)
   q.disk(X,h,Z+.006,.013,.011,0xab9c87,M.FABRIC,7)
  }
 }
}
function lobby(f,l){
 const q=f.sub(1.042,-4.472)
 q.box(0,1.376,-.077,2.62,2.745,.143,milk,M.MATTE)
 q.front(-.352,1.956,.017,1.617,.539,0xffffff,M.SIGN,coreType())
 const desk=f.sub(1.03,-2.974)
 counter(desk,2.368,1.026,.506,0xe1dbd0,milk,M.TRAVERTINE,0)
 desk.box(1.129,.496,-.624,.148,.968,.735,bone,M.TRAVERTINE)
 if(!l)return
 for(let s of [-1,1])desk.box(s*1.161,.543,.261,.036,.987,.028,zinc,M.METAL)
 tablet(desk,.563,.008,1.05,l)
 tablet(desk,-.067,.121,1.05,l,1)
 sprig(desk,-.936,1.051,.005,l,.478)
 q.pipe([.842,2.08,.006],[.842,2.08,.057],.195,graphite,M.METAL,.195,18)
 q.front(.842,2.08,.061,.364,.364,0xffffff,M.SIGN,dial())
 q.box(0,.441,.029,2.507,.873,.072,0x524f4b,M.MATTE)
 for(const h of [.051,.322,.586,.866])q.box(0,h,.236,2.517,.037,.437,milk,M.PLANK)
 for(let k=0;k<6;k++)q.box((k-2.5)*.496,.454,.23,.023,.786,.424,milk,M.PLANK)
 towels(q,-.607,.889,.383,6,l,8)
 for(let i=0;i<3;i++)for(let j=0;j<5;j++){
  const x=(j-2)*.496,h=.076+i*.265
  if(j<2&&i!==1)towels(q,x,h,.394,2,l,4)
  else for(let k=0;k<3;k++)q.box(x,h+k*.052+.024,.276,.331-.009*k,.053,.29,pigment[(i+j*2)%8],M.FABRIC)
 }
 const a=f.sub(-2.039,-1.886,-pi/2)
 a.box(0,1.131,-.236,2.843,2.247,.08,bone,M.PLANK)
 for(const y of [.091,.569,1.033,1.556,2.199])a.box(0,y,.006,2.851,.038,.484,acacia,M.PLANK)
 for(const x of [-1.412,-.51,.509,1.412])a.box(x,1.147,0,.037,2.156,.469,milk,M.PLANK)
 for(let i=0;i<3;i++)for(let k=-1;k<=1;k++){
  const x=.921*k,y=.114+i*.469
  if(i===2||i===0&&k===0){
   for(let j=0;j<5;j++){
    const X=x+(j-2)*.159,c=pigment[(i+k+5+j)%8]
    a.pole(X,.087,y,.337,.071,c,M.FABRIC,.073,11)
    a.pole(X,.087,y+.331,.009,.026,graphite,M.MATTE)
    a.pole(X,.087,y+.113,.101,.074,milk,M.MATTE,.074,11)
   }
  }else for(let j of [-1,1])for(let b=0;b<5;b++)a.box(x+.186*j,y+.033+.061*b,.076,.344,.063,.309,pigment[(i+6+j+k)%8],M.FABRIC)
 }
 sign(a,0,1.922,-.177,2.127,.211,'COREPOWER  YOGA',graphite,'Sans',740,5)
 const b=f.sub(1.728,-.643)
 b.box(0,.327,0,1.099,.645,.517,bone,M.PLANK)
 b.box(0,.666,0,1.126,.04,.566,milk,M.MATTE)
 for(let j=0;j<6;j++){
  const x=-.431+.172*j,h=.381+j*.036,c=pigment[j]
  b.pole(x,0,.689,h,.072,c,M.FABRIC,.076,12)
  b.pole(x,0,h+.685,.008,.033,0x3e3f44,M.MATTE)
  b.pole(x,0,.866,.116,.078,milk,M.MATTE,.078,10)
  b.disk(x,.921,.078,.029,.029,orange,M.MATTE)
 }
}
function keyed(){
 return pic('cp-keyed',533,186,(c,w,h)=>{
  c.fillStyle='#ebe7df';c.fillRect(0,0,w,h)
  textFit(c,'LOCKERS',w/2,53,438,55,'Sans',750,'#393830',6)
  textFit(c,'Please return your key at the desk.',w/2,134,477,28,'Sans',480,'#393830')
 })
}
function hall(f,l){
 const q=f.sub(-2.084,-6.671,-pi/2)
 q.box(0,1.083,-.062,5.557,2.129,.381,0x553e34,M.PLANK)
 for(let i=0;i<13;i++)for(let j=0;j<4;j++){
  const x=(i-6)*.426,y=.352+.498*j
  q.box(x,y,.164,.414,.491,.064,tint(acacia,1+.091*sin(i*9-j*3)),M.PLANK)
  if(l===2){
   for(let k=0;k<3;k++)q.box(x,y+.127+.019*k,.198,.142,.007,.003,walnut,M.METAL,1)
   q.disk(x+.109,y,.203,.031,.031,zinc,M.CHROME,9)
   q.disk(x+.109,y,.204,.013,.013,graphite,M.METAL,6)
   sign(q,x-.109,y,.201,.078,.052,String(j+1+i*4),graphite,'Narrow',620,2)
   if((i+j*2)%4===1){
    q.pipe([x+.119,y,.204],[x+.119,y-.047,.237],.006,gray,M.CHROME,.006,5)
    q.disk(x+.119,y-.064,.239,.021,.026,orange,M.MATTE,7)
   }
  }
 }
 placard(q,0,2.391,.137,1.102,.367,keyed())
 const d=f.sub(.739,-7.66,pi/2)
 d.box(0,1.38,-.774,5.639,2.744,1.575,0xe9ded3,M.MATTE)
 for(let j=0;j<3;j++){
  const u=(j-1)*1.823
  d.box(u,1.076,.057,1.148,2.176,.082,0x684d3d,M.PLANK)
  d.box(u,1.032,.103,1.023,2.078,.044,acacia,M.PLANK)
  d.box(u+.337,1.032,.153,.178,.029,.062,zinc,M.CHROME)
  sign(d,u,1.648,.13,.747,.099,j===2?'Restroom':'Changing room',graphite,'Sans',610,3)
 }
 const b=f.sub(-2.105,-10.719,-pi/2)
 cushion(b,l,0,.457,0,1.868,.083,.459,graphite,-1,0,0,.037)
 for(let x of [-.739,.739])b.box(x,.217,0,.091,.415,.345,walnut,M.PLANK)
 for(let [u,w]of [[-1.363,1.985],[1.739,1.227]])f.box(u,1.378,-11.968,w,2.756,.127,bone,M.MATTE)
 f.box(.377,2.557,-11.968,1.516,.389,.127,0xb78a65,M.PLANK)
 sign(f,.378,2.551,-11.892,.953,.159,'STUDIO',graphite,'Sans',560,16)
}

function yogaSpace(f,l){
 const q=f.sub(-2.101,-19.279)
 q.front(0,1.386,-7.292,8.609,2.324,0x5b5552,M.MIRROR)
 for(let k=-3;k<=3;k++)q.box(k*1.441,1.388,-7.285,.012,2.338,.021,zinc,M.METAL)
 for(const y of [.209,2.551])q.box(0,y,-7.269,8.693,.032,.071,walnut,M.PLANK)
 const blocks=f.sub(-4.842,-12.251,pi)
 for(let z of [-1.409,-.461,.461,1.409])blocks.box(z,.545,.007,.045,1.083,.376,acacia,M.PLANK)
 for(let i=0;i<4;i++){
  const h=.044+i*.343
  blocks.box(0,h,0,2.826,.043,.409,acacia,M.PLANK)
  if(!l||i===3)continue
  for(let j=0;j<9;j++){
   const c=i===0?0x50464d:j<5?0xc7893e:0x474c4f
   for(let k=0;k<3;k++)blocks.box((j-4)*.312,h+.073+k*.093,.036,.25,.091,.19,c,M.FABRIC)
  }
 }
 const r=rng(105)
 f.box(-6.244,.316,-13.546,.532,.622,1.466,0x5b483f,M.PLANK)
 for(let j=-3;j<=3;j++)for(let k of [-1,1]){
  const x=-6.229+k*.106,z=-13.539+j*.191,height=r.b(.825,1.096)
  f.pole(x,z,.339,height-.339,.091,r.pick(pigment),M.FABRIC,.093,10)
  f.pole(x,z,height-.006,.009,.04,graphite,M.MATTE,.041,9)
 }
 f.box(1.96,.559,-26.149,.577,1.114,.627,walnut,M.PLANK)
 f.box(1.96,1.324,-26.147,.397,.411,.316,graphite,M.METAL)
 if(!l)return
 for(let i=0;i<4;i++)for(let j=0;j<6;j++){
  const u=-5.412+j*1.311,z=-15.071-i*2.571
  const a=f.sub(u+r.b(-.047,.047),z+r.b(-.079,.079),r.b(-.034,.034))
  const mat=r.pick([0x35474f,0x9a8075,0x605875,0x57595b,0x703835,0x497275,0x504a54])
  a.box(0,.007,0,.656,.013,1.859,mat,M.FABRIC)
  if((i*2+j)%5===0)continue
  if(l===2){
   for(let p of [-1,1])a.flat(0,.014,p*.868,.547,.0025,tint(mat,1.317),M.FABRIC)
   a.flat(0,.0146,0,.0031,1.163,tint(mat,1.225),M.FABRIC)
  }
  if(j%3===0||i===1){
   a.pipe([.404,.044,-.832],[.397,.044,-.624],.044,r.pick(pigment),M.METAL,.043,8)
   a.pipe([.397,.044,-.624],[.396,.044,-.584],.041,graphite,M.METAL,.029,8)
  }
  if((j+i)%3===1)a.box(-.147,-.001+.068,.727,.252,.108,.175,acacia,M.PLANK)
  else if(j%2===1)a.pipe([-.25,.069,.726],[.23,.069,.726],.055,milk,M.FABRIC,.054,9)
 }
 q.box(0,.009,-5.764,1.794,.017,.636,graphite,M.FABRIC)
 for(let s of [-1,1]){
  let x=s*4.282
  q.box(x,2.52,0,.147,.179,14.401,walnut,M.PLANK)
  q.box(x,2.639,0,.099,.045,14.392,0xfeb165,M.GLOW)
  q.box(x,2.289,-6.87,.267,.447,.235,graphite,M.METAL)
  q.disk(x,2.221,-6.747,.078,.078,0x565455,M.METAL,10)
 }
 // Paired acoustic panels and a high-level return grille break up the
 // broad side walls. Keep their lower edges behind the skirting.
 for(let s of [-1,1]){
  const w=q.sub(s*4.421,0,s*pi/2)
  for(let i=-2;i<=2;i++){
   const x=i*2.574
   w.box(x,1.598,0,2.104,1.424,.055,i%2?0xe5d9c8:0xded0c4,M.FABRIC)
   w.box(x,.882,.005,2.124,.022,.064,tint(acacia,.856),M.PLANK)
   w.box(x,2.331,.007,2.124,.015,.061,bone,M.METAL)
   if(l===2)for(let k of [-.526,0,.526])w.box(x+k,1.603,.031,.006,1.396,.009,bone,M.FABRIC)
  }
 }
 for(let s of [-1,1])for(let k of [-1,1]){
  const g=q.sub(s*3.353,k*3.926)
  g.box(0,2.732,0,1.401,.036,.466,gray,M.METAL)
  for(let j=-5;j<=5;j++)g.box(0,2.701,j*.039,1.382,.034,.016,milk,M.METAL)
 }
 const clock=q.sub(-3.715,7.196,pi)
 clock.pipe([0,2.093,-.075],[0,2.093,.021],.222,graphite,M.METAL,.222,20)
 clock.front(0,2.093,.025,.422,.422,0xffffff,M.SIGN,dial())
 for(let i=-2;i<=2;i++){
  const z=i*2.65
  q.box(0,2.707,z,8.818,.094,.111,bone,M.METAL)
  for(let j of [-2.91,-.243,2.46]){
   q.pole(j,z,2.56,.106,.093,graphite,M.METAL,.08,10)
   q.pole(j,z,2.551,.012,.077,0xffd391,M.GLOW,.077,10)
  }
 }
}
export function yogaStock(f,l){
 envelope(f,yoga,0xc99462,0xe4d6c3,0x968372,0xe1d7c9,walnut)
 lobby(f,l)
 hall(f,l)
 yogaSpace(f,l)
 if(l)for(let z of [-1.277,-3.657,-6.466,-9.617]){
  tracklights(f,0,z,2.702,4.228,3,l,milk)
 }
}
