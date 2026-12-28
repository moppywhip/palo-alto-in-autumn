// The branch occupies the lower Ramona wing. Behind its public windows
// the model stops at the consultation tables and brochure wall.
import {pi,TAU,rng,tint,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,paper,silver} from './millwork.js'
import {entry,glazing,tablet,tracklights} from './display.js'
import {head,awningTile,body,ceiling,wall} from './ramonaFront.js'
import {bush} from './garden.js'

const blue=0x153d73,deep=0x0e2b58,chrome=0xc3c7c4,pine=0xb89a72,warm=0xffeac4
export const citiMark=()=>pic('citiplaza 106',386,113,(g,w,h)=>{
 textFit(g,'citibank',w/2,h*.586,w-12,h*.716,'Sans',590,'#193b78',1)
 g.strokeStyle='#d73033';g.lineWidth=7;g.beginPath()
 g.moveTo(52,32);g.bezierCurveTo(74,5,106,5,126,32);g.stroke()
})
export function letters(v,x,y,w,l){
 const logo=citiMark()
 for(let s of l?[0,.021,.054,.082]:[.053])
  sign(v,x,y+.127*s,s+.007,w,w*.293,logo,s>.043?0xffffff:0x673f29)
}
const screen=()=>pic('106 display',177,135,(g,w,h)=>{
 g.fillStyle='#1766af';g.fillRect(0,0,w,h)
 for(let i=0;i<22;i++){
  g.fillStyle='rgba(72,174,218,.23)'
  g.beginPath();g.arc(39+i*4,158,50+i*1.38,0,TAU);g.fill()
 }
 textFit(g,'Welcome',89,37,147,25,'Sans',560,'#fff',0)
 textFit(g,'Palo Alto',89,63,146,13,'Sans',540,'#fff',2)
 for(let i=0;i<2;i++){
  g.fillStyle='#16417e';g.fillRect(13+i*79,93,72,24)
  textFit(g,i?'Español':'English',48+i*79,104,64,12,'Sans',550,'#fff',0)
 }
})
function atm(v,l,i){
 const h=i?.046:0,q=v.sub(0,0,0,h)
 q.box(0,1.383,0,1.397,2.598,.238,blue,M.METAL)
 q.box(0,1.209,.098,1.106,1.944,.184,chrome,M.METAL)
 q.box(0,1.432,.21,.887,1.041,.091,0x949b9d,M.METAL)
 q.box(-.076,1.529,.269,.584,.482,.074,0x2b3236,M.METAL)
 q.front(-.076,1.527,.308,.505,.377,paper,M.LIT,screen())
 q.front(0,2.396,.123,1.197,.414,paper)
 sign(q,0,2.413,.131,1.064,.312,citiMark())
 if(l===0)return
 for(let a of [-1,1])q.box(.53*a,1.539,.304,.023,.744,.222,silver,M.METAL)
 q.box(-.12,1.161,.298,.285,.053,.034,iron,M.METAL)
 q.box(.303,1.504,.272,.143,.251,.069,iron,M.METAL)
 q.box(.314,1.551,.304,.099,.026,.033,0x7bca81,M.GLOW)
 q.box(0,1.079,.337,.887,.06,.296,silver,M.METAL)
 q.box(-.113,1.127,.363,.226,.039,.169,iron,M.METAL)
 q.box(0,.521,.188,.844,.342,.037,0x6e797d,M.METAL)
 for(let x of [-.194,.194])q.box(x,.814,.194,.286,.043,.089,iron,M.METAL)
 if(l===2){
  for(let a of [-1,0,1])for(let j=0;j<4;j++)q.box(-.113+a*.058,1.15,.31+.033*j,.041,.017,.021,0xc6bcab,M.METAL)
  for(let i=0;i<9;i++)q.box(-.298+i*.079,.542,.207,.019,.103,.021,iron,M.METAL)
  q.box(0,2.071,.241,.926,.064,.271,iron,M.METAL)
  q.box(0,2.037,.297,.813,.021,.079,warm,M.GLOW)
  q.disk(-.078,1.865,.277,.029,.029,iron,M.CHROME,8)
 }
}
export function bankBay(f,p,l,i,w){
 head(p,l,w,2.756,.699,chrome,.062,0xf6eddb,4.181)
 if(i===1){
  p.front(0,1.466,-.06,w,2.651,paper,M.METAL)
  p.box(0,2.762,.022,w,.113,.278,blue,M.METAL)
  p.box(0,.237,.027,w,.246,.308,deep,M.METAL)
  for(let a of [-1,1])atm(p.sub(a*.705,-.025),l,a>0)
 }else if(i===0){
  entry(p,0,0,1.994,2.772,silver,l,null,true,2.446,.164,true)
  for(let a of [-1,1]){
   const width=w*.5-1.013
   glazing(p,a*(1.011+width*.5),width,.166,2.766,1,silver,l,0,2.447,.041,.257)
   p.box(a*1.251,.311,-.003,.531,.274,.131,chrome,M.METAL)
  }
  p.box(0,1.179,-.071,1.819,.143,.023,0x356ca2,M.METAL)
  p.front(.524,1.658,.021,.364,.453,paper)
  sign(p,.524,1.758,.024,.336,.113,citiMark())
  sign(p,.524,1.617,.024,.312,.058,'Palo Alto',deep)
  sign(p,0,2.609,.073,.439,.132,'106',paper,'Sans',560,7)
  letters(f,0,4.05,2.61,l)
 }else{
  glazing(p,0,w-.064,.442,2.754,3,chrome,l,.006,2.319,.057,.294)
  awningTile(p.sub(0,0,0,.158),w-.027,.28,l,0x396564)
  p.front(0,1.089,.026,w-.145,.122,0x366c9e,M.METAL)
 }
}
function guestChair(v,l){
 v.pole(0,0,.022,.044,.218,silver,M.METAL,.194,10)
 v.pole(0,0,.061,.36,.029,silver,M.METAL)
 v.ball(0,.411,0,.306,tint(blue,1.32),M.FABRIC,.092,.272,8)
 v.ball(0,.673,-.204,.299,blue,M.FABRIC,.343,.123,8)
}
function desk(q,l,j){
 body(q,0,0,0,1.575,.826,.762,pine,l)
 for(let k of [-1,1])guestChair(q.sub(k*.169,k*.803,k>0?pi:0),l)
 if(!l)return
 tablet(q,.387,-.087,.765,l)
 q.box(-.16,.784,-.053,.338,.051,.174,iron,M.METAL)
 q.box(-.316,.785,.132,.26,.009,.185,paper)
 q.box(-.491,.819,-.231,.13,.083,.178,blue,M.MATTE)
 for(let i=0;i<4;i++)q.pole(-.522+i*.022,-.19,.845,.169-.026*i,.007,iron,M.METAL)
}
export function bankRoom(a,l){
 const f=a.sub(60.307,0,0,.164),d=11.187
 ceiling(f.sub(5.643,-4.368),l,d,7.997,3.818,0xa19586,0xf4e2c8,M.CHECKS)
 wall(f.sub(5.632,-8.33),3.817,11.284,0x999384)
 for(let k of [-1,1])wall(f.sub(5.632+5.589*k,-4.363,k*pi/2),3.817,8.007,0xe5cfac)
 f.box(5.093,1.74,-1.419,3.163,3.532,.729,0xecd6b9,M.LIMESTONE)
 f.box(5.113,2.026,-8.239,5.647,3.479,.166,blue,M.METAL)
 f.box(5.154,2.814,-8.148,2.735,.886,.123,paper,M.METAL)
 sign(f,5.154,2.82,-8.082,2.464,.735,citiMark())
 body(f,5.166,6.771,0,5.938,.882,1.06,pine,l,0xefd6a7)
 f.flat(1.794,.003,-1.458,2.743,1.856,0x214266,M.FABRIC)
 desk(f.sub(1.083,-4.667,-.821),l,0)
 desk(f.sub(8.921,-4.359,.378),l,1)
 if(!l)return
 for(let j=0;j<3;j++){
  tablet(f,3.014+j*2.206,-6.704,1.073,l)
  tracklights(f,5.589,-1.579-j*2.566,3.406,10.971,8,l,paper)
 }
 for(let k of [-1,1]){
  const u=f.sub(5.065+1.616*k,-1.879)
  u.pole(0,0,.002,.572,.182,0xc59f7d,M.TRAVERTINE,.303,12)
  bush(u,0,.568,0,.354,.882,0x4c6549,rng(762+k),l,0)
 }
 const v=f.sub(9.951,-1.197)
 v.box(0,.924,0,.983,1.839,.213,deep,M.METAL)
 for(let i=0;i<3;i++){
  v.box(0,.607+.307*i,.152,.942,.124,.226,silver,M.METAL)
  for(let j=0;j<4;j++){
   v.box((j-1.5)*.206,.747+.306*i,.16,.161,.262,.065,paper,M.METAL)
   v.front((j-1.5)*.206,.773+.306*i,.198,.142,.114,j%2?0x3c789d:0x193668)
  }
 }
}
