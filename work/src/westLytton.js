import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

import {roadBike,cityBike} from './roadbike.js'
// North frontage from the former two-tenant strip to Emerson. Each
// facade follows its surveyed baseline, including the inset door at 151.
const butter=0xd8a055,orange=0xb97732,teak=0x69311e,ruby=0x8b2821,ivory=0xf4e5c9
const charcoal=0x323333,zinc=0x898a84,walnut=0x6d4938,gray=0xaaa29a,blue=0x6695a1
function face(r,i,b){
 let e=edge(r[4],i)
 const q=new Frame(b,e.cx,e.cz,e.a)
 q.len=e.w
 return q
}
function top(q,w,h,l,c){
 cap(q,w,h,c,M.STONE,.291)
 if(l){
  q.box(0,h-.331,0,w,.133,.228,tint(c,.754),M.STONE)
  q.box(0,h-.221,.036,w,.09,.249,tint(c,.961),M.STONE)
 }
}
function clerk(f,l,w){
 room(f,w,3.013,5.978,0xe9dbbc,0x958774,0xc6b89c,.146)
 glazing(f,-.893,w-1.814,.649,2.912,3,charcoal,l,0,2.193)
 entry(f,w*.5-.909,-.067,1.43,2.91,charcoal,l,'127',false,2.45)
 f.box(-.893,.289,0,w-1.706,.573,.239,0x845f47,M.BRICK)
 f.box(-.893,.597,.071,w-1.611,.112,.319,ivory,M.STONE)
 if(!l)return
 for(let i=0;i<3;i++){
  let p=f.sub(-2.347+i*1.718,-2.021)
  p.box(0,.879,0,1.163,.086,.739,0x8b6f4a,M.PLANK)
  p.box(0,1.196,.117,.651,.367,.077,0x42474b,M.METAL)
  p.box(0,1.046,0,.16,.279,.104,silver,M.METAL)
  for(let s of [-1,1])p.box(s*.434,.521,-.043,.067,.732,.566,charcoal,M.METAL)
  p.box(0,2.891,0,1.388,.031,.426,0xfceac2,M.GLOW)
 }
 for(let j=0;j<6;j++)f.box(-.893,2.427+j*.076,.089,w-1.981,.039,.071,0xbfb7a1,M.METAL)
 f.box(0,1.527,-5.813,4.784,2.047,.208,0x8c8d7a,M.FABRIC)
}
// Broad clipped-corner lightbox over the deep gold foyer.
function lightbox(q,l){
 const u=q.sub(0,.173)
 let logo=pic('west/darbar',408,112,(c,w,h)=>{
  textFit(c,'DARBAR',w*.5,31,w*.603,46,'Sans',900,'#d5192e',0)
  textFit(c,'NORTH & SOUTH INDIAN CUISINE',w*.5,82,w*.911,29,'Narrow',750,'#182329',1)
 })
 for(let j=0;j<2;j++){
  let x=1.972-j*.043,y=.543-j*.044,p=.198
  const points=[[-x,-y+p],[-x+p,-y],[x-p,-y],[x,-y+p],[x,y-p],[x-p,y],[-x+p,y],[-x,y-p]]
  for(let i=0;i<8;i++){
   let [a,b]=points[i],[c,d]=points[(i+1)%8],z=.18+j*.017
   u.b.tri(u.p(0,3.894,z),u.p(a,3.894+b,z),u.p(c,3.894+d,z),j?0xfaf3dd:teak,j?M.GLOW:M.METAL)
   if(!j)u.b.quad(u.p(a,3.894+b,-.183),u.p(c,3.894+d,-.183),u.p(c,3.894+d,z),u.p(a,3.894+b,z),teak,M.METAL)
  }
 }
 sign(u,0,3.894,.207,3.879,1.004,logo,paper,'Sans',700,2,true)
}
function dinner(q,l,dine,index){
 if(!dine){
  q.box(0,.744,0,1.241,.079,.819,0xe1c9aa,M.FABRIC)
  q.box(0,.558,0,1.214,.369,.791,0x9a5238,M.FABRIC)
  if(l){
   q.pole(0,0,.789,.118,.047,0xaf935d,M.METAL)
   q.pole(0,0,.91,.091,.067,0xffd88b,M.GLOW)
  }
 }
 for(let i of [-1,1]){
  const p=q.sub(0,.595*i,i>0?pi:0)
  if(dine){if(index<3)dine(p,23+index*2+i);continue}
  p.box(0,.432,0,.487,.073,.451,ruby,M.PLANK)
  p.box(0,.703,-.213,.461,.421,.046,teak,M.PLANK)
  if(l){
   for(let s of [-1,1])for(let t of [-1,1])p.box(s*.212,.247,t*.197,.035,.454,.035,teak,M.PLANK)
   const a=q.sub(0,.22*i)
   a.pole(0,0,.79,.021,.142,0xf8edd9,M.STONE,.153,9)
   a.pole(-.284,.012,.794,.067,.081,silver,M.CHROME,.12,9)
   a.pole(-.284,.012,.86,.018,.103,index%2?0xcb7225:0xc48c41,M.MATTE,.104,8)
   a.pole(.377,0,.793,.209,.047,0x8b5a39,M.GLASS,.054)
  }
 }
}
function darbRoom(p,l,dine=null){
 const w=6.938
 if(!dine){
  room(p,w,3.022,8.251,0xf0d4a4,0x805439,0xbf9967,.136)
  p.box(0,1.559,-8.163,w,2.941,.083,0xa2442d,M.STUCCO)
  p.box(.779,1.311,-8.084,1.71,2.368,.136,0x553a2a,M.PLANK)
  p.front(.779,1.344,-7.998,1.506,2.159,0xa99d76,M.STONE)
  p.disk(.82,2.646,-8.05,.209,.209,0x5d3222,M.METAL)
  p.disk(.82,2.646,-8.043,.18,.18,ivory,M.STONE)
  p.front(.779,2.704,-8.038,.024,.127,teak)
  p.front(.866,2.646,-8.034,.123,.021,teak)
  for(let i of [-1,1]){
   let a=p.sub(i*(w/2-.019),-4.059,pi/2*i)
   a.box(0,.653,0,8.064,1.086,.13,0xdd994a,M.STUCCO)
   a.box(0,1.198,.076,8.111,.082,.119,teak,M.PLANK)
   if(l){
    for(let j=0;j<5;j++){
     let u=a.sub((j-2)*1.441,.011)
     if(j%2){
      for(let s of [-1,1])u.beam([0,2.31,.038],[s*.309,1.917,.038],.034,.025,teak,M.PLANK)
      for(let s of [-1,1])u.beam([0,1.531,.038],[s*.309,1.917,.038],.034,.025,teak,M.PLANK)
      u.disk(0,1.937,.039,.139,.263,0x4e766c,M.TILE)
     }else{
      u.box(0,2.02,.029,1.089,.846,.069,walnut,M.PLANK)
      u.front(0,2.02,.074,1.023,.768,0xc6935c,M.TILE)
      for(let t=-1;t<=1;t++)u.disk(t*.273,2.021,.086,.122,.279,t===0?0x7f9b71:0xb36033,M.FABRIC)
     }
    }
   }
  }
  if(l)for(let j=0;j<4;j++){
   let x=j*.628-2.804
   p.box(x,1.08,-6.752,.631,1.842,.082,teak,M.PLANK)
   p.arch(x,1.972,-6.695,.699,.347,teak,M.PLANK)
   p.front(x,1.139,-6.693,.532,1.54,0x916143,M.FENCE)
   for(let s of [-1,1])p.pole(s*2.169,-1.943-j*1.57,2.986,.032,.099,0xffdb8f,M.GLOW)
  }
 }
 for(let id=0;id<4;id++)dinner(p.sub((id%2?1:-1)*1.736,-1.55-3.058*(id>>1),0,.137),l,dine,id)
}
function darbar(q,l){
 const w=6.964,v=q.sub(0,-1.316)
 darbRoom(v,l)
 for(let s of [-1,1]){
  let a=q.sub(s*(w/2-.271),0)
  a.box(0,1.616,-.698,.551,3.221,1.418,orange,M.STUCCO)
  let d=v.sub(s*2.119,0)
  d.box(0,1.567,0,.986,2.874,.107,teak,M.PLANK)
  if(s===-1)entry(d,0,.091,1.027,2.946,teak,l,'',false,2.253)
  d.arch(0,.256,.168,.844,1.836,0x463122,M.STONE)
  d.front(0,1.641,.183,.716,.628,s<0?0x615245:0xad7a46,M.GLASS)
  if(l){
   d.ring(0,1.759,.188,.364,.233,.019,0x9e7444,M.METAL)
   for(let x of [-.353,.353])d.box(x,1.023,.186,.022,1.467,.027,0x967044,M.PLANK)
  }
  d.box(s*.645,1.484,-.033,.337,2.91,.213,orange,M.STUCCO)
  d.front(0,2.622,.169,.886,.623,s<0?teak:0x3c2720,M.PLANK)
  if(s<0){
   d.ring(0,2.769,.189,.329,.117,.015,gold,M.METAL)
   sign(d,0,2.709,.184,.849,.253,'129',cream,'Fraunces',700,9)
   sign(d,0,2.463,.184,.722,.129,'LYTTON',cream,'Fraunces',600,8)
   d.box(.321,1.178,.221,.049,.293,.064,gold,M.METAL)
  }
 }
 glazing(v,0,3.151,.156,2.888,3,teak,l,0,0,.05,.292)
 for(let x of [-1.036,0,1.036]){
  v.box(x,2.808,.053,1.041,.396,.093,teak,M.PLANK)
  archBand(v.sub(0,.098),x,2.451,.014,1.012,.213,.048,gold,M.METAL,l,16)
  if(l)for(let i=-3;i<=3;i++)v.disk(x+i*.126,2.746,.105,.026,.039,gold,M.METAL,7)
 }
 v.front(.972,1.899,.084,.558,.321,cream,M.MATTE)
 sign(v,.972,1.898,.089,.509,.204,'OPEN',0xb32819,'Narrow',800)
 q.box(0,.093,-.629,w,.15,1.482,0x9d7353,M.TERRAZZO)
 q.box(0,3.037,-.652,w,.116,1.398,walnut,M.PLANK)
 for(let z of [-.412,-.82])q.box(0,2.965,z,4.184,.045,.086,0xffe1a3,M.GLOW)
 q.box(0,3.997,-.207,w,1.924,.536,0xa53624,M.STUCCO)
 q.box(0,3.149,.315,w-.329,.199,.977,0x464341,M.METAL)
 q.box(0,3.141,.788,w-.327,.164,.073,0xa29380,M.METAL)
 lightbox(q,l)
 let f=rng(129)
 for(let i of [-1,0,1])pots(q,i*.729,-.583,f,l,i?.833:1.027,i===0?0xd95539:0,.165)
}
function pair(b,r,l){
 const q=face(r,1,b),w=q.len*.5,h=r[2]
 lyttonWalk(b,l)
 shell(b,r,l,0xcaa386,M.STUCCO,['N'])
 for(let s of [-1,1]){
  let p=q.sub(s*w*.5,0)
  if(s===1)darbar(p,l)
  else{
   clerk(p,l,6.826)
   p.box(0,3.956,-.223,w,2.022,.434,0x544c42,M.STUCCO)
   p.box(0,3.069,.265,w-.404,.128,.893,0x736050,M.METAL)
  }
  top(p,w,h,l,0xb3835b)
 }
 for(let j=-1;j<=1;j++){
  let p=q.sub(j*(w-.179),0)
  p.box(0,2.349,-.711,j?.386:.625,4.698,1.448,j<0?0xd8c2a1:0xb37a43,M.STUCCO)
  p.box(0,.365,-.684,j?.441:.667,.571,1.518,0x734831,M.STONE)
 }
}


// 131. Four tall roller shades finish above a continuous lower strip of
// glass. The bronze piers carry round the return to the private parking.
const laserTrim=0x37332c
function laserLobby(p,l){
 room(p,9.39,4.249,5.75,0xf0eadf,0xd4c8bd,0xecdfcd,.157)
 counter(p.sub(1.794,-3.338),3.087,1.141,.734,0xd4c3a8,0xf4eee8,M.STONE)
 tablet(p,2.632,-3.298,1.14,l)
 for(let x of [-3.063,-1.967,-.818]){
  let a=p.sub(x,-2.93)
  a.box(0,.43,0,.841,.398,.886,0xccc1b5,M.FABRIC)
  a.box(0,.826,-.309,.824,.598,.212,0xaca49b,M.FABRIC)
  for(let s of [-1,1])a.box(s*.393,.689,0,.075,.251,.868,0xbeb3aa,M.FABRIC)
  if(l)a.pole(0,-.244,.155,.211,.226,0x685647,M.METAL)
 }
 if(!l)return
 for(let j=0;j<24;j++)p.box(.443+j*.118,.671,-2.966,.059,.781,.023,0x998c77,M.PLANK)
 for(let x of [-2.418,1.862])for(let z of [-.989,-2.61,-4.327])p.pole(x,z,4.194,.065,.12,0xffeed9,M.GLOW)
 for(let i=0;i<3;i++){
  let v=p.sub(-2.009,-5.426,0,.952+i*.435)
  v.box(0,0,0,4.32,.061,.417,walnut,M.PLANK)
  for(let j=0;j<18;j++){
   let a=v.sub((j-8.5)*.197,.052)
   a.pole(0,0,.031,.12+j%4*.017,.039,j%3?paper:blue,M.TILE)
   a.pole(0,0,.151+j%4*.017,.031,.036,charcoal,M.METAL)
  }
 }
}
function logo131(q,x,y,z,w){
 const label=pic('west/paloAltoLaser',352,118,(c,w,h)=>{
  for(let i of [-1,1]){
   c.fillStyle=i===1?'#97c6cb':'#e1ece5'
   c.beginPath();c.arc(w*.5+i*10,22,18,0,pi*2);c.fill()
  }
  textFit(c,'PALO ALTO',w*.5,66,w*.939,42,'Sans',350,'#f8f9f2',8)
  textFit(c,'LASER & SKIN CARE',w*.5,102,w*.711,22,'Serif',550,'#f8f9f2',2)
 })
 sign(q,x,y,z,w,w*.333,label,paper)
}
function laser(b,r,l){
 const p=face(r,2,b),w=p.len,h=r[2],tan=0x94734b
 b.poly([r[4]],h,0xc8c6bc,M.GRAVEL)
 laserLobby(p,l)
 for(let k=0;k<4;k++){
  let x=(k-1.5)*1.807-1.084
  glazing(p,x,1.806,.151,4.281,1,laserTrim,l,.009,1.278,.059,.349)
  p.box(x,2.829,-.218,1.785,2.844,.049,k===3?0xc4c8bd:0xe9e6dd,M.FABRIC)
  p.box(x,1.416,-.156,1.782,.062,.112,silver,M.METAL)
 }
 for(let s of [-1,1])p.box(s*(w/2-.061),2.382,.031,.186,h,.235,tan,M.STONE)
 const t=p.sub(3.578,0)
 t.box(0,3.591,-.031,2.198,1.407,.074,0x523b26,M.PLANK)
 entry(t,0,.057,1.595,2.908,silver,l,'131',false,2.48)
 t.box(0,3.534,.025,1.912,.985,.079,0x626b62,M.GLASS)
 for(let s of [-1,1]){
  t.box(s*.974,2.167,.052,.238,4.244,.196,tan,M.PLANK)
  if(l)for(let j=-1;j<=1;j++)t.box(s*.974+j*.064,2.176,.172,.021,4.184,.047,0xb69a6a,M.PLANK)
 }
 logo131(t,0,3.562,.068,1.739)
 if(l)logo131(p,-.213,2.246,.029,2.416)
 p.box(0,4.46,.017,w,.453,.267,laserTrim,M.METAL)
 cap(p,w,h,0x665c4e,M.STONE)
 perimeter(b,r,(q,w,i)=>{
  if(i===2)return
  const rv=i===3||i===4
  q.front(0,h/2,-.016,w+.076,h,rv?0x9f9989:0xd1cbbd,M.STUCCO)
  cap(q,w,h,0x656053,M.METAL)
  if(!rv&&i!==5)return
  const n=i===3?9:4
  for(let j=0;j<n;j++){
   let x=w*((j+.5)/n-.5)
   if(i===4&&j===3)door(q,x,.034,1.317,3.1,silver,l,'',false,23)
   else pane(q,x,w/n-.029,.958,4.187,1,laserTrim,j%4?41:23,l,.023,3.059,.053,0xd2d2c8)
   q.box(x-w*.5/n,2.349,.043,.095,h,.135,laserTrim,M.METAL)
  }
  q.box(0,.523,.033,w,1.029,.237,0x757364,M.TERRAZZO)
  if(i!==5)q.box(0,4.337,.345,w,.141,1.015,0x6f7068,M.METAL)
 })
 if(l)for(let z of [-179.736,-172.832,-169.636]){
  let p=new Frame(b,-108.171,z,0,h)
  p.box(0,.314,0,1.991,.624,1.497,0xaaa799,M.METAL)
  p.pole(0,0,.625,.056,.62,0x534d47,M.METAL)
 }
}
// 151. Standing seams and hipped ends over the north-south monitor.
function lantern(q,l){
 const c=0x80907a,fold=0x525d54,w=3.493,d=11.296,h=1.885
 let e=q.p.bind(q)
 for(let s of [-1,1]){
  let a=e(w*s,0,-d),b=e(w*s,0,d),u=e(0,h,d-w),v=e(0,h,w-d)
  q.b.quad(a,b,u,v,c,M.TIN)
  q.b.tri(e(-w,0,d*s),e(w,0,d*s),e(0,h,(d-w)*s),tint(c,.941),M.TIN)
  q.box(w*s,-.094,0,.177,.202,d*2+.087,fold,M.METAL)
  q.box(0,-.095,d*s,w*2,.198,.188,fold,M.METAL)
  for(let k of [-1,1])q.beam([w*s,.012,d*k],[0,h+.031,(d-w)*k],.119,.073,fold,M.METAL)
  if(l){
   for(let j=-22;j<=22;j++){
    let x=max(0,abs(j)*.498-d+w)
    q.beam([s*w,.016,j*.498],[s*x,.016+h*(1-x/w),j*.498],.044,.043,0x657463,M.METAL)
   }
   for(let j=-6;j<=6;j++){
    let x=j*.498
    q.beam([x,.023,d*s],[x,.023+h*(1-abs(x)/w),(d-w+abs(x))*s],.037,.051,0x657463,M.METAL)
   }
  }
 }
 q.box(0,h,0,.138,.125,2*(d-w)+.127,fold,M.METAL)
}
function lytton151(b,r,l){
 const h=4.715,c=0x768580,alum=0xe3e3dc
 b.poly([r[4]],h-.022,0xdcd8ce,M.GRAVEL)
 lantern(new Frame(b,-67.65,-170.61,-.011,h),l)
 perimeter(b,r,(q,w,i)=>{
  cap(q,w,h,0x93988b,M.METAL)
  if(i===2){
   room(q,w,3.96,5.219,alum,0xbab0a5,0xeee5cb)
   entry(q,0,0,2.803,3.88,silver,l,'151',true,2.489)
   for(let s of [-1,1])q.box(s*1.633,2.015,.013,.49,4.053,.261,c,M.METAL)
   q.box(0,4.19,.013,w,.615,.321,alum,M.STUCCO)
   counter(q.sub(-.448,-3.337),1.992,1.171,.674,0x8b7054,0xeae7db)
   q.flat(0,.143,1.911,w,4.042,0xb0aa98,M.TERRAZZO)
   return
  }
  q.front(0,h*.5,-.038,w,h,c,M.STUCCO)
  if(i===0||i===4||i===3||i===1||i===7||i===6){
   let n=round(w/1.416)
   q.box(0,.547,0,w,1.089,.139,0x758783,M.TILE)
   pane(q,0,w-.163,1.101,3.64,n,0x778282,M.BLINDS,l,.012,2.883,.062,0xa9bab9)
   q.box(0,4.029,.15,w,.931,.455,alum,M.METAL)
   q.box(0,3.53,.186,w,.082,.506,0x565d55,M.METAL)
   if(l)for(let j=0;j<=n;j++){
    let x=(j/n-.5)*(w-.149)
    q.box(x,1.839,.084,.046,3.432,.177,0x617975,M.METAL)
    if(j%3===0)q.box(x,4.009,.376,.023,.853,.011,silver,M.METAL)
   }
   if(i===6||i===7){
    let x=i===6?4.398:-5.846
    door(q,x,.153,1.915,2.889,alum,l,'',true,23)
   }
  }
 })
 const a=segment(b,-69.68,-155.67,-65.75,-155.86)
 new Frame(b).flat(-67.665,.132,-154.108,2.129,3.498,0xbcb8a9,M.CONCRETE)
 a.box(0,4.109,-1.915,a.len+.164,.837,4.451,alum,M.METAL)
 a.box(0,3.579,.195,a.len+.152,.22,.494,zinc,M.METAL)
 if(l)for(let z of [-.541,-1.523,-2.833])a.pole(0,z,3.653,.047,.179,0xffedcc,M.GLOW)
 if(l)for(let j=0;j<4;j++){
  let v=new Frame(b,-76.971,-161.492-4.824*j,.012,h)
  v.box(0,.387,0,1.208,.792,1.387,0xbbb8af,M.METAL)
  v.pole(0,0,.791,.058,.481,0x686357,M.METAL)
 }
}


// 181. Bronze ribbons, colourful cleft-stone spandrels, cream columns.
// The two sides of the chevron at the main door differ markedly.
const pale=0xe3ddd1,shell181=0x97725e,rim181=0x675142,post181=0xdfd8c9
function belt(q,w,y,h,l,z){
 q.box(0,y,z,w,h,.153,0x685b4c,M.STONE)
 if(!l)return
 const stones=[0x66594b,0x6c665f,0x737364,0x7f6654,0x5e5f5a,0x776d5f,0x625142,0x66655d,0x846b5a]
 let n=max(1,round(w/.57)),k=max(1,round(h/.394)),R=rng(q.x*16+y)
 for(let i=0;i<n;i++)for(let j=0;j<k;j++)q.front(w*((i+.5)/n-.5),y+h*((j+.5)/k-.5),z+.081,w/n-.013,h/k-.01,R.pick(stones),M.SLATE)
 q.box(0,y+h/2,z,w+.018,.043,.228,0x9a8973,M.STONE)
}
function colonnade(q,w,l,street){
 const n=max(1,round(w/6.069))
 q.box(0,8.229,.014,w+.038,2.193,.408,shell181,M.STUCCO)
 cap(q,w,9.356,rim181,M.METAL,.492)
 q.box(0,7.123,.032,w,.086,.376,rim181,M.METAL)
 belt(q,w,1.067,2.135,l,-.018)
 belt(q,w,4.67,1.784,l,.034)
 for(let j=0;j<n;j++){
  const u=q.sub(w*((j+.5)/n-.5),0),v=w/n
  for(let y of [2.109,5.57]){
   pane(u,0,v-.006,y,y+1.593,max(1,round(v/1.271)),0x554134,j%3===1?M.BLINDS:M.WINDOW,l,-.069,0,.044,j%2?0xa9aaa5:0x929699)
   u.box(0,y-.007,.023,v,.096,.235,0x70604c,M.STONE)
  }
  if(street&&w>4.96)u.pole(-v*.5+.437,.163,.108,7.043,.148,post181,M.CONCRETE,.149,11)
  u.box(-v*.5,8.137,.228,.018,1.897,.012,0x7f5e45,M.STUCCO)
 }
}
function foyer181(q,l){
 const w=q.len,border=0xb9afa1
 room(q,w,8.735,6.273,0xf2e5d1,0xcabcb0,0xeae2ce,.139)
 for(let j=0;j<4;j++){
  const x=(j-1.5)*w/4
  q.box(x,4.274,-6.19,w*.25-.019,8.243,.125,j%2?0xb77644:0xa15d2f,M.PLANK)
  for(let y=1;y<8;y++)q.box(x,y,-6.12,w*.25,.018,.014,0x724820,M.PLANK)
 }
 let a=q.sub(w*.5-.091,-3.238,pi/2)
 a.box(0,4.819,0,5.431,.596,.436,pale,M.STUCCO)
 a.box(0,5.121,0,5.489,.118,.382,border,M.METAL)
 if(l){
  for(let j=0;j<4;j++)a.box(0,5.29+j*.242,.146,5.397,.037,.041,silver,M.METAL)
  for(let j=-2;j<=2;j++)a.pole(j*1.163,.129,5.185,.969,.038,paper,M.METAL)
  for(let i=-1;i<=1;i++)for(let z of [-1.049,-3.144,-5.015])q.pole(i*1.792,z,8.657,.061,.131,0xfff3cc,M.GLOW)
 }
 a.box(0,6.931,-.132,5.522,3.571,.221,0xceb393,M.STUCCO)
 q.box(.665,4.811,-4.257,4.178,.508,3.85,paper,M.STONE)
 const f=q.sub(.676,-2.329)
 if(l){
  for(let j=0;j<6;j++)f.box(0,5.188+j*.166,.021,4.148,.026,.03,silver,M.METAL)
  for(let j=-1;j<=2;j++)f.pole(j*1.367-.641,.012,5.067,1.013,.034,paper,M.METAL)
  f.box(0,6.109,.018,4.16,.052,.082,rail,M.METAL)
  pane(f,.403,2.866,5.115,7.714,3,border,M.BLINDS,l,-1.639,7.073)
 }
 counter(q.sub(-.341,-4.281),2.989,1.289,.851,pale,0xe4cdb2,M.STONE)
 for(let i=1;i<=4;i++)q.box(-.341,.236+i*.192,-3.845,2.968,.019,.01,silver,M.METAL)
 if(l)tablet(q,-1.176,-4.202,1.281,l)
 entry(q,.306,.008,2.148,2.544,silver,l,'',true,2.379,.136)
 glazing(q,-1.77,1.996,.159,2.543,2,border,l)
 glazing(q,2.079,1.4,.159,2.543,1,border,l)
 glazing(q,0,w,2.549,8.662,5,border,l,.019,5.966,.056,.311)
 for(let y of [4.201,7.621])q.box(0,y,.049,w,.057,.069,border,M.METAL)
 sign(q,.265,2.734,.092,.743,.341,'181',0x453427,'Sans',680,7)
 q.box(0,8.96,0,w,.561,.228,zinc,M.METAL)
 for(let j=0;j<4;j++)q.box(w*(j/3-.5),9.146,.459,.106,.195,1.224,0x9a907c,M.METAL)
 for(let j=0;j<8;j++)q.box(0,9.254,.06+j*.13,w,.045,.084,pale,M.METAL)
 if(l)q.box(0,8.677,.239,w,.041,.541,border,M.METAL)
 let R=rng(181)
 for(let s of [-1,1]){
  const v=q.sub(s*1.848+.127,s===-1?.776:1.738)
  if(l){
   v.pole(0,0,.129,1.488,.057,0x625536,M.BARK,.029,8)
   for(let t of [-1,1])v.pipe([0,.841,0],[t*.314,1.63,.227],.036,0x625536,M.BARK,.014,6)
   bush(v,0,.932,0,.877,1.432,0x587036,R,l)
   bush(v,.117,.113,.076,.608,.605,0x714d2e,R,l)
   for(let j=-2;j<=2;j++)tuft(v,j*.26,.162,.562,.397,.38,0x69783a,R)
  }
 }
 for(let j=0;j<3;j++){
  let p=q.sub(1.534,.497+.838*j)
  p.box(0,.597,0,.221,.939,.229,border,M.STONE)
  p.box(0,1.083,0,.235,.186,.237,paper,M.GLOW)
  p.box(0,1.203,0,.237,.067,.237,silver,M.METAL)
 }
 q.flat(0,.136,1.466,3.118,3.065,0xb5afa5,M.CONCRETE)
}
function lytton181(b,r,l){
 b.poly([r[4]],9.337,0xbbafa0,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  if(i===1){
   q.len=w
   foyer181(q,l)
  }else colonnade(q,w,l,i<=4)
 })
 const p=new Frame(b,-41.46,-165.238,0,9.258)
 p.pole(0,0,.01,.403,2.081,0x66645f,M.METAL,2.062,8)
 p.pole(0,0,.414,.857,2.013,0xbabebd,M.GLASS,.248,8)
 for(let j=0;j<8;j++){
  let v=p.sub(0,0,j*pi*.25)
  v.beam([0,.404,2.029],[0,1.284,.237],.087,.066,silver,M.METAL)
 }
 // Landing ends at the existing walk. Both flanks remain planted.
 const apron=segment(b,-31.178,-158.617,-28.847,-159.196)
 apron.flat(0,.129,3.221,2.587,6.727,0xbdb29f,M.CONCRETE)
 const h=new Frame(b,-22.147,-174.482,0,9.351)
 h.box(0,.971,0,11.678,2.037,6.857,0x837971,M.METAL)
 for(let j=0;j<4;j++){
  let q=h.sub(0,0,j*pi/2),w=j%2?6.96:11.783,d=j%2?5.941:3.524
  for(let k=0;k<9;k++)q.box(0,.199+k*.204,d,w,.134,.245,zinc,M.METAL)
 }
 if(l)for(let j=0;j<3;j++){
  let q=h.sub(-4.038+j*3.821,0)
  q.box(0,1.568,0,2.808,1.298,3.933,0xb6aa98,M.METAL)
  q.pole(0,0,2.239,.14,1.024,0x514a40,M.METAL)
 }
}
export const lyttonNorth={67911:pair,64412:laser,51486:lytton151,59671:lytton181}
export function lyttonFoot(g,r){
 if(r[0]===67911){
  // The low return in front of 129 corresponds to a planter, modeled
  // individually at the glass. Keep its duplicate out of the sidewalk.
  const s=g.city?.shrub
  if(s)for(let j=s.length-3;j>=0;j-=3)if(s[j]===-923&&s[j+1]===-1235)s.splice(j,3)
  let q=face(r,1,null),x=q.len*.25
  let a=q.p(x-2.802,0,0),b=q.p(x-2.802,0,-1.264),c=q.p(x+2.802,0,-1.264),d=q.p(x+2.802,0,0)
  g.poly([...r[4].slice(0,4),a[0],a[2],b[0],b[2],c[0],c[2],d[0],d[2],...r[4].slice(4)],.13)
  g.rect(q,x,-.541,2.069,.689)
  g.rect(new Frame(null),-113.653,-152.198,2.034,.516)
  return true
 }
 if(r[0]===59671){
  const q=face(r,1,null)
  g.rect(q,1.689,1.643,.671,2.588)
  g.post(q,-1.69,.765,.531)
 }
 return false
}
export function lyttonTables(dine,stand){
 let p=segment(null,-127.52,-155.41,-112.5,-155.33)
 darbRoom(p.sub(p.len*.25,-1.316),2,dine)
 stand(new Frame(null,-105.741,-154.513,1.169),25)
 stand(new Frame(null,-30.061,-157.923,.771),29)
}


function lyttonWalk(b,l){
 const p=new Frame(b)
 const left=-127.486,right=-102.87,z=-154.137
 p.box((left+right)*.5,.072,z,right-left,.135,3.604,0xbab7a9,M.CONCRETE)
 if(!l)return
 const n=13
 for(let j=1;j<n;j++)p.flat(left+(right-left)*j/n,.142,z,.013,3.541,0x93897c,M.METAL)
 for(let [x,z]of [[-125.4,-151.8],[-117.9,-152.1],[-110.1,-152.3],[-103.1,-152.3]]){
  const a=p.sub(x,z)
  a.flat(0,.149,0,1.516,1.311,0x674e36,M.SOIL)
  for(let s of [-1,1]){
   a.box(s*.768,.128,0,.037,.061,1.348,0x867c70,M.STONE)
   a.box(0,.128,s*.662,1.519,.061,.041,0x867c70,M.STONE)
  }
 }
 const v=p.sub(-113.652,-152.087)
 for(let s of [-1,1])v.pole(s*.373,0,.133,.669,.029,0x88837b,M.METAL)
 for(let j=0;j<12;j++){
  let a=j*pi/12,c=(j+1)*pi/12
  v.pipe([.373*cos(a),.801+.221*sin(a),0],[.373*cos(c),.801+.221*sin(c),0],.029,0x88837b,M.METAL,.029,6)
 }
 roadBike(v.sub(0,-.166,.014,.14),l,cityBike,2,0x52747c)
}
export function lyttonGrade(x,z){
 if(x>=-127.486&&x<=-102.87&&z>=-155.93&&z<=-152.348)return .141
 if(x>-68.735&&x< -66.606&&z>=-159.55&&z<=-152.384)return .143
 if(x>-32.168&&x< -27.173&&z>=-159.553&&z<=-152.38)return .13
 return null
}

