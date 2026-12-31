// Custom dark metal stems along College Terrace, with a half globe
// cage on the low lamps and a second brace on the curved high arms.
import {M,pi} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {bollard} from './calAshPlan.js'
import {terraceFrame} from './calOxfordTerracePlan.js'

const iron=0x393733,rail=0x535049,lens=0xf8e3bb
export const treeWells=[[12.081,9.201],[19.446,9.37],[26.063,9.291],[32.35,9.439],[39.21,9.39],[63.135,9.523],[69.635,9.427],[75.963,9.478],[83.325,9.668],[89.463,9.545]]
const acorns=[[22.626,9.356],[36.131,9.352],[79.856,9.497],[92.023,9.611]]
const high=[[29.286,9.434],[66.839,9.699],[85.886,9.705]]
function foot(q,l,tall){
 const h=tall?8.851:3.997,a=tall?.114:.079
 q.pole(0,0,.134,.179,a*1.973,rail,M.METAL,a*1.741,9)
 q.pole(0,0,.312,.666,a*1.491,iron,M.METAL,a*1.223,8)
 q.pole(0,0,.978,h-.978,a,iron,M.METAL,a*.704,l?9:5,false)
 if(l)for(let y of [.32,.891,.959])q.pole(0,0,y,.047,a*1.658,rail,M.METAL,a*1.526,9)
}
function acorn(q,l,tall){
 const m=tall?.255:.182
 q.ball(0,0,0,m-.022,lens,M.GLOW,m*1.494,m-.022,l?9:6)
 q.pole(0,0,m*.334,.074,m+.015,iron,M.METAL,m+.019,9,'start')
 q.pole(0,0,m*.334+.074,m,m+.019,rail,M.METAL,.049,9,'end')
 q.pole(0,0,-m*1.631,.089,.051,iron,M.METAL,.091,7)
 if(l)for(let i=0;i<6;i++){
  const t=q.sub(0,0,i*pi/3)
  t.pipe([.051,-1.447*m,0],[m*.943,-.388*m,0],.012,iron,M.METAL,.014,4,false)
  t.pipe([m*.943,-.388*m,0],[m+.008,m*.452,0],.014,iron,M.METAL,.012,4,false)
 }
}
function arm(q,l){
 foot(q,l,true)
 for(let i=0;i<2;i++){
  const n=l?7:3,r=i?.028:.037
  const at=u=>[0,8.608-.491*i+u*(3.283+i*.605)-u*u*1.764,.02+u*3.728]
  for(let j=0;j<n;j++)q.pipe(at(j/n),at((j+1)/n),r,iron,M.METAL,r,5,false)
 }
 q.pole(0,3.742,9.865,.387,.072,rail,M.METAL,.043,8)
 acorn(q.sub(0,3.742,0,9.556),l,true)
}
function transit(q,l){
 q.box(-.013,2.904,.179,.422,.636,.053,rail,M.METAL)
 const label=pic('VTA 60334',134,204,(c,w,h)=>{
  c.fillStyle='#095c8c';c.fillRect(0,0,w,h)
  c.fillStyle='#ecebdc';c.fillRect(0,0,w,37);c.fillRect(0,168,w,36)
  c.fillStyle='#ad2331';c.fillRect(0,38,w,28)
  textFit(c,'VTA',w*.5,19,71,27,'Sans',767,'#164f72')
  textFit(c,'EL CAMINO',w*.5,52,113,16,'Narrow',712)
  textFit(c,'22',w*.5,105,112,61,'Sans',764)
  textFit(c,'EASTRIDGE',w*.5,149,112,19,'Narrow',633)
  textFit(c,'STOP 60334',w*.5,186,114,19,'Narrow',649,'#164568')
 })
 for(let i of [-1,1]){
  sign(q.sub(-.013,.179,i===1?0:pi),0,2.904,.03,.398,.611,label)
  if(l)q.pole(0,0,2.896+.191*i,.043,.119,rail,M.METAL,.121,10,false)
 }
}
export function lights(q,l,g){
 for(let [x,z] of acorns){
  if(g){bollard(g,q,x,z,.149);continue}
  const p=q.sub(x,z)
  foot(p,l,false)
  acorn(p.sub(0,0,0,4.213),l,false)
 }
 for(let [x,z] of high){
  if(g){bollard(g,q,x,z,.208);continue}
  const p=q.sub(x,z)
  arm(p,l)
  if(x===high[1][0])transit(p,l)
 }
}
export function addLights(w,f){
 const q=terraceFrame(f)
 if(!w.light)return
 for(let a of [acorns,high])for(let [x,z]of a){
  const p=q.sub(x,z+(a===high?3.742:0))
  w.light.add(p.x,p.z,a===high?9.37:4.067,a===high?.606:.324)
 }
}
