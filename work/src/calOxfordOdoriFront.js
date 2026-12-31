// Alternating lanterns, shoji upper lights and one metal storefront
// door held against the side of the recess. Keep the second door closed.
import {M,pi,rng} from './palette.js'
import {sign,textFit,pic} from './atlas.js'
import {bush} from './garden.js'
import {entry,glass} from './display.js'
import {black,cocoa,cream,paint,tin,panel,baseWindow,neon} from './calOxfordShopsFront.js'
import {doorX,doorZ,divider} from './calOxfordOdoriPlan.js'
import {plates} from './calOxfordOdoriPrint.js'
import {wall} from './calAshPlan.js'

const cedar=0x865231,vermillion=0x99352f
export function paper(q,l,type){
 q.pole(0,0,.245,.317,.009,black,M.METAL,.008,5,false)
 const n=l===2?12:7,lit=type===2?0xffdeb2:0xf1dcc1
 q.pole(0,0,-.261,.521,.047,black,M.METAL,.046,n)
 q.pole(0,0,-.226,.066,.064,lit,M.GLOW,.122,n)
 q.pole(0,0,-.161,.319,.122,lit,M.GLOW,.122,n,false)
 q.pole(0,0,.158,.069,.122,lit,M.GLOW,.064,n)
 if(!l)return
 if(l===2)for(let j=-4;j<5;j++)
  q.pole(0,0,.037*j,.004,.123,0xb27e5c,M.MATTE,.123,n,false)
 if(type===2)return
 const v=pic('Odori paper '+type,73,154,(g,w,h)=>{
  const s=type?'寿司':'SUSHI'
  for(let [i,t] of [...s].entries())
   textFit(g,t,36,(i+.5)*h/s.length,w*.849,h/s.length*.884,'Sans',762,'#2b2125')
 })
 for(let a of [0,pi,pi/2,-pi/2])q.sub(0,0,a).front(0,0,.126,.134,.283,0xffffff,M.SIGN,v)
}
function lightbox(q,l,x,z){
 q.box(x,2.839,z,.168,.224,.163,0xffe5a4,M.GLOW)
 for(let y of [2.728,2.953])q.box(x,y,z,.192,.029,.187,black,M.METAL)
 if(l)for(let a of [-1,1])for(let b of [-1,1])
  q.box(x+a*.084,2.833,z+b*.082,.014,.22,.014,black,M.METAL)
}
function screen(q,l,x,z,w){
 const r=q.sub(x,z)
 r.box(0,2.253,-.082,w,.457,.035,cream,M.MATTE)
 if(l){
  const n=Math.round(w/.121)
  for(let t of [r,r.sub(0,-.164,pi)]){
   for(let i=0;i<=n;i++)t.front(i*w/n-w/2,2.254,-.061,.013,.447,0x8b6346)
   for(let j=0;j<=4;j++)t.front(0,2.043+j*.106,-.059,w,.012,0x795439)
  }
  r.box(0,2.024,-.076,w+.047,.032,.094,cedar,M.PLANK)
 }
}
function leftDoor(q,l){
 const a=q.sub(doorX,doorZ)
 const w=1.143
 for(let s of [-1,1])a.box(w/2*s,1.375,0,.071,2.519,.186,black,M.METAL,15)
 a.box(0,2.425,-.018,w,.396,.165,black,M.METAL)
 const t=(x,y)=>a.p(x,y,.074)
 a.b.tri(t(-.531,2.234),t(.531,2.234),t(0,2.587),cream,M.MATTE)
 for(let i=0;i<3;i++)a.front(0,2.259+i*.104,.079,1.034-i*.293,.024,black)
 const d=a.sub(-.565,0,1.837).sub(.537,0)
 for(let x of [-.514,.514])d.box(x,1.179,0,.064,2.034,.063,tin,M.METAL,15)
 for(let y of [.276,2.145])d.box(0,y,0,1.031,y<1?.214:.103,.068,0xd5d5ca,M.METAL)
 glass(d,0,.997,.374,2.114,0,.419)
 if(!l)return
 for(let a of [d,d.sub(0,0,pi)]){
  a.box(0,1.067,.037,.984,.051,.037,tin,M.METAL)
  sign(a,0,1.635,.015,.574,.165,'ODORI',vermillion,'Serif',641,6)
  sign(a,0,1.516,.015,.547,.062,'Japanese Cuisine',cream,'Serif')
 }
 d.box(.368,1.174,.093,.061,.504,.054,tin,M.CHROME)
 for(let y of [.939,1.389])d.box(.423,y,.054,.12,.025,.145,black,M.METAL)
 d.box(0,1.058,-.112,.917,.055,.046,tin,M.CHROME)
}
export function restaurant(q,l,g){
 if(g){
  wall(g,q,4.796,doorZ,7.834,doorZ,.076)
  wall(g,q,7.809,doorZ,7.525,.223,.077)
  wall(g,q,8.917,doorZ,9.271,doorZ,.077)
  wall(g,q,9.132,doorZ,9.132,.063,.121)
  wall(g,q,divider,.014,13.674,.014,.091)
  return
 }
 leftDoor(q,l)
 const h=2.536
 baseWindow(q,l,6.317,2.943,doorZ,.421,h,black,0x986c48)
 baseWindow(q,l,10.176,1.906,.021,.58,h,black,0xb2845a)
 entry(q,11.716,.019,1.014,2.516,cream,l,'',false,2.229)
 baseWindow(q,l,12.96,1.344,.015,.58,h,black,0xb58563)
 panel(q,l,4.741,9.247,doorZ,2.545)
 panel(q,l,9.205,13.714,.029,h)
 q.box(9.111,1.541,-.388,.314,2.953,1.026,paint,M.PLANK,15)
 q.box(13.708,1.523,-.029,.206,3.028,.251,paint,M.PLANK,15)
 screen(q,l,6.325,doorZ,2.844)
 screen(q,l,10.18,.021,1.836)
 screen(q,l,12.961,.015,1.282)
 for(let i=0;i<6;i++)paper(q.sub(5.013+1.659*i,.593,0,2.584),l,i%2)
 if(!l)return
 lightbox(q,l,8.376,-.435)
 lightbox(q,l,9.511,.246)
 lightbox(q,l,10.912,.246)
 const t=q.sub(9.074,.006)
 for(let i=0;i<6;i++)t.box(.022-i*.011,.67,-i*.103,.161,1.019,.081,cedar,M.PLANK,15)
 t.box(-.052,1.231,-.313,.248,.137,.738,cedar,M.PLANK)
 t.sub(-.058,-.291,pi/2).front(0,1.584,.077,.794,.536,0x987954)
 sign(t.sub(-.058,-.291,pi/2),0,1.637,.085,.731,.172,'ODORI',vermillion,'Serif',664)
 t.box(-.257,.349,-.207,.308,.364,.563,cocoa,M.PLANK)
 bush(t,-.246,.492,-.216,.203,.534,0x416331,rng(237),1)
 sign(q,6.307,2.393,doorZ+.021,.448,.142,'2111',cream,'Sans',647,3)
 sign(q,6.314,2.266,doorZ+.021,.328,.086,'2107',cream,'Sans',656)
 sign(q,10.141,2.386,.042,.523,.136,'2111',cream,'Sans',647,3)
 sign(q,10.143,2.159,.042,1.722,.146,'PARKING in the rear',vermillion,'Narrow',734)
 neon(q,l,10.116,1.946,.068,.723,.226,'OPEN',cream,'#c9b99e',true)
 for(let [x,z,w]of [[6.347,doorZ,2.811],[10.176,.021,1.82],[12.957,.015,1.251]]){
  q.front(x,.844,z+.027,w,.433,cream,M.SIGN,plates(1))
  q.box(x,1.108,z+.035,w,.083,.039,tin,M.METAL)
  if(x<11){
   const m=q.sub(x+(x<8?.562:-.09),z+.032)
   for(let a of [m,m.sub(0,-.01,pi)])
    a.front(0,1.546,0,.93,.542,0xffffff,M.SIGN,plates(0))
   for(let i of [-1,1])m.box(i*.356,1.922,-.004,.008,.214,.014,tin,M.METAL)
   m.box(0,1.825,-.005,.944,.024,.027,tin,M.METAL)
  }
 }
 q.front(11.716,1.232,.058,.877,1.631,cream,M.SIGN,plates(2))
 sign(q,11.733,2.351,.073,.837,.166,'ODORI',vermillion,'Serif',736)
}
