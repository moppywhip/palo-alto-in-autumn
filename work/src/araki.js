// Small corner dining room. Exterior sight lines follow the two shop
// openings. Furniture, the sushi counter and the distribution of tables
// inside are interpretive.
import {Frame} from './mesh.js'
import {M,pi,TAU,sin,cos,rng,tint} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {iron,silver,paper} from './millwork.js'
import {displayCase,tablet} from './display.js'
const oak=0xb47648,pear=0xd2a165,cedar=0x91512d,bean=0x573127,wood=0x4c3028,leather=0x462320
const white=0xf4eddb,trim=0xd8caba,light=0xffd095,fire=0xc2502e,red=0xad2e26,ash=0xdcd4c8
const sake=0x284b3a,teal=0x205466,plum=0x6d233a,soot=0x292624,blue=0x343753
const F=.162,ceiling=3.293
const front=new Frame(null,0,0,0,F)
// The same local frame places the seat, the diner and the navigation
// envelope. Local +z faces the place setting.
function tables(b,run){
 const f=new Frame(b,0,0,0,F)
 for(let [i,[x,z,a,codes]] of [
  [12.151,-13.32,0,[0,0]],
  [13.734,-13.442,0,[25,22]],
  [15.642,-13.346,0,[27,30]],
  [9.891,-17.213,0,[26,29]],
  [9.891,-19.366,0,[20,0]],
  [9.891,-21.524,0,[0,0]],
  [12.176,-17.256,pi/2,[34,32]],
  [12.23,-19.722,pi*.5,[0,0]]
 ].entries()){
  let q=f.sub(x,z,a)
  run(q,i,codes)
 }
}
const chairs=(f,i,act)=>{
 for(let s of [-1,1]){
  const p=f.sub(i===0?.037:0,s*.688,s===1?pi:0)
  act(p,s)
 }
}
export function chefGuests(fn){
 tables(null,(p,i,k)=>chairs(p,i,(q,s)=>{
  const choice=k[s<0?0:1]
  if(choice)fn(q,0,0,pi/2,0,choice,1)
 }))
 fn(front,15.941,-19.824,3.087,2,25,.974,0xf7efdf)
 fn(front,15.887,-17.613,3.587,1,31,1.02,0xf7efde)
 fn(front,14.719,-22.591,1.347,4,30,.975,0x403634)
}
export function chefWalls(g){
 tables(null,(q,i)=>g.rect(q,0,0,.916,i===0?1.79:1.832,.051))
 g.rect(front,15.391,-19.233,2.94,5.086,.072)
 g.rect(front,13.027,-22.698,7.519,2.034,.052)
 g.rect(front,13.794,-17.879,.923,2.406,.052)
 // No inaccessible wedges between the wall and the backs of booths.
 g.rect(front,9.391,-19.228,.47,5.866,.039)
 g.rect(front,13.04,-13.144,.457,3.173,.045)
 g.rect(front,16.47,-13.962,.62,5.036,.046)
}
function sushi(f,l,seed){
 const r=rng(seed)
 const white=0xf3e9d5
 f.box(0,.781,0,.306,.021,.164,0x29292c,M.METAL)
 // Nigiri pairs. Fine cuts of fish fold over an oval of rice.
 for(let j=0;j<3;j++){
  let x=j*.089-.089,col=[0xf5875e,0xc04436,0xf0c995,0xe49182][(j+seed)%4]
  f.ball(x,.811,0,.033,white,M.MATTE,.021,.052,6,3)
  f.ball(x,.833,0,.032,col,M.MATTE,.014,.065,7,3)
  if(l===2&&col===0xf5875e)for(let z of [-.022,.012])f.beam([x-.028,.842,z-.005],[x+.028,.843,z+.014],.005,.005,0xf8d1ae)
 }
 if(l!==2)return
 f.ball(.129,.798,-.061,.013,0xbcc964,0,.013,.014,6,3)
 f.ball(-.128,.798,-.061,.014,0xf8dfba,0,.012,.014,6,3)
 f.pole(.231,-.067,.77,.019,.04,0xb2b5aa,M.METAL,.054,8)
 f.pole(.231,-.067,.788,.005,.043,0x442412,M.MATTE,.041,9)
 f.pole(-.191,-.033,.767,.092,.035,0xabc1bc,0,.038,8)
 f.pole(-.191,-.033,.856,.005,.031,0x877534,0,.031,8)
 f.box(.018,-.012+.782,-.127,.251,.005,.046,white)
 for(let j=0;j<2;j++)f.pipe([-.11,.779,-.129+j*.011],[.132,.777,-.123+j*.011],.003,pear,0,.005,5)
}
function place(q,i,codes,l){
 let c=i===0?bean:wood
 q.box(0,.728,0,.811,.072,.823,c,M.PLANK)
 q.box(0,.764,0,.831,.012,.83,i===0?0x4b2b27:0x946244,M.METAL)
 if(l===2){
  q.box(0,.032,0,.413,.046,.464,iron,M.METAL)
  q.box(0,.364,0,.093,.696,.093,iron,M.METAL)
  const dish=q.sub(.322,0)
  dish.pole(0,0,.768,.116,.042,0x361d18,M.MATTE,.036,8)
  dish.pole(0,0,.883,.032,.042,red,M.METAL,.033,9)
  dish.box(-.076,.817,.024,.056,.093,.051,0x322d28,M.PLANK)
  for(let x of [-.085,-.068])dish.box(x,.881,.023,.018,.06,.009,white)
 }
 chairs(q,i,(p,s)=>{
  let full=codes[s<0?0:1]
  p.box(0,.409,0,.448,.073,.407,c,M.PLANK)
  p.box(0,.454,.011,.431,.05,.386,0x4a3434,M.MATTE)
  p.box(0,.81,-.203,.43,.119,.041,c,M.PLANK)
  if(l)for(let d of [-1,1]){
   p.box(d*.195,.22,.168,.042,.44,.041,c,M.PLANK)
   p.box(d*.195,.435,-.193,.043,.85,.042,c,M.PLANK)
   if(l===2)for(let j of [0,1])p.box(d*(.039+.085*j),.646,-.196,.033,.378,.026,c,M.PLANK)
   p.box(d*.194,.197,-.01,.027,.03,.346,c,M.PLANK)
  }
  if(full&&l)sushi(p.sub(0,.486),l,i*3+s)
 })
}
const menu=()=>pic('Araki tasting board',409,169,(g,w,h)=>{
 g.fillStyle='#272622';g.fillRect(0,0,w,h)
 for(let i=0;i<3;i++){
  let x=68+i*136
  textFit(g,['NIGIRI','SASHIMI','ROLLS'][i],x,24,104,15,'Serif',570,'#efc37b',3)
  let t=[['Salmon','Tuna','Yellowtail','Unagi'],['Chef’s choice','Toro','Hamachi','Sake'],['California','Rainbow','Dragon','Spicy tuna']][i]
  for(let j=0;j<t.length;j++){
   textFit(g,t[j],x,57+26*j,109,13,'Sans',500,'#ece4cf')
  }
 }
})
function sushiBar(b,l){
 let q=new Frame(b,14.713,-19.262,pi/2,F)
 q.box(0,.461,0,4.992,.904,1.016,0x965732,M.PLANK)
 q.box(0,.956,0,5.077,.109,1.093,wood,M.METAL)
 q.box(0,.075,.526,4.998,.114,.071,iron,M.METAL)
 if(l){
  for(let j=0;j<37;j++)q.box(.13*(j-18),.539,.526,.076,.74,.029,tint(oak,j%3*.071+.872),M.PLANK)
  q.box(0,.258,.6,4.818,.044,.047,silver,M.METAL)
 }
 displayCase(q,-.577,.056,3.622,.482,.662,1.01,l,soot)
 q.front(-.577,1.254,.399,3.569,.452,0x400100,78)
 for(let d of [-1,1])q.box(-.577,1.142+.111*d,.051,3.474,.023,.588,0xb5b7b3,M.METAL)
 if(l)for(let i=0;i<12;i++){
  let x=i*.282-2.122
  for(let y of [1.055,1.297]){
   let c=[0xef8458,0xaa3333,0xecaf8c,0xc9886f,0x953628][(i+(y<1.2?0:3))%5]
   q.box(x,y,.173,.251,.068,.204,c,M.MATTE)
   if(l===2)for(let j of [-1,0,1])q.box(x+.066*j,y+.035,.177,.008,.005,.203,tint(c,1.282))
  }
 }
 tablet(q,2,.212,1.019,l,0)
 q.box(.28,.978,-1.755,5.605,.065,.416,ash,M.METAL)
 q.box(.28,2.091,-1.796,5.774,.082,.325,cedar,M.PLANK)
 q.box(.28,1.622,-1.796,5.774,.082,.325,oak,M.PLANK)
 if(l)for(let j=0;j<23;j++){
  const x=(j-10)*.23,c=[sake,plum,teal,0x684a2f,0x243a23][j%5]
  q.pole(x,-1.758,1.669,.243,.054,c,M.METAL,.047,8)
  q.pole(x,-1.758,1.719,.125,.055,paper,M.FABRIC,.052,8)
  q.pole(x,-1.758,1.912,.079,.019,c,M.METAL,.019,7)
  q.pole(x,-1.758,1.989,.032,.022,red,M.METAL,.022,7)
  if(l===2)q.front(x,1.785,-1.704,.018,.092,0x543228)
 }
 q.box(.125,2.562,-1.866,3.097,.781,.073,wood,M.PLANK)
 q.front(.125,2.562,-1.822,2.961,.715,0xffffff,M.SIGN,menu())
 for(let j=-2;j<=2;j++){
  const p=q.sub(j*1.003,.297)
  p.pole(0,0,2.345,.814,.007,soot,M.METAL,.007,6)
  p.pole(0,0,2.309,.098,.034,soot,M.METAL,.03,8)
  p.pole(0,0,2.206,.111,.144,0xffe2b0,M.GLOW,.049,12)
  p.pole(0,0,2.193,.014,.153,0xf3dda1,M.METAL,.144,12)
  p.pole(0,0,2.189,.008,.137,0xfff1d6,M.GLOW,.137,12)
 }
}
export function araki(b,l){
 let p=new Frame(b)
 const a=16.871-9.16,c=(-23.697-11.445)/2
 p.flat(13.015,.163,c,a,12.247,0xbea68a,M.PLANK)
 p.box(13.018,ceiling,c,a,.078,12.26,0x353334,M.STUCCO)
 p.box(15.241,3.249,-19.234,3.161,.067,5.813,0xd0b28c,M.STUCCO)
 p.box(16.741,1.791,-19.234,.117,3.214,5.813,0xe4ce9d,M.STUCCO)
 p.box(13.12,1.791,-22.217,7.704,3.236,.137,0xe1c38e,M.STUCCO)
 p.box(13.02,.717,-22.118,7.634,1.13,.079,cedar,M.PLANK)
 p.box(15.043,1.312,-22.044,1.074,2.31,.124,wood,M.PLANK)
 p.box(15.044,1.319,-21.976,.96,2.233,.034,0x352825,M.PLANK)
 for(let j=0;j<4;j++){
  let x=10.614+j*1.69
  p.box(x,3.222,c,.064,.062,12.19,soot,M.PLANK)
  for(let k=0;k<4;k++){
   p.pole(x,-15.254-k*1.874,3.179,.037,.081,0xffe4af,M.GLOW,.082,10)
  }
 }
 // Lacquer screen on the dining side of the two front tables.
 let q=new Frame(b,16.722,-14.012,pi/2)
 q.box(0,1.07,0,4.768,1.866,.112,cedar,M.PLANK)
 q.box(0,1.41,.082,4.777,.863,.164,leather,M.MATTE)
 if(l)for(let i=-10;i<=10;i++)q.box(i*.225,1.412,.171,.01,.857,.016,wood,M.PLANK)
 if(l)landscape(new Frame(b,0,0,0,F),l)
 tables(b,(p,i,k)=>place(p,i,k,l))
 sushiBar(b,l)
}


// Original cherry-blossom landscape for the long wall. A castle,
// a pagoda and branches provide the layered silhouette of the dining
// room mural without projecting a photograph across the model.
function blossoms(){
 return pic('Araki spring landscape',828,326,(g,W,H)=>{
  const r=rng(195113)
  const ink='#394c55',green='#60817a',black='#4e4549'
  const sky=g.createLinearGradient(0,0,0,H)
  sky.addColorStop(0,'#ebddd4');sky.addColorStop(.59,'#f4ddcb');sky.addColorStop(1,'#e9cda8')
  g.fillStyle=sky;g.fillRect(0,0,W,H)
  function disk(x,y,r,c){
   g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()
  }
  function line(x,y,u,v,c,w=2){
   g.beginPath();g.strokeStyle=c;g.lineWidth=w;g.moveTo(x,y);g.lineTo(u,v);g.stroke()
  }
  disk(590,83,43,'#d69188')
  for(let [x,y,k] of [[116,117,.61],[604,76,1],[409,129,.71],[735,158,.44]]){
   g.save();g.translate(x,y);g.scale(k,k)
   g.fillStyle='#ceb0ae';g.beginPath();g.moveTo(-195,139)
   g.bezierCurveTo(-51,51,-37,-2,0,-3);g.bezierCurveTo(52,-1,61,60,214,138);g.fill()
   g.fillStyle='#f1e9df';g.beginPath();g.moveTo(-64,40)
   for(let j=0;j<19;j++)g.lineTo(j*7-63,32+Math.abs(j-9)*.821+r.b(-9,9))
   g.quadraticCurveTo(14,-8,0,-4);g.quadraticCurveTo(-17,-4,-64,40);g.fill()
   g.restore()
  }
  for(let j=0;j<85;j++)line(r.b(-30,747),r.b(142,174),r.b(125,927),r.b(139,171),'#f3ded0',r.b(.25,1.86))
  for(let k=0;k<153;k++){
   let x=k*5.6,y=179+21*sin(x*.022)+r.b(-7,9)
   disk(x,y+24,r.b(18,36),r.pick(['#7b9388','#aab0a2','#8c9e8a','#8b9d8f']))
  }
  function temple(x,y,levels,width,color,white=false){
   g.save();g.translate(x,y)
   const h=width/(levels>3?4.32:5.647)
   for(let i=0;i<levels;i++){
    let w=width*(1-.113*i),t=-h*(i+1)
    g.fillStyle=white?'#f2eddc':'#a2453b'
    g.fillRect(-w*.296,t,w*.592,h+1)
    for(let j=-3;j<=3;j++)line(j*w*.083,t,j*w*.083,t+h,black,white?2:2.9)
    for(let j=-2;j<=2;j++)line(j*w*.084-3,t+5,j*w*.084-3,t+h-5,white?black:'#ebbb6f',3)
    line(-w*.382,t+h,w*.382,t+h,ink,3)
    g.fillStyle=color;g.beginPath();g.moveTo(-.519*w,t-3)
    g.quadraticCurveTo(-.261*w,t+1,0,t-h*.883)
    g.quadraticCurveTo(.274*w,t+2,.519*w,t-3)
    g.quadraticCurveTo(.471*w,t+10,0,t+7)
    g.quadraticCurveTo(-.491*w,t+11,-w*.519,t-3);g.fill()
    for(let j=-9;j<=9;j++)line(.033*w*j,t-h*.488,.049*w*j,t+4,'#24283932',1.25)
    line(-w*.471,t+4,w*.471,t+4,'#b68357',1.26)
   }
   line(0,-h*(levels+.5),0,-h*(levels+1.44),black,2.26)
   disk(0,-h*(levels+1.44),2.96,'#9b5f32')
   g.restore()
  }
  temple(228,221,3,114,green,true)
  temple(526,229,3,162,ink,true)
  temple(370,211,5,92,ink)
  temple(674,230,2,131,green,true)
  for(let i=0;i<240;i++){
   let x=r()*W
   disk(x,r.b(214,267),r.b(3,19),r.pick(['#eab0ad','#d69192','#d38687','#eda8a6','#cb8b91','#a78b81','#eeb0ac']))
  }
  g.fillStyle='#8dada9';g.fillRect(0,257,W,H-257)
  for(let j=0;j<200;j++){
   let x=r()*W,y=r.b(259,H)
   line(x,y,x+r.b(8,94),y,r.pick(['#e8c3a0','#dae2d4','#ebd3c3','#abc3b9']),r.b(.3,2.4))
  }
  for(let j=0;j<=34;j++){
   let x=306+j*6,y=284-31*sin(pi*j/34)
   line(x,y-2,x,y-17,'#a15843',2)
   for(let m of [0,1,2])line(x,y-6*m,x+7,284-31*sin(pi*(j+1)/34)-6*m,'#894734',m===0?9:3)
  }
  const branch=(x,y,u,v,n,left)=>{
   line(x,y,u,v,n>2?black:'#865956',n**1.9*1.08)
   if(n>0)for(let i=0;i<3;i++)branch(u,v,u+left*r.b(14,42)*n,v+r.b(-29,33),n-1,left)
   else for(let j=0;j<20;j++){
    let a=r()*TAU,d=r.b(3,22)
    disk(u+cos(a)*d,v+sin(a)*d,r.b(1.2,5.8),r.pick(['#f4dbe0','#df8c94','#fde6dc','#c87d86','#edbaba','#e4a09a']))
   }
  }
  branch(-10,216,51,41,4,1)
  branch(846,22,730,14,3,-1)
  branch(843,326,738,241,3,-1)
  for(let j=0;j<731;j++)disk(r()*W,r()*H,r.b(.34,1.2),'#bca48c38')
 })
}
function landscape(f,l){
 const side=f.sub(11.88,-22.063)
 side.box(0,2.014,0,5.224,2.056,.13,wood,M.PLANK)
 side.front(0,2.012,.071,5.171,1.999,0xfff8e8,M.SIGN,blossoms())
 for(let j of [-1,0,1]){
  let x=.818+j*.896
  side.box(x,.681,.123,.862,.696,.253,0x9f7753,M.FABRIC)
  side.box(x,.46,.307,.872,.169,.469,0xa68860,M.FABRIC)
 }
// Backlit clock, service register and the low row of stools.
 const bar=f.sub(13.861,-17.879,pi/2)
 bar.box(0,.881,-.179,2.433,.081,.478,oak,M.PLANK)
 for(let j of [-1,0,1]){
  let q=bar.sub(j*.789,.261,pi)
  q.box(0,.698,0,.387,.068,.39,wood,M.PLANK)
  for(let d of [-1,1]){
   q.box(d*.171,.345,.167,.039,.687,.042,wood,M.PLANK)
   q.box(d*.171,.473,-.19,.039,.956,.041,wood,M.PLANK)
   q.box(0,.342,d*.167,.397,.042,.029,wood,M.PLANK)
  }
  q.box(0,.943,-.189,.398,.104,.042,wood,M.PLANK)
  if(l===2)for(let s of [-2,-1,0,1,2])q.box(s*.057,.803,-.19,.029,.169,.033,cedar,M.PLANK)
 }
 const clock=f.sub(16.521,-21.38,pi/2)
 clock.disk(0,2.389,.041,.233,.233,wood,M.PLANK,17)
 clock.disk(0,2.389,.052,.217,.217,white,M.MATTE,23)
 for(let j=0;j<12;j++)clock.disk(.19*cos(j*pi/6),2.389+.19*sin(j*pi/6),.054,.011,.011,ink,0,6)
 clock.beam([0,2.391,.057],[.113,2.423,.057],.017,.019,soot)
 clock.beam([0,2.391,.057],[-.083,2.528,.057],.009,.017,soot)
}
const ink=0x29251f

