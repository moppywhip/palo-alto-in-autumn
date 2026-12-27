// Counter, glass cases, card drawers, book islands and upstairs stacks.
import {pi,TAU,M,abs,sin,cos,rng,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {glass} from './display.js'
import {frontTables,highTables,low,high} from './bellsPlan.js'
import {cases,displayBook,pile,shelfLabel} from './bellsBindings.js'
const oak=0x915632,black=0x282021,old=0x533223,walnut=0x683822,brass=0xcc994c,
 paper=0xffefd2,honey=0xb57942,rose=0x99352a,half=pi*.5
function vase(f,l,sunflower=false){
 const c=sunflower?0x374d37:0x314447
 f.pole(0,0,0,.186,.085,c,M.TERRAZZO,.122,11)
 f.pole(0,0,.186,.123,.122,c,M.TERRAZZO,.081,11)
 f.pole(0,0,.301,.023,.085,brass,M.METAL,.085,11)
 if(l<2)return
 const r=rng(sunflower?575:6228)
 for(let j=0;j<(sunflower?7:6);j++){
  const u=j*2.4,k=j===0?.035:r.b(.133,.228)
  let x=cos(u)*k,z=sin(u)*k,y=j===0?.782:r.b(.513,.753)
  f.pipe([0,.278,0],[x,y,z],.007,0x567344,M.MATTE,.004,4)
  for(let n=0;n<3;n++){
   let a=u+n*1.482
   const h=.339+.079*n,g=f.sub(x*.688,z*.688,a)
   g.b.quad(g.p(0,h,0),g.p(.058,h+.041,.124),g.p(0,h-.049,.178),g.p(-.053,h+.04,.066),n===2?0x769149:0x5f762f,M.MATTE)
  }
  const q=f.sub(x,z,u*.316-.591,y)
  if(sunflower){
   q.disk(0,0,.012,.042,.04,0x432e1c,M.MATTE,13)
   for(let i=0;i<14;i++){
    let a=i*TAU/14
    const p=(r,b,t)=>q.p(r*cos(b),r*sin(b),t)
    q.b.quad(p(.032,a,0),p(.078,a-.235,.024),p(.106,a,.004),p(.069,a+.251,.014),i%3===0?0xf8cd31:0xf4a31e,M.MATTE)
   }
  }else{
   q.ball(0,0,0,.039,0xffd1ba,M.FABRIC,.066,.042,6)
   for(let d of [-1,1])q.ball(.032*d,.007,0,.032,j%2===0?0xd56980:0xc64955,M.FABRIC,.052,.043,5)
  }
 }
}


// Pair of bronze and plaster shop ornaments resting on the glass-front
// cabinets below the balcony. A turned base supports each figure.
function bust(f,hat,l){
 const stone=hat?0xd4bb86:0x674434,c=hat?0x51362a:0x533324
 f.box(0,.023,0,.372,.046,.219,old,M.STAINED)
 f.pole(0,0,.047,.083,.148,stone,M.STONE,.092,11)
 f.ball(0,.153,0,.187,c,M.STONE,.101,.112,9)
 f.pole(0,0,.148,.139,.084,stone,M.STONE,.067,9)
 f.ball(0,.343,-.032,.129,c,M.STONE,.158,.112,10)
 f.ball(0,.327,.029,.099,stone,M.STONE,.137,.107,10)
 if(l===2){
  f.ball(0,.317,.138,.016,stone,M.STONE,.033,.017,7)
  for(let s of [-1,1]){
   f.ball(s*.042,.337,.125,.018,tint(stone,.519),M.STONE,.009,.007,5)
   f.ball(s*.112,.271,-.022,.045,c,M.STONE,.108,.083,7)
   f.beam([.137*s,.202,0],[s*.026,.12,.109],.036,.072,stone,M.STONE)
  }
  f.ball(0,.264,.119,.029,tint(stone,.857),M.STONE,.009,.014,6)
 }
 if(hat){
  f.pole(0,0,.426,.029,.187,black,M.FABRIC,.204,18)
  f.pole(0,0,.455,.129,.153,black,M.FABRIC,.129,13)
  f.pole(0,0,.471,.032,.154,old,M.PLANK,.149,13)
 }else for(let j=-3;j<=3;j++)f.ball(j*.029,.458-.031*abs(j),.031,.047,c,M.STONE,.05,.065,6)
}
function cabinet(f,w,h,l,seed,cloth=false){
 const c=seed%2===0?0x5a3624:0x6c3927
 f.box(0,.104,-.222,w,.208,.446,c,M.PLANK)
 f.box(0,h-.043,-.246,w+.043,.089,.561,c,M.PLANK)
 for(let j of [-1,1])f.box(j*(w/2-.042),h*.493,-.218,.084,h-.08,.474,c,M.PLANK)
 let y=.19
 if(!cloth)cases(f.sub(0,-.061,0,y),w-.152,h-y-.099,1,h>1.57?5:4,seed,l,[],false)
 else{
  f.box(0,h/2,-.487,w,h,.032,rose,M.FABRIC)
  for(let i=0;i<3;i++){
   const a=f.sub(0,-.131,0,y+(h-y-.087)/3*i)
   a.box(0,0,-.064,w-.147,.018,.373,paper,M.METAL)
   if(i!==1)displayBook(a.sub(.017,0,-.061,.009),seed%31+i,.189,.262,l)
   else for(let j=-1;j<=1;j++){
    a.pole(.146*j,0,.008,.149,.044,0xede4cf,M.TERRAZZO,.031,7)
    a.ball(.146*j,.164,0,.047,paper,M.STONE)
   }
  }
 }
 glass(f,0,w-.105,.179,h-.078,.014,.296)
 f.box(0,h*.493,.019,.045,h-.067,.031,c,M.PLANK)
 f.disk(.048,h*.516,.051,.019,.019,brass,M.METAL,10)
 f.box(0,.174,.023,w,.026,.057,oak,M.PLANK)
 f.box(0,h-.11,.023,w,.024,.071,oak,M.PLANK)
}
function drawers(f,w,h,m,n,l){
 f.box(0,h/2,-.189,w,h,.378,0x714328,M.STAINED)
 let d=(w-.046)/m,r=(h-.055)/n
 for(let j=0;j<m;j++)for(let k=0;k<n;k++){
  let x=(j+.5-m/2)*d,y=(k+.5-n/2)*r+h/2,z=(j+k)%5===2?.024:.012
  f.box(x,y,z,d-.009,r-.011,z*2+.004,(k+j)%3===0?oak:walnut,M.PLANK,31)
  if(l===2){
   f.front(x,y+.012,z*2+.006,.117,.043,brass,M.METAL)
   f.front(x,y+.012,z*2+.008,.099,.027,paper)
   f.box(x,y-.032,z*2+.015,.068,.019,.034,brass,M.METAL)
  }
 }
}
function study(f,l){
 // Lower shelves below the gallery read through the gap between the cases.
 for(let s of [-1,1]){
  let q=f.sub(1.203*s,-9.91,.014*s)
  let tall=s<0
  let h=tall?1.926:1.486
  cabinet(q,.825,h,l,tall?374:447)
  bust(q.sub(0,-.184,-.16*s,h+.002),s>0,l)
  let side=f.sub(s*2.572,-9.995,-s*.048)
  if(tall){
   drawers(side,.733,1.267,3,8,l)
   pile(side.sub(.145,-.173,.022,1.27),512,.179,4,l)
   displayBook(side.sub(-.154,-.12,-.002,1.268),5,.211,.31,l)
   let rack=f.sub(-1.901,-9.968)
   for(let j=0;j<7;j++){
    rack.box(0,.296+j*.182,-.11,.475,.226,.046,j%2===1?0xab3b26:0xb59a6a,M.PLANK)
    displayBook(rack.sub(-.097,0,0,.189+j*.198),119+j,.141,.195,l,.052)
    displayBook(rack.sub(.088,0,0,.214+j*.198),89-j,.126,.176,l,.044)
   }
  }else{
   cabinet(side,.764,1.983,l,18,true)
   vase(side.sub(.048,-.198,.499,1.99),l,true)
   let rack=f.sub(1.94,-9.919)
   pile(rack.sub(0,-.194),548,.31,10,l)
   rack.box(0,.191,-.191,.309,.289,.372,0xac8653,M.STUCCO)
   let a=rack.sub(-.124,-.106,.072,.347)
   displayBook(a,16,.232,.327,l)
  }
  const soffit=f.sub(2.134*s,-11.941)
  soffit.box(0,2.981,.12,2.339,.054,3.096,0xc9b28f,M.MAPLE,32)
 }
}
function register(f,l){
 f.box(0,.014,0,.23,.028,.162,0x392b22)
 f.box(0,.095,-.022,.071,.152,.083,0x41332c,M.METAL)
 f.box(0,.189,-.063,.315,.211,.05,black,M.METAL)
 f.front(0,.19,-.034,.283,.176,0xf6ebcb,M.GLOW)
 if(l===2){
  f.front(0,.244,-.03,.258,.041,greenInk)
  sign(f,0,.241,-.026,.214,.032,'Bell’s Books',paper,'Fraunces',514,4)
  for(let j=0;j<4;j++)f.front(-.028,.194-.022*j,-.03,.201-.021*j,.006,0x604d38)
 }
 f.box(.223,.038,0,.134,.076,.11,black,M.METAL)
 f.box(.223,.127,-.022,.079,.164,.012,paper)
}
const greenInk=0x304741
function salesDesk(f,w,d,l){
 const length=d-.654
 for(let s of [-1,1]){
  const x=(w/2-.212)*s,c=f.sub(x,0)
  c.box(-.142*s,.465,0,.115,.928,length,old,M.STAINED)
  c.box(0,.953,0,.525,.062,length+.069,walnut,M.STAINED)
  c.box(0,.879,0,.501,.044,length+.034,oak,M.PLANK)
  let q=c.sub(s*.214,0,-s*half)
  cases(q,length,.879,3,3,581+s,l,s>0?['FIRST EDITIONS','NEW ARRIVALS']:[],false)
  if(s>0){
   vase(c.sub(0,.711,0,.99),l)
   if(l===2)incidentals(c.sub(0,0,-.021,.986))
   const p=c.sub(.064,-.634,-.11,.988)
   p.pole(0,0,0,.115,.097,0xb67638,M.PLANK,.114,11)
   p.pole(0,0,.108,.02,.116,brass,M.PLANK,.117,10)
   p.ring(0,.116,0,.109,.112,.012,brass,M.PLANK,13)
   for(let j=-2;j<=2;j++)p.box(j*.026,.144,j*.009,.042,.077,.095,j%2?paper:greenInk,M.MATTE)
   pile(c.sub(-.027,-.938,.269,.987),905,.204,4,l)
   displayBook(c.sub(.119,-1.083,-half,.987),1,.173,.264,l)
  }else for(let i=-3;i<=3;i++)pile(c.sub(.021,.333*i,.03*i,.985),43+i*5,.181,i+5,l)
  let a=f.sub(0,(d/2-.16)*s,s===1?0:pi)
  a.box(0,.479,-.157,w,.947,.056,oak,M.STAINED)
  a.box(0,.947,0,w+.104,.063,.467,walnut,M.STAINED)
  cases(a.sub(0,.186),w,.897,2,3,704+s,l,[],false)
  if(s===1){
   cabinet(a.sub(.514,.179,0,.981),.569,1.043,l,296,true)
   vase(a.sub(.506,-.097,pi,2.024),l)
   register(a.sub(-.052,.039,-.183,.982),l)
   pile(a.sub(-.36,-.024,-.084,.982),172,.2,4,l)
   drawers(a.sub(-.645,.057,0,.985),.38,.679,2,4,l)
  }else{
   for(let j=-2;j<=2;j++){
    const t=a.sub(.365*j,-.03,-.029*j,.982)
    if(j%2)pile(t,187+j,.215,j+4,l)
    else displayBook(t,21+j,.196,.247,l)
   }
  }
 }
}
function table(f,w,d,name,l){
 for(let s of [-1,1]){
  for(let j of [-1,1])f.box(j*(w/2-.053),.419,s*(d/2-.049),.064,.801,.064,walnut,M.MAPLE)
  const p=f.sub(s*(w/2-.074),0,-s*half)
  cases(p,d-.191,.687,1,2,s+39,l,[],false)
 }
 f.box(0,.808,0,w,.084,d,oak,M.STAINED)
 f.box(0,.742,0,w+.012,.048,d+.017,old,M.PLANK)
 const news=name==='new',cards=name==='cards'
 let seed=cards?4:news?0:17
 let N=cards?2:news?4:3
 for(let j=0;j<N;j++){
  let y=.852+j*.154,z=d*.5-.19-j*.257
  if(j){
   f.box(0,y-.073,z-.117,w-.123,.146,.292,old,M.STAINED)
   f.box(0,y-.015,z-.103,w-.09,.021,.34,honey,M.MAPLE)
  }
  for(let s of [-1,0,1]){
   const q=f.sub(s*.234,z,-s*.068,y)
   let id=seed+j*3+s+1
   if(j===0&&s>0)pile(q.sub(0,-.091),id,.142,2,l)
   else displayBook(q,id,.189,.261,l,.232)
  }
 }
 const t=f.sub(0,.161-d/2,pi,.852)
 if(cards)for(let j of [-1,1])pile(t.sub(j*.134,0),327+j,.178,5+j,l)
 else if(!news)vase(t,l,true)
 else{
  pile(t.sub(.19,-.108,.089),327,.232,5,l)
  pile(t.sub(-.141,-.091,-.048),233,.229,7,l)
 }
 shelfLabel(f.sub(0,d/2),0,.809,cards?'POETRY':news?'NEW ARRIVALS':'FINE BINDINGS',.538)
}


function peninsula(f,w,l,i,side){
 const north=side>0
 const tag=north?[
  ['RELIGION','ANCIENT HISTORY','PHILOSOPHY'],['SCIENCE','MATHEMATICS','TECHNOLOGY'],['CALIFORNIA','PALO ALTO','STANFORD']
 ]:[
  ['THE WEST','AMERICANA','TRAVEL'],['ANCIENT HISTORY','MEDIEVAL','EUROPE'],['LETTERS','BIOGRAPHY','POLITICS'],['AMERICAN HISTORY','EXPLORATION','MILITARY']
 ]
 const h=1.836+(i%3)*.243
 for(let s of [-1,1]){
  const q=f.sub(0,s*.327,s===1?0:pi)
  cases(q,w,h,3,5+i%3,803+i*577+s*107+side*169,l,s>0?tag[i]:[])
 }
 let end=f.sub(-side*w/2,0,side*half)
 end.box(0,h/2,.007,.683,h,.049,oak,M.STAINED)
 end.box(0,.066,.03,.688,.132,.057,old,M.MAPLE)
 end.box(0,h,.03,.721,.075,.072,old,M.MAPLE)
 for(let x of [-.306,.306])end.box(x,h/2,.038,.039,h,.048,walnut,M.PLANK)
 for(let [j,label] of tag[i].entries())sign(end,0,h-.22-j*.104,.038,.477,.09,label,paper,'Fraunces',555,7)
 for(let j=0;j<3;j++){
  let p=end.sub(0,.091,0,.309+j*.393)
  p.box(0,0,0,.569,.029,.15,honey,M.MAPLE)
  for(let s of [-1,1])displayBook(p.sub(.121*s,.017,0,.017),80+i*21+j*5+s+side,.178,.243,l,.083)
 }
 f.box(0,h+.029,0,w+.078,.062,.771,old,M.PLANK)
 if(!l)return
 for(let j=-2;j<=2;j++){
  let q=f.sub(.423*j,.068,.059*cos(i+j),h+.061)
  let id=(38+i*5+j+side)%36
  if(i===0||j%3===0)displayBook(q,id,.194,.284,l)
  else pile(q,id,.185,3+j,l)
 }
}
function atlas(){
 return pic('bells-local-map',283,396,(c,w,h)=>{
  c.fillStyle='#e3d2a0';c.fillRect(0,0,w,h)
  c.strokeStyle='#7b622f';c.strokeRect(8,8,w-16,h-16)
  c.lineWidth=3;c.strokeRect(12,12,w-24,h-24)
  textFit(c,'PALO ALTO',w/2,36,193,21,'Fraunces',540,'#372921',13)
  textFit(c,'SANTA CLARA VALLEY',w/2,57,151,8,'Narrow',568,'#574926',17)
  c.save()
  c.beginPath();c.rect(18,71,247,301);c.clip()
  c.translate(115,184);c.rotate(-.421)
  for(let j=-3;j<6;j++)for(let k=-3;k<4;k++){
   c.fillStyle=j===2&&k===1?'#b38155':k===-2?'#a8ae75':'#c5a96e'
   c.fillRect(k*52+3,j*36+2,46,31)
   c.strokeStyle='#75654d';c.lineWidth=.72;c.strokeRect(k*52+3,j*36+2,46,31)
   for(let d=1;d<5;d++){
    c.strokeStyle='#807850';c.strokeRect(k*52+3,j*36+2,9.2*d,16)
   }
  }
  c.fillStyle='#bac383';c.fillRect(-235,-154,124,383)
  c.fillStyle='#617342';c.beginPath();c.ellipse(-157,-1,35,21,0,0,TAU);c.fill()
  c.fillStyle='#ece1b8';c.fillRect(-199,-6,364,12)
  textFit(c,'UNIVERSITY AVENUE',4,-1,148,7,'Narrow',656,'#4f342b',27)
  for(let x of [-92,-88]){c.fillStyle='#6d5b41';c.fillRect(x,-151,1,400)}
  c.restore()
 })
}
function mapRoom(f,w,d,l){
 for(let s of [1,-1]){
  const p=f.sub(s*w/2,0,-s*half)
  drawers(p,d,.898,2,6,l)
 }
 f.box(0,.423,0,w-.055,.842,d,oak,M.PLANK)
 f.box(0,.908,0,w+.061,.074,d+.028,old,M.MAPLE)
 for(let s of [-1,1]){
  const a=f.sub(0,d*s*.5,s<0?pi:0)
  a.box(0,.433,.016,w,.849,.043,walnut,M.PLANK)
  a.box(0,.452,.047,w-.152,.717,.031,0x955834,M.MAPLE)
  a.front(0,.449,.067,.822,.165,brass,M.METAL)
  sign(a,0,.452,.073,.685,.122,'MAPS & ATLASES',0x362719,'Fraunces',577,7)
  a.box(0,.099,.037,w+.029,.18,.124,old,M.STAINED)
 }
 if(l===2)compass(f.sub(-.174,-.374,.341,.955))
 f.flat(0,.951,-.128,.844,1.126,0xfff7dc,M.SIGN,atlas())
 f.flat(-.395,.954,-.444,.051,.041,brass,M.METAL)
 pile(f.sub(.211,.619,.132,.951),31,.227,3,l)
 pile(f.sub(-.24,.669,-.237,.954),23,.24,5,l)
 // Rolled charts bound with faded ribbon.
 for(let x of [-.478,.475]){
  f.pipe([x,1,-.751],[x,1,.37],.057,paper,M.MATTE,.053,11)
  for(let z of [-.576,.105])f.pipe([x,1,z],[x,1,z+.028],.058,rose,M.FABRIC,.059,10)
 }
}
function rear(f,l){
 const rear=f.sub(0,-29.082)
 cases(rear.sub(-1.729,0),2.744,2.822,3,8,1011,l,['THE COAST','BAY AREA','CALIFORNIA'])
 cases(rear.sub(2.053,0),2.153,2.822,2,8,1074,l,['WESTERN US','UTAH'])
 let p=rear.sub(.313,-.203)
 p.box(0,1.233,.017,1.347,2.478,.157,0x583124,M.PLANK)
 p.front(0,1.295,.104,1.123,2.266,0x7b5034,M.MAPLE)
 for(let x of [-.245,.245])for(let y of [.487,1.29,2.01]){
  p.front(x,y,.117,.421,.612,0x553221,M.PLANK)
  p.front(x,y,.123,.391,.578,0x6e432f,M.MAPLE)
 }
 p.ball(.419,1.1,.185,.052,brass,M.METAL)
 p.front(0,1.584,.139,.487,.174,0xe1ba6f,M.METAL)
 sign(p,0,1.583,.151,.424,.127,'PRIVATE',black,'Fraunces',531,5)
}
export function bellStock(f,l){
 const downstairs=f.sub(0,0,0,low),gallery=f.sub(0,0,0,high)
 for(let [kind,x,d,w,L]of frontTables){
  let p=downstairs.sub(x,-d)
  if(kind==='desk')salesDesk(p,w,L,l)
  else table(p,w,L,kind,l)
 }
 study(downstairs,l)
 for(let [kind,x,d,w,D]of highTables){
  let p=gallery.sub(x,-d)
  if(kind==='map')mapRoom(p,w,D,l)
  else if(kind==='window'){
   cabinet(p.sub(0,.263),w,1.279,l,821)
   if(l===2)readingGlobe(p.sub(.357,.07,0,1.279))
   pile(p.sub(-.211,.037,.342,1.279),126,.22,4,l)
   displayBook(p.sub(-.615,.083,0,1.279),1,.22,.332,l)
  }else peninsula(p,w,l,+kind.at(-1),x>0?1:-1)
 }
 rear(gallery,l)
}


// Small things on the customer side. The open pad, loose slips and pen
// pot stay inside the jamb of the desk, clear of the centre aisle.
function incidentals(f){
 let pad=f.sub(.104,.063,-.082)
 pad.box(0,.012,0,.213,.024,.264,0xb2a081,M.MATTE)
 pad.flat(0,.025,0,.206,.256,paper)
 for(let j=-4;j<=5;j++)pad.flat(0,.027,j*.021,.183,.001,0x496174)
 pad.flat(.056,.027,0,.002,.251,rose)
 let pen=pad.sub(-.026,.003,.52,.032)
 pen.pipe([0,0,-.085],[0,0,.085],.007,greenInk,M.METAL,.008,6)
 pen.pipe([0,0,.056],[0,0,.085],.008,brass,M.METAL,.001,7)
 for(let s of [-1,1]){
  let p=f.sub(-.06*s-.043,-.233,s*.181)
  p.box(0,.006,0,.095,.011,.168,paper,M.MATTE)
  for(let k=0;k<=6;k++)p.flat(0,.013,-.046+k*.012,.054-.022*sin(k),.003,0x563d2c)
 }
 let p=f.sub(-.094,.209)
 p.pole(0,0,0,.122,.044,0x456b69,M.TERRAZZO,.053,10)
 p.pole(0,0,.122,.006,.054,brass,M.METAL,.055,10)
 const r=rng(333)
 for(let i=0;i<8;i++){
  let x=r.b(-.054,.065),z=r.b(-.063,.055)
  p.pipe([0,.052,.002],[x,r.b(.212,.256),z],.005,r.pick([0x8a241a,0x3268a2,0xf0ae3a,black]),M.METAL,.006,5)
 }
 let bell=f.sub(.118,.366)
 bell.pole(0,0,0,.013,.061,old,M.MAPLE,.056,11)
 bell.ball(0,.022,0,.053,brass,M.CHROME,.049,.053,11)
 bell.pole(0,0,.068,.013,.008,black,M.METAL)
 bell.ball(0,.081,0,.017,0xe1b455,M.METAL,.006,.017,8)
}
function compass(f){
 f.pole(0,0,0,.02,.112,old,M.STAINED,.106,15)
 f.pole(0,0,.018,.017,.104,brass,M.METAL,.105,21)
 f.pole(0,0,.034,.004,.094,0xf7e5b5,M.MATTE,.094,21)
 for(let j=0;j<16;j++){
  let p=f.sub(0,0,TAU*j/16)
  p.flat(0,.039,.073,.003,.024,black)
 }
 f.b.tri(f.p(-.014,.041,0),f.p(.015,.041,0),f.p(0,.041,-.087),rose)
 f.b.tri(f.p(.013,.041,0),f.p(-.011,.041,0),f.p(0,.041,.078),black)
 f.ball(0,.043,0,.011,brass,M.METAL)
}
function readingGlobe(f){
 f.pole(0,0,0,.019,.162,old,M.STAINED,.167,11)
 f.pole(0,0,.022,.204,.045,brass,M.METAL,.029,8)
 f.ring(0,.402,.007,.236,.238,.012,brass,M.METAL,34,0,TAU)
 f.ball(0,.407,0,.197,0x5f7975,M.MATTE,.198,.197,14)
 for(let j=-3;j<=3;j++)f.pole(0,0,.403+.043*j,.003,Math.sqrt(.197**2-(.043*j)**2)+.002,honey,M.METAL,undefined,14,false)
 for(let j=0;j<12;j++){
  const p=f.sub(0,0,j*.5236+.102)
  p.ring(0,.407,0,.196,.196,.003,0xfae6a9,M.METAL,11,0,pi)
 }
 // Rough continental silhouettes painted into the small relief globe.
 let q=f.sub(0,0,-.172,.407)
 const spot=(x,y)=>q.p(x,y,Math.sqrt(.199**2-x*x-y*y))
 function isle(x,y,r,t){
  const a=(n)=>spot(x+r*cos(n),y+t*sin(n))
  for(let i=0;i<8;i++)q.b.tri(spot(x,y),a(i*pi/4),a((i+1)*pi/4),0xbf9b56,M.FABRIC)
 }
 for(let p of [[-.077,.083,.052,.036],[-.039,.041,.036,.023],[-.026,-.016,.041,.039],[-.014,-.068,.029,.054],[.068,.071,.053,.025],[.075,-.011,.051,.066],[.118,.042,.038,.048],[.123,-.076,.021,.018]])isle(...p)
}

