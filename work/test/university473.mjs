// Through both aisles at ROOH, around the divided dining room, past the
// mural and up to the grill glass. Include the narrow return to Emerald.
import assert from 'node:assert/strict'
import {walk,g,report} from './eastWalks.js'
import {checkExits,checkGuests,checkShop} from './eastInteriors.js'
import {at473,roohPlan,roohGuests,tables473,stools473,door473,doorW} from '../src/university473Plan.js'
const q=at473(null)
const pose=([x,d])=>{const v=q.sub(x,-d);return [v.x,v.z]}
const parts=checkShop(59406,[458,-41.956,470.178,-11.121],[-1,1].map(s=>door473().sub(s*doorW/2,0)),['473 garden true','473 garden false','473 weave','473 supper','painting Orchids'])
const guests=checkGuests(roohGuests,chair=>{tables473(null,null,chair);stools473(null,chair)})
const entry=[[0,-1.804],[0,2.919],[.017,4.812]]
const bar=[...entry,[-1.21,4.915],[-2.183,5.126],[-2.206,8.539],[-2.245,11.508],[-2.222,13.525],[-2.659,14.811]]
const aisle=[...entry,[1.588,4.917],[2.801,5.075],[2.963,6.318],[2.965,10.715],[2.93,14.68],[2.925,15.947]]
const grill=[...aisle,[4.099,16.101],[4.196,17.371],[4.211,21.779],[2.506,21.899]]
const emerald=[...aisle,[1.977,16.619],[1.196,16.683],[-.559,17.079],[-.579,18.183],[-.582,21.772]]
const routes=checkExits(roohPlan,[entry,bar,aisle,grill,emerald].map(path=>path.map(pose)),2200)
walk([[-6.82,-1.78],[-3.494,-1.781],[.015,-1.788],[6.232,-1.817]].map(pose))
assert(g.inside(...pose([2,23.85])))
console.log({parts,guests,routes})
report()
