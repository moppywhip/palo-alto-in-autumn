// The planted slot between C and EE and the two crossings toward RH.
// The west end merges with the apron against V. At the opposite end
// a stripe of brick returns round the kerb below the timber pergola.
import {pi,M,cos,sin,rng,tint} from '../palette.js'
import {bush} from '../garden.js'
import {site,along} from '../stanfordMall/axis.js'
import {dish,lined,bollards} from '../stanfordMall/pavers.js'
import {streetItem,border,slat} from '../stanfordMall/walk.js'
import {install} from './structures.js'

export const eeLip=[
 [-64.694,-107.437],[-64.755,-108.974],[-65.747,-126.208],[-66.741,-128.736],
 [-68.392,-130.302],[-70.937,-131.452],[-72.083,-134.539],[-72.883,-139.96],
 [-71.836,-141.274],[-70.71,-141.636],[-66.158,-141.675],[-63.754,-143.69],
 [-62.57,-144.036],[-58.781,-144.036],[-58.12,-142.896],[-57.324,-141.128],
 [-56.177,-140.343],[-55.088,-139.981],[-26.402,-139.981],[-25.291,-140.209],
 [-22.659,-141.423],[-20.435,-141.423],[-17.427,-140.12],[-16.51,-139.981],
 [4.709,-139.981],[6.57,-139.487],[7.838,-138.203],[8.589,-136.571],
 [8.589,-126.39],[8.227,-125.327],[8.227,-121.481],[8.699,-120.126],
 [8.699,-114.07],[8.032,-111.32],[7.189,-109.281],[6.313,-108.004],[4.827,-107.437]
]
const iron=0x57473b,steel=0x674a38,maroon=0x9e3346,warm=0xffeca5
const y=.146
export function paseo(plan){
 plan.surface(eeLip,y,M.AGGREGATE,0xc1b4a2)
 plan.rim(eeLip.slice(5),y,.001,0xb5a78d,M.CUT_STONE,false)
 for(let i=6;i<eeLip.length;i++)if(i!==13&&i!==32&&i!==18&&i!==24)
  slat(plan,eeLip[i-1],eeLip[i],.132,.151,0xa44a34,M.CONCRETE)
 lined(plan,[-60.704,-108.364],[-60.904,-137.863],4.98,.149,1)
 lined(plan,[-57.566,-109.798],[4.08,-109.798],4.519,.148)
 lined(plan,[-56.218,-137.627],[4.074,-137.627],3.727,.148,1)
 lined(plan,[6.266,-119.688],[6.266,-109.896],4.516,.15,1)
 for(let [a,b]of [[-58.466,-50.54],[-48.19,-31.569],[-30.16,-17.425],[-15.46,-5.656]]){
  border(plan,[a,-107.655],[b,-107.655],.891,3,.153,.308)
 }
 for(let [a,b]of [[-47.866,-33.481],[-32.416,-13.794],[-10.998,-4.274]]){
  border(plan,[a,-112.073],[b,-112.073],.814,4,.156,.326)
 }
 border(plan,[-2.056,-110.724],[-2.062,-112.05],.879,4,.157,.546)
 border(plan,[-7.622,-135.687],[-18.381,-135.687],1.113,1,.152,.387)
 border(plan,[-52.681,-135.683],[-33.342,-135.683],1.297,3,.15,.556)
 for(let x of [-50.968,-40.723,-35.34,-14.405,-9.208])plan.tree(x,-135.664,15,4.215,1.137,.073)
 border(plan,[5.254,-135.49],[7.742,-135.532],1.326,4,.158,.497)
 border(plan,[6.166,-131.95],[7.59,-133.832],1.309,1,.154,.513)
 flowerArch(plan)
 for(let t of [[-62.643,-106.941,15,6.473,1.882,.13],[-62.894,-113.938,14,6.963,2.531,.154],[-63.196,-117.09,14,7.144,2.146,.144],[-63.487,-119.912,14,6.384,1.936,.113]]){
  plan.tree(...t)
  install(plan,site(null,y).sub(t[0],t[1]),(p,_,l)=>{
   p.flat(0,.013,0,1.616,1.616,0x584c3c,M.SOIL)
   if(l)for(let k=0;k<4;k++){
    const b=p.sub(0,0,k*pi*.5)
    b.box(0,.036,.758,1.601,.053,.082,iron,M.METAL)
    for(let i=-6;i<=6;i++)b.flat(i*.113,.024,.552,.072,.379,0x55544d,M.METAL)
   }
  },null,1.228)
 }
 streetItem(plan,-63.231,-125.731,pi/2,'bikes',5,y)
 streetItem(plan,-56.231,-135.847,.049,'bikes',3,y)
 streetItem(plan,-16.325,-137.072,pi,'bench',2.113,y)
 streetItem(plan,-18.952,-137.039,pi,'bench',2.13,y)
 streetItem(plan,-31.184,-136.833,pi,'bench',2.36,y)
 streetItem(plan,5.638,-134.452,-1.601,'bench',1.761,y)
 streetItem(plan,-58.03,-111.936,.161,'bin',0,y)
 bollards(plan,[7.69,-114.762],[7.694,-113.053],2,y)
 bollards(plan,[7.93,-119.212],[7.93,-119.943],2,y)
 for(let [x,z]of [[-58.711,-115.866],[-57.488,-131.656],[-52.02,-138.714],[-25.797,-139.282],
   [-8.107,-138.663],[6.042,-135.681],[8.178,-118.447],[5.941,-109.048]])dish(plan,x,z,0,4.317,y)
 plan.stroll(-55.386,-109.794,1.272,-109.802,.477,16.44)
 plan.stroll(-60.568,-110.437,-60.911,-137.308,.612,14.943)
 plan.stroll(-54.633,-138.042,2.815,-137.961,.594,16.177)
}
// Alternating half fans. Each stave grows out of a narrow half ring at
// the bottom, straightens vertically, then opens over the central path.
function parasol(p,seed,l){
 const n=l===2?28:18,stops=[[.12,.013],[.149,1.941],[.231,2.637],[.417,3.237],
   [.857,3.902],[1.452,4.492],[2.352,5.013],[2.924,5.241]]
 const loc=(t,j)=>{
  const [r,h]=stops[j]
  return [r*cos(t),h,r*sin(t)]
 }
 for(let j=0;j<=n;j++){
  const a=(j/n*.967+.016)*pi
  let u=loc(a,0)
  for(let m=1;m<stops.length;m++){
   const v=loc(a,m)
   if(l||!(j%3))p.pipe(u,v,.018,iron,M.METAL,.017,4,false)
   if(j&&(m===3||m===5||m===7))p.pipe(loc(a-pi*.967/n,m),v,.021,steel,M.METAL,.021,4,false)
   u=v
  }
 }
 const R=rng(seed)
 for(let k=0;k<7;k++){
  let a=R.b(.311,2.903),u=loc(a,1)
  for(let j=1;j<7;j++){
   let b=loc(a,j+1)
   if(l)p.pipe(u,b,.024,0x644635,M.BARK,.012,5,false)
   if(j>=2&&(j<4||R()<.538)){
    const x=b[0]*.91,z=b[2]*.91+.059,h=b[1]+R.b(-.183,.025)
    bush(p,x,h,z,.283,.418,R.pick([0x385039,0x436b35,0x5b7439]),R,l)
    if(l)for(let i=0;i<8;i++)p.ball(x+R.b(-.246,.246),h+R.b(-.119,.393),z+R.b(.03,.247),R.b(.04,.069),R.pick([maroon,0xcd3860,0xed6580]),M.MATTE,.051,.052,5)
   }
   u=b
  }
 }
}
function fallLights(p,w,l){
 const n=Math.ceil(w/.517),pt=t=>[(t-.5)*w,4.556-2.724*t*(1-t),0]
 let a=pt(0)
 for(let i=1;i<=n;i++){
  const [x,y,z]=pt(i/n)
  if(l)p.pipe(a,[x,y,z],.01,0x554945,M.METAL,.01,4,false)
  if(i<n){
   if(l)p.pole(x,z,y-.081,.087,.028,iron,M.METAL,.021,5)
   p.ball(x,y-.119,z,.051,warm,M.GLOW,.068,.054,l===2?7:5)
  }
  a=[x,y,z]
 }
}
function flowerArch(plan){
 const lane=site(null,y)
 const path=[[-46.19,-112.069],[-39.881,-107.661],[-19.639,-112.068],[-10.392,-107.662]]
 let i=0
 for(let [x,z]of path){
  const t=lane.sub(x,z,z<-110?0:pi)
  plan.nav.push(g=>g.post(t,0,0,.331))
  install(plan,t,parasol,731+i++,3.523)
 }
 for(let i=0;i<17;i++){
  let x=-47.735+2.396*i
  const wall=u=>u>-44.372&&u< -37.274?-105.375:-106.963
  const end=x+1.159> -13.978&&x+1.159< -10.106?-115.82:-112.57
  const a=along(lane,[x,wall(x)],[x+1.159,end],0)
  const b=along(lane,[x+2.396,wall(x+2.396)],[x+1.159,end],0)
  install(plan,a,fallLights,a.len,a.len*.5+.153)
  install(plan,b,fallLights,b.len,b.len*.5+.153)
  if(i%2)plan.light(x,-109.813,3.775,.41)
 }
 for(let s of [-1,1])for(let i=0;i<17;i++){
  const t=lane.sub(-47.731+i*2.588,-109.806+s*1.761,s<0?0:pi)
  install(plan,t,(f,_,l)=>{
   f.box(0,.098,0,.141,.197,.197,tint(steel,.69),M.METAL)
   if(l)f.box(0,.172,.097,.117,.044,.021,warm,M.GLOW)
  },null,.176)
 }
}
