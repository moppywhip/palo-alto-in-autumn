// 278 University at Bryant. The public door and the adjacent office
// lobby are in separate spans. Depth is measured south from University.
import {cardShop,shopWalls} from './cardinalPlan.js'
import {pi} from './palette.js'
const edge=159.61,west=147.464,north=11.47
const u=(edge+west)/2
export const garage=cardShop('KEEN Garage',u,north,pi,edge-west,16.943,u-156.553,.184,2.049,[147,9.5,107,156,76,4],0x3b3934,0,2.476)
garage.ceiling=4.02
export const displayWindow=[[.709,.977,1.593,.752,0],[2.417,1.019,1.431,.783,1],[4.023,.957,1.303,.774,2]]
export const barrels=[[-1.35,9.994,pi+.159],[1.152,9.984,pi-.146],[4.54,6.528,pi/2]]
export const tables278=[[.842,7.171,2.193,.871],[.187,11.627,1.651,.941]]
export const pods=[[-.123,2.952],[.117,4.322]]
export const shoeGrids=[[3.494,4.238],[9.257,4.198],[13.123,3.564]]
export const glassHook=[-.437,8.983]
export const barrelGuests=[[1,50],[2,111]]
export function garageGuests(sit,stand){
 const f=garage.frame(null)
 for(let [j,k] of barrelGuests){
  const [x,d,a]=barrels[j]
  sit(f.sub(x,-d,a),k,{raise:.029,foot:0,lap:'both',fitting:j===1})
 }
 stand(f.sub(-.934,-5.193,.254),49,0x38414d,true)
 stand(f.sub(4.102,-4.516,.327),107,0x3e4853)
 stand(f.sub(-4.492,-8.237,pi+.187),109,0x396354,true)
 stand(f.sub(-3.315,-14.806,-pi*.483),24,0xaf7443)
 stand(f.sub(2.878,-12.531,1.201),48,0xb57942,true)
}
for(const z of [2.436,6.487,10.163,14.197])for(let x of [-3.736,.045,3.875])
 garage.lamp(x,z,3.349,4.437,x===.045?1.564:1.933,0xfff0de)
for(let [i,[z]] of shoeGrids.entries())
 garage.lamp(i===2?5.615:-5.128,z,1.986,3.17,1.712,0xfff3da)
for(const x of [-1.041,.701])garage.lamp(x,8.947,2.843,2.938,1.618,0xffdfac)
garage.lamp(-.215,4.517,2.635,2.912,1.676,0xffddae)
garage.lamp(-4.616,11.745,2.713,3.642,1.573,0xffecc5)
garage.lamp(-3.936,3.832,2.732,3.634,1.209,0xffecd4)
export function garageWalls(g){
 const f=garage.frame(null)
 const r=(x,z,w,d)=>g.rect(f,x,-z,w,d,.038)
 shopWalls(garage,g)
 // Neighbouring lobby, back of house and screened side bays are closed.
 r(8.278,15.02,4.594,30.04)
 r(-.045,23.49,12.17,13.31)
 r(-5.805,8.431,.636,16.94)
 r(5.873,8.427,.446,16.943)
 for(let d of [.579,6.376,12.133])r(-5.819,d,.412,1.381)
 r(-5.53,15.083,.778,4.096)
 for(let [x,z,w,d] of displayWindow)r(x,z,w,d)
 // Reclaimed shop fittings on the three sides of the selling floor.
 r(0,16.527,11.933,.821)
 r(5.344,.971,1.161,1.273)
 r(5.342,3.316,1.137,3.141)
 r(5.48,6.661,.798,2.996)
 r(5.292,8.995,1.219,1.714)
 r(4.246,10.562,.826,1.983)
 r(-5.143,6.261,1.097,1.27)
 r(5.458,10.611,.496,1.131)
 for(let [x,d] of barrels)r(x,d,.672,.642)
 for(let t of tables278)r(...t)
 r(-.102,9.967,1.062,.492)
 r(-.371,4.737,.764,3.269)
 r(-.966,5.198,.612,.807)
 r(.581,4.419,.899,3.466)
 r(-.123,2.953,.311,.327)
 r(4.102,4.516,.445,.412)
 r(-4.492,8.237,.469,.435)
 r(-3.315,14.806,.456,.417)
 r(2.878,12.531,.425,.45)
 r(-3.818,5.937,.727,2.055)
 r(-2.813,13.69,2.161,.864)
}
