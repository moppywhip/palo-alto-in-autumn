// Fixed bookcases are broken at window sills. Keep the clear gap
// below each gridded casement. The east arm has three freestanding
// double stacks with a cross aisle at both ends.
import {pi,M} from './palette.js'
import {sign} from './atlas.js'
import {displayBook,jacketCount} from './bellsBindings.js'
import {caseFront,walnut,birch} from './calWellesleyLibraryBindings.js'
import {across,half,floor,north,south} from './calWellesleyLibraryPlan.js'

const standard=2.091,low=.735
export const stacks=[5.663,7.161,8.636]
const tags=[['Biographies','History'],['Arts & Music','Science'],['Literature','World Travel']]
function shelf(p,l,g,w,h,n,m,seed,tag='',accent=false){
 if(g){
  g.rect(p,0,-.118,w+.038,.297,.018)
  return
 }
 if(!l){
  p.box(0,h*.5,-.122,w,h,.276,walnut,M.STAINED,31)
  return
 }
 caseFront(p,l,w,h,n,m,seed,{tag,accent})
}
function stacksWing(q,l,g){
 for(let [i,x]of stacks.entries()){
  const h=1.942
  for(let t of [-1,1]){
   const r=q.sub(x+t*.264,0,-pi*.5*t)
   shelf(r,l,g,2.677,h,3,6,61+i*4+t,tags[i][t<0?0:1])
   if(!g){
    const end=q.sub(x,t*1.378,t===1?0:pi)
    end.box(0,h*.503,-.009,.579,h*.998,.041,0x87552d,M.STAINED,31)
    if(!l)continue
    end.box(0,h-.256,.03,.415,.164,.027,0xeadbbc,M.MATTE)
    sign(end,0,h-.248,.048,.362,.089,['100 – 399','400 – 699','700 – 999'][i],0x432c20,'Narrow',700,3)
    sign(end,0,h-.449,.018,.408,.065,['People & places','Nature & science','Arts & letters'][i],0xfff3d1,'Serif',680,1)
   }
  }
 }
 for(let s of [-1,1]){
  const r=q.sub(7.017,s*(across-.299),s>0?pi:0)
  shelf(r,l,g,6.204,standard,7,6,s>0?221:371,s>0?'Mysteries':'Fiction',true)
 }
}
// Four central tables for new releases. Their low height preserves the
// long view from the arch to the Palladian lights and the stacks.
export const podiums=[[-1.227,-1.021],[.826,-1.021],[-1.227,.632],[.826,.632]]
function island(q,l,g,i){
 const h=1.029,c=i<2?0x83512f:0x8c5d3a
 if(g){
  g.rect(q,0,0,.969,.577,.021)
  return
 }
 if(!l){
  q.box(0,.497,0,.933,.997,.496,c,M.STAINED)
  return
 }
 for(let s of [-1,1])caseFront(q.sub(0,s*.261,s===1?0:pi),l,.879,h-.038,1,3,i*5+s+30)
 q.box(0,h-.021,0,.973,.061,.607,c,M.STAINED,31)
 for(let j=-1;j<=1;j++){
  const r=q.sub(.253*j,.047,i>1?.114*j:pi+.111*j,h+.014)
  r.box(0,.019,-.007,.123,.035,.118,0x4a382a,M.PLA)
  if(l===2)r.beam([0,.019,-.061],[0,.143,-.045],.082,.009,0x43443e,M.METAL)
  displayBook(r.sub(0,.028,0,.012),(i*7+j+8)%jacketCount,.174,.243,l)
 }
 if(i===0||i===3){
  const f=q.sub(0,i===0?-.298:.298,i===0?pi:0)
  f.box(0,.714,0,.415,.098,.042,0xf1e6c6,M.MATTE)
  sign(f,0,.713,.024,.386,.06,'NEW BOOKS',0x62412e,'Narrow',750,4)
 }
}
function endBays(q,l,g,young){
 const z=young?south-.302:north+.302,a=young?pi:0
 for(let [i,x]of [-2.423,0,2.423].entries()){
  const tall=i!==1
  shelf(q.sub(x,z,a),l,g,tall?1.031:3.624,tall?standard:low,
   tall?1:4,tall?6:2,(young?143:171)+i,
   !tall&&young?'Picture books':'',young&&tall)
 }
 for(let s of [-1,1]){
  const r=q.sub(s*(half-.311),young?6.228:-6.246,s*pi/2)
  for(let i of [-1,1]){
   if(young&&s===1&&i===-1)continue
   if(!young&&s===-1&&i===-1)continue
   shelf(r.sub(i*1.558,0),l,g,1.347,.773,2,2,177+s*41+i*7+(young?81:0))
  }
  if(young&&s===1)continue
  shelf(r,l,g,1.099,standard,1,6,176+(young?36:0)+s,
    young?'Comic books':s<0?'Newspapers':'Periodicals',true)
 }
}
// A continuous run of shallow, hand-reachable picture bins flanks
// the low oval service desk. Each rail has a front row facing outward.
function bins(q,l,g,s){
 const w=2.085
 if(g){
  g.rect(q,0,0,w,.449,.024)
  return
 }
 q.box(0,.361,.013,w,.717,.429,0xb99b74,M.STAINED,63)
 if(!l)return
 const r=q.sub(0,.243)
 for(let k=0;k<2;k++){
  const a=r.sub(0,0,0,k*.29+.142)
  a.box(0,0,.024,w-.018,.062,.181,birch,M.MAPLE,31)
  for(let i=-4;i<=4;i++){
   const t=i*.214,seed=(k*9+i+7+(s===1?3:0))%jacketCount
   displayBook(a.sub(t,.035,0,.018),seed,.177,.24,l,.101)
  }
  a.box(0,.113,.094,w,.031,.019,walnut,M.STAINED,63)
 }
 for(let i of [-1,1])q.box(i*w/2,.413,.039,.041,.737,.558,0x9a693f,M.STAINED,63)
}
export function libraryBooks(q,l,g){
 const a=q.sub(0,0,0,floor)
 endBays(a,l,g,false)
 endBays(a,l,g,true)
 stacksWing(a,l,g)
 for(let [i,[x,z]]of podiums.entries())island(a.sub(x,z),l,g,i)
 for(let s of [-1,1])bins(a.sub(s*2.04,4.362,-s*.632),l,g,s)
}
