import {M,pi,TAU,sin,cos} from './palette.js'
import {sign} from './atlas.js'
import {glazing,tracklights} from './display.js'
import {emblem} from './laneDetails.js'
import {qualia as t,gallerySplit,secondOpening,qualiaTracks} from './cardinalHamiltonPlan.js'
import {shell235,streetDoor,deskItems} from './cardinalInteriors.js'
import {artwork} from './cardinalArt.js'
import {cushion} from './upholstery.js'

const base=0xfaf9f4,ink=0x38322c,aged=0x564032,bronze=0x776248

export function galleryFront(b,l){
 let f=t.frame(b)
 const logo=emblem('qualia-229',289,101,[['QUALIA',144,29,187,52,'Sans',450,1],['CONTEMPORARY ART',144,78,275,22,'Sans',441,0]])
 streetDoor(t,l,b,'',aged,.736)
 for(let s of [-1,1]){
  let w=(t.width-t.opening-.285)*.5,x=s*(t.half-w*.5)
  const q=f.sub(x,-.089)
  glazing(q,0,w,.377,3.123,1,aged,l,0,0,.052,.294)
  q.box(0,.177,0,w,.38,.154,0xddd4ca,M.STONE)
  q.box(0,.383,.01,w,.061,.155,ink,M.METAL)
  q.box(0,.423,-.431,w,.067,.871,base,M.STONE)
  q.box(0,.203,-.82,w,.433,.147,base,M.MATTE)
  q.box(0,2.698,-.089,w-.036,.796,.021,s>0?0x8f9990:0x9ca091,M.FABRIC)
  q.box(0,2.303,-.08,w,.033,.024,bronze,M.METAL)
  if(s<0){
   sign(q,0,1.667,.023,1.485,.52,logo,0xeaf3f4)
   sign(q,w*.5-.248,2.921,.035,.372,.161,'229',base,'Sans',500,5)
  }
 }
}

function hanging(q,x,y,w,h,k,l){artwork(q,l,x,y,w,h,k,true)}
function hall(f,l){
 for(let s of [-1,1]){
  let q=f.sub(2.405*s,-gallerySplit)
  q.box(0,2.093,0,2.853,4.255,.194,base,M.MATTE)
  f.box(2.807*s,2.131,-secondOpening,2.141,4.292,.176,0xf6f5ec,M.MATTE)
  f.box(2.423*s,.067,-gallerySplit,2.855,.136,.243,base,M.PLANK)
  if(!l)continue
  let v=q.sub(0,.101)
  if(s<0)for(let i=0;i<3;i++)hanging(v,(i-1)*.729,1.674,.636,1.663,i,l)
  else hanging(v,.027,1.631,1.911,1.178,16,l)
  let pair=q.sub(0,-.101,pi)
  for(let j of [-1,1])hanging(pair,.582*j,1.619,.866,.939,18+(j+1)/2+(s+1),l)
  const r=f.sub(2.834*s,-secondOpening+.104)
  hanging(r,0,1.594,1.186,1.461,s>0?22:23,l)
 }
 f.box(0,3.645,-gallerySplit,7.668,1.355,.189,base,M.MATTE)
 f.box(0,3.686,-secondOpening,7.668,1.326,.181,base,M.MATTE)
 // Flanking wall sweeps of tightly hung monochrome prints.
 const east=f.sub(t.half-.027,0,pi/2),west=f.sub(-t.half+.027,0,-pi/2)
 for(let j=0;j<6;j++)hanging(east,-2.426-.542*(j%3),1.384+.649*Math.floor(j/3),.392,.49,3+j,l)
 hanging(east,-5.544,1.663,.917,1.209,10,l)
 hanging(east,-7.619,1.681,1.254,1.782,24,l)
 hanging(west,6.955,1.65,1.573,1.222,25,l)
 hanging(west,4.232,1.992,1.26,.877,26,l)
 for(let v of [-1,1]){
  const q=v<0?east:west
  for(let [i,d]of [11.295,13.597,15.923].entries())hanging(q,d*v,1.633,i===1?1.585:1.303,i===1?1.114:1.02,27+i+(v+1)*1.5,l)
 }
 for(let k=-1;k<=1;k++)hanging(f.sub(0,-t.depth+.022),k*2.203,1.631,1.581,1.471,k+34,l)
 hanging(east,-19.716,1.659,2.065,1.251,17,l)
 if(l)sign(west,1.847,1.691,.015,1.426,.211,'QUALIA',ink,'Sans',410,11)
 for(let d of [gallerySplit,secondOpening])f.box(0,2.945,-d,1.962,.061,.207,base,M.PLANK)
}
// Two folded ribbon forms share a plinth. A bent sheet has thickness on
// its outside edge even where a visitor looks down the mouth of the fold.
function sculpture(f,l){
 const n=l===2?67:23
 for(let s of [-1,1]){
  const q=f.sub(0,s*.439,0,.988)
  const p=(j,r,h)=>{
   const t=TAU*j/n,b=.268+.082*sin(t*3)
   return q.p((b+r)*cos(t),.38+b*sin(t)+.163*h+.052*cos(t*2),(b+r)*sin(t*2)-.068*h)
  }
  for(let j=0;j<n;j++){
   for(let d of [-1,1]){
    let z=.007*d,c=s<0?0x755030:0x414142
    q.b.quad(p(j,z,-1),p(j+1,z,-1),p(j+1,z,1),p(j,z,1),c,M.METAL)
    q.b.quad(p(j,-z,d),p(j+1,-z,d),p(j+1,z,d),p(j,z,d),0xac8661,M.METAL)
   }
  }
 }
}
export function gallery(b,l){
 const f=t.frame(b)
 shell235(f,t,l,0xf8f7f4,0xe6c8a1,M.MAPLE,base)
 galleryFront(b,l)
 hall(f,l)
 const desk=f.sub(-1.962,-4.22,-pi/2)
 desk.box(0,.487,0,2.121,.968,.733,0xf4f2ed,M.MATTE)
 desk.box(0,.976,.001,2.231,.059,.789,0xd2ba99,M.MAPLE)
 deskItems(desk.sub(0,0,pi),l,1.007,0x4c554a)
 const stand=f.sub(1.06,-13.705)
 stand.box(0,.477,0,.712,.958,1.854,0xfbf9f4,M.MATTE)
 stand.box(0,.962,0,.735,.049,1.887,base,M.MATTE)
 sculpture(stand,l)
 f.box(-2.913,.181,-19.803,1.341,.344,2.134,ink,M.PLANK)
 cushion(f,l,-2.914,.382,-19.801,1.364,.169,2.148,0xa58f73)
 if(l){
  for(let d of qualiaTracks){
   tracklights(f,0,-d,3.784,6.097,5,l,base)
   for(let s of [-1,1])f.pole(s*2.537,-d,3.783,.549,.012,0xc5c2b1,M.METAL)
  }
  for(let s of [-1,1])for(let d of [5.146,13.431,19.711]){
   const q=f.sub(s*2.967,-d,-s*pi/2)
   tracklights(q,0,0,4.174,d>18?3.614:6.576,5,l,0xf7f2e9)
  }
 }
}
