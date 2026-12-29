// The smaller retail spaces within Birge Clark's former hardware building.
// Bryant at right angles to University. The frame looks onto Bryant, with
// local +X toward Centennial Walk and +Z out toward the sidewalk.
import {lantern} from './laneDetails.js'
import {Frame,segment} from './mesh.js'
import {pi,TAU,cos,sin,rng,tint,round,abs,max,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,silver,paper,course,pane,archBand,tiles} from './millwork.js'
import {glazing,glass,entry,room,counter,tracklights,tablet} from './display.js'
import {bush,pots} from './garden.js'
const white=0xede8df,clay=0xa9664c,ivory=0xf0e7d3,frame=0x272728,oxblood=0x64192a
export const front=b=>new Frame(b,159.79,54.95,-pi/2)
const yiaya=()=>pic('yiaya',226,104,(g,w,h)=>{
 g.fillStyle='#faf6e8';g.fillRect(0,0,w,h)
 g.strokeStyle='#9fbaa6';g.lineWidth=4;g.strokeRect(3,3,w-6,h-6)
 textFit(g,'Yiaya',113,38,161,56,'Fraunces',610,'#928565',-5)
 textFit(g,'Greek Yogurt',113,82,137,18,'Sans',520,'#81745b',1)
})
const alegio=()=>pic('alegio',226,104,(g,w,h)=>{
 g.fillStyle='#ab1330';g.fillRect(0,0,w,h)
 g.strokeStyle='#d8af72';g.lineWidth=2;g.strokeRect(4,4,w-8,h-8)
 for(let v of [-1,1]){
  g.beginPath();g.ellipse(35+v*7,50,9,23,v*.344,0,TAU);g.stroke()
  g.beginPath();g.ellipse(35+v*7,50,4,23,v*.344,0,TAU);g.stroke()
 }
 textFit(g,'Alegio',133,45,130,52,'Fraunces',490,'#edcc94',1)
 textFit(g,'CHOCOLATÉ',137,78,111,11,'Sans',590,'#f4d299',12)
})
const xanh=()=>pic('xanh',224,91,(g,w,h)=>{
 g.fillStyle='#f2f3eb';g.fillRect(0,0,w,h)
 textFit(g,'XANH',112,35,165,41,'Sans',530,'#587c71',13)
 textFit(g,'NAIL SPA',112,69,124,13,'Sans',650,'#555448',13)
})
const bracket=()=>pic('scrolled wall iron',240,68,(g,w,h)=>{
 g.strokeStyle='#fff';g.lineWidth=7
 const C=(x,y,a,b,c,d,e,f)=>{g.beginPath();g.moveTo(x,y);g.bezierCurveTo(a,b,c,d,e,f);g.stroke()}
 C(8,60,32,16,52,16,80,40);C(80,40,101,61,63,70,69,44)
 C(75,60,82,-25,134,-5,111,20)
 C(111,20,94,34,93,5,100,13)
 C(234,60,166,54,134,-19,115,50)
 C(147,60,165,28,192,51,178,57)
 C(11,50,5,9,34,1,30,20)
 g.beginPath();g.moveTo(3,59);g.lineTo(235,59);g.stroke()
 g.fillStyle='#fff';g.beginPath();g.arc(230,56,9,0,TAU);g.fill()
})
function hanging(q,x,art,l){
 const f=q.sub(x,.531,-pi/2,3.426)
 f.box(-.511,.033,0,.065,.392,.113,iron,M.METAL)
 f.box(0,0,0,1.116,.044,.046,iron,M.METAL)
 if(l)f.front(0,.129,0,1.112,.314,iron,M.SIGN,bracket())
 f.box(.027,-.318,0,.827,.394,.046,iron,M.METAL)
 for(let s of [-1,1]){
  f.pole(.027+s*.315,0,-.157,.167,.01,iron,M.METAL,.011,5)
  f.sub(.027,.024*s,s>0?0:pi).front(0,-.319,0,.826,.394,0xffffff,M.SIGN,art)
 }
}
function arch(q,x,y,w,h,l){
 const top=y+h-w*.5
 q.arch(x,y,.031,w+.186,h+.088,0xcac3b7,M.STUCCO,l?24:11)
 q.arch(x,y,.043,w,h,0x454342,M.GLASS,l?24:11)
 if(!l)return
 q.ring(x,top,.059,w*.5,w*.5,.033,iron,M.METAL,17)
 pane(q,x,w,y,top,w>.88?3:2,iron,M.WINDOW,l,.056,(top+y)*.5,.029)
 if(l===2){
  for(let i=1;i<6;i++)q.beam([x,top,.086],[x+cos(pi*i/6)*w*.5,top+sin(pi*i/6)*w*.5,.086],.02,.026,iron,M.METAL)
  q.ring(x,top,.105,w*.197,w*.197,.018,iron,M.METAL,12)
 }
}
function balcony(q,l){
 course(q,0,4.023,0,3.269,white,[[0,.118,.18],[.084,.093,.284,1.03],[.151,.053,.414],[.227,.103,.479]])
 const L=3.096
 q.box(0,4.918,.425,L,.051,.069,iron,M.METAL)
 q.box(0,4.362,.425,L,.034,.035,iron,M.METAL)
 if(!l)return
 for(let s of [-1,1]){
  q.box(s*L*.499,4.92,.241,.049,.041,.472,iron,M.METAL)
  q.pole(s*L*.499,.429,4.218,.791,.033,iron,M.METAL,.028,6)
 }
 for(let j=-4;j<=4;j++){
  let x=j*.342
  q.box(x-.167,4.638,.427,.023,.584,.024,iron,M.METAL)
  if(l===2){
   for(let d of [-.118,.119])q.ring(x,4.638+d,.431,.095,.105,.016,iron,M.METAL,11,0,TAU)
   q.ball(x,4.64,.435,.052,iron,M.METAL,.043,.041,5)
  }
 }
}
function attic(f,l){
 // At the south end five punched windows sit above an arched apron.
 f.box(0,4.991,-.095,16.657,3.452,.19,white,M.STUCCO,31)
 const s=f.sub(-3.951,.018)
 s.box(0,4.967,.029,6.396,1.654,.116,ivory,M.STUCCO)
 course(s,0,5.817,.081,6.726,white,[[0,.135,.108],[.106,.086,.226],[.192,.056,.277]])
 course(s,0,4.065,.049,6.641,white,[[0,.072,.114],[.073,.073,.193],[.121,.025,.236]])
 for(let i=-2;i<=2;i++){
  const x=i*1.272
  pane(s,x,1.018,4.248,5.687,2,frame,M.WINDOW,l,.116,5.21,.039)
  if(l){
   s.box(x,4.73,.155,1.035,.036,.079,iron,M.METAL)
   archBand(s,x,3.81,.147,1.009,.238,.072,ivory,M.STUCCO,l,12)
  }
 }
 for(let j=-3;j<=2;j++){
  const x=(j+.5)*1.272
  s.box(x,4.929,.153,.151,1.564,.162,white,M.STUCCO)
  if(l)s.box(x,5.614,.196,.177,.237,.214,ivory,M.STONE)
 }
 const n=f.sub(3.942,.021)
 for(let i=-1;i<=1;i++)arch(n,i*.856,4.21,.551,1.821,l)
 for(let s of [-1,1])arch(n,s*2.598,4.291,1.211,1.841,l)
 balcony(n,l)
 course(f,0,6.485,0,16.656,ivory,[[-.164,.051,.086,.94],[-.089,.064,.136],[.012,.111,.208],[.103,.056,.315]])
 for(let [x,w] of [[-4.143,8.067],[4.148,8.037]])tiles(f,x,6.71,-5.288,w,5.629,1.577,clay,l)
 for(let x of [-8.252,.05,8.243]){
  f.beam([x,6.803,.366],[x,8.465,-5.271],.196,.306,white,M.STUCCO)
  f.beam([x,8.465,-5.271],[x,7.267,-9.493],.196,.306,white,M.STUCCO)
 }
 f.b.quad(f.p(-8.328,7.123,-9.543),f.p(8.328,7.123,-9.543),f.p(8.328,8.262,-5.255),f.p(-8.328,8.262,-5.255),0x76594b,M.ROOF)
 f.pipe([-8.3,8.291,-5.282],[8.3,8.291,-5.282],.097,clay,M.TILE,.097,9)
 for(let s of [-1,1]){
  f.pipe([s*8.243,.208,.131],[s*8.243,6.299,.131],.042,0x574b40,M.METAL)
  f.pipe([s*8.243,6.299,.131],[s*8.147,6.651,.339],.043,0x574b40,M.METAL)
 }
 if(l===2)for(let j=0;j<42;j++)f.box((j-20.5)*.379,6.598,.159,.064,.107,.322,0xab8264,M.PLANK)
}

// Bands of diamond-set green tile remain below both display windows.
function bulk(f,w,l){
 f.box(0,.398,-.079,w,.576,.152,0x385858,M.STONE)
 f.box(0,.689,-.033,w+.018,.052,.194,0x754637,M.TILE)
 if(!l)return
 const colors=[0x5c8776,0x739387,0x354958,0x823e32,0xdab377]
 let n=max(1,round(w/.156))
 for(let j=0;j<3;j++)for(let i=0;i<n;i++){
  let x=w*((i+.5)/n-.5),y=.25+j*.164
  f.front(x,y,.008,w/n-.007,.157,colors[(i+j*2)%3],M.STUCCO)
  if(l===2){
   const d=.073,k=(i+3*j)%2
   f.b.quad(f.p(x-d,y,.014),f.p(x,y-d,.014),f.p(x+d,y,.014),f.p(x,y+d,.014),colors[2+k],M.TILE)
   if(j===1&&!k)f.disk(x,y,.018,.034,.035,0xe0bc81,M.METAL,7)
  }
 }
}
function caseGlass(q,w,l){
 bulk(q,w,l)
 glass(q,0,w,.708,3.279,-.028,.39)
 q.box(0,3.22,-.019,w,.061,.064,frame,M.METAL)
}
function display(f,w,d,l){
 const left=d===1?1.672:-w/2,right=d===1?w/2:-1.672
 caseGlass(f.sub((left+right)/2,0),right-left,l)
 const a=segment(f.b,...(d===1?[1.253,-1.137,1.672,0]:[-1.672,0,-1.253,-1.137]))
 caseGlass(f.sub(a.x,a.z,a.a),a.len,l)
 f.box(d*1.29,1.646,-1.121,.093,3.26,.096,iron,M.METAL)
 f.box(d*1.671,1.987,-.034,.019,2.531,.025,silver,M.CHROME)
 f.pole(d*.569,-.41,3.164,.129,.137,iron,M.METAL,.137,12)
 f.pole(d*.569,-.41,3.156,.013,.112,0xffebcb,M.GLOW,.112,12)
}
const oat=0xf0e7d9,milk=0xf9f5e9
function bowl(q,x,z,y,color,r,l){
 q.pole(x,z,y,.083,.078,milk,M.STUCCO,.137,11)
 q.pole(x,z,y+.083,.004,.124,color,M.STUCCO,.127,11)
 q.pipe([x+.062,y+.096,z],[x+.208,y+.141,z+.016],.007,0xb4904a,M.METAL,.011,5)
 if(l<2)return
 for(let i=0;i<13;i++){
  let a=i*2.4,d=r.b(.027,.103)
  q.ball(x+d*cos(a),y+.086+r()*.018,z+d*sin(a),.021,tint(color,r.b(.864,1.127)),M.STUCCO,.021,.018,4)
 }
}
function yogurt(f,l){
 const r=rng(6927)
 room(f,3.432,3.317,6.39,paper,0xe3d8bf,oat,.16,1.143)
 if(!l)return
 const q=f.sub(.092,-3.536,-pi/2)
 // The white self-serve island with individual ingredient bowls behind
 // the glass guard. Metal rails hold three angled panels together.
 counter(q,2.014,1.046,.714,paper,milk,M.STUCCO)
 q.box(0,.187,0,2.017,.088,.692,0xa3a7a2,M.METAL)
 glazing(q,0,1.993,1.048,1.481,1,silver,l,.35,0,.019,.12)
 for(let d of [-1,1]){
  let a=q.sub(d*.997,0,-d*pi/2)
  glass(a,0,.694,1.044,1.479,0,.131)
  q.pipe([d*.998,1.492,.343],[d*.998,1.683,-.015],.012,0x4e7d7b,M.METAL)
 }
 q.b.quad(q.p(-.997,1.477,.344),q.p(.997,1.477,.344),q.p(.997,1.688,-.019),q.p(-.997,1.688,-.019),0x210000,78)
 const toppings=[0x803022,0xb87428,0xd5a059,0x61392a,0x4a2920,0x792333,0xd9b876,0xf5bc3b,0x49252d,0xffd456,0xde4038,0x292343]
 for(let i=0;i<6;i++)for(let j=0;j<2;j++)bowl(q,(i-2.5)*.325,j?.155:-.147,1.049,toppings[i*2+j],r,l)
 const bar=f.sub(1.021,-1.143,-pi/2)
 counter(bar,2.211,1.027,.802,paper,milk,M.STUCCO)
 bar.box(0,1.062,.255,.841,.093,.401,silver,M.METAL)
 glass(f,1.039,1.238,1.031,1.645,-.475,.174)
 f.box(1.033,1.671,-.635,1.234,.067,.407,paper,M.METAL)
 tablet(f,1.191,-1.462,1.079,l)
 const side=f.sub(1.657,-4.381,pi/2)
 side.box(0,1.722,-.036,5.848,3.195,.163,milk,M.STUCCO)
 for(let j=-1;j<=1;j++){
  const h=1.027+j*.719
  side.front(.19,h+.177,.057,1.218,.443,0xcfc6b6,M.STUCCO)
  side.box(.191,h-.043,.144,1.355,.059,.306,oat,M.STUCCO)
  for(let i=-1;i<=1;i++){
   let t=side.sub(i*.342+.185,.181,0,h-.018)
   t.pole(0,0,0,.236,.121,j===1?0x90bfb0:0xe5d8be,M.METAL,.117,10)
   t.pole(0,0,.23,.037,.132,oat,M.STUCCO,.129,10)
   if(l===2)t.pole(0,0,.266,.027,.027,0x8c7e6c,M.METAL)
  }
 }
 const m=f.sub(-.351,-6.397)
 m.box(0,1.094,0,2.494,1.884,.713,0xeae1d6,M.STUCCO)
 if(l===2)for(let j=-15;j<=15;j++)m.box(j*.079,1.125,.352,.022,1.742,.027,oat,M.STUCCO)
 for(let u of [-.559,.559]){
  m.box(u,1.294,.377,.944,1.102,.089,silver,M.CHROME)
  m.front(u,1.26,.429,.817,.377,iron)
  m.box(u,.981,.538,.822,.044,.293,frame,M.METAL)
  for(let x of [-.23,0,.23])m.pole(u+x,.495,1.346,.319,.041,frame,M.METAL)
 }
 tracklights(f,0,-3.614,3.257,2.964,4,l)
 sign(m,0,2.482,.372,1.637,.757,yiaya())
 f.pole(0,-2.882,2.888,.417,.027,0xac966e,M.CHROME)
 for(let j=0;j<3;j++)f.pole(0,-2.882,2.491+j*.161,.161,.23+j*.112,0xfff1cc,M.GLOW,.342+j*.07,16)
 if(l===2)for(let j=0;j<26;j++){
  let a=j*TAU/26
  f.pole(.469*cos(a),-2.882+.469*sin(a),2.692,.296,.016,silver,M.CHROME,.013,4)
 }
}

const board=()=>pic('cacaos',176,219,(g,w,h)=>{
 g.fillStyle='#372420';g.fillRect(0,0,w,h)
 textFit(g,'Cacao',88,42,108,62,'Script',400,'#dbae6c')
 for(let j=0;j<4;j++){
  textFit(g,['São Tomé','Príncipe','75 %','100 %'][j],88,j*34+94,129,19,'Fraunces',400,'#fff2dc')
  g.fillStyle='#ab7d52';g.fillRect(33,111+j*34,110,1)
 }
})
function chocolate(f,l){
 const r=rng(619)
 room(f,3.432,3.308,6.299,0x694434,0x805442,0x776453,.16,1.143)
 if(!l)return
 const wood=0x623527
 counter(f.sub(-.862,-1.042),1.749,.878,1.033,wood,0x502f26)
 for(let i=0;i<4;i++)f.box(-.866,1.028+i*.196,-.762-i*.139,1.556,.192,.29,0x653f29,M.PLANK)
 const label=()=>r.pick([0xe4c799,0x9c263b,0xedddbe,0x4d6777,0xc97336])
 for(let i=0;i<4;i++)for(let j=0;j<8;j++){
  const v=f.sub(-1.529+.191*j,-.597-i*.139,0,1.106+i*.196)
  v.box(0,0,0,.167,.252,.076,label(),M.FABRIC)
  v.front(0,.027,.041,.069,.092,0xffe3ae)
  v.front(0,-.071,.041,.128,.027,0x612c24)
 }
 for(let j of [-1,1]){
  const v=f.sub(j*1.614,-4.764,j*pi/2)
  v.box(0,1.17,0,4.487,2.047,.166,wood,M.PLANK)
  for(let i=0;i<4;i++){
   let h=.613+i*.454
   v.box(0,h,.146,4.328,.061,.264,0xe19c5f,M.PLANK)
   for(let k=-6;k<=6;k++)v.box(k*.317,h+.163,.181,.269,r.b(.187,.315),.173,label(),M.STUCCO)
  }
  v.box(0,2.166,.226,4.399,.039,.049,0xffd394,M.GLOW)
 }
 counter(f.sub(0,-5.869),2.757,.943,.842,wood,0xbea686)
 sign(f,0,1.874,-5.991,1.347,1.592,board())
 for(let j=-1;j<=1;j++){
  let z=-1.85+j*.887
  f.pole(-.867,z,2.281,1.183,.011,iron)
  f.pole(-.867,z,2.176,.222,.177,0xb7945c,M.METAL,.087,10)
  f.ball(-.867,2.143,z,.077,0xffcca8,M.GLOW)
 }
 sign(f,-.857,2.553,-.154,1.446,.621,alegio())
}

function spa(f,l){
 room(f,3.61,3.31,5.567,0xd9d1bb,0xc5bcb1,white,.16,1.143)
 if(l){
  let v=f.sub(1.447,-3.067,pi*.5)
  v.box(0,1.694,0,3.971,1.906,.129,0x846f58,M.PLANK)
  for(let i=0;i<5;i++){
   let h=.946+i*.346
   v.box(0,h,.136,3.889,.042,.193,white,M.STONE)
   if(l===2)for(let j=-12;j<=12;j++){
    v.box(j*.152,h+.106,.191,.088,.162,.084,[0xa64936,0x86414e,0xd49291,0xe9c1b4,0x662b31][(j+15+i*2)%5],M.METAL)
    v.box(j*.152,h+.209,.193,.06,.072,.071,frame)
   }
  }
  for(let z of [-2.23,-4.149,-6.05]){
   f.box(-1.017,.523,z,.796,.609,.887,0x7a9b86,M.FABRIC)
   f.box(-1.006,1.117,z-.33,.771,.76,.167,0x87a38e,M.FABRIC)
   f.box(-1.015,.388,z+.712,.616,.419,.471,white,M.STONE)
  }
  sign(f,.892,2.274,-.069,1.342,.583,xanh())
  tracklights(f,0,-2.921,3.234,3.269,4,l)
  pots(f,.722,-.61,rng(422),l,.899)
 }
}
function office526(f,w,l){
 // Narrow south light leads into an office foyer. The open reveal at
 // the right shares its tiled stoop with Xanh. No sales fixtures here.
 const cream=0xede0c7,wood=0x633c2a,honey=0xbb8c5e,brown=0x3b2f26
 room(f,w,3.296,8.437,0xcfc2a8,0xab9278,ivory,.16,1.143)
 f.flat(0,.168,-5.329,w,8.382,0xb99872,M.STRIP_OAK)
 f.box(-1.752,1.767,-.614,.113,3.189,1.248,cream,M.EGGSHELL)
 f.box(-.617,1.73,-5.746,2.253,3.105,.139,cream,M.EGGSHELL)
 for(let x of [-1.731,.482]){
  f.box(x,1.616,-5.612,.126,2.921,.216,wood,M.MAPLE)
  f.box(x,2.692,-5.522,.205,.085,.236,honey,M.MAPLE)
 }
 glazing(f,-.629,1.976,.869,2.606,3,brown,l,-5.619,2.182,.047,.221)
 entry(f,1.163,-5.655,1.162,2.976,brown,l,'',false,2.48)
 f.box(0,3.064,-5.657,3.522,.442,.193,cream,M.STUCCO)
 f.front(-.614,1.596,-5.589,1.909,1.404,0xb4b197,M.FABRIC)
 f.box(-1.033,.313,-.728,1.213,.261,.602,wood,M.MAPLE)
 f.box(-1.037,.481,-.728,1.288,.087,.688,0xc39053,M.MAPLE)
 if(!l)return
 f.flat(1.146,.179,-1.962,1.138,1.566,0x54443a,M.FABRIC)
 const t=f.sub(-1.748,-3.226,-pi/2)
 for(let d of [-1,1]){
  let q=t.sub(d*.886,.381)
  q.box(0,.449,0,.738,.196,.652,0x9b6e47,M.MAPLE)
  q.box(0,.601,0,.721,.141,.651,0x726456,M.FABRIC)
  q.box(0,.912,-.296,.727,.491,.128,0x796d5a,M.FABRIC)
  for(let s of [-1,1]){
   q.box(s*.316,.312,0,.052,.321,.537,brown,M.PLANK)
   q.box(s*.338,.684,.013,.048,.157,.602,honey,M.MAPLE)
  }
  t.box(d*1.121,1.926,.047,.131,.55,.141,wood,M.PLANK)
  for(let s of [-1,1])t.pole(d*1.121,.162,1.862+s*.101,.26,.057,0xffce8b,M.GLOW,.073,10)
  t.pole(d*1.121,.162,1.962,.061,.077,0x96734c,M.METAL)
 }
 t.box(0,1.945,.047,1.379,1.006,.073,0x6f523f,M.MAPLE)
 t.front(0,1.945,.086,1.261,.89,0xe8dcbd,M.STUCCO)
 t.front(0,1.944,.089,1.046,.728,0x88957b,M.FABRIC)
 // Table against the two chairs, with a folded newspaper.
 t.pole(0,.479,.162,.55,.037,iron,M.METAL)
 t.pole(0,.479,.164,.032,.207,brown,M.METAL,.172)
 t.pole(0,.479,.707,.043,.343,wood,M.MAPLE,.343,16)
 t.box(-.026,.76,.471,.282,.017,.397,ivory,M.FABRIC)
 for(let j=0;j<11;j++)t.box(-.026,.77,.369+.023*j,.202,.003,.008,0x6a655c)
 pots(f,-.913,-.733,rng(831),l,.883,0,.528)
 const side=f.sub(w/2-.117,-3.282,pi/2)
 side.box(0,1.611,0,1.316,1.046,.046,brown,M.METAL)
 for(let i=0;i<6;i++)for(let j=0;j<3;j++){
  let x=(j-1)*.422,y=1.216+.158*i
  side.box(x,y,.033,.413,.148,.043,0x938475,M.METAL)
  side.box(x-.092,y,.064,.157,.054,.018,cream,M.MATTE)
  side.disk(x+.137,y,.057,.019,.019,brown,M.CHROME)
 }
 for(let j=0;j<4;j++){
  const q=f.sub(.226,-1.687-1.98*j)
  q.pole(0,0,2.935,.362,.013,brown,M.METAL)
  q.pole(0,0,2.929,.071,.129,honey,M.METAL,.084,8)
  q.ball(0,2.846,0,.151,0xffdcad,M.GLOW,.127,.149,8)
 }
}
function streetBay(f,w,north,l){
 // The two storefronts share a tiled threshold. Party walls only
 // start behind the two doors, over a metre back from the street wall.
 f.flat(0,.161,-.569,w,1.155,north?0x956651:0x967660,M.BRICKWALK)
 f.box(0,3.354,-.531,w,.176,1.235,white,M.STUCCO)
 for(let d of [-1,1])f.box(w/2*d,1.664,-.594,.056,3.294,1.161,white,M.STUCCO)
 if(north){
  yogurt(f.sub(w*.25,0),l)
  chocolate(f.sub(-w*.25,0),l)
 }else{
  spa(f.sub(w*.25,0),l)
  office526(f.sub(-w*.25,0),w*.5,l)
 }
 f.box(0,1.694,-4.321,.092,3.196,6.356,frame,M.STUCCO)
 for(let d of [-1,1]){
  display(f,w,d,l)
  entry(f,d*.625,-1.127,1.21,3.241,frame,l,north?(d<0?522:520):(d<0?526:524),false,2.456)
  {
   // Deep stained wood stiles and recessed panels beneath the glass.
   const leaf=f.sub(d*.625,-1.127)
   leaf.box(0,.487,0,1.162,.635,.104,0x53372b,M.MAPLE)
   leaf.box(0,.477,.048,.984,.411,.036,0x77503b,M.MAPLE)
   for(let s of [-1,1])leaf.box(.535*s,1.38,.013,.119,2.37,.125,0x553223,M.MAPLE)
   leaf.box(0,2.502,.012,1.137,.126,.127,0x543328,M.MAPLE)
  }
  if(!north){
   f.box(d*2.363,3.766,.052,.125,.369,.101,0x2d2520,M.METAL)
   lantern(f,d*2.363,3.598,.255,l,false,0x36231b)
  }
  if(l&&(north||d>0))hanging(f,d*1.859,north?(d===1?yiaya():alegio()):xanh(),l)
 }
 if(north&&l){
  const q=f.sub(2.557,.711,0,.139)
  q.pole(0,0,0,.732,.136,milk,M.METAL,.059,12)
  q.pole(0,0,0,.06,.226,milk,M.METAL,.159,15)
  q.pole(0,0,.716,.044,.372,milk,M.METAL,.372,18)
  for(let s of [-1,1]){
   let c=q.sub(s*.689,.041,s*1.363)
   c.pole(0,0,.418,.079,.234,white,M.FABRIC,.233,14)
   for(let d of [-1,1])for(let t of [-1,1])c.pipe([d*.169,0,t*.182],[d*.101,.437,t*.141],.021,0xbd935f,M.PLANK,.022,6)
   c.box(0,.509,-.209,.394,.118,.068,paper,M.METAL)
   if(l===2)for(let i=-4;i<=4;i++)for(let d of [-1,1]){
    let x=i*.051,y=.636+.107*(1-abs(i)*.25)
    c.pipe([x,.504,-.194],[x+d*.131,y+.13,-.294],.012,white,M.METAL,.011,4)
   }
  }
  f.box(2.463,.353,.319,1.4,.364,.47,0x706548,M.PLANK)
  for(let j=0;j<4;j++)bush(f,1.98+j*.334,.433,.254,.238,.333,0x556833,rng(35+j),l,0xc34a68)
  f.pole(3.931,.479,.147,.592,.234,paper,M.STUCCO,.304,13)
  f.pole(3.931,.479,.724,.828,.027,0x67402b,M.PLANK,.016)
  bush(f,3.931,1.056,.479,.388,.942,0x527037,rng(69),l)
 }
}
export function shops(b,l){
 const f=front(b)
 attic(f,l)
 for(let [a,z] of [[-8.33,-7.563],[-.339,.51],[7.382,8.33]]){
  f.box((a+z)/2,1.628,-.103,z-a,3.336,.249,white,M.STUCCO)
  f.box((a+z)/2,.253,-.025,z-a,.273,.121,0xb5a993,M.CONCRETE)
 }
 streetBay(f.sub(-3.951,0),7.224,false,l)
 streetBay(f.sub(3.946,0),6.872,true,l)
}
export function shopWalls(g){
 let f=front(null)
 g.rect(f,6.503,.769,1.997,.644,.052)
 g.post(f,7.88,.481,.293)
}
