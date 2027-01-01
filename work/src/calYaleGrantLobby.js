// The office lobby is visible through the paired glass doors and the
// rear court. The office suites and secured entry remain behind glass.
import {pi,M} from './palette.js'
import {entry} from './display.js'
import {sign} from './atlas.js'
import {station,panels,bench,planter} from './calYaleDesk.js'
import {facade,rear,northFace,southFace,strip,trim,shade,
 snow,bronze,limestone,teak,pale,daylight} from './calYaleGrantCurtain.js'
import {storefront,cycad,podium,bankFront} from './calYaleGrantBank.js'
import {solids} from './calAshPlan.js'

export const glassLine=-225.785,entryCenter=172.864,rearLine=-254.431
const lobbyMin=168.534,lobbyMax=177.197,oak=0xaa7651
function vestibule(q,l){
 const w=q.len/2
 for(let s of [-1,1]){
  const p=q.sub((1.278+w)/2*s,.01)
  p.len=w-1.25
  storefront(p,l,2,podium,3.239,.117)
 }
 entry(q,0,.052,2.478,3.217,bronze,l,'',true,2.921,podium,true)
 if(!l)return
 for(let i=0;i<12;i++){
  const x=.335*(i-5.5)
  q.front(x,1.534,.173,.236,.031,snow,M.MATTE)
 }
 q.box(-1.544,1.729,.118,.171,.338,.134,bronze,M.METAL)
 q.front(-1.546,1.821,.192,.121,.03,0x9edab2,M.GLOW)
}
function lobby(f,l){
 const q=facade(f,glassLine,lobbyMin,lobbyMax),w=lobbyMax-lobbyMin
 vestibule(q,l)
 vestibule(rear(f,rearLine,lobbyMin,lobbyMax),l)
 for(let z of [lobbyMin,lobbyMax]){
  const s=z===lobbyMin?1:-1,p=f.sub((glassLine+rearLine)*.5,z,s===1?0:pi)
  p.box(0,1.842,-.089,28.744,2.914,.259,limestone,M.TRAVERTINE,15)
  if(!l)continue
  for(let i=0;i<3;i++){
   const x=(i-1)*3.533
   p.box(x,1.81,.118,3.332,2.673,.112,teak,M.PLANK,31)
   p.box(x,1.842,.231,1.417,2.271,.155,bronze,M.METAL,31)
   for(let a of [-1,1])p.box(x+a*.334,1.798,.322,.662,2.154,.076,0xa19887,M.METAL,33)
  }
  p.box(8.728,1.831,.063,5.004,2.57,.109,oak,M.PLANK,29)
  for(let i=0;i<21;i++)p.box(6.337+i*.238,1.834,.137,.041,2.534,.096,teak,M.PLANK,13)
  p.box(-8.424,1.476,1.139,4.672,.141,.864,pale,M.STONE,63)
  p.box(-8.397,1.008,1.123,4.453,.985,.802,teak,M.PLANK,15)
  if(l===2)for(let x of [-9.406,-7.867]){
   p.box(x,1.651,1.028,.12,.246,.145,bronze,M.METAL)
   p.box(x,1.859,1.06,.612,.377,.061,0x3c444b,M.METAL)
  }
 }
 f.box(-240.101,.412,entryCenter,28.936,.219,w,0xcabea7,M.TERRAZZO,16)
 f.box(-240.108,3.219,entryCenter,28.903,.153,w-.023,0xf2ecdc,M.STUCCO,32)
 const canopy=f.sub(-217.802,entryCenter,-pi/2)
 canopy.box(0,3.636,-.005,1.641,.574,.216,0x343137,M.METAL,61)
 sign(canopy,0,3.642,.139,1.014,.374,'2600',snow,'Sans',698,4,true,true)
 if(!l)return
 for(let z of [169.956,172.813,175.26,179.353,182.246,184.674])
  strip(f.sub(-219.907,z,pi/2),l,0,3.221,0,2.007)
 for(let u of [-222.854,-222.196])f.box(u,3.18,entryCenter,.212,.069,8.517,0x9c734a,M.PLANK,47)
 for(let u of [-227.173,-231.238,-236.218,-242.472,-248.221,-252.897])
  panels(f,l,u,entryCenter,2.541,1,3.069)
 for(let [u,z,a] of [[-228.139,169.438,0],[-231.325,169.438,0],[-249.903,176.419,pi],[-252.11,176.434,pi]]){
  bench(f.sub(u,z,a,podium-.16),l,0x625a52)
  planter(f.sub(u+1.242,z,a,podium-.16),l,snow)
 }
}
function office(q,l,n,d,y=podium,c=0x809499){
 const w=q.len
 // The bank podium is above the hardscape, especially on the south.
 // Close the opaque edge between the lobby floor and the outside grade.
 q.box(0,y*.49,-.114,w+.027,y,.313,0xb6aa96,M.TRAVERTINE,15)
 storefront(q,l,n,y,3.225,.411)
 q.front(0,1.802,-d,w+.208,3.035,c,M.MATTE)
 for(let a of [-1,1])q.sub(w*a*.5,-d*.498,a*pi/2).front(0,1.888,0,d+.114,2.953,0xbab2a0,M.STUCCO)
 if(!l)return
 q.box(0,y-.048,-d*.5,w-.051,.096,d-.089,0xad9c81,M.FABRIC,16)
 q.box(0,3.247+q.u*.007,-d*.5,w-.09,.192,d-.117,0xd5cec2,M.STUCCO,32)
 const a=Math.max(1,Math.floor(n*.442))
 for(let i=0;i<a;i++){
  const x=((i+.5)/a-.5)*w
  station(q.sub(x,-d*.522,.20*Math.sin(x),y-.161),l===2?1:0,1.665,bronze,oak)
  q.front(x,1.781,-d+.168,1.689,1.379,0xe3daca,M.MATTE)
  q.front(x,1.779,-d+.179,1.462,1.114,i%2?0x847665:0x6f7770,M.MATTE)
 }
 panels(q,l,0,-d*.671,w/a,a,3.046)
 for(let j=0;j<n;j++)if(j%4===2){
  const x=((j+.5)/n-.5)*w
  q.front(x,2.435,-.221,w/n-.047,1.549,0xb1b2ac,M.FABRIC)
  q.box(x,1.669,-.218,w/n-.033,.043,.027,0x676969,M.METAL)
 }
}
function southern(f,l){
 office(facade(f,-220.347,177.258,185.192),l,5,4.476)
 office(facade(f,-222.264,185.156,196.185),l,7,4.271,podium+.008)
 office(southFace(f,196.208,-234.824,-222.292),l,7,4.321,podium+.018)
 office(southFace(f,196.756,-254.128,-235.322),l,12,3.756,.237)
 shade(facade(f,-222.272,185.197,196.104),l,3.681,7)
 f.box(-221.291,1.82,185.197,2.345,2.886,.773,limestone,M.TRAVERTINE,15)
 for(let z of [177.448,185.173,190.122,194.714]){
  const x=z<185?-220.188:-222.109
  f.box(x,1.765,z,.74,3.053,.694,limestone,M.TRAVERTINE,15)
 }
 if(l)for(let x of [-253.337,-236.265]){
  const p=f.sub(x,197.259)
  p.box(0,4.092,0,.306,.287,.216,bronze,M.METAL)
  p.front(0,4.087,.115,.227,.154,daylight,M.GLOW)
 }
}
function west(f,l){
 office(rear(f,-254.038,147.803,163.503),l,10,4.094,.292)
 office(rear(f,-253.473,177.151,196.224),l,11,4.619,.21)
 trim(rear(f,-254.589,163.402,168.541),l,.139,3.251,1.799,limestone)
 trim(northFace(f,147.76,-254.132,-232.953),l,.097,3.312,1.194,limestone)
 const p=f.sub(-234.907,147.726,pi)
 p.box(0,1.369,0,1.13,2.456,.119,0xd3cdc0,M.METAL,61)
 for(let v of [177.483,182.499,187.039,191.615,195.855])
  f.box(-254.292,1.697,v,1.811,3.154,.671,limestone,M.TRAVERTINE,15)
 if(!l)return
 p.box(.35,1.237,.103,.204,.059,.106,bronze,M.METAL,61)
 for(let i=0;i<28;i++)p.front(1.638,1.498+i*.033,.024,1.711,.019,bronze,M.METAL)
}
const redPots=[179.154,180.679,183.864,185.38,188.536,190.051,193.082,194.621]
export function offices(f,l,g){
 if(g){
  solids(g,f,[
   [rearLine,glassLine,lobbyMin,lobbyMax],[glassLine,bankFront,lobbyMin-.137,lobbyMin+.062],
   [glassLine,-220.178,lobbyMax-.075,lobbyMax+.206],[-254.177,-232.977,147.683,168.825],
   [-233.024,glassLine,148.217,168.618],[-254.526,-253.691,163.174,169.208],
   [-254.558,-220.317,177.125,185.31],[-254.934,-222.172,185.161,196.249],
   [-255.403,-234.248,196.177,197.503]
  ])
  for(let v of redPots)g.rect(f,-254.421,v,.893,.896,.067)
 }else{
  lobby(f,l)
  southern(f,l)
  west(f,l)
  trim(southFace(f,lobbyMin,glassLine,bankFront),l,.292,3.261,.138,limestone)
  trim(northFace(f,lobbyMax,glassLine,-220.343),l,.287,3.254,.183,limestone)
  for(let v of redPots)cycad(f.sub(-254.421,v,0,.178),l,v*184,.741)
 }
}
