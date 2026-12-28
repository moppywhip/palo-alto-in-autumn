// A teishoku tray at 403 is sized to fit the 726 mm table place.
// The rice and phở are centred under the two articulated chopstick tips.
import {M,TAU,sin,cos,rng,tint} from './palette.js'
import {menuBowl} from './university403Plan.js'

const lacquer=0x4d1f17,white=0xf6eddc,soy=0x38221a,ceramic=M.STONE
const scallion=[0x759d3b,0x336c2d,0x5c9b4a,0x456420],meats=[0x9c4f21,0x6d3319,0xb8601d,0xb67737,0x77391c]
function herb(q,r,y,w,c,h=.011){
 const p=q.p(-w*.427,y,0)
 const a=q.p(0,y+h,w*.257),b=q.p(w*.537,y,0),d=q.p(0,y+h*.283,-.267*w)
 q.b.tri(p,a,b,c,M.MATTE)
 q.b.tri(p,b,d,tint(c,r.b(.82,1.162)),M.MATTE)
}
function garnish(q,r,y,radius,k=7){
 for(let j=0;j<k;j++){
  let a=r()*TAU,d=r.b(.021,radius)
  herb(q.sub(cos(a)*d,sin(a)*d,a+1.39),r,y,r.b(.017,.036),r.pick(scallion),.004)
 }
}
function rice(q,r,l){
 q.pole(0,0,.002,.027,.046,white,ceramic,.048,9,false)
 q.pole(0,0,.021,.081,.044,0xe8e3dc,ceramic,.083,12)
 q.pole(0,0,.094,.008,.082,0x23345b,ceramic,.084,12,false)
 q.pole(0,0,.101,.01,.085,white,ceramic,.088,12)
 q.pole(0,0,.111,.02,.083,0xfff3ce,M.MATTE,.044,11)
 if(l!==2)return
 for(let i=0;i<17;i++){
  const a=r()*TAU,d=r()*.072
  const k=q.sub(cos(a)*d,sin(a)*d,a*1.6)
  k.flat(0,.135-.28*Math.max(0,d-.043),0,r.b(.004,.01),r.b(.004,.008),i%4?0xfff8de:0xe9d8b2)
 }
}
function miso(q,r,l){
 q.pole(0,0,0,.062,.039,soy,M.METAL,.064,11)
 q.pole(0,0,.059,.015,.063,0x902d19,ceramic,.064,11)
 q.pole(0,0,.073,.002,.06,0xb47739,M.MATTE,.06,10)
 if(l!==2)return
 for(let i of [-1,1])q.box(.017*i,.078,.021*i,.017,.012,.019,i===1?white:0x345633,M.MATTE)
 garnish(q,r,.077,.047,5)
}
function fish(q,r){
 let v=q.sub(-.006,-.003,-.171)
 v.box(0,.047,0,.135,.036,.042,0xaf6a31,ceramic,31)
 v.flat(0,.0655,0,.134,.04,0x594c42,ceramic)
 for(let i=-3;i<=3;i++){
  const t=v.sub(.019*i,0,-.521)
  t.flat(0,.066+.0003*i,0,.009,.045,i%2?0xd2b592:0xc08249)
 }
 v.box(.046,.041,-.039,.036,.022,.018,0xf8d342,ceramic)
}
function fried(q,r,k){
 const colors=k===1?[0xe1a637,0xbe8236,0xb26416,0xc87729]:meats
 for(let i=-2;i<=2;i++){
  const p=q.sub(i*.028,.011*sin(i+1.06),-.091+r.b(-.093,.043))
  const h=r.b(.023,.043)
  p.box(0,.032+.5*h,0,.027,h,.069,r.pick(colors),ceramic,31)
  p.flat(.003,.034+h,.001,.014,.054,tint(r.pick(colors),1.313))
  if(k===2||i%2)p.flat(-.004,.036+h,-.008,.019,.018,k===2?white:0xf4be66)
  herb(p,r,.036+h,.017,r.pick(scallion),.006)
 }
}
function entree(q,r,l,k){
 q.box(0,.011,0,.179,.022,.118,white,ceramic,31)
 for(let s of [-1,1]){
  q.box(0,.025,.057*s,.182,.009,.012,white,ceramic)
  q.box(.088*s,.025,0,.009,.014,.12,white,ceramic)
 }
 if(l===1){q.box(0,.047,0,.136,.026,.066,r.pick(meats),ceramic);return}
 if(!k)fish(q,r)
 else fried(q,r,k)
 for(let j=0;j<9;j++){
  let v=q.sub(-.066+.013*cos(j),-.03+.016*sin(j),j)
  herb(v,r,.063,r.b(.028,.052),j>3?0xe8edc4:r.pick(scallion),r.b(.009,.022))
 }
}
export function tea(q,l){
 q.pole(0,0,.001,.064,.032,0xb9b6a1,ceramic,.046,9)
 q.pole(0,0,.063,.003,.039,0x968244,M.MATTE,.039,10)
 if(l===2){
  q.pole(0,0,.042,.008,.041,0x323e3b,ceramic,.044,10,false)
  q.pole(0,0,.059,.005,.045,white,ceramic,.047,10,false)
 }
}
function sleeve(q,l){
 q.box(0,.002,0,.215,.006,.043,0xf7e8cf,M.FABRIC,31)
 if(l===2){
  q.flat(.017,.0058,0,.061,.009,0x884d32)
  for(let i=0;i<2;i++)
   q.box(.111,.006,.007*(i?1:-1),.043,.006,.007,0xc49b5d,M.MAPLE)
 }
}
export function teishoku(q,l,n,k){
 const r=rng(k*113+n*17+117)
 const t=q.sub(0,.468,0,menuBowl)
 if(n<=0){
  if(l===2&&r()>.19)sleeve(q.sub(.006,.456,r.b(-.061,.051),menuBowl),l)
  if(n&&r()>.204)tea(t.sub(-.173,.013,r()*TAU),l)
  return
 }
 t.box(0,.007,0,.502,.014,.329,lacquer,ceramic,31)
 if(l===2)for(let s of [-1,1]){
  t.box(0,.017,s*.162,.498,.008,.009,soy,ceramic,31)
  t.box(s*.249,.018,0,.008,.011,.33,0x31191a,ceramic,31)
 }
 rice(q.sub(0,.424,0,menuBowl+.015),r,l)
 miso(t.sub(-.164,-.066,0,.015),r,l)
 entree(t.sub(.143,.083,-.053,.015),r,l,(k+Math.abs(n))%4)
 const pickles=t.sub(-.144,.083,0,.017)
 pickles.pole(0,0,0,.036,.048,white,ceramic,.064,10)
 pickles.pole(0,0,.035,.004,.058,0x836526,M.MATTE,.058,9)
 if(l===2){
  for(let i=-1;i<=1;i++)pickles.sub(i*.021,.006,.328*i).box(0,.043,0,.018,.015,.051,i?0xa5a528:0xe88c38,M.MATTE,31)
  garnish(pickles,r,.052,.032,6)
  const v=t.sub(.156,-.06,0,.017)
  v.pole(0,0,0,.017,.044,white,ceramic,.052,9)
  v.pole(0,0,.017,.001,.041,0x563323,M.MATTE,.041,9)
 }
 if(n%3)tea(t.sub(.029,.144),l)
}

function vermicelli(q,r,start){
 const n=10,phi=r()*TAU,z=r.b(.628,1.124)
 function p(i,w){
  const a=phi+i*.547,d=.072+.025*cos(1.33*i)+w
  return q.p(d*cos(a),.135+.00153*start+.005*cos(a*2),z*d*sin(a))
 }
 for(let j=0;j<n;j++)q.b.quad(p(j,0),p(j,.005),p(j+1,.005),p(j+1,0),0xffedcc,M.MATTE,[0,1,0])
}
function noodles(q,l,type,r){
 q.pole(0,0,.002,.025,.083,white,ceramic,.084,12)
 q.pole(0,0,.021,.117,.074,white,ceramic,.149,14,false)
 q.pole(0,0,.127,.016,.144,0xf9f3e4,ceramic,.156,15)
 q.pole(0,0,.142,.002,.147,type===2?0xf4dcb2:type?0xd09751:0xb2763d,M.MATTE,.147,15)
 if(l<2)return
 for(let j=0;j<4;j++)vermicelli(q,r,j+4)
 for(let i=0;i<6;i++){
  const a=TAU*i/6+r.b(-.063,.15),v=q.sub(.053*cos(a),.05*sin(a),a+2.117)
  if(type===0){
   for(let j=0;j<2;j++){
    let h=.145+.003*i-.018*j
    v.b.quad(v.p(-.023,h+.004,-.015),v.p(.017,h,-.016),
     v.p(.027,h+.008,.015),v.p(-.027,h+.012,.019),tint(0xb1735b,r.b(.76,1.233)),M.MATTE)
   }
  }else v.box(0,.153,0,r.b(.023,.043),.022,.032,r.pick(meats),ceramic,31)
 }
 garnish(q,r,.154,.094,14)
 for(let i=0;i<4;i++){
  const x=q.sub(-.087+r.b(-.014,.016),.05+r.b(-.026,.025),.573*i)
  herb(x,r,.146,.06,r.pick(scallion),.036)
 }
 for(let i=0;i<6;i++){
  const x=q.sub(.084*cos(i),-.085+.016*sin(i),r.b(1.331,2.146))
  x.beam([-.034,.14,.003],[.047,.164,.012],.003,.004,0xffe4b7)
 }
}
function sandwich(q,r,l){
 q.box(0,.014,0,.251,.028,.169,white,ceramic)
 for(let x of [-.049,.064]){
  const t=q.sub(x,.003,x*2.668,.026)
  t.box(0,.026,0,.104,.045,.068,0xc97723,ceramic)
  t.box(.004,.061,0,.102,.032,.072,0x815639,ceramic)
  t.pipe([-.041,.083,0],[.035,.083,0],.048,0xda9033,ceramic,.046,l===2?9:6)
  if(l<2)continue
  for(let j=-2;j<=2;j++){
   const h=t.sub(j*.017,.033,r.b(.051,.411))
   h.flat(0,.056,0,.023,.027,j%2?white:0xf1912d)
   herb(h,r,.06,.043,r.pick(scallion),.003)
   h.flat(.009,.128,-.034,.005,.039,0xf4d4a4)
  }
 }
}
export function phoMeal(q,l,n,k){
 if(!n)return
 const f=q.sub(0,.424,0,menuBowl),r=rng(42+n*7+k)
 if(n>0)noodles(f,l,(n+k)%3,r)
 else if(n%3)sandwich(f,r,l)
 else sleeve(f,l)
 let p=f.sub(!n||n%2?.227:-.196,.054)
 p.pole(0,0,0,.117,.029,0x9fbac2,M.GLASS,.039,9)
 p.pole(0,0,.113,.004,.04,0xe3eee8,M.STONE,.041,9,false)
}
