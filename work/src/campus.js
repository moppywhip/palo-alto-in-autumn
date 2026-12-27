import {serviceArea} from './skillsCenter.js'
import {eightHundred} from './eightHundred.js'
import {science} from './science.js'
import {portables,classroom} from './portable.js'
import {peeryCenter} from './peery.js'
import {haymarket} from './haymarket.js'
import {performingArts} from './palyArts.js'
import {mediaArts} from './mediaArts.js'
import {oneHundred,academic,academics} from './palyClass.js'
import {campus} from './schoolFrame.js'
import {Frame,segment,edge,unit,up} from './mesh.js'
import {pi,TAU,cos,sin,atan2,abs,round,floor,hypot,clamp,max,min,rng,M,blend,tint,cream,rail,coal,gold,brick} from './palette.js'
import {hip,gable} from './house.js'
import {upperWindow} from './shop.js'
import {sign,pic,textFit} from './atlas.js'
import {greens,blooms,bush,pots,bed,tuft} from './garden.js'
const stucco=0xf4e6c9, pale=0xfff4dc, ochre=0xca9a67, brown=0x624032,terr=0xb95c3e,paint=0x1c533d
export {tower} from "./towerBuilding.js"
export {towerPos} from "./schoolFrame.js"
function academicWindows(t,X,Y,width,level,arched=false){
 let pairs=max(1,round(width/1.057)),w=width/pairs
 for(let j=0;j<pairs;j++){
  let f=t.sub(X+(j-(pairs-1)*.5)*w,0)
  upperWindow(f,0,Y,w-.114,2.17,0x765243,arched?2:1,level,0x93a4ab)
  if(level===2)for(let y of [Y-.625,Y+.539]){
   f.front(0,y,.097,w-.125,.024,brown)
   f.front(0,Y,.099,.028,2.095,brown)
  }
 }
 t.box(X,Y-1.22,.098,width+.25,.134,.28,0xedd4ae,M.STONE,61)
 t.box(X,Y+1.24,.085,width+.31,.137,.263,pale,M.STUCCO,61)
}
export function school(b,record,level){
 const [id,kind,h,rise,p,iz,ds,visible,tag,plan]=record
 if(id===900001||id===65282)return
 if(id===63583)return eightHundred(b,level)
 if(id===59276)return science(b,level)
 if(portables.has(id))return classroom(id,b,level)
 if(id===65380)return peeryCenter(b,level)
 if(id===63582)return mediaArts(b,level)
 if(academic.has(id))return academics(id,b,level)
 if(id===59415)return haymarket(b,level)
 if(id===65284){performingArts(b,level);oneHundred(campus(b),level);return}
 if(id!==51188)return serviceArea(id,b,level,null,p)
 const r=rng(id*1.55)
 const c=r.pick([0xe2c69c,0xe1c9a8,0xebd5b3,0xe7d9bc,0xe2cbae,0xdac8a8])
 const roof=r.pick([0xae5136,0xbd6045,0xa85b40,0xbc6442])
 const exterior=[59415,65284,63582,59413,65394,51562].includes(id)
 const H=exterior?max(h,7.84):h
 b.poly([p],H,0x9c6952,M.ROOF)
 for(let i=0;i<p.length/2;i++){
  let e=edge(p,i),w=e.w,f=new Frame(b,e.cx,e.cz,e.a)
  f.front(0,H*.5,0,w,H,c,M.STUCCO,null,[.718,.718,1,1])
  if(w<1.3)continue
  f.box(0,.328,.06,w,.438,.179,0xbea683,M.STONE,29)
  f.box(0,H-.086,.092,w+.12,.265,.313,pale,M.STUCCO,61)
  if(w<3.8)continue
  let n=max(1,round(w/5.47))
  const rows=max(1,round(H/4.26)),dy=H/rows
  for(let j=0;j<n;j++){
   let x=((j+.5)/n-.5)*w
   let front=j===floor(n/2)&&w>12
   for(let k=0;k<rows;k++){
    let Y=dy*(k+.532)
    if(k===0&&front){
     f.box(x,1.576,.073,2.56,2.906,.229,brown,M.PLANK,29)
     for(let s of [-1,1]){
      f.front(x+s*.585,1.702,.204,1.03,2.38,0x818a87,M.WINDOW,[0,0,1,1])
      f.box(x+s*.166,1.291,.245,.045,.38,.076,gold,M.METAL,29)
     }
     f.box(x,3.024,.537,3.34,.155,1.24,terr,M.TILE)
    }else if(level>0&&w>4.5)academicWindows(f,x,Y,min(w/n-1.34,3.025),level,false)
    else f.front(x,Y,.078,min(3,w/n*.67),1.99,0x718388,M.WINDOW,[0,0,1,1])
   }
  }
  if(w>20&&level>=1){
   for(let j=0;j<=n;j++){
    let x=(j/n-.5)*w
    f.box(x,1.807,1.943,.402,3.372,.402,pale,M.STUCCO)
    f.box(x,.417,1.943,.525,.614,.525,0xb09c83,M.STONE)
   }
   f.box(0,3.579,1.135,w+.495,.246,2.594,terr,M.TILE)
  }
 }
 if(plan){
  let[a,...blocks]=plan
  blocks.forEach(([x,z,w,d],i)=>{
   let f=new Frame(b,x,z,a)
   hip(f,w,d,H+.13-i*.044,clamp(min(w,d)*.209,1.22,3.88),roof,pale,level)
  })
 }
}
