
import {M,pi,abs,min,clamp,rng,tint,coal} from './palette.js'
import {sash,lathe,stairs,pediment,skirt,spindles} from './carpentry.js'
import {blooms,pots} from './garden.js'
export function doorcase(f,o,l,room,transom,landing=1){
 let {trim,door:D,type,craft,mission,low,accent}=o
 const w=clamp(room-1.176,.94,1.108),W=w*.5+.117,light=room>2.039&&(o.classical||craft||type==='new')
 let frame=mission?tint(o.color,.83):trim
 let dark=tint(D,.63),warm=tint(D,1.183)
 f.box(0,1.133,.063,w+.247,2.286,.211,frame,mission?M.STUCCO:M.PLANK,29)
 f.front(0,1.064,.181,w+.023,2.118,dark)
 f.box(0,1.059,.192,w-.028,2.094,.037,D,M.PLANK)
 f.box(0,.052,.167,w+.189,.079,.351,o.foundation,M.STONE,31)
 if(!l)return
 if(light){
  for(let s of [-1,1]){
   let x=s*(W+.19)
   f.front(x,1.119,.075,.396,2.268,trim)
   sash(f,x,1.309,.089,.253,1.421,1,trim,l,-1,o.glass,false)
   for(let h of [.958,1.664])f.front(x,h,.187,.249,.034,trim)
  }
 }
 let out=w+.406+(light?.793:0)
 if(transom){
  sash(f,0,2.353,.048,out-.25,.343,light?3:1,trim,l,-2,0xeacfa2,false)
  f.box(0,2.604,.076,out,.119,.234,trim,M.PLANK,31)
 }else f.box(0,2.283,.082,out,.118,.227,frame,M.PLANK,31)
 if(mission){
  for(let j=-3;j<=3;j++)f.front(j*.136,1.075,.213,.018,2.074,dark)
  for(let h of [.441,1.642]){
   f.box(-.236,h,.226,.505,.064,.038,coal,M.METAL)
   for(let v of [-.446,-.154])f.ball(v,h,.251,.022,tint(coal,1.72))
  }
  f.front(0,1.51,.229,.318,.435,0x677272,M.WINDOW)
  for(let i=-1;i<=1;i++)f.box(i*.118,1.51,.258,.027,.47,.027,coal,M.METAL)
 }else if(type==='modern'){
  f.front(-.211,1.267,.216,.216,1.437,0xa2a9ae,M.GLASS)
  f.box(.381,1.089,.246,.035,.736,.053,0x93918c,M.CHROME)
 }else{
  const top=craft?1.68:1.486,high=craft?.494:.858
  f.box(0,top,.212,w-.193,high+.121,.027,warm,M.PLANK)
  f.front(0,top,.236,w-.303,high,0xa0a399,M.WINDOW,[0,0,1,1])
  if(l===2){
   for(let i of [-1,1]){
    f.box(i*.221,.568,.219,w*.361,.792,.026,dark,M.PLANK)
    f.box(i*.221,.568,.237,w*.318,.73,.023,warm,M.PLANK)
    f.front(i*.221,.567,.252,w*.25,.662,D,M.PLANK)
    f.front(i*(w-.303)/6,top,.253,.032,high,D)
    if(!craft)f.front(0,top+high*i/6,.255,w-.302,.029,D)
   }
   if(craft){
    f.box(0,1.344,.251,w-.102,.054,.173,warm,M.PLANK)
    for(let i=-2;i<=2;i++)f.box(i*.167,1.281,.25,.041,.087,.103,D)
   }
  }
 }
 f.front(w*.388,1.026,.26,.083,.234,0x4d4332,M.METAL)
 f.ball(w*.388,1.073,.298,.048,0xc59055,M.CHROME)
 if(l<2)return
 // Copper wall sconce and a doormat set off the threshold.
 let m=light?W+.635:W+.243
 if(m<room*.5-.08)for(let s of [-1,1]){
  f.box(m*s,1.815,.144,.153,.371,.219,0x4c4132,M.METAL)
  f.box(m*s,1.815,.183,.168,.256,.17,0xf4d7a7,M.GLOW)
  f.pole(m*s,.153,1.972,.127,.157,coal,M.METAL,.016,4)
 }
 const depth=min(.499,landing-.364)
 if(depth>.184)f.flat(0,.025,.369+depth*.5,w-.12,depth,0x654031,M.FABRIC)
}
export function post(q,y,h,o,l){
 const {craft,mission,trim,type}=o
 if(o.classical&&type!=='early'){
  lathe(q,0,0,y,h,type==='queen'?.111:.147,trim,l,type==='queen')
 }else if(craft||mission){
  let foot=min(h*.371,.909),w=mission?.459:.409
  let c=mission?o.color:o.side===M.SHAKE?o.accent:rng(o.door)()<.47?0x935742:0x86634d
  const m=mission?M.STUCCO:o.side===M.SHAKE?M.SHAKE:M.BRICK
  q.box(0,y+foot*.5,0,w+.082,foot,w+.083,c,m)
  q.box(0,y+foot,0,w+.17,.108,w+.186,mission?trim:0xb1a18b,M.STONE)
  let base=foot+y+.061
  if(mission)q.box(0,(base+y+h)/2,0,w,y+h-base,w,o.color,M.STUCCO)
  else for(let j=0;j<4;j++){
   let t=q.sub(0,0,j*pi*.5)
   const d=w*.43,D=w*.284
   t.b.quad(t.p(-d,base,d),t.p(d,base,d),t.p(D,y+h,D),t.p(-D,y+h,D),trim,M.PLANK)
  }
  q.box(0,y+h-.108,0,w+.057,.184,w+.045,trim,M.PLANK)
 }else{
  q.box(0,y+h*.5,0,.197,h,.196,trim,M.PLANK)
  for(let j of [.211,h-.105])q.box(0,y+j,0,.298,j<1?.422:.207,.297,trim,M.PLANK)
 }
}
export function portico(plan,o,l){
 let {id,f,dx,px,cover,width:W,d,ceiling:Y,top:B,gable,wide,depth,door}=plan
 if(!door)return
 let r=rng(id*4.912),q=f.sub(px,0),doorx=dx-px,H=Y-B,t=o.trim
 const railH=B>.611&&!o.mission,high=H>2.743&&!o.low&&!o.mission
 const pad=cover?W:min(W,1.824),tile=o.finish===M.TILE
 let floorMat=tile?M.TILE:o.classical||o.craft?M.PLANK:M.CONCRETE
 let floorColor=tile?0xb96646:floorMat===M.PLANK?r.pick([0x9c8170,0x786352,0x8d8c82,0x996358]):0xb9a893
 let platform=cover?q:f.sub(dx,0)
 if(depth>.467){
  platform.box(0,(B+.066)*.5,d*.502,pad-.099,B-.079,d+.028,tile?o.color:o.craft?0x895137:o.foundation,tile?M.STUCCO:o.craft?M.BRICK:M.STONE,29)
  platform.box(0,B-.044,d*.502,pad+.082,.096,d+.094,floorColor,floorMat,31)
  platform.box(0,B-.126,d-.017,pad+.057,.107,.11,tile?o.color:t,M.PLANK,29)
  stairs(f.sub(dx,d),clamp(pad-.37,1.26,1.783),B,l,t,railH,.295,tile?0xae6547:0xb0987a)
 }
 let room=min(plan.w-2*abs(dx),cover?W-2*abs(doorx):2.389)
 doorcase(f.sub(dx,.001,0,B),o,l,room,high,d)
 if(!cover)return
 const e=W*.5-.227,z=d-.189
 let edgeColor=tile?o.color:t
 q.box(0,Y-.058,d*.5,W+.272,.169,d+.261,edgeColor,tile?M.STUCCO:M.PLANK)
 q.box(0,Y-.132,z,W,.248,.235,edgeColor,tile?M.STUCCO:M.PLANK)
 if(gable){
  const h=min(1.67,W*(o.type==='tudor'?.47:o.craft?.191:.264))
  pediment(q,0,Y+.043,d+.31,W+.554,h,d+.481,t,o.color,o.shingles,l,o.craft?M.SHAKE:o.side)
  if(l&&h>.911){
   let u=Y+h*.371
   q.front(0,u,d+.36,.583,.349,t)
   for(let j=-1;j<=1;j++)q.front(0,u+.085*j,d+.375,.465,.051,tint(o.color,.57))
   if(o.craft)q.box(0,Y+h*.708,d+.415,.148,h*.359,.274,t)
  }
 }else{
  let rise=o.type==='modern'?.044:tile?.517:clamp(d*.235,.18,.559)
  skirt(q,0,W+.462,Y+.102,d+.321,-.162,rise,o.shingles,t,l,o.finish)
  for(let s of [-1,1]){
   let u=s*(W*.5+.126)
   q.b.tri(q.p(u,Y+.018,d+.257),q.p(u,Y+.018,-.066),q.p(u,Y+rise+.081,-.066),o.color,o.side,[q.u*s,0,q.v*s])
   if(tile&&l)q.pipe([u,Y+.121,d+.291],[u,Y+.134+rise,-.155],.076,o.shingles,M.TILE)
  }
 }
 let pillars=[-e,e]
 for(let s of [-1,1])if(e-s*doorx>3.005)pillars.push(doorx+s*1.207)
 pillars.sort((a,b)=>a-b)
 for(let x of pillars){
  post(q.sub(x,z),B,H-.127,o,l)
  if(l===2&&o.craft){
   for(let side of [-1,1])if((x+side*.634)*side<e)
    q.beam([x,Y-.748,z],[x+side*.575,Y-.154,z],.097,.118,t,M.PLANK)
  }
 }
 if(l&&railH){
  for(let j=1;j<pillars.length;j++){
   let lo=pillars[j-1],hi=pillars[j]
   if(doorx>lo&&doorx<hi)continue
   spindles(q,(hi+lo)*.5,z,B,hi-lo-.166,.791,t,l,o.type==='queen')
  }
  if(z>1.2)for(let s of [-1,1])spindles(q.sub(s*e,z*.5,pi*.5),0,0,B,z-.097,.798,t,l,false)
 }
 if(l===2&&d>1.23){
  let s=doorx>0?-1:1
  if(e+abs(doorx)>1.896)pots(q,s*(e-.548),z-.338,r,l,.934,r.pick(blooms),B+.025)
  if(o.craft&&r()<.68){
   q.pole(doorx,d*.511,Y-.552,.469,.016,coal,M.METAL)
   q.box(doorx,Y-.589,d*.511,.215,.316,.218,coal,M.METAL)
   q.box(doorx,Y-.592,d*.511,.221,.237,.221,0xffdeb3,M.GLOW)
  }
 }
}
