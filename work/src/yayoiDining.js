// Furnish the open room from the glass corner to the service pass.
// Perimeter tables have their own dividers. Centre tables form pairs.
import {M,pi,sin,cos,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {iron,silver} from './millwork.js'
import {tablet} from './display.js'
import {strapLeaves} from './straps.js'
import {hostY,corner,west,cutD,menuBowl,tablesY,benchY,middle,teishokuTables} from './university403Plan.js'
import {teishoku} from './university403Food.js'
import {front403} from './yayoiCorner.js'
import {ordering} from './university403Prints.js'

const ash=0xdeae72,birch=0xd7a372,blonde=0xeabf84,skin=0xf4f1ed,black=0x2e2926,slate=0x4d443d
const white=0xf4efe6
const metal=M.METAL,wood=M.MAPLE,plaster=M.STUCCO
function chair(p,l,index){
 const c=tint(black,1+.066*cos(index*2.163))
 p.box(0,.446,.012,.471,.048,.432,c,M.FABRIC,31)
 p.box(0,.414,0,.463,.047,.426,0x977147,wood)
 p.beam([0,.441,-.21],[0,.97,-.258],.068,.449,c,M.FABRIC)
 for(let s of [-1,1]){
  const x=s*.194
  p.beam([x,.003,-.216],[x,.427,-.176],.042,.041,birch,wood)
  p.box(x,.202,.188,.039,.404,.041,birch,wood,15)
  if(l===2){
   p.beam([x,.531,-.179],[x,.91,-.215],.006,.009,0x4b443e)
   p.box(x,.029,-.216,.043,.03,.043,iron,metal)
  }
 }
}
function tabletStand(p,l,index,free=false){
 // White bezel with the narrow sensor at the right. The freestanding
 // press has a square weighted foot at the table against the window.
 if(free){
  p.box(0,.018,.008,.157,.03,.116,0x242423,metal)
  p.box(0,.136,0,.045,.214,.046,0x222321,metal)
 }
 p.box(0,.251,.016,.31,.201,.033,0xddd8c8,metal)
 p.box(0,.251,.04,.318,.213,.031,0xfcfaf3,metal)
 sign(p,0,.251,.057,.246,.167,ordering(index),0xf3f3eb,'Sans',600,2,true)
 if(l<2)return
 p.disk(.141,.257,.056,.006,.006,slate,metal,8)
 if(!free){
  p.box(.084,.103,.002,.144,.06,.009,white,plaster)
  sign(p,.084,.102,.009,.119,.038,'ORDER HERE',iron,'Narrow',575,2)
 }
}
function caddy(p,l){
 p.box(0,.009,0,.189,.018,.095,0x48211a,wood)
 if(l===1)return
 const t=p.sub(-.037,.002,0,.017)
 t.pole(0,0,0,.057,.028,white,M.STONE,.033,9)
 t.pole(0,0,.056,.011,.035,white,M.STONE,.027,9)
 for(let i=0;i<3;i++){
  t.pole(.084,0,i*.024,.027,.037,0x2b1713,M.METAL,.041,8,false)
 }
 t.pole(.084,0,.078,.005,.04,0x33211d,metal,.041,9)
}
function tabletop(l,q,n,group,index,s){
 const w=n*.726
 q.box(0,menuBowl-.037,0,w,.074,.837,tint(blonde,.971+.039*sin(index*3.512)),wood)
 for(let x of n>1?[-.384,.384]:[0]){
  q.box(x,.064,0,.431,.049,.563,0x252529,metal,31)
  q.box(x,.362,0,.087,.66,.071,iron,metal,15)
  q.box(x,.681,0,.471,.038,.498,slate,metal,31)
 }
 if(group==='solo'){
  tabletStand(q.sub(0,.36,pi,menuBowl),l,1,true)
  return
 }
 const free=group==='west'&&index<2
 let p=q.sub(s*(w/2-.016),0,s*pi/2)
 if(free)p=p.sub(0,.085)
 else{
  p.box(0,.693,0,.608,1.172,.056,group==='east'?blonde:ash,wood)
  p.box(0,.106,0,.602,.183,.061,silver,metal)
  p.box(0,1.276,0,.604,.019,.054,birch,wood)
 }
 const k=group==='centre'?index%3:index%4===2?0:index%2+1
 tabletStand(p.sub(0,free?0:.035,0,menuBowl),l,k,free)
 if(l===2){
  if(n>1)caddy(p.sub(0,.098,0,menuBowl))
  for(let z of [-.399,.399])q.box(0,menuBowl-.042,z,w-.018,.056,.042,ash,wood,3)
 }
}
function seats(b,l){
 if(!l)return
 teishokuTables(b,(...a)=>tabletop(l,...a),(q,v,k,i)=>{
  if(k!=='bench')chair(q,l,i)
  teishoku(q,l,v,i)
 })
}
function slattedWall(f,l){
 const a=f.sub(9.883,-15.526,pi/2)
 a.box(7.619,2.001,-.056,15.385,4.016,.195,skin,plaster)
 for(let [x,w]of [[2.121,3.936],[6.776,4.945],[12.047,5.035]]){
  const t=a.sub(x,0)
  t.box(0,1.897,.049,w,1.838,.059,0x47453e,wood)
  for(let y of [1.062,2.816]){
   t.box(0,y,.083,w,.061,.124,ash,wood)
   t.front(0,y+(y>1.5?-.053:.038),.099,w,.037,0xffdbae,M.GLOW)
  }
  if(l){
   const n=Math.floor(w/.095)
   for(let j=0;j<n;j++)t.box(w*((j+.5)/n-.5),1.945,.166,.039,1.741,.134,tint(ash,.89+.076*sin(j)),wood,13)
  }
 }
 a.box(7.734,2.923,.378,15.176,.154,.953,0xf5f2e7,plaster)
 a.box(7.601,3.573,.082,15.164,1.162,.204,0xe5ded2,plaster)
 for(let d of benchY)for(let sign of [-1,1]){
  let x=15.526-d+.325*sign
  a.pole(x,.601,2.827,.024,.071,iron,metal,.07,9)
  a.pole(x,.601,2.822,.009,.055,0xffedc8,M.GLOW,.054,9)
 }
 // The long black banquette is split into pads under each divider.
 a.box(7.568,.189,.511,14.673,.373,.683,0x583d28,wood)
 a.box(7.561,.394,.462,14.679,.068,.74,black,M.FABRIC)
 for(let [i,d]of benchY.entries()){
  const t=a.sub(15.526-d,0)
  t.box(0,.441,.657,1.928,.066,.493,black,M.FABRIC)
  t.box(0,.713,.281,1.935,.585,.184,0x262627,M.FABRIC,31)
  if(l===2){
   t.front(0,.953,.375,1.914,.006,0x706450)
   t.box(0,.979,.328,1.923,.049,.119,black,M.FABRIC,19)
   t.box(0,.371,.834,1.868,.022,.033,0x675843,wood,1)
  }
 }
}
function roof(f,l){
 const p=f.p.bind(f),D=17.635
 f.b.quad(p(.239,.001,-cutD),p(4.195,.001,0),p(9.929,.001,0),p(9.929,.001,-cutD),slate,M.SLATE)
 f.b.quad(p(.147,.001,-cutD),p(9.931,.001,-cutD),p(9.931,.001,-D),p(west*D,.001,-D),slate,M.SLATE)
 f.box(5.016,4.083,-8.795,9.897,.136,17.573,0xe5dfd5,plaster,32)
 f.box(5.015,3.164,-8.948,7.053,.237,11.894,0xece6da,plaster)
 f.box(4.95,3.302,-8.923,6.728,.275,11.706,0x9d795a,M.PLANK)
 if(l){
  for(let d of [...tablesY,14.038])for(let x of middle){
   f.pole(x,-d,3.023,.026,.087,0x50483e,metal,.089,11)
   f.pole(x,-d,3.019,.008,.064,0xfff2d3,M.GLOW,.066,12)
  }
  for(let x of [1.916,8.007]){
   f.box(x,3.331,-8.934,.016,.144,11.32,0xf5e8cd,M.STUCCO)
   f.box(x,3.447,-8.946,.136,.021,11.517,0xffdfaf,M.GLOW)
  }
  for(let d of [4.119,5.529,7.671,9.776,11.813,14.105])
   f.pole(2.041,-d,3.034,.019,.061,0xffe1a2,M.GLOW,.072,8)
  f.pole(5.734,-1.599,3.994,.047,.097,0xffe6c8,M.GLOW,.083,9)
  for(let x of [3.22,6.54])f.box(x,3.025,-6.017,.113,.028,.219,skin,M.METAL)
 }
}
function host(f,l){
 const p=hostY(f)
 p.box(0,.147,0,1.197,.211,.518,0x352924,wood)
 p.box(0,.634,0,1.248,.918,.586,0x714839,wood)
 p.box(0,1.073,0,1.276,.078,.632,0xbf885c,wood)
 if(!l)return
 for(let j=-10;j<=10;j++)p.box(.058*j,.586,.3,.021,.971,.073,birch,wood,13)
 tablet(p.sub(-.246,0,pi),0,0,1.116,l)
 p.box(.281,1.238,-.115,.041,.259,.042,iron,metal)
 p.box(.281,1.319,-.109,.172,.122,.05,black,metal)
 p.front(.281,1.319,-.081,.158,.093,0x6f9ca6,M.GLOW)
 p.front(.281,1.335,-.078,.14,.032,0x8ce2ac,M.GLOW)
 p.box(.034,1.139,.138,.119,.054,.153,0x312724,wood)
 p.box(.049,1.17,.139,.101,.013,.145,white,M.FABRIC)
 sign(p,0,.83,.344,.844,.166,'YAYOI',skin,'Fraunces',610,17)
}
function kitchen(f,l){
 f.box(5.25,1.973,-17.563,9.319,4.008,.213,0xcdc6b8,plaster)
 f.box(5.249,2.661,-15.957,9.265,.483,2.977,white,plaster)
 const side=f.sub(.104,-.004,Math.atan2(1,-west))
 side.box(-15.093,1.999,-.148,5.089,4.013,.181,skin,plaster)
 side.box(-15.17,.114,-.248,5.067,.224,.072,0x6a4c35,wood)
 for(let [x,w]of [[1.798,2.174],[8.408,2.903]]){
  f.box(x,1.253,-15.759,w,2.49,.526,skin,plaster)
  f.box(x,.581,-15.309,w-.097,1.151,.611,ash,wood)
  f.box(x,1.175,-15.288,w-.038,.084,.662,0x937052,wood)
  for(let i=0;i<4;i++){
   const u=x+w*((i+.5)/4-.5)
   f.box(u,1.818,-15.441,w/4-.032,1.135,.21,tint(birch,.97+.04*i),wood)
   if(l)f.box(u+.029,1.902,-15.324,w*.201,.284,.033,0xaaa9a3,metal)
  }
 }
 f.box(4.883,.527,-15.679,4.372,1.033,.456,0x513724,wood)
 f.box(4.894,1.055,-15.646,4.181,.114,.554,0x6a4b3a,wood)
 if(!l)return
 f.box(4.891,.608,-15.439,4.056,.823,.046,0xb57b47,wood)
 for(let j=0;j<21;j++)
  f.box(3.045+j*.182,.605,-15.412,.07,.829,.023,birch,wood,13)
 for(let x of [3.131,4.812,6.71]){
  f.pole(x,-15.697,2.401,.018,.071,0xffe5a5,M.GLOW,.069,9)
  let q=f.sub(x,0)
  q.box(0,.684,-17.194,1.437,1.309,.578,silver,metal)
  q.box(-.001,1.375,-17.173,1.507,.076,.668,skin,M.STONE)
  q.box(.041,1.836,-17.273,1.461,.786,.36,0x616362,metal)
  for(let y of [1.618,1.985])q.box(0,y,-17.043,1.503,.049,.436,black,metal)
  for(let j=-1;j<=1;j++)for(let k=0;k<4;k++){
   let c=skin,h=1.651+k*.036
   q.pole(.294*j,-16.95,h,.059,.079,c,M.STONE,.106,8)
   q.pole(.294*j,-16.95,h+.045,.006,.108,tint(birch,1.141),M.STONE,.106,8,false)
  }
 }
 for(let x of [1.609,7.893]){
  const q=f.sub(x,-15.225)
  q.box(0,1.337,0,1.055,.268,.332,0x8e5f42,wood)
  q.flat(0,1.474,0,.99,.293,0x413126,M.SOIL)
  if(l===2)for(let j=-1;j<=1;j++)strapLeaves(q,.317*j,1.48,0,.278,.377,0x537636,rng(403+j+x*17))
 }
 for(let x of [3.308,6.623]){
  const q=f.sub(x,-15.383)
  q.box(0,1.162,-.141,.277,.087,.196,0x957047,wood)
  for(let i=-2;i<=2;i++)q.box(.044*i,1.267,-.14,.03,.163,.117,white,plaster)
 }
}
export function yayoi403(b,l){
 const f=corner(b)
 front403(f,l)
 roof(f,l)
 slattedWall(f,l)
 host(f,l)
 kitchen(f,l)
 seats(b,l)
}
