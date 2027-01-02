// The three green quarter-domes sit over box bays. Split them along
// the fabric seams, with a thin brass-coloured binding at the hem.
import {M,pi,sin,cos,tint,rng} from './palette.js'
import {bush} from './garden.js'
import {pic,sign,textFit} from './atlas.js'
const half=pi*.5,wood=0x553225,bronze=0x302b24,trim=0x242925,green=0x263c32
export const gold=0xfbd98d
export function hood(f,l,w=1.57,h=.795,d=1.026){
 const n=l===2?22:11,r=l===2?7:l?4:3
 const point=(i,j)=>{
  const a=pi*(i/n-.5),t=j/r*half
  return f.p(sin(a)*w,h*cos(t)*cos(a),d*sin(t)*cos(a))
 }
 const hem=(i,y)=>{const p=point(i,r);p[1]+=y;return p}
 for(let i=0;i<n;i++){
  const k=Math.floor(i*11/n)
  const color=tint(0x194936,1-.067*(k%2))
  for(let j=0;j<r;j++){
   const a=point(i,j),b=point(i,j+1),c=point(i+1,j+1),e=point(i+1,j)
   if(i===0)f.b.tri(a,c,e,color,M.FABRIC)
   else if(i===n-1)f.b.tri(a,b,c,color,M.FABRIC)
   else f.b.quad(a,b,c,e,color,M.FABRIC)
  }
  for(const [a,b,c,m]of [[0,-.069,color,M.FABRIC],[-.069,-.106,0xf9dc9c,M.METAL],[-.106,-.132,trim,M.METAL]])
   f.b.quad(hem(i,b),hem(i+1,b),hem(i+1,a),hem(i,a),c,m)
  f.b.tri(f.p(0,-.132,0),hem(i,-.132),hem(i+1,-.132),0x172921,M.FABRIC)
 }
 for(const i of [-1,1])f.pipe([i*w,-.112,.022],[i*w*.746,-.106,.617*d],.019,bronze,M.METAL)
}
export function lantern(q,l){
 q.box(0,0,.069,.056,.257,.151,bronze,M.METAL)
 q.box(0,-.016,.219,.176,.276,.151,0xffda8a,M.GLOW)
 q.box(0,.14,.219,.24,.038,.202,bronze,M.METAL)
 q.box(0,-.166,.219,.211,.044,.179,bronze,M.METAL)
 if(!l)return
 q.pole(0,.219,.151,.145,.128,bronze,M.METAL,.025,4)
 q.ball(0,.298,.219,.033,bronze,M.METAL)
 for(const x of [-.089,.089])for(const z of [.145,.295])
  q.box(x,-.011,z,.014,.295,.014,bronze,M.METAL)
}
function timber(q,l){
 q.box(0,.443,0,2.433,.587,.11,green,M.PLANK)
 for(const x of [-.623,.623]){
  q.box(x,.467,.066,1.091,.374,.039,0x26342c,M.PLANK)
  if(l)q.box(x,.467,.091,1.01,.295,.021,0x344436,M.PLANK)
 }
 for(const y of [.217,.694,.792,2.72,2.799])q.box(0,y,.06,2.517,.067,.162,trim,M.PLANK)
}
function blinds(q,l,w){
 q.front(0,1.731,.013,w,1.871,0xa88e6d,M.BLINDS,[0,0,1,1])
 if(l===2){
  for(let i=0;i<13;i++)
   q.box(0,.879+i*.081,.021,w,.025,.019,0x93704d,M.PLANK)
  for(const s of [-1,1])q.box(w*.32*s,1.393,.035,.012,1.08,.012,0x5a4936,M.FABRIC)
 }
}
function casements(f,l){
 timber(f,l)
 for(const s of [-1,1]){
  const q=f.sub(.591*s,0)
  blinds(q,l,1.132)
  for(const x of [-.557,.557,0])q.box(x,1.734,.061,x===0?.033:.055,1.85,.063,trim,M.PLANK)
  for(const y of [1.306,1.79,2.224])q.box(0,y,.058,1.134,.035,.045,trim,M.PLANK)
  const side=f.sub(s*1.183,-.19,-s*half)
  side.box(0,1.461,-.043,.401,2.632,.102,trim,M.PLANK)
  blinds(side,l,.35)
  side.box(s*.132,1.73,.059,.058,1.875,.081,green,M.PLANK)
  side.box(0,1.79,.043,.39,.035,.024,trim,M.PLANK)
 }
 for(const x of [-1.154,0,1.154])
  f.box(x,1.748,.081,.081,1.963,.087,green,M.PLANK)
}
function planter(f,l,i){
 f.box(0,.378,0,.762,.442,.416,trim,M.PLANK)
 f.box(0,.609,0,.812,.066,.472,0x363d32,M.PLANK)
 f.box(0,.646,0,.731,.023,.378,0x443125,M.SOIL)
 if(!l){f.box(0,.729,0,.755,.155,.377,0x536d36,M.SHRUB);return}
 const R=rng(i+7434)
 for(let j=-2;j<=2;j++){
  const x=j*.159
  bush(f,x,.556,.04,.177,.273,R.pick([0x526726,0x48572b,0x416338]),R,1,0xb6262d)
  if(l===2)for(let k=0;k<3;k++){
   const v=R.b(.008,.223),X=x+R.b(-.058,.058),y=R.b(.766,.877)
   f.pipe([x,.661,0],[X,y,v],.006,0x446025,M.MATTE,.004,4)
   f.ball(X,y,v,.043,R.pick([0xac2226,0xc62e3c,0xde5449]),M.FABRIC,.038,.05,5)
  }
 }
}
export function windows(f,l){
 for(const u of [2.345,5.657,8.969]){
  casements(f.sub(u,.393),l)
  hood(f.sub(u,.073,0,2.959),l)
 }
 for(const x of [.634,3.998,7.318,10.639]){
  lantern(f.sub(x,.028,0,2.248),l)
  planter(f.sub(x,.302),l,Math.round(100*x))
 }
}
export function entry(f,l){
 const walnut=0x79452a
 f.box(0,1.516,.05,2.098,2.751,.087,wood,M.PLANK)
 f.box(0,.173,.245,2.539,.048,.754,0x3b3730,M.MATTE)
 for(const s of [-1,1]){
  f.box(.871*s,1.493,.122,.328,2.587,.086,walnut,M.PLANK)
  f.front(.871*s,1.661,.172,.236,2.088,0x373737,M.GLASS,[0,0,.27,1.2])
  f.box(.871*s,.389,.179,.228,.277,.041,wood,M.PLANK)
  f.box(.625*s,1.474,.142,.153,2.618,.142,walnut,M.PLANK)
  lantern(f.sub(1.366*s,.005,0,2.114),l)
 }
 f.front(0,1.525,.131,1.161,2.342,0x282b26,M.GLASS,[0,0,.81,1.754])
 for(const [h,H] of [[.297,.203],[2.708,.168]])f.box(0,h,.159,1.142,H,.079,walnut,M.PLANK)
 f.box(0,2.81,.09,2.221,.135,.211,wood,M.PLANK)
 hood(f.sub(0,.037,0,3.031),l,1.553,.83,1.283)
 if(!l)return
 for(const y of [.896,1.411])f.pipe([-.607,y,.216],[-.607,y,.319],.024,0xc69858,M.METAL)
 f.pole(-.607,.312,.886,.538,.028,0xc69858,M.METAL)
 sign(f,0,1.922,.137,.811,.106,'SUNDANCE',gold,'Serif',700,1.66)
 sign(f,0,1.822,.137,.577,.044,'THE STEAKHOUSE',gold,'Serif',670,1.3)
 f.box(-1.35,1.55,.068,.451,.66,.048,0x987647,M.METAL)
 sign(f,-1.35,1.55,.096,.421,.631,pic('Sundance door hours',216,324,c=>{
  c.fillStyle='#29221b';c.fillRect(0,0,216,324)
  for(const [s,y,h]of [['SUNDANCE',36,27],['THE STEAKHOUSE',60,13],['LUNCH',111,20],
   ['MONDAY – FRIDAY',140,13],['11:30 – 2:00',159,14],['DINNER',212,21],
   ['SUNDAY – THURSDAY',236,13],['4:30 – 9:00',254,13],['FRIDAY & SATURDAY',284,13],['4:30 – 9:30',301,13]])
   textFit(c,s,108,y,185,h,'Serif',650,'#f6d6a2',.87)
 }))
}
