// The north-west eaves are shared by the corner, Sprinkles and the
// adjacent display wall. LiDAR puts the metal top at 6.65 m on this run.
import {M,pi,tint,sin} from '../palette.js'
import {sign} from '../atlas.js'
import {glass} from '../display.js'
import {site} from '../stanfordMall/axis.js'
import {slab} from '../stanfordMall/shopfront.js'
import {install,block} from './structures.js'
import {pane,sides} from './promenade.js'
import {appleFrame} from './leases.js'
import {inM} from './mPlan.js'
const frame=appleFrame(null)
const black=0x27282c,aluminum=0x747372,metal=0x969893,steel=0x54534e
const sand=0xcfbe9e,cedar=0xad653f,pale=0xeee4d2,warm=0xe8be71,lead=0x737267

function soffit(q,w,l){
 const y=6.145,d=3.672
 q.box(0,y+.161,d*.5-.049,w,.322,d+.102,metal,M.METAL)
 q.box(0,y+.089,d,w,.418,.254,steel,M.METAL)
 q.box(0,y-.079,d*.5-.006,w,.118,d-.063,0x6c4027,M.MAPLE)
 for(let s of sides)q.box(s*(w*.5-.127),y+.071,d*.5,.249,.473,d,steel,M.METAL)
 if(!l)return
 for(let j=0;j<26;j++)q.box(0,y-.142,.044+j*.138,w-.416,.028,.13,tint(cedar,1+.087*sin(j*73.91)),M.MAPLE)
 for(let i=-4;i<=4;i++)for(let z of [.967,2.83]){
  q.pole(i*2.914,z,y-.187,.032,.101,steel,M.METAL,.103,10)
  q.pole(i*2.914,z,y-.192,.009,.072,0xffead3,M.GLOW,.071,9)
 }
}
function post(p,_,l){
 p.box(0,3.027,0,.438,6.068,.356,steel,M.METAL)
 p.box(0,.172,0,.481,.344,.408,aluminum,M.METAL)
 for(let s of sides){
  p.box(s*.211,3.186,0,.052,5.706,.398,0x838184,M.METAL)
  if(l)p.box(s*.17,3.186,.182,.01,5.702,.021,black,M.METAL)
 }
}
function utilityDoor(p,w,h,lock=true){
 p.box(0,h/2,.015,w+.129,h+.039,.086,steel,M.METAL)
 for(let s of sides){
  p.box(s*w*.253,h*.497,.057,w*.496,h-.045,.053,lead,M.METAL)
  p.box(s*.119,1.121,.107,.046,.267,.072,metal,M.METAL)
  if(lock){
   p.box(s*w*.249,.541,.096,w*.399,.67,.023,steel,M.METAL)
   for(let i=0;i<12;i++)p.box(s*w*.249,.231+i*.057,.116,w*.393,.016,.029,metal,M.METAL)
  }
 }
 p.box(-w*.224,1.581,.101,.424,.163,.031,black,M.METAL)
 sign(p,-w*.224,1.586,.122,.374,.086,'SERVICE',pale,'Avenir Next',651,2)
}
function services(p,_,l){
 const w=10.172
 pane(p,0,w,9.106,0xc7b69c,-.068,0,.36,M.STUCCO)
 p.box(w*.5,9.107,-.115,w,.073,.342,metal,M.METAL)
 p.box(w*.5,.252,-.051,w,.523,.098,lead,M.STONE)
 utilityDoor(p.sub(1.432,-.028),1.982,2.569)
 utilityDoor(p.sub(4.587,-.018),2.255,2.828,false)
 p.box(7.737,1.78,0,3.18,3.561,.057,steel,M.METAL)
 p.box(7.737,1.675,.036,2.913,3.346,.034,0xb9b6a7,M.METAL)
 if(l)for(let j=0;j<25;j++)p.box(7.737,.082+j*.133,.061,2.91,.019,.024,aluminum,M.METAL)
 p.box(7.737,3.372,.394,3.478,.163,1.394,steel,M.METAL)
 for(let x of [.411,2.881,6.124,9.327]){
  p.box(x,3.172,.013,.278,.299,.247,steel,M.METAL)
  p.box(x,3.074,.04,.223,.047,.234,warm,M.GLOW)
  if(l){
   p.pole(x,.487,.007,.981,.071,steel,M.METAL,.071,9)
   p.pole(x,.487,.84,.117,.074,warm,M.METAL,.074,8)
  }
 }
 for(let x of [.181,2.783,9.724])p.box(x,4.407,-.042,.032,8.815,.043,metal,M.METAL)
 p.box(4.695,4.283,-.038,8.466,.858,.094,sand,M.STUCCO)
}
// A blank service-facing wall behind the Sephora sales floor on the
// current lease plan. Do not add another public door for the old tenant.
function reveal(p,_,l){
 const w=8.299
 pane(p,0,w,9.079,sand,.084,0,.476,M.STUCCO)
 p.box(w/2,9.071,.041,w,.098,.237,metal,M.METAL)
 p.box(w/2,2.974,.146,w-.333,5.947,.158,0xd0b698,M.LIMESTONE)
 p.box(w/2,.186,.244,w-.426,.372,.131,0x97836c,M.TRAVERTINE)
 for(let i=0;i<3;i++){
  const f=p.sub(1.713+i*2.433,.262)
  f.box(0,2.474,0,2.318,3.957,.104,aluminum,M.METAL)
  f.front(0,2.474,.064,2.209,3.831,0xb48d65,M.FLUTED_METAL,[0,0,79,3.83])
  f.box(0,4.532,.091,2.317,.065,.432,steel,M.METAL)
  f.box(0,4.487,.218,1.972,.019,.068,0xffe8bd,M.GLOW)
  glass(f,0,2.215,.549,4.39,.12,.344)
 }
}
function link(plan,p,h=8.791){
 const x=p[0][0],z=p[0][1]
 const ring=p.map(([X,Z])=>[X-x,Z-z])
 const q=site(null,.162).sub(x,z)
 plan.envelope(p,'#b9ae98')
 install(plan,q,(f,_,l)=>slab(f,ring,h-.554,.168,0xaea99a,M.ROOF),null,Math.max(...ring.map(([a,b])=>Math.hypot(a,b)))+.471)
}
export function arboretum(plan){
 const e=frame.sub(61.029,-52.176,pi)
 install(plan,e,soffit,26.398,14.116)
 for(let x of [48.021,55.262,63.218,73.983]){
  const p=frame.sub(x,-55.737,pi)
  install(plan,p,post,null,.509)
  block(plan,p,.461,.42)
 }
 const service=frame.sub(25.143,-52.176,pi)
 install(plan,service,services,null,10.936)
 block(plan,service.sub(5.081,-3.861),10.166,7.918)
 for(let x of [.411,2.881,6.124,9.327])block(plan,service.sub(x,.487),.167,.167)
 const wall=frame.sub(58.25,-52.176,pi)
 install(plan,wall,reveal,null,8.675)
 block(plan,wall.sub(4.149,.172),8.283,.517)
 link(plan,[[14.971,-52.176],[25.143,-52.176],[25.143,-40.561],[30.482,-40.561],[30.482,-39.311],[32.476,-39.311],[32.476,-38.002],[39.223,-38.002],[39.223,-35.625],[37.562,-35.625],[37.562,-36.846],[25.143,-36.846],[25.143,-31.333],[22.521,-31.333],[22.521,-32.256],[23.433,-32.256],[23.433,-36.221],[17.987,-36.221],[17.987,-45.164],[14.971,-45.164]].map(t=>inM(...t)),9.016)
}
