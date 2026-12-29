// Common physical dimensions for accessories, partitions and drapes.
// All placements, cuts, displays and colorways are tenant data.
import {M,pi,sin,cos,TAU,rng,tint} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {milk,black,glow,chrome,brass,rail,boards} from './shopfront.js'
import {leafPot,portrait,ring} from './salon.js'
import {fitting,mirror,wardrobe,riser,boxRug,spots,fineRail,placard} from './fittings.js'
import {handbag,form,stack,folded,shoe,silk,suede} from './merch.js'
import {desk,rounded,casework,display,globe} from './retail.js'
import {shirtsOn} from './shirt.js'
import {bench} from './table.js'

export function shelf(p,l,w,d,h,tones,wood,trim,k=0){
 const n=Math.max(2,Math.round(w/.528)),r=rng(p.x*91+p.z),count=k===2?5:4
 const back=tint(wood,.909)
 casework(p,w,.348,d,wood,M.MAPLE,back)
 p.box(0,h*.471,-d*.441,w,h*.936,.049,back,M.MAPLE)
 for(let s of [-1,1])p.box((w-.051)*s*.5,h*.5,0,.052,h,d,trim,M.METAL)
 for(let j=0;j<=count;j++){
  let y=.369+j*(h-.424)/count
  p.box(0,y,0,w-.054,.043,d,wood,M.MAPLE,31)
  p.box(0,y,.499*d,w-.071,.019,.026,trim,M.METAL)
  if(j)p.box(0,y-.032,.346*d,w-.119,.023,.054,glow,M.GLOW)
  if(!l||j===count)continue
  for(let i=0;i<n;i++){
   const x=(i+.5-n*.5)*(w-.118)/n
   let t=p.sub(x,.026,r.b(-.143,.127),y+.022)
   let c=r.pick(tones)
   if(k===1||(k===0&&j===2&&i%3)){
    if(l===2)handbag(t,c,l,r.b(.938,1.17),(j+i)%3)
    else t.box(0,.144,0,.314,.276,.18,c,M.MATTE)
   }else if(k===2||j===0&&k!==3){
    if(l===2)for(let s of [-1,1])shoe(t.sub(s*.094,0,-.419),c,l,1.154,k!==3)
    else t.box(0,.059,0,.237,.113,.192,c,M.FABRIC)
   }else stack(t,c,l,r,l===2?3+(j%2):2)
  }
 }
}
export function runwayArt(p,l,w,h,ink,tones){
 if(!l)return
 p.box(0,h*.5,0,w,h,.072,ink,M.METAL)
 const n=Math.max(1,Math.round(w/(h*.687))),len=w/n
 for(let i=0;i<n;i++){
  const q=p.sub(len*(i+.5-n*.5),.069)
  q.front(0,h*.5,.003,len-.041,h-.063,0xffede0,M.POSTER,portrait((i+tones)%5))
  if(i)q.box(-len*.5,h*.5,.016,.041,h,.034,ink,M.METAL)
 }
}
export function lantern(p,l,x,z,y,h,r,trim,c=glow){
 p.pole(x,z,y+.083,h-y,.012,trim,M.CHROME,.011,5)
 p.pole(x,z,y-.338*r,.982*r,r,c,M.GLOW,r*.822,l===2?18:9)
 p.pole(x,z,y-.383*r,.067*r,1.016*r,trim,M.CHROME,1.016*r,l===2?17:10)
 p.pole(x,z,y+.646*r,.045*r,.842*r,trim,M.CHROME,.832*r,l===2?17:10)
 if(l===2)for(let i=0;i<10;i++){
  let t=p.sub(x,z,TAU*i/10)
  t.pipe([0,y-.363*r,r],[0,y+.654*r,r*.836],.008,trim,M.METAL,.008,4,false)
 }
}
export function design(p,l,w,d,k,j,S){
 const {wood,trim,tones,finish,ink=black,base=milk,drape=0xb0a28b,h=2.696,brand='',skirt=0}=S
 const a=Number(j)||0
 const t=S.pairs?.[a]||tones
 switch(k){
 case 'shop':desk(p,l,w,d,wood,M.MAPLE,base,brand,ink);break
 case 'service':desk(p,l,w,d,finish,M.LIMESTONE,base);break
 case 'pot':leafPot(p,l,Math.min(1.764,w*1.532),a||base,true);break
 case 'bench':bench(p,w,l,wood,trim);break
 case 'glass':mirror(p,l,w,h-.184,trim);break
 case 'dress':fitting(p,l,w,h,finish,trim,a||drape);break
 case 'sign':
  p.box(0,1.841,0,w,3.659,d,wood,M.MAPLE)
  sign(p,0,2.334,d*.5+.009,w*.814,.411,brand,ink,'Serif',577,6)
  break
 case 'art':runwayArt(p,l,w,2.597,trim,a);break
 case 'low':rounded(p,.05,.382,w,d,.211,finish,M.FABRIC);break
 case 'bag':shelf(p,l,w,d,h,t,wood,trim,1);break
 case 'shoe':shelf(p,l,w,d,h,t,wood,trim,2);break
 case 'stack':shelf(p,l,w,d,h,t,wood,trim,3);break
 case 'mix':shelf(p,l,w,d,h,t,wood,trim,0);break
 case 'rail':fineRail(p,l,w,t,a%4,trim);break
 case 'bay':wardrobe(p,l,w,d,h,wood,trim,t,a%4,0);break
 case 'wall':fineRail(p,l,w,t,a%4,trim,true);break
 case 'table':display(p,w,d,.827,wood,l,t,a%2);break
 case 'shirts':shirtsOn(p,l,w,d,t,wood,base);break
 case 'stand':{
  const color=t[a%t.length]
  p.pole(0,0,.011,.659,w*.456,finish,M.LIMESTONE,w*.461,11)
  handbag(p.sub(0,0,0,.67),color,l,1.471,1)
  break
 }
 case 'window':case 'center':{
  const n=k==='window'?Math.min(3,Math.max(1,Math.floor(w/.927))):Math.max(1,Math.floor(w/1.21))
  let looks=[]
  for(let i=0;i<n;i++)looks.push([(i+.5-n*.5)*(w-.231)/n,i%2?-.084:.096,.127+sin(i*2.314+a+3)*.267,t[(i+a)%t.length],skirt===2||skirt&&i%2===0,.947+.039*(i%3)])
  riser(p,l,w,d,k==='window'?.372:.214,finish,M.LIMESTONE,looks)
  if(l===2&&w>3.2)placard(p.sub(w*.422,d*.308,0,.376),l,.38,.343,brand,ink,base)
  break
 }
 }
}
export function goods(q,l,items,S,draw){
 if(!l)return
 spots(q,l,items,(p,w,d,k,j=0)=>{
  if(draw&&draw(p,w,d,k,j))return
  design(p,l,w,d,k,j,S)
 })
}
