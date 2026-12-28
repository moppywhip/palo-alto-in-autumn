// A sample wall backs the oak kitchen, so the two study aisles lead
// naturally into a consultation table and the wardrobe display. Materials
// here come from the designer's online selections. Layout is interpretive.
import {M,pi,TAU,rng,cos,sin,tint} from './palette.js'
import {glass} from './display.js'
import {pic,textFit,sign} from './atlas.js'
import {vessel} from './ceramic.js'
import {strapLeaves} from './straps.js'
import {wardrobe,shaker,plant,cart,review,showroomSeats} from './university432Plan.js'
import {quartz,vase,sprigs} from './indoorraKitchen.js'

const milk=0xf9f6ec,canvas=0xebe0cd,coal=0x373332,dark=0x362722,bronze=0xb59154
const birch=0xe2c396,warm=0x9a6a42,teak=0x945b30,ash=0xd8af82,walnut=0x68432c
const wood=M.MAPLE,metal=M.METAL,linen=M.FABRIC,hide=M.VINYL,stone=M.LIMESTONE
const sides=[-1,1]
const fabrics=[0x3f544e,0x837568,0xe2dbce,0xaba9a4,0xb7bdc1,0x23313f,0x4f4543,0xb48659,0x6e4544]
const grains=[0xdfc6aa,0xc99a63,0x644535,0xaf7b46,0x57483d,0xdebf93,0x97704f,0xd6d4cc]
const tones=[0x313738,0x7b7f6b,0x53604c,0xc8c1ac,0xd3b49a,0x937355,0xf1f0e8,0x454440]
const satin=[0xe6ded3,0x74675a,0x232627,0xc6a87e,0x737470,0xafa79a,0x392e2c]
const covers=[0x343832,0xb9884e,0xaca08e,0xf4f0e8]
function drafts(){
 return pic('432 elevations',317,209,(g,w,h)=>{
  g.fillStyle='#f6f4f0';g.fillRect(0,0,w,h)
  textFit(g,'INDOORRA',67,19,88,13,'Sans',400,'#433930',12)
  textFit(g,'DETAIL    /    ELEVATIONS',239,18,121,10,'Sans',500,'#846443',7)
  const colors=['#e1c9a8','#cba984','#eee8db','#a17a55','#d7d6d4','#d8bd9b']
  for(let i=0;i<9;i++){
   let x=18+31*i
   g.strokeStyle='#786b5d';g.lineWidth=.7
   g.fillStyle=colors[i%6]
   g.fillRect(x,39,30,68)
   for(let j=0;j<(i<2||i>6?1:3);j++){
    const v=i<2||i>6?68:22.66
    g.strokeRect(x+1,40+j*v,28,v-2)
    g.fillStyle='#624e3c';g.fillRect(x+23,43+j*v,3,1)
   }
   g.fillStyle='#a8a29a';g.fillRect(x,116,29,1);g.fillRect(x,112,1,8)
   g.lineWidth=.5;g.strokeRect(x,137,31,23)
   g.strokeRect(x+5,140,20,17)
   if(i===1||i===6){g.beginPath();g.arc(x+15,149,6,0,TAU);g.stroke()}
  }
  for(let i=0;i<7;i++){g.fillStyle=i%2?'#5d5851':'#a29280';g.fillRect(21+i*23,181,21,1.5)}
  textFit(g,'A – 04',272,181,42,14,'Sans',500,'#514a46',2)
 })
}
function folds(q,l,i,r,x,y,w,c){
 for(let j=0;j<(i%3)+2;j++){
  const a=q.sub(x+r.b(-.019,.019),.345,r.b(-.061,.061),y+.066*j)
  a.box(0,.034,0,w,.062,.327,tint(c,1-.062*j),linen)
  if(l===2){
   a.pipe([-w*.5,.044,.152],[w*.5,.044,.152],.016,tint(c,1.027),linen,.016,8)
   a.front(0,.018,.166,w-.016,.011,tint(c,.835),linen)
  }
 }
}
function garment(v,l,r,c,len){
 // The folded pleats flare slightly away from the hem, with a yoke,
 // hanger and shoulders rising to the brass pole behind the glass.
 const hook=0x8a7759
 v.pole(0,0,-.103,.081,.0047,hook,metal,.0047,5)
 v.ring(0,-.023,0,.027,.03,.0032,hook,metal,9)
 for(let s of sides)v.beam([0,-.089,0],[s*.216,-.189,0],.014,.016,ash,wood)
 if(l!==2){
  v.box(0,-len*.5-.095,0,.402,len-.15,.058,c,linen,13)
  return
 }
 const d=r.b(.019,.032)
 const pt=(j,y,s)=>{
  let u=(j-5)/5
  const x=y===0?.205*u:y===1?.183*u:.245*u
  const z=s*(d+.012*sin(12.2*u+y*.4))
  const Y=y===0?-.104-.084*Math.abs(u):y===1?-.314:-len+.019*sin(u*13)
  return v.p(x,Y,z)
 }
 for(let s of sides){
  for(let y=0;y<2;y++)for(let j=0;j<10;j++){
   const a=s>0?j:j+1,b=a+s
   v.b.quad(pt(a,y+1,s),pt(b,y+1,s),pt(b,y,s),pt(a,y,s),tint(c,.976+.039*cos(j*1.51)),linen)
  }
  const j=s>0?10:0
  for(let y=0;y<2;y++)v.b.quad(pt(j,y+1,s),pt(j,y+1,-s),pt(j,y,-s),pt(j,y,s),c,linen)
  v.beam([s*.133,-.172,.001],[s*.237,-.593,.013],.082,.067,tint(c,.958),linen)
  v.beam([s*.053,-.112,d],[s*.014,-.202,d+.027],.039,.026,tint(c,1.06),linen)
 }
 for(let j=0;j<10;j++)v.b.quad(pt(j,0,-1),pt(j,0,1),pt(j+1,0,1),pt(j+1,0,-1),c,linen)
 v.front(.011,-.444,d+.011,.019,.493,tint(c,.977),linen)
 for(let i=0;i<5;i++)v.disk(.011,-.241-.096*i,d+.024,.005,.005,milk,metal,6)
}
function wardrobeWall(p,l){
 const r=rng(432571),u=1.336,D=.654
 p.box(0,.101,.297,6.704,.197,.488,coal,wood,29)
 p.box(0,1.517,.047,6.7,2.906,.074,walnut,wood,31)
 for(let i=0;i<=5;i++){
  const x=(i-2.5)*u
  p.box(x,1.487,.375,.047,2.916,D,teak,wood)
  if(l){
   p.box(x,1.469,.716,.033,2.856,.046,coal,metal)
   p.box(x,1.455,.635,.012,2.719,.041,0xffe2ab,M.GLOW)
  }
 }
 for(let i=-2;i<=2;i++){
  const q=p.sub(u*i,0)
  q.box(0,.146,.402,u-.055,.063,.594,ash,wood,61)
  q.box(0,2.924,.401,u-.048,.078,.586,teak,wood,61)
  const hanging=i===0||Math.abs(i)===2
  const levels=hanging?[.619,2.189,2.481]:[.574,.873,1.268,1.634,2.083,2.487]
  for(let [j,y]of levels.entries()){
   q.box(0,y,.368,u-.049,.031,.576,teak,wood,61)
   if(l&&j>0)q.box(0,y-.022,.572,u-.212,.011,.038,0xffdca7,M.GLOW)
   if(!l||j===0)continue
   if(!hanging&&j<5){
    for(let s of [-1,0,1])folds(q,l,j+s+3,r,s*.413,y+.018,.361,r.pick(fabrics))
   }else for(let s of sides){
    const v=q.sub(.303*s,.357,r.b(-.036,.036),y+.021)
    v.box(0,.108,0,.492,.216,.376,r.pick(tones),linen)
    v.box(0,.204,0,.509,.049,.392,canvas,linen)
    v.front(.002,.115,.192,.103,.036,bronze,metal)
    v.front(.003,.114,.195,.074,.019,0x503827,metal)
   }
  }
  for(let j=0;j<2;j++){
   const x=.318*(j===0?-1:1)
   q.box(x,.384,.569,.631,.399,.169,warm,wood)
   if(l){
    q.pole(x+.076,.682,.339,.053,.006,bronze,metal,.006,5)
    q.box(x,.413,.673,.192,.019,.025,bronze,metal)
    q.front(x,.321,.655,.619,.011,0x563423,wood)
   }
  }
  if(hanging&&l){
   q.pipe([-.631,2.055,.361],[.631,2.055,.361],.017,bronze,metal,.017,10)
   for(let j=0;j<10;j++){
    const gap=j>4?.066:0
    if(i===0&&j<2)continue
    garment(q.sub(-.546+.109*j+gap,.344,1.127+r.b(-.241,.173),2.066),l,r,fabrics[(i*2+j+9)%9],r.b(.665,1.291))
   }
  }
  if(i!==0){
   glass(q,0,u-.044,.143,2.89,.719,.363)
   q.box(0,1.47,.726,.029,2.853,.032,coal,metal,29)
   if(l)for(let x of [-.043,.043])q.pole(x,.772,.715,.674,.009,bronze,metal,.009,6)
  }
 }
}
function chair(q,l,stool){
 const H=stool?.689:.445,k=stool?0x382e26:0x85563c
 if(!l){q.box(0,H*.5,0,.368,H,.369,k,wood,31);return}
 for(let s of sides){
  if(stool){
   q.pipe([s*.205,.024,-.202],[s*.165,H-.033,-.169],.012,k,metal,.011,8)
   q.pipe([s*.205,.024,.222],[s*.165,H-.033,.158],.012,k,metal,.011,8)
   q.pipe([s*.205,.024,-.202],[s*.205,.024,.222],.012,k,metal,.012,7)
   q.pipe([s*.169,H-.028,-.142],[s*.179,H+.108,-.195],.012,k,metal,.012,7)
  }else{
   q.beam([s*.228,.011,-.206],[s*.179,H+.281,-.227],.034,.034,k,wood)
   q.beam([s*.212,.012,.23],[s*.178,H-.032,.154],.031,.036,k,wood)
  }
 }
 if(stool){
  q.pipe([-.19,.227,.202],[.19,.227,.202],.011,bronze,metal,.011,10)
  q.box(0,H-.041,0,.396,.063,.364,0x4b362c,hide)
  q.ball(0,H-.009,-.039,.208,0x5a4034,hide,.025,.208,13)
  q.box(0,H+.102,-.193,.388,.043,.027,walnut,wood)
 }else{
  q.box(0,H-.047,0,.438,.055,.443,k,wood)
  q.box(0,H-.023,.008,.43,.057,.43,canvas,linen)
  q.ball(0,H+.199,-.216,.245,canvas,linen,.179,.039,14)
  q.ball(0,H+.221,-.244,.259,teak,wood,.155,.025,13)
  for(let s of sides)q.beam([s*.207,.662,-.238],[s*.243,.62,.036],.031,.031,k,wood)
 }
}
function consultation(p,l){
 // Drawings, a two-piece sample deck and open laptop.
 p.box(0,.728,0,2.941,.062,1.113,birch,wood)
 for(let s of sides){
  p.box(s*1.217,.36,0,.199,.708,.888,0x7e5234,wood,15)
  if(l)for(let i=-5;i<=5;i++)p.box(s*1.323,.36,.079*i,.014,.703,.046,warm,wood,13)
 }
 if(!l)return
 const a=p.sub(-.471,.039,.19,.76)
 for(let i=0;i<3;i++){
  const b=a.sub(-.018*i,.011*i,-.105*i,.003*i)
  b.flat(0,.002,0,.466,.309,milk,M.SIGN,drafts())
 }
 const v=p.sub(-.929,-.061,-.067,.759)
 v.box(0,.011,0,.33,.022,.225,0x8c8b88,metal)
 v.flat(0,.023,-.036,.309,.116,0x313538,metal)
 v.flat(0,.024,.068,.105,.068,0xaaa8a5,metal)
 v.box(0,.124,-.105,.328,.221,.013,0x484a4e,metal)
 v.front(0,.127,-.095,.301,.193,0xf0f3f5,M.LIT,drafts())
 const deck=p.sub(.718,-.093,-.351,.764)
 for(let i=0;i<6;i++){
  const b=deck.sub(.111*cos(i*.266)-.109,.107*sin(i*.266),i*.266,i*.009)
  b.box(0,.006,0,.286,.01,.079,grains[i],wood)
 }
 deck.pole(-.122,0,.006,.053,.011,bronze,metal,.011,8)
 for(let i=0;i<6;i++){
  const b=p.sub(.149+i*.077,.177+i*.003,(i-2)*.069,.762+i*.007)
  b.box(0,.009,0,.109,.012,.161,tones[i],M.MATTE)
 }
 const roll=p.sub(1.009,-.116,.067,.761)
 roll.pipe([0,.039,-.287],[0,.039,.287],.037,milk,M.MATTE,.037,13)
 roll.pipe([0,.039,-.066],[0,.039,.066],.039,0xbb935c,M.MATTE,.039,13)
 const pencils=p.sub(-.121,-.379)
 pencils.pole(0,0,.764,.122,.044,coal,metal,.039,12)
 for(let j=0;j<7;j++)pencils.pipe([0,.787,0],[.039*sin(j*2.64),.946+j*.007,.037*cos(j*2.64)],.0044,j%3?birch:coal,wood,.004,6)
}

function library(q,l){
 // Floating ledges carry sample doors, stone blanks and metal pulls.
 q.box(0,1.572,-.014,7.109,3.164,.212,0xb6926f,wood,31)
 q.box(0,1.533,.099,7.048,2.996,.032,0xe6dccc,M.STUCCO,13)
 q.box(0,.451,.251,7.106,.9,.503,0x4f3b2e,wood,29)
 q.box(0,.927,.256,7.114,.053,.514,0xc39a71,wood)
 for(let i=-5;i<=5;i++){
  q.box(i*.642,.482,.501,.636,.795,.056,tint(0xae7953,1+.042*sin(i*2.66)),wood,29)
  if(l)q.box(i*.642,.802,.544,.255,.012,.027,bronze,metal,29)
 }
 if(!l)return
 q.box(0,2.925,.224,6.915,.039,.218,birch,wood)
 q.box(0,2.902,.289,6.792,.015,.056,0xffdea7,M.GLOW)
 for(let [i,y]of [1.017,1.568,2.119].entries()){
  const c=[tones,grains,grains][i]
  const h=[.409,.377,.466][i]
  q.box(0,y,.233,6.909,.041,.164,teak,wood)
  for(let j=-10;j<=10;j++){
   const x=j*.314
   const k=c[(10+j+4*i)%c.length]
   const v=q.sub(x,.209)
   if(!i&&j>3||i===1&&j< -6){
    v.box(0,y+.253,.008,.275,.394,.031,warm,wood)
    for(let s of sides){
     const t=satin[(j+(s<0?11:10))%7]
     v.pole(s*.067,.081,y+.147,.214,.008,t,metal,.008,7)
     for(let h of [.163,.329])v.pipe([.067*s,y+h,.022],[.067*s,y+h,.082],.008,t,metal,.008,7)
    }
   }else{
    const woodcut=i>0?wood:M.MATTE
    v.box(0,y+.023+h*.5,0,.284,h,.044,k,woodcut)
    if(i===2&&j%3===1){
     v.front(0,y+.023+h*.5,.024,.261,h-.026,milk,M.SIGN,quartz())
    }else if(i===2){
     for(let s of sides){
      v.box(s*.126,y+.023+h*.5,.029,.027,h,.011,k,wood,29)
      v.box(0,y+.023+h*.5+s*(h-.026)*.5,.03,.224,.026,.016,k,wood,29)
     }
    }
    if(l===2){
     v.front(0,y+.073,.032,.116,.026,0xded5c9,M.MATTE)
     const ww=.068+.013*cos(j*2.4)
     v.front(0,y+.075,.033,ww,.004,0x786554,M.MATTE)
     for(let j=-2;j<=2;j++)v.front(j*.009,y+.068,.033,.007,.002,0x49392c,M.MATTE)
    }
   }
  }
 }
 for(let s of sides){
  const x=s*1.732,t=s<0?'CABINET FINISHES':'HARDWARE'
  sign(q,x,2.762,.121,1.537,.075,t,walnut,'Sans',465,12)
 }
}
function studies(f,l){
 // A pair of side consoles sit in the brighter bays near the street.
 for(let s of sides){
  const q=f.sub(s*5.961,s<0?-4.799:-5.259,s*pi/2)
  const w=s<0?3.135:3.317,c=s<0?0xaf865a:0x726c61
  q.box(0,.105,.321,w-.157,.2,.454,0x37332f,metal,29)
  q.box(0,.497,.351,w,.793,.637,0x3f3730,wood,29)
  q.box(0,.915,.347,w+.03,.058,.709,milk,stone)
  for(let j=-2;j<=2;j++){
   const x=w*j/5
   q.box(x,.494,.673,w/5-.009,.781,.043,tint(c,1+.046*sin(j*.989)),wood,29)
   if(l){
    q.box(x,.826,.697,w/5-.067,.011,.029,bronze,metal)
    q.front(x,.561,.699,w/5-.013,.011,0x4d3526,wood)
   }
  }
  const shelf=q.sub(0,.152)
  shelf.box(0,1.907,.004,w,1.844,.158,s<0?0xcba67a:0xc8bdb3,wood)
  shelf.box(0,2.769,.185,w-.102,.048,.228,warm,wood)
  if(l){
   shelf.box(0,2.738,.238,w-.239,.011,.056,0xffedcc,M.GLOW)
   for(let j=-1;j<=1;j++){
    const p=shelf.sub(.905*j,.109)
    p.box(0,1.879,0,.758,1.287,.056,0x5f5144,metal,29)
    if(s<0){
     p.front(0,1.877,.031,.706,1.231,0xe6dfd5,M.MATTE)
     const uv=j<0?drafts():j===0?quartz():drafts()
     p.front(0,2.08,.036,.627,.456,j?milk:0x665541,M.SIGN,uv)
     for(let c of [-1,0,1])for(let row=0;row<2;row++){
      const v=1.485+row*.164
      p.box(c*.186,v,.054,.165,.128,.039,(j<0?tones:j===0?grains:covers)[(row*3+c+1)%(j===1?4:8)],wood,29)
     }
     sign(p,0,2.394,.037,.512,.053,['FINISHES','VENEERS','SURFACES'][j+1],dark,'Sans',450,11)
    }else{
     p.front(0,1.877,.031,.721,1.226,[0xaf9e86,milk,0x726f71][1+j],M.SIGN,quartz())
     p.front(0,1.325,.034,.201,.063,0xf1e3cb,stone)
    }
   }
   vase(q,l,.986,.946,.441,.178,.251,canvas)
   vase(q,l,1.247,.946,.397,.185,.418,coal)
   if(s<0)sprigs(q,l,1.247,1.361,.397,.814,42307)
   for(let k=0;k<4;k++){
    const b=q.sub(-.793+.022*k,.433,.113*k,.948+.034*k)
    b.box(0,.017,0,.348,.032,.235,covers[k],wood)
    b.front(0,.018,.12,.312,.023,canvas,M.MATTE)
   }
  }
 }
}
function windowDisplays(f,l){
 const pot=plant(f)
 const clear=0xebe1d2
 vessel(pot,0,.011,0,.671,.769,.671,0xb69776,M.GLAZE,[[.681,0],[.791,.081],[1,.951],[.965,1],[.912,1],[.896,.926]],l===2?23:12)
 pot.pole(0,0,.713,.012,.276,0x392e23,M.SOIL,.279,15)
 const r=rng(432105)
 if(l)for(let i=0;i<8;i++){
  const a=i*TAU/8,s=pot.sub(.116*cos(a),.106*sin(a),a)
  strapLeaves(s,0,.713,0,.357,r.b(.682,1.436),i%3?0x31522e:0x526e3d,r)
 }
 const t=cart(f)
 t.box(0,.053,0,1.182,.093,.597,walnut,wood,29)
 t.box(0,.434,0,1.308,.736,.687,ash,wood)
 t.box(0,.823,0,1.33,.043,.7,canvas,stone)
 if(!l)return
 t.flat(0,.848,0,1.321,.692,milk,M.SIGN,quartz())
 for(let j=0;j<2;j++){
  const q=t.sub(0,j?-.344:.344,j?pi:0)
  for(let s of sides){
   q.box(.319*s,.446,.019,.628,.682,.037,tint(ash,.981+.036*s),wood)
   q.pole(s*.061,.063,.502,.169,.006,bronze,metal,.006,6)
  }
 }
 const a=t.sub(-.334,-.036)
 vase(a,l,0,.852,0,.211,.439,clear)
 sprigs(a,l,0,1.283,0,1.011,8596)
 for(let j=0;j<8;j++){
  const q=t.sub(.089+.056*j,.061,.147*j,.852+.043*j)
  q.box(0,.016,0,.233,.031,.24,grains[j],wood)
 }
}
function rear(f,l){
 const wall=f.sub(-.19,-16.315)
 wall.box(0,1.692,.044,7.618,3.419,.119,0xb58257,wood,31)
 wall.box(0,1.589,.107,5.37,3.142,.024,0xd3cabf,M.STUCCO,13)
 for(let s of sides){
  for(let k=0;k<13;k++)wall.box(s*(2.73+.083*k),1.637,.114,.039,3.196,.066,tint(warm,1+.046*cos(k)),wood,29)
  const q=wall.sub(s*2.722,.296)
  q.box(0,.347,0,.591,.693,.602,walnut,wood)
  q.box(0,.714,0,.634,.041,.627,milk,stone)
  if(l){
   vase(q,l,0,.736,0,.309,.543,s<0?coal:canvas)
   sprigs(q,l,0,1.226,0,.961,s<0?51376:9718)
  }
 }
 if(l){
  sign(wall,.02,2.067,.127,2.733,.319,'INDOORRA',dark,'Sans',430,21,false,true)
  sign(wall,.015,1.694,.128,2.107,.083,'KITCHENS    ·    WARDROBES',walnut,'Sans',530,11)
  wall.box(0,3.114,.171,5.199,.017,.047,0xffefd7,M.GLOW)
 }
 const seat=wall.sub(0,.489)
 const pad=0xc7bcab
 seat.box(0,.151,0,4.016,.291,.509,0x433529,wood,29)
 seat.box(0,.259,0,4.329,.167,.739,pad,linen)
 seat.box(0,.649,-.29,4.322,.671,.149,pad,linen)
 for(let k=-1;k<=1;k++){
  seat.box(k*1.436,.377,.058,1.429,.168,.611,tint(pad,k===1?1.046:1),linen)
  seat.box(k*1.436,.716,-.183,1.425,.542,.171,tint(canvas,k===0?1.012:1),linen)
 }
 if(l)for(let s of sides){
  const q=seat.sub(s*1.689,.039,s*.179)
  q.ball(0,.674,0,.226,s<0?0x8e5f34:0x54645d,linen,.228,.106,13)
 }
}
export function studio(f,l){
 library(shaker(f).sub(0,-.238,pi),l)
 wardrobeWall(wardrobe(f),l)
 consultation(review(f),l)
 showroomSeats(f.b,(q,k,t)=>chair(q,l,t!=='chair'))
 studies(f,l)
 windowDisplays(f,l)
 rear(f,l)
}
