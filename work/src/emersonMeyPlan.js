// 632 and 640 Emerson. Local u runs towards Hamilton and d increases
// into the shop. Door, furniture and lighting positions use this frame.
import {Frame} from './mesh.js'
import {pi,abs,M} from './palette.js'
import {swing} from './doors.js'

// The red single door at 632 has broad painted stiles, with the glass
// recessed on both faces. These pieces follow its hinge at all distances.
function redDoor(q,l,s,r,h){
 for(let sign of [-1,1]){
  const x=sign*(r/2-.113)
  q.box(x,h*.506,0,.106,h-.134,.093,0xaf2326,M.METAL)
  if(l)q.box(sign*(r/2-.171),h*.484,.017,.019,h-.312,.043,0x7a1d20,M.METAL)
 }
 q.box(0,h-.201,0,r-.182,.113,.094,0xb9252c,M.METAL)
 q.box(0,.208,0,r-.179,.156,.094,0xae2126,M.METAL)
}
function restaurant(name,A,B,depth,door,opening,recess,leaf,hinge,paint,grid){
 const x=-9.363,z=(A+B)/2,a=-pi/2,y=.162,half=(B-A-.519)/2
 const frame=b=>new Frame(b,x,z,a,y)
 const contains=(X,Z)=>X<x-.004&&X>x-depth&&abs(Z-z)<half
 const entrance=(b,l,g)=>swing(frame(b).sub(door,-recess),l,g,opening,leaf,paint,0xb6a990,hinge,hinge?redDoor:null)
 const lights=[]
 const lamp=(u,d,h,r,k,c)=>lights.push([...frame(null).p(u,h,-d),r,k,c])
 return {name,A,B,x,z,a,y,half,depth,frame,door,opening,recess,leaf,hinges:hinge?1:2,
  contains,entrance,grid,lights,lamp,ceiling:6.39}
}
export const kebab=restaurant('Meze Kebab',201.585,212.682,17.8,2.748,1.224,.107,2.149,-1,0xb9252c,[-27.5,201.625,171,90,157,22])
export const mey=restaurant('Meyhouse',212.682,227.76,21.8,2.767,1.812,.139,2.299,0,0x23414d,[-31.5,212.625,203,122,189,39])
export const meyRooms=[kebab,mey]

// The near and far pairs at 632 are pulled apart. Leave a gap for
// the serving trolley between them and the longer run of tables.
export const redWall=[1.645,3.792,6.117,8.252,10.387,12.522]
export const blueBar=[3.787,4.59,5.393,6.196,6.999,7.802,8.605,9.408,10.211,11.014]
export const shared=[5.566,6.415,7.264,8.113,8.962,9.811,10.66,11.509,12.358]
export const serviceCart=[-.291,2.302]
export const smallTables=[1.436,3.68,6.242,8.441,10.64,12.839]
export const booth632=-4.151
export const redPosts=[4.84,13.082]
export const redLamps=[0xffc471,0x77dcd1,0xffd381,0xffad6a,0x7abfd8,0xffde99]
for(let [i,d] of redWall.entries()){
 kebab.lamp(booth632,d,2.039,2.407,.554,redLamps[i])
 kebab.lamp(-4.682,d,3.407,2.735,.943,0xffdbb7)
 kebab.lamp(booth632,d,.983,1.217,.317,0xffce82)
}
for(let d of [6.359,8.989,11.623])kebab.lamp(.139,d,2.392,3.229,1.026,0xffdfaa)
for(let d of shared.filter((v,i)=>!(i%2)))kebab.lamp(.098,d,1.283,1.272,.448,0xffd999)
kebab.lamp(4.263,1.49,2.968,2.633,.963,0xffdfad)
for(let d of [4.045,6.354,8.663,10.972]){
 kebab.lamp(4.856,d,1.762,2.123,.924,0xffca7a)
 kebab.lamp(2.343,d,3.358,3.803,.628,0xffe4c7)
}
for(let u of [-3.65,-1.135,1.42,3.947]){
 kebab.lamp(u,15.11,2.287,3.2,.931,0xffedd8)
 kebab.lamp(u,1.223,3.588,3.942,.67,0xffebd1)
}
export const kebabTables=(f,fn)=>{
 for(let [i,d] of redWall.entries())fn(f.sub(booth632,-d,pi/2),true,[0,21,0,34,26,0][i],i)
 for(let [i,d] of smallTables.entries())fn(f.sub(-1.944,-d),false,[33,0,29,0,25,0][i],i)
}

// A line of globes follows the marble bar, with separate point sources
// for the perforated hanging lamps and the hot pass opposite.
export const globes=[6.782,8.663,10.544,12.425,14.306,16.187]
export const stools640=Array.from({length:13},(_,j)=>6.452+j*.816)
export const oliveBooth=[5.193,6.891,8.585,10.279,11.973,13.667,15.361]
export const loose640=[5.373,7.745,10.117,12.489,14.861]
export const fronts640=[[-5.792,2.151],[-3.134,2.241],[-.267,2.351]]
export const alcoves640=[[-5.694,19.661],[-2.865,19.445],[.116,19.203],[5.623,19.566]]
export const ceramics=[]
function pendant(u,d,h){
 ceramics.push([u,d,h])
 mey.lamp(u,d,h-.079,3.093,.978,0xffd6a8)
}
for(let d of globes)mey.lamp(-5.113,d,2.619,3.289,1.026,0xffe9c5)
for(let d of [6.784,9.701,12.618,15.535]){
 mey.lamp(-4.421,d,.912,1.837,.546,0xffc87d)
 mey.lamp(-6.283,d,1.919,2.044,.683,0xffeac9)
 mey.lamp(-5.781,d,4.663,2.493,.791,0xfff5e2)
}
for(let [i,d] of oliveBooth.entries()){
 for(let s of [-1,1])pendant(.972*s+.173,d+.214*s,2.36+((i*29+(s+1)*8)%5)*.177)
 if(i%2===1)pendant(.14,d-.623,3.666)
}
for(let [u,d] of fronts640){
 pendant(u-.183,d+.263,2.762)
 pendant(u+.214,d-.137,3.378)
}
for(let [u,d] of alcoves640)pendant(u,d,2.326)
for(let d of [5.734,8.572,11.41,14.248,16.711])mey.lamp(4.936,d,2.066,3.266,.992,0xffead1)
mey.lamp(6.178,8.421,1.478,1.732,1.487,0xff9b4a)
mey.lamp(-6.107,4.912,2.441,2.654,.838,0xffe9cd)
mey.lamp(-6.164,17.46,2.413,2.637,.868,0xffe0b2)
mey.lamp(4.199,1.851,1.692,1.96,.842,0xffd798)
mey.lamp(5.865,3.338,2.05,2.53,.961,0xfff2d8)
for(let d of [1.585,18.131,20.412])mey.lamp(2.603,d,3.011,3,.642,0xffe3c0)

export const meyTables=(f,fn)=>{
 for(let [i,d] of oliveBooth.entries())fn(f.sub(1.023,-d,pi/2),'booth',[28,0,37,0,29,0,0][i],i)
 for(let [i,d] of loose640.entries())fn(f.sub(-1.907,-d),'pair',[0,26,0,32,0][i],i)
 for(let [i,[x,d]] of fronts640.entries())fn(f.sub(x,-d),'round',[0,32,0][i],i)
 for(let [i,[x,d]] of alcoves640.entries())fn(f.sub(x,-d),'alcove',[0,0,27,0][i],i)
}
export function meyGuests(dine,stand){
 const seat=(p,n)=>{
  if(n)dine(p,n)
 }
 kebabTables(kebab.frame(null),(p,booth,n)=>{
  if(!n)return
  for(let s of [-1,1]){
   if(booth){
    seat(p.sub(.308*s,.594,pi),n+(s>0?3:0))
    seat(p.sub(.308*s,-.623),n+(s>0?1:2))
   }else seat(p.sub(0,s*.617,s>0?pi:0),n+(s>0?0:3))
  }
 })
 meyTables(mey.frame(null),(p,style,n)=>{
  if(!n)return
  if(style==='round'){
   for(let i of [0,1])seat(p.sub(0,0,i*2*pi/3).sub(0,-.743),n+i*2)
  }else{
   for(let s of [-1,1])seat(p.sub(0,s*(style==='booth'&&s===1?.594:.633),s>0?pi:0),n+(s>0?0:2))
  }
 })
 // Stools have foot bars above the tile. Resolve the feet and hands
 // relative to those rails and the different worktop overhangs.
 const f=kebab.frame(null),v=mey.frame(null)
 function high(p,k,tabletop,edge){
  dine(p,k,{raise:.293,foot:.386,rail:.216,lap:k%2?1:-1,tabletop,edge})
 }
 for(let [i,k] of [[3,24],[4,31],[8,29]])high(f.sub(2.989,-blueBar[i],-pi/2),k,1.077,.2325)
 for(let [i,k] of [[2,23],[6,35]])high(f.sub(.858,-shared[i],pi/2),k,1.066,.2335)
 for(let [i,k] of [[2,35],[3,23],[9,28],[10,26]])high(v.sub(-4.303,-stools640[i],pi/2),k,1.081,.3405)
 // Staff stand in the work aisles, behind the same counters that
 // separate diners from the kitchen and back bar.
 const black=0x252a2a,apron=0xe7e2d4
 stand(f.sub(4.277,-5.062,pi+.064),44,black)
 stand(f.sub(-1.544,-15.973,.474*pi),47,apron)
 stand(f.sub(2.023,-15.917,.354*pi),45,black)
 stand(v.sub(-6.014,-9.468,-.104),44,apron)
 stand(v.sub(5.621,-6.735,.917*pi),46,black)
 stand(v.sub(5.577,-12.377,1.031*pi),45,apron)
}

export function meyFoot(g,id){
 const t=id===59640?kebab:mey
 const {depth,door,opening,half}=t,f=t.frame(null)
 const rect=(x,d,w,r)=>g.rect(f,x,-d,w,r,.037)
 // Only the dining room opens. Keep the party walls and the rear
 // service portion of the parcel solid all the way back to the alley.
 rect(0,(29.84+depth)/2,half*2+.464,29.84-depth)
 for(let s of [-1,1]){
  rect(s*(half+.104),depth*.5,.238,depth)
  const edge=door+s*opening/2
  rect((s*half+edge)/2,.067,abs(s*half-edge),.288)
 }
 t.entrance(null,0,g)
 if(t===kebab){
  rect(-4.389,7.143,1.798,12.85)
  kebabTables(f,(p,booth)=>g.rect(p,0,0,booth?1.344:.823,1.723,.04))
  rect(.366,8.964,1.448,8.522)
  rect(3.953,7.493,2.638,9.072)
  rect(4.246,2.474,1.888,.989)
  g.post(f,3.497,-1.842,.283)
  rect(0,16.239,10.58,3.12)
  rect(serviceCart[0],serviceCart[1],.693,1.124)
  g.post(f,-.369,-.771,.359)
 }else{
  rect(0,.217,.629,.471)
  rect(5.485,9.188,3.582,15.351)
  rect(-5.696,11.284,3.163,11.242)
  rect(-5.984,5.619,1.737,.477)
  rect(.203,10.269,.833,11.917)
  meyTables(f,(p,style)=>{
   if(style==='round')g.post(p,0,0,.924)
   else g.rect(p,0,0,style==='alcove'?1.263:.838,1.763,.039)
  })
  for(let d of [4.073,16.723])g.post(f,.036,-d,.397)
  rect(0,21.462,14.55,.677)
 }
}
