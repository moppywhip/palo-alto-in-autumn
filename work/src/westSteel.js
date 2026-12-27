import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

import {queen} from './queen.js'

// These roofs project over the sidewalk. The pedestrian boundary instead
// follows the office walls, including the recessed studio entry.
const zinc=0xb7b6af,bronzeGray=0x747168,bright=0xe9e6dc,weather=0xa19e94,steel=0x555b59,metal=0x353533
const glassBox=59275,lab=59692,mezzanine=68024
function walls(r){
 let p=r[4].slice()
 if(r[0]===glassBox){
  p[12]=-94.859;p[14]=-94.742
  p[16]=-116.378;p[18]=-116.327
 }else if(r[0]===lab){
  p[0]=-93.833;p[2]=-93.966
 }else if(r[0]===mezzanine){
  p[0]=-93.481;p[2]=-94.228;p[4]=-94.281;p[18]=-93.358
 }
 return p
}
export function steelFoot(g,r){
 if(![glassBox,lab,mezzanine].includes(r[0]))return false
 let p=walls(r)
 if(r[0]===lab){
  const e=edge(p,0),f=new Frame(null,e.cx,e.cz,e.a)
  p.splice(2,0,...[-2.325,-2.325,2.325,2.325].flatMap((x,k)=>{
   const [X,,Z]=f.p(x,0,k===0||k===3?0:-1.121)
   return [X,Z]
  }))
 }
 g.poly(p,.128)
 return true
}
function led(q,x,z,y,w){
 q.box(x,y,z,w,.067,.081,steel,M.METAL)
 q.box(x,y-.029,z,w-.137,.054,.089,0xffdea4,M.GLOW)
}
function monitor(q,x,z,y,l){
 q.box(x,y+.358,z,.626,.361,.059,cut,M.METAL)
 q.box(x,y+.171,z,.047,.341,.054,zinc,M.METAL)
 q.box(x,y+.022,z+.088,.371,.029,.288,steel,M.METAL)
 if(l===2){
  q.front(x,y+.358,z+.034,.572,.298,0x59768a,M.MATTE)
  q.box(x,y+.026,z+.343,.479,.038,.129,cut,M.METAL)
  for(let j=0;j<3;j++)q.box(x+.023,y+.371-j*.078,z+.039,.283-.051*j,.015,.013,0xacc4c4,M.METAL)
 }
}
const cut=0x252a2b,trim=0x6b665e
function desks(v,l){
 if(!l)return
 const wood=0xc1986c
 v.box(0,.914,0,3.386,.063,1.433,wood,M.PLANK)
 for(let d of [-1,1])for(let s of [-1,1]){
  v.box(1.458*d,.541,s*.576,.093,.729,.086,steel,M.METAL)
  const p=v.sub(.827*d,0,s<0?pi:0)
  monitor(p,-.017,.153,.949,l)
  p.box(.084,.638,1.017,.631,.089,.572,0x4c5757,M.FABRIC)
  p.box(.084,.949,1.315,.579,.625,.136,0x494842,M.FABRIC)
  p.pole(.087,.994,.236,.423,.042,zinc,M.CHROME)
  if(l===2)for(let a=0;a<4;a++){
   let t=1.571*a
   p.pipe([.077,.283,.994],[.077+cos(t)*.339,.233,.994+sin(t)*.339],.028,cut,M.METAL)
  }
 }
}
function glazingBay(v,w,l){
 v.box(0,.384,.087,w+.139,.611,.347,0xb9afa1,M.CONCRETE)
 let q=v.sub(0,-.033)
 glazing(q,0,w,.713,2.46,3,zinc,l,.056,0,.063,.328)
 glazing(q,0,w,2.462,4.176,4,zinc,l,.056,3.312,.067,.511)
 glazing(q,0,w,4.179,5.918,4,zinc,l,.056,5.117,.065,.346)
 q.box(0,4.232,.109,w,.137,.161,zinc,M.METAL)
 if(l){
  for(let d of [-1,1]){
   q.front(d*w*.251,3.811,-.141,w*.483,.782,0x8e9a95,M.BLINDS)
   q.front(d*w*.251,3.046,-.161,w*.481,.446,0x9b9e96,M.BLINDS)
  }
  for(let j=-3;j<=3;j+=2)q.box(w*j/8,3.099,-.166,.065,1.899,.064,zinc,M.METAL)
 }
}
function highGlazing(b,q,w,l){
 const r=rng(654),d=8.181
 room(q,w,6.033,d,0x958f82,0xc1b296,0xaaa897)
 q.box(0,3.374,-d*.529,w,.227,d-.263,0xadaca1,M.CONCRETE)
 q.box(0,6.152,.354,w+.177,.222,2.522,0x928a79,M.STUCCO)
 q.box(0,6.277,1.444,w+.223,.121,.326,0xd2cebd,M.METAL)
 q.box(0,6.028,1.114,w+.253,.191,.112,0x857d6f,M.METAL)
 for(let k=-1;k<=1;k++){
  let v=q.sub(k*5.189,0)
  glazingBay(v,5.023,l)
  desks(v.sub(0,-2.628),l)
  desks(v.sub(.017,-3.078,0,3.309),l)
  for(let y of [2.896,5.756]){
   led(v,0,-2.103,y,3.191)
   led(v,0,-5.067,y,4.186)
   if(l===2)for(let j=-2;j<=2;j++)v.box(j*.88,y+.122,-3.824,.079,.147,6.791,bright,M.METAL)
  }
  v.box(.029,1.559,-7.823,3.42,1.765,.079,0xadab99,M.PLANK)
  if(l)for(let x of [-1.748,0,1.743])v.box(x,1.493,-7.593,.071,1.841,.492,0x6f5941,M.PLANK)
 }
 for(let i=-2;i<2;i++){
  const t=q.sub((i+.5)*5.189,.108)
  t.box(0,3.049,.026,.318,6.015,.341,0xabaa9c,M.TIN)
  t.box(0,3.099,.167,.143,5.971,.154,zinc,M.METAL)
  t.beam([0,5.867,.071],[0,6.016,1.51],.172,.265,weather,M.METAL)
  if(l===2)for(let j=-2;j<=2;j++)t.box(j*.061,3.045,.244,.038,5.943,.057,zinc,M.METAL)
 }
 for(let s of [-1,1]){
  let x=s*9.436
  q.box(s*(w*.5-.249),3.162,-.107,.543,6.332,.322,0xc0b8aa,M.STUCCO)
  let t=q.sub(x,-.053)
  t.box(0,5.994,.045,3.081,.377,.173,0xb7afa3,M.STUCCO)
  grating(t,0,2.879,2.948,5.933,3,zinc,23,l,.022,3,.063,0x9ca69f)
  let code=s>0?'654':'658'
  entry(t,0,.071,2.117,2.961,zinc,l,code,true)
  t.flat(.011,.182,.918,2.324,1.245,0x4f4d49,M.FABRIC)
  for(let d of [-1,1])glazing(t,d*1.243,.411,.152,2.913,1,zinc,l,.051)
  t.box(0,3.14,-2.961,2.672,.122,5.978,0x665e53,M.PLANK)
  led(t,0,-1.738,2.891,.968)
  counter(t.sub(.344,-4.331),2.534,1.186,.883,0x967655,light)
  if(l){
   tablet(t,.676,-4.328,1.217,l)
   pots(t,-.762,-1.158,r,l,1.223)
   t.box(.726,1.591,.217,.334,.439,.032,0xeee8d4,M.MATTE)
   for(let j=0;j<8;j++)t.front(.726,1.682-j*.034,.241,j===3?.125:.253,.011,0xa5907d,M.MATTE)
  }
  if(s>0)shade(t,0,3.289,3.215,.046,1.322,0x2f373e,l,'','Sans',0,.432,0)
  else t.box(-1.136,1.773,.128,.162,.288,.099,steel,M.METAL)
 }
 q.box(0,.388,.625,15.674,.476,1.156,light,M.CONCRETE)
 q.flat(0,.632,.641,15.551,.941,0x66533e,M.SOIL)
 q.box(0,.639,1.222,15.623,.092,.167,0xbbafa2,M.STONE)
 if(l)for(let j=-7;j<=7;j++)bush(q,j*1.006,.613,.618,.653,.181,0x545f32,r,l)
 for(let [x,h]of [[-6.223,7.075],[4.163,6.611]]){
  gardenTree(q,x,.841,h,2.172,0x537342,627+x*47,l)
  q.box(x,.417,1.427,2.187,.556,.445,0xb4afa4,M.STONE)
  if(l)for(let k=-1;k<=1;k++)bush(q,x+k*.566,.678,1.376,.379,.498,0x4e6934,r,l,0xb9784f)
 }
}
const light=0xc6beae
function vines(q,w,l){
 if(!l)return
 const R=rng(658)
 for(let j=0;j<13;j++){
  let a=w*((j+.5)/13-.5),s=R.b(.7,1.418)
  const point=t=>[a+.528*sin(t*7.631+j)+.282*sin(t*16.38+s),.53+t*5.356,.124]
  for(let k=0;k<12;k++){
   let src=point(k/12),v=point((k+1)/12)
   q.pipe(src,v,.046-k*.0027,0x554836,M.BARK,.039-k*.0027,5,false)
   const d=k%2?1:-1,X=v[0]+d*R.b(.498,1.156)
   q.pipe(v,[X,v[1]+.246,.176],.018,0x685844,M.BARK,.005,4,false)
   let n=l===2?5:2
   for(let i=0;i<n;i++){
    let L=R.b(.081,.216),x=v[0]+(i+.5)*(X-v[0])/n,y=v[1]+R.b(-.157,.386),z=.216+R.b(-.058,.041)
    let c=R.pick([0x8d693c,0x5f713b,0x80602e,0x605a37,0x8f4131])
    q.b.quad(q.p(x,y-.82*L,z+.036),q.p(x+L,y,z),q.p(x,y+L,z-.036),q.p(x-L*.791,y+.19*L,z),c,M.SHRUB)
   }
  }
 }
}
function garageBay(q,w,l){
 q.box(0,2.058,.059,w-.586,3.713,.186,0x7e827b,M.TIN)
 for(let j=0;j<9;j++)q.box(0,.329+j*.381,.166,w-.6,.072,.055,weather,M.METAL)
 if(l)grating(q,0,w*.677,2.15,2.871,4,steel,23,l,.218,1)
}
function lot(b,l,g){
 const q=new Frame(b,-94.73,208.912,-pi/2)
 const n=18
 if(g){
  g.rect(q,17.271,.053,20.904,1.109)
  g.rect(q,-3.946,-.212,2.138,.422)
  g.rect(q,.148,-.082,6.302,.447)
  g.rect(q,3.427,-.042,.232,.231)
  for(let k=0;k<4;k++)g.rect(q,1.481+k*3.122,-8.772,.361,.366)
  return
 }
 const R=rng(650)
 q.box(17.271,.218,.053,20.904,.214,1.109,0x846b47,M.SOIL)
 q.box(17.231,.336,.603,20.847,.094,.132,light,M.CONCRETE)
 if(l){
  for(let j=0;j<n;j++)bush(q,7.259+1.113*j,.29,.091,.813,.934,0x486338,R,l)
  for(let j=0;j<4;j++)gardenTree(q,9.162+5.449*j,.038,R.b(3.967,5.17),1.48,0x507346,1761+j*64,l)
 }
 // Small private lot. Gate box and warning panels flank the High driveway.
 let gate=q.sub(-3.157,-.082)
 gate.box(0,.741,0,.466,1.322,.438,0xe0ded1,M.METAL)
 gate.box(0,1.418,.041,.503,.123,.478,bright,M.METAL)
 for(let x of [-.381,6.52])gate.pole(x,.022,.136,1.146,.065,0xeab02e,M.METAL)
 gate.box(3.177,1.072,.136,6.374,.116,.064,bright,M.METAL)
 if(l)for(let k=0;k<12;k++)gate.beam([.332+k*.512,.997,.177],[.532+k*.512,1.127,.177],.103,.017,0xc24434,M.METAL)
 const labels=pic('high parking west',189,124,(c,w,h)=>{
  c.fillStyle='#efebdc';c.fillRect(0,0,w,h);c.fillStyle='#97412d';c.fillRect(7,6,175,24)
  textFit(c,'PRIVATE PARKING',95,19,166,18,'Sans',705,'white',2)
  for(let j=0;j<6;j++){c.fillStyle=j>3?'#a5543e':'#345063';c.fillRect(18,43+j*11,126+j%3*12,5)}
 })
 q.box(-4.378,1.328,.125,1.036,.689,.063,bright,M.METAL)
 sign(q,-4.377,1.327,.161,1.025,.678,labels)
 q.pole(-4.375,.088,.166,1.553,.045,steel,M.METAL)
 for(let k=0;k<4;k++){
  let t=q.sub(1.481+k*3.122,-8.772)
  t.box(0,.793,0,.25,1.488,.239,cut,M.METAL)
  t.box(0,1.377,.101,.308,.343,.198,weather,M.METAL)
  t.box(0,1.389,.202,.211,.133,.011,0x558a76,M.GLOW)
  if(l)t.ring(0,.818,.208,.234,.502,.029,cut,M.METAL,14,.23,2*pi-.17)
 }
}
function offices(b,r,l){
 r=r.slice();r[4]=walls(r)
 const p=r[4],h=6.227
 b.poly([p],h-.108,0x968e81,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  if(i===6)return highGlazing(b,q,w,l)
  q.box(0,h*.5,-.101,w+.124,h,.196,i===7?0x93908a:0xb3a996,M.STUCCO)
  cap(q,w,h,zinc,M.METAL)
  if(i===7){
   vines(q,w,l)
   if(l){
    let R=rng(2025)
    for(let k=0;k<4;k++)gardenTree(q,-w*.379+k*4.377,1.213,4.723-k*.235,1.552,0x476238,822-k*5,l)
    for(let j=0;j<21;j++)bush(q,.952*j-9.784,.153,.678,.638,1.018,0x58673f,R,l)
   }
  }else if(i===8){
   garageBay(q.sub(-3.383,0),3.707,l)
   door(q,.679,.114,1.387,2.684,steel,l)
   pane(q,3.311,3.179,1.084,2.396,3,steel,23,l,.082)
   shade(q,.676,3.043,2.876,.067,1.025,0x315e89,l)
   if(l)for(let j=-2;j<=2;j++)pane(q,j*2.756,1.334,4.413,5.77,1,zinc,23,l,.066)
  }else if(i===9||i===4)strip(q,0,3.989,w-.975,1.44,zinc,l,1.881,.101)
 })
 const t=new Frame(b,-109.234,226.254)
 for(let k=-1;k<=1;k++){
  t.box(k*3.419,6.709,0,2.722,1.218,3.112,weather,M.TIN)
  t.box(k*3.419,7.331,0,2.856,.104,3.25,zinc,M.METAL)
 }
 lot(b,l)
}

// Optical blocks at 660. Each of the two panels has eight rows and
// sixteen columns. A shallow bevel breaks the reflection at every seam.
function crystalWall(q,l){
 const u=.341,w=u*16,h=u*8
 const R=rng(660+q.z)
 q.box(0,2.565,-.037,w+.063,h+.044,.172,0xc6c7b8,M.STUCCO)
 if(!l){
  grating(q,0,w,1.19,3.94,7,silver,23,1,.074,6,.027,0xbec7b3)
  return
 }
 for(let j=0;j<8;j++)for(let i=0;i<16;i++){
  const x=(i-7.5)*u,y=2.565+(j-3.5)*u
  const c=tint(0xa6b29e,R.b(.704,1.063)),v=R.b(-.007,.007)
  if(l===1){
   q.front(x,y,.072+v*.27,.329,.329,c,M.MATTE)
   continue
  }
  const pos=(n,t)=>{
   const a=n===1||n===2?1:-1,b=n>1?1:-1,d=t?.145:.164
   return q.p(x+d*a,y+d*b,.056+(t?.034:0)+v*a*b)
  }
  for(let d=0;d<4;d++){
   const a=(d+1)%4
   q.b.quad(pos(d,0),pos(a,0),pos(a,1),pos(d,1),tint(c,d===2?.957:1.18),M.GLASS)
   q.b.tri(pos(d,1),pos(a,1),q.p(x+.031,y-.018,.091+v),tint(c,1.013+.032*d),M.MATTE)
  }
  // Frosted inner faces diffuse the far side of the office while the
  // polished outer face catches trees in a single broad reflection.
  q.front(x,y,.1,.276,.276,c,M.MATTE)
  q.front(x+.017,y-.019,.105,.224,.186,tint(c,1.093),M.MATTE)
  q.front(x+.013,y-.038,.108,.127,.114,tint(c,1.156),M.MATTE)
  q.front(x-.027,y+.123,.106,.221,.016,tint(c,1.464),M.MATTE)
 }
 glass(q,0,w,1.184,3.936,.121,.197)
}
const smoke=0x49494a,stone=0xb9b3a3
function sampleLamp(q,x,z,y,l){
 q.pipe([x,5.97,z],[x,y+.087,z],.012,cut,M.METAL)
 q.pole(x,z,y,.163,.186,0xe8dac6,M.GLOW,.147,9)
 if(l)q.pole(x,z,y+.067,.246,.207,0xd0c9b8,M.METAL,.041,9)
}
function prototype(q,l){
 if(!l)return
 const plywood=0xb38352
 for(let d of [-1,1])q.box(d*1.024,.563,0,.098,.831,.584,plywood,M.PLANK)
 q.box(0,.954,0,2.296,.081,.71,0xd7ad76,M.PLANK)
 q.box(.642,1.298,0,.486,.611,.477,0x4e5a5e,M.METAL)
 q.front(.638,1.267,.243,.413,.467,0x173637,M.METAL)
 q.pole(.634,.268,1.094,.228,.062,bright,M.MATTE,.071,7)
 q.box(.642,1.379,.262,.256,.04,.029,bright,M.METAL)
 monitor(q,-.488,-.117,.997,l)
 q.box(-.472,1.008,.197,.485,.032,.147,metal,M.METAL)
 q.pole(-1.043,.061,1.013,.229,.073,0xb3774e,M.STONE)
 if(l===2)for(let k=0;k<5;k++)q.pipe([-1.04,.201+1,-.021],[-1.087+.031*k,1.489,.067],.008,k%2===0?0xdbb151:0x445764,M.MATTE)
}
function studio(q,w,l){
 q.box(0,5.391,-.116,w+.077,2.782,.251,smoke,M.STUCCO)
 q.box(0,6.735,-.144,w+.176,.149,.411,0x888789,M.METAL)
 q.box(0,4.007,.016,w+.091,.137,.164,0x444547,M.METAL)
 q.box(0,4.059,-.558,4.986,.211,1.188,0x5c5b5b,M.STUCCO)
 for(let d of [-1,1]){
  const v=q.sub(d*5.468,0)
  v.box(0,.551,-.09,5.798,1.252,.231,smoke,M.STUCCO)
  v.box(0,1.192,-.036,5.619,.081,.219,0x585754,M.STONE)
  v.box(0,3.987,-.074,5.714,.119,.236,smoke,M.STUCCO)
  crystalWall(v,l)
  q.box(d*2.524,2.022,-.417,.402,4.057,.888,smoke,M.STUCCO)
  q.box(d*(w*.5-.692),2.021,-.107,1.432,4.104,.239,smoke,M.STUCCO)
  q.box(d*2.382,2.039,-.789,.194,4.112,.979,0x666361,M.TIN)
  if(l)for(let k=0;k<5;k++)q.box(d*(2.42+.052*k),2.042,.032,.027,3.864,.047,0x89857b,M.METAL)
 }
 let t=q.sub(0,-1.065)
 room(t,4.658,6.111,6.789,0xd1cab8,0xb4ac9e,0xc9bba4)
 t.flat(0,.163,.508,4.729,1.373,0xbab19b,M.CONCRETE)
 t.flat(0,.172,.332,2.674,.834,0x3c3934,M.FABRIC)
 t.box(0,3.109,-6.642,1.359,5.984,.124,0x605c52,M.TIN)
 t.box(0,4.183,-4.432,4.679,.157,4.323,0xa5a39a,M.CONCRETE)
 prototype(t.sub(.507,-3.737),l)
 if(l){
  for(let k=-1;k<=1;k++)sampleLamp(t,k*.932,-2.631,3.362+.427*k,l)
  for(let d of [-1,1])pots(t,d*1.778,-1.157,rng(d*660),l,1.234)
  for(let y of [1.145,1.633,2.041,2.535])t.box(0,y,-6.228,4.302,.083,.496,0x9b6d43,M.PLANK)
 }
 for(let d of [-1,1])glazing(t,d*1.728,1.111,.166,3.891,1,cut,l,.019,2.382,.093)
 entry(t,0,.019,2.326,3.91,cut,l,'',true)
 sign(t,0,2.621,.104,.621,.194,'660',paper,'Sans',546,2)
 if(l){
  sign(t,1.724,1.551,.123,.814,.142,'Moon',bright,'Sans',582,3)
  sign(t,1.724,1.388,.122,.748,.07,'CREATIVE LAB',bright,'Sans',439,4)
  t.box(-1.776,1.48,.101,.326,.445,.041,bright,M.METAL)
  for(let k=0;k<6;k++)t.front(-1.773,1.623-k*.05,.125,.223,.012,0x6c7272,M.METAL)
 }
 // Small wall light and dry standpipe at the Forest end.
 if(l){
  q.disk(-8.961,3.196,.067,.141,.141,weather,M.METAL,13)
  q.disk(-8.958,3.198,.076,.102,.102,0xffd0ad,M.GLOW,11)
  q.pole(-8.751,.184, .166,.855,.061,0x6a695f,M.METAL)
  q.pipe([-8.752,.923,.181],[-8.764,1.043,.338],.097,0xa89576,M.METAL)
  q.disk(-8.761,1.041,.352,.085,.087,0x923b33,M.METAL,7)
 }
}
function moon(b,r,l){
 r=r.slice();r[4]=walls(r)
 const p=r[4],h=6.66
 b.poly([p],h-.076,0xa09a92,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  if(i===0)return studio(q,w,l)
  q.box(0,h*.5,-.086,w+.126,h,.192,0xa6a39e,M.STUCCO)
  cap(q,w,h,zinc,M.METAL)
  if(i===2){
   for(let k=0;k<5;k++)grating(q,k*3.336-6.627,1.982,1.352,3.381,4,steel,23,l,.059,3)
  }
 })
}

// Former 1920s garage on Forest. The three small black awnings on the
// High end continue past two separate office entries and the roof terrace.
const shadeColor=0x464344,ice=0xe2e1d9,band=0xafaeb0
function sideAwning(q,x,w,t,l,s=.819){
 let v=q.sub(x,.114)
 v.b.quad(v.p(-w/2,t-.619,s),v.p(w/2,t-.619,s),v.p(w/2,t+.119,.052),v.p(-w/2,t+.119,.052),shadeColor,M.FABRIC)
 v.b.quad(v.p(-w/2,t+.105,.052),v.p(w/2,t+.105,.052),v.p(w/2,t-.633,s),v.p(-w/2,t-.633,s),0x373538,M.FABRIC)
 v.box(0,t-.622,s,w+.04,.063,.063,cut,M.METAL)
 v.box(0,t+.117,.073,w+.089,.046,.093,cut,M.METAL)
 if(l)for(let d of [-1,1]){
  let x=d*w*.471
  v.beam([x,t-.621,s],[x,t+.106,.056],.028,.048,cut,M.METAL)
  v.beam([x,t-.641,s],[x,t-.679,-.057],.028,.046,cut,M.METAL)
 }
}
function casement(q,x,l,up=false){
 const w=up?1.442:1.523,c=up?4.486:1.036,t=up?6.124:3.367,z=.061
 q.box(x,(c+t)/2,.027,w+.09,t-c+.037,.103,steel,M.METAL)
 grating(q,x,w,c,t,up?1:4,cut,23,l,z+.042,up?2:6,l?.032:.061,0xa99d88)
 q.box(x,up?5.273:1.796,.141,w+.016,.081,.089,shadeColor,M.METAL)
 if(!up&&l)q.front(x,2.873,.128,w-.087,.377,0xacaeaa,M.BLINDS)
 sideAwning(q,x,w+.389,t,l)
}
function forestDoor(q,x,l,num){
 const t=q.sub(x,.041)
 t.box(0,1.631,.029,1.75,2.89,.127,0xf3e8d5,M.STUCCO)
 door(t,0,.146,1.393,2.911,0xe0d9c9,l)
 sign(t,0,2.625,.264,.585,.201,num,cut,'Sans',642,5)
 if(l){
  t.box(1.111,1.718,.101,.43,.193,.064,metal,M.METAL)
  sign(t,1.112,1.725,.139,.353,.118,num,paper,'Sans',613,1)
  t.flat(0,.167,.726,1.728,1.014,0x50504a,M.FABRIC)
 }
 sideAwning(t,0,2.693,3.412,l,.938)
}
function waterGrass(q,l){
 const R=rng(137)
 if(!l)return
 for(let i=0;i<6;i++){
  const p=q.sub((i-2.5)*1.231,R.b(-.14,.19))
  p.pole(0,0,.142,.049,.339,0x69533a,M.SOIL,.328,9)
  for(let j=0;j<(l===2?39:11);j++){
   let a=j*2.3996,u=cos(a),v=sin(a),d=R.b(.166,.569),h=R.b(.5,1.281)-d*.326
   let f=p.sub(.071*u,.07*v,a),w=R.b(.013,.034)
   const c=R.pick([0xb59c57,0xa98a4e,0xa97746,0x727339])
   f.b.quad(f.p(0,.16,-w),f.p(0,.16,w),f.p(d*.235,h*.732,w*.679),f.p(d*.235,h*.732,-w*.679),c,M.WEED)
   f.b.tri(f.p(d*.235,h*.732,-w*.679),f.p(d*.235,h*.732,w*.679),f.p(d,h,0),c,M.WEED)
   if(l===2&&j%4===1)f.pipe([d*.796,h-.129,0],[d,h+.045,0],.029,0xc3a564,M.FABRIC,.011,4,false)
  }
 }
}
function upstairs(q,l){
 const w=10.151,d=7.388,h=7.468
 q.box(0,5.932,-d/2,w,h-4.384,d,ice,M.STUCCO)
 q.box(0,h,-d/2,w+.164,.13,d+.173,bright,M.STONE)
 q.box(0,h+.083,-d/2,w+.229,.129,d+.283,bright,M.STONE)
 q.flat(0,h+.163,-d/2,w-.231,d-.273,0xb2aba1,M.GRAVEL)
 for(let j=-1;j<=1;j++)casement(q,j*3.132,l,true)
 for(let a of [-1,1]){
  const v=q.sub(a*w/2,-d/2,-a*pi/2)
  for(let j of [-1,1])casement(v,j*1.924,l,true)
 }
}
function oldGarage(b,r,l){
 r=r.slice();r[4]=walls(r)
 let h=4.499
 b.poly([r[4]],h-.184,0xaca89c,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  q.box(0,1.726,-.117,w+.106,3.512,.216,ice,M.STUCCO)
  q.box(0,3.884,-.096,w+.193,1.263,.353,band,M.STUCCO)
  cap(q,w,h,band,M.METAL)
  if(i===8){
   for(let x of [-13.548,-8.016,-4.928,-1.846,3.904,7.126,10.219,13.212])casement(q,x,l)
   forestDoor(q,-10.988,l,'137')
   forestDoor(q,1.144,l,'139')
   upstairs(q.sub(9.806,-.085),l)
   waterGrass(q.sub(6.272,2.772),l)
   q.box(-5.344,4.917,-4.104,2.226,.733,1.335,weather,M.TIN)
   q.box(-5.314,5.287,-4.104,2.339,.103,1.514,bright,M.METAL)
   q.box(-.077,4.766,-2.589,6.323,.684,.139,steel,M.METAL)
   if(l){
    for(let k=-3;k<=3;k++)q.box(k*.963,4.941,-2.613,.041,1.024,.067,cut,M.METAL)
    q.box(0,5.461,-2.616,5.903,.057,.077,cut,M.METAL)
    q.box(6.461,4.016,.127,.269,.154,.068,0x9c4333,M.METAL)
    q.box(-10.331,4.159,.278,.219,.119,.379,cut,M.METAL)
   }
  }else if(i===9){
   for(let j=-1;j<=1;j++)casement(q,j*2.345,l)
   if(l){
    q.box(3.189,1.661,.066,.397,.208,.118,cut,M.METAL)
    sign(q,3.193,1.662,.129,.319,.111,'668',paper)
   }
  }else if(i===1){
   grating(q,0,w-.37,1.767,3.721,4,cut,23,l,.073,3)
   q.box(0,1.042,.389,w+.139,1.829,.156,shadeColor,M.PLANK)
   if(l){
    for(let j=0;j<18;j++)q.box((j-8.5)*.218,1.047,.477,.026,1.834,.044,cut,M.PLANK)
    q.front(-1.04,1.331,.522,.424,.539,0xdddacf,M.MATTE)
    for(let j=0;j<5;j++)q.front(-1.047,1.453-j*.06,.529,.319,.029,j===0?0xa6532d:cut,M.MATTE)
   }
  }else if(i===0||i===2||i===6)return
  else if(i===7)for(let j=-1;j<=1;j++)grating(q,j*3.143,1.754,.974,3.135,4,cut,23,l,.061,5)
  else if(w>5.044)grating(q,0,2.689,1.169,2.733,3,trim,23,l,.061,4)
 })
 queen(new Frame(b,-95.199,263.569),5.827,1.923,.23,666,l)
}
export const industrial={59275:offices,59692:moon,68024:oldGarage}
export function steelWalls(g){
 const q=new Frame(null,-94.8005,230.855,-1.5759)
 g.rect(q,0,.651,15.658,1.21)
 for(let x of [-6.223,4.163])g.rect(q,x,1.409,2.166,.475)
 g.rect(new Frame(null,-93.773,263.423),0,0,.185,4.013)
 lot(null,0,g)
}

