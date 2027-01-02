// @ts-check
// Access to the middle flat from the narrow walk shared with 305.
/** @import {Frame} from './mesh.js' */
/** @import {Placement,Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng} from './palette.js'
import {square} from './willowApproachCraft.js'
import {wall} from './calAshPlan.js'
import {pots,bush} from './garden.js'
import {number} from './calCollegeTimber.js'
import {service} from './calAshMasonry.js'
import {porchLamp,cream} from './calCollege303.js'

const threshold=.16,landing=3.129,steps=17,run=.267,rise=(landing-threshold)/steps
const start=-8.123,last=start-steps*run,end=-17.484,front=5.79,edge=6.943,x=6.355
const metal=0x777972,aluminum=0x9da39c,wood=0xa6997f,clay=0xa59b8b
/** @param {ReturnType<import('./calAshPlan.js').apron>} p @param {Placement} q */
export function flatWalk(p,q){
 p.put(q,square(7.031,-10.862,2.598,29.745),.16,0xbdb5a5,M.AGGREGATE)
 for(let j=0;j<steps;j++){
  const h=threshold+(j+1)*rise
  p.put(q,square(x,start-(j+.5)*run,1.087,run),h,wood,M.PLANK,h-.065)
 }
 p.put(q,square(x,(last+end)/2,1.105,last-end),landing,0xada18f,M.AGGREGATE,landing-.154,0)
}
/** @param {Placement} q @param {Obstacles} g */
export function flatBounds(q,g){
 wall(g,q,edge,start+.042,edge,end,.045)
 wall(g,q,edge,end,front+.021,end,.034)
 wall(g,q,front+.012,end+.019,front+.012,start,.046)
 g.rect(q,front+.145,-3.212,.332,1.886,.026)
 g.post(q,6.123,-20.737,.207)
}
/** @param {Frame} q @param {Detail} l */
export function flatStair(q,l){
 const y=landing+.982,h=threshold+1.123
 const top=q.sub(front,-13.611,-pi/2,landing-.124)
 service(top,l,0,.027,0x595b4f,.912,2.062)
 porchLamp(top,l,.761,1.979)
 number(top,l,.828,1.57,.014,'301')
 const side=q.sub(front,0,-pi/2)
 side.box(3.212,1.262,.119,1.859,1.418,.24,0xb6a987,M.METAL,29)
 if(l)for(const t of [2.43,3.005,3.526,3.929]){
  side.box(t,1.241,.247,.017,1.389,.025,0x887e63,M.METAL)
  side.box(t-.094,1.319,.274,.04,.117,.042,metal,M.METAL)
  side.pole(t,.123,.143,.514,.037,metal,M.METAL)
 }
 for(const u of [edge,front+.049]){
  q.beam([u,threshold+.065,start],[u,landing-.038,last],.183,.077,wood,M.PLANK)
  if(!l)continue
  for(let j=0;j<steps;j++){
   q.box(u,threshold+j*rise+.082,start-(j+.483)*run,.069,.056,run-.008,clay,M.METAL,47)
  }
 }
 const z=(last+end)/2
 q.box(edge,landing-.104,z,.097,.201,last-end+.033,wood,M.PLANK)
 for(const t of [last,last-2.316,end+.047])q.pole(edge,t,.123,2.921,.053,aluminum,M.METAL,.055,8)
 q.pipe([edge,h,start],[edge,y,last],.033,metal,M.METAL)
 q.pipe([edge,y,last],[edge,y,end],.034,metal,M.METAL)
 q.pipe([edge,y,end],[front-.028,y,end],.033,metal,M.METAL,.033,7,false)
 for(const j of [0,6,12,17]){
  const t=j/steps
  q.pole(edge,start+t*(last-start),threshold+.009+(landing-threshold)*t,1.137-.142*t,.029,metal,M.METAL)
 }
 if(!l)return
 const r=rng(30103)
 for(let j=0;j<steps*2;j++){
  const t=j/(steps*2),u=start+t*(last-start)
  q.pole(edge,u,threshold+(landing-threshold)*t+.132,1-.159*t,.011,aluminum,M.METAL,.011,5)
 }
 for(let j=0;j<=33;j++)q.box(edge,landing+.484,last+(end-last)*j/33,j%11?.014:.048,.987,.031,metal,M.METAL)
 for(let j=1;j<8;j++)q.box(front+.147*j,landing+.481,end,.017,.971,.022,metal,M.METAL)
 for(const t of [-10.052,-10.706,-16.324,-17.029,-20.737])pots(q,6.104,t,r,l,.724,0,.161)
 bush(q,6.067,.161,-21.834,.459,1.62,0x567249,r,l,0xfff8d1)
 q.flat(7.844,.165,-10.854,.022,29.102,0x917e69,M.MATTE)
 for(let i=0;i<10;i++)q.flat(7.081,.166,.265-2.78*i,2.296,.021,0x9b907f,M.MATTE)
 for(const t of [1.25,5.731,7.11,12.631,21.116])side.front(t,.541,.021,.441,.135,0x504735,M.BLINDS)
 side.box(4.666,1.392,.051,.293,.303,.132,cream,M.METAL,29)
}
