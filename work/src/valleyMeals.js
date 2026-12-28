// Black five-well lunch boxes. Each has a tea egg, two vegetable sides,
// white rice with minced pork and one of the larger chicken dishes.
import {M,pi,sin,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {tableCard452} from './valleyArt.js'
import {valleyTables,trayHeight} from './university452Plan.js'
const metal=M.METAL,gloss=M.GLAZE,wood=M.PLANK
const sides=[-1,1],lacquer=0x28232a,brown=0x623317,oil=0xe39938,leaf=0x81a440
const eggshell=0xf5ebd1,paper=0xfff9ef,orange=0xf0801e,green=0x398644,rice=0xfaf0d8
const oak=0xc59964,cream=0xf3e9d8,steel=0x343335
function flakes(q,l,r,x,y,z,w,h,n,colors){
 if(l!==2)return
 for(let k=0;k<n;k++){
  const u=r.b(-w,w),v=r.b(-h,h)
  const p=q.sub(x+u,z+v,r()*pi,y+r.b(-.002,.002))
  const c=r.pick(colors),s=r.b(.003,.009)
  p.b.tri(p.p(-s,0,0),p.p(.001,.002,-.004),p.p(s,.001,0),c,M.MATTE)
  p.b.tri(p.p(-s,.001,0),p.p(s,.001,0),p.p(-.002,.002,.004),tint(c,.81),M.MATTE)
 }
}
function cell(q,x,z,w,d){
 const u=q.sub(x,z)
 u.box(0,.012,0,w,.015,d,0x1b1919,gloss,31)
 for(let s of sides){
  u.box(0,.024,s*d*.5,w+.006,.031,.005,lacquer,gloss)
  u.box(s*w*.5,.024,0,.005,.031,d,lacquer,gloss)
 }
}
function braise(q,l,r){
 q.box(-.081,.028,-.061,.113,.019,.065,rice,M.MATTE)
 q.ball(-.084,.036,-.061,.064,rice,M.MATTE,.014,.036,7)
 q.ball(-.082,.046,-.059,.048,brown,gloss,.009,.022,6)
 for(let i=0,n=l===2?21:7;i<n;i++){
  let x=r.b(-.126,-.041),z=r.b(-.077,-.046)
  const c=r.pick([0x833719,0x54230e,0xaf6233,0x9a4628])
  q.sub(x,z,r()*pi).box(0,r.b(.049,.058),0,.015,.009,.01,c,gloss,31)
 }
 flakes(q,l,r,-.084,.047,-.061,.057,.031,31,[paper,eggshell,0xe9d9b2])
 flakes(q,l,r,-.082,.062,-.057,.046,.017,17,[0xe0a767,0xa65321,0x8b512c,leaf])
 // Rounded end of a braised tea egg set below the lip of its own well.
 q.ball(.023,.041,-.057,.025,0x8a3a1a,gloss,.027,.032,l===2?10:7)
 q.ball(.018,.065,-.064,.012,0xb66331,gloss,.003,.016,6)
}
function side(q,l,r,k){
 const colors=k===1?[0x68394e,0x341a38,0x79344f,0x924925]:k===2?[0xd6dc9d,orange,0xddd7a0,0x77a83a]:[0x2a701d,leaf,green,0x4c6a19]
 q.box(0,.026,0,.058,.021,.054,colors[0],M.MATTE,31)
 for(let i=0,n=l===2?13:4;i<n;i++){
  const p=q.sub(r.b(-.025,.023),r.b(-.023,.023),r()*pi)
  const c=r.pick(colors),H=r.b(.037,.052)
  if(k===1)p.box(0,H,0,.044,.014,.018,c,gloss,31)
  else p.pipe([-.018,H-.008,.001],[.016,H+.002,.004],.006,c,M.MATTE,.009,5)
 }
 flakes(q,l,r,0,.052,0,.032,.032,13,colors)
}
function chicken(q,l,r,k){
 const c=[0xa94418,0xd07821,0x973611,0xe39835][k]
 q.box(0,.028,0,.179,.021,.074,c,M.MATTE,31)
 if(k===3||k===0){
  const basil=k===0
  for(let i=-3;i<=3;i++)for(let j of [-1,1]){
   const X=i*.027+r.b(-.006,.006),Z=.018*j+r.b(-.006,.006)
   let tone=tint(c,r.b(.86,1.22))
   q.ball(X,r.b(.035,.047),Z,.018,tone,basil?gloss:M.MATTE,.018,.023,5)
   if(basil&&i%2)q.sub(X,Z,r()*pi).box(.003,.061,0,.023,.006,.011,j<0?green:0xc22d16,gloss)
  }
 }else for(let i=-3;i<=3;i++){
  const p=q.sub(.0281*i,.002*i-.003,.072)
  const h=.052+r.b(-.003,.004)
  p.box(0,h-.01,0,.027,.024,.079,tint(c,.844),gloss,31)
  p.ball(0,h,0,.014,tint(c,r.b(.91,1.17)),k===1?M.MATTE:gloss,.009,.04,5)
  if(k===2)p.box(0,h+.007,-.017,.023,.005,.005,0x63210d,gloss,31)
 }
 flakes(q,l,r,0,.06,0,.091,.034,47,k%2?[0xde9634,oil,0xf3d087,0x9d6e32]:[green,0xee9c49,paper,0xa73f17])
}
export function lunch(q,l,seed){
 const r=rng(451+seed*799)
 q.box(0,.009,0,.313,.016,.213,0x262323,gloss)
 if(!l)return
 for(let s of sides){
  q.box(0,.024,s*.108,.331,.046,.009,lacquer,gloss)
  q.box(s*.157,.022,0,.009,.045,.224,lacquer,gloss)
 }
 cell(q,-.081,-.057,.142,.091)
 cell(q,.027,-.057,.066,.091)
 cell(q,.105,-.057,.081,.091)
 cell(q,-.111,.05,.079,.111)
 cell(q,.039,.049,.215,.109)
 braise(q,l,r)
 side(q.sub(-.112,.051),l,r,seed%2)
 side(q.sub(.108,-.053),l,r,seed%3===0?0:2)
 chicken(q.sub(.039,.049),l,r,seed%4)
 for(let s of sides){
  q.box(0,.047,.109*s,.333,.004,.014,steel,gloss)
  q.box(.16*s,.045,0,.014,.004,.213,steel,gloss)
 }
}
function coldDrink(q,l,i){
 const col=[0x994923,0xd0a36c,0xf5edce][i%3]
 q.pole(0,0,0,.158,.032,col,gloss,.045,9)
 q.pole(0,0,.15,.012,.046,paper,gloss,.044,9)
 q.pole(0,0,.159,.007,.046,cream,gloss,.041,10)
 if(!l)return
 q.pipe([-.013,.158,0],[-.022,.239,.007],.005,i%2?0x8d3026:steel,M.MATTE,.005,5)
 if(l===2)for(let s of sides){
  const label=q.sub(0,0,s===1?pi:0)
  label.disk(0,.078,.04,.03,.03,cream,gloss,9)
  sign(label,0,.079,.042,.04,.021,'O2',brown,'Sans',800)
 }
}
function serve(p,k,i,l){
 if(!l)return
 const q=p.sub(0,.45,0,trayHeight+.003)
 if(k>0){
  q.flat(.016,.001,.01,.443,.291,0xb6936e,M.FABRIC)
  lunch(q.sub(.005,.012,sin(i*914)*.107,.002),l,i)
  if(i%2===0)coldDrink(q.sub(-.218,.074,.765),l,i)
  else{
   q.pole(-.208,.083,.001,.028,.028,lacquer,gloss,.031,8)
   q.pole(-.208,.083,.029,.004,.026,i%4===1?0xab3820:brown,gloss,.027,7)
  }
  q.box(.197,.005,.024,.043,.009,.161,paper,M.FABRIC)
  q.ball(.192,.021,.081,.018,cream,gloss,.006,.026,6)
  q.box(.191,.02,-.006,.012,.008,.139,cream,gloss)
 }else if(k){
  if(i%2)coldDrink(q.sub(-.196,.072),l,i)
  else{
   q.box(-.194,.009,.032,.074,.013,.148,i%4?lacquer:0x815037,M.METAL)
   q.flat(-.194,.017,.032,.063,.138,0x455058,gloss)
  }
  q.box(.015,.009,.013,.233,.009,.042,paper,M.FABRIC)
  for(let s of sides)q.box(.024,.017,.012+.006*s,.212,.005,.006,0xd1a169,wood)
  q.box(.068,.019,.012,.091,.006,.022,0x923924,M.FABRIC)
 }
}
export function tableTent(q,l){
 if(!l)return
 q.box(0,.008,0,.123,.016,.069,brown,wood)
 q.box(0,.071,.003,.104,.126,.012,0xcebb95,M.METAL)
 for(let s of sides)sign(q.sub(0,0,s>0?0:pi),0,.072,.011,.099,.106,tableCard452())
}
export function lunchTables(b,l){
 const h=trayHeight
 valleyTables(b,(q,w,i)=>{
  q.box(0,h-.038,0,w,.072,.764,oak,wood)
  q.box(0,h-.009,0,w+.011,.018,.778,0xe1bd91,wood)
  if(w>1)q.box(0,h-.001,0,.007,.005,.771,0x8e5c36,wood)
  for(let s of sides){
   q.box(s*(w*.5-.079),h-.096,0,.053,.063,.693,steel,metal)
   q.box(0,h-.106,s*.297,w-.143,.041,.051,steel,metal)
   for(let t of sides)q.box(s*(w*.5-.072),h*.5-.051,t*.289,.046,h-.105,.048,lacquer,metal)
  }
  const s=i<4?-1:1
  tableTent(q.sub(s*(w*.5-.105),.009,.024*i,h+.001),l)
  if(!l||w<1)return
  const p=q.sub(.008,.009,.002,h+.002)
  p.box(0,.061,0,.136,.119,.122,brown,wood)
  p.box(0,.126,0,.141,.017,.121,oak,wood)
  p.box(0,.158,0,.109,.058,.038,paper,M.FABRIC)
 },(p,k,i)=>{
  p.box(0,.415,0,.422,.052,.428,0x523428,wood)
  p.box(0,.459,0,.437,.069,.432,0x433934,M.FABRIC)
  p.box(0,.833,-.203,.442,.187,.049,0x4e3928,wood)
  for(let s of sides){
   p.box(s*.187,.465,-.169,.039,.921,.043,0x44312c,wood)
   p.box(s*.184,.219,.171,.039,.433,.041,0x442f28,wood)
   p.box(s*.178,.22,0,.032,.037,.312,0x6d4934,wood)
   if(l)p.box(s*.093,.661,-.191,.039,.307,.037,0x604331,wood)
  }
  serve(p,k,i,l)
 })
}
