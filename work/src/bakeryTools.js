// Glass folds out onto the walk in the same frame as swing()'s guards.
// 115 has frameless leaves and a continuous brushed aluminum kick. 138
// uses dark painted rails and a pair of big rectangular vision panels.
import {M,pi,tint,sin,rng} from './palette.js'
import {glass} from './display.js'
import {sign} from './atlas.js'
const silver=0xaca9a4,iron=0x2c3032,ink=0x222427
export function bakeryDoor(f,s,l,dark){
 const d=f.sub(s.offset,-s.recess),R=s.opening*.5,H=dark?2.291:2.397
 const w=dark?.098:.008,h=dark?.302:.186
 for(let k of [-1,1]){
  const pivot=d.sub(k*R,0),q=pivot.sub(-k*R*.5,0),first=f.b.vi
  const optic=dark?.208:.129
  glass(q,0,R-2*w,h,H-(dark?.103:.027),0,optic)
  if(dark){
   for(let i of [-1,1])q.box(i*(R-w-.006)*.5,H*.5,0,w,H-.023,.074,ink,M.PLANK)
   for(let [y,t] of [[(h+.014)/2,h-.014],[H-.066,.111]])
    q.box(0,y,0,R-w*2-.009,t,.073,ink,M.PLANK)
   q.box(0,.089,-.037,R-.016,.127,.014,silver,M.METAL)
  }else{
   q.box(0,h*.5+.004,0,R-.008,h-.009,.041,0xc5c7c8,M.METAL)
   q.box(0,H-.018,0,R-.012,.033,.028,silver,M.CHROME)
   if(l)q.box(k*(R/2-.096),H-.061,0,.176,.073,.068,silver,M.METAL)
  }
  if(l){
   const x=-k*(R/2-(dark?.071:.086)),z=dark?.089:.051
   for(let j of [-1,1]){
    q.pole(x,z*j,.764,.723,.014,0xe2e0d6,M.CHROME,.014,8)
    for(let y of [.824,1.427])
     q.pipe([x,y,.006*j],[x,y,z*j],.013,silver,M.CHROME,.014,6)
   }
   q.box(k*R*.485,.106,0,.031,.056,.062,iron,M.METAL)
   q.disk(k*R*.45,.12,.037,.014,.014,ink,M.CHROME,7)
  }
  for(let i=first;i<f.b.vi;i++){
   f.b.v[i*5+3]=k*(4096+pivot.x)
   f.b.v[i*5+4]=4096+pivot.z
  }
  pivot.box(k*.028,H*.5,0,dark?.086:.021,H,.119,dark?ink:silver,M.METAL)
 }
 d.box(0,H+.037,0,2*R+.068,.079,.158,dark?ink:silver,M.METAL)
 d.box(0,.006,0,2*R+.029,.014,.173,0xc9c8bf,M.METAL)
 if(l){
  const q=d.sub(0,-.143,pi)
  q.box(0,H-.058,0,.302,.166,.047,0x312f2b,M.METAL)
  sign(q,0,H-.051,.028,.286,.112,'EXIT',0x41d287,'Sans',715,4,true)
 }
}
export function bakeryRoom(f,w,d,H,floor,wall,base){
 f.flat(0,0,-d/2,w-.012,d,floor,M.STONE)
 f.box(0,H+.031,-d/2,w-.014,.062,d,0xf3ede0,M.MATTE,32)
 for(let k of [-1,1]){
  const q=f.sub(k*(w/2-.011),-d/2,pi*k/2)
  q.front(0,H/2,0,d,H,wall,M.MATTE)
  q.box(0,.067,.015,d-.064,.134,.035,base,M.STONE)
 }
 f.front(0,H/2,-d,w-.022,H,wall,M.MATTE)
}
export function bakeryScreen(f,l){
 f.box(0,.019,0,.214,.033,.164,ink,M.METAL)
 f.box(0,.142,-.013,.043,.233,.074,ink,M.METAL)
 f.box(0,.266,.019,.353,.218,.041,ink,M.METAL)
 f.box(0,.084,.093,.184,.104,.036,ink,M.METAL)
 f.front(0,.084,.113,.165,.086,0xb1b7b5,M.MATTE)
 if(!l)return
 f.front(0,.084,.116,.144,.022,0x3c595d,M.METAL)
 f.sub(0,0,pi).front(0,.266,.004,.337,.196,0xdbd8d4,M.MATTE)
 for(let i=0;i<4;i++)for(let j=0;j<3;j++)
  f.sub(0,0,pi).front(i*.08-.119,.266+j*.056-.055,.007,.073,.051,[0x366768,0x5e7888,0xb97957,0xc29d76][(i+j)%4],M.MATTE)
}
export function bakeryCabinet(f,w,h,d,c,l){
 f.box(0,h/2,0,w,h-.09,d,c,M.METAL)
 f.box(0,.058,0,w-.091,.111,d-.071,tint(c,.44),M.METAL)
 f.box(0,h-.023,0,w+.015,.046,d+.028,silver,M.METAL)
 if(!l)return
 const n=Math.max(1,Math.round(w/.56))
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  f.box(x,h*.527,d/2,w/n-.018,h-.211,.025,tint(c,1+.04*sin(3*i)),M.METAL)
  f.box(x,h-.187,d/2+.023,w/n-.071,.069,.03,iron,M.METAL)
  f.box(x,h-.161,d/2+.036,w/n-.057,.029,.037,silver,M.METAL)
 }
}
export function bakeryShelves(f,l,w,n,y=1.479){
 for(let j=0;j<2;j++)f.box(0,y+j*.397,.161,w,.028,.324,silver,M.METAL)
 const r=rng(n*13)
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  if(i%5===2){
   f.box(x,1.684,.029,.07,.745,.054,silver,M.METAL)
   for(let j of [0,1])f.beam([x,y+j*.397-.021,.219],[x,y+j*.397-.208,.052],.02,.026,iron,M.METAL)
   continue
  }
  if(!l)continue
  for(let j=0;j<=1;j++){
   if(r()<.18)continue
   const z=.156+r.b(-.047,.04),Y=y+j*.397+.015
   if(j===0&&r()<.5){
    f.box(x,Y+.086,z,w/n-.019,.172,.208,0xe1dbd1,M.MATTE)
    f.box(x,Y+.183,z,w/n-.009,.029,.221,0x8e7d70,M.MATTE)
    continue
   }
   const t=r.b(.117,.246),U=w/n*.383,c=r.pick([0xdcb683,0xe1d4bc,0xf2eddf,0x844331])
   f.pole(x,z,Y,t,U,c,M.MATTE,U,7)
   f.pole(x,z,Y+t,.024,U+.005,iron,M.METAL,U+.005,8)
   f.front(x,Y+t*.479,z+U,U*1.384,.058,0xffffec,M.MATTE)
  }
 }
}
