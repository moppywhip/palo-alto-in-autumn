// Terrazzo, wood rails and the leaded transoms. Only the public
// through passage and historic reading room are explorable.
import {M,sin,cos,TAU,pi,rng,tint} from './palette.js'
import {mainDoor} from './schoolFrame.js'
import {glass} from './display.js'
import {sign,pic,textFit} from './atlas.js'
import {swingPair} from './doors.js'
import {hallFront,hallBack,hallLeft,hallRight,studyX,aisleR as A,studyStart,libraryGate,libraryWidth,ceilingLamps,centerY,backDoor} from './towerStudyPlan.js'

const walnut=0x74412e,stain=0x592e23,cream=0xf2eee4,black=0x272827,paper=0xf1e5ca,join=0xb28554
const painted=0xf7f2e4,green=0x155643,rail=0x99958a,lead=0x68615b
const wbox=(q,x,y,z,w,h,d,c=walnut)=>q.box(x,y,z,w,h,d,c,M.MAPLE)
function seal(q,l,i){
 const s=i%2?0x235461:0x304463
 for(let j of [0,1]){
  const f=q.sub(0,0,j*pi)
  // A rim of ochre and olive around a small window onto a tree
  // or a tiled campanile. Separate layers read from both faces.
  for(let [z,r,c]of [[.012,.171,lead],[.016,.163,0xae8541],[.021,.15,0x3f574e],[.026,.132,0xe8b753],[.03,.119,s]])f.disk(0,0,z,r,r,c,M.GLAZE,l>1?28:13)
  if(l===2){
   for(let a=0;a<22;a++)f.disk(.141*cos(TAU*a/22),.141*sin(TAU*a/22),.031,.007,.007,0xe6c765,M.GLAZE,6)
   for(let a of [0,pi/2,pi,3*pi/2])f.disk(.17*sin(a),.17*cos(a),.013,.026,.026,0x92723d,M.METAL,9)
   if(i%2){
    f.front(-.014,.005,.034,.076,.162,0xe19b63,M.GLAZE)
    for(let x of [-.038,-.014,.01])f.arch(x,.028,.036,.015,.042,0x4b3521,M.GLAZE,6)
    f.b.tri(f.p(-.08,.076,.038),f.p(.046,.076,.038),f.p(-.014,.109,.038),0xb55d27,M.GLAZE)
    f.front(.015,-.067,.04,.131,.032,0x884520,M.GLAZE)
   }else{
    f.front(.012,-.014,.038,.018,.153,0x996735,M.GLAZE)
    for(let j=0;j<7;j++)f.disk(.056*cos(j*2.6),.026+.041*sin(j*2.6),.041+j*.001,.044,.037,tint(0xbd7233,.838+j*.052),M.GLAZE,8)
   }
  }
 }
}
function screens(l,b){
 const f=libraryGate(b),h=libraryWidth/2
 swingPair(f,l,null,libraryWidth,2.372,stain,0xc4ad7d)
 // Entrance flanked by two full-height lights, a rail and a leaded
 // transom in three pairs, as seen from the main corridor.
 for(let d of [-1,1]){
  const x=d*2.573,w=2.647
  wbox(f,x,.142,0,w,.284,.195)
  glass(f,x,w,.28,2.352,0,.278)
  wbox(f,x,1.014,.007,w,.085,.209)
  wbox(f,x,1.261,.006,.064,2.197,.173)
  wbox(f,x,.307,.009,w+.073,.065,.266,stain)
  for(let u of [1.13,4.317]){
   const W=u===1.13?.244:.838
   f.box(d*u,1.689,-.026,W,3.467,.208,cream,M.STUCCO)
   wbox(f,d*(u===1.13?1.246:3.907),1.689,-.031,.097,3.364,.274)
  }
  wbox(f,d*(h+.052),1.673,.022,.098,3.346,.248)
  if(l){
   const q=f.sub(x,0)
   q.pipe([-w/2,.948,.248],[w/2,.948,.248],.024,rail,M.METAL)
   for(let a of [-1,0,1]){
    q.pipe([a*(w/2-.056),.948,.092],[a*(w/2-.056),.948,.248],.019,rail,M.METAL)
    if(a)q.pole(a*(w/2-.056),.248,.011,.948,.021,rail,M.METAL)
   }
  }
 }
 for(let [i,x]of [-2.573,0,2.573].entries()){
  const q=f.sub(x,0),w=i===1?2.075:2.664
  wbox(q,0,2.391,0,w+.084,.122,.236,stain)
  wbox(q,0,3.239,0,w+.084,.127,.239,stain)
  wbox(q,0,2.815,-.007,.074,.766,.193)
  glass(q,0,w,2.447,3.207,0,.223)
  if(l){
   for(let j=1;j<18;j++)if(j!==9)q.box((j/18-.5)*w,2.827,0,.012,.762,.015,lead,M.METAL)
   for(let j=1;j<4;j++)q.box(0,2.449+j*.185,0,w,.013,.019,lead,M.METAL)
   for(let d of [-1,1])seal(q.sub(d*w*.25,0,0,2.817),l,i+(d>0))
  }
 }
 f.box(0,3.369,-.025,2*A,.139,.242,cream,M.STUCCO)
 if(l){
  f.box(1.128,1.468,.114,.169,.153,.046,0x223c32,M.METAL)
  sign(f,1.128,1.491,.139,.143,.039,'TLC',cream)
  let q=f.sub(0,-.145,pi)
  q.box(0,3.332,.037,.382,.153,.088,green,M.VINYL)
  sign(q,0,3.332,.083,.296,.093,'EXIT',0xf3ffe5,'Sans',760,9,true)
 }
}
function rails(f,w,l){
 for(let [y,h,d,c]of [[.098,.192,.055,stain],[.206,.034,.065,walnut],[.958,.093,.075,walnut],[2.454,.092,.054,walnut]])wbox(f,0,y,d*.36,w,h,d,c)
 if(l>1)for(let y of [.921,.999])wbox(f,0,y,.064,w,.012,.012,0x925237)
}
function lantern(q,l){
 q.pole(0,0,3.323,.093,.088,black,M.METAL,.159)
 q.pole(0,0,3.081,.26,.021,black,M.METAL)
 q.pole(0,0,3.032,.11,.167,black,M.METAL,.067,11)
 q.pole(0,0,2.958,.097,.232,black,M.METAL,.151,14)
 q.ball(0,2.929,0,.195,0xffdeb2,M.GLOW,.079,.195,13)
 if(l>1){
  q.pole(0,0,2.943,.014,.229,join,M.METAL,.236,15)
  q.ball(0,2.851,0,.034,join,M.METAL,.021,.034,6)
 }
}
function panel(f,w,l,pair){
 const W=w/(pair?2:1)
 wbox(f,0,1.232,.014,w+.139,2.447,.035,stain)
 for(let j=0;j<(pair?2:1);j++){
  let q=f.sub(pair?(j-.5)*W:0,.039)
  q.box(0,1.189,.012,W-.041,2.333,.035,0xd8c7a5,M.MAPLE)
  q.front(0,1.541,.04,W-.247,1.171,stain,M.MAPLE)
  q.front(0,1.542,.046,W-.333,1.081,0x34403d,M.GLASS,[-65,0,-64,1])
  if(l){
   for(let k of [1.327,1.691])wbox(q,0,k,.058,W-.291,.029,.025)
   wbox(q,0,1.552,.058,.028,1.109,.034)
   const x=(j?-1:1)*(W/2-.113)
   q.box(0,.151,.044,W-.083,.18,.018,rail,M.METAL)
   q.box(x,.983,.048,.061,.235,.023,rail,M.METAL)
   q.pipe([x,.928,.07],[x,.928,.13],.018,rail,M.METAL)
   q.pipe([x,.928,.13],[x+(j?.114:-.114),.928,.13],.016,rail,M.METAL)
   q.box(0,2.171,.062,W-.333,.018,.096,stain,M.MAPLE)
  }
 }
 for(let d of [-1,1])wbox(f,d*(w/2+.036),1.219,.041,.084,2.489,.157)
}
function notices(f,l){
 wbox(f,0,1.627,.064,2.18,1.057,.145)
 f.front(0,1.627,.138,2.063,.947,0xb98559,M.FABRIC)
 const r=rng(526812),labels=['VIKING','THE CAMPANILE','FALL PLAY','JAZZ NIGHT','Club Day','MUSE','FALL SPORTS','THE PALY VOICE','Art Club','Library','Volunteers','VERDE']
 if(l<2)return
 for(let [i,a]of labels.entries()){
  let x=(i%6-2.5)*.322+r.b(-.026,.026),y=i<6?1.831:1.419
  const c=r.pick([0xd4c59f,0xd3cda1,0xe8d1bf,0x9fc7bb,0xf0e9da])
  f.front(x,y,.149,.281,.378,c)
  sign(f,x,y+.12,.154,.257,.057,a,0x34393a,i%2?'Serif':'Sans',720,0)
  f.front(x,y+.019,.155,.209,.107,r.pick([0x204235,0xa24b38,0x2f423d,0x3d4c75,0x974828]))
  for(let j=0;j<4;j++)f.front(x-.006,y-.064-j*.021,.153,r.b(.148,.23),.006,0x3e3430)
  f.ball(x,y+.168,.155,.009,0x813519,M.GLAZE,.009,.009,6)
 }
}
function history(f,l){
 const paper=0xecdec7,ink=0x3b2a20
 const art=pic('tower yearbook',448,280,(g,w,h)=>{
  // Two ink elevations in a yearbook border, drawn from the old school.
  g.fillStyle='#eadcc0';g.fillRect(0,0,w,h)
  g.strokeStyle='#764d33';g.lineWidth=2;g.strokeRect(10,10,w-20,h-20)
  textFit(g,'PALO ALTO HIGH SCHOOL',224,44,375,24,'Serif',600,'#452f22',9)
  g.fillStyle='#976748';g.fillRect(51,121,346,84)
  g.fillStyle='#ceb184';g.fillRect(52,137,344,65)
  for(let i=0;i<12;i++){
   g.fillStyle='#473b31'
   g.fillRect(62+27.5*i,143,13,20)
   g.fillRect(62+27.5*i,174,13,19)
  }
  g.fillStyle='#d9c391';g.fillRect(135,86,39,118)
  g.fillStyle='#6e4633';g.fillRect(131,82,47,5)
  for(let x of [140,151,162]){
   g.beginPath();g.roundRect(x,95,7,17,4);g.fill()
  }
  for(let [x,w,y]of [[102,77,113],[327,51,125],[202,38,126]]){
   g.fillStyle='#ffeac8'
   g.beginPath();g.moveTo(x-w/2,205);g.lineTo(x-w/2,136);g.lineTo(x,y);g.lineTo(x+w/2,136);g.lineTo(x+w/2,205);g.fill()
   g.fillStyle='#4c3a2c'
   g.beginPath();g.roundRect(x-9,149,18,41,8);g.fill()
  }
  textFit(g,'The Tower Building   •   1918',224,238,338,19,'Serif',410,'#533520',4,true)
 })
 wbox(f,0,1.682,.048,1.351,.937,.117,stain)
 f.front(0,1.682,.108,1.287,.888,paper)
 sign(f,0,1.682,.116,1.177,.756,art)
 if(l>1){
  glass(f,0,1.284,1.241,2.122,.126,.179)
  f.box(0,1.125,.039,.422,.107,.062,join,M.METAL)
  sign(f,0,1.125,.073,.398,.06,'Palo Alto, California',ink,'Serif')
 }
}
function floor(f,x,z,X,Z){
 f.flat((x+X)/2,0,(z+Z)/2,X-x,Z-z,0x17645b,M.TERRAZZO)
}
export function towerHall(f,l){
 const w=hallRight-hallLeft,t=hallFront-hallBack,c=(hallLeft+hallRight)/2
 floor(f,hallLeft,hallBack,hallRight,hallFront)
 floor(f,mainDoor-1.588,hallFront,mainDoor+1.588,-.0795)
 floor(f,backDoor-.851,-12.83,backDoor+.851,hallBack)
 floor(f,studyX-A,hallFront,studyX+A,studyStart)
 screens(l,f.b)
 if(!l)return
 // Each bay of the hallway has a stepped plaster coffer surrounding
 // the circular downlight. The continuous frieze turns at the entrance.
 for(let x of ceilingLamps){
  lantern(f.sub(x,centerY),l)
  for(let s of [-1,1]){
   let z=centerY+s*(t/2-.281)
   f.box(x,3.221,z,3.027,.412,.511,painted,M.STUCCO)
   f.box(x,3.361,z-s*.291,3.027,.147,.082,cream,M.STUCCO)
  }
  for(let [y,h,w,c]of [[3.209,.341,.311,cream],[3.369,.118,.516,painted],[3.073,.045,.362,painted]])f.box(x-1.513, y,centerY,w,h,t-.563,c,M.STUCCO)
 }
 for(let [x,z,r]of [[mainDoor,-1.704,1.588],[backDoor,-8.63,.851],[backDoor,-11.384,.851]])lantern(f.sub(x,z),l)
 for(let [x,z,Z,r]of [[mainDoor,hallFront,.066,1.588],[backDoor,-12.773,hallBack,.851]])for(let d of [-1,1]){
  let q=f.sub(x+d*r,(z+Z)/2,d*pi/2)
  rails(q,Z-z,l)
  q.box(0,3.249,.122,Z-z,.353,.246,painted,M.STUCCO)
 }
 const frontPanels=[-8.086,-1.302,7.065],backPanels=[-17.814,-11.207,-7.781,-.575,8.945]
 for(let [x,X,d]of [[hallLeft,studyX-A,1],[studyX+A,mainDoor-1.588,1],[mainDoor+1.588,hallRight,1],[hallLeft,backDoor-.851,-1],[backDoor+.851,hallRight,-1]]){
  let a=x
  const positions=d===1?frontPanels:backPanels,w=d===1?1.051:1.077
  const bar=(p,q)=>rails(f.sub((p+q)/2,d===1?hallFront:hallBack,d===1?pi:0),q-p,l)
  for(let t of positions)if(t>x&&t<X){bar(a,t-w/2-.023);a=t+w/2+.023}
  bar(a,X)
 }
 for(let [x,d]of [[hallLeft,-1],[hallRight,1]]){
  const q=f.sub(x,centerY,d*pi/2)
  for(let d of [-1,1])rails(q.sub(d*(t/4+.529),0),t/2-1.058,l)
  panel(q,2.057,l,true)
  for(let a of [-.487,.487]){
   q.front(a,2.708,.024,.942,.397,0x69533e,M.GLASS)
   for(let j of [-1.5,-.5,.5,1.5])wbox(q,a+j*.186,2.71,.039,.022,.41,.027)
  }
  wbox(q,0,2.976,.064,2.163,.128,.144)
 }
 for(let x of backPanels)panel(f.sub(x,hallBack),1.077,l,false)
 for(let x of frontPanels)panel(f.sub(x,hallFront,pi),1.051,l,false)
 for(let x of [-14.651,5.363])notices(f.sub(x,hallBack),l)
 history(f.sub(-4.551,hallFront,pi),l)
 history(f.sub(mainDoor+1.588,-1.639,pi/2),l)
 // The brass frame faces the entrance, beside the opening onto the quad.
 const plaque=f.sub(3.57,hallBack)
 plaque.box(0,1.635,.042,1.145,.358,.088,join,M.METAL)
 plaque.front(0,1.635,.089,1.117,.327,green,M.MATTE)
 sign(plaque,0,1.701,.093,1.035,.102,'←  Tower Learning Center',paper,'Sans',650,4)
 plaque.front(0,1.637,.095,1.027,.005,join,M.METAL)
 sign(plaque,-.315,1.559,.093,.394,.092,'↑  Quad',paper,'Sans',650,4)
 for(let [x,z,a,name]of [[backDoor,-12.657,0,'QUAD'],[mainDoor,.024,pi,'TOWER']]){
  const q=f.sub(x,z,a)
  q.box(0,2.818,.048,.426,.19,.11,green,M.METAL)
  sign(q,0,2.818,.109,.385,.097,name,paper,'Sans',683,5)
 }
}

