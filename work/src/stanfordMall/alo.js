// BB-1130A. The black signs are only 36 inches wide. The main opening
// is a six-panel folding wall. Rounded south-facing fitting-room openings
// turn off a second aisle with its own door to El Camino Walk.
import {M,pi,TAU,sin,cos,min,max,abs,tint,rng} from '../palette.js'
import {pic,sign} from '../atlas.js'
import {entry,glass,glazing} from '../display.js'
import {site,point,along,range} from './axis.js'
import {rail,wall,milk,brass,chrome,soffitLamp,openPair,barrier,span,slab} from './shopfront.js'
import {head,roundFront,aloFoot,northZ,aloGate,aloWest,aloMain,aloSide,east,front,gs,EE,at} from './gardenPlan.js'
import {fasciaY} from './gardenShell.js'
import {fill,lamp,worker,box,stand,rack,display,runway,rounded,rackway,desk,lampwell} from './retail.js'
import {stack,form,folded,shoe} from './merch.js'

const sand=0xdbc7af,bone=0xf6f4ef,birch=0xe6c596,black=0x171815,trim=0x665349
const cloud=0xefe8e0,putty=0x9c8f84,pearl=0xeee7dd,brun=0x79584a,slate=0x4e5255
const yoga=[0x252627,0x4b4d50,0xa5a4a0,0xeae7df,0xd4cabc,0xa78e87,0x8d6667,0x472635]
const jog=[0x182121,0x444744,0x384037,0x6d7362,0xecdfdb,0xd5d7cd,0x6f7c80,0x2e343b]
const soft=[0x675052,0xad8e82,0xeee8dd,0xe5d3cf,0x574247,0xc1bcb1]
const top=4.013,base=.396,t=3.117,main=6.147
function script(){
 return pic('ssc.alo',238,158,(g,w,h)=>{
  g.lineWidth=23;g.strokeStyle='#fff'
  const line=(x,y,Y)=>{g.beginPath();g.moveTo(x,y);g.lineTo(x,Y);g.stroke()}
  for(let x of [51,187]){g.beginPath();g.arc(x,104,38.7,0,TAU);g.stroke()}
  line(90,103,154);line(121,5,154)
 })
}
function mark(q,x,z,l,blade=false){
 if(blade){
  const a=q.sub(x,z)
  for(let y of [3.479,3.822])a.box(0,y,.184,.042,.039,.361,black,M.METAL)
  a.box(0,3.658,.449,.162,.609,.609,black,M.METAL)
  if(l)for(let s of [-1,1])a.sub(-.083*s,.449,pi*.5*s).front(0,3.663,0,.444,.295,milk,M.LIT,script())
 }else{
  q.front(x,3.749,z,.924,.619,0xfffbf3,M.LIT,script())
  q.front(x,3.749,z+.073,.923,.616,black,M.SIGN,script())
 }
}
function reveal(f,a,b,y=base,Y=top){
 f.box((a+b)*.5,y+.017,-.147,b-a,.044,.496,sand,M.TRAVERTINE)
 f.box((a+b)*.5,Y-.013,-.138,b-a,.04,.427,birch,M.MAPLE)
 for(let x of [a,b]){
  f.box(x,(Y+y)*.5,-.153,.125,Y-y,.437,birch,M.MAPLE)
  f.box(x,(Y+y)*.5,.061,.092,Y-y,.021,trim,M.METAL,15)
 }
}
function shopWindow(f,a,b,n,l,curved=false){
 wall(f,a,b,top,fasciaY-top,bone,M.STUCCO,.366)
 wall(f,a,b,0,base,bone,M.STUCCO,.408)
 rail(f,a,b,base,.428,.051,birch,-.168,M.PLANK)
 if(!curved){
  reveal(f,a,b)
  glazing(f,(a+b)*.5,b-a,base+.031,top-.041,n,birch,l,-.219,0,.023,.36)
 }else{
  glass(f,(a+b)*.5,b-a,base+.033,top,-.222,.474)
  if(l===2)f.box(a,2.173,-.211,.017,top-base,.033,0xb0ae9f,M.METAL,15)
 }

}
function foldedDoor(f,l){
 const x=-aloMain,a=x-main*.5,b=x+main*.5
 wall(f,a,b,top,fasciaY-top,bone,M.STUCCO,.348)
 reveal(f,a,b,.011)
 glazing(f,x,main,t,top,3,birch,l,-.243,0,.037,.317)
 f.box(x,3.106,.268,main+.087,.103,1.146,0x363832,M.METAL)
 f.box(x,3.063,.299,main+.041,.081,1.074,0xe2bf8f,M.MAPLE,47)
 f.box(x,.012,-.168,main,.029,.428,0xbfb8ac,M.METAL,31)
 for(let s of [-1,1]){
  let u=x+s*(main*.5-.144)
  for(let i=0;i<3;i++){
   let q=f.sub(u-s*.216*i,i%2?.682:-.253,i%2?-pi/2-.069*s:pi/2+.069*s)
   for(let u of [0,.949])q.box(u,1.509,0,.068,2.99,.083,birch,M.MAPLE,15)
   for(let y of [.118,2.966])q.box(.477,y,0,.939,.164,.087,birch,M.MAPLE,31)
   glass(q,.477,.87,.183,2.911,.001,.376)
   if(i===2)q.pole(.842,-.073*s,.923,.688,.019,trim,M.METAL,.019,7)
  }
 }
 if(l)for(let u of [-1.911,0,1.911])soffitLamp(f,x+u,3.023,.497,l,trim,.044)
}
function outside(q,l){
 const f=front(q.b,0),b=east(q.b)
 const left=-aloMain-main*.5,right=-aloMain+main*.5
 foldedDoor(f,l)
 wall(f,-head[0],left,0,fasciaY,bone,M.STUCCO,.351)
 wall(f,right,16.811,0,fasciaY,bone,M.STUCCO,.351)
 wall(f,21.011,-aloWest,0,fasciaY,bone,M.STUCCO,.351)
 shopWindow(f,16.811,21.011,2,l)
 mark(f,16.184,.053,l,true)
 // Curved flagship windows. The wall and glass follow the same radii as
 // the office above. Two vertical joints close the arc at the door.
 for(let i=0;i<roundFront.length-1;i++){
  let s=along(q,roundFront[i+1],roundFront[i]),r=s.len/2
  if(i<2||i>15)wall(s,-r-.032,r+.032,0,fasciaY,bone,M.STUCCO,.428,.009)
  else{
   wall(s,-r-.014,r+.014,top,fasciaY-top,bone,M.STUCCO,.294)
   wall(s,-r-.014,r+.014,0,base,bone,M.STUCCO,.312)
   rail(s,-r,r,base-.018,.231,.036,birch,-.11,M.MAPLE)
   glass(s,0,s.len-.009,base,top,-.167,.396)
   if(l&&i%2===1)s.box(r-.013,2.214,-.178,.022,3.613,.047,0xb5ada0,M.METAL,15)
   if(i===2||i===15)s.box(i===2?r:-r,2.219,-.258,.147,3.676,.596,birch,M.MAPLE)
   if(i===5||i===12)s.pole(0,-.646,base,top-base,.139,bone,M.STUCCO,.139,12)
   rail(s,-r,r,top+.011,.559,.044,birch,-.238,M.MAPLE)
   rail(s,-r,r,base-.047,.411,.052,birch,-.377,M.MAPLE)
  }
 }
 // Each tangent pier is wider than the mark.
 const fan=along(q,roundFront[1],roundFront[0])
 mark(fan,-.193,.047,l)
 const edge=along(q,roundFront.at(-1),roundFront.at(-2))
 mark(edge,.137,.054,l)
 const a=aloSide-1.095,X=aloSide+1.095
 wall(b,42.824,a,0,fasciaY,bone,M.STUCCO,.376)
 wall(b,X,EE,0,fasciaY,bone,M.STUCCO,.376)
 wall(b,a,X,top,fasciaY-top,bone,M.STUCCO,.376)
 reveal(b,a,X,.017)
 openPair(b,aloSide,-.191,X-a,top,birch,l,{split:2.923,silver:trim})
 if(l)mark(b,X+.89,.11,l,true)
}
function fittings(q,l){
 const f=q.sub(-12.824,20.098)
 const w=8.594,h=3.342
 f.box(0,h/2,-1.061,w,h,2.122,0xe7d4bd,M.TRAVERTINE)
 rail(f,-w/2,w/2,h,.234,.089,birch,-.058,M.PLANK)
 for(let i=0;i<5;i++){
  let t=f.sub((i-2)*1.597,.018)
  lampwell(t,0,.018,.008,1.322,2.64,.142,pearl,l)
  t.arch(0,.018,.074,1.314,2.621,0x8b8175,M.FABRIC,11)
  for(let j=0;j<12;j++){
   let x=(j-5.5)*.102
   t.box(x,1.081,.092,.118,2.034,.078+(j%2)*.062,j%2?0xa69586:0xb4a597,M.FABRIC,31)
  }
  t.box(0,2.113,.099,1.268,.039,.086,putty,M.METAL)
  t.box(.682,1.261,.063,.083,.181,.08,0x9f846f,M.METAL)
 }
 let n=f.sub(0,-2.144,pi)
 n.box(0,1.834,.04,7.796,2.74,.113,cloud,M.STUCCO)
 n.front(0,2.19,.108,1.284,.839,black,M.SIGN,script())
 const v=q.sub(-12.847,16.133,pi)
 rounded(v,.063,.924,6.951,.859,.241,0xddd1bf,M.TRAVERTINE)
 rounded(v,.981,.079,6.991,.871,.219,bone,M.LIMESTONE)
 for(let i of [-1,1]){
  let a=v.sub(i*1.734,0,0,.997)
  a.box(0,.18,0,.343,.246,.067,black,M.METAL)
  a.box(0,.104,0,.071,.161,.083,chrome,M.METAL)
  a.box(0,.184,.041,.311,.214,.008,0x76827c,M.GLASS)
 }
 if(l===2){
  for(let i=-3;i<=3;i++)v.pole(.137*i,-.04,1.053,.234,.052,i%2?0x514d42:0xe9ecdf,M.METAL,.05,8)
  for(let i=0;i<9;i++)n.box(-3.622+i*.902,1.819,.011,.068,2.168,.04,0xdfcdb8,M.MAPLE)
 }
}
const racks=[
 [-22.367,12.159,4.519,-pi*.5,0,1],[-22.401,16.779,3.606,-pi*.5,1,1],
 [-22.326,21.198,2.48,-pi*.5,0,1],[-17.322,13.815,2.746,-pi*.5,1],
 [-5.262,22.329,3.788,0,2,1],[-4.301,15.292,2.834,-pi*.25,0],[-8.601,12.935,1.473,pi*.5,1],
 [-14.431,14.15,1.383,0,0],[-11.336,14.135,1.581,0,0]
]
const tables=[
 [-20.091,12.504,1.757,1.389,0],[-20.129,15.101,1.703,1.447,0],
 [-20.128,19.751,2.767,1.315,pi*.5],[-12.703,12.058,3.032,1.423,0],
 [-6.033,15.612,1.746,1.604,0],[-4.561,18.448,2.591,.991,pi*.5]
]
const models=[
 [-18.967,9.722,.063,0],[-19.969,9.956,-.238,1],
 [-5.941,10.913,.219,2],[-4.997,11.57,.702,0],[-3.956,12.486,1.091,1],
 [-1.793,15.266,1.431,0],[-1.618,16.272,1.688,1]
]
function activeModel(q,l,style){
 const c=style===0?black:style===1?0xbba8a5:0xeee5e0
 let k=style===1?.954:1,b=style===0?0x44423f:style===1?0x805f65:0x453d39
 q.pole(0,0,0,.031,.241,chrome,M.METAL,.24,9)
 q.pole(0,0,.922*k,.367*k,.117,c,M.FABRIC,.174,11)
 q.ball(0,1.254*k,0,.203,c,M.FABRIC,.144,.092,8)
 q.pole(0,0,1.274*k,.159,.069,bone,M.MATTE,.076,8)
 q.ball(0,1.54*k,.009,.104,bone,M.MATTE,.142,.101,10)
 q.pole(0,0,.805*k,.141,.172,b,M.FABRIC,.142,10)
 for(let s of [-1,1]){
  let x=.079*s,a=style===2?s*.161:s*.108,z=s===1?.079:-.063
  q.pipe([x,.813*k,0],[a,.412*k,z],.094,b,M.FABRIC,.06,7)
  q.pipe([a,.451*k,z],[a+.012,.098*k,z],.062,b,M.FABRIC,.033,7)
  shoe(q.sub(a+.018,z,-s*.178,.032),pearl,l,.956,false)
  let A=[s*.195,1.264*k,0],B=[s*.263,.997*k,-.021]
  q.pipe(A,B,.065,c,M.FABRIC,.049,7)
  q.pipe(B,[s*.184,.795*k,.051],.047,bone,M.MATTE,.032,6)
  q.ball(s*.19,.773*k,.071,.037,bone,M.MATTE,.067,.041,7)
 }
 if(l===2){
  q.front(.068,1.263*k,.105,.079,.052,style===0?milk:black,M.SIGN,script())
  q.front(.077,.901*k,.16,.054,.038,milk,M.SIGN,script())
 }
}
function floor(q,l){
 wall(q,aloWest,aloGate[0],0,5.88,cloud,M.STUCCO,.321,aloGate[1])
 q.box(aloWest+.067,2.947,(northZ+aloGate[1])*.5,.129,5.889,aloGate[1]-northZ,cloud,M.STUCCO,15)
 fittings(q,l)
 for(let [x,z,w,d,a]of tables)display(q.sub(x,z,a),w,d,.817,birch,l,x<-16?jog:yoga,0,true)
 if(!l)return
 for(let [x,z,w,a,k,back]of racks)rack(q.sub(x,z,a),w,l,[yoga,jog,soft][k],k===1?1:0,trim,1.764,back)
 for(let [x,z,a,s]of models)activeModel(q.sub(x,z,pi-a),l,s)
 for(let x of [-21.56,-18.288,-16.172,-9.701,-6.62,-2.98]){
  const z=x<-8?10.11:x<-5?12.81:15.93
  runway(q,l,x,z,x,22.498,5.703,5,putty)
 }
 for(let z of [10.382,17.157])runway(q,l,-17.409,z,-7.552,z,5.73,7,putty)
 if(l===2){
  const P=rng(139.77)
  for(let i=0;i<6;i++){
   let x=-21.922+.866*i
   q.box(x,1.379,23.086,.858,2.687,.227,pearl,M.PLANK)
   for(let j=0;j<4;j++){
    q.box(x,.471+j*.531,22.798,.831,.059,.355,birch,M.MAPLE)
    stack(q.sub(x,22.756,pi,.501+j*.531),P.pick(jog),1,P,3)
   }
  }
 }
}
export function alo(plan){
 const f=gs(null)
 fill(plan,f,aloFoot,0xe6d5bc,M.STRIP_OAK,2)
 plan.add(-11.495,16.146,15,(b,k,l)=>outside(gs(b),l))
 plan.add(-11.495,16.146,15,(b,k,l)=>floor(gs(b),l))
 plan.nav.push(g=>{
  const n=front(null,0),e=east(null)
  span(g,n,-head[0],-aloMain-main*.5+.719,-.14,.374)
  span(g,n,-aloMain+main*.5-.719,-aloWest,-.14,.374)
  barrier(g,f,roundFront,.215)
  span(g,e,42.818,aloSide-1.012,-.119,.34)
  span(g,e,aloSide+1.012,EE,-.119,.34)
  span(g,f,aloWest,aloGate[0],aloGate[1]-.155,.31)
 })
 box(plan,f,aloWest+.06,16.126,.124,14.872)
 box(plan,f,-12.824,19.089,8.639,2.264)
 box(plan,f,-12.847,16.133,6.957,.846)
 box(plan,f,-19.768,22.961,5.201,.614)
 for(let [x,z,w,a]of racks)box(plan,f.sub(x,z,a),0,0,w,.494)
 rackway(plan,f,tables)
 for(let [x,z]of models)box(plan,f,x,z,.427,.372)
 for(let t of [[-11.918,17.18,4.278,23],[-14.26,17.094,-1.36,27],[-21.376,13.321,3.17,34],[-16.279,14.273,2.831,39],[-14.265,15.163,1.57,33],[-5.871,13.782,1.717,26],[-3.274,17.53,3.2,20],[-16.986,21.252,3.25,36]])stand(plan,f,...t)
 for(let [x,z]of [[-5,14],[-14.3,11.88],[-19.84,17.02],[-10.975,16.516],[-5.82,20.462]])lamp(plan,f,x,z,4.14,.883)
}
