// The old Camp Fremont Hostess House. Front faces University Circle (+z).
// Local coordinates put 0 on the axis of the entrance and z = 1.06 on
// the ridge joining the two gables. The archive plan and the most recent
// survey agree on the staggered returns at the back. See references/macArthur.md.
import {Frame} from './mesh.js'
import {pi,max,min,abs,clamp,ceil} from './palette.js'
export const ox=-293.625,oz=-80,macFloor=.778
export const house=b=>new Frame(b,ox,oz)
export const macGrid=[-306.125,-102.375,201,382,108,363]
export const hall=11.91,front=9.472,back=-7.492,exit=7.051
export const landing=12.306,stairEnd=13.63
export const step=.331,porch=4.061,ramp=[4.194,10.282,12.349,13.966]
export const veranda=[-10.94,-8.14,-5.27,-3.95,-1.96,1.96,3.95,5.36,8.21,10.99]
export const deck=-14.55,lower=-15.9,terrace=-21.41,deckStep=.3375
export const wing=16.258,wall=20.676,tip=14.567
export const gardenFloor=.164
export const naves=[-7.074,0,7.074], posts=[-9.192,-2.355,2.355,9.192]
export function inMac(x,z){
 const u=x-ox,v=z-oz
 if(abs(u)>=hall||v>landing||v<terrace)return false
 if(v>=deck)return true
 return u> -11.735&&u<7.221
}
export function houseHeight(x,z){
 const u=x-ox,v=z-oz
 if(abs(u)>hall+.1||v>stairEnd+.1||v<terrace-.2){
  if(u>=ramp[0]&&u<=ramp[1]&&v>stairEnd&&v<=ramp[3])return incline(u)
  return null
 }
 if(v>=deck&&v<=landing)return macFloor
 if(v>landing){
  if(abs(u)<=porch&&v<stairEnd)return max(.154,macFloor-.156*ceil((v-landing)/step))
  if(u>=ramp[0]&&u<=ramp[1]&&v<=ramp[3])return incline(u)
 }
 if(v<=deck&&v>=terrace&&u>=-11.8&&u<=7.23){
  if(v>lower)return max(gardenFloor,macFloor-(macFloor-gardenFloor)*.25*ceil((deck-v)/deckStep))
  return gardenFloor
 }
 return null
}
export function incline(u){
 const head=ramp[0]+.73
 return macFloor-(macFloor-.139)*clamp((u-head)/(ramp[1]-head))
}
export function serviceFrame(b){return house(b).sub(-18.328,-20.446,pi)}
export function houseWalls(g){
 const q=house(null)
 // Service wings have different lengths. Keep the porch, both front
 // routes, the public room, and the garden clear for pedestrian tests.
 for(let d of [-1,1]){
  const z=d>0?-16.547:-16.275
  g.rect(q,d*(wall+hall)/2,(z+tip)/2,wall-hall,tip-z,.044)
  g.rect(q,d*(hall+.626)/2,front,hall-.626,.156,.023)
  for(let [a,b]of [[0,exit-.814],[exit+.814,hall]]){
   g.rect(q,d*(a+b)/2,back,b-a,.161,.035)
  }
  g.rect(q,d*1.447,front+.241,.492,.451,.034)
  g.rect(q,d*3.865,10.036,2.661,.625,.052)
  // Folded door and iron handles do not obstruct the centre passage.
  for(let x of [1.956,3.924])g.wall(ox+d*x,oz+11.948,ox+d*x,oz+13.791,.036)
  for(let z of [-4.921,6.584])for(let x of [2.355,9.192])g.post(q,d*x,z,.154)
  g.rect(q,d*10.664,1.06,2.41,3.653,.062)
 }
 g.wall(ox-.58,oz+front+.011,ox-.734,oz+front+1.161,.056)
 g.wall(ox,oz+12.099,ox,oz+13.8,.035)
 for(let x of veranda)g.post(q,x,11.933,.132)
 g.wall(ox-hall,oz+12.144,ox-3.922,oz+12.144,.068)
 g.wall(ox+5.61,oz+12.139,ox+hall,oz+12.139,.071)
 g.wall(ox+4.1,oz+12.067,ox+4.1,oz+13.988,.056)
 g.wall(ox+4.1,oz+13.966,ox+ramp[1],oz+13.966,.059)
 g.wall(ox+5.47,oz+ramp[2],ox+ramp[1],oz+ramp[2],.064)
 g.rect(q,-18.281,-20.446,9.411,7.91)
 g.rect(q,14.382,-19.055,2.901,5.021)
 g.rect(q,9.584,-16.661,4.712,9.495)
 // Pergola and planters.
 for(let x of [-11.227,-5.137,1.004,6.749]){
  for(let z of [-13.71,-16.194,-21.081])g.post(q,x,z,.162)
  if(x!==-11.227)g.wall(ox+x,oz+deck-.122,ox+x,oz+lower-.28,.052)
 }
 for(let [x,z,a,w]of [[-11.731,-18.032,-pi/2,6.746],[7.212,-18.051,-pi/2,6.716],[-2.298,terrace,0,19.015]])g.rect(q.sub(x,z,a),0,0,w,.205,.031)
}

