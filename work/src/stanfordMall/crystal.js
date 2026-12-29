import {M,TAU,sin,cos,pi,rng,tint} from '../palette.js'
import {glass,glazing} from '../display.js'
import {sign,pic} from '../atlas.js'
import {wall,rail,letters,openPair,brass,black,glow,chrome} from './shopfront.js'
import {partitions,desk,casework,runway} from './retail.js'
import {gold,gem,tray,ring,caseRow} from './salon.js'
import {necklace} from './merch.js'
import {fasciaY} from './gardenShell.js'

// Use the manufacturer's pink and champagne colorway. The angled
// facets around the reveals and at the chandeliers catch the sunshine.
const rose=0xc58686,blush=0xf2b8b4,pink=0xf3d2ce,paper=0xfaf0e6,cava=0xd8b587
function alcove(t,l,w,h,c,full=false){
 t.box(0,0,.093,w,h,.118,c,M.METAL,15)
 const W=w*.473,H=h*.472,r=w*.147
 const p=[[-W,-H+r],[-W+r,-H],[W-r,-H],[W,-H+r],[W,H-r],[W-r,H],[-W+r,H],[-W,H-r]]
 for(let i=0;i<p.length;i++){
  const a=p[i],b=p[(i+1)%p.length]
  t.b.tri(t.p(0,0,.154),t.p(...a,.154),t.p(...b,.154),full?0xe1a9a3:0xf2c7be,M.MATTE)
  t.beam([...a,.218],[...b,.218],.041,.127,0xc38e78,M.METAL)
  if(l===2)t.beam([...a,.291],[...b,.291],.013,.019,0xffdec5,M.GLOW)
 }
}
function entrance(q,l,s){
 const {w,door}=s,h=3.581
 for(let side of [-1,1]){
  let x=door+side*1.951
  let a=door+side*3.041,b=side>0?w:0
  wall(q,Math.min(a,b),Math.max(a,b),0,h,blush,M.METAL,.331,.053)
  glazing(q,x,2.069,.128,h,1,cava,l,-.161,0,.051,.348)
  q.box(x,.085,-.117,2.11,.17,.398,rose,M.METAL)
  // Octagonal display windows with bevelled champagne trim.
  const t=q.sub(x,-.017,0,1.837)
  const W=1.048,H=1.696,r=.364
  for(let i of [-1,1])for(let j of [-1,1]){
   t.b.tri(t.p(W*i,H*j,.023),t.p((W-r)*i,H*j,.023),t.p(W*i,(H-r)*j,.023),pink,M.METAL)
   t.beam([(W-r)*i,H*j,.053],[W*i,(H-r)*j,.053],.062,.089,cava,M.CHROME)
  }
  for(let v of [-1,1]){
   t.box(W*v,0,.064,.057,2*(H-r),.117,cava,M.CHROME)
   t.box(0,H*v,.063,2*(W-r),.056,.119,cava,M.CHROME)
  }
  let Z=q.sub(x,-.762)
  casework(Z,1.501,.691,.611,rose,M.MATTE,pink)
  for(let i=-1;i<=1;i++){
   let a=Z.sub(i*.477,.093,0,.697)
   if(!i){
    a.pole(0,0,0,.359,.194,paper,M.TRAVERTINE,.193,12)
    gem(a.sub(0,0,0,.354),l,0xa0abb6,2.014)
   }else{
    a.pole(0,0,0,.14,.19,blush,M.METAL,.17,12)
    if(l)necklace(a.sub(0,0,0,.14),i>0?paper:0x244249,l,1.25)
   }
  }
  if(l===2){
   const R=rng(37+x)
   for(let i=0;i<7;i++){
    let h=R.b(1.599,2.751)
    const c=R.pick([0x90a58d,0xc7b6db,0x8eb3bc,0xe09890,0xdeb781])
    let a=Z.sub((i-3)*.233,.161,0,h)
    a.pole(0,0,.049,3.593-h,.004,cava,M.METAL,.004,4,false)
    gem(a,l,c,.933)
   }
  }
 }
 openPair(q,door,-.122,1.852,h,cava,l,{silver:gold,split:2.594})
 wall(q,0,w,h,fasciaY-h,blush,M.METAL,.341,.082)
 q.box(w*.5,3.669,.088,w,.056,.255,cava,M.METAL)
 if(l)for(let i=0;i<=30;i++){
  const x=w*(.5+i)/31
  q.box(x,5.446,.113,.019,.939,.054,tint(rose,1.07),M.METAL,15)
 }
 letters(q,w*.5,4.326,.147,4.863,.474,'SWAROVSKI',0x2c2829,'Serif',571,3,false)
}
function stackWall(q,l){
 const birch=0xd5998e
 for(let j=0;j<5;j++){
  let s=q.sub((j-2)*1.811,.009)
  casework(s.sub(0,.363),1.801,.792,.623,blush,M.MATTE,pink)
  alcove(s.sub(0,0,0,1.897),l,1.771,2.063,birch)
  for(let i=0;i<3;i++){
   let a=s.sub(0,.392,0,1.045+.576*i)
   a.box(0,0,.021,1.523,.042,.383,paper,M.CHROME)
   a.box(0,-.027,.149,1.446,.019,.035,paper,M.GLOW)
   if(l===2){
    if(i===0&&j%2===0)caseRow(a.sub(0,.015,0,.026),1.311,l,pink)
    else for(let k=-1;k<=1;k++){
     let f=a.sub(.405*k,.023,0,.024)
     if(k===0)necklace(f,i===1?0x283d48:paper,l,.896)
     else{
      f.box(0,.046,0,.181,.092,.138,k===-1?blush:rose,M.METAL)
      gem(f.sub(0,0,0,.093),l,i===1?0x9facba:0xceaf94,.868)
     }
    }
   }
  }
  glass(s,0,1.613,1.028,2.614,.627,.168)
 }
}
function prism(q,l){
 q.pole(0,0,3.321,1.242,.021,rose,M.METAL,.021,7)
 q.pole(0,0,3.221,.123,.623,cava,M.CHROME,.607,17)
 for(let i=0;i<(l===2?19:11);i++){
  let f=q.sub(0,0,i*TAU/(l===2?19:11))
  const h=.389+.123*sin(i*3.27)
  f.pole(0,.479,3.263-h,h,.067,i%3===2?paper:0xb7c1c3,i%3===2?M.GLOW:M.CHROME,.041,5)
  f.pole(0,.263,2.939-h,h+.36,.054,i%3===2?0x9faeb6:paper,i%3===2?M.CHROME:M.GLOW,.042,5)
 }
}
export const crystal={
 width:1.849,floor:0xe2d8d0,tile:M.TERRAZZO,
 fixtures:[
  [1.28,-.763,1.496,.624],[5.187,-.763,1.496,.624],
  [.515,-6.257,.741,9.061],[5.991,-6.249,.737,9.067],
  [3.259,-4.509,1.274,2.763],[3.259,-8.521,1.283,2.322],
  [3.267,-11.165,2.503,.737]
 ],
 bulbs:[[3.215,-2.178,3.761,1.038],[1.988,-5.487,3.456,.922],[4.412,-8.044,3.437,.936],[3.569,-11.161,3.581,.817]],
 guests:[[2.631,-12.062,1.824,32,0x282729],[4.679,-7.148,-.512,25,0x715d54],[1.685,-5.059,3.109,33,0x614142]],
 draw(q,l,s){
  const {w,d}=s
  partitions(q,w,d,4.574,pink)
  entrance(q,l,s)
  if(!l)return
  stackWall(q.sub(.121,-6.257,-pi/2),l)
  stackWall(q.sub(w-.125,-6.257,pi/2),l)
  runway(q,l,1.268,-1.31,1.268,-11.71,4.524,6,cava)
  runway(q,l,5.141,-1.31,5.141,-11.71,4.524,6,cava)
  for(let [z,w]of [[-4.509,2.752],[-8.521,2.317]]){
   let f=q.sub(3.259,z,pi/2)
   prism(f,l)
   casework(f,w,.852,1.273,blush,M.METAL,rose)
   for(let side of [-1,1]){
    caseRow(f.sub(0,side*.339,side>0?0:pi,.863),w-.206,l,paper,z< -6?1:2)
    let a=f.sub(0,side*.627,side>0?0:pi)
    glass(a,0,w-.052,.853,1.19,.008,.33)
    a.box(0,1.191,0,w,.023,.041,cava,M.METAL)
    for(let j of [-1,1])a.box(j*(w*.5-.018),1.023,0,.031,.343,.038,cava,M.METAL)
   }
   f.box(0,1.21,0,w,.016,1.254,66<<16,78,16)
  }
  desk(q.sub(3.267,-11.165),l,2.503,.737,rose,M.METAL,pink)
  alcove(q.sub(3.255,-d+.125,0,2.262),l,4.366,2.387,rose,true)
  sign(q,3.255,2.324,.341-d,3.37,.482,'SWAROVSKI',0x25272c,'Serif',597)
 }
}
