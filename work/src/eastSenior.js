// The Webster House health center and Lytton Gardens II share a block
// but have different heights, silhouettes, paving and window rhythms.
import {Frame,unit} from './mesh.js'
import {M,pi,TAU,ceil,round,rng,tint,max,min,cos,sin} from './palette.js'
import {sign} from './atlas.js'
import {door,pane,paper,silver} from './millwork.js'
import {bush,tuft} from './garden.js'
import {side,sides,wall,openings} from './eastMasonry.js'

const adobe=0xc08765,peach=0xd79a72,masonry=0xb57657,cap=0xad6f51
const wine=0x6d3b2b,umber=0x4d3027,shadow=0x513e38,cocoa=0x55403a
const bark=0x76503d,seneca=0x53674c,flax=0x989445,herb=0x5f723b
const sands=0x9f8971
function terracotta(f,height,w,color=adobe){
 f.box(w/2,height+.044,-.051,w+.016,.119,.169,cap,M.METAL)
 f.box(w/2,height-.069,.001,w,.027,.074,0x814f3e,M.STONE)
 for(let y of [3.461,7.052,10.636,14.223]){
  if(y>height)continue
  f.front(w/2,y,.013,w,.028,0x834f39)
  f.front(w/2,y-.026,.01,w,.019,tint(color,1.113))
 }
}
function healthSash(q,x,y,w,h,l,R,d=0){
 let c=R.pick([0x77726c,0x757776,0x80765f,0x797669,0x766555])
 q.front(x,y+h/2,d+.012,w+.107,h+.114,0x483833)
 q.front(x,y+h/2,d+.023,w,h,c,M.WINDOW,[0,0,1,1])
 if(l){
  for(let s of sides){
   q.box(x+s*w*.5,y+h/2,d+.031,.054,h+.067,.076,shadow,M.METAL,29)
   q.box(x,y+h*(s+1)*.5,d+.038,w+.075,.061,.096,shadow,M.METAL,29)
  }
  q.box(x+.146*w,y+h/2,d+.049,.045,h,.092,shadow,M.METAL,29)
  if(l===2&&R()>.52){
   const drop=h*R.b(.145,.55)
   q.front(x,y+h-drop/2,d+.036,w-.083,drop,0xb6ac95,M.FABRIC)
  }
 }
}
// Each dark shade projects over both panes of the bay, with an angled
// leading edge and open, triangular end brackets.
function hood(q,l,x,y,w){
 const d=.664,H=.611
 q.b.quad(q.p(x-w/2,y-H,d),q.p(x+w/2,y-H,d),q.p(x+w/2,y,0),q.p(x-w/2,y,0),0x4e332c,M.FABRIC,unit(-q.v*H,d,q.u*H))
 q.box(x,y-H-.083,d,w,.168,.118,0x422b24,M.METAL)
 for(let s of sides){
  q.b.tri(q.p(x+s*w/2,y,.015),q.p(x+s*w/2,y-H-.148,.015),q.p(x+s*w/2,y-H,d),0x432e26,M.FABRIC)
  if(l)q.beam([x+s*w*.481,y-H-.322,0],[x+s*w*.481,y-H,d],.042,.051,umber,M.METAL)
 }
 if(l===2)for(let j=1;j<6;j++)q.box(x,y-H*j/6+.012,d*j/6,w,.025,.052,cocoa,M.METAL)
}
function healthWing(f,w,h,l,layout,i){
 const R=rng(437.17+i)
 const units=layout.length
 const c=i===41||i===29?masonry:adobe
 const dw=w/units
 f.front(w/2,1.715,0,w,3.433,c,M.STUCCO)
 for(let j=0;j<units;j++){
  const q=f.sub(dw*j,0),style=layout[j]
  if(style!=='s'&&style!=='b'){
   const z=q.sub(dw/2,0)
   healthSash(z,0,1.087,dw*.543,1.113,l,R)
  }else{
   const portal=q.sub(dw/2,.018)
   pane(portal,0,dw*.705,.537,2.814,3,shadow,23,l,0,2.209,.045,0x8f856f)
   q.box(dw/2,2.949,.281,dw*.812,.177,.679,0xab694b,M.STUCCO)
  }
 }
 for(let k=0;k<3;k++){
  const b=3.431+k*3.573
  const t=k===2?h:b+3.575
  for(let j=0;j<units;j++){
   const q=f.sub(dw*j,0),style=layout[j],x=dw/2
   if(style==='b'){
    let [s]=openings(q,dw,b,t,c,M.STUCCO,[[.383,dw-.383,b+.867,b+3.011,1.313]])
    pane(s,0,s.w,b+.895,b+2.984,3,shadow,23,l,.01,b+2.623,.06,0x877767)
    q.box(x,b+.959,.084,dw-.451,1.051,.293,peach,M.STUCCO)
    q.box(x,b+1.511,.119,dw-.417,.098,.333,wine,M.METAL)
    if(l){
     q.pipe([.364,b+1.717,.075],[dw-.363,b+1.717,.075],.031,shadow,M.METAL)
     for(let s of sides)q.box(x+s*dw*.365,b+1.616,.083,.052,.262,.057,shadow,M.METAL)
    }
   }else{
    wall(q,0,dw,b,t,c,M.STUCCO)
    let Y=b+.853,W=dw*.324
    if(style==='j'){
     healthSash(q,x,Y,min(1.719,dw*.687),1.609,l,R)
    }else{
     for(let s of sides)healthSash(q,x+s*dw*.261,Y,W,1.553,l,R)
    }
   }
   if(style==='s'||style==='b'||style==='j'&&i===10)hood(q,l,x,b+3.127,dw*.843)
  }
 }
 terracotta(f,h,w,c)
}

const wingOrder={
 2:'j',7:'pp',9:'pp',10:'j',11:'pppp',12:'j',13:'j',15:'pp',17:'pp',
 20:'p',24:'p',27:'ss',29:'bsb',30:'s',32:'s',33:'j',37:'j',38:'s',40:'s',
 41:'sbb',43:'ss'
}
function levelPortal(f,l){
 const w=f.len,c=0xc38d70
 f.front(w/2,8.976,0,w,11.818,c,M.STUCCO)
 terracotta(f,14.86,w)
 for(let k=0;k<3;k++)healthSash(f,w/2,4.135+k*3.551,w*.631,1.87,l,rng(38+k))
 const q=f.sub(w/2,0)
 door(q,0,-.083,2.434,3.143,umber,l,'',true,23)
 for(let s of sides){
  q.box(s*1.857,1.559,-.188,1.358,3.191,.416,masonry,M.BRICK)
  q.box(s*1.982,1.611,1.676,.291,3.116,.345,cap,M.STUCCO)
  q.box(s*1.874,2.391,.146,.187,.479,.127,paper,M.GLOW)
 }
 q.box(0,3.197,.946,5.115,.354,2.504,0x81503e,M.METAL)
 q.box(0,3.017,1.01,4.912,.11,2.197,sands,M.PLANK)
 sign(q,0,3.169,2.206,2.693,.167,'WEBSTER HOUSE',paper,'Fraunces',487,6)
 sign(q,0,2.73,.019,.664,.187,'437',paper,'Sans',618,7)
 q.flat(0,.148,1.493,5.131,3.542,0xb19c87,M.BRICKWALK)
}
function drum(f,l,s){
 const q=f.sub(s*.241,0)
 const r=.589
 q.pipe([0,2.827,0],[s*1.882,2.827,0],.304,masonry,M.STUCCO,.304,10)
 q.pole(s*1.886,.017,.176,2.641,.313,masonry,M.STUCCO,.312,10)
 for(let i=0;i<5;i++){
  const a=pi/2*i/5,b=a+pi/10
  q.pipe([s*(1.883-r+r*cos(a)),2.827-r+r*sin(a),0],[s*(1.883-r+r*cos(b)),2.827-r+r*sin(b),0],.33,adobe,M.STUCCO,.33,10)
 }
}
const serviceWalls=[
 [698.121,-24.704,pi/2,10.825,1.865],
 [702.933,-19.258,0,9.711,1.834],
 [730.151,-19.38,0,5.004,1.622],
 [732.812,-28.631,pi/2,18.731,1.624]
]
const marker=(b)=>new Frame(b,695.672,-13.917,.827)
function monument(f,l){
 f.box(0,.726,0,2.318,1.189,.661,0xa76d50,M.BRICK)
 f.box(0,1.341,0,2.412,.095,.746,0xc8926a,M.STONE)
 f.box(0,1.41,0,2.475,.073,.799,0xdeaa84,M.STONE)
 for(let i of [0,1]){
  let q=f.sub(0,0,i*pi)
  q.box(0,.847,.352,2.003,.852,.108,0xd09672,M.STUCCO)
  q.box(0,.637,.413,1.854,.032,.032,0x954632,M.METAL)
  sign(q,0,.908,.412,1.843,.163,'Webster House',0x7e3d2d,'Fraunces',667,2)
  sign(q,0,.738,.415,1.296,.074,'HEALTH CENTER',0x70352b,'Sans',698,6)
  sign(q,0,.532,.416,1.371,.077,'437 WEBSTER STREET',0x70352b,'Sans',582,4)
  if(l){
   q.disk(0,1.138,.421,.082,.082,0x894132,M.METAL,12)
   q.box(0,1.113,.432,.063,.091,.016,0xf5daae,M.METAL)
  }
 }
}
function plantMeadow(f,l,w,d,seed){
 const R=rng(seed)
 f.flat(0,.126,0,w,d,0x765737,M.SOIL)
 if(!l)return
 let m=ceil(d/.793),n=ceil(w/.821)
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
  let x=w*((i+R.b(.166,.839))/n-.5),z=d*((j+R.b(.183,.755))/m-.5)
  let color=R.pick([flax,herb,0xae9947,0x8e913e,0x818b35])
  if(j===0&&i%3===1)bush(f,x,.159,z,.588,R.b(.516,.829),0x69814a,R,l,i%5===1?0xc66443:0)
  else tuft(f,x,.139,z,R.b(.543,.989),R.b(.455,.813),color,R)
 }
}
function healthLandscape(b,l){
 const q=new Frame(b,700,-15)
 for(let [x,z,a,w,h] of serviceWalls){
  let f=new Frame(b,x,z,a)
  f.box(0,h/2,0,w,h,.215,masonry,M.BRICK)
  f.box(0,h+.036,0,w+.192,.094,.297,cap,M.STONE)
 }
 // Slatted shade shelter in the court toward Webster.
 q.box(3.429,3.578,-10.055,8.552,.21,10.913,0x896b5a,M.PLANK)
 q.box(3.429,1.718,-10.055,8.262,3.496,10.613,adobe,M.STUCCO)
 for(let i=0;i<3;i++){
  const f=q.sub(-.731,-10.072+(i-1)*3.41,pi/2)
  pane(f,0,2.113,1.621,2.837,2,shadow,23,l,.028,2.43,.061,0x655547)
 }
 if(l)for(let i=0;i<24;i++)q.box(3.529,3.769,-15.237+i*.449,8.523,.111,.081,0x7b5643,M.PLANK)
 q.flat(12.778,.122,.99,10.529,2.974,0x778043,M.GRASS)
 q.flat(23.343,.119,.473,6.716,2.868,0x727a41,M.GRASS)
 q.flat(18.274,.148,-.818,1.719,7.011,0xb8ad9f,M.CONCRETE)
 plantMeadow(q.sub(3.318,-1.003),l,12.389,5.314,745.661)
 plantMeadow(q.sub(10.664,.048),l,1.806,2.088,745.32)
 plantMeadow(q.sub(29.721,-.773),l,6.322,4.961,745.224)
 plantMeadow(q.sub(-4.01,-8.332,pi/2),l,16.871,3.291,745.122)
 monument(marker(b),l)
}
export function websterHouse(b,r,l){
 b.poly([r[4]],14.865,0xbcaf9f,M.GRAVEL)
 const R=rng(437)
 for(let i=0;i<r[4].length/2;i++){
  const f=side(b,r,i),w=f.len
  if(i===35){levelPortal(f,l);continue}
  if(wingOrder[i]){healthWing(f,w,14.862,l,wingOrder[i],i);continue}
  f.front(w/2,7.439,-.004,w+.018,14.887,i===0||i===4?peach:adobe,M.STUCCO)
  terracotta(f,14.866,w)
  if(i===1||i===3){
   for(let j=0;j<3;j++)healthSash(f,w/2,4.29+j*3.57,1.163,1.606,l,R)
  }
 }
 // Substantial round downspouts beside the ochre firewalls.
 drum(new Frame(b,708.333,-20.374),l,-1)
 drum(new Frame(b,727.321,-20.657),l,1)
 const top=new Frame(b,715.54,-49.64)
 for(let x of [-17.623,11.964]){
  top.box(x,15.839,0,5.321,2.006,4.317,adobe,M.STUCCO)
  top.box(x,16.851,0,5.578,.192,4.764,asphaltColor,M.METAL)
  for(let k=0;k<5;k++)top.box(x,15.445+k*.14,2.184,2.583,.071,.105,cocoa,M.METAL)
 }
 healthLandscape(b,l)
}
const asphaltColor=0x827b70
export function websterWall(g){
 for(let [x,z,a,w] of serviceWalls)g.rect(new Frame(null,x,z,a),0,0,w,.221,.088)
 g.rect(new Frame(null,703.429,-25.055),0,0,8.262,10.611,.151)
 g.rect(marker(null),0,0,2.318,.664,.099)
 const r=g.city.b.find(r=>r[0]===57866),f=side(null,r,35)
 for(let x of [f.len/2-1.982,f.len/2+1.982])g.post(f,x,1.676,.183)
}


// Lytton Gardens. The city outline is a single connected figure from
// University to Lytton. The 3DEP return shows two- and three-story wings
// stepping up to the fourth floor. Keep each successive floor's setback
// in one contour to avoid seams between the different heights.
const fir=0x365445,cedar=0x825941,greenTrim=0x355141,darkFir=0x334330
function gardenPlates(p){
 let span=(a,b)=>p.slice(2*a,2*b+2)
 const third=[
  ...span(0,49),745.589,-28.615,745.589,-19.872,...span(52,82),
  828.537,-53.921,837.34,-53.992,...span(90,121)
 ]
 const fourth=[
  ...span(0,45),748.19,-35.89,748.213,-19.918,
  755.394,-20.048,755.401,-28.969,763.144,-28.948,763.117,-19.96,
  ...span(56,62),784.047,-29.726,791.061,-29.726,791.063,-24.22,
  791.993,-24.247,791.997,-28.882,797.374,-28.796,...span(66,68),
  799.213,-24.228,800.339,-24.211,800.337,-45.111,802.742,-45.118,
  ...span(77,78),811.579,-54.387,818.271,-54.392,818.276,-50.338,
  828.538,-50.336,828.538,-55.642,833.985,-55.672,...span(94,121)
 ]
 return [p,p,third,fourth]
}
function gardensWindow(f,x,b,w,l,R,balcony=false){
 let h=balcony?2.272:1.468
 const y=balcony?b+.101:b+.796
 let c=R.pick([0x776859,0x606964,0x5f5d50,0x798278,0x797161])
 f.front(x,y+h/2,.023,w+.084,h+.078,0x33281f)
 f.front(x,y+h/2,.038,w,h,c,M.WINDOW,[0,0,1,1])
 if(!l)return
 f.box(x,y-.084,.072,w+.209,.154,.269,fir,M.PLANK,61)
 f.box(x,y+h+.071,.04,w+.193,.121,.186,fir,M.PLANK,61)
 for(let s of sides)f.box(x+s*(w/2+.041),y+h/2,.048,.093,h,.127,greenTrim,M.PLANK,29)
 f.box(x+w*.108,y+h/2,.062,.061,h,.071,darkFir,M.METAL,29)
 if(R()>.594){
  let L=R.b(.171,.855)*h
  f.front(x,y+h-L/2,.05,w-.047,L,0xa1957e,M.FABRIC)
 }
 if(l===2){
  f.box(x,y+h*.794,.077,w,.053,.049,fir,M.METAL,29)
  if(R()>.547){
   f.box(x,y-.012,.198,w*.77,.211,.195,0x815139,M.PLANK,57)
   bush(f,x,y+.074,.207,.354,.31,herb,R,l,R()>.67?0xd8c28d:0)
  }
 }
}
function gardensPorch(q,w,b,l,c){
 const k=0x2c473b
 q.box(0,b+.163,.424,w,.184,.995,c,M.PLANK)
 q.box(0,b+.623,.841,w,.789,.173,c,M.SHAKE)
 q.box(0,b+1.064,.857,w+.079,.117,.213,k,M.PLANK)
 for(let s of sides){
  q.box(w*.47*s,b+1.483,.823,.13,2.772,.139,k,M.PLANK)
  q.box(w*.47*s,b+.638,.447,.131,.819,.824,c,M.SHAKE)
  q.box(w*.47*s,b+1.047,.448,.177,.106,.849,k,M.PLANK)
 }
 if(l===2){
  q.box(0,b+1.216,.852,w,.052,.075,k,M.METAL)
  for(let j=-1;j<=1;j++)q.box(j*w*.31,b+1.153,.859,.031,.14,.044,k,M.METAL)
 }
}
function gardenLevel(b,poly,k,l){
 const floor=[0,3.018,5.843,8.481,11.218]
 const y=floor[k],t=floor[k+1]
 const contour=[0,0,0,0,poly]
 const R=rng(649+k)
 for(let i=0;i<poly.length/2;i++){
  const f=side(b,contour,i),w=f.len
  const front=f.z>-38&&f.u>.75
  const visible=front||f.z>-39||f.z< -114||f.x>=827
  const detail=visible?l:0
  const c=f.x<764?0x9f684c:f.x<802?cedar:0x774f3c
  const palette=tint(c,((round(f.x*3)+round(f.z*7))%7)*.014+.993)
  wall(f,0,w,y,t,palette,M.SHAKE)
  if(k===3||k===2&&f.z>-35||k===1&&f.z>-32){
   f.box(w/2,t-.042,0,w+.019,.141,.228,greenTrim,M.PLANK,61)
   if(detail===2)f.box(w/2,t+.048,0,w+.028,.056,.281,0x475544,M.METAL,61)
  }else if(visible)f.front(w/2,t-.018,.011,w,.051,darkFir)
  if(!k){
   f.box(w/2,.219,-.039,w,.42,.215,0x796353,M.CONCRETE,61)
   if(f.x>756&&f.x<758&&front)continue
  }
  if(w<2.35||f.x>=804&&f.x<809&&f.z>-32)continue
  if((f.z< -28&&f.z> -34&&f.x>=779&&f.x<798)||f.x>765&&f.x<772&&f.z>-18&&f.v<-.9)continue
  const n=max(1,round(w/(visible?3.721:4.836)))
  const pitch=w/n
  for(let j=0;j<n;j++){
   const x=(j+.5)*pitch
   const porch=k>0&&front&&pitch>3.102&&(j%3===0||w<6)&&f.x>748&&f.x<798
   if(front&&w<4.3&&f.x>770&&f.x<773)continue
   if(stairShaft(f,k,x))continue
   gardensWindow(f,x,y,min(2.237,pitch*.624),detail,R,porch)
   if(porch)gardensPorch(f.sub(x,0),pitch*.814,y,detail,palette)
  }
 }
 if(k>0)b.poly([poly],t,0x8f8777,M.GRAVEL)
}
// Above the low canopy, the stair shafts read as continuous shingled
// panels. Leave the wall behind the address sign exposed.
function stairShaft(f,k,x){
 const X=f.x+f.u*x
 return f.z>-21&&X>757.011&&X<761.013&&f.u>.79&&k<=2
}


const gardensEntry=b=>new Frame(b,759.838,-18.379)
const stop=b=>new Frame(b,780.848,-11.127)
const woodEdges=[
 [746.324,-15.376,0,14.991,1.741],
 [749.467,-18.071,pi/2,3.943,1.444],
 [769.326,-13.263,.025,8.213,1.661],
 [784.733,-13.143,.003,22.881,1.804],
 [801.458,-14.128,.004,10.236,1.944],
 [813.755,-17.256,0,12.942,1.674],
 [831.4,-24.314,pi/2,14.642,1.733]
]
function lattice(f,w,h,l,seed){
 const R=rng(seed)
 const n=ceil(w/2.441)
 f.box(0,.466,0,w,.746,.198,0x866a54,M.CONCRETE)
 f.box(0,h*.5+.289,-.018,w,h-.623,.11,bark,M.PLANK)
 for(let i=0;i<=n;i++){
  const u=w*(i/n-.5)
  f.box(u,h*.5+.171,0,.114,h+.139,.135,0x70503e,M.PLANK)
  f.box(u,h+.256,0,.137,.059,.162,sands,M.PLANK)
 }
 for(let y of [.788,h-.053,h+.216])f.box(0,y,0,w+.04,.069,.169,0x966c4c,M.PLANK)
 if(l===2){
  let m=ceil(w/.157),k=w/m
  for(let j=0;j<m;j++){
   let u=(j+.5)*k-w/2
   const c=tint(R.pick([0x9b6f53,0x987555,0x8b6143,0x8d593d,0x7d533d]),R.b(.886,1.105))
   f.front(u,(h+.758)/2,.041,k-.016,h-.732,c,M.PLANK)
   f.beam([u-k*.448,h-.032,.013],[u+k*.448,h+.205,.013],.028,.037,c,M.PLANK)
   f.beam([u+k*.448,h-.032,.021],[u-k*.448,h+.205,.021],.024,.032,c,M.PLANK)
  }
 }
}
function approach(f,l){
 const r=0x32614a,w=3.155,d=5.317
 f.box(0,.678,d/2,w,1.195,d,0x9a8169,M.CONCRETE)
 f.box(0,1.27,d/2,w+.086,.076,d+.016,0xb9b29e,M.CONCRETE)
 f.box(0,3.931,2.608,w+.55,.151,5.934,darkFir,M.METAL)
 f.box(0,3.816,2.608,w+.451,.097,5.925,0x55604a,M.METAL)
 for(let s of sides){
  for(let j=0;j<3;j++){
   const z=.345+2.431*j
   f.box(s*1.526,2.514,z,.137,2.531,.143,0x465548,M.METAL)
   f.box(s*1.527,2.212,z,.216,1.688,.169,r,M.PLANK)
   f.box(s*1.409,3.761,z,.233,.07,.224,paper,M.GLOW)
  }
  f.box(s*1.517,2.167,d/2,.117,.129,d,r,M.PLANK)
  f.box(s*1.514,1.367,d/2,.115,.147,d,r,M.PLANK)
  if(l)for(let i=1;i<=20;i++)f.box(s*1.521,1.767,d*i/21,.046,.751,.041,r,M.PLANK)
 }
 // Door is set above the sidewalk on a raised terrace reached by steps.
 f.box(0,2.397,.031,2.872,2.398,.148,0x442e21,M.PLANK)
 pane(f,0,1.94,1.332,3.592,2,r,23,l,.128,3.279,.079,0x796a55)
 sign(f,0,3.401,.214,.477,.143,'649',paper,'Sans',652,5)
 for(let s of sides)f.pole(s*.148,.238,2.117,.437,.022,silver,M.CHROME)
 for(let j=0;j<7;j++){
  const t=1.147-j*.154,z=d+.15+.312*j
  f.box(0,(t+.155)/2,z,2.318,t-.132,.346,0xb0a694,M.CONCRETE)
  f.box(0,t+.006,z+.021,2.33,.05,.352,0xdfd2b8,M.STONE)
 }
 for(let s of sides){
  let x=s*1.124
  f.box(x,.533,7.552,.157,.961,.133,r,M.PLANK)
  f.box(x,1.242,5.252,.173,1.981,.153,r,M.PLANK)
  f.beam([x,2.176,5.207],[x,1.034,7.596],.099,.136,r,M.PLANK)
  f.beam([x,1.231,5.207],[x,.218,7.596],.14,.223,r,M.PLANK)
  f.beam([x-s*.074,2.033,5.207],[x-s*.074,.939,7.596],.044,.047,0x768276,M.METAL)
  if(l)for(let i=0;i<11;i++)f.box(x,1.632-i*.095,5.395+i*.198,.044,.916,.054,r,M.PLANK)
 }
 f.flat(0,.164,8.124,2.82,1.782,0xc6bda8,M.CONCRETE)
 // A pair of cream-and-green plates beside the grass bank.
 const q=f.sub(-4.13,4.212,.123)
 q.box(0,1.465,0,3.611,1.116,.143,r,M.METAL)
 for(let s of sides)q.box(s*1.591,.881,-.045,.081,1.536,.074,fir,M.METAL)
 q.box(.963,1.676,.117,1.449,1.357,.137,paper,M.PLANK)
 q.b.tri(q.p(.236,2.352,.183),q.p(1.685,2.352,.183),q.p(.963,2.84,.183),paper,M.PLANK)
 for(let [y,label] of [[2.046,'Lytton'],[1.774,'Gardens']])sign(q,.954,y,.191,1.202,.237,label,fir,'Fraunces',583,1)
 sign(q,.969,1.345,.193,.908,.102,'COMMUNITY CARE',fir,'Sans',621,2)
 sign(q,-.779,1.674,.089,.846,.263,'649',paper,'Fraunces',641,2)
 sign(q,-.774,1.321,.091,1.683,.141,'UNIVERSITY AVENUE',paper,'Sans',623,4)
 f.box(-3.52,.479,3.023,3.716,.893,5.591,0x736140,M.SOIL)
 f.box(2.67,.507,2.889,2.123,1.011,5.523,0x78593d,M.SOIL)
 const R=rng(649.311)
 if(l)for(let j=0;j<9;j++){
  for(let s of sides){
   const x=s*R.b(1.901,3.411),z=R.b(.795,5.155)
   bush(f,x,1.019,z,.481,R.b(.437,.828),herb,R,l,j===4?0xdfac72:0)
   tuft(f,x,1.018,z+.223,.611,.741,flax,R)
  }
 }
}
function signPost(q,l){
 const w=0xeee9df,j=0x385c4a
 q.pole(0,0,.118,3.118,.037,silver,M.METAL,.037,7)
 q.box(0,2.747,.049,.521,.847,.052,w,M.METAL)
 q.ring(0,2.686,.085,.194,.194,.041,0xae3436,M.METAL,l?19:8,0,TAU)
 q.box(0,2.695,.088,.28,.083,.041,0x3f4541)
 q.beam([-.136,2.826,.109],[.136,2.552,.109],.043,.035,0xb4393a,M.METAL)
 sign(q,0,3.028,.086,.432,.092,'NO PARKING',0x8d242a,'Narrow',626,2)
 q.box(0,1.824,.037,.547,.853,.048,w,M.METAL)
 q.front(-.149,2.119,.066,.223,.241,j)
 sign(q,-.152,2.117,.071,.173,.213,'3',paper,'Sans',684,1)
 sign(q,.101,2.114,.069,.263,.123,'MIN',j,'Sans',683,2)
 sign(q,0,1.859,.069,.492,.116,'LOADING',j,'Narrow',683,2)
 sign(q,0,1.658,.071,.446,.096,'ONLY',j,'Narrow',635,2)
}
// The existing bus pole is part of the street furniture system. The
// recessed waiting shelter sits separately behind the clear sidewalk.
function busShelter(f,l){
 const c=0x2d5162,navy=0x28404a,L=4.062
 f.flat(0,.151,0,L+.431,2.069,0xbbb4a6,M.CONCRETE)
 f.box(0,2.764,0,L+.287,.133,1.752,c,M.METAL)
 f.box(0,2.687,.815,L+.295,.149,.136,c,M.METAL)
 f.box(0,1.417,-.671,L,2.288,.093,navy,M.METAL)
 for(let s of sides){
  f.box(s*L/2,1.418,0,.114,2.344,1.391,c,M.METAL)
  f.box(s*L/2,2.634,0,.157,.209,1.582,c,M.METAL)
  for(let z of [-.697,.689])f.pole(s*L/2,z,.138,2.496,.066,c,M.METAL,.07,8)
 }
 for(let i of [-1,0,1])f.pole(i*1.318,-.641,.134,2.516,.059,c,M.METAL,.058,8)
 f.box(0,.571,-.318,3.605,.114,.497,c,M.METAL)
 for(let i of [-1,0,1])f.box(i*1.453,.337,-.345,.098,.478,.32,navy,M.METAL)
 sign(f,.83,2.699,.891,1.888,.093,'VTA   Santa Clara Valley Transportation Authority',paper,'Sans',665,1)
 const q=f.sub(-.671,-.529)
 q.box(0,1.686,0,1.109,.713,.052,0xdee8e8,M.FABRIC)
 sign(q,0,1.923,.032,.987,.093,'SamTrans',0x294d70,'Sans',724,1)
 for(let [j,tag] of ['280','281','296O'].entries()){
  q.box(-.432,1.799-.153*j,.028,.176,.123,.009,j===0?0x226096:0x336284)
  sign(q,-.432,1.799-.153*j,.035,.153,.058,tag,paper,'Sans',716,2)
  if(l)for(let i=0;i<3;i++)q.front(.08,1.841-.153*j-.041*i,.035,.785,.017,0x889094)
 }
 if(l)for(let i=0;i<19;i++){
  let u=(i-9)*.202
  f.beam([u-.114,2.456,-.575],[u+.114,2.646,-.575],.019,.029,c,M.METAL)
  f.beam([u+.113,2.456,-.57],[u-.113,2.646,-.57],.019,.031,c,M.METAL)
 }
}
function grounds(b,l){
 const f=gardensEntry(b),R=rng(341.773)
 approach(f,l)
 busShelter(stop(b),l)
 signPost(new Frame(b,755.672,-7.162,-.337),l)
 for(let [j,[x,z,a,w,h]] of woodEdges.entries())lattice(new Frame(b,x,z,a),w,h,l,j+76)
 for(let [x,z,w,d] of [[743.471,-13.826,13.158,2.598],[752.266,-14.168,4.191,3.115],[769.324,-11.728,7.622,1.866],[802.517,-12.292,6.624,1.689],[817.212,-14.919,10.763,3.171]]){
  plantMeadow(new Frame(b,x,z),l,w,d,x)
 }
 const garden=new Frame(b,779.461,-22.418)
 garden.box(0,11.655,-8.456,4.991,.894,4.277,cedar,M.SHAKE)
 garden.box(0,12.126,-8.456,5.344,.105,4.421,greenTrim,M.METAL)
 const shaft=new Frame(b,758.92,-18.411)
 shaft.box(0,9.898,-4.5,3.573,2.861,9.027,0x9e6647,M.SHAKE)
 shaft.box(0,11.342,-4.491,3.725,.189,9.122,greenTrim,M.PLANK)
 // Singular windows on the exposed east and west shaft returns.
 for(let side of sides)gardensWindow(shaft.sub(side*1.79,-3.948,-side*pi/2),0,8.533,1.343,l,R)
 const walk=new Frame(b,749.626,-10.781)
 walk.flat(0,.147,0,8.692,1.579,0xbeb196,M.CONCRETE)
 for(let s of sides){
  let z=s*.681
  walk.pipe([-4.215,.966,z],[4.215,.966,z],.029,fir,M.METAL)
  for(let i=-3;i<=3;i++)walk.pole(i*1.356,z,.14,.836,.035,fir,M.METAL)
 }
}
export function lytton(b,r,l){
 for(let [k,poly] of gardenPlates(r[4]).entries())gardenLevel(b,poly,k,l)
 grounds(b,l)
}
export function gardenWalls(g){
 const f=gardensEntry(null)
 g.rect(f,0,2.662,3.191,5.465,.105)
 g.rect(f,0,6.481,2.374,2.368,.112)
 g.rect(f,-3.526,3.077,3.734,5.581,.096)
 g.rect(f,2.692,2.862,2.144,5.519,.099)
 g.rect(f,-4.112,4.218,3.673,.24,.116)
 for(let [x,z,a,w] of woodEdges)g.rect(new Frame(null,x,z,a),0,0,w,.183,.091)
 g.disc(755.672,-7.162,.047)
 const q=stop(null)
 g.rect(q,0,-.42,4.08,.733,.114)
 for(let s of sides)g.rect(q,s*2.033,0,.137,1.424,.118)
 const w=new Frame(null,749.626,-10.781)
 for(let s of sides)g.rect(w,0,s*.681,8.467,.064,.061)
}
