import {M,pi,sin,ceil} from '../palette.js'
import {glazing} from '../display.js'
import {sign} from '../atlas.js'
import {letters,brass,soffitLamp,glow,slab} from '../stanfordMall/shopfront.js'
import {desk,rack} from '../stanfordMall/retail.js'
import {form,handbag,folded,shoe} from '../stanfordMall/merch.js'
import {leafPot} from '../stanfordMall/salon.js'
import {install,block,pavement} from './structures.js'
import {sides,bronze,bone,walnut,gold,pane,dado,shopDoor,shell,furnishing,lamps,visit,sofa,sideTable,rug,cabinet} from './promenade.js'
import {album} from './prints.js'
import {edge} from './leases.js'
import {ralph as u,rOutline,rl} from './mPlan.js'

const sandstone=0xc89e7e,cream=0xf4ede0,seal=0x191e1c,claret=0x721f27
const rosewood=0x5b2c1b,navy=0x1e293f,pecan=0xbb8c59
const charcoal=0x1e1c19,dark=0x063628
const oxford=[cream,0xaac9dc,0x5d7b94,cream,navy,claret,0x3d5446,0xb4915e,cream,0x313b56]
const linen=[0xdfceb5,cream,0x643d2d,0xb8afa4,cream,0x3c3732,0xbc8b75,navy,claret]
const top=9.456,ceiling=4.182

export function lantern(f,l,x){
 f.box(x,2.847,.114,.226,.917,.219,seal,M.METAL)
 f.box(x,2.848,.219,.116,.687,.062,0xffe6bc,M.GLOW)
 if(!l)return
 for(let t of sides)f.box(x+.093*t,2.844,.229,.018,.86,.066,brass,M.CHROME)
}
function steelSign(q,w,high=false){
 q.box(0,0,.037,w,high?.841:.448,.137,seal,M.METAL)
 q.box(0,-.012,.11,w-.082,high?.786:.402,.016,0x272821,M.METAL)
 letters(q,0,-.006,.123,w*.876,high?.432:.176,'RALPH LAUREN',0xe3ca89,'Fraunces',540,5,false,.018)
}
export function sunshade(f,l,x,w,y,d,green=false){
 const n=ceil(w/2.041),c=green?dark:charcoal
 f.flat(x,y,d*.5,w,d,green?dark:0x5c0000,green?M.METAL:78,[0,0,1,1])
 f.box(x,y,d,w+.06,.13,.112,c,M.METAL)
 f.box(x,y,-.063,w+.036,.164,.165,c,M.METAL)
 for(let i=0;i<=n;i++){
  const X=x+(i/n-.5)*w
  f.box(X,y,d*.5,.054,.099,d,c,M.METAL)
  if(i===0||i===n||n>=4&&i%2===0){
   f.pipe([X,y,d*.921],[X,y+1.734,.032],.023,c,M.METAL)
   f.box(X,y+1.74,.054,.188,.185,.127,c,M.METAL)
  }
  if(l&&i<n)soffitLamp(f,X,y-.032,d*.537,l,c,.048)
 }
}
export function stone(p,l,w){
 // Narrow piers carry through both stories behind the projecting frame.
 dado(p,0,w,top,sandstone,l,1.262,0,.004,M.TRAVERTINE)
 p.box(w/2,.371,.019,w,.749,.148,0xdad2bf,M.LIMESTONE)
 if(l)for(let j=1;j<8;j++)p.box(w*.5,.712+1.067*j,.011,w,.014,.015,0x937456,M.STONE)
}
export function upper(q,l,x,w,n,high=false){
 q.box(x,5.993,-.257,w,4.749,.239,cream,M.LIMESTONE)
 for(let j=0;j<n;j++){
  const t=x+((j+.5)/n-.5)*w
  q.box(t,6.234,-.104,w/n-.039,3.88,.137,0xc9c5c2,M.MATTE)
  q.front(t,6.227,-.028,w/n-.092,3.781,0xbdd3d6,M.WINDOW)
  if(l){
   q.box(t+w/n*.5,6.203,-.036,.059,4.003,.118,cream,M.METAL)
   q.box(t,7.301,-.014,w/n-.053,.036,.063,cream,M.METAL)
  }
 }
 q.box(x,8.904,-.102,w,1.311,.211,sandstone,M.TRAVERTINE)
 q.box(x,9.509,.027,w+.069,.178,.233,0xa47753,M.LIMESTONE)
 q.box(x,3.868,-.069,w,.723,.096,cream,M.STUCCO)
 sunshade(q,l,x,w+.517,4.256,high?2.181:1.842)
 if(high)steelSign(q.sub(x,.053,0,5.067),4.782,true)
}
function fashions(p,l,w,d,k){
 p.box(0,.173,0,w,.366,d,cream,M.LIMESTONE)
 p.box(0,1.97,d*.499,w,3.835,.079,0xb69a7a,M.MAPLE)
 for(let s of sides)p.box(s*w*.5,1.952,0,.091,3.853,d,cream,M.LIMESTONE)
 const n=w>3.211?3:2
 for(let i=0;i<n;i++){
  const t=p.sub((i-(n-1)*.5)*w/(n+.31),-.074,i*.132-.215,.359)
  const c=[navy,claret,0xccae8a,0x62686a,0x7d6149,cream][(i+k)%6]
  form(t,l,c,k%2===1&&i<2,1.087)
  if(l){
   for(let s of sides)shoe(t.sub(.112*s,.05,-s*.115),s>0?rosewood:0x4f392b,l,.845,false)
   if((k+i)%3===2)handbag(t.sub(.288,.164,-.259,.836),claret,l,.923,2)
   soffitLamp(p,(i-(n-1)*.5)*w/(n+.23),3.488,-.379,l,seal,.066)
  }
 }
}
function arboretum(f,_,l){
 let x=0
 for(let [j,w]of [1.022,4.009,.917,4.007,.934,1.313,.662].entries()){
  const q=f.sub(x,0)
  if(j%2===0){
   stone(q,l,w)
   if(j!==0)lantern(q,l,w/2)
  }else{
   upper(q,l,w/2,w,j===5?1:2)
   glazing(q,w/2,w,.063,3.581,j===5?1:3,seal,l,-.187,2.943,.046,.441)
   if(j===5){
    q.box(w*.5,1.785,-.471,w,3.586,.125,0x362c22,M.MAPLE)
    sign(q,w*.5,1.766,-.376,w*.747,.429,'RL',brass,'Fraunces',600,-3)
   }else{
    fashions(q.sub(w*.5,-.911,pi),l,w-.053,1.267,j+2)
    if(j===3)steelSign(q.sub(w*.5,0,0,3.278),2.736)
   }
  }
  x+=w
 }
}
function returnFront(q,w,l){
 const {entry,width}=u
 for(let s of sides){
  const t=q.sub(s<0?0:w-1.091,0)
  stone(t,l,1.091)
  lantern(t,l,.545)
  const a=s<0?1.091:entry+width*.5,b=s<0?entry-width*.5:w-1.091
  glazing(q,(a+b)*.5,b-a,.092,3.586,2,seal,l,-.221,2.987,.048,.354)
  fashions(q.sub((a+b)*.5,-.873,pi),l,b-a-.047,1.197,s===1?0:3)
 }
 upper(q,l,w/2,w-2.182,4,true)
 shopDoor(q,u,l,3.573,seal,-.219,brass,2.947)
 steelSign(q.sub(entry,0,0,3.272),2.371)
}
function nearCafe(p,w,l){
 stone(p,l,.722)
 stone(p.sub(w-.781,0),l,.781)
 upper(p,l,w*.5,w-1.501,2)
 lantern(p,l,w-.349)
 glazing(p,w*.5,w-1.522,.079,3.593,2,seal,l,-.144,2.926,.043,.397)
 fashions(p.sub(w*.5,-.852,pi),l,w-1.599,1.194,4)
}
function library(q,l,w,d,k){
 const fabric=k?oxford:linen
 q.box(0,1.791,.057-d*.5,w,3.587,.125,rosewood,M.MAPLE)
 for(let z of [.241,2.618,3.268])q.box(0,z,0,w,.132,d,rosewood,M.MAPLE)
 for(let s of sides)q.box((w/2-.046)*s,1.746,0,.091,3.491,d,rosewood,M.MAPLE)
 rack(q.sub(0,.051),w-.199,l,fabric,3,brass,2.216,true)
 for(let i=-2;i<=2;i++)if(l){
  const t=q.sub(i*w*.173,.039,0,2.693)
  if(i%2)handbag(t,fabric[4-i],l,.971,2)
  else for(let j=0;j<3;j++)folded(t.sub(0,0,0,j*.091),0,0,fabric[3+i+j],l)
 }
 if(l)q.box(0,2.548,.126,w-.223,.02,.107,glow,M.GLOW)
}
function display(f,l,w,d,k){
 const cloth=k?oxford:linen
 f.box(0,.164,0,w-.137,.216,d-.139,rosewood,M.MAPLE)
 for(let s of sides)for(let t of sides)f.box(s*(w*.5-.14),.474,t*(d*.5-.111),.081,.821,.081,rosewood,M.MAPLE)
 f.box(0,.844,0,w,.074,d,pecan,M.MAPLE)
 for(let i=-2;i<=2;i++){
  const p=f.sub(i*w*.184,.059,sin(i)*.115,.881)
  if(i===0)handbag(p,claret,l,1.24,2)
  else if(i%2)for(let j=0;j<3;j++)folded(p.sub(0,0,.021*j,.077*j),0,0,cloth[j+3+i],l,.344,.081,.504)
  else if(l)for(let x of [-.073,.073])shoe(p.sub(x,.033,.129),rosewood,l,1.116,false)
 }
}
function caseBack(p,l,w,d,k){
 p.box(0,1.976,.017,w,3.27,.073,0xb58c68,M.MAPLE)
 for(let i=0;i<4;i++){
  const x=(((i+.5)/4)-.5)*w
  album(p,x,2.127,.084,w*.216,1.112,k+i,l)
  p.box(x,2.95,.201,w*.141,.064,.116,brass,M.CHROME)
  p.box(x,2.95,.132,.029,.036,.191,brass,M.CHROME)
  if(l)p.box(x,2.917,.212,w*.121,.012,.076,glow,M.GLOW)
 }
 p.box(0,.931,.061,w+.043,.098,.065,rosewood,M.MAPLE)
 p.box(0,3.614,.064,w+.017,.063,.118,rosewood,M.MAPLE)
}
function store(plan){
 const q=u.q
 const sideDoor=2.051
 shell(plan,u,{front:3,skip:[3],height:ceiling,paving:M.STRIP_OAK,finish:0xc29b71,wallColor:cream,more:{3:[sideDoor,2.224]}})
 const put=(...r)=>furnishing(plan,u,...r)
 install(plan,q.sub(6.432,0),(p,_,l)=>arboretum(p.sub(-6.432,0),_,l),null,7.392)
 const main=edge(q,u.p,1),side=edge(q,u.p,2)
 install(plan,main,(p,_,l)=>returnFront(p,main.len,l),null,main.len+.22)
 install(plan,side,(p,_,l)=>nearCafe(p,side.len,l),null,side.len+.63)
 block(plan,q.sub(6.423,-.706),12.845,1.559)
 for(let s of sides)block(plan,main.sub(u.entry+s*2.946,-.731),3.489,1.514)
 block(plan,side.sub(side.len*.5,-.706),side.len,1.477)
 // Three rooms wrap the service counter. The opening through the north
 // partition leads directly into Ralph’s Coffee.
 for(let [x,z,w,d]of [[.135,-17.267,.269,6.39],[4.876,-18.965,9.217,.173],[-4.557,-14.276,9.116,.151]]){
  put(x,z,0,w,d,(p,l,w,d)=>p.box(0,ceiling/2,0,w,ceiling,d,cream,M.STUCCO))
 }
 for(let j=0;j<3;j++)put(.634,-3.593-3.057*j,-pi*.5,2.746,.737,library,0)
 for(let j=0;j<2;j++)put(.644,-12.94-j*3.033,-pi*.5,2.788,.736,library,1)
 put(3.023,-1.515,pi,3.811,.084,caseBack,1,false)
 put(7.408,-1.515,pi,3.851,.084,caseBack,3,false)
 put(17.86,-8.726,pi*.5,2.561,.084,caseBack,2,false)
 for(let [x,z,a]of [[10.474,-5.698,.781],[12.374,-3.82,.781],[9.812,-8.004,0]]){
  put(x,z,a,.171,.168,(p,l)=>{
   p.box(0,2.12,0,.171,4.177,.168,rosewood,M.MAPLE)
   for(let y of [.254,3.943])p.box(0,y,0,.217,.116,.202,gold,M.METAL)
   p.box(0,3.694,.043,2.644,.274,.201,rosewood,M.MAPLE)
  })
 }
 put(4.852,-18.369,0,7.37,.696,cabinet,[rosewood,gold,oxford,'folded',4,3.467,pecan])
 put(9.033,-15.971,pi*.5,3.495,.781,library,1)
 put(9.001,-12.149,pi*.5,2.831,.771,library,1)
 put(5.036,-14.853,0,3.207,1.165,display,1)
 put(5.068,-11.681,0,3.746,.944,display,1)
 put(4.815,-3.301,0,7.328,3.239,(p,l,w,d)=>rug(p,w,d,0xa96853,navy,2),null,false)
 put(5.83,-3.27,0,3.045,.861,display,0)
 put(3.151,-4.849,.626,1.044,.776,sofa,[0xab754a,walnut])
 put(3.522,-2.527,-1.314,.713,.891,sofa,[0xab754a,walnut])
 put(2.274,-3.557,0,1.089,1.084,sideTable,[bone,walnut])
 put(4.832,-8.601,0,3.225,1.275,(p,l,w,d)=>desk(p,l,w,d,rosewood,M.MAPLE,pecan,'RALPH LAUREN',cream))
 put(9.841,-6.349,pi*.5,2.622,.831,display,0)
 put(13.222,-8.421,0,3.024,.883,display,0)
 put(15.634,-6.541,0,1.172,.822,(p,l)=>form(p,l,navy,true,1.017))
 put(11.033,-2.929,0,.78,.781,(p,l)=>leafPot(p,l,1.423,bronze))
 lamps(plan,u,[[2.011,-2.091,2.011,-17.161,8],[6.722,-2.253,6.722,-16.687,8],[10.753,-2.181,16.659,-8.28,5],[11.44,-9.528,17.297,-9.523,4],[8.03,-4.373,8.021,-17.577,6]],ceiling,.076,cream)
 visit(plan,u,[[3.016,-7.477,-.872,29],[4.561,-9.645,1.347,38,navy],[5.617,-7.044,-1.33,27],[3.032,-13.645,-1.179,23],[5.661,-16.538,1.445,28],[7.536,-12.135,.421,35],[11.923,-6.913,-1.258,34],[8.469,-3.318,2.974,33]])
}
export function polo(plan){
 plan.envelope(rOutline.map(p=>rl(...p)),'#c8a68c')
 const q=u.q
 install(plan,q.sub(5,-11),(p,_,l)=>{
  const path=rOutline.map(([x,z])=>[x-5,z+11])
  slab(p,path,8.451,.274,0xb1aaa0,M.ROOF)
  for(let j=3;j<rOutline.length;j++){
   const e=edge(p,path,j)
   pane(e,0,e.len,9.469,0xd5c6b0,0,3.981,.191,M.STUCCO)
   e.box(e.len*.5,9.477,0,e.len+.171,.148,.22,0x877262,M.METAL)
  }
 },null,21.793)
 pavement(plan,[[23.318,-24.769],[23.318,-7.098],[13.966,4.818],[-9.819,4.818],[-9.828,-24.784]].map(p=>rl(...p)),0xd1c7b5,.151,M.AGGREGATE)
 store(plan)
}
