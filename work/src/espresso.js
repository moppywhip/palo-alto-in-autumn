// The angled coffee bar and shelves at Verve on University.
// Local origin is the corner between the till and the espresso bar.
import {pi,M,cos,sin,tint,rng} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {tablet,displayCase,glass} from './display.js'
import {bush} from './garden.js'
const oak=0xc89765,maple=0xdeae7a,birch=0xe3c09a,warm=0xffe0a9,stainless=0x948982
const black=0x302928,cream=0xf6f0e2,metal=0xbab5ad,white=0xece7df,teal=0x51757c,coffee=0x533624,ochre=0xcd9552
const turn=pi/10,bar=f=>f.sub(2.701,-6.367,turn)
function rail(q,w,l,height=.921){
 q.box(0,height*.58,-.462,w,height*.784,.831,oak,M.PLANK)
 q.box(0,.088,-.483,w-.081,.177,.749,stainless,17)
 q.box(0,.155,-.104,w-.117,.061,.048,warm,20)
 q.box(0,height-.052,-.45,w+.042,.097,.929,0xaca098,14)
 if(l)for(let i=0,n=Math.round(w/.089);i<n;i++)
   q.box(w*((i+.5)/n-.5),height/2+.047,-.038,.079,height-.257,.055,tint(maple,.848+.144*cos(i*2.409)),12)
}
function hopper(f,l){
 f.box(0,.143,-.024,.196,.278,.171,black,17)
 f.box(0,.242,-.128,.128,.059,.114,black,17)
 f.pole(0,0,.289,.212,.054,coffee,17,.117,11)
 f.pole(0,0,.503,.021,.116,black,17,.122,11)
 f.pole(0,0,.327,.027,.077,black,17,.078,9)
 f.box(0,.073,-.097,.118,.079,.053,metal,17)
 if(l===2){
  f.box(0,.04,.078,.161,.077,.014,stainless,17)
  f.box(0,.224,.074,.089,.049,.023,teal,20)
  for(let s of [-1,1])f.pole(s*.059,.056,.008,.057,.024,black,17,.021,7)
 }
}
function spirit(f,l){
 // Low profile espresso machines, chrome rails, three group heads.
 f.box(0,.139,0,1.016,.198,.559,black,17)
 f.box(0,.283,.039,1.106,.134,.541,stainless,17)
 f.box(0,.242,.287,1.026,.181,.087,metal,19)
 f.box(0,.357,.068,.979,.021,.517,black,17)
 if(!l)return
 for(let s of [-1,1]){
  f.beam([.391*s,.07,.219],[.552*s,.339,.28],.064,.081,metal,19)
  f.box(.516*s,.27,0,.069,.19,.504,metal,19)
  f.pipe([.416*s,.291,-.212],[.442*s,.153,-.293],.014,metal,19)
  f.pipe([.442*s,.153,-.293],[.492*s,.117,-.337],.012,metal,19)
  f.pole(.367*s,.198,.001,.064,.044,black,17)
 }
 f.pipe([-.497,.414,.277],[.497,.414,.277],.012,metal,19)
 for(let j=-1;j<=1;j++){
  let x=j*.256
  f.pole(x,-.207,.152,.096,.071,metal,19)
  f.pipe([x,.168,-.252],[x+.035,.168,-.411],.02,black,17)
  f.disk(x,.245,.335,.039,.039,black,17,9)
  f.disk(x,.245,.338,.026,.026,metal,19,10)
 }
 if(l===2)for(let j=0;j<14;j++){
  let x=(j%7-3)*.129,z=.164-.153*Math.floor(j/7)
  f.pole(x,z,.365,.086,.058,cream,0,.044,9)
  f.pole(x,z,.45,.02,.043,cream,0,.037,9)
 }
}
const card=j=>pic('verve board '+j,156,221,(p,w,h)=>{
 const titles=['COFFEE','TEA','KITCHEN']
 const menus=[
 ['ESPRESSO','AMERICANO','CAPPUCCINO','LATTE','MACCHIATO','MOCHA','POUR OVER','FLASH BREW','NITRO'],
 ['EARL GREY','CHAI','SENCHA','MATCHA','JASMINE','HERBAL TEA','CASCARA','COLD BREW','CHAI LATTE'],
 ['AVOCADO','RICOTTA','SOURDOUGH','JAM TOAST','EGG TOAST','GRANOLA','OATS','YOGURT','PASTRIES']]
 p.fillStyle='#dbb27c';p.fillRect(0,0,w,h)
 textFit(p,titles[j],78,22,126,15,'Sans',686,'#4a3225',4)
 p.fillStyle='#60432b';p.fillRect(15,39,w-30,.8)
 for(let k=0;k<9;k++){
  let y=55+k*17.4
  textFit(p,menus[j][k],63,y,97,10,'Sans',586,'#392d21',1.6)
  p.fillRect(119,y-1,11,1);p.fillRect(121,y+2,7,1)
 }
})
function plant(t,x,z,y,r,l){
 t.pole(x,z,y,.196,.098,white,1,.142,10)
 bush(t,x,y+.216,z,.258,.32,r.pick([0x396238,0x486e31,0x598147]),r,l)
}
function sales(f,l,r){
 const t=f.sub(.151,-4.074,-pi/2)
 t.box(0,.422,.307,5.314,.825,.608,oak,12)
 t.box(0,.849,.311,5.367,.056,.634,birch,14)
 t.box(0,1.774,.06,5.556,1.89,.091,cream,1)
 if(l===2){
  for(let j=0;j<14;j++){
   t.box(0,.947+j*.121,.118,5.48,.009,.006,metal,17)
   for(let i=-8;i<=8;i++)t.box(i*.301,1.006+j*.121,.118,.009,.116,.007,metal,17)
  }
 }
 let u=f.sub(3.565,-2.946,pi/2)
 u.box(0,.427,.116,2.711,.84,.412,maple,12)
 u.box(0,.841,.124,2.796,.042,.462,birch,14)
 for(let d of [-1,1])u.box(d*1.349,1.527,.123,.118,2.946,.57,white,1)
 if(!l)return
 for(let q of [t,u]){
  let w=q===t?5.151:2.651
  for(let d=0;d<3;d++){
   let y=.911+d*.433
   q.box(0,y-.039,.239,w,.036,.484,maple,12)
   q.box(0,y-.079,.122,w-.078,.014,.079,warm,20)
   let n=Math.floor(w/.26)
   for(let j=0;j<n;j++){
    if(d===2&&j%5===1){plant(q,((j+.5)/n-.5)*w,.193,y,r,l);continue}
    let v=q.sub(((j+.5)/n-.5)*w,.197,r.b(-.09,.092),y)
    if(d===1&&j%4===1){
     v.pole(0,0,0,.137,.083,teal,0,.073,10)
     v.pole(0,0,.129,.017,.084,black,17,.084,10)
     continue
    }
    let c=r.pick([white,cream,birch])
    v.box(0,.119,0,.167,.237,.149,c,15)
    v.box(0,.259,0,.169,.039,.044,tint(c,.817),15)
    v.box(0,.113,.077,.116,.121,.005,r.pick([0xe0a757,0xb37b54,0x477d73,cream,0x7992a0]),15)
    if(l===2){
     v.box(0,.144,.081,.084,.015,.005,black)
     for(let i=0;i<3;i++)v.box(0,.107-i*.017,.081,.074,.007,.005,white)
    }
   }
  }
 }
}
export function verveBar(f,l){
 const q=bar(f),r=rng(627322)
 const p=q.sub(0,-2.758,-pi/2)
 rail(q.sub(-1.003,0),2.003,l,.91)
 rail(p,5.551,l,1.041)
 const v=f.sub(1.209,-8.433)
 f.box(2.006,1.645,-13.933,4.076,3.48,4.418,birch,12)
 f.box(3.904,1.716,-13.892,.218,3.5,4.598,maple,12)
 f.box(.754,.472,-9.21,1.257,.921,5.137,oak,12)
 f.box(.767,.931,-9.209,1.36,.065,5.115,taupe,14)
 f.box(2.191,1.558,-11.486,3.312,3.231,.242,teal,1)
 sales(f,l,r)
 for(let j=-1;j<=1;j++){
  let u=v.sub(.836+.981*j,-2.748)
  u.box(0,2.298,.046,.955,1.34,.116,oak,12)
  if(l)sign(u,0,2.291,.108,.921,1.299,card(j+1),white)
 }
 if(!l)return
 let till=q.sub(-1.444,-.41)
 tablet(till,0,.204,.919,l)
 tablet(till,.299,.144,.92,l,1)
 displayCase(q,-.646,-.381,.877,.399,.587,.924,l,oak)
 glass(q,-.646,.867,.938,1.279,-.066,.216)
 for(let i=-2;i<=2;i++)for(let h of [.953,1.126]){
  let x=-.645+i*.148
  q.pole(x,-.292,h,.022,.089,white,0,.088,10)
  for(let d of [-1,0,1])q.ball(x+.021*d,h+.054,-.294-.025*d,.043,tint(ochre,.939+.27*cos(i)),0,.033,.034,7)
 }
 for(let i=0;i<2;i++){
  let t=p.sub(i?1.322:-1.102,-.454,0,1.039)
  spirit(t,l)
  let k=i?1:-1
  for(let j=0;j<3;j++)hopper(t.sub(k*(.728+j*.247),.095),l)
  let s=p.sub(i?1.275:-1.425,.017)
  s.box(0,.996,.082,1.991,.05,.299,maple,12)
  s.box(0,.609,.057,1.986,.061,.247,birch,12)
  for(let x of [-.803,.803])s.box(x,.804,.158,.035,.427,.034,white,17)
 }
 for(let s of [-1,1]){
  let g=p.sub(.091+s*.254,-.176,0,1.04)
  g.pole(0,0,0,.223,.114,black,17,.117,11)
  g.pole(0,0,.215,.237,.123,cream,0,.061,12)
 }
 plant(f,1.001,-7.019,1.074,r,l)
 plant(f,3.212,-11.045,1.552,r,l)
}
const taupe=0xab9a86
export function barWalls(g,f){
 let q=bar(f)
 g.rect(f,.468,-4.31,.864,5.667)
 g.rect(f,3.692,-2.846,.663,2.985)
 g.rect(q,-1.036,-2.797,2.203,5.764)
 g.rect(q,.052,-2.738,.324,5.294)
 g.rect(f,1.501,-9.71,2.91,5.902)
 g.rect(f,2.059,-13.987,4.113,4.319)
 barTeam(f,(t,x,z)=>g.post(t,x,z,.241))
}
export function barTeam(f,at){
 let q=bar(f)
 at(q,-1.267,-1.48,1.417,1,46)
 at(q,-1.232,-3.248,-.138,2,45)
 at(q,-1.39,-4.923,.079,3,47)
 at(q,-1.108,.738,-1.506,1,20)
 at(q,.973,-1.729,pi-.082,2,31)
}

