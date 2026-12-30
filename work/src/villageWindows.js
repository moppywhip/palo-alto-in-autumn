// Display and entry bays on the covered walk. The gallery beam and the
// little perpendicular tenant signs are separate, as they are on site.
import {Frame} from './mesh.js'
import {M,pi,min,max,round,tint,blend,hex,clamp} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {sportsFront} from './villageCards.js'
import {rowanFront,rowanLogo} from './villageRowan.js'
import {briggsFront} from './villageBags.js'
import {parcelFront,parcelHeader} from './villageParcel.js'
import {bookBeam,booksFront} from './villageBooks.js'
import {coreType,clubType} from './studioPrint.js'
import {yogaFront} from './villageYoga.js'
import {lagreeFront} from './villageLagree.js'
import {roadsideFront} from './villageRoadside.js'
import {chaseFront,bankMark} from './villageBank.js'
import {kohlerFront} from './villageBath.js'
import {surFront} from './villageKitchen.js'
import {paperMark} from './paperArt.js'
import {paperFront} from './villagePaper.js'
import {framesFront} from './villageFrames.js'
import {pokeFront,pokeBeam} from './villagePoke.js'
import {cookieBeam,cookieFront} from './villageCookie.js'
import {rowFront} from './greenRow.js'
import {entry,glazing} from './display.js'
import {arcadeGrade} from './villagePlan.js'
import {units,faces} from './villageDirectory.js'
import {runs} from './villageRoofs.js'
import {pharmacyFront} from './villagePharmacy.js'
import {boxFront} from './asianBox.js'
import {stanfordFront} from './villageStanford.js'
import {jambaFront,jambaBeam} from './villageJamba.js'
import {stanfordShop,jamba,asianBox} from './villageCorners.js'
import {arrangeGoods} from './villageGoods.js'
import {coastalFront} from './villageCoastalWalk.js'
import {cornerSuites,coastalLights} from './villageCoastalPlan.js'
import {valleySuites,valleyLights} from './villageValleyPlan.js'
import {valleyFront} from './villageValleyWalk.js'

const paper=0xf4eddf,walnut=0x71533c,copper=0xc3a167,black=0x2a241e,ash=0xa09a86
function tenantArt(v,hanging){
 if(v.scene==='gift')return paperMark()
 if(v.scene==='bank')return bankMark()
 if(v.scene==='yoga')return coreType(true)
 if(v.scene==='lagree')return clubType()
 if(v.scene==='glam')return rowanLogo()
 if(v.scene==='parcel')return parcelHeader()
 let {text,face,sp,sub,ink,field,scene}=v
 const [font,weight]=faces[face],script=face==='W'
 const w=hanging?248:round(clamp(text.length*27+37,172,412)),h=hanging?64:54
 return pic('town-'+(hanging?'inside':'outside')+'-'+text,w,h,(c,w,h)=>{
  const col=hex(ink)
  c.fillStyle=hex(field);c.fillRect(0,0,w,h)
  if(hanging){
   c.strokeStyle=col;c.lineWidth=2;c.strokeRect(3,3,w-6,h-6)
  }
  let x=w/2,dy=sub&&hanging,fit=hanging?.858:.951
  if(scene==='douce'||scene==='cvs'){
   if(scene==='douce'){
    c.save();c.translate(w*.112,h*.49);c.fillStyle=col
    c.beginPath();c.moveTo(0,-19);c.bezierCurveTo(-14,-5,0,-4,0,18);c.bezierCurveTo(0,-4,14,-5,0,-19);c.fill()
    for(let j=0;j<2;j++){
     c.beginPath();c.moveTo(-3,8);c.bezierCurveTo(-22,-36,-29,17,-12,5);c.bezierCurveTo(-15,-7,-6,5,-3,8);c.fill()
     c.scale(-1,1)
    }
    c.fillRect(-8,6,16,3);c.restore()
   }else{
    textFit(c,'♥',w*.118,h*.519,h*.628,h*.659,'Sans',690,col,0)
   }
   x=w*.568;fit-=.155
  }
  textFit(c,text,x,h*(dy?.412:.496),w*fit,h*(dy?.547:script?.835:.759),font,weight,col,sp)
  if(dy)textFit(c,sub,x,h*.797,w*.747,h*.179,'Sans',660,col,7)
 })
}
function fascia(f,v,l){
 if(!v.text||v.scene==='forthcoming')return
 let {text,w,d,run,entry:t,unit}=v
 const z=d+.193,h=runs[run][5]-arcadeGrade-.284
 const width=min(w-.933,clamp(text.length*.162+.414,1.236,3.556)),x=clamp((t||0)*w*.51,-w/2+width/2+.121,w/2-width/2-.69)
 let signY=h-.151
 if(v.scene==='juice')return jambaBeam(f,v,l,signY)
 if(v.scene==='books')return bookBeam(f,v,l,signY)
 if(v.scene==='cookie')return cookieBeam(f,v,l,signY)
 if(v.scene==='poke')return pokeBeam(f,v,l,signY)
 f.box(x,signY,z,width+.059,.328,.082,0x533b2e,M.PLANK)
 f.front(x,signY,z+.042,width,.286,0xffffff,M.SIGN,tenantArt(v,false))
 if(!l)return
 if(unit){
  let a=x+width*.5+.294
  f.box(a,signY,z-.019,.376,.291,.092,0x71553e,M.PLANK)
  sign(f,a,signY,z+.029,.311,.249,unit,0xffefb4,'Fraunces',500,2)
 }
 if(l===2){
  for(let s of [-1,1]){
   f.box(x,signY+s*.145,z+.041,width+.021,.012,.021,copper,M.METAL)
   f.disk(x+s*(width*.5-.025),signY,z+.048,.011,.011,copper,M.METAL,6)
   if(width>2.03){
    let c=x+s*width*.336
    f.box(c,signY+.141,z+.058,.024,.053,.132,black,M.METAL)
    f.pipe([c,signY+.167,z+.109],[c,signY+.152,z+.266],.014,black,M.METAL,.014,5)
    f.pole(c,z+.259,signY+.095,.072,.057,black,M.METAL,.032,7)
    f.pole(c,z+.259,signY+.091,.009,.038,0xffebb8,M.GLOW,.044,7)
   }
  }
 }
 if(t===null)return
 // Suspended between the joists, clear of heads. Both faces are legible
 // from under the gallery, even when there is a car parked outside.
 let a=clamp(t*w+(t<0?1:-1)*1.258,-w/2+.838,w/2-.838)
 let blade=f.sub(a,.848,pi/2),cy=2.341,bw=1.083,bh=.276
 for(let side of [-1,1]){
  blade.pole(side*.393,0,cy+.131,.295,.011,black,M.METAL,.012,5)
  let q=blade.sub(0,0,side<0?pi:0)
  q.front(0,cy,.038,bw,bh,0xffffff,M.SIGN,tenantArt(v,true))
 }
 blade.box(0,cy,0,bw+.021,bh+.019,.072,black,M.METAL)
 f.box(a,cy+.398,.578,.088,.077,1.269,walnut,M.PLANK)
}
// One unlabeled bay in the leasing map and one signed future tenant.
// Give both papered doors. Neither receives live shop stock or lights.
function wrap(f,v,x,w,l,door=false){
 const named=v.scene==='forthcoming',h=door?1.978:2.253
 const field=named?0x302d2c:0xc8b69d
 f.front(x,.144+h/2,-.051,w,h,field,M.FABRIC)
 if(!l)return
 if(named){
  sign(f,x,1.434,-.044,w*.844,.203,v.text,paper,'Sans',760,8)
  sign(f,x,1.175,-.042,w*.678,.093,v.sub,0xea9596,'Sans',600,14)
  for(let d of [-1,1])f.front(x,1.328+d*.428,-.048,w*.583,.011,0xe4d8c7)
 }else{
  const n=max(2,round(w/.404))
  for(let j=0;j<n;j++){
   const u=x+w*((j+.5)/n-.5)
   f.front(u,.141+h*.5,-.043,w/n-.006,h-.015,tint(field,.968+(j*5%3)*.032),M.FABRIC)
   if(l===2)for(let y of [.262,h-.026])f.front(u+.014,y,-.036,.116,.041,0xd3c4ac,M.FABRIC)
  }
 }
}
function display(f,v,a,b,l){
 let w=b-a,x=(a+b)*.5
 if(w<.101)return
 const {scene,trim,field}=v
 const wood=['books','douce','home','linen','boba','stripe','swiss'].includes(scene)
 const N=max(1,round(w/(wood?1.355:1.964))),bottom=wood?.336:.153
 const high=scene==='hair'||scene==='spa'||scene==='gym'
 const base=high?.629:bottom
 f.box(x,base/2,0,w,base,.162,trim,wood?M.PLANK:M.METAL,31)
 f.box(x,base,.029,w,.052,.185,tint(trim,1.165),M.METAL)
 glazing(f,x,w-.037,base,2.414,N,trim,l,.018,wood?1.977:0,wood?.073:.049,.337)
 if(!l)return
 if(wood&&l===2)for(let i=0;i<N;i++){
  let c=x+((i+.5)/N-.5)*w,s=w/N
  f.box(c,base*.505,.086,s-.116,base-.087,.025,tint(trim,.741),M.PLANK,31)
  f.box(c,base*.505,.102,s-.199,base-.144,.022,tint(trim,1.057),M.PLANK,31)
  f.box(c,2.225,.032,.037,.406,.088,trim,M.PLANK,31)
 }
 if(scene==='unlisted'||scene==='forthcoming')wrap(f,v,x,w,l)
 else if(high||scene==='yoga'){
  const shade=blend(field,paper,.654),h=1.511
  f.front(x,h*.5+.062,-.031,w-.042,h,shade,M.FABRIC)
  if(l===2)for(let j=0;j<12;j++)f.front(x,h*j/12+.12,-.025,w-.058,.008,tint(shade,.841))
 }
 if(scene==='books'||scene==='boba'||scene==='douce'){
  if(w>1.157){
   const q=f.sub(x,0),t=min(w/N*.803,1.239)
   sign(q,0,1.567,.031,t,.231,v.text,paper,...faces[v.face],v.sp)
   if(v.sub)sign(q,0,1.369,.033,t*.691,.085,v.sub,paper,'Sans',660,5)
  }
 }
}
function shop(b,v,l){
 const {q,w,trim,entry:t,scene,unit}=v
 const f=new Frame(b,q.x,q.z,q.a,arcadeGrade)
 if(scene==='taco'||scene==='cake'||scene==='howie'){
  valleyFront(f,v,l)
  return arrangeGoods(f,v,l)
 }
 if(scene==='peet'||scene==='eyes'||scene==='huhu'){
  coastalFront(f,v,l)
  return arrangeGoods(f,v,l)
 }
 if(scene==='wild'||scene==='bagel'||scene==='bread')return arrangeGoods(f,v,l)
 if(scene==='gotts'){
  roadsideFront(b,l)
  return arrangeGoods(f,v,l)
 }
 // A low strip hides the joint between the two roof heights, and the top
 // of the frames sits inside it. Larger timber posts separate lease lines.
 f.box(0,2.67,-.061,w-.009,.522,.346,trim,M.PLANK,15)
 f.box(0,2.437,.076,w,.086,.136,tint(trim,1.091),M.PLANK)
 for(let s of [-1,1]){
  f.box((w*.5-.048)*s,1.303,0,v.run===14?.094:.107,2.606,.253,0x846d59,M.PLANK,31)
  if(l)f.box((w*.5-.086)*s,1.096,.097,.037,2.183,.101,trim,M.PLANK)
 }
 if(scene==='box'||scene==='cvs'){
  if(scene==='box')boxFront(f,l)
  else pharmacyFront(f,v,l)
  return arrangeGoods(f,v,l)
 }
 fascia(f,v,l)
 if(v.text==='GreenRow')rowFront(f,v,l)
 else if(scene==='juice')jambaFront(f,v,l)
 else if(scene==='stanford')stanfordFront(f,v,l)
 else if(scene==='cookie')cookieFront(f,v,l)
 else if(scene==='poke')pokeFront(f,v,l)
 else if(scene==='cards')sportsFront(f,v,l)
 else if(scene==='glam')rowanFront(f,v,l)
 else if(scene==='bag')briggsFront(f,v,l)
 else if(scene==='parcel')parcelFront(f,v,l)
 else if(scene==='books')booksFront(f,v,l)
 else if(scene==='yoga')yogaFront(f,v,l)
 else if(scene==='lagree')lagreeFront(f,v,l)
 else if(scene==='bank')chaseFront(f,v,l)
 else if(scene==='bath')kohlerFront(f,v,l)
 else if(scene==='kitchen')surFront(f,v,l)
 else if(scene==='gift')paperFront(f,v,l)
 else if(scene==='frame')framesFront(f,v,l)
 else if(t==null)display(f,v,-w/2+.091,w/2-.091,l)
 else{
  let x=t*w,wide=w>6.82||scene==='boba'
  let door=wide?1.869:1.067,r=door/2+.097
  let inset=scene==='douce'||scene==='books'?.426:wide?.308:.228
  display(f,v,-w*.5+.092,x-r,l)
  display(f,v,x+r,w*.5-.092,l)
  for(let s of [-1,1]){
   let a=x+s*(r-.046)
   f.box(a,1.21,-inset/2,.09,2.42,inset+.214,trim,M.PLANK)
   f.box(a,1.22,.098,.139,2.441,.109,tint(trim,1.087),M.PLANK,31)
  }
  f.box(x,2.426,-inset*.5,door+.206,.092,inset+.224,trim,M.METAL)
  f.box(x,.009,-inset*.517,door+.121,.026,inset+.34,ash,M.STONE)
  entry(f,x,-inset,door,2.417,trim,l,unit,wide,2.107,.025,true)
  if(scene==='unlisted'||scene==='forthcoming')wrap(f.sub(0,-inset),v,x,door-.047,l,true)
  else if(l===2){
   f.box(x,.016,.344,door+.013,.025,.641,0x483a2b,M.FABRIC,31)
   const dx=x+(wide?-.456:0)
   // Small vinyl wordmarks, suite numbers and posted door notices.
   const a=v.scene.charCodeAt(0)+v.run
   if(a%3===0)sign(f,dx,1.691,-inset+.053,.629,.118,v.text,paper,...faces[v.face],v.sp)
   if(a%4===1)sign(f,dx,1.864,-inset+.054,.218,.125,v.unit,paper,'Sans',700,6)
   if(a%5<3){
    f.box(dx,1.192,-inset+.04,.18,.233,.004,0xf2eee3,M.MATTE,31)
    f.front(dx,1.28,-inset+.043,.097,.013,trim)
    for(let h=0;h<6;h++)f.front(dx,1.241-.024*h,-inset+.044,.11+.033*(h%3===1),.004,0x80746c)
   }
  }
 }
 arrangeGoods(f,v,l)
}
const roomsByName=new Map([...cornerSuites,...valleySuites].map(s=>[s.name,s]))
const lighting=new Map([...coastalLights,...valleyLights].map(t=>[t.name,t.lights]))
export function villageWindows(world,insert){
 for(let v of units){
  const room=roomsByName.get(v.text)
  if(room){
   if(v.entry===null)continue
   const p=v.q.sub(0,-room.depth*.5)
   insert(p.x,p.z,shop,v,Math.hypot(v.w*.5,room.depth*.5)+4.019)
   for(const [x,,z,r,k] of lighting.get(v.text))world.light.add(x,z,r,k)
   continue
  }
  // Each corner restaurant uses one room across both elevations.
  if(v.scene==='bagel'||v.scene==='bread'){
   const p=v.q.sub(0,-5.305)
   insert(p.x,p.z,shop,v,18.1)
   for(let z of [-1.819,-5.269]){
    const p=v.q.sub(0,z)
    world.light.add(p.x,p.z,4.629,.436)
   }
   continue
  }
  if(v.scene==='box'){
   const p=v.q.sub(0,-asianBox.depth*.5)
   insert(p.x,p.z,shop,v,16)
   for(const [x,d,k] of [[0,1.397,.399],[0,3.52,.376],[-1.153,5.581,.559],[1.153,5.581,.544],[.11,8.209,.72],[.422,10.637,.63]]){
    const t=v.q.sub(x,-d)
    world.light.add(t.x,t.z,3.141,k)
   }
   continue
  }
  if(v.scene==='juice'){
   const p=v.q.sub(0,-jamba.depth/2)
   insert(p.x,p.z,shop,v,15)
   for(const d of [1.638,4.494,7.417,9.678]){
    const r=v.q.sub(-.158,-d)
    world.light.add(r.x,r.z,3.42,.571)
   }
   continue
  }
  if(v.scene==='stanford'){
   const p=v.q.sub(0,-stanfordShop.depth/2)
   insert(p.x,p.z,shop,v,19)
   for(let d of [1.494,4.339,7.75,11.155,14.344])for(let s of [-1,1]){
    const r=v.q.sub(s*2.212,-d)
    world.light.add(r.x,r.z,3.692,.52)
   }
   continue
  }
  if(v.scene==='wild'){
   if(v.run===14)continue
   const p=v.q.sub(0,-7.8)
   insert(p.x,p.z,shop,v,25)
   for(let i=0;i<4;i++)for(let z of [-5.83,-13.694]){
    let [x,,Z]=v.q.p(3.651*i-5.106,0,z)
    world.light.add(x,Z,4.771,.437)
   }
   continue
  }
  if(v.scene==='gotts'){
   if(v.run===5)continue
   insert(v.q.x,v.q.z,shop,v,25)
   for(let i=-3;i<=2;i++){
    let [x,,z]=v.q.p(4.227*i,0,-5.863)
    world.light.add(x,z,4.426,.517)
   }
  }else insert(v.q.x,v.q.z,shop,v,v.w*.5+4)
  if(!v.text||v.scene==='forthcoming')continue
  let [x,,z]=v.q.p(0,0,-.886)
  world.light.add(x,z,min(6,v.w*.451+1.43),.645)
 }
}
