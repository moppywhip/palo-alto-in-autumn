import {laguna} from './laguna.js'
import {crystal} from './crystal.js'
import {wagashi} from './wagashi.js'
import {jones} from './jones.js'
import {mejuri} from './mejuri.js'
import {rororiri} from './rororiri.js'
import {bays} from './porticoPlan.js'
import {kayne} from './kayne.js'
import {worker,fill,stand,rackway,division,lamp} from './retail.js'

const designs=[kayne,laguna,crystal,wagashi,jones,mejuri,rororiri]
export function portico(plan){
 for(let i=0;i<designs.length;i++){
  const t=designs[i],s=bays[i],{f,p,w,d,door}=s,q=f(null)
  fill(plan,q,p,t.floor,t.tile)
  plan.nav.push(g=>division(g,q,w,d,door,t.width,t.sides??7))
  rackway(plan,q,t.fixtures)
  for(let [x,z,a,k,c]of t.guests)stand(plan,q,x,z,a,k,c)
  for(let [x,z,r,k]of t.bulbs)lamp(plan,q,x,z,r,k)
  worker(plan,q,w,d,t.draw,s)
  if(t.extra)t.extra(plan,s)
 }
}
