// A raised diagonal walk through the older Grant apartments. Three short
// stairways share the same height and riser dimensions. A level sidewalk
// runs along their north edge between the park and Birch.
import {M,pi,cos,sin,rng} from './palette.js'
import {inside,bounds} from './mesh.js'
import {ring,span} from './willowApproachCraft.js'
import {cal,local} from './calBirchPlan.js'
import {curb} from './calBirchGardens.js'
import {guard} from './calBirchJoinery.js'
import {parkGrade} from './calBirchWallis.js'
import {bush,tuft} from './garden.js'

export const low=.148,deck=1.135,rail=0x703e2e,shell=0xdecfae
const rise=(deck-low)/7,run=2.177
const apron=[35.723,152.834,104.744,152.834,104.195,188.374,102.188,193.149,35.723,193.132]
const garden=[39.558,156.637,87.614,156.637,88.226,155.773,93.96,155.231,96.398,152.94,101.223,152.94,101.223,156.46,97.872,162.955,
 91.267,169.52,85.748,174.892,72.277,188.217,66.583,189.102,60.371,189.102,60.371,186.518,39.535,186.518]
const eastWing=[82.815,185.69,92.663,185.69,92.663,190.051,86.814,190.051,82.815,188.769]
// Each run is described at its upper landing. Unit d points downhill.
const stairs=[[63.477,189.102,0,6.212],[101.223,154.7,-pi/2,3.52],[92.663,189.036,-pi/2,2.03]]
const lower=ring(cal(null),apron)
export const extent=bounds(ring(cal(null),[5.767,152.751,104.971,152.751,104.971,193.398,5.767,193.398]))
export function grade(x,z){
 if(!inside(x,z,lower))return parkGrade(x,z)
 const [u,v]=local(x,z)
 if(inside(u,v,garden)||inside(u,v,eastWing))return deck
 for(let [X,Z,a,w]of stairs){
  const d=cos(a)*(v-Z)-sin(a)*(u-X)
  if(d>=0&&d<run&&Math.abs(cos(a)*(u-X)+sin(a)*(v-Z))<=w/2)return deck-rise*Math.floor(7*d/run)
 }
 return low
}
function rampEdge(q,g,l,x){
 if(g)return guard(g,q,x,-.425,x,run+.361,.051)
 q.pipe([x,deck+.931,-.449],[x,deck+.931,.051],.036,rail,M.METAL,.036,8)
 q.pipe([x,deck+.932,.042],[x,low+.931,run],.036,rail,M.METAL,.036,8,false)
 q.pipe([x,low+.931,run-.012],[x,low+.931,run+.384],.036,rail,M.METAL,.036,8)
 for(let [v,y]of [[-.371,deck],[run+.324,low],[run/2,deck-3*rise]]){
  q.pole(x,v,y-.047,v===run/2?.895:.979,.04,rail,M.METAL,.04,7,false)
  if(l)q.pole(x,v,y-.007,.037,.094,0x523228,M.METAL,.082,7)
 }
}
function flight(f,g,l,[x,z,a,w]){
 const q=f.sub(x,z,a)
 if(!g)for(let i=0;i<7;i++){
  const y=deck-i*rise,v=(i+.5)*run/7
  q.box(0,(y+low-.02)/2,v,w,y-low+.02,run/7,0xbcb09c,M.AGGREGATE,29)
  if(l)q.flat(0,y+.003,v+.114,w-.024,.027,0xe0d1b5,M.CONCRETE)
 }
 for(let v of [-w*.5+.14,w*.5-.14])rampEdge(q,g,l,v)
}
function handrail(f,g,l,x,z,X,Z){
 if(g)return guard(g,f,x,z,X,Z,.061)
 const q=span(f,x,z,X,Z),w=q.len,n=Math.ceil(w/1.664)
 for(let i=0;i<=n;i++)q.box(w*(i/n-.5),deck+.461,0,.054,1.114,.061,rail,M.METAL,15)
 for(let i=0;i<5;i++)q.box(0,deck+.187+i*.206,.004,w+.061,.033,.043,rail,M.METAL,63)
 q.box(0,deck+1.047,.005,w+.079,.076,.092,rail,M.METAL,63)
}
const ends=[[96.398,152.94,101.135,152.94],[93.96,155.231,96.331,153.023],
 [101.174,156.471,97.968,162.836],[66.674,189.019,72.002,188.197],[60.373,189.057,60.377,187.441],
 [86.814,190.051,92.599,190.051],[82.817,188.769,86.727,190.036]]
const courts=[
 [49.034,167.343,52.582,168.102,53.696,169.337,49.722,173.698,48.893,173.059],
 [51.501,175.476,55.844,171.174,58.416,171.206,59.948,172.838,56.667,176.199,51.506,176.203],
 [59.484,166.637,67.837,166.637,62.766,171.876,59.471,168.614],
 [69.095,166.632,73.488,166.611,75.088,168.453,69.815,173.784,66.689,170.713],
 [65.377,172.119,68.549,175.304,67.14,176.731,61.872,176.727,61.131,176.162]
]
function planters(f,g,l){
 const p=f.sub(0,0,0,deck),r=rng(43453)
 for(let [i,bed]of courts.entries()){
  const loop=ring(f,bed)
  if(g){g.poly(loop);continue}
  for(let j=0,k=bed.length-2;j<bed.length;k=j,j+=2){
   const q=span(p,bed[k],bed[k+1],bed[j],bed[j+1])
   q.box(0,.058,0,q.len,.148,.034,0xb29b7a,M.STONE,3)
  }
  curb(f,null,bed,deck+.129,true)
  for(let a=48;a<76;a+=1.23)for(let z=166.741;z<176.664;z+=1.321){
   if(!inside(a,z,bed))continue
   bush(p,a,.147,z,r.b(.473,.904),r.b(.395,.647),r.pick([0x538142,0x5f6c3a,0x9c8d45]),r,l,i===1?0xe8b67b:0)
  }
 }
 for(let [u,v]of [[59.641,191.434],[67.442,191.367],[103.536,153.612]]){
  if(g){g.post(f,u,v,.461);continue}
  f.pole(u,v,low-.017,.693,.335,0x988870,M.AGGREGATE,.514,14)
  f.pole(u,v,low+.644,.103,.532,0xb2a58c,M.STONE,.553,14)
  f.pole(u,v,low+.728,.027,.478,0x634f3e,M.SOIL,.483,13)
  for(let i=0;i<4;i++)tuft(f,u+.223*cos(2.399*i),low+.723,v+.226*sin(2.399*i),.521,r.b(.441,.742),0x7e8138,r)
 }
}
function retaining(f,outline){
 f.b.poly([ring(f,outline)],deck,0xcab69d,M.AGGREGATE)
 for(let j=0,k=outline.length-2;j<outline.length;k=j,j+=2){
  const x=outline[k],z=outline[k+1],X=outline[j],Z=outline[j+1]
  const p=span(f,x,z,X,Z)
  p.box(0,.613,0,p.len,1.027,.044,0xb4a18d,M.STUCCO,3)
 }
}
export function promenade(f,l,g){
 for(const t of stairs)flight(f,g,l,t)
 for(const a of ends)handrail(f,g,l,...a)
 planters(f,g,l)
 if(g)return
 f.b.poly([lower],low,0xb5a692,M.CONCRETE)
 retaining(f,garden)
 retaining(f,eastWing)
 const q=f.sub(64.958,188.843,-pi*.25,deck)
 for(let v of [-2.337,2.218])q.flat(24.825,.005,v,45.276,.219,0x945d46,M.BRICKWALK)
 for(let z of [-1.451,1.413])q.flat(24.731,.007,z,45.017,.067,0xad8465,M.BRICKWALK)
 if(l)for(let i=0;i<14;i++)q.flat(2.812+i*3.264,.009,.018,.024,4.615,0x967357,M.METAL)
}
