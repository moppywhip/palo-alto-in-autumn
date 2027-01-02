// 1921 El Camino Real. The entrance steps back twice on the Leland
// side. The main room follows the roof survey, not the street angle.
import {Frame} from './mesh.js'
import {M,pi} from './palette.js'
import {pavement,ring} from './willowApproachCraft.js'
import {hedge,lotAt,row,tarmac,arrow,access} from './calYaleLots.js'

export const front=b=>new Frame(b,-695.707,2023.55,1.5)
export const room=[-.48,0,11.83,0,11.83,-10.684,9.672,-10.684,9.672,-29.177,
 -.496,-29.177,-.496,-19.913,-5.972,-19.913,-5.972,-13.799,
 -10.746,-13.799,-10.746,-2.891,-5.98,-2.891,-5.98,-1.562,-.48,-1.562]
export const canopy=[11.83,-.828,16.368,-.828,16.368,-10.544,11.83,-10.544]
const ground=pavement(),s=front(null),world=new Frame(null)
const brick=.163
ground.put(world,[-694.086,2003.926,-658.517,2000.897,-654.941,2041.618,
 -696.995,2045.557,-698.443,2045.319,-696.984,2037.519,-695.661,2031.33,
 -694.448,2019.826,-692.778,2013.175],tarmac,0x716e6c,M.ROAD)
// Follow the back of the pavement at each driveway. Curb cuts and
// tactile flares are part of the ground survey.
ground.put(world,[-682.87,2004.488,-682.866,2002.919,-675.463,2002.225,
 -675.162,2004.053],.151,0xafaba4,M.CONCRETE)
ground.put(world,[-698.127,2039.74,-696.194,2039.862,-696.712,2045.488,-699.093,2045.411],
 .153,0xbfb9af,M.CONCRETE)
ground.put(world,[-694.025,2012.761,-691.859,2012.359,-691.668,2015.03,
 -693.213,2023.704,-692.418,2035.56,-694.038,2039.799,
 -698.379,2039.445,-698.075,2036.84,-696.316,2026.78,-694.32,2015.46],brick,0xa6644c,M.BRICKWALK)
ground.put(s,[11.883,2.348,15.526,2.791,15.43,-.431,11.883,-.623],.186,0x685034,M.SOIL)
const cars=lotAt(world,
 row(-688.087,2005.986,3.39,-.286,-.883,[[3,6],0,0,0,[6,0,true],[8,11],0]),
 row(-663.871,2005.117,.244,2.922,-.623,[[1,7],0,0,[2,5]]),
 row(-673.676,2017.026,2.753,-.248,pi/2-.084,[[0,14],[6,7],0]),
 row(-660.481,2029.281,.261,2.836,-.08,[0,[1,9,true],[0,0]]),
 row(-679.362,2035.743,3.051,-.263,-1.226,[0,[8,0],[2,8],0,[1,4]]),
 row(-677.927,2042.291,5.606,-.498,-.09,[[6,14],[0,1]],5.536,false))
const bay=[-668.137,2034.842,-1.226]
function landscaping(f,l,g){
 hedge(f,g,l,12.32,1.87,15.09,2.23,.713,.756,.184)
 hedge(f,g,l,15.087,2.21,15.047,-.041,.662,.682,.184)
 hedge(f,g,l,12.306,.944,12.31,-.063,.543,.618,.184)
}
export function walls(g){
 g.poly(ring(s,room),.027)
 g.rect(s,14.112,-5.661,4.512,9.77)
 g.rect(s,13.86,1.064,3.132,.329)
 for(const u of [2.345,5.657,8.969])g.rect(s,u,.204,2.579,.456)
 for(const x of [.634,3.998,7.318,10.639])g.rect(s,x,.229,.807,.475)
 g.rect(s,-3.185,-1.491,4.396,.137)
 cars.block(g)
 landscaping(s,0,g)
}
export function drawGround(b,l){
 ground.draw(b)
 const q=new Frame(b)
 cars.mark(q,l)
 if(l){
  access(q.sub(...bay))
  arrow(q.sub(-679.11,2006.415,pi*.5))
  arrow(q.sub(-695.283,2042.571,pi-.09))
 }
 landscaping(front(b),l,null)
}
export function addSite(w){
 cars.add(w)
 for(const u of [.617,3.987,7.316,10.615,-4.538,-1.679]){
  const p=s.sub(u,u<0?-.9:.81)
  w.light.add(p.x,p.z,2.34,.347)
 }
}
export const grade=ground.grade
