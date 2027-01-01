import {site,outline} from './calAshPlan.js'
import {span} from './willowApproachCraft.js'
import {innFront} from './calOxfordInnStone.js'
import {lodgingWalk,innCars,hotelStreet} from './calOxfordInnWalk.js'
import {innRoof,hotelRing,west,east} from './calOxfordInnRoof.js'

function draw(f,l,g){
 hotelStreet(f,l,g)
 if(g)return outline(g,f,hotelRing)
 innRoof(f,l)
 innFront(span(f,...west,...east),l)
}
export const formerInn={...site(65918,draw,(f,g)=>draw(f,2,g),lodgingWalk()),extra:innCars}
