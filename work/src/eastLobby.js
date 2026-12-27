// Ground-level glass is transparent. Rooms and furniture are built behind it
// so the player can see people in the opposite court through the lobby.
import {M,rng,pi,tint} from './palette.js'
import {paper,iron,silver,bronze,pane} from './millwork.js'
import {pic,sign} from './atlas.js'
import {entry,glazing,glass,tablet,displayCase,counter} from './display.js'
import {sides,letters} from './eastMasonry.js'
import {bush} from './garden.js'

const onyx=0x383833,nickel=0x86817b,oak=0xc7a47e,steam=0xf0dac1,slab=0xcebaa5,brick=0xad593b
const concrete=0xb4a89b,top=3.52
function bottle(){
 return pic('east:blue-bottle',84,169,(ctx,w,h)=>{
  ctx.fillStyle='#00a8dd'
  ctx.beginPath()
  ctx.moveTo(21,7)
  ctx.quadraticCurveTo(21,2,26,2)
  ctx.lineTo(58,2)
  ctx.quadraticCurveTo(63,2,63,7)
  ctx.lineTo(63,17)
  ctx.lineTo(59,19)
  ctx.bezierCurveTo(61,48,81,65,81,87)
  ctx.lineTo(81,156)
  ctx.quadraticCurveTo(81,167,70,167)
  ctx.lineTo(14,167)
  ctx.quadraticCurveTo(3,167,3,156)
  ctx.lineTo(3,87)
  ctx.bezierCurveTo(3,65,23,48,25,19)
  ctx.lineTo(21,17)
  ctx.fill()
 })
}

function stool(q,x,z,l,a){
 const f=q.sub(x,z,a)
 f.pole(0,0,.587,.035,.179,iron,M.METAL,.176,9)
 f.box(0,.89,-.209,.36,.086,.039,iron,M.METAL)
 if(l===1)f.box(0,.377,0,.075,.428,.079,iron,M.METAL)
 else for(let s of sides){
  f.pipe([s*.118,.576,.096],[s*.163,.161,.145],.016,iron,M.METAL,.014,5)
  f.pipe([s*.142,.161,-.146],[s*.141,.872,-.214],.016,iron,M.METAL,.017,5)
 }
}

function mill(f,l){
 f.box(0,1.233,0,.266,.123,.328,iron,M.METAL)
 f.box(0,1.418,-.052,.185,.352,.206,onyx,M.METAL)
 f.pole(0,0,1.53,.172,.109,0x575451,M.CHROME,.106,9)
 f.pole(0,0,1.693,.11,.061,0x584138,M.GLASS,.137,9)
 f.pole(0,0,1.797,.153,.137,0x433833,M.GLASS,.134,9)
 f.pole(0,0,1.95,.023,.139,iron,M.METAL,.14,9)
 if(l===2){
  f.front(0,1.486,.059,.111,.041,0x87ebf8,M.GLOW)
  f.box(0,1.416,.099,.073,.047,.107,nickel,M.CHROME)
  f.pole(0,.124,1.276,.119,.052,silver,M.CHROME,.069,8)
 }
}
function coffeeBar(f,l){
 // Warm wood cabinet inset into the stone core. Glazed tile wraps both
 // returns of the counter and the dark steel top has a raised nosing.
 const q=f.sub(0,-4.228),c=0xb2a092
 q.box(0,2.612,-1.527,4.355,1.363,1.001,oak,M.MAPLE)
 q.box(0,1.503,-1.649,4.344,1.049,.64,nickel,M.CHROME)
 q.box(0,2.791,.191,5.944,.753,2.964,paper,M.STUCCO)
 q.box(0,2.368,.911,5.339,.057,.077,iron,M.METAL)
 q.box(0,.625,.163,5.856,.944,.677,c,M.TILE)
 for(let s of sides)q.box(s*2.613,.638,-.97,.63,.975,2.1,c,M.TILE)
 q.box(0,1.111,.163,5.902,.064,.705,0x928379,M.CHROME)
 for(let s of sides)q.box(s*2.626,1.111,-.975,.709,.064,1.602,nickel,M.CHROME)
 if(!l)return
 for(let i=-2;i<=2;i++){
  let u=i*1.093
  q.pole(u,.922,2.266,.114,.014,nickel,M.CHROME,.014,6)
  q.ball(u,2.233,.922,.098,0xffecca,M.GLOW,.099,.097,10)
 }
 for(let j=-1;j<=1;j++){
  let x=j*.447
  q.box(x,2.157,-.967,.418,.664,.063,steam,M.MAPLE)
  for(let i=0;i<8;i++){
   let w=[.234,.132,.266,.199][(i+1+j)%4]
   q.front(x-.183+w/2,2.412-i*.068,-.933,w,.023,0x4c3b32)
   q.front(x+.144,2.412-i*.068,-.933,.053,.023,0x433930)
  }
 }
 // Espresso machine and two condiment stations.
 q.box(.369,1.442,-.358,.862,.263,.564,silver,M.CHROME)
 q.box(.369,1.288,-.428,.685,.281,.349,onyx,M.METAL)
 q.box(.369,1.54,-.358,.898,.052,.618,silver,M.CHROME)
 for(let i=0;i<4;i++){
  let x=.06+i*.184
  q.box(x,1.339,-.09,.124,.091,.151,0x5a5954,M.CHROME)
  q.pole(x,.035,1.239,.098,.034,iron,M.METAL,.032,5)
  q.pole(x,-.25,1.575,.082,.042,paper,M.STONE,.055,8)
 }
 for(let s of sides)mill(q.sub(.38+s*.707,.231),l)
 tablet(q,-2.398,.309,1.15,l,2)
 displayCase(q,-1.528,.208,1.066,.527,.477,1.12,l)
 if(l===2){
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){
   q.ball(-1.879+.242*i,1.181+j*.226,.253,.102,[0xae6f3e,0xbd8051,0xf1c584][(i+j)%3],M.BRICK,.073,.086,6)
  }
  for(let j=0;j<5;j++){
   let x=1.493+j*.156
   q.pole(x,.246,1.144,.095+.032*j,.049,paper,M.STONE,.064,7)
   q.pole(x,.246,1.239+.032*j,.012,.067,0xf0e1cb,M.STONE,.067,7)
  }
  for(let i=-16;i<=16;i++)q.front(.176*i,.612,.505,.009,.833,0xddd2c2)
  for(let i=0;i<5;i++)q.front(0,.271+i*.171,.508,5.824,.009,0xddd2c2)
 }
}
function bottleLounge(f,l){
 coffeeBar(f,l)
 if(!l)return
 for(let i=-1;i<=1;i++){
  let x=i*2.168
  const z=-1.474+(i===0?.152:0)
  f.pole(x,z,.161,.032,.214,iron,M.METAL,.221,9)
  f.pole(x,z,.172,.727,.043,iron,M.METAL,.036,7)
  f.pole(x,z,.88,.042,.383,onyx,M.METAL,.382,15)
  for(let s of sides)stool(f,x+s*.68,z-.114*s,l,s*1.288)
  if(i!==-1){
   f.pole(x+.147,z,.92,.111,.047,paper,M.CONCRETE,.061,8)
   f.pole(x+.147,z,1.03,.019,.063,iron,M.METAL,.064,8)
   sign(f,x+.147,.972,z+.058,.028,.061,bottle(),0xffffff)
  }
 }
}


function properFood(f,l){
 const tintGreen=0x35634a
 f.box(0,2.633,-4.145,4.642,.564,1.212,0xfff2d9,M.TILE)
 letters(f,0,2.661,-3.522,2.815,.303,'PROPER FOOD',tintGreen,'Sans',745,9)
 f.box(0,1.246,-4.127,4.697,2.221,1.118,0x363934,M.METAL)
 if(!l)return
 const R=rng(525.2)
 for(let j=0;j<4;j++){
  const y=.547+.383*j
  f.box(0,y,-3.419,4.388,.045,.573,silver,M.METAL)
  f.front(0,y-.034,-3.124,4.227,.022,0xffe3b9,M.GLOW)
  for(let k=0;k<10;k++){
   let x=(k-4.5)*.399
   f.box(x,y+.116,-3.368,.303,.183,.264,R.pick([0xcfaa82,0x817f4c,0xda965e,0x889558]),M.STONE)
   f.front(x,y+.116,-3.226,.128,.167,0xf4ead8)
   if(l===2)f.box(x,y+.215,-3.368,.318,.027,.269,0xdec69c,M.METAL)
  }
 }
 for(let x of [-2.208,-.733,.733,2.208])f.box(x,1.388,-3.091,.031,1.993,.058,tintGreen,M.METAL)
 glass(f,0,4.379,.512,2.329,-3.114,.227)
 counter(f.sub(-2.219,-1.921),1.681,1.105,.637,tintGreen,oak,M.TILE)
 tablet(f,-2.488,-1.885,1.142,l)
}

function reception(f,l){
 const q=f.sub(-1.454,-6.827,-.11)
 q.box(0,1.822,-1.306,3.405,3.337,.407,0x445b33,M.CONCRETE)
 counter(q,3.082,1.18,.855,0x9d502e,slab,M.PLANK)
 if(l){
  const R=rng(552)
  for(let i=0;i<10;i++)for(let j=0;j<6;j++){
   let x=(i-4.5)*.329,y=.561+j*.466
   bush(q,x,y,-1.082,.242,.256,R.pick([0x547438,0x819850,0x60854d,0x3d6238,0x557b3a]),R,l)
  }
  tablet(q,.52,-.161,1.177,l)
  for(let x of [-1.156,1.212])q.front(x,.711,.431,.021,.819,0x874b2d)
  q.pole(-1.194,.069,1.197,.215,.061,paper,M.STONE,.096,8)
  bush(q,-1.194,1.514,.075,.157,.201,0x5e7c35,R,l,0xede8cf)
 }
 f.box(0,1.823,-10.887,11.752,3.348,4.459,0xe6d3bb,M.TRAVERTINE)
 for(let a=-1;a<=1;a++){
  let u=a*2.162
  f.box(u,1.483,-8.625,1.762,2.674,.132,0x796f63,M.METAL)
  for(let s of sides)f.box(u+s*.387,1.418,-8.528,.744,2.416,.086,0x998f82,M.METAL,29)
  f.front(u,2.687,-8.551,.251,.096,iron)
  f.front(u,2.686,-8.548,.099,.037,0xfbd6b4,M.GLOW)
 }
 if(!l)return
 // Built-in redwood slats above the elevator lobby.
 for(let i=0;i<22;i++)f.box((i-10.5)*.423,3.201,-6.436,.162,.256,4.386,0xb8704c,M.MAPLE)
 const v=f.sub(2.22,-3.553,1.391)
 v.box(0,.43,0,2.253,.423,.939,brick,M.FABRIC)
 v.box(0,.77,-.398,2.279,.651,.182,tint(brick,.897),M.FABRIC)
 for(let s of sides){
  v.box(s*.963,.717,.039,.225,.374,.788,brick,M.FABRIC)
  v.box(s*.723,.809,-.212,.317,.37,.149,0x416b7f,M.FABRIC)
 }
 v.box(0,.495,.976,1.604,.092,.559,slab,M.TRAVERTINE)
 v.box(0,.317,.976,1.278,.299,.367,0x817366,M.METAL)
}

function portal(q,l,w,back){
 const dw=4.101
 for(let s of sides){
  glazing(q,s*(w+dw)/4,(w-dw)/2,.169,top,1,onyx,l,-.054,2.622,.068,.302)
  entry(q,s*dw/4,-.079,dw/2,top,onyx,l,'',true,2.639,.166,true)
 }
 q.box(0,.169,-.617,dw+.45,.047,1.227,iron,M.FABRIC)
 if(back)return
 // Twin steel outriggers, a laminated glass roof and a shadow line between
 // every pair of rafters. The outer knife edge faces the street.
 q.box(0,3.228,1.781,7.298,.08,3.816,0x91a199,M.GLASS)
 q.box(0,3.304,3.727,7.281,.187,.114,onyx,M.METAL)
 q.box(0,3.249,3.789,7.324,.034,.081,0xb7b2a6,M.CHROME)
 for(let i=0;i<6;i++){
  let x=(i-2.5)*1.428
  q.beam([x,3.601,-.051],[x,3.321,3.683],.134,.119,onyx,M.METAL)
  q.box(x,3.284,1.791,.074,.093,3.912,nickel,M.METAL)
  if(l&&i%2)q.box(x-.631,3.161,1.696,.058,.031,2.426,0xffdfae,M.GLOW)
 }
 letters(q,0,2.926,.034,1.262,.355,'525',paper,'Sans',510,12)
 for(let s of sides){
  q.front(s*3.716,1.531,.565,.224,.497,onyx,M.METAL)
  if(l)q.front(s*3.716,1.751,.569,.163,.025,0xffeabb,M.GLOW)
 }
}

export function towerLobby(f,l,bay){
 const width=bay*3,opening=bay-1.024,w=width*.5
 f.box(0,.123,0,width+.11,.076,width+.11,0xcbbfb0,M.TERRAZZO)
 f.box(0,3.552,0,width,.069,width,concrete,M.CONCRETE)
 if(l){
  for(let i=1;i<24;i++)for(let a of [0,pi/2])f.sub(0,0,a).box((i-12)*width/24,3.436,0,.123,.172,width-.181,0xc7bbae,M.AGGREGATE)
  for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
   let x=i*2.162,z=j*2.162
   f.pole(x,z,3.324,.073,.094,0x796851,M.METAL,.113,8)
   f.pole(x,z,3.318,.013,.064,0xffe1bb,M.GLOW,.067,8)
  }
 }
 for(let j=0;j<4;j++){
  const q=f.sub(0,0,-j*pi/2).sub(0,w)
  for(let i=-1;i<=1;i++){
   const x=i*bay
   if(!i&&j%2===0)portal(q,l,opening,j===2)
   else if(j===1&&i===0){
    const a=q.sub(x,0)
    entry(a,0,0,2.06,top,onyx,l,'',true,2.613,.165,true)
    for(let s of sides)glazing(a,s*(opening+2.06)/4,(opening-2.06)/2,.173,top,1,onyx,l,0,2.612,.052,.316)
    sign(a,.531,1.601,.078,.119,.232,bottle())
   }else{
    glazing(q,x,opening,.168,top,4,onyx,l,0,0,.066,.285)
    if(j===0&&i===1||j===1&&i===-1)sign(q,x-opening*.126,1.789,.043,.281,.548,bottle())
   }
  }
  for(let i=0;i<4;i++){
   const x=(i-1.5)*bay
   q.box(x,1.816,-.34,1.141,3.493,.813,concrete,M.AGGREGATE)
  }
 }
 reception(f.sub(0,w),l)
 bottleLounge(f.sub(bay,w),l)
 properFood(f.sub(-bay,w),l)
 // Rear tenant space on the far side of the lift core.
 f.box(0,1.731,-4.64,15.146,3.178,6.082,0xd8cab8,M.TRAVERTINE)
 for(let s of sides){
  const q=f.sub(s*7.588,-4.651,-s*pi/2)
  pane(q,0,4.676,.612,2.867,3,bronze,23,l,.042)
 }
}

