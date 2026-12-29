import {M,pi,TAU,cos,sin,rng,tint} from './palette.js'
import {lathe} from './tableware.js'
import {tablet} from './display.js'
import {bottle} from './unionBar.js'
import {bottle as smallBottle} from './laneDetails.js'
import {reed,teal,books,ribbed,can,sconce,panels,curtain,storeWine} from './zolaWood.js'
import {ink,green,brass,stem,napkin,votive} from './zolaTables.js'
import {rail,booths,grillX,grillD,grillEnd,barEnd} from './zolaPlan.js'
import {printFrame} from './zolaArt.js'

const bronze=0x996841,jade=0x435d4d,spice=0xb87a47,silver=0xbdb2a2
function dome(q,l,y,r,h){
 const cap=0x202428
 q.pole(0,0,y+.095,h-y-.095,.009,brass,M.METAL,.009,6)
 q.pole(0,0,h-.038,.041,.087,brass,M.METAL,.095,11)
 q.pole(0,0,y+r*.832,.052,.043,bronze,M.METAL,.045,8)
 let p=q.sub(0,0,0,y)
 lathe(p,[[.009,r*.906],[r*.367,r*.833],[r*.731,r*.613],[r*.937,r*.316],[r,0],
  [r,-.012,brass],[r*.968,-.018,0xeab159],[r*.901,-.017,brass],[r*.847,.027,0x9e6626],[.009,.036,0xd79847]],cap,M.METAL,l===2?28:12)
 p.pole(0,0,-.021,.033,.18*r,ink,M.METAL,.15*r,9)
 p.ball(0,-.069,0,.062,0xffdf96,M.GLOW,.064,.062,12)
 if(!l)return
 for(let j of [-1,1]){
  p.pipe([j*r,.073,0],[j*(r+.014),.073,0],.024,brass,M.METAL,.024,10)
  p.pipe([j*(r+.01),.073,0],[j*(r+.01),0,0],.009,brass,M.METAL,.009,6)
 }
 p.ring(0,0,.003,r+.003,r+.003,.012,0xf5c372,M.GLOW,16,pi,TAU)
}
// Cabinet backs and the two tall mirrors alternate across the back bar.
// A brass rail runs in front of the decanters, just above their feet.
function spiritBays(f,l){
 let q=f.sub(2.784,-9.445,pi/2),R=rng(575)
 panels(q.sub(0,.174),l,8.92,.916,jade,.318,14)
 q.box(0,.954,.19,8.922,.074,.483,0x252c28,M.BLACK_TERRAZZO)
 q.box(0,2.393,.035,8.87,2.891,.106,jade,M.MAPLE)
 if(!l)return
 for(let i=-2;i<=2;i++){
  const mir=i%2!==0,w=mir?1.207:2.117,x=i*1.762
  let p=q.sub(x,.064)
  if(mir){
   p.arch(0,.982,.046,w,2.753,0x807767,M.MIRROR,23)
   p.ring(0,3.131,.058,w*.5,w*.5,.021,brass,M.METAL,23)
   for(let s of [-1,1])p.box(w*s*.5,2.06,.088,.033,2.13,.075,brass,M.METAL)
   for(let j=0;j<4;j++){
    let y=1.043+.333*j
    p.box(0,y,.157,w,.019,.2,0x77785e,M.METAL)
    if(l===2)for(let k=0;k<6;k++){
     let v=p.sub((k-2.5)*.187,.127,0,y+.011)
     stem(v,l,0,0)
    }
   }
  }else{
   p.box(0,2.359,.013,w,2.761,.076,0x2b251f,M.MAPLE)
   for(let j=0;j<=6;j++){
    let y=1.023+.443*j
    p.box(0,y,.133,w,.051,.263,teal,M.MAPLE)
    if(j)p.box(0,y-.026,.065,w-.08,.019,.019,0xffd996,M.GLOW)
    if(j===6)break
    p.pipe([-w/2,y+.114,.249],[w/2,y+.114,.249],.008,bronze,M.METAL,.008,6)
    if(j===5){books(p.sub(0,.051,0,y+.023),w-.022,.396,l,1,i+981);continue}
    let off=R.b(-.021,.021)
    for(let k=0;k<15;k++){
     const u=off+(k-7)*.131
     if(R()<.1)continue
     let z=.153+R.b(-.041,.012),code=k+j+i+6
     if(l===2&&j<3&&k%3===0)bottle(p,u,y+.026,z,R,l,code)
     else smallBottle(p,2,u,y+.026,z,R.pick([0x67613b,0x382b27,0x3e4c48,0x99532a,0x8a6542,0xb28d63]),.039,R.b(.236,.348),R.pick([0xb29b74,0xcda26d,0xe6d8c2,0xfcf6d6]))
    }
   }
   for(let s of [-1,1]){
    const u=s*w*.5
    p.box(u,2.359,.155,.139,2.824,.323,jade,M.MAPLE)
    p.box(u,2.351,.317,.069,2.816,.034,tint(jade,1.156),M.MAPLE)
    p.box(u,3.612,.18,.196,.15,.364,jade,M.MAPLE)
   }
  }
 }
 tablet(q,.869,.331,.995,l)
 q.box(0,3.727,.18,9.321,.11,.416,jade,M.MAPLE)
}
// A half-round return at either short end keeps the narrow way
// between the last bar stool and the lounge open.
function worktop(f,l){
 const d=grillEnd-grillD,p=f.sub(grillX,-(grillD+grillEnd)/2)
 p.box(0,.512,0,.731,1.017,d,jade,M.MAPLE)
 p.box(0,1.025,0,.986,.086,d,spice,M.MAPLE,63-3)
 const west=p.sub(-.341,0,-pi/2)
 panels(west,l,d,.945,jade,.059,10)
 for(let s of [-1,1]){
  let z=s*d/2
  p.pole(0,z,.003,.997,.363,jade,M.MAPLE,.365,l?26:12)
  // Only draw the exposed half of the maple end. The slab spans the straight run.
  const n=l?21:7
  const at=(a,y,r=.493)=>p.p(r*cos(a),y,z+s*r*sin(a))
  for(let j=0;j<n;j++){
   let a=j*pi/n,b=a+pi/n
   if(s>0)[a,b]=[b,a]
   p.b.tri(at(0,1.068,0),at(a,1.068),at(b,1.068),spice,M.MAPLE)
   p.b.tri(at(0,.982,0),at(b,.982),at(a,.982),spice,M.MAPLE)
   p.b.quad(at(a,.982),at(b,.982),at(b,1.068),at(a,1.068),spice,M.MAPLE)
  }
 }
 if(!l)return
 west.pipe([-d/2,.249,.239],[d/2,.249,.239],.028,brass,M.CHROME,.028,9)
 for(let k=-2;k<=2;k++)west.pipe([k*d*.247,.249,0],[k*d*.247,.249,.261],.028,brass,M.CHROME,.028,8)
 for(let [i,D] of rail.entries()){
  let v=f.sub(grillX-.271,-D,-pi/2,1.069)
  if(i%3===2)napkin(v,l)
  else{
   v.flat(0,.004,0,.106,.105,0xad8863,M.PLANK)
   let color=i%2?0xb86827:0xe6bc79
   if(i%3===1)stem(v.sub(0,0,0,.006),l,0,0,true)
   else{
    v.pole(0,0,.005,.099,.031,color,M.GLAZE,.037,11)
    v.pole(0,0,.103,.003,.04,silver,M.CHROME,.04,11)
    v.disk(.036,.112,-.009,.026,.026,0xa9a450,M.MATTE,11)
   }
   if(i===1||i===4||i===6)votive(v,l,.297,-.091)
  }
 }
 const r=rng(1678)
 for(let [i,D] of [6.384,8.31,10.719,12.191].entries()){
  const v=f.sub(grillX+.133,-D,-pi/2,1.069)
  if(i%2===0){
   lathe(v,[[.01,0],[.108,.004],[.167,.079],[.162,.094],[.147,.089],[.096,.02],[.006,.022]],0x706252,M.GLAZE,16)
   for(let k=0;k<9;k++){
    let a=k*TAU/9,r=k>5?.054:.114
    v.ball(cos(a)*r,k>5?.125:.076,sin(a)*r,.047,i?0x779446:0xeebe24,M.GLAZE,.041,.038,8)
   }
  }else{
   v.flat(0,.006,0,.714,.221,ink,M.FABRIC)
   for(let k=-2;k<=2;k++)if(k>0)bottle(v,k*.115,.007,0,r,l,i+k)
   else v.pole(k*.129,0,.008,.144-k*.026,.036,silver,M.CHROME,.047,11)
  }
  dome(f.sub(grillX-.057,-(6.711+i*1.961),pi/2),l,2.091,.234,3.778)
 }
}
export function barRoom(f,l){
 const H=3.786
 // A recessed dark panel over the booths, pale green over the work area.
 for(let [x,w,c,h] of [[-1.248,3.277,0x292929,H+.063],[1.62,2.474,reed,H]]){
  f.box(x,h+.029,-9.531,w,.073,12.128,c,M.EGGSHELL)
 }
 f.box(.386,3.698,-9.41,.119,.268,12.31,teal,M.EGGSHELL)
 f.box(-1.306,3.687,-5.19,3.102,.309,.183,teal,M.EGGSHELL)
 const v=f.sub(-2.769,-9.961,-pi/2)
 ribbed(v,l,11.245,H+.058,reed)
 for(let D of booths)sconce(v,l,D-9.961,1.973)
 const end=f.sub(0,-(barEnd-.105))
 ribbed(end,l,5.716,H+.084,reed)
 worktop(f,l)
 spiritBays(f,l)
 f.box(-1.286,.517,-4.975,2.85,1.034,.168,reed,M.MAPLE)
 f.box(-1.281,1.057,-4.976,2.918,.053,.198,0x503b34,M.MAPLE)
 f.box(2.036,1.659,-14.246,1.598,3.32,1.484,reed,M.EGGSHELL)
 if(!l)return
 curtain(f.sub(-2.268,-5.084),l,1.037,3.541,0x836565,-.124)
 curtain(f.sub(-2.032,-13.759),l,1.475,3.519,0x896861,-.036)
 ribbed(f.sub(.185,-14.996),l,2.684,3.78)
 storeWine(f.sub(-.497,-14.842),l,1.072,2.466,4,teal)
 printFrame(f.sub(.69,-14.901),l,0,1.791,1.053,.708,5)
 for(let z of [5.538,8.631,10.295,12.132])can(f,l,1.962,z,H,.498)
 for(let z of [6.781,9.134,12.447]){
  f.pole(.707,-z,H-.022,.031,.119,ink,M.MATTE,.116,10)
  f.pole(-1.921,-z,H+.011,.018,.067,0xffd496,M.GLOW,.069,8)
 }
}
