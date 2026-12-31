// Concessions to the right of the lobby. The popcorn kettle sits above
// the break in the counter with an angled light box on either side.
import {M,pi,TAU,sin,cos,tint,rng} from './palette.js'
import {glass} from './display.js'
import {pic,textFit,sign} from './atlas.js'
import {oak,walnut,gild,ebony,cream,glow,bronze,honey} from './uniTheatreWalkDecor.js'
import {calendar} from './uniTheatreWalkPrints.js'
import {candy,posts,queue} from './uniTheatreWalkPlan.js'

const trim=0xddb680,panel=0xc8a173,stone=0x966339,metal=M.METAL,silver=0xc4b5a2
const wood=M.PLANK,black=0x2d2223,sides=[-1,1],paper=0xfff8e5

function pole(f,l){
 f.pole(0,0,.005,.036,.136,bronze,metal,.127,12)
 f.pole(0,0,.036,.052,.122,gild,metal,.034,12)
 f.pole(0,0,.071,.829,.026,bronze,metal,.021,9)
 f.pole(0,0,.851,.089,.051,gild,metal,.045,10)
 if(l){
  f.pole(0,0,.92,.02,.052,bronze,metal,.052,11)
  f.pole(0,0,.944,.014,.041,cream,metal,.041,10)
 }
}
export function rope(f,l,x,z,X,Z,c=0x261f26){
 const p=t=>[x+(X-x)*t,.831-.294*4*t*(1-t),z+(Z-z)*t]
 const n=l===2?12:5
 for(let i=0;i<n;i++)f.pipe(p(i/n),p((i+1)/n),.018,c,M.FABRIC,.018,6,false)
 if(l===2)for(let i of [0,1])f.pipe(p(i),p(i?.966:.034),.021,gild,metal,.02,7)
}
export function barrier(f,l,x,z,X,Z){
 for(let a of [[x,z],[X,Z]])pole(f.sub(...a),l)
 rope(f,l,x,z,X,Z,0x832a2c)
}
function stanchions(f,l){
 for(let [i,d]of posts.entries()){
  pole(f.sub(queue,-d),l)
  if(i)rope(f,l,queue,-posts[i-1],queue,-d)
 }
 rope(f,l,queue,-posts[0],candy.edge,-posts[0])
 const a=f.sub(queue,-posts[0])
 a.pole(0,0,.958,.269,.01,bronze,metal,.011,6)
 a.box(0,1.179,0,.235,.316,.028,gild,metal)
 a.front(0,1.174,.017,.203,.297,paper,M.SIGN,calendar())
}

function cup(f,l,x,z,y,r,h,tone,stack=0){
 f.pole(x,z,y,h,r*.746,paper,metal,r,10)
 if(!l)return
 for(let j=0;j<stack;j++){
  const t=y+h+j*.014
  f.pole(x,z,t-.004,.018,r-.002,tint(paper,.96),metal,r,10,false)
  if(l===2)f.pole(x,z,t,.004,r+.003,tone,metal,r+.003,10,false)
 }
 if(l===2)for(let j=0;j<6;j++){
  const a=j*TAU/6
  const p=(t,u)=>f.p(x+cos(a+u)*r*(t*.254+.752),y+h*t,z+sin(a+u)*r*(t*.254+.752))
  // Two quadrilaterals per stripe follow the taper.
  for(let k of [-1,0])f.b.quad(p(.068,k*.158),p(.925,k*.158),p(.925,(k+1)*.158),p(.068,(k+1)*.158),tone,metal)
 }
 f.pole(x,z,y+h+stack*.014-.012,.017,r+.003,paper,metal,r+.003,11,false)
 f.pole(x,z,y+h+stack*.014-.016,.009,r-.004,0x997446,metal,r-.004,11)
}

// A heaped surface beneath the individual pieces keeps the yellow
// light from floating the kernels clear of the tray.
function kernels(q,l){
 const R=rng(2211925)
 const H=(x,z)=>.138+.031*sin(9*x+2*z)+.021*cos(10*z)-.049*(x*x+.17)
 const p=(x,z)=>q.p(x,H(x,z),z)
 const colors=[0xffcf68,0xffeba3,0xf5bc68,0xf7dc99,0xffdf79]
 for(let j=0;j<10;j++)for(let i=0;i<5;i++){
  const x=(j-5)*.103,z=-.023-.131*i
  q.b.quad(p(x,z),p(x+.103,z),p(x+.103,z-.131),p(x,z-.131),R.pick(colors),M.MATTE)
 }
 for(let i=0;i<10;i++){
  const x=(i-5)*.103,z=-.023
  q.b.quad(q.p(x,.041,z),q.p(x+.103,.041,z),p(x+.103,z),p(x,z),R.pick(colors),M.MATTE)
 }
 for(let s of sides)for(let i=0;i<5;i++){
  const x=.515*s,z=-.023-.131*i
  q.b.quad(q.p(x,.041,z),p(x,z),p(x,z-.131),q.p(x,.041,z-.131),R.pick(colors),M.MATTE)
 }
 for(let i=0;i<(l===2?176:42);i++){
  const x=R.b(-.472,.47),z=i<78?R.b(-.137,-.044):R.b(-.629,-.075)
  const y=H(x,z),r=R.b(.018,.031)
  // A toasted centre and the folded white lip of an opened kernel.
  const p=(u,v,w)=>q.p(x+u*r,y+v*r,z+w*r)
  const a=p(-1,-.2,0),b=p(-.751,.7,-.391),c=p(.2,.439,-.1),d=p(.615,1,0)
  const e=p(1,-.45,.2),t=p(.14,.39,.877),v=p(.32,.1,-.79)
  const tone=R.pick(colors)
  q.b.quad(a,t,c,b,tone,M.MATTE)
  q.b.quad(t,e,d,c,i%2?tone:0xffebb8,M.MATTE)
  q.b.tri(v,b,c,0xffefa3,M.MATTE)
  q.b.tri(c,d,v,i%4?tone:0xb65b26,M.MATTE)
  q.b.tri(v,d,e,tone,M.MATTE)
  q.b.tri(a,b,v,0xffefc5,M.MATTE)
 }
}

function flowers(q,l){
 // The little green vase beside the stack of calendars.
 q.pole(0,0,0,.127,.073,0x385e4e,metal,.085,9)
 q.pole(0,0,.127,.037,.087,0x49716a,metal,.069,10)
 q.pole(0,0,.162,.022,.076,0x547965,metal,.072,10)
 const R=rng(2123)
 for(let i=0;i<11;i++){
  const t=i*2.399,x=.12*sin(t),z=.133*cos(t),y=R.b(.264,.343)
  q.pipe([x*.28,.147,z*.28],[x,y,z],.005,0x385c34,M.MATTE,.005,4,false)
  const a=q.sub(x,z,t,0)
  for(let s of sides){
   a.b.tri(a.p(0,y-.012,0),a.p(.067*s,y-.01,.046),a.p(.031*s,y-.073,.034),0x517044,M.MATTE)
   a.b.tri(a.p(0,y-.012,0),a.p(.031*s,y-.073,.034),a.p(0,y-.091,-.041),0x4c6938,M.MATTE)
  }
  const c=[0x8e454b,0xd7714f,0xf8cca4,0xc73f4f,0xdf9684][i%5]
  if(l===2){
   for(let j=0;j<7;j++){
    const t=TAU*j/7
    const p=(r,dy,u)=>a.p(r*cos(u),y+dy,r*sin(u))
    const edge=p(.034,.021,t-.24)
    a.b.quad(edge,p(.042,.011,t),p(.039,.017,t+.39),p(.013,-.011,t),tint(c,1.087),M.MATTE)
    a.b.tri(edge,p(.003,-.041,0),p(.042,.011,t),c,M.MATTE)
   }
  }
  a.ball(0,y,0,.022,c,M.MATTE,.024,.027,4)
  a.pole(0,0,y+.019,.008,.01,0xfac24a,M.MATTE,.01,4)
 }
}
function fare(){
 return pic('221 refreshments',253,173,(g,w,h)=>{
  const c='#582e22'
  g.fillStyle='#fff2da';g.fillRect(0,0,w,h)
  g.lineWidth=1.2;g.strokeStyle=c;g.strokeRect(6,6,w-12,h-12)
  textFit(g,'REFRESHMENTS',126,32,193,19,'Narrow',720,c,11)
  g.fillStyle=c;g.fillRect(17,53,218,1.7)
  for(let [j,k]of ['SMALL','LARGE'].entries())textFit(g,k,143+j*63,72,51,11,'Narrow',720,c,2)
  for(let [j,k]of ['Popcorn','Soft drinks'].entries()){
   textFit(g,k,64,104+j*36,86,15,'Serif',650,c)
   for(let i=0;i<2;i++)textFit(g,i?'$3':'$1',143+i*63,104+j*36,51,21,'Narrow',710,c)
  }
 })
}

function popcorn(f,l){
 const w=1.108,depth=.718,h=.698,r=w/2
 f.box(0,.608,-.351,w+.052,1.073,.744,panel,wood)
 f.box(0,.596,.024,w-.063,.866,.042,stone,wood,61)
 f.box(0,.597,.047,w-.154,.788,.015,trim,wood,61)
 f.box(0,1.164,-.351,w+.11,.081,.82,stone,wood)
 f.box(0,1.207,-.351,w+.068,.025,.794,honey,wood)
 const q=f.sub(0,.003,0,1.219)
 q.box(0,.022,-.351,w+.031,.036,.729,gild,metal)
 q.box(0,h-.063,-.351,w,.126,depth,silver,metal)
 q.box(0,h-.142,-.351,w-.072,.025,depth-.059,glow,M.GLOW)
 for(let s of sides){
  for(let z of [0,-.692])q.box(s*(r-.021),h*.5,z,.042,h,.042,silver,metal)
  glass(q.sub(s*r,-depth/2,-s*pi/2),0,depth-.044,.027,h-.116,0,.162)
 }
 glass(q,0,w-.035,.022,h-.128,0,.174)
 if(!l)return
 q.front(0,h-.067,.016,w-.092,.101,0x713d24,metal)
 sign(q,0,h-.068,.022,.696,.062,'P O P C O R N',cream,'Narrow',630,6)
 // A suspended copper kettle and hinged lid, a perforated scoop at left.
 const b=q.sub(-.076,-.404)
 b.pole(0,0,.398,.173,.024,black,metal,.029,8)
 b.pole(0,0,.248,.113,.184,0xb2773b,metal,.217,15)
 b.pole(0,0,.36,.019,.218,silver,metal,.222,15)
 b.pole(0,0,.382,.051,.215,gild,metal,.089,15)
 b.pole(0,0,.429,.024,.061,black,metal,.068,9)
 for(let s of sides)b.pipe([s*.209,.282,0],[s*.222,.578,0],.013,bronze,metal,.011,6)
 const a=q.sub(.345,-.359,.478)
 a.beam([0,.203,.006],[0,.353,-.137],.025,.157,silver,metal)
 a.pipe([0,.198,.006],[0,.103,.181],.013,0xad4131,metal,.019,8)
 if(l===2){
  for(let k=0;k<3;k++)for(let j=0;j<4;j++)a.disk(-.051+j*.032,.232+k*.04,-.006-k*.039,.007,.009,0x483c36,metal,6)
  for(let j=0;j<4;j++)q.pole(-.491,j*-.145-.167,.197,.385,.007,silver,metal,.007,6)
 }
 kernels(q,l)
 for(let j=0;j<6;j++)cup(q,l,-.444+j*.178,-.279,h,.073,.104+j%3*.022,j%3?0xb42c29:0x436a88,j%3)
}
const candies=[
 ['M&M’s','#5b291c','#ffffe9'],['REESE’S','#f86b21','#fbe249'],['SNICKERS','#48242a','#ffefe7'],
 ['M&M’s','#efaf38','#54271d'],['MINTS','#436f62','#ffffd9'],['MILK CHOCOLATE','#73342d','#fffce2'],
 ['CARAMELS','#e8bb67','#8b4022'],['RAISINS','#6f3853','#fffddd'],['PEANUTS','#b44931','#ffde86']
]
function wrapper(i){
 const [name,bg,ink]=candies[i]
 return pic('221 sweets '+i,116,46,g=>{
  g.fillStyle=bg;g.fillRect(0,0,116,46)
  if(i===2){
   g.fillStyle='#9e372e';g.fillRect(17,7,82,32)
   g.fillStyle='#f5f3d9';g.fillRect(20,10,76,26)
  }else if(i===1){
   for(let x of [37,61,82]){
    g.fillStyle='#c96026';g.beginPath();g.arc(x,24,16,0,TAU);g.fill()
   }
  }else if(i===0||i===3){
   for(let j=0;j<12;j++){
    g.fillStyle=['#c8322c','#f9c34c','#ed8336','#498ec2','#349548'][j%5]
    g.beginPath();g.arc(19+15*(j%6),5+36*Math.floor(j/6),4.5,0,TAU);g.fill()
   }
  }else{
   g.strokeStyle=ink;g.lineWidth=1.3
   g.strokeRect(13,5,89,36)
   for(let j of [10,36]){
    g.fillStyle=ink;g.fillRect(27,j,61,1)
   }
  }
  for(let x of [1,3,6,8,107,110,112,114]){
   g.fillStyle='#ffe9d76a';g.fillRect(x,0,1,46)
  }
  textFit(g,name,58,23,i===2?69:83,i<4?23:18,'Narrow',710,i===2?'#293673':ink,2)
 })
}
function casework(q,l,lit,near){
 q.box(0,.192,-.344,1.362,.205,.721,panel,wood)
 q.box(0,.925,-.344,1.366,.11,.721,honey,wood)
 for(let s of sides)q.box(s*.642,.575,-.344,.112,.701,.718,trim,wood)
 if(!lit){
  q.box(0,.569,-.346,1.154,.596,.728,stone,wood)
  q.box(0,.581,.022,1.11,.529,.029,panel,wood,61)
  if(l)for(let s of sides){
   q.box(s*.529,.58,.037,.019,.489,.023,trim,wood)
   q.box(0,.58+s*.242,.037,1.077,.02,.023,trim,wood)
  }
  return
 }
 const p=(x,y,v=0)=>q.p(x,y,.033-.527*(y-.247)+v)
 q.b.quad(p(-.614,.233),p(.614,.233),p(.614,.913),p(-.614,.913),0xe0c08c,M.FABRIC)
 q.box(0,.574,-.458,1.22,.653,.204,stone,wood)
 q.box(0,.849,-.089,1.17,.023,.073,glow,M.GLOW)
 const R=rng(near?734:221)
 const packs=near?[[0,1,3,4,2],[6,5,7,8],[1,3,2,5,0]]:[[8,5,2,0],[7,3,0,1,6],[5,7,4,8]]
 for(let [j,row]of packs.entries())for(let [i,k] of row.entries()){
  const x=1.113*((i+.5)/row.length-.5),y=.384+j*.176+R.b(-.009,.009)
  const w=R.b(.363,.449)/row.length,h=(k<4?.055:.041)*R.b(.87,1.091)
  const d=R.b(.019,.034),a=R.b(-.073,.073)
  const t=(u,v,z)=>p(x+u*cos(a)-v*sin(a),y+u*sin(a)+v*cos(a),z)
  const A=t(-w,-h,d),B=t(w,-h,d),C=t(w,h,d),D=t(-w,h,d)
  const c=parseInt(candies[k][1].slice(1),16)
  q.b.quad(t(-w,-h,0),t(w,-h,0),B,A,c,M.FABRIC)
  q.b.quad(t(w,h,0),t(-w,h,0),D,C,tint(c,.874),M.FABRIC)
  q.b.quad(t(w,-h,0),t(w,h,0),C,B,c,M.FABRIC)
  q.b.quad(t(-w,h,0),t(-w,-h,0),A,D,c,M.FABRIC)
  if(l)q.b.quad(A,B,C,D,0xffead2,M.POSTER,null,wrapper(k))
  else q.b.quad(A,B,C,D,c,M.FABRIC)
  if(l===2){
   const u=w*.354,v=h+.025
   q.b.quad(t(-u,-v-.015,.009),t(u,-v-.015,.009),t(u,-v+.015,.009),t(-u,-v+.015,.009),0xfff4ce,M.MATTE)
   q.b.quad(t(-u*.75,-v-.002,.011),t(u*.75,-v-.002,.011),t(u*.75,-v+.002,.011),t(-u*.75,-v+.002,.011),0x583c31,M.MATTE)
  }
 }
 glass(q,0,1.17,.29,.867,.068,.124)
 for(let s of sides)q.box(s*.601,.575,.047,.035,.604,.039,bronze,metal)
 q.box(0,.281,.044,1.219,.029,.054,gild,metal)
}
function sale(q,l){
 q.box(0,.026,0,.258,.035,.139,black,metal)
 q.pole(0,0,.028,.092,.012,ebony,metal,.013,7)
 q.box(0,.15,0,.236,.145,.03,black,metal)
 q.front(0,.148,.017,.215,.122,0x191c1f,metal)
 q.front(0,.148,.019,.171,.013,0x383538,metal)
 if(l===2)sign(q,0,.152,.022,.177,.026,'Stanford Theatre',paper,'Serif',430,1)
 if(l===2){
  q.box(.27,.047,0,.132,.083,.16,ebony,metal)
  q.box(.27,.087,0,.099,.026,.04,cream,M.MATTE)
  q.box(-.268,.049,-.076,.173,.106,.137,black,metal)
  for(let i=0;i<5;i++)q.box(-.269,.112-i*.007,-.068+i*.022,.149,.003,.119,paper,M.MATTE,17)
 }
}
export function refreshments(f,l){
 stanchions(f,l)
 const q=f.sub(candy.edge+.031,-candy.pop,pi/2),w=candy.far-candy.near
 q.box(0,.086,-.337,w,.172,.663,ebony,wood)
 q.box(0,.979,-.347,w,.112,.779,stone,wood)
 q.box(0,.986,.043,w,.028,.036,trim,wood)
 q.box(0,.116,.014,w,.016,.039,trim,wood)
 q.box(0,1.039,-.348,w+.026,.021,.804,tint(trim,1.169),wood)
 for(let d of candy.dress)casework(q.sub(candy.pop-d,0),l,Math.abs(d-candy.pop)<2,d<candy.pop)
 for(let s of sides){
  for(let x of [.603,2.034,3.508])q.box(x*s,.56,-.337,.188,.821,.718,trim,wood)
  const r=q.sub(s*3.981,0)
  r.box(0,.556,-.332,.953,.827,.7,trim,wood)
  for(let i=-1;i<=1;i++)for(let y of [.37,.737]){
   r.box(i*.283,y,.024,.248,.317,.027,stone,wood)
   r.box(i*.283,y,.04,.209,.263,.026,honey,wood)
  }
  r.box(s*.399,.569,-.959,.172,.857,1.282,honey,wood)
  r.box(s*.391,1.006,-.969,.215,.075,1.391,stone,wood)
  if(l)sale(q.sub(s*1.287,-.274,0,1.052),l)
 }
 popcorn(q,l)
 if(!l)return
 // Stacks of cups, dispensers, napkins and the small house calendar.
 for(let j=0;j<3;j++){
  cup(q,l,-2.398-j*.156,-.529,1.05,.069,.124,j===0?0xad2c3a:0x235999,9-j*2)
  cup(q,l,2.267+j*.14,-.518,1.05,.059,.136,j===2?0x306189:0xb13a40,8+j)
 }
 for(let i=0;i<4;i++){
  const x=2.921+i*.21
  q.box(x,1.142,-.39,.182,.181,.239,i%2?black:0x68442f,metal)
  q.box(x,1.246,-.385,.147,.033,.158,cream,M.FABRIC)
 }
 q.box(3.973,1.178,-.324,.184,.257,.038,cream,M.MATTE)
 q.front(3.973,1.18,-.301,.18,.241,paper,M.SIGN,calendar())
 q.box(4.192,1.091,-.196,.239,.079,.236,cream,M.MATTE)
 q.flat(4.192,1.136,-.196,.194,.219,paper,M.SIGN,calendar())
 flowers(q.sub(3.507,-.157,0,1.05),l)
 const menu=q.sub(2.833,-.138,-.171)
 menu.box(0,1.218,0,.388,.259,.021,bronze,metal)
 menu.box(0,1.067,0,.286,.028,.109,walnut,wood)
 menu.front(0,1.219,.013,.368,.248,0xfff8e9,M.SIGN,fare())
 q.pole(3.688,-.211,1.05,.189,.044,0x77968c,metal,.046,8)
 q.pole(3.688,-.211,1.241,.039,.017,paper,metal,.017,7)
 q.box(3.665,1.287,-.211,.077,.016,.021,paper,metal)
 // Low drinks station behind the staff.
 q.box(-3.316,.472,-1.631,1.936,.942,.451,stone,wood,31)
 q.box(-3.316,1.086,-1.671,1.226,.129,.407,silver,metal)
 q.box(-3.316,1.413,-1.831,1.146,.67,.104,black,metal)
 q.box(-3.316,1.729,-1.725,1.177,.204,.317,0x694532,metal)
 for(let j=0;j<5;j++){
  const x=-3.713+j*.201
  q.front(x,1.724,-1.558,.129,.107,[0xad3a31,0x326956,0xe3893f,0xa54d44,0x4d737a][j],metal)
  q.box(x,1.579,-1.615,.036,.094,.048,silver,metal)
  q.box(x,1.48,-1.701,.029,.242,.034,black,metal)
 }
}
