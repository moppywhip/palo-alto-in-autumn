// Ordinary place settings are installed independently of the five
// tables where a guest can sit down. Keep the full cover at each of those
// places free, including the space for water and cutlery.
import {M,rng} from './palette.js'
import {foldedNapkin,drinksBook,gardenDrink} from './wildCover.js'
import {courseFor} from './wildTables.js'
import {lunchAt} from './wildLunch.js'
import {tumbler} from './waterGlass.js'
import {vessel} from './ceramic.js'
import {glassWall} from './stemware.js'

const china=0xf3eee4,cream=0xf9f4e8
const profile=[[.5,0,.63],[.62,.116],[.89,.583],[1,1],[.948,.982],[.749,.463],[.601,.316]]
export function carafe(p){
 p.pole(0,0,0,.006,.046,0xb7bfb2,M.CHROME,.046,9)
 p.pole(0,0,.005,.145,.045,glassWall(3.1),78,.039,10,false)
 p.pole(0,0,.15,.024,.039,glassWall(3.1),78,.024,10,false)
 p.pole(0,0,.174,.045,.024,glassWall(3.1),78,.023,10,false)
 p.pole(0,0,.22,.004,.025,0xadb7af,M.CHROME,.025,10,false)
 p.pole(0,0,.106,.003,.04,0xb8c2cc,M.CHROME,.041,10)
}
export function placeSetting(q,s,t,l){
 const {k,style,list}=s
 if(typeof k==='string'||l<2)return
 if(!t){
  if(k&&style==='oak')gardenDrink(q.sub(-.053,.574,0,q.a<0?.947:1.068),k%4)
  return
 }
 const r=rng(Math.abs(Math.round(q.x*5722+q.z*9943)))
 const p=q.sub(0,k?.443:.433,r.b(-.071,.079),t.y)
 if(!k&&(list||r()<.084)){
  drinksBook(p)
  return
 }
 const order=courseFor(t,s)
 if(order!==-1){
  lunchAt(p,order)
  if(!t.round){
   const fold=p.sub(.195,-.006,-.047)
   fold.box(0,.005,0,.057,.01,.155,cream,M.FABRIC,31)
   fold.box(.002,.011,0,.058,.003,.156,china,M.FABRIC,31)
  }
 }else{
  vessel(p,0,.0004,0,.214,.023,.214,r.pick([china,0xe6dbca,0xf1e6da]),M.GLAZE,profile,22)
  foldedNapkin(p)
 }
 const x=t.round?-.139:-.178
 const glass=p.sub(x,t.round?.104:.127)
 const choice=r.pick([0,1,2,3])
 if(k&&r()>.635)gardenDrink(glass,choice)
 else tumbler(glass,1,true,.001,!!k)
 if(k&&t.w>1.29&&r()<.231)carafe(p.sub(.201,.106))
}
