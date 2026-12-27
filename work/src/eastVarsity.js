// The Varsity's two attached ranges. The separate theatre landmark owns
// both towers, marquee, cloister, fountain and central passage.
import {M,pi,TAU,abs,cos,sin,tint,min,max,rng,ceil,round} from './palette.js'
import {Frame,unit} from './mesh.js'
import {sign,pic,textFit} from './atlas.js'
import {iron,silver,bronze,paper,shell,pane,tiles,course,shade,smallPrint,barnLamp,door,reveal} from './millwork.js'
import {glazing,entry,room,tracklights,counter,tablet,displayCase} from './display.js'
import {pots,bush} from './garden.js'
import {side,sides,ivory,plaster,espresso,openings,wall,vault,letters,crown,frameWindow,balcony,ceilingLamp,twoTop} from './eastMasonry.js'
import {spectacles} from './eastWaverley.js'

const cream=0xeee1c8,terracotta=0xa86441,dark=0x403932,brown=0x6b4027

function halfTile(f,x,X,h,H,l){
 // The segment goes from (x,h) to (X,H) along the eave.
 const N=max(1,ceil(abs(X-x)/.193))
 const R=rng(x+X+H)
 for(let i=0;i<N;i++){
  let a=i/N,b=(i+1)/N
  const u=x+(X-x)*a,v=x+(X-x)*b,y=h+(H-h)*a,t=h+(H-h)*b
  const P=(x,y,d=0)=>f.p(x,y,-d)
  f.b.quad(P(u,y-.178),P(v,t-.178),P(v,t),P(u,y),tint(terracotta,R.b(.791,1.108)),M.TILE)
  f.b.quad(P(u,y),P(v,t),P(v,t,2.941),P(u,y,2.941),tint(terracotta,R.b(.781,1.188)),M.TILE)
  if(l)f.pipe([u,y,.041],[u,y,-2.991],.063,tint(terracotta,R.b(.803,1.164)),M.STUCCO,.062,7)
 }
}

function gable(f,w,base,peak,c,l){
 f.b.tri(f.p(0,base,0),f.p(w,base,0),f.p(w/2,peak,0),c,M.STUCCO)
 const q=f.sub(0,.24)
 halfTile(q,-.173,w/2,base+.09,peak+.175,l)
 halfTile(q,w/2,w+.173,peak+.175,base+.09,l)
 q.pipe([w/2,peak+.213,.022],[w/2,peak+.243,-3.092],.116,terracotta,M.TILE,.116,8)
}

function eaves(f,l,x,w,y,c=terracotta){
 tiles(f,x,y,-1.771,w+.096,2.273,1.018,c,l)
 f.box(x,y-.118,.176,w+.031,.117,.658,0x65462e,M.PLANK)
 if(l)for(let i=0,n=round(w/.362);i<n;i++){
  const u=x+w*((i+.5)/n-.5)
  f.box(u,y-.267,.219,.102,.205,.464,0x61412b,M.PLANK)
  f.beam([u,y-.307,.002],[u,y-.206,.421],.104,.094,0x765338,M.PLANK)
 }
}

function casement(f,x,b,t,w,sash,l,open=false){
 const q=f.sub(x,0)
 q.front(0,(b+t)/2,.014,w+.093,t-b+.106,0x30251d)
 if(open){
  for(let s of sides){
   const vent=q.sub(s*w/2,.078,s*.183)
   pane(vent,-s*w/4,w/2,b,t,2,sash,23,l,.005,(b+t)/2+.031,.057,0x878783)
  }
 }else pane(q,0,w,b,t,w>1.04?3:2,sash,23,l,.034,(b+t)/2,.049,0xa19e93)
 q.box(0,t+.071,.082,w+.164,.091,.235,0xcab79b,M.STONE)
 q.box(0,b-.05,.083,w+.172,.096,.24,0xd2c1a9,M.STONE)
}

function ironJuliet(f,x,w,y,l){
 const c=0x3c3731
 balcony(f,l,x,y,w,.353,c,.833)
 if(l)for(let i=-2;i<=2;i++){
  let u=x+i*w*.193
  f.ring(u,y+.427,.375,.154,.203,.019,c,M.METAL,11,0,TAU)
  if(l===2)f.ring(u,y+.422,.379,.128,.092,.012,c,M.METAL,11,0,TAU)
 }
 for(let s of sides)f.ball(x+s*w/2,y+.884,.359,.056,c,M.METAL,.093,.057,5)
}

function bobaMark(){
 return pic('east-sun-436',108,104,(g,w,h)=>{
  g.fillStyle='#d94831';g.beginPath();g.arc(54,52,51,0,TAU);g.fill()
  g.fillStyle='#f1e4b4';g.beginPath();g.arc(54,52,43,0,TAU);g.fill()
  g.fillStyle='#f5bf5e';g.beginPath();g.arc(54,52,33,0,TAU);g.fill()
  g.fillStyle='#a3221f'
  for(let s of sides){
   g.beginPath();g.arc(54+s*12,52,5,0,TAU);g.fill()
   g.fillRect(54+s*12-7,39,14,3)
  }
  g.strokeStyle='#a3221f';g.lineWidth=4
  g.beginPath();g.arc(54,59,14,.11,pi-.11);g.stroke()
 })
}

// Mr. Sun sits beneath a separate gable and an unusually deep arch.
function tea(f,l,w){
 wall(f,0,w,3.236,6.289,cream)
 wall(f,0,.38,0,3.242,cream)
 wall(f,w-.381,w,0,3.242,cream)
 const q=vault(f,l,w/2,w-.757,.163,1.269,1.874,3.24,.728,cream,M.STUCCO,0xd6c4a5,.098)
 gable(f,w,6.272,7.21,cream,l)
 casement(f,w/2,3.879,5.734,1.147,0x5a4230,l,true)
 ironJuliet(f,w/2,2.174,3.908,l)
 f.box(w/2,3.43,.093,2.738,.359,.188,0x412c2b,M.METAL)
 sign(f,w/2+.185,3.43,.207,2.028,.302,'Mr. Sun',paper,'Sans',756,-1,true,true)
 sign(f,w/2-1.063,3.43,.21,.297,.301,bobaMark())
 if(!l){q.front(0,1.693,0,w-.714,3.098,0x4e3933,M.GLASS);return}
 room(f.sub(w/2,0),w-.571,3.313,4.961,0xcca373,0x8d694d,0xe1d4c7)
 entry(q,-.556,0,1.029,2.972,0x594333,l,436,false)
 glazing(q,.667,1.408,.626,3.051,1,dark,l)
 for(let s of sides)q.front(s*1.449,1.634,-.02,.416,2.967,dark,M.PLANK)
 q.box(.717,.396,-.011,1.585,.479,.261,0x997151,M.PLANK)
 smallPrint(q,.535,.082,.712,.909,1.611,'BOBA',dark,[0xf5c46d,0x672e20],l)
 counter(q.sub(.51,-1.355),1.927,1.194,.691,0xae7641,0xf3e8ce)
 tablet(q,-.031,-1.317,1.191,l)
 for(let x of [-1.047,.041,1.065])ceilingLamp(q,x,3.119,-1.681,.288,.552)
 for(let i=0;i<5;i++){
  let u=.399+i*.178
  q.pole(u,-1.147,1.198,.168,.041,[0xcb7330,0x7a4a27,0x8eae64,0xcbb18d,0x854737][i],M.STONE,.055,8)
  q.pole(u,-1.147,1.372,.019,.063,paper,M.STUCCO,.057,8)
  q.pole(u,-1.147,1.391,.078,.008,0xc7231d,M.STUCCO,.008,5)
 }
}

function iceCream(f,l,w){
 const [q]=openings(f,w,0,6.339,0xf3e7c9,M.STUCCO,[[.315,w-.316,.154,2.789,.361]])
 eaves(f,l,w/2,w,6.312)
 wall(f,.356,w-.352,3.497,5.738,0xe4cc9e,M.STUCCO,.031)
 f.box(w/2,5.623,.121,w-.638,.216,.324,brown,M.PLANK)
 casement(f,w/2-.58,3.814,5.542,1.024,brown,l)
 casement(f,w/2+.58,3.814,5.542,1.024,brown,l)
 for(let s of sides)f.box(w/2+s*1.393,4.566,.102,.161,2.139,.347,brown,M.PLANK)
 f.box(w/2,4.19,.284,2.977,.089,.145,brown,M.PLANK)
 for(let j=-6;j<=6;j++)f.box(w/2+j*.206,3.922,.248,.071,.554,.072,brown,M.PLANK)
 for(let j=-3;j<=3;j++)f.box(w/2+j*.415,3.543,.224,.159,.214,.465,brown,M.PLANK)
 letters(f,w/2,3.139,.041,2.55,.439,'SOMISOMI',0xf6bd3e,'Sans',840,-4)
 if(!l){q.front(0,1.47,0,q.w,2.719,0x4a3933,M.GLASS);return}
 room(f.sub(w/2,0),w-.374,2.873,4.878,0xe7dcae,0x969284,0xeddfc7)
 entry(q,.579,.018,1.049,2.78,dark,l,440,false)
 glazing(q,-.751,1.583,.336,2.79,1,dark,l)
 glazing(q,1.38,.491,.316,2.795,1,dark,l)
 counter(q.sub(-.189,-2.242),2.457,1.208,.726,0xffc346,0xf1e4c7)
 tablet(q,.557,-2.274,1.205,l)
 for(let i=0;i<2;i++){
  const u=-.845+i*.811
  q.box(u,1.702,-3.864,.762,1.087,.726,silver,M.METAL)
  q.front(u,1.941,-3.49,.691,.277,iron)
  for(let j=-1;j<=1;j++){
   q.box(u+.145*j,1.692,-3.461,.063,.346,.131,iron,M.METAL)
   q.ball(u+.145*j,1.852,-3.398,.049,0x32332e,M.METAL,.046,.042,6)
  }
  q.box(u,1.372,-3.49,.654,.032,.397,iron,M.METAL)
 }
 smallPrint(q,-1.037,.072,.576,.756,1.429,'TAIYAKI',dark,[0xffd764,0x422418],l)
 tracklights(q,0,-.931,2.72,2.518,3,l)
}

function pointed(f,l,u){
 // Upper lights here end in a Gothic point, unlike the two side ranges.
 const q=f.sub(u,.018),k=0x563c2d
 q.front(0,4.545,0,.89,1.052,0x526063,M.GLASS)
 for(let s of sides){
  q.box(.451*s,4.566,.033,.059,1.14,.107,k,M.PLANK)
  let last=[s*.447,5.062,.018]
  for(let i=1;i<=5;i++){
   const a=(i/5)*1.141
   const next=[s*(.451-.771*(1-cos(a))),5.062+.551*sin(a),.018]
   q.b.tri(q.p(0,5.034,0),q.p(last[0],last[1],0),q.p(next[0],next[1],0),0x576166,M.GLASS,[ -q.v,0,q.u ])
   q.beam(last,next,.052,.083,k,M.PLANK)
   last=next
  }
 }
 q.box(0,4.019,.044,.981,.068,.13,0x8e5f47,M.STONE)
 if(l)q.box(0,4.742,.032,.041,1.559,.076,k,M.PLANK)
}

function counters(q,l,west){
 const w=q.w
 const bg=west?0xe5d8c9:0xc86f48,accent=west?0x7e3919:0x481f21
 if(!l){q.front(0,1.517,0,w,2.761,0x49423b,M.GLASS);return}
 room(q,w+.135,3.008,6.107,bg,0x8e7765,0xc6b597)
 entry(q,-.817,0,1.059,2.846,dark,l,west?444:448,false)
 glazing(q,(w/2-.277)/2,w/2+.277,.31,2.865,2,dark,l)
 glazing(q,(-w/2-1.363)/2,w/2-1.363,.317,2.867,1,dark,l)
 let v=q.sub(.42,-2.968)
 counter(v,2.344,1.182,.767,accent,0xe4c8ab)
 tablet(v,-.493,.162,1.192,l)
 for(let j=0;j<3;j++){
  const u=-1.128+j*1.158
  ceilingLamp(q,u,2.978,-1.289,.279,.547,west?0xffdc93:0xfba85b)
  q.box(u,1.95,-5.983,1.044,.766,.101,0x352b23)
  q.front(u,1.962,-5.921,.974,.679,0xf0d4ae,M.GLOW)
  if(l===2)for(let i=0;i<7;i++)q.front(u,2.174-i*.077,-5.904,.727,.018,0x713426)
 }
 for(let i=0;i<5;i++){
  const r=west?.109:.158,u=.307+i*(west?.236:.32)
  v.pole(u-.605,.18,1.184,.076,r,west?ivory:0xc78843,M.PLANK,r*1.09,10)
  v.pole(u-.605,.18,1.257,.014,r,west?0x9b623e:0xd4af77,M.STUCCO,r,10)
 }
 smallPrint(q,.97,.072,.61,.808,1.527,west?'SIMMER':'MOMO',dark,[bg,accent],l)
}

function restaurants(f,w,l){
 const bays=openings(f,w,0,6.045,0xe6c99d,M.STUCCO,[[.26,w*.5-.193,.155,2.873,.377],[w*.5+.218,w-.359,.155,2.874,.316]])
 eaves(f,l,w/2,w,6.062,0xab6542)
 for(let i=0;i<6;i++)pointed(f,l,w*(i+.5)/6)
 for(let [j,q] of bays.entries()){
  const x=w*(j+.5)/2
  const name=j?'SIMMER & STEAMER':'URBAN MOMO'
  letters(f,x,3.376,.067,q.w+.016,j?.355:.458,name,j?0x622f1d:0x8c2519,j?'Sans':'Fraunces',749,j?2:3)
  counters(q,l,j===1)
 }
}

function relief(f,x,y,w,h,c,l){
 f.box(x,y,.023,w,h,.079,c,M.STONE,29)
 f.front(x,y,.069,w-.093,h-.084,tint(c,.838),M.STONE)
 if(!l)return
 f.front(x,y,.082,w-.13,h-.153,tint(c,1.063),M.STONE)
 for(let s of sides)f.box(x+s*(w/2-.048),y,.078,.043,h,.11,c,M.STONE)
 if(l===2){
  f.disk(x,y,.094,.122,.124,tint(c,.82),M.STONE,10)
  for(let i=0;i<6;i++)f.disk(x+.07*cos(i*pi/3),y+.07*sin(i*pi/3),.107,.05,.053,c,M.STONE,6)
 }
}

function valley(f,l,w){
 const [q]=openings(f,w,0,5.487,ivory,M.STUCCO,[[.366,w-.333,.156,2.853,.322]])
 eaves(f,l,w/2,w,5.552,0x995234)
 for(let i=0;i<7;i++)relief(f,(i+.5)*w/7,3.632,w/7-.046,.812,0xe9d8bd,l)
 course(f,w/2,4.142,.012,w,0xffe9cc,[[0,.107,.108],[.121,.101,.168]])
 letters(f,w/2,4.716,.079,3.195,.422,'O2 VALLEY',0xb48931,'Sans',570,5)
 shade(f,w/2,3.202,w-.192,0,.815,0x252b2b,l,'','Sans',0,.408,.181)
 f.box(w/2,2.739,.813,w-.184,.055,.056,silver,M.METAL)
 if(!l){q.front(0,1.5,0,q.w,2.726,0x55463d,M.GLASS);return}
 room(q,q.w+.11,2.98,5.814,0xb69b7a,0x756858,0xd5c8b8)
 entry(q,.746,0,1.067,2.793,iron,l,452,false)
 glazing(q,-.805,2.021,.41,2.809,2,iron,l)
 glazing(q,1.555,.553,.398,2.807,1,iron,l)
 counter(q.sub(-.363,-2.711),2.324,1.163,.649,0x8a4c2d,0xe4cfac)
 smallPrint(q,-.948,.056,.649,1.041,1.517,'BENTO',dark,[0xdbcb9c,0x413426],l)
 sign(q,-.038,2.311,.075,.5,.193,'OPEN',0xff4838,'Narrow',561,4,true)
 tablet(q,.336,-2.608,1.167,l)
 for(let x of [-.972,0,.972])ceilingLamp(q,x,2.907,-1.582,.317,.49)
 q.box(0,1.964,-5.714,2.573,.896,.136,dark,M.PLANK)
 q.front(0,1.963,-5.632,2.396,.791,0xf3d3a2,M.GLOW)
 sign(q,0,1.974,-5.624,1.666,.276,'O2 VALLEY',dark,'Sans',555,4)
}

export function westWing(b,r,l){
 const f=side(b,r)
 shell(b,[r[0],r[1],5.587,r[3],r[4]],l,cream,M.STUCCO,'S')
 valley(f,l,4.396)
 restaurants(f.sub(4.396,0),8.799,l)
 iceCream(f.sub(13.195,0),l,4.031)
 tea(f.sub(17.226,0),l,3.873)
 f.box(13.224,5.906,-9.992,15.729,.737,16.631,0xbea38b,M.TILE,31)
 f.box(21.389,2.93,-8.653,.586,5.938,17.043,0xc7aa86,M.STUCCO)
}

// 460–476. The little arched course crosses the middle range, flanked
// by the salmon gable and paired dark green balcony doors.
function cornice(q,w,l){
 if(!l)return
 for(let j=0;j<6;j++){
  let u=(j+.5)*w/6
  q.ring(u,3.172,.022,w/12-.06,.214,.051,0xd9c6a3,M.STONE,14)
 }
 q.box(w/2,3.472,.044,w,.078,.147,0xd4c49f,M.STONE)
 q.box(w/2,3.549,.042,w,.04,.099,0xe8d6b4,M.STONE)
}

function tech(q,l){
 const trim=0x514032
 if(!l){q.front(0,1.388,0,q.w,2.657,0x4b3e33,M.GLASS);return}
 room(q,q.w+.043,2.915,5.146,0xb2afa8,0x7b6e5b,0xccbdac)
 const w=q.w
 entry(q,1.014,.004,1.059,q.h,trim,l,476,false,2.226)
 glazing(q,-.58,2.126,.282,q.h,1,trim,l,0,2.207)
 q.box(-.609,.689,-.286,2.038,1.044,.396,0x373d45,M.METAL)
 q.front(-.609,1.013,-.068,1.892,.316,0x101821,M.METAL)
 sign(q,-.609,1.015,-.049,1.688,.212,'CaliPhonia',0xdce9f4,'Sans',748,3)
 sign(q,-.612,.688,-.058,1.693,.118,'COMPUTER  •  PHONE  •  REPAIR',0x79d7e0,'Narrow',562,4)
 const colors=[0x487c9f,0xc5835f,0xd4ccc3,0x625b6b,0x647487]
 for(let i=0;i<5;i++){
  const x=-1.157+.279*i
  q.box(x,1.24,-.294,.135,.043,.142,silver,M.CHROME)
  q.box(x,1.337,-.295,.093,.167,.021,iron,M.METAL)
  q.front(x,1.337,-.282,.082,.144,colors[i],M.GLOW)
  if(l===2)q.front(x,1.376,-.278,.063,.018,paper)
 }
 for(let row=0;row<4;row++){
  const y=.915+.364*row
  q.box(0,y,-4.948,w-.125,.04,.266,0x424449,M.METAL)
  for(let i=0;i<11;i++)q.box(-1.293+i*.25,y+.143,-4.937,.207,.231,.094,colors[(i+row*3)%5],M.STUCCO)
 }
 counter(q.sub(.126,-2.581),2.03,1.081,.722,0x3f464b,0xddd3c5,M.METAL)
 tablet(q,.561,-2.528,1.093,l)
 tracklights(q,0,-1.302,2.782,w-.5,3,l)
}

// Clothes hang from the rail by their shoulders. Give individual
// garments depth and a tapered hem, with separate sleeves and collar.
export function coat(q,x,y,z,h,col,l,dress=false,turn=0){
 const v=q.sub(x,z,turn,y)
 const a=dress?.324:.217,b=.179
 const pts=[[-a,-h],[a,-h],[b,-.17],[.049,-.048],[-.049,-.048],[-b,-.17]]
 function p(i,z){return v.p(pts[i][0],pts[i][1],z)}
 for(let j=0;j<6;j++){
  let k=(j+1)%6
  v.b.tri(p(j,.071),p(k,.071),v.p(0,-h*.498,.071),col,M.FABRIC)
  v.b.quad(p(j,-.049),p(k,-.049),p(k,.071),p(j,.071),tint(col,.857),M.FABRIC)
 }
 if(l<2)return
 for(let s of sides){
  v.beam([s*.16,-.16,.01],[s*(b+.069),-.513,.045],.081,.096,col,M.FABRIC)
  v.beam([s*.046,-.063,.084],[s*.089,-.164,.084],.039,.017,tint(col,1.132),M.FABRIC)
 }
 if(!dress)v.front(0,-h*.552,.074,.014,h*.852,tint(col,.734),M.FABRIC)
}

function tailor(q,l){
 const trim=0x60452e
 if(!l){q.front(0,1.388,0,q.w,2.657,0x434545,M.GLASS);return}
 room(q,q.w+.063,2.92,5.12,0xd2bd98,0x867568,0xcfc6b8)
 entry(q,.913,.021,1.017,2.629,trim,l,468,false,2.274)
 glazing(q,-.598,2.061,.35,2.63,1,trim,l,0,2.231)
 q.box(-.594,.294,-.002,2.069,.327,.091,0x7b6549,M.PLANK)
 q.box(-.594,2.389,.055,1.936,.327,.121,paper,M.STONE)
 sign(q,-.593,2.417,.123,1.85,.158,'ELITE CLEANERS',0x334343,'Fraunces',638,5)
 sign(q,-.593,2.302,.122,1.366,.073,'A N D   T A I L O R S',0x683336,'Sans',679,3)
 counter(q.sub(-.267,-1.876),2.194,1.087,.683,0x7c674e,0xe3ded5,M.PLANK)
 tablet(q,.407,-1.898,1.091,l)
 for(let s of sides){
  const x=s*1.126
  q.pipe([x,2.2,-4.73],[x,2.2,-.483],.019,silver,M.CHROME,.018,6)
  for(let i=0;i<10;i++){
   const z=i*-.344-.633
   coat(q,x,2.157,z,.903,[0xbfc9bf,0x8a9bad,0xddd4c6,0x644539,0x343c47][i%5],l,false,.293*s)
   if(l===2)q.ring(x,2.171,z,.034,.029,.007,silver,M.CHROME,7)
  }
 }
 q.box(-.305,1.337,-1.892,.511,.477,.289,paper,M.METAL)
 q.front(-.305,1.419,-1.735,.456,.173,0x385264,M.GLOW)
 q.box(0,2.886,-2.179,.089,.043,3.43,0xfff3d4,M.GLOW)
 smallPrint(q,-1.109,.028,.462,.541,1.254,'ALTERATIONS',trim,[0xf0e5df,0x814537],l)
}

function boutique(q,l){
 if(!l){q.front(0,1.531,0,q.w,2.781,0x524a42,M.GLASS);return}
 const w=q.w
 room(q,w+.075,2.957,5.187,0xeee0c4,0x956d4e,0xcdc1b4)
 entry(q,.219,-.179,1.048,2.701,dark,l,472,false,2.335)
 glazing(q,-1.024,1.456,.364,2.711,1,dark,l)
 glazing(q,1.263,.99,.374,2.728,1,dark,l)
 for(let s of sides)q.box(s*1.187,.265,-.293,1.012,.193,.682,0x976f4a,M.PLANK)
 for(let [x,c,h] of [[-1.273,0xdab776,1.305],[-.746,0x813636,1.086],[1.16,0x485452,1.341]]){
  q.pole(x,-.641,.369,1.456,.026,silver,M.CHROME)
  q.ball(x,1.512,-.622,.155,0xdab892,M.FABRIC,.206,.124,6)
  coat(q,x,1.773,-.569,h,c,l,true,.151*x)
 }
 q.pipe([-1.573,2.258,-4.386],[1.54,2.258,-4.386],.018,silver,M.CHROME)
 for(let i=0;i<9;i++)coat(q,-1.262+i*.313,2.221,-4.337,.922,[0x292d39,0x84674b,0xf3e3d2,0x7f3732][i%4],l,false,-.79)
 sign(q,-1.074,2.126,.05,.802,.273,'G V',paper,'Fraunces',612,6)
 tracklights(q,0,-1.824,2.809,w-.514,3,l)
}

function salon(q,l){
 if(!l){q.front(0,1.37,0,q.w,2.615,0x5b4f3d,M.GLASS);return}
 room(q,q.w+.083,2.965,5.403,0xdfc5a7,0x856849,0xd9d0c6)
 entry(q,-.115,0,1.05,q.h,dark,l,464,false,2.231)
 glazing(q,-1.107,.932,.262,q.h,1,dark,l,0,2.227)
 glazing(q,.98,1.153,.261,q.h,1,dark,l,0,2.228)
 q.front(.984,2.063,.042,.682,.264,0x17282d)
 sign(q,.984,2.071,.066,.625,.237,'OPEN',0xff4654,'Narrow',759,8,true)
 sign(q,-.11,2.454,.073,2.574,.179,'Beautiful Moon Salon',ivory,'Fraunces',550,3)
 for(let s of sides){
  let v=q.sub(s*.899,-2.915)
  v.pole(0,0,.162,.084,.307,silver,M.CHROME,.339,12)
  v.pole(0,0,.224,.39,.073,silver,M.CHROME,.067,7)
  v.box(0,.669,0,.551,.158,.529,0x433731,M.FABRIC)
  v.box(0,.95,-.232,.569,.517,.126,0x423833,M.FABRIC)
  for(let t of sides)v.box(t*.31,.915,.019,.062,.073,.453,iron,M.METAL)
  v.box(0,1.589,-2.357,.995,1.814,.083,0x8c725b,M.PLANK)
  v.front(0,1.597,-2.31,.883,1.647,0x91a3a2,M.GLASS)
  v.box(0,1.088,-2.103,1.393,.102,.442,0xf2dfcd,M.LIMESTONE)
  v.box(0,2.547,-2.248,.919,.066,.116,0xffe7b8,M.GLOW)
  if(l===2)for(let i=0;i<9;i++)v.pole(-.547+i*.116,-1.985,1.141,.168+(i%4)*.023,.032,[0x8f7563,0xdbdbd1,0x667d60][i%3],0,.026,7)
 }
}

function eyewear(q,l){
 if(!l){q.front(0,1.357,0,q.w,2.682,0x4c4439,M.GLASS);return}
 room(q,q.w+.075,2.937,5.103,0xe3d9c7,0x9f9488,0xd1c6b9)
 entry(q,-.061,-.021,1.065,q.h,dark,l,460,false,2.238)
 for(let s of sides){
  const x=s*1.081
  glazing(q,x,1.052,.25,q.h,1,dark,l,0,2.233)
  sign(q,x,2.071,.082,1.041,.136,'Site for Sore Eyes',paper,'Sans',699,1)
  q.box(x,.478,-.42,.969,.596,.615,0x875c40,M.PLANK)
  q.box(x,1.273,-.635,.947,1.112,.092,0xebe9de,M.STUCCO)
  for(let i=0;i<5;i++){
   let y=.859+i*.19
   q.box(x,y,-.455,.93,.026,.261,silver,M.METAL)
   if(l===2)for(let j=0;j<4;j++)spectacles(q,x-.313+j*.207,y+.049,-.348,(i+j)%2?dark:0x7f3d31)
  }
  displayCase(q,x,-2.931,.639,1.104,2.127,.16,l)
 }
 sign(q,0,2.436,.073,1.026,.187,'460',paper,'Sans',562,9)
 tracklights(q,0,-1.361,2.754,2.976,4,l)
}

export function eastWing(b,r,l){
 const f=side(b,r)
 shell(b,[r[0],r[1],5.603,r[3],r[4]],l,cream,M.STUCCO,'S')
 const col=0xe6dbba,salmon=0x9b553b,green=0x39504a
 const [a,t,stair,u,v,o]=openings(f,21.95,0,3.021,cream,M.STUCCO,[
  [.638,3.917,.159,2.648,.268],
  [5.129,8.673,.159,2.706,.316],
  [8.912,9.987,.159,2.704,.429],
  [10.374,13.626,.161,2.641,.276],
  [14.303,17.465,.156,2.68,.312],
  [18.214,21.443,.156,2.701,.351]
 ])
 tech(a,l)
 boutique(t,l)
 door(stair,0,0,1.04,2.711,bronze,l,'470',false,23,true,.473)
 tailor(u,l)
 salon(v,l)
 eyewear(o,l)
 wall(f,0,4.601,3.001,6.138,0xebdfd0)
 wall(f,4.601,13.949,3.001,6.214,col)
 wall(f,13.949,21.95,3.001,5.951,cream)
 gable(f,4.6,6.127,7.095,0xebdfd0,l)
 for(let u of [1.531,2.997])casement(f,u,3.471,5.331,1.024,salmon,l,true)
 ironJuliet(f,2.281,3.222,3.461,l)
 f.box(2.284,3.158,.179,3.063,.303,.431,0xd3bda2,M.STONE,29)
 sign(f,2.262,2.895,.08,1.841,.216,'CaliPhonia',0x403838,'Sans',664,2)
 cornice(f.sub(4.606,0),9.345,l)
 for(let i=0;i<6;i++)casement(f,5.494+i*1.446,4.046,5.566,.857,0x7b5138,l)
 eaves(f,l,9.29,9.386,6.117,0x966048)
 for(let x of [15.951,19.847]){
  casement(f,x,3.589,5.49,1.13,green,l,true)
  ironJuliet(f,x,2.641,3.582,l)
 }
 eaves(f,l,17.953,8.027,5.937,0x9a5a37)
 f.box(10.983,5.957,-8.42,21.744,.613,13.963,0xb79072,M.TILE)
 if(l){
  for(let x of [4.6,8.779,13.898,17.819,21.681]){
   barnLamp(f,x,3.281,.043,l)
   f.box(x,2.921,.043,.149,.231,.19,0x48423b,M.METAL)
  }
 }
}
