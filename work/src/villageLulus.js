// A small order line and a separate pickup door at 49. Food prep is
// visible through the pass. Seating stays outside the two glass doors.
import {M,pi,cos,sin,tint,rng} from './palette.js'
import {envelope} from './villageRoom.js'
import {sign,pic,textFit} from './atlas.js'
import {register} from './shopTill.js'
import {glass} from './display.js'
import {lulus,star49} from './villageValleyPlan.js'
import {luluMark,perforated} from './villageValleyArt.js'

const honey=0xc8894f,pine=0xad6e3b,green=0x476942,ochre=0xc17427,yellow=0xf2c953,
 cream=0xeee4cc,steel=0xb5b1a8,dark=0x37302b,black=0x231f1f,red=0xb2281c,white=0xfff8eb
const meals=['Tacos','Burritos','Quesadillas','Nachos','Rice & Beans','Guacamole']
function cupboard(q,w,l,staff=false){
 q.box(0,.518,0,w-.026,.904,.797,tint(pine,.715),M.PLANK)
 q.box(0,.056,0,w-.15,.11,.688,dark,M.METAL)
 q.box(0,.987,.002,w,.059,.838,staff?steel:0xb6a18c,staff?M.METAL:M.STONE)
 for(let j=0;j<6;j++){
  const y=.159+j*.145
  q.box(0,y,.416,w-.042,.141,.036,tint(honey,.912+.131*sin(w*13+j*4)),M.PLANK,31)
  if(l===2)for(let k of [-1,1]){
   q.disk(k*(w*.492-.057),y,.439,.007,.007,dark,M.METAL,5)
   q.disk(k*w*.232+.103*cos(j*3),y+.023,.437,.027,.01,tint(honey,.696),M.PLANK,8)
  }
 }
}
function star(q,l,i){
 // Two back-to-back clusters of pierced metal cones. Separate chains
 // put the points of the cluster at slightly different heights.
 const y=2.408-.074*(i%3),d=tint(i%2?0x97835f:0x877a63,.88+i*.071)
 q.pole(0,0,y+.035,2.679-y,.006,d,M.METAL,.006,5)
 q.pole(0,0,2.687,.068,.046,d,M.METAL,.05,7)
 q.ball(0,y,0,.078,0xffdfa1,M.GLOW,.078,.078,7)
 if(!l)return
 for(let j=0;j<10;j++){
  const a=j*2.4,b=(j-4.5)*.192,r=Math.sqrt(1-b*b)
  const h=.187+.021*sin(j*2+i)
  const x=h*r*cos(a),z=h*r*sin(a)
  const p=[0,y,0],v=[x,y+h*b,z]
  q.pipe(p,v,.059,d,M.METAL,.003,5,false)
  if(l===2){
   q.pipe([.206*x,y+.206*h*b,.206*z],[.251*x,y+.251*h*b,.251*z],.048,0xffefab,M.GLOW,.046,5,false)
   for(let u of [.428,.647]){
    const t=(1-u)*.051
    q.ball(u*x-t*sin(a),y+u*h*b,u*z+t*cos(a),.006,0xffdda4,M.GLOW,.008,.006,4)
   }
  }
 }
}
function chiller(f,l){
 const q=f.sub(-2.502,-1.623,-pi*.5)
 q.box(0,1.006,-.028,1.103,2.011,.668,dark,M.METAL)
 q.front(0,1.139,.31,1.038,1.69,0x574637,M.MATTE)
 q.box(0,1.924,.43,1.126,.176,.236,red,M.METAL)
 q.box(0,.204,.438,1.116,.259,.238,black,M.METAL)
 if(!l)return
 sign(q,0,1.924,.555,.737,.113,'Refrescos',cream,'Script',400)
 for(let k of [-1,0,1])q.box(.54*k,1.099,.544,.029,1.512,.044,steel,M.METAL)
 for(let j=0;j<5;j++){
  const y=.357+j*.282
  q.box(0,y,.425,1.074,.021,.216,steel,M.METAL)
  q.box(0,y-.013,.328,1.014,.014,.019,0xffead5,M.GLOW)
  if(l===2)for(let k=-5;k<=5;k++){
   if((j*4+k*7)%13===1||!k)continue
   const x=k*.092,c=[0xb86027,0x769539,0x429f9d,0xb72312,0xdf8e19][(j+(k>0))%5]
   q.pole(x,.449,y+.012,.161,.033,c,M.GLAZE,.033,7)
   q.pole(x,.449,y+.173,.038,.033,c,M.GLAZE,.015,7)
   q.pole(x,.449,y+.211,.047,.015,c,M.GLAZE,.014,7)
   q.pole(x,.449,y+.255,.011,.017,tint(c,1.195),M.METAL,.017,6)
   q.front(x,y+.107,.485,.056,.062,cream,M.MATTE)
  }
 }
 glass(q,0,1.045,.331,1.828,.538,.13)
}
function taqueria(){
 return pic('49 • order board',483,141,(g,w,h)=>{
  g.fillStyle='#37312b';g.fillRect(0,0,w,h)
  g.strokeStyle='#b99a58';g.lineWidth=1.5;g.strokeRect(5,5,w-10,h-10)
  for(let [i,[label,...rows]]of [
   ['BURRITOS','Bean & Cheese','Pollo Asado','Carne Asada'],
   ['TACOS','Carnitas','Pollo Asado','Carne Asada'],
   ['SIDES','Rice & Beans','Chips & Salsa','Guacamole']
  ].entries()){
   const x=w*(i+.5)/3
   textFit(g,label,x,26,113,20,'Narrow',700,'#ffbf58',9)
   for(let j=0;j<3;j++)textFit(g,rows[j],x,55+j*29,138,16,'Sans',520,'#fff6d9')
  }
 })
}
function cookline(f,l){
 // Roll-up metal surround, the lower counter and the visible steam
 // table are separate. These enclose the back preparation area.
 const q=f.sub(-.441,-4.624),w=4.336
 q.box(.38,2.127,0,w+1.52,1.247,.318,0x543b2d,M.PLANK)
 q.box(.343,1.389,-.04,w+1.392,.267,.254,steel,M.METAL)
 q.box(.348,.559,-.023,w+1.393,1.112,.348,steel,M.METAL)
 q.box(0,1.152,.058,w+.118,.042,.473,cream,M.STONE)
 q.box(.028,1.286,.151,w,.062,.093,0xffd987,M.GLOW)
 q.box(.36,.617,.49,5.634,.787,.819,steel,M.METAL)
 if(l){
  q.front(-.122,2.062,.172,3.096,.903,white,M.SIGN,taqueria())
  for(let i=0;i<7;i++){
   const p=q.sub((i-3)*.51,.492)
   p.box(0,1.01,0,.481,.093,.603,tint(steel,.733),M.METAL)
   p.flat(0,1.059,0,.432,.537,[0x6c943b,0xb45d26,0x922519,0xc9964c,0x875634,0xf6c67e,0x639349][i],M.MATTE)
   if(l===2){
    p.pipe([.113,1.072,.121],[.235,1.242,.377],.014,steel,M.METAL,.017,6)
    p.box(.092,1.069,.122,.113,.031,.091,steel,M.METAL)
   }
  }
  for(let i=-10;i<=11;i++)q.box(i*.25,2.689,.173,.19,.114,.033,steel,M.METAL)
 }
 for(let x of [2.581,4.411])q.box(x,1.366,0,.21,2.722,.274,honey,M.PLANK)
 q.box(3.477,1.961,-.027,1.739,1.597,.298,green,M.PLANK)
 q.box(3.477,1.172,.027,1.724,.047,.531,honey,M.PLANK)
 if(l){
  q.front(3.477,2.132,.131,1.27,.498,white,M.SIGN,luluMark())
  const r=rng(195)
  for(let i=-6;i<=6;i++){
   const x=3.477+i*.109,c=r.pick([0x314936,0x94462b,0x60382c,0xa56623])
   q.pole(x,.191,1.202,.162,.042,c,M.GLAZE,.041,7)
   q.pole(x,.191,1.364,.092,.042,c,M.GLAZE,.013,7)
   q.pole(x,.191,1.456,.064,.013,0x994325,M.GLAZE,.014,6)
   q.front(x,1.289,.241,.075,.084,cream,M.MATTE)
  }
 }
}
export function lulusStock(f,l){
 envelope(f,lulus,(p,w,d)=>p.flat(0,0,-d/2,w,d,0x8c6a4b,M.STONE),green,ochre,cream,dark)
 f.box(-3.922,1.372,-3.576,2.396,2.738,6.741,0x9b5d31,M.PLANK)
 f.box(-4.006,1.373,-.162,2.2,2.71,.111,0xa58d69,M.STUCCO)
 f.box(0,2.667,-.887,10.207,.16,.191,ochre,M.STUCCO)
 f.box(5.011,2.489,-3.511,.202,.472,6.784,ochre,M.STUCCO)
 chiller(f,l)
 cupboard(f.sub(-.383,-2.664),4.778,l)
 cupboard(f.sub(3.557,-2.213),3.083,l,true)
 cupboard(f.sub(1.973,-1.493),.505,l)
 cookline(f,l)
 for(let [i,[x,z]]of star49.entries())star(f.sub(x,z),l,i)
 if(!l)return
 register(f.sub(-1.392,-2.617,0,1.02),l,lulus.name,0x295635,meals)
 f.box(3.437,.647,-1.768,1.104,.367,.034,black,M.PLANK)
 sign(f,3.437,.697,-1.746,.716,.161,'LuLu’s',cream,'Script',420,0)
 sign(f,3.437,.534,-1.746,.412,.066,'A Taqueria',cream,'Sans',520,2)
 const q=f.sub(3.76,-2.216,0,1.023)
 for(let i=0;i<3;i++){
  const a=q.sub(i*.286-.178,i%2?.079:0,.207*sin(i*2))
  a.box(0,.157,0,.236,.314,.189,tint(0xc49355,1+i*.071),M.MATTE)
  a.box(0,.319,.077,.245,.052,.022,honey,M.MATTE)
  a.front(0,.174,.102,.159,.066,white,M.SIGN,luluMark())
  for(let j of [-1,1]){
   a.pipe([j*.047,.333,0],[j*.043,.405,0],.006,cream,M.FABRIC,.006,5)
   a.pipe([j*.047,.405,0],[0,.416,.004],.006,cream,M.FABRIC,.006,5)
  }
 }
 const kiosk=f.sub(1.995,-1.437,0,1.02)
 kiosk.box(0,.054,0,.277,.105,.186,dark,M.METAL)
 for(let j=-5;j<=5;j++)kiosk.pole(j*.021,.016*sin(j*11),.09,.146+.039*cos(j),.008,white,M.MATTE,.008,5)
 for(let i=0;i<9;i++){
  const x=-2.393+i*.463,y=.836-.112*cos(x*1.169)
  f.front(x,y,-2.214,.431,.292,white,M.SIGN,perforated(i%4))
 }
 f.box(.436,1.434,-2.621,1.422,.059,.544,steel,M.METAL)
 for(let s of [-1,1])f.pole(.436+s*.677,-2.362,1.031,.398,.012,steel,M.METAL)
 for(let j=-5;j<=6;j++){
  const x=.433+j*.098,z=-2.595
  f.pole(x,z,1.025,.214,.041,j%2?green:red,M.GLAZE,.038,7)
  f.pole(x,z,1.239,.065,.038,j%3?red:yellow,M.GLAZE,.014,7)
  f.front(x,1.116,-2.548,.076,.087,cream,M.MATTE)
 }
 for(let j=0;j<9;j++){
  const x=-1.858+j*.772,z=-1.999
  const t=2.54-.011*(j-4)**2
  f.front(x,t,z,.751,.336,white,M.SIGN,perforated((j+1)%4))
 }
}
