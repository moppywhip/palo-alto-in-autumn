import {visit} from './shopVisit.js'
import {report} from './eastWalks.js'
import {bucaPlan,pizzaPlan} from '../src/emersonForestPlan.js'
import {tavPlan} from '../src/tavernaPlan.js'
import {westShops} from '../src/westShops.js'


visit(westShops[51675],51675,tavPlan,[
 [[8.89,.129],[6.397,2.811],[5.814,3.077],[1.014,3.077],[-2.958,3.077],[-5.943,3.131],[-5.963,7.36],[-6.379,7.558],[-7.427,7.661],[-7.665,9.69]],
 [[4.576,3.109],[6.325,3.217],[6.325,9.849]]
])
visit(westShops[51680],51680,bucaPlan,[
 [[-1.498,-1.519],[-1.498,1.814],[-2.621,3.154],[-2.621,14.829],[-1.615,15.172],[2.46,15.191],[3.144,14.881],[3.144,3.27],[1.541,2.749]]
])
visit(westShops[51680],51680,pizzaPlan,[
 [[0,-1.417],[0,1.107],[-.653,2.042],[-.653,13.758],[-.214,14.657],[1.791,14.657],[1.791,3.328]]
])
report()
