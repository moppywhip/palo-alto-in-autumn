// @ts-check
// 2323 Birch. Black projecting cloth over a white-framed folding front.
// The entry sits in a shallow notch between the two dining windows.
/** @import {Frame} from './mesh.js' */
/** @import {Placement,Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng} from './palette.js'
import {entry,glazing,counter,room} from './display.js'
import {sign} from './atlas.js'
import {outline} from './calAshPlan.js'
import {chair} from './calAshPatios.js'
import {pendant,chalk} from './calAshShop.js'
import {join} from './calBirchOptometry.js'
import {naschSign} from './calNaschPatio.js'
import {pots} from './garden.js'

const x=123.023,w=10.622,door=4.556,recess=.618,bar=.164
const iron=0x312b29,wood=0x73452b,edge=0xe5e1d6,hood=0x252528,burgundy=0x86282c
export const party=join+w
const menu=121.935,menuV=-72.745

/** @param {Frame} f @param {Detail} l */
function barRoom(f,l){
 const q=f.sub(w/2,0)
 room(q,w-.173,2.89,6.763,0x9c8167,0x715446,0xad9987,.161,.008)
 counter(q.sub(.437,-4.652),7.819,1.243,.692,wood,0xe6d8be)
 q.box(.529,1.792,-6.604,8.451,1.776,.198,0x503629,M.PLANK)
 const r=rng(2323)
 for(let y of [1.248,1.685,2.122]){
  q.box(.507,y,-6.462,8.633,.054,.316,wood,M.PLANK,31)
  q.box(.519,y-.038,-6.455,8.419,.018,.052,0xffd490,M.GLOW,15)
  for(let j=0;j<(l===2?33:14);j++){
   const a=-3.464+8.094*(j+r()*.331)/(l===2?33:14)
   const c=[0x864124,0x3d4229,0x627143,0x55352e][j%4]
   const h=.19+.077*r(),z=-6.388+.064*r()
   q.pole(a,z,y+.028,h,.047,c,M.GLASS,.04,6,'end')
   if(l===2){
    q.pole(a,z,y+.028+h,.086,.019,c,M.GLASS,.013,5,'end')
    q.front(a,y+.122,z+.047,.062,.104,j%2?0xeadac2:0xc59560,M.MATTE)
   }
  }
 }
 for(let a of [-4.001,-2.726,-1.387,.182,1.623,2.856,4.145]){
  pendant(q,a,-4.319,2.882,2.081,0xb37846,.159)
 }
 for(const a of [1.176,2.99,6.383,8.054,9.547]){
  const t=f.sub(a,-1.486,.068*a,.16)
  t.pole(0,0,.018,.715,.047,iron,M.METAL)
  t.box(0,.743,0,1.014,.062,.824,wood,M.PLANK)
  t.box(0,.781,0,.979,.022,.873,0xe7dcca,M.FABRIC)
  t.pole(-.137,0,.792,.14,.053,0xffdb88,M.GLOW,.046,7,'end')
  for(let s of [-1,1]){
   chair(t.sub(.127*s,.673*s,s===1?pi+.109:-.139),l,0x9e5833,'rail',wood)
   t.pole(.032*s,.249*s,.793,.024,.127,edge,M.GLAZE,.141,10,'end')
   t.pole(-.244*s,.22*s,.794,.131,.04,0xc8d6d5,M.GLASS,.041,6,'end')
  }
  pendant(f,a,-1.439,2.88,1.938,0xba8349,.176)
 }
}
/** @param {Frame} q @param {Detail} l */
function canopy(q,l){
 const a=.114,b=w-.186
 q.beam([(a+b)/2,3.16,.052],[(a+b)/2,2.591,1.321],.038,b-a,hood,M.FABRIC)
 q.box((a+b)/2,2.496,1.312,b-a,.206,.044,hood,M.FABRIC)
 q.box((a+b)/2,2.396,1.312,b-a-.031,.033,.058,iron,M.METAL,15)
 q.box((a+b)/2,3.142,.082,b-a+.097,.107,.132,iron,M.METAL,31)
 for(const u of [a,3.262,6.081,b]){
  q.beam([u,2.701,.074],[u,2.524,1.281],.054,.06,iron,M.METAL)
  q.beam([u,2.961,.049],[u,2.614,1.229],.05,.068,iron,M.METAL)
 }
 if(l)for(let i=1;i<=6;i++){
  const x=a+(b-a)*i/7
  q.beam([x,3.178,.062],[x,2.611,1.322],.008,.014,0x403f3e,M.FABRIC)
  q.pole(x,.739,2.664,.125,.075,iron,M.METAL,.069,6)
  q.pole(x,.739,2.651,.019,.06,0xffdf93,M.GLOW,.062,7)
 }
}
/** @param {Frame} f @param {Detail} l */
export function naschmarkt(f,l){
 const q=f.sub(x,join,pi/2)
 q.box(w/2,2.849,-.163,w,1.037,.326,edge,M.STUCCO,1)
 q.box(w/2,3.328,.031,w+.055,.121,.261,0xf2eee2,M.STONE,31)
 canopy(q,l)
 const a=door-1.051,b=door+1.051
 if(l)barRoom(q,l)
 for(const [u,v,n]of [[.218,a-.042,3],[b+.036,w-.33,4]]){
  const c=(u+v)/2,width=v-u
  q.box(c,.229,-.046,width,.182,.094,0xa05539,M.BRICK,1)
  if(l)glazing(q,c,width,.287,2.39,n,iron,l,.016,2.152,.054,.319)
  else q.front(c,1.291,.014,width,2.128,0x373f3e,M.WINDOW)
  q.box(c,2.374,.088,width,.128,.178,edge,M.METAL)
  q.box(c,.289,.043,width,.112,.169,wood,M.PLANK)
  if(l===2)for(let j=0;j<n;j++){
   const x=u+(j+.5)*width/n
   q.box(x,1.161,.075,width/n-.061,.035,.093,0x7b4c2f,M.PLANK)
   q.box(x,2.237,.074,width/n-.076,.166,.146,0x4b3a31,M.PLANK,13)
  }
 }
 for(const c of [.105,a,b,w-.183]){
  q.box(c,1.275,.025,c<.2?.214:.171,2.282,.233,edge,M.STUCCO,15)
  q.box(c,.535,.04,.231,.823,.274,iron,M.METAL,31)
  if(c===a||c===b)q.box(c,1.274,-.348,.174,2.224,.566,iron,M.PLANK,12)
 }
 if(l)entry(q,door,-recess,1.81,2.407,iron,l,'2323',true,2.09,bar,true)
 else q.front(door,1.27,-recess,1.898,2.233,0x333735,M.GLASS)
 naschSign(q.sub(door,-recess+.07),1.072,1.749)
 for(const c of [.515,w-.459]){
  q.box(c,1.788,.186,.157,.454,.162,burgundy,M.METAL,31)
  q.box(c,1.781,.276,.105,.348,.033,0xffc281,M.GLOW)
  if(l)for(const y of [1.687,1.873])q.box(c,y,.282,.162,.018,.052,iron,M.METAL,15)
 }
 if(l)sign(q,door,2.491,1.338,1.754,.146,'NASCHMARKT',0xeee5d7,'Sans',540,5)
 if(l)chalk(f.sub(menu,menuV,.51,.16),l,'Naschmarkt',['Wiener Schnitzel','Spätzle','Apfelstrudel'],iron)
 const r=rng(2341)
 for(let c of [2.974,5.894,10.339])pots(q,c,.443,r,l,1,0,.156)
}
/** @param {Placement} f @param {Obstacles} g */
export function restaurantWalls(f,g){
 const q=f.sub(x,join,pi/2),a=door-1.051,b=door+1.051
 outline(g,q,[0,0,a,0,a,-recess,b,-recess,b,0,w,0,w,-9.811,0,-9.811])
 for(const c of [2.974,5.894,10.339])g.post(q,c,.443,.256)
 g.rect(f.sub(menu,menuV,.51),0,0,.662,.568,.046)
}
