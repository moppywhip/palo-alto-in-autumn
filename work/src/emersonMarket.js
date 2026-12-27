// Retail windows along the west side of Emerson, from Wasson through
// the Mandarin Café building. The five shop interiors have different
// widths, levels, ceiling formats and arrangements. See emersonDisplays.md.
import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,rng,tint,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,reveal,shade,blade,iron,paper,silver,bronze} from './millwork.js'
import {glazing,entry,counter,tablet,displayCase,room} from './display.js'
import {bush} from './garden.js'
const gold=0xd0aa71,dark=0x252724,chrome=0xa9aa9e,linen=0xf7e6c7,oak=0xb17b4d,
 putty=0xece4d3,bisque=0xe0c9aa,night=0x333938,blue=0x254d8c,red=0xb54337
const mood=[0x7b9b3b,0x547935,0xd33b46,0xf8bc45,0xbf764a,0x6782a3]
const half=pi/2

// Both the dining table at 530 and the cut flowers at the entrance to
// 544 are visible from the street. Small offsets keep petals irregular.
function flowers(q,y,l,h=.314,n=8,seed=0){
 const R=rng(337+seed)
 q.pole(0,0,y,h*.482,h*.201,seed?0x304477:0x849c8b,M.GLASS,h*.153,9)
 for(let j=0;j<n;j++){
  let a=2.4*j,r=Math.sqrt(j/n)*h*.441,x=r*cos(a),z=r*sin(a),t=y+h*R.b(.87,1.117)-r*.468
  q.pipe([.023,z*.109+y+h*.341,0],[x,t,z],.006,0x507132,M.MATTE,.004,4,false)
  if(l===2){
   q.ball(.861*x,t-h*.121,.832*z,h*.098,0x5d843b,M.MATTE,h*.105,h*.06,4)
   q.ball(.47*x,t-h*.193,.789*z,h*.167,0x477650,M.MATTE,h*.068,h*.145,4)
  }
  let c=R.pick(seed?[0xf2b2b2,0xe7524d,0xf4ded6,0xee7291,0xe6d3a2]:[0xeeb338,0xf4a452,0xead27a,0xc54228,0xe8261e])
  if(l===2){
   const petals=5+j%3,tilt=R.b(.36,.73)
   for(let k=0;k<petals;k++){
    let u=k*TAU/petals+a*.274,L=h*R.b(.053,.069),U=L*cos(u),V=L*sin(u)
    let [A,B,C]=[q.p(x-U*.41,t-V*tilt*.49,z+V*.34),q.p(x+U*1.33+.71*V,t+(V*1.6-U*.72)*tilt,z-V*.67),q.p(x+U*1.73,t+V*1.761*tilt,z-V*.62+L*.43)]
    let D=q.p(x+U*1.33-.71*V,t+(V*1.6+U*.72)*tilt,z-V*.66)
    q.b.quad(A,B,C,D,tint(c,R.b(.82,1.15)),M.MATTE)
   }
   q.ball(x,t,z+h*.02,h*.043,0xd5b255,M.MATTE,h*.037,h*.035,5)
  }else q.ball(x,t,z,h*.096,c,M.MATTE,h*.077,h*.091,6)
 }
}
function stool(q,y,c,l){
 q.pole(0,0,.162,.053,.187,dark,M.METAL,.204,12)
 q.pole(0,0,.207,y-.298,.038,silver,M.CHROME,.046)
 q.box(0,y-.035,0,.425,.077,.411,c,M.FABRIC)
 q.box(0,y+.13,-.193,.428,.337,.072,c,M.FABRIC)
 if(l===2)for(let s of [-1,1])q.box(.193*s,y+.067,-.092,.055,.148,.246,c,M.FABRIC)
}
function bareDining(q,l){
 room(q,4.537,3.358,9.418,0xe9d2b0,0xb29b83,paper)
 q.box(0,.151,-4.713,4.497,.029,9.379,0xad8963,M.STAINED)
 q.box(2.148,1.176,-3.616,.124,1.176,2.963,0xd8c39d,M.PLANK)
 if(l)for(let k of [-1,0,1])q.box(2.029,1.966,-3.618+k*.936,.077,.586,.666,k?0x77714a:0xa65c48,M.PLANK)
 // Rough timber beam at the change in height, hanging bulbs on the right.
 q.box(0,3.062,-2.838,4.555,.394,.221,0x655043,M.PLANK)
 q.box(1.865,3.052,-5.773,.849,.391,7.114,paper,M.STUCCO)
 for(let k=0;k<5;k++){
  q.box(-.723,3.339,-2.77-k*1.251,.589,.061,.582,linen,M.GLOW)
  if(l){
   q.pole(1.55,-2.188-k*1.431,2.371,.706,.014,bronze,M.METAL)
   q.ball(1.55,2.351,-2.188-k*1.431,.058,0xffedbb,M.GLOW,.079,.058,7)
  }
 }
 counter(q.sub(.182,-5.881),3.222,1.188,.726,0xc7c3b5,0xd1c9b1,M.METAL)
 displayCase(q,-.536,-5.948,1.634,.559,.622,1.197,l,silver)
 tablet(q,1.126,-5.836,1.197,l)
 if(l)for(let i=0;i<5;i++)for(let j=0;j<2;j++){
  let x=-1.157+i*.304,y=1.221+j*.242
  q.pole(x,-5.855,y,.096,.067,j%2?0xd8d5c2:0x866143,M.MATTE,.104,10)
  q.pole(x,-5.855,y+.088,.022,.102,[0xd19a53,0xb0493d,0x8f814c][(i+j)%3],M.MATTE,.061,9)
  q.front(x,y+.024,-5.567,.156,.058,paper)
 }
 if(l)for(let j=0;j<6;j++){
  const x=(j-2.5)*.424
  q.pole(x,-8.248,.614,1.274,.141,0x50472c,M.METAL,.114,8)
  q.pole(x,-8.248,1.676,.246,.126,j%2?0x88745b:0xbab6a2,M.METAL,.124,8)
 }
 q.box(0,1.967,-9.002,4.409,2.873,.73,0x817559,M.STUCCO)
 q.front(.187,2.397,-8.616,2.332,.593,0xede3d6)
 sign(q,.186,2.396,-8.594,1.202,.357,'BARE',night,'Sans',603,13)
 const t=q.sub(-.793,-2.811)
 t.box(0,.907,0,.876,.106,3.643,0xddbc8d,M.PLANK)
 for(let s of [-1,1]){
  t.box(0,.541,1.435*s,.626,.757,.1,0x514637,M.METAL)
  for(let i=-1;i<=1;i++)stool(t.sub(.719*s,i*1.104+(i===0?.12:0),s*(half+.048*i)),.642,0x393832,l)
 }
 if(!l)return
 for(let i=0;i<9;i++){
  q.box(.204,.389+i*.075,-5.508,3.202,.042,.024,0x9d978c,M.METAL)
  let x=.383*i-1.504
  q.box(x,2.112,-8.516,.067,1.602,.136,dark,M.PLANK)
 }
 let chalk=q.sub(-2.199,-2.971,-half)
 chalk.box(0,1.818,0,1.36,1.73,.095,0x766249,M.PLANK)
 chalk.front(0,1.818,.052,1.264,1.636,0x373733)
 sign(chalk,0,2.473,.057,.889,.153,'BOWLS',paper,'Sans',470,7)
 for(let i=0;i<7;i++){
  let y=2.261-.173*i
  chalk.front(-.2,y,.06,.682,.019,i%2?linen:paper)
  chalk.front(.375,y,.061,.206,.017,mood[(i+2)%6])
  chalk.front(-.118,y-.062,.061,.841,.013,0xb6b9aa)
 }
 flowers(t.sub(.077,-.037),.961,l,.347)
 for(let i=0;i<2;i++){
  let a=t.sub(-.261,.101+i*.456)
  a.pole(0,0,.961,.12,.079,linen,M.MATTE,.126,11)
  a.pole(0,0,1.077,.006,.124,0x5b2945,M.MATTE,.119,11)
  if(l===2)for(let j=0;j<12;j++){
   let x=(j%4-1.5)*.043,z=(Math.floor(j/4)-1)*.052
   a.ball(x,1.091,z,.023,[0x323758,0xffcf8d,0xb13a3e,0x66344f][(j+3*i)%4],M.MATTE,.014,.023,5)
  }
 }
 // The small checkerboard visible at the communal table in The Paly Voice.
 let game=t.sub(0,1.143,.088)
 game.box(0,.976,0,.449,.03,.449,oak,M.PLANK)
 if(l===2)for(let i=0;i<8;i++)for(let j=0;j<8;j++){
  let u=(i-3.5)*.051,v=(j-3.5)*.051
  game.flat(u,.992,v,.05,.05,(i+j)%2?0x463329:0xe3c49a)
  if((i+j)%2&&(j<=2||j>=5))game.pole(u,v,.994,.013,.018,j<=2?0x815383:0xefd693,M.MATTE,.017,6)
 }
}
export function bareBowls(q,l){
 // Bare Bowls is at 530. The separate door at the right, 532,
 // goes to the skylit office above it.
 let v=q.sub(-.802,-.09)
 bareDining(v,l)
 glazing(v,-.57,3.273,.321,2.846,2,night,l,0,2.482,.063,.268)
 v.box(-.549,.206,-.018,3.396,.254,.131,0x898277,M.STONE)
 entry(v,1.659,-.077,1.174,2.844,night,l,'530',false,2.427)
 v.box(0,3.418,0,4.612,1.154,.254,0x545751,M.STUCCO)
 for(let s of [-1,1])v.box(s*2.274,2.107,-.046,.152,4.18,.233,night,M.PLANK)
 let lab=pic('emerson-bare',353,107,(ctx,w,h)=>{
  ctx.strokeStyle='#fdfdfa';ctx.lineWidth=13;ctx.lineCap='square';ctx.lineJoin='round'
  ctx.beginPath()
  ctx.moveTo(25,89);ctx.lineTo(25,16);ctx.lineTo(48,16)
  ctx.bezierCurveTo(76,16,76,49,50,49);ctx.lineTo(29,49)
  ctx.lineTo(54,49);ctx.bezierCurveTo(79,49,80,89,50,89);ctx.lineTo(28,89)
  ctx.moveTo(96,88);ctx.lineTo(128,16);ctx.lineTo(161,88)
  ctx.moveTo(110,65);ctx.lineTo(144,65)
  ctx.moveTo(193,88);ctx.lineTo(193,16);ctx.lineTo(213,16)
  ctx.bezierCurveTo(243,16,244,56,207,56);ctx.lineTo(235,88)
  ctx.moveTo(322,16);ctx.lineTo(271,16);ctx.lineTo(271,88);ctx.lineTo(323,88)
  ctx.moveTo(272,52);ctx.lineTo(309,52);ctx.stroke()
 })
 for(let j=0;j<3;j++)v.front(.044,3.432,.134+j*.027,1.945,.618,j<2?0x9d9d99:paper,M.SIGN,lab)
 if(l){
  v.front(.594,1.427,.014,.492,.377,paper)
  sign(v,.594,1.509,.019,.413,.084,'BARE',night,'Sans',602,4)
  for(let i=0;i<3;i++)v.front(.563,1.432-i*.054,.02,.32-i*.017,.019,oak)
 }
 let sub=reveal(q,2.344,1.461,.161,3.973,.503,night,M.PLANK)
 sub.box(0,1.813,-.12,1.454,3.39,.183,0x312c23,M.METAL)
 sub.front(0,1.608,-.022,1.296,2.649,0x464139,M.GLASS)
 for(let x of [-.632,.63])sub.box(x,1.605,.028,.069,2.852,.079,iron,M.METAL)
 sub.box(0,3.473,.083,1.411,.546,.125,0x464444,M.METAL)
 sub.box(-.502,1.3,.089,.044,.637,.078,chrome,M.CHROME)
 sign(sub,0,2.721,.044,.406,.127,'532',linen,'Sans',543,4)
 for(let s of [-1,1])q.box(s*3.178,2.176,-.046,.276,4.298,.205,0xd1bf9f,M.STUCCO)
 q.box(1.484,2.036,-.193,.198,3.985,.496,night,M.STUCCO)
}

const spring=0x4ba4ae,ivory=0xfeecd2,cork=0xa68867
function roundel(){
 // Small relief over the projecting left end of the blue cabinet.
 return pic('emerson-roundel',144,144,(g,w,h)=>{
  g.fillStyle='#1d3438';g.beginPath();g.arc(72,72,70,0,TAU);g.fill()
  g.strokeStyle='#fcf1d0';g.lineWidth=5;g.beginPath();g.arc(72,72,66,0,TAU);g.stroke()
  g.beginPath();g.arc(72,72,61,0,TAU);g.clip()
  g.fillStyle='#f6ce8e';g.fillRect(0,0,w,h)
  let poly=(col,...pts)=>{g.fillStyle=col;g.beginPath();for(let i=0;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.closePath();g.fill()}
  poly('#c88461',15,150,76,108,127,101,140,155)
  poly('#384063',0,93,47,84,74,94,128,139,26,144)
  poly('#f5e4bc',42,84,77,73,92,121)
  poly('#997051',51,34,84,26,98,45,95,57,107,71,99,73,99,88,86,91,73,84,65,96,48,83,52,71,43,61)
  poly('#e9ad7c',69,36,90,39,97,51,94,59,105,69,97,72,96,84,83,82,68,70)
  poly('#3a3331',45,73,31,49,36,29,47,20,66,16,81,20,97,36,85,34,83,42,72,49,64,65,56,58,51,74)
  poly('#55423c',82,54,93,50,94,54,87,57)
  poly('#614537',88,76,97,75,96,78)
  poly('#303957',73,93,78,96,75,100,87,109,82,110)
 })
}
function smokeShopCabinet(f,l){
 const c=0x28272b
 f.box(0,5.14,-.115,4.528,3.478,.239,0xb3a081,M.STUCCO)
 f.box(0,6.981,-.047,4.541,.153,.288,0x634f36,M.STONE)
 f.box(0,5.961,.017,4.228,1.703,.119,0xe2dfcf,M.METAL)
 sign(f,0,6.027,.084,3.685,.59,'The New York Times',0x23272d,'Blackletter',437,1,false,true)
 sign(f,0,5.629,.085,2.197,.116,'DAILY   AND   SUNDAY',night,'Sans',575,14)
 for(let s of [-1,1]){
  f.box(s*2.116,5.565,.083,.059,2.671,.142,iron,M.METAL)
  f.box(s*2.097,4.483,.306,.135,.929,.668,c,M.METAL)
  if(l){
   f.pipe([s*1.922,5.617,.061],[s*1.937,4.73,.658],.02,c,M.METAL)
   f.box(s*2.151,4.393,.522,.051,1.22,.483,0x474445,M.METAL)
  }
 }
 f.box(.003,4.332,.534,4.277,1.119,.413,night,M.METAL)
 f.front(0,4.334,.743,4.222,1.073,spring,M.METAL)
 f.box(0,3.788,.751,4.226,.029,.054,silver,M.METAL)
 const mark=pic('emerson-macs',537,122,(g,w,h)=>{
  function lines(width,color){
   g.strokeStyle=color;g.lineWidth=width;g.lineJoin='round';g.lineCap='square';g.beginPath()
   g.moveTo(39,93);g.lineTo(39,49);g.bezierCurveTo(39,7,86,14,86,49);g.lineTo(86,93)
   g.moveTo(86,49);g.bezierCurveTo(86,14,134,8,134,49);g.lineTo(134,93)
   g.moveTo(187,93);g.lineTo(187,53);g.bezierCurveTo(187,7,249,7,249,53);g.lineTo(249,93)
   g.moveTo(188,68);g.lineTo(248,68)
   g.moveTo(361,31);g.bezierCurveTo(304,-11,278,93,334,94);g.lineTo(361,88)
   g.moveTo(391,37);g.lineTo(407,16)
   g.moveTo(498,30);g.bezierCurveTo(450,4,430,48,464,53);g.bezierCurveTo(524,60,491,113,448,87)
   g.stroke()
  }
  lines(24,'#64221c')
  lines(19,'#f04c3b')
  lines(7,'#ffb16b')
 })
 for(let j=0;j<=3;j++)f.front(.511,4.443,.747+j*.032,2.791,.761,j===3?0xfff3cf:0x835451,j===3?M.LIT:M.SIGN,mark)
 f.front(-1.457,4.641,.846,1.024,1.024,0xfde3cd,M.SIGN,roundel())
 sign(f,.956,3.934,.783,1.913,.325,'Smoke Shop',0xe3f4ed,'Script',440,0,true,true)
 if(l){
  for(let [x,y,X,Y] of [[-2.049,3.871,-2.049,4.791],[-2.049,4.791,2.053,4.791],[2.053,4.791,2.053,3.871],[-2.049,3.871,-.134,3.871],[1.931,3.871,2.053,3.871]]){
   f.pipe([x,y,.779],[X,Y,.779],.012,0xc0efee,M.GLOW,.012,5)
  }
  f.ring(-1.457,4.641,.858,.465,.465,.023,0xffefd8,M.GLOW,38,0,TAU)
  for(let j of [-1.894,-.327,1.911])f.pipe([j,3.612,.062],[j,3.873,.602],.036,0x555554,M.METAL,.029)
 }
}
function wineRacks(f,l){
 // Run the bottles and the small boxes along the right side of the
 // store and leave sight along the central aisle through the doors.
 let q=f.sub(1.962,-4.477,half),r=rng(534)
 const glass=[0x253b33,0x592b27,0x51402e,0x464128,0x394336]
 q.front(0,1.565,-.022,7.645,2.933,0x332516,M.PLANK)
 for(let j=0;j<5;j++){
  let y=.339+j*.436
  q.box(0,y,.16,7.643,.04,.372,cork,M.PLANK)
  if(!l)continue
  for(let i=0;i<13;i++){
   let p=q.sub(-3.534+i*.588,.227),c=r.pick(glass),d=r.pick([ivory,0xa63f30,0x789052,0xd4a257,0x9f8688]),h=r.b(.26,.337)
   if(j<2||i<3||l<2){
    p.box(0,y+.17,-.057,.567,.304,.166,c,M.MATTE,29)
    p.front(0,y+.161,.039,.512,.152,d)
    p.front(0,y+.154,.051,.246,.022,tint(c,.76))
   }else{
    for(let k=0;k<4;k++){
     const x=(k-1.5)*.128
     p.pole(x,0,y+.018,h*.72,.049,c,M.MATTE,.046,5,false)
     p.pole(x,0,y+.018+h*.72,.041,.046,c,M.MATTE,.021,5,false)
     p.pole(x,0,y+.056+h*.72,h*.282,.019,tint(c,1.3),M.METAL,.016,5)
     p.front(x,y+.139,.05,.078,.122,d)
    }
   }
   p.front(.117,y,.193,.098,.042,0xffebad)
  }
 }
}
function floorDisplay(f,l){
 const g=f.sub(.147,-4.591)
 g.box(0,.638,0,.744,.918,3.11,0x9b7656,M.PLANK)
 if(!l)return
 let r=rng(254)
 for(let z of [-.963,-.443,.237,.856,1.256]){
  let d=r.pick(mood)
  g.box(.182,1.183,z,.301,.149,.322,d,M.MATTE)
  for(let j=0;j<3;j++)g.box(-.166,1.164+r.b(-.013,.037),z+.102*(j-1),.279,.135,.092,r.pick(mood),M.MATTE)
 }
 for(let x of [-.232,0,.232]){
  g.box(x,.844,1.546,.213,.385,.114,r.pick([0x283d55,0xc6b68a,red]),M.MATTE)
  g.front(x,.826,1.609,.19,.286,ivory)
 }
}
function streetPapers(f,l){
 // Upright rack of folded papers beside the right jamb.
 let q=f.sub(1.767,.331,-.106)
 for(let s of [-1,1]){
  q.pipe([s*.207,.175,.156],[s*.207,1.261,-.136],.012,night,M.METAL,.012,5)
  q.pipe([s*.207,.175,-.133],[s*.207,.854,-.022],.011,night,M.METAL,.011,5)
 }
 for(let i=0;i<3;i++){
  let a=q.sub(0,.126-.088*i),y=.252+.333*i
  a.box(0,y,0,.437,.027,.289,ink,M.METAL)
  a.box(0,y+.094,-.047,.377,.147,.191,i===2?0xede2cd:0xb8b1a1,M.MATTE)
  if(l===2)for(let j=0;j<5;j++)a.front(0,y+.045+j*.024,.051,.378,.004,0x867e67)
  a.pipe([-.219,y+.053,.141],[.219,y+.053,.141],.009,night,M.METAL)
 }
 q.front(0,1.224,-.067,.462,.218,0xf2e8cc)
 sign(q,0,1.233,-.061,.371,.096,'PAPERS',ink,'Narrow',710,5)
}
const ink=0x252532
export function emerson534(b,rec,l){
 shell(b,rec,l,night,M.STUCCO,'E')
 let f=new Frame(b,-9.33,75.019,-half)
 smokeShopCabinet(f,l)
 f.box(0,3.453,-.116,4.371,.645,.248,0x252a2a,M.METAL)
 f.box(0,3.392,.049,4.283,.128,.186,0x494d4b,M.METAL)
 let signBlue=0x16579a
 shade(f,0,3.196,4.293,.093,1.419,signBlue,l,'The New York Times','Blackletter',0,.372,.343)
 let logo=pic('emerson-macs-blue',335,98,(c,w,h)=>textFit(c,'M A C ’ S',167,49,293,74,'Sans',734,'#fefbed',5))
 const a=f.sub(0,.096)
 a.b.quad(a.p(-1.308,2.711,1.343),a.p(1.308,2.711,1.343),a.p(1.308,3.085,.341),a.p(-1.308,3.085,.341),paper,M.SIGN,null,logo)
 for(let s of [-1,1])f.box(s*2.054,1.711,-.016,.198,3.421,.212,night,M.STUCCO)
 room(f,3.931,3.14,10.11,0x9d8668,0xb8956e,0xd1c2a2)
 for(let s of [-1,1]){
  let q=f.sub(s*1.451,0)
  glazing(q,0,1.073,.292,2.338,1,silver,l,.025,0,.05,.246)
  q.box(0,.237,0,1.129,.161,.118,silver,M.METAL)
  for(let i=0;i<(l?6:0);i++){
   let x=-.361*s+(i%2)*s*.215,y=1.546-(i>>1)*.251
   q.front(x,y,.038,.142,.128,[0x33599d,0xefdb89,0xb4312a,paper,0x732234,0x7aa087][(i+(s>0?2:0))%6])
   q.front(x,y,.045,.115,.067,i%2?bronze:linen)
   if(l===2)q.disk(x,y,.049,.032,.031,[paper,red,blue][i%3],M.MATTE,9)
  }
 }
 glazing(f,0,3.94,2.337,3.155,3,silver,l,0,0,.041,.38)
 entry(f,0,-.04,1.826,2.342,chrome,l,null,true,2.269)
 sign(f,0,2.253,.042,.302,.084,'534',linen,'Sans',610,8)
 f.flat(0,.166,-.735,1.85,.926,0x564c3f,M.FABRIC)
 f.front(-1.473,.747,-.012,.659,.407,0x486190,M.METAL)
 sign(f,-1.473,.757,.016,.538,.165,'OPEN',0xffd4bb,'Sans',715,4,true)
 wineRacks(f,l)
 floorDisplay(f,l)
 if(l){
  counter(f.sub(-1.454,-3.625),.784,1.164,5.316,0x4c3521,0xba9872)
  tablet(f,-1.326,-1.647,1.165,l)
  for(let j=-1;j<=1;j++){
   f.box(0,3.129,-2.366+j*1.826,.129,.054,1.531,0xffe6bb,M.GLOW)
   f.box(.671,3.129,-7.252+j*1.826,.186,.053,1.581,linen,M.GLOW)
   f.box(-1.016,3.128,-6.896+j*1.963,.108,.053,1.632,0xffe7c4,M.GLOW)
  }
  let r=rng(826)
  f.box(0,1.574,-9.878,3.85,2.768,.423,0x272524,M.METAL)
  for(let q of [-1.264,0,1.264]){
   f.box(q,2.495,-9.408,1.238,.296,.517,0x252a2e,M.METAL)
   sign(f,q,2.492,-9.138,.881,.132,q===0?'DRINKS':q<0?'COLD':'WATER',0xe1d6b8,'Narrow',666,5,true)
   for(let j=0;j<6;j++){
    let y=.441+j*.312
    f.box(q,y,-9.442,1.186,.041,.337,0x989988,M.METAL)
    for(let i=0;i<8;i++){
     let a=q+(i-3.5)*.134,H=r.b(.127,.237)
     const c=[0x35251e,0x312920,0x433b30,0x2c3431,0x48554e,0x41463e]
     f.box(a,y+H*.5+.023,-9.373,.117,H,.093,j<3?r.pick(c):0x314744,M.MATTE,29)
     f.front(a,y+.093,-9.321,.104,.068,r.pick([0xcca555,0x984623,0xe0e0d8,0x4e719c]),M.MATTE)
    }
   }
   glazing(f,q,1.218,.353,2.347,1,dark,l,-9.214,0,.048,.152)
  }
  f.sub(-1.945,-1.891,-half).front(0,1.915,0,3.002,1.88,0x382f27,M.PLANK)
  for(let j=0;j<4;j++){
   let y=1.39+.269*j
   f.box(-1.834,y,-2.216,.23,.031,3.657,bronze,M.METAL)
   for(let k=0;k<12;k++){
    let z=-.589-.287*k
    f.box(-1.827,y+.115,z,.143,.18,.24,r.pick([0x683618,0x785335,0x514134,0xc3a560]),M.PLANK)
    f.box(-1.751,y+.115,z,.014,.046,.213,0xced3b7,M.MATTE)
   }
  }
  f.box(-1.687,2.234,-1.903,.102,.054,2.986,0xffd7a4,M.GLOW)
  for(let [x,z] of [[-1.242,-.319],[-1.369,-.386],[-1.554,-.347],[-1.664,-.423]]){
   f.pole(x,z,.723,.493,.052,0x245032,M.GLASS,.044,7)
   f.pole(x,z,1.212,.136,.024,0x8d683e,M.METAL,.024,6)
   f.front(x,.977,z+.058,.083,.204,ivory,M.MATTE)
  }
  for(let j=-1;j<=1;j++){
   f.box(-1.455,.535+j*.121,-.322,.569,.112,.456,0x936b46,M.MATTE)
   f.front(-1.452,.531+j*.121,-.09,.452,.037,linen)
  }
  streetPapers(f,l)
 }
 const gate=f.sub(-3.475,-.465)
 for(let y of [1.144,2.378])gate.box(0,y,0,2.628,.106,.091,iron,M.METAL)
 for(let i=-11;i<=11;i++)gate.box(i*.113,1.249,.002,.025,2.289,.038,iron,M.METAL,29)
 gate.box(0,1.539,.023,.531,.246,.021,0xebe7dc)
 sign(gate,0,1.551,.036,.49,.132,'PRIVATE',0x85402c,'Narrow',700,6)
}

function nailStation(a,l,k){
 // Pairs of thin black arch frames, individual stone counters and the
 // wall pattern behind them. The black faucets return over the basins.
 let sand=0xe9dac4
 a.arch(0,.908,.122,1.293,1.664,dark,M.METAL,18)
 a.arch(0,.926,.13,1.249,1.625,0xaaa393,M.GLASS,18)
 a.box(0,.649,.322,1.475,.881,.659,0xdaccb4,M.PLANK)
 a.box(0,1.102,.35,1.498,.062,.727,0x282723,M.STONE)
 a.box(0,.99,1.57,1.492,.052,.56,sand,M.STONE)
 for(let i of [-1,1])a.box(.632*i,.578,1.563,.048,.824,.54,ivory,M.METAL)
 if(l)for(let i=0;i<4;i++){
  let y=.413+.186*i
  a.front(0,y,.657,1.368,.162,0xe3dac9,M.PLANK)
  a.box(0,y+.042,.672,.13,.016,.031,night,M.METAL)
 }
 a.pole(-.437,1.51,1.014,.439,.023,night,M.METAL)
 a.pipe([-.437,1.453,1.51],[-.437,1.453,1.672],.032,night,M.METAL)
 a.pole(-.437,1.672,1.402,.065,.023,night,M.METAL)
 stool(a.sub(.139,2.173,pi+(k%2?-.038:.037)),.627,0xefdfc9,l)
 a.pole(-.039,.985,.161,.385,.048,chrome,M.CHROME)
 a.pole(-.039,.985,.549,.073,.165,dark,M.FABRIC,.154,9)
 if(l===2){
  a.pole(.364,1.573,1.014,.069,.081,0xccb795,M.METAL,.069)
  for(let i=0;i<4;i++)a.pole(.172*i-.2,.529,1.143,.073,.034,mood[(i+k)%6],M.GLASS,.033,7)
  if(k===0)flowers(a.sub(.433,.429),1.139,l,.371)
 }
}
function blossoms(f,l){
 let q=f.sub(.073,-2.06)
 function twig(a,b,h=.042){q.pipe([...a,-.063],[...b,-.068],h,0x69472c,M.PLANK,h*.67,5)}
 twig([-3.512,2.994],[-1.418,3.208]);twig([-1.422,3.211],[.329,2.974],.031)
 twig([.333,2.975],[1.343,3.17],.021);twig([1.347,3.17],[2.479,3.064],.021)
 twig([2.478,3.067],[3.318,3.399],.041)
 if(l===2)for(let [x,y] of [[-2.672,3.067],[-1.401,3.217],[-.272,3.056],[1.449,3.15],[2.516,3.079]]){
  twig([x,y],[x-.128,y-.123],.019)
  twig([x-.130,y-.12],[x-.266,y-.292],.011)
  for(let k=0;k<4;k++)q.ball(x-.126-k*.04,y-.184-k*.046,-.073-.017*k,.031,0x5d5b35,M.MATTE,.049,.01,4)
 }
}
export function nailShop(q,l){
 const wine=0x572934,ash=0x4a4643
 q.box(0,3.678,-.04,7.171,1.084,.163,0xe4daca,M.STUCCO)
 room(q,6.884,3.542,9.917,0xf6dfb8,0x3e3630,0xfff2d9)
 q.box(0,3.331,-2.116,6.816,1.096,.328,0xdec9a4,M.STUCCO)
 blossoms(q,l)
 counter(q.sub(-2.363,-1.381),1.536,1.218,.614,0xd8b184,0xeee7cf)
 tablet(q,-2.014,-1.384,1.218,l)
 for(let s of [-1,1]){
  let f=q.sub(s*3.387,-6.02,s*half)
  f.box(0,2.154,0,7.158,1.959,.2,0xcaac86,M.STONE)
  if(l){
   let motif=pic('emerson-lattice',366,112,(g,w,h)=>{
    g.strokeStyle='#785c42';g.lineWidth=1.7
    for(let i=0;i<=36;i++)for(let j=0;j<=11;j++){
     let x=i*10+j%2*5,y=j*10
     g.beginPath();g.moveTo(x-3,y-3);g.lineTo(x+3,y+3);g.moveTo(x-3,y+3);g.lineTo(x+3,y-3);g.stroke()
    }
   })
   f.front(0,2.147,.106,7.137,1.951,0xfde5c7,M.SIGN,motif)
   f.box(0,3.131,.212,7.379,.042,.066,0xffdc9e,M.GLOW)
  }
  for(let k=0;k<4;k++)nailStation(f.sub((k-1.5)*1.564,.004),l,k)
  if(l)for(let k=0;k<6;k++)q.box(s*1.158,3.532,-1.213-k*1.476,.201,.054,.233,0xffeed8,M.GLOW)
 }
 q.box(0,1.889,-9.752,3.096,3.234,.19,0x655643,M.PLANK)
 if(l){
  let mark=q.sub(.595,-5.674)
  mark.pole(0,0,2.052,1.511,.016,bronze,M.METAL)
  mark.disk(0,2.333,.023,.463,.462,0x946847,M.METAL,23)
  mark.disk(0,2.333,.026,.445,.447,0xb79871,M.METAL,23)
  sign(mark,0,2.411,.031,.639,.104,'k i t c h e n',paper,'Sans',455)
  sign(mark,0,2.268,.031,.658,.126,'nail bar',paper,'Sans',429,4)
 }
 const r=reveal(q,-.712,1.174,.166,2.927,.436,ash,M.PLANK)
 entry(r,-.016,.017,1.142,2.783,wine,l,'540',false,2.409,.166)
 for(let [x,d] of [[-2.386,2.051],[1.59,3.365]]){
  glazing(q,x,d,.514,2.646,2,wine,l,-.026,0,.076,.249)
  q.box(x,.343,-.061,d,.411,.189,0x56584c,M.PLANK)
  q.box(x,2.93,-.014,d,.483,.156,0xb29d91,M.GLASS)
  if(l)for(let j=0;j<13;j++)q.front(x,2.722+j*.033,.082,d,.011,0x4d4f45)
 }
 q.box(0,3.564,.018,7.142,.759,.186,0xe3ddce,M.PLANK)
 sign(q,0,3.55,.125,5.703,.471,'KITCHEN  NAIL  BAR',0x503729,'Sans',491,8,false,true)
 for(let x of [-3.452,-1.33,-.089,3.384])q.box(x,1.661,0,.182,3.154,.186,wine,M.PLANK)
}
const sun=0xf6a909,leaf=0x527236
function potTable(f,l){
 f.box(0,.925,0,1.447,.075,.845,0xce8b4d,M.PLANK)
 for(let s of [-1,1]){
  f.pole(.467*s,0,.15,.769,.042,dark,M.METAL)
  f.box(.467*s,.207,0,.1,.073,.672,dark,M.METAL)
  for(let k of [-1,1]){
   stool(f.sub(.393*s,k*.699,k<0?.116:pi-.152),.621,0xe8a731,l)
   if(!l)continue
   f.pole(.416*s,.223*k,.962,.096,.066,0x263748,M.METAL,.097,9)
   f.pole(.416*s,.223*k,1.056,.013,.097,gold,M.METAL,.101,9)
   f.pole(.416*s,.223*k,1.059,.013,.089,0x2a221c,M.MATTE,.087,9)
   if(l===2)for(let j=0;j<2;j++)f.box(.55*s+j*.026,.975,.228*k,.011,.011,.229,gold,M.PLANK)
  }
 }
}
function teaService(f,l){
 room(f,6.799,3.337,9.822,0xf7ecd0,0x9f6740,0xe3d9c5)
 const r=rng(544)
 for(let k of [-1,0,1]){
  let a=f.sub(k*1.496,-9.632)
  a.arch(0,1.019,.051,1.358,1.729,k===0?0x99a598:0xdbb986,M.MAPLE,17)
  a.box(0,1.654,.134,1.369,.052,.223,ivory,M.STONE)
  if(l)for(let i=0;i<6;i++)a.pole((i-2.5)*.132,.157,1.681,.149,.047,k===0?linen:0xf2c2a8,M.MATTE,.061,7)
  a.pole(0,1.991,2.353,.966,.012,dark,M.METAL)
  a.pole(0,1.991,2.327,.128,.118,night,M.METAL,.113)
  a.pole(0,1.991,2.313,.023,.113,linen,M.GLOW,.113)
 }
 counter(f.sub(0,-7.192),6.05,1.238,.776,0xb97743,0x362825)
 f.box(.36,1.331,-7.213,3.751,.208,.285,0x483527,M.PLANK)
 if(l){
  for(let i=-28;i<=28;i++)f.box(i*.104,.719,-6.791,.053,.948,.032,0xca915c,M.PLANK,29)
  for(let j=0;j<16;j++)f.ball(.36+(j-7.5)*.236,1.461,-7.209,.167,r.pick([leaf,0x365a28,0x424d24]),M.MATTE,r.b(.071,.222),.112,6)
  tablet(f,-2.131,-7.147,1.238,l)
 }
 for(let s of [-1,1]){
  potTable(f.sub(s*1.728,-1.672,.02*s),l)
  if(l)potTable(f.sub(s*1.804,-4.103),l)
  if(l)for(let j of [-1.109,-3.474,-6.138])f.box(s*1.918,3.312,j,.268,.037,.249,0xffedcd,M.GLOW)
 }
}
function menu544(q,l){
 let poster=pic('emerson-hottea',106,205,(c,w,h)=>{
  c.fillStyle='#302422';c.fillRect(0,0,w,h)
  c.strokeStyle='#bca77d';c.lineWidth=2;c.strokeRect(6,7,94,190)
  textFit(c,'HE&C TEA',53,26,83,12,'Sans',685,'#f0d7a7',4)
  textFit(c,'+ POT',53,42,69,14,'Sans',691,'#f5ece1',3)
  c.fillStyle='#efe5ca';c.fillRect(31,84,41,57)
  c.fillStyle='#ba594c';c.fillRect(31,91,41,36)
  c.fillStyle='#d6c8a7';c.fillRect(28,79,47,9)
  c.fillStyle='#f1dcaa';c.fillRect(57,63,6,16)
  for(let k=0;k<8;k++){
   c.fillStyle=k%2?'#de7264':'#9f3c36'
   c.beginPath();c.arc(39+(k%4)*8,101+(k>>2)*11,5,0,TAU);c.fill()
  }
  textFit(c,'ORDER NOW',53,165,86,14,'Sans',676,'#fff0d6')
  textFit(c,'544  EMERSON',53,185,69,8,'Sans',507,'#e2ba87')
 })
 q.front(0,1.71,.053,.498,.944,0xeed2b0,M.SIGN,poster)
 q.front(0,1.066,.048,.422,.125,blue,M.MATTE)
 sign(q,0,1.066,.058,.368,.083,'NOTICE',paper,'Sans',662,4)
}
function sidewalkTea(f,l){
 for(let s of [-1,1]){
  let p=f.sub(s*2.165,.52)
  p.box(0,.928,0,.673,.057,.672,sun,M.METAL)
  for(let d of [-1,1]){
   for(let k of [-1,1])p.pipe([d*.331,.147,k*.326],[d*.251,.919,k*.248],.018,sun,M.METAL)
   let t=p.sub(d*.64,-.056,half*d)
   t.box(0,.624,0,.389,.036,.369,night,M.METAL)
   for(let j of [-1,1]){
    t.pipe([j*.195,.148,-.186],[j*.18,.903,-.164],.014,dark,M.METAL)
    t.pipe([j*.205,.148,.211],[j*.18,.624,.153],.014,dark,M.METAL)
   }
   t.pipe([-.177,.91,-.163],[.177,.91,-.163],.026,night,M.METAL)
  }
  let a=f.sub(1.136*s,.263)
  a.box(0,.96,0,.312,.039,.322,0xa8843d,M.METAL)
  for(let i of [-1,1])for(let j of [-1,1])a.pole(i*.129,j*.133,.151,.803,.012,gold,M.METAL,.011,6)
  if(l)flowers(a,.971,l,.762,16,544+s)
  let v=f.sub(s*3.269,.287)
  v.box(0,.409,0,.429,.509,.439,0xdc6e26,M.MATTE)
  bush(v,0,.661,0,.239,.434,leaf,rng(74+s),l)
 }
}
export function teaPot(f,l){
 teaService(f,l)
 for(let s of [-1,1]){
  f.box(s*2.217,.428,-.034,2.376,.683,.231,0xd3b38c,M.STUCCO)
  glazing(f,s*2.211,2.304,.746,2.631,3,dark,l,.005,0,.06,.279)
  if(l){
   f.box(s*1.444,1.714,-.069,.525,1.779,.131,sun,M.METAL)
   menu544(f.sub(s*2.216,0))
  }
 }
 let t=reveal(f,0,2.024,.162,2.661,.513,putty,M.STUCCO)
 entry(t,0,0,1.945,2.627,bronze,l,null,true,2.49)
 f.box(0,2.678,.061,6.803,.173,.433,bisque,M.STUCCO)
 sign(f,0,2.681,.293,.387,.101,'544',night,'Sans',594,9)
 f.box(0,2.922,-.136,6.879,.424,.227,0x9e805b,M.STUCCO)
 for(let j=-10;j<=10;j++)for(let k=0;k<8;k++){
  let x=(j-.5+k/8)*.322,X=x+.322/8,y=2.747+.148*sin(k*pi/8),Y=2.747+.148*sin((k+1)*pi/8)
  f.b.quad(f.p(x,y,.236),f.p(X,Y,.236),f.p(X,3.244,.236),f.p(x,3.244,.236),paper,M.STUCCO)
  f.b.quad(f.p(x,y,-.028),f.p(X,Y,-.028),f.p(X,Y,.236),f.p(x,y,.236),0xe1c18d,M.STUCCO)
 }
 let mark=pic('emerson-teapot',217,195,(c,w,h)=>{
  textFit(c,'HE&C TEA',104,81,205,33,'Sans',690,'#f3eadc',3)
  textFit(c,'+   POT',113,118,158,34,'Sans',685,'#f1e9e1')
  c.beginPath();c.arc(148,91,56,1.13*pi,2.46*pi);c.strokeStyle='#e3d3bc';c.lineWidth=1.6;c.stroke()
 })
 blade(f,-3.306,4.467,.163,.924,.748,.697,night,mark,ivory,l)
 for(let i=1;i<=3;i++)sign(f,0,3.595,.097+i*.038,1.969,.278,'HE&C TEA + POT',i===3?0x181a18:0x765a48,'Sans',751,0,false,true)
 for(let i of [-1,1])f.pipe([i*1.012,3.591,.001],[i*1.013,3.59,.226],.025,silver,M.METAL)
 for(let j=-2;j<=2;j++)f.pole(j*1.276,.527,6.856,.061,.083,0xffe2b5,M.GLOW,.089,8)
 sidewalkTea(f,l)
}
export function emersonDisplayWalls(g){
 // Passage gate, news rack, hot pot chairs and pots.
 g.wall(-9.793,77.218,-9.793,79.819,.052)
 g.disc(-8.989,73.247,.22)
 for(let s of [-1,1]){
  g.wall(-8.712,99.136+s*1.558,-8.712,99.136+s*2.771,.341)
  g.disc(-8.938,99.136+s*1.136,.207)
  g.disc(-8.926,99.136+s*3.269,.245)
 }
}

export function emersonDisplayGuests(at){
 const q=new Frame(null,-9.36,69.076,-half,.162)
 let t=q.sub(-1.595,-2.901)
 at(t,-.719,1.104,.054,0,37)
 at(t,.719,1.104,pi-.075,0,31)
 at(q,.539,-6.758,1.75,1,24)
 const shop=new Frame(null,-9.33,75.019,-half,.162)
 at(shop,.991,-3.108,-.168,2,20)
 const salon=new Frame(null,-9.253,91.469,-half,.162)
 let s=salon.sub(3.387,-6.02,half)
 at(s,2.485,2.177,-half-.037,0,32)
 at(s,.921,2.177,-half+.037,0,47)
 at(s,.743,.989,half,0,23)
 at(salon,-1.807,-2.032,1.667,1,36)
 const f=new Frame(null,-9.211,99.136,-half,.162)
 for(let [x,z,k,a,b]of [[-1.728,-1.672,-.02,32,37],[1.804,-4.103,0,27,28]]){
  const h=f.sub(x,z,k)
  at(h,-.393,-.699,half+.116,0,a)
  at(h,-.393,.699,-half-.152,0,b)
 }
 at(f,-1.715,-8.153,1.36,1,34)
}
