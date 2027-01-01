import {site} from './calAshPlan.js'
import {paving,frontWalk,westLight} from './calOxfordWestWalk.js'
import {rugShop} from './calOxfordWestRugs.js'
import {sleepworld} from './calOxfordWestBeds.js'
import {formerInn} from './calOxfordInn.js'
import {cornerShop} from './calOxfordCornerShop.js'

function shop(id,fn,i){
 function draw(f,l,g){
  fn(f,l,g)
  frontWalk(f,l,g,i)
 }
 const s=site(id,draw,(f,g)=>draw(f,2,g),paving(i))
 if(i===0)s.extra=westLight
 return s
}
export const calOxfordWest=[
 shop(59447,cornerShop,0),
 shop(59448,rugShop,1),
 shop(44439,sleepworld,2),
 formerInn
]
