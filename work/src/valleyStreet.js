// 452 University Avenue. The old decorated store front is shallower
// and lower than the six upper windows to the west. An open-sided
// retractable awning projects just over the trestles.
import {M,pi,sin,tint} from './palette.js'
import {sign} from './atlas.js'
import {wall} from './eastMasonry.js'
import {glass} from './display.js'
import {swing} from './doors.js'
import {silver,iron,paper} from './millwork.js'
import {valleyAt,width452,half452,doorX,doorW,doorH,door452,inset,outdoor452,board452} from './university452Plan.js'
import {frieze,goldLetters} from './valleyFrieze.js'
import {tableCard452,valleyPrint} from './valleyArt.js'
const plaster=0xdfcfb4,olive=0x453f37,lacquer=0x282427
const metal=M.METAL,wood=M.PLANK,black=0x242326
const sides=[-1,1],extent=width452*.5,aperture=2.587
const railH=2.582

function plasterEntry(f,l){
 wall(f,-extent,extent,railH,5.456,plaster)
 for(let s of sides){
  const x=(aperture+extent)*s*.5
  wall(f,x-(extent-aperture)*.5,x+(extent-aperture)*.5,-.157,railH,plaster)
  f.sub(s*aperture,-.168,s*pi/2).front(0,railH*.5,0,.342,railH,0xd0c09d,M.STUCCO)
  f.box(s*(half452+aperture)*.5,1.278,-.384,(half452-aperture)+.039,2.593,.153,plaster,M.STUCCO)
  if(l){
   f.box(x,1.415,.007,.139,.195,.012,paper,metal)
   f.disk(x,1.458,.014,.052,.053,0xb94a39,metal,9)
   f.disk(x,1.458,.016,.039,.04,paper,metal,9)
   f.beam([x-.037,1.496,.019],[x+.037,1.419,.019],.011,.006,0x9a3624,metal)
   sign(f,x,1.357,.017,.114,.029,'NO SMOKING',iron,'Sans',700)
  }
 }
 f.box(0,(railH+3.317)/2,-.255,half452*2+.061,3.317-railH,.233,plaster,M.STUCCO,62)
 f.box(0,railH+.01,-.158,2*aperture,.074,inset+.061,olive,metal)
 f.box(0,-.035,-.181,2*aperture,.073,.445,0xb5a68d,M.CONCRETE)
 f.box(0,5.219,-.009,width452-.036,.083,.24,0xe7dcc6,M.STONE)
 if(l)f.box(0,5.147,-.016,width452-.038,.05,.149,0xe6d2b2,M.STONE)
}

function awning(f,l){
 const q=f.sub(0,.019)
 const h=2.638,d=1.144,H=2.369,a=2.685
 q.box(0,h,.016,a*2+.122,.119,.113,olive,metal)
 q.box(0,h+.037,.051,a*2+.13,.082,.182,silver,metal)
 q.pipe([-a,H,d],[a,H,d],.035,silver,metal,.035,9)
 const panel=(u,v)=>q.p((u*2-1)*a,h+(H-h)*v-.019*sin(pi*v),.066+(d-.066)*v)
 for(let i=0;i<6;i++)for(let j=0;j<4;j++){
  const t=i/6,T=(i+1)/6,o=j/4,O=(j+1)/4
  q.b.quad(panel(t,O),panel(T,O),panel(T,o),panel(t,o),tint(0x242226,1+sin(i*15)*.065),M.FABRIC)
 }
 if(!l)return
 for(let s of sides){
  const u=2.496*s,v=1.579*s
  q.box(u,2.563,.016,.068,.161,.148,silver,metal)
  q.beam([u,2.581,.041],[v,2.46,.571],.049,.042,silver,metal)
  q.beam([v,2.46,.571],[u,2.341,d],.046,.036,silver,metal)
  q.pole(v,.571,2.412,.084,.031,olive,metal,.03,7)
  q.box(u,2.339,d-.016,.163,.044,.076,silver,metal)
  q.pipe([a*s,H,d],[(a+.047)*s,H,d],.036,black,metal,.036,7)
 }
 q.pole(-2.701,.079,2.091,.447,.009,olive,metal,.01,6)
 q.ring(-2.701,2.064,.079,.027,.029,.008,iron,metal,9,0,pi*2)
}
function neon(q,l){
 const frame=0x292035,c=0xff372b
 q.box(0,0,0,.606,.233,.042,frame,metal)
 q.front(0,0,.023,.589,.204,0x250f18)
 sign(q,0,.003,.031,.518,.147,'OPEN',c,'Sans',600,3,true,true)
 if(l)for(let s of sides){
  q.pole(s*.207,0,.11,.434,.005,iron,metal,.005,5)
  q.box(0,s*.111,.009,.604,.009,.038,0x742f46,M.METAL)
  q.box(s*.294,0,.013,.009,.216,.021,0x6b2835,M.METAL)
  q.ball(s*.227,.057,.021,.008,0xff4f3d,M.GLOW,.016,.005,4)
 }
}
function storefront(f,l){
 const q=f.sub(0,-inset),a=doorX-doorW*.5,b=doorX+doorW*.5
 const borders=[-aperture,-1.623,-.694,.218,a]
 const pane=(x,X)=>{
  const u=(X+x)*.5,w=X-x
  q.box(u,.198,0,w,.461,.141,olive,metal)
  q.box(u,.095,.061,w,.163,.034,lacquer,metal)
  glass(q,u,w,.411,railH,.0,.304)
  q.box(u,.431,.009,w,.064,.168,lacquer,metal)
  q.box(u,2.544,.002,w,.077,.156,lacquer,metal)
 }
 for(let i=1;i<borders.length;i++)pane(borders[i-1],borders[i])
 pane(b,aperture)
 glass(q,doorX,doorW,doorH+.051,railH-.013)
 for(let x of [...borders.slice(0,-1),aperture]){
  q.box(x,1.309,.01,.091,2.578,.156,lacquer,metal)
  if(l)q.front(x,1.313,.094,.055,2.568,olive,metal)
 }
 for(let x of [a,b])q.box(x,2.383,.008,.091,.344,.147,lacquer,metal)
 const v=door452(f)
 swing(v,l,null,doorW,doorH,lacquer,silver,1)
 neon(q.sub(-1.187,-.16,0,2.066),l)
 if(!l)return
 const first=f.b.vi
 sign(v,0,1.905,.012,.341,.144,'452',paper,'Sans',580,8)
 v.front(.067,1.498,.016,.285,.255,0xf7f4e3)
 v.front(.067,1.498,.021,.254,.231,black)
 sign(v,.067,1.541,.026,.208,.083,'OPEN',paper,'Sans',700,3)
 sign(v,.067,1.46,.025,.191,.031,'O2 VALLEY',paper,'Sans',590)
 sign(v,.067,1.432,.026,.207,.021,'TAIWANESE BENTO',paper,'Sans',650)
 v.front(-.41,1.559,.036,.071,.147,black)
 sign(v,-.409,1.56,.038,.069,.028,'PULL',paper)
 for(let i=first;i<f.b.vi;i++){
  f.b.v[5*i+3]=4096+v.x-doorW*.5
  f.b.v[5*i+4]=4096+v.z
 }
 sign(q,.547,1.021,.024,.522,.758,valleyPrint(1))
 sign(q,-2.058,1.272,.021,.496,.736,valleyPrint(3))
 // Separate inward faces keep the printed inserts legible from a table.
 const inner=q.sub(0,0,pi)
 sign(inner,-.547,1.021,-.019,.522,.758,valleyPrint(2))
 sign(inner,2.058,1.272,-.016,.496,.736,valleyPrint(4))
 for(let [x,y,c,t]of [[-1.319,1.351,0x215d41,'PICKUP'],[-1.312,1.254,0xa93b23,'DELIVERY'],[2.32,1.324,0x305754,'ORDER']]){
  q.front(x,y,.024,.163,.079,c)
  sign(q,x,y,.028,.133,.028,t,paper,'Sans',800)
 }
}
function outdoor(f,l){
 const q=board452(f),steel=0x373537
 for(let s of sides){
  for(let t of sides)q.beam([t*.247,-.012,s*.269],[t*.247,1.089,0],.033,.039,steel,metal)
  q.pipe([.249*s,.457,-.162],[.249*s,.457,.162],.013,steel,metal,.013,7)
 }
 q.box(0,.635,0,.466,.858,.113,black,metal)
 q.box(0,1.092,0,.554,.054,.048,black,metal)
 sign(q,0,.687,.067,.431,.648,valleyPrint(2))
 sign(q,0,.295,.068,.402,.065,'B E N T O',0xffdb8b)
 for(let [i,[x,z,w]]of outdoor452.entries()){
  const a=f.sub(x,z)
  a.box(0,1.026,0,w,.051,.476,0xc99b66,wood)
  for(let s of sides){
   for(let t of sides){
    a.box(s*(w*.5-.069),.493,t*.193,.037,1.037,.046,black,metal)
   }
   a.box(0,.948,s*.193,w-.061,.088,.034,steel,metal)
   a.box(s*(w*.5-.069),.316,0,.037,.039,.397,black,metal)
  }
  if(l){
   a.box(0,.309,-.193,w-.059,.037,.044,lacquer,metal)
   a.box(-.19,1.059,.074,.16,.018,.089,0x625543,wood)
   a.box(-.19,1.155,.071,.152,.203,.01,0xd1a74c,metal)
   sign(a,-.19,1.163,.079,.146,.17,tableCard452())
   const b=a.sub(.21,.033,.363,1.052)
   b.box(0,.021,0,.125,.042,.163,black,wood)
   b.box(0,.077,0,.104,.099,.139,0x9c6f4d,wood)
   for(let j=-2;j<=2;j++)b.box(0,.144,.019*j,.085,.069,.016,paper,M.FABRIC)
  }
  for(let s of sides){
   const p=a.sub(s*(w*.5-.282),.284,.136*s+s*i*.162)
   p.pole(0,0,.694,.041,.162,0x483831,wood,.169,12)
   for(let u of sides){
    for(let v of sides)p.pipe([u*.14,-.018,v*.141],[u*.097,.718,v*.101],.015,black,metal,.021,6)
    if(l){
     p.pipe([u*.126,.211,-.128],[u*.125,.213,.129],.013,steel,metal,.014,7)
     p.pipe([-.122,.221,u*.121],[.123,.222,u*.128],.013,steel,metal,.014,7)
    }
   }
  }
 }
}
export function valleyStreet(b,l,eaves){
 const f=valleyAt(b)
 plasterEntry(f,l)
 eaves(f,l,0,width452,5.391,0x995838)
 frieze(f,l)
 goldLetters(f,l)
 awning(f,l)
 storefront(f,l)
 outdoor(f,l)
}
