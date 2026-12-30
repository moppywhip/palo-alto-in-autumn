// Stock for the three sales levels. The leather islands have a stepped
// back, the shoes have individual stands and the fragrance counters
// are open on the associate's side. All three have actual merchandise.
import {pi,M,rng} from '../palette.js'
import {letters} from '../stanfordMall/shopfront.js'
import {shelf,runwayArt} from '../stanfordMall/atelier.js'
import {fineRail,riser,wardrobe,fitting} from '../stanfordMall/fittings.js'
import {bottle,handbag,silk,suede,shoe} from '../stanfordMall/merch.js'
import {display,desk,rounded} from '../stanfordMall/retail.js'
import {sides} from './promenade.js'

const bronze=0xaf8454,marble=0xe6ded2,ink=0x272424,oak=0xb48252,birch=0xd2b08f
const ivory=0xebe1cc,walnut=0x784126,milk=0xf7f0dc,chrome=0xb9b7ad
const club=[0x564437,0x93654e,0xe7dbc5,0x354761,0x353134,0x494748,0x7c2924,0x878981]
const blossom=[0xe2b9b8,0x914443,0x5c5669,0xe9bc85,0xa17161,0xffece5,0x455d5b,0xd9c5ba]
const beach=[0xffffff,0xb7d9de,0xe9cc95,0xba5841,0x214445,0xd7b2a9,0x1e4959,0x704f3b]
const colors=[club,blossom,beach,silk,suede]
export function pillar(p,l,w,d,k){
 const c=k===1?walnut:ivory
 const h=k===2?4.376:4.625
 p.box(0,h*.49,0,w-.072,h*.98,d-.072,c,k===1?M.MAPLE:M.STUCCO)
 for(let s of sides){
  const f=p.sub(0,s*(d*.5-.037),s>0?0:pi)
  f.box(0,1.786,.017,w-.154,3.111,.033,0xc7bbac,k===0?M.MIRROR:M.MAPLE)
  for(let t of sides)f.box(t*(w*.5-.071),h*.5,.016,.042,h,.05,bronze,M.METAL)
 }
 for(let y of [.114,3.352,h-.156])p.box(0,y,0,w+.019,y>4?.314:.173,d+.017,y>4?c:bronze,M.METAL)
 p.box(0,h-.347,0,w+.038,.053,d+.035,0xffe2ac,M.GLOW)
}
export function salon(p,l,w,d,[kind,k]){
 const tones=colors[k%5]
 if(kind===0||kind===1){
  const trim=k%2?bronze:chrome,dr=k===0?1:k%4
  fineRail(p,l,w,tones,dr,trim,kind===1)
  p.box(0,.047,0,w,.094,d,k%2?oak:ink,M.MAPLE)
 }else if(kind===2){
  display(p,w,d,.813,oak,l,tones,k%2,k%3===1)
 }else if(kind===3){
  const c=tones[(k+3)%tones.length]
  riser(p,l,w,d,.195,marble,M.TRAVERTINE,[[-.712,.123,-.108,tones[1],k!==0],[.022,-.17,.04,c,false,.969],[.781,.042,.269,tones[0],k!==0,1.029]],true)
 }else if(kind===4){
  wardrobe(p,l,w,d,2.773,oak,bronze,tones,k%4,0)
 }else{
  shelf(p,l,w,d,2.596,k===1?blossom:suede,k===1?marble:oak,bronze,k)
 }
}
export function heels(f,l,w,d,k){
 const r=rng(f.x*28.77+f.z*1.937),c=k%2?birch:milk
 const h=[.49,.768,.64][k%3]
 rounded(f,.031,.107,w-.143,d-.142,.146,bronze,M.METAL)
 rounded(f,.133,h-.163,w-.198,d-.187,.192,c,M.LIMESTONE)
 rounded(f,h-.041,.068,w,d,.127,c,M.LIMESTONE)
 if(l===2)f.box(0,h+.273,.027,w-.557,.041,d*.341,0xd4ccc4,M.TRAVERTINE)
 for(let s of sides){
  if(l===2)f.pole(s*w*.358,.015,h,.271,.017,bronze,M.CHROME,.017,7)
  const n=Math.floor(w/(l===2?.421:.882))
  for(let j=0;j<n;j++){
   const x=w*((j+.5)/n-.5),z=d*.253*s,a=pi*(s<0?1:0)+r.b(-.19,.257)
   if(l)shoe(f.sub(x,z,a,h+.029),r.pick(suede),l,1.071,k<3&&j!==1)
   else f.box(x,h+.047,z,.148,.082,.221,walnut,M.FABRIC)
  }
 }
 if(l===2)for(let j=-2;j<=2;j++)shoe(f.sub(j*.486,.014,pi/2,h+.301),r.pick(suede),l,1.066,k%2)
}
export function bags(f,l,w,d,k){
 const tones=k%2?blossom:suede
 const c=k===1?ivory:oak
 f.box(0,.393,0,w-.108,.759,d-.159,walnut,M.PLANK)
 for(let level=0;level<2;level++){
  const h=.772+.432*level,t=w-level*.654
  f.box(0,h,0,t,.07,d-level*.287,c,M.LIMESTONE)
  if(level)for(let s of sides)f.box(s*t*.453,.973,0,.078,.419,d-.442,bronze,M.CHROME)
  const n=Math.floor(t/.681)
  for(let j=0;j<n;j++){
   const p=f.sub(t*((j+.5)/n-.5),level?0:.219,(j%2?-.289:.111),h+.038)
   handbag(p,tones[(j+level+3*k)%tones.length],l,1.051,(j+level)%3)
  }
 }
}
export function beauty(p,l,w,d,[label,c=ink]){
 const h=.972
 p.box(0,h*.5,0,w-.094,h,d-.082,c,M.METAL)
 p.box(0,.116,0,w-.033,.086,d-.042,bronze,M.CHROME)
 p.box(0,h+.029,0,w,.093,d,ivory,M.TRAVERTINE)
 p.box(0,.851,d*.5-.03,w-.082,.056,.046,0xffebc6,M.GLOW)
 letters(p,0,.519,d*.5-.004,Math.min(w*.654,label.length*.116),.146,label,c===ink?milk:ink,'Sans',490,3,c===ink)
 const r=rng(p.x+p.z)
 for(let j=0;j<4;j++){
  const f=p.sub(w*(j-1.5)/4,0,0,1.049)
  f.box(0,.062,0,w*.23,.116,.556,c,M.METAL)
  for(let m=-2;m<=2;m++){
   let v=f.sub(w*.042*m,.057,0,.129)
   const col=r.pick([0xab6a5e,0xbd9662,0x734d4d,0xddb075,0x772e2d])
   if(l)bottle(v,col,l,r.b(.79,1.153),j%3,r.pick([bronze,ink,chrome]))
   else v.box(0,.067,0,.063,.125,.058,col,M.GLAZE)
  }
 }
 for(let s of sides){
  p.pole(s*w*.381,-d*.371,h,1.027,.019,bronze,M.METAL,.024,9)
  p.box(s*w*.381,1.734,-d*.371,.517,.581,.082,bronze,M.CHROME)
  p.box(s*w*.381,1.734,-d*.371+.041,.472,.536,.018,0xe1d3c1,M.MIRROR)
  p.box(s*w*.381,2.046,-d*.371+.04,.481,.043,.151,0xffe5b1,M.GLOW)
 }
}
export function service(p,l,w,d,[a,c]){
 desk(p,l,w,d,c,M.MAPLE,bronze)
 letters(p,0,.479,d*.5+.037,w*.641,.154,a,ink,'Sans',580,3,false)
 for(let s of sides){
  p.box(s*(w-.519)*.5,.641,0,.077,1.211,d,ivory,M.STONE)
  p.box(s*(w-.735)*.5,1.31,0,.309,.514,.055,walnut,M.MAPLE)
 }
}

export function fittingSuite(p,l,w,d,k){
 const color=k?0xb9a28b:0x59483e
 p.box(0,2.243,0,w,4.485,d-.292,color,M.MAPLE)
 p.box(0,4.361,.032,w+.096,.441,d+.076,ivory,M.STUCCO)
 p.box(0,3.998,.048,w,.191,d-.044,0xffecc2,M.GLOW)
 const n=Math.floor(w/1.861)
 for(let i=0;i<n;i++){
  const f=p.sub(w*((i+.5)/n-.5),d*.5-.173)
  fitting(f,l,w/n-.071,2.716,color,bronze,k?0xded3c8:0x897264,'')
 }
 letters(p,0,3.188,d*.5-.083,3.271,.249,'FITTING ROOMS',ivory,'Sans',570,2,true,.026)
 runwayArt(p.sub(0,-d*.5+.069,pi,.523),l,w-.396,2.911,ink,k*3)
}
export function artBay(p,l,w,d,[k,c=oak]){
 const h=k===2?4.169:4.433
 p.box(0,h*.5,0,w,h,d-.337,c,M.PLANK)
 p.box(0,h-.013,0,w+.072,.276,d+.045,ivory,M.STUCCO)
 p.box(0,h-.178,0,w,.065,d+.011,0xffe5c5,M.GLOW)
 const wall=p.sub(0,d*.5-.137)
 if(k===2){
  for(let i=0;i<5;i++){
   let f=wall.sub((i-2)*w*.192,.047)
   f.box(0,1.888,0,w*.177,2.115,.056,[0xecbd54,0xcd7a5a,0x9fbeaa,0x8aacc5,0x944e33][i],M.STUCCO)
   f.ball(0,i%2?1.854:2.075,.034,.449,i%2?ivory:ink,M.FABRIC,.449,.024,16)
   letters(f,0,i%2?1.851:2.069,.077,.578,.51,'KIDS!'[i],i%2?ink:ivory,'Sans',660,1,false,.016)
  }
 }else{
  const width=w*.347
  runwayArt(wall.sub(0,0,0,.384),l,width,3.276,bronze,k?1:3)
  for(let s of sides){
   const f=wall.sub(w*.34*s,-.274)
   f.box(0,1.892,.233,w*.267,2.971,.217,c,M.MAPLE)
   f.box(0,1.893,.354,w*.243,2.834,.044,0xd4cbbd,M.MIRROR)
   for(let j of sides)f.box(w*.124*j,1.927,.383,.043,2.817,.043,0xffecc5,M.GLOW)
  }
 }
}
