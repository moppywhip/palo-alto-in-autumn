// The office level on Building BB wraps all four faces. A second skin of
// vertical weathering-steel plates in front of horizontal blades protects
// the upper ribbon windows. Do not fill the curved eaves with building.
import {M,pi,sin,cos,max,min,round,ceil,abs,tint,rng} from '../palette.js'
import {glass,glazing,entry} from '../display.js'
import {inset} from '../offsetLine.js'
import {sign} from '../atlas.js'
import {site,along,range,point,local,arc} from './axis.js'
import {chrome,black,milk,glow,slab,span,wall,rail,boards,canopy,vents,letters} from './shopfront.js'
import {NW,NE,SE,SW,SS,EE,WW,roundFront,walls,northZ,front,west,east,south,gs,at} from './gardenPlan.js'

export const ash=0xf1ede4,steel=0x393c3c,oak=0xb07e59,umber=0x82513b
const warm=0xdacfc0,night=0x243336,rust=0x774131,bright=0xece9e2
export const fasciaY=6.024
const low=7.413,high=10.464,top=11.779
const rows=6
function screen(q,n,w,l,{eave=false,curve=false,braces=false}={}){
 const span=w/n,P=rng(q.x*3.2+q.z),z=.021
 const post=.417
 const skin=curve?.085:.027
 for(const [y,h]of [[fasciaY,low-fasciaY],[high,top-high]])wall(q,0,w,y,h,bright,M.METAL,.323,z)
 rail(q,0,w,fasciaY,.43,.16,steel,.037)
 wall(q,0,w,low,high-low,night,M.MATTE,.2,-.31)
 for(let i=0;i<n;i++){
  const x=(i+.5)*span
  // Blue-gray glass and occasional closed roller blinds behind it.
  const shut=P()<.262,h=shut?P.b(.827,2.879):.107
  q.front(x,8.936,-.128,span,3.018,shut?0x689095:0x60868d,M.WINDOW,undefined,.938)
  if(l){
   if(shut)q.front(x,high-h*.5,-.074,span-.057,h,0x879792,M.BLINDS)
   glass(q,x,span-.021,low,high,-.045,.777)
   q.box(x,8.936,-.036,.047,3.05,.105,steel,M.METAL,15)
  }
  q.box(i*span,8.913,.04,.087,5.657,.193,steel,M.METAL,15)
 }
 for(let y of [low,high,top-.052])rail(q,0,w,y,.178,.096,steel,.05)
 if(!l)return
 for(let i=0;i<2;i++)for(let j=0;j<rows;j++){
  let y=i===0?low-.061-j*.237:high+.101+j*.223
  rail(q,-skin,w+skin,y,.122,.072,tint(umber,P.b(.917,1.122)),.212,M.METAL)
  if(l===2)rail(q,-skin,w+skin,y-.037,.067,.019,rust,.219,M.METAL)
 }
 for(let j=0;j<n;j++){
  let m=j%3===0,V=curve?[.014]:[-.247,0,.247]
  if(j===0&&!curve)V=[.011,.259]
  if(l===1)V=[.015]
  for(let dx of V){
   const x=j*span+dx
   q.box(x,8.904,post,.047,5.724,m?.383:.302,m?rust:0x8b5540,M.METAL)
   if(l===2){
    const tip=m?.609:.568
    q.box(x-.014,8.896,tip,.022,5.702,.026,0xb17d60,M.METAL,15)
    for(let h of [6.199,7.319,10.479,11.661])q.box(x,h,.184,.067,.037,.367,steel,M.METAL,31)
   }
  }
 }
 if(!eave){
  wall(q,-.026,w+.026,top, .678,0xdfddd4,M.METAL,.411,.29)
  rail(q,-.05,w+.052,12.432,.514,.102,chrome,.174)
  for(let i=0;i<n;i++)q.box(i*span,12.094,.302,.017,.612,.025,0x8d8d84,M.METAL,15)
 }
 if(braces)for(let [x,z] of braces){
  q.beam([x,6.023,.119],[x,11.706,z-.279],.166,.137,steel,M.METAL)
  q.beam([x,11.689,.037],[x,11.689,z+.023],.15,.211,steel,M.METAL)
  q.box(x,6.129,.294,.33,.299,.441,steel,M.METAL)
 }
}
function wing(q,p,l){
 slab(q,p,11.832,.444,0xd5c6b2,M.PLANK,0x363633,0xac7149)
 for(let i=1;i<p.length;i++){
  const a=along(q,p[i-1],p[i]),m=a.len/2
  rail(a,-m-.016,m+.016,12.057,.092,.551,steel,-.018)
  if(l)rail(a,-m-.022,m+.022,12.362,.136,.071,0x666663,.013)
  if(l===2)rail(a,-m+.151,m-.151,11.785,.037,.039,0xc9905a,-.087)
 }
}
// The floor edge is behind the tenant finishes. Following the wall line
// exactly exposed the structural steel through the plaster at every
// faceted turn below the upper louvres, especially around Alo.
const floorEdge=inset([...walls,walls[0]],.114).slice(0,-1)
const nx=-NE[0],mx=-NW[0]
function bbTop(b,k,l){
 const f=gs(b)
 slab(f,floorEdge,fasciaY-.275,.214,ash,M.MATTE,steel,0xe4dbcf)
 slab(f,walls,11.608,.376,0xbab5a8,M.ROOF,warm,0xdadadc)
 const upright=12.019
 const ledge=[[-.672,43.808],[1.566,32.541],[3.691,23.094],
  ...arc(-9.674,17.31,13.913,.256,-1.688,15,14.377),[-41.083,5.821],[-41.238,8.886],[-30.023,9.172],[-9.937,9.212],
  ...arc(-9.115,17.323,8.016,-1.658,.104,14),[-3.511,43.729]]
 wing(f,ledge,l)
 if(l){
  const n=front(b,0)
  for(let x=10.019;x<41;x+=2.972){
   let d=5.522-(x-10.019)*.086
   n.beam([x,11.7,.154],[x,11.7,d+.12],.129,.148,steel,M.METAL)
   if(l===2)for(let j=1;j<17&&x+j*.178<41;j++)n.box(x+.178*j,11.803,d*.5,.013,.061,d-.116,0x865438,M.PLANK,47)
  }
  for(let [x,z,w,d]of [[-24,49,4.6,4.99],[-30,46,4.47,5.373],[-22.393,28.14,3.212,7.221],[-34.31,33.58,5.008,3.4],[-25.777,14.862,3.78,3.05]]){
   let q=f.sub(x,z,0,upright-.061)
   vents(q,0,0,w,d,l)
   for(let a of [-1,1]){
    q.box(a*(w*.5+.221),.713,0,.136,1.5,d+.661,warm,M.METAL,31)
    q.box(0,.713,a*(d*.5+.258),w+.312,1.5,.119,warm,M.METAL,31)
   }
  }
 }
}
function bbEdges(b,_,l){
 const q=gs(b)
 screen(front(b,-nx),13,mx-nx,l,{eave:true,braces:[[8.856,5.12],[19.388,4.244],[28.651,3.397]]})
 screen(east(b),19,EE,l,{eave:true,braces:[[22.31,2.21],[34.869,4.03],[45.183,4.991]]})
 screen(west(b),23,WW,l)
 screen(south(b),15,SS,l)
 for(let i=0;i<18;i++){
  let a=along(q,roundFront[i+1],roundFront[i])
  screen(a.sub(-a.len/2,0),1,a.len+.021,l,{curve:true,eave:true,braces:i===5||i===14?[[.23,5.106]]:null})
 }
 const s=south(b)
 // Return panels where the deep projection tapers back to the facade.
 for(let [q,x,w]of [[east(b),0,24.123],[front(b,0),41.103,3.607]]){
  wall(q,x,x+w,11.729,.714,0xe3e1d8,M.METAL,.376,.272)
  rail(q,x,x+w,12.432,.507,.093,chrome,.164)
 }
}
function medical(b,_,l){
 const f=west(b),pink=0xe9dfd3
 wall(f,13.221,20.31,0,fasciaY,pink,M.STUCCO,.283)
 wall(f,20.311,37.17,3.684,fasciaY-3.684,0xf4f0e5,M.METAL,.369)
 wall(f,37.171,41.241,0,fasciaY,ash,M.STUCCO,.218,-.017)
 wall(f,41.241,WW-.046,0,fasciaY,pink,M.STUCCO,.273,-.037)
 const t=f.sub(28.252,-.037)
 wall(t,-8.259,9.064,0,3.677,0x637376,M.WINDOW,.187,-1.649)
 for(let [x,w,n]of [[-5.178,5.53,4],[5.541,6.814,5]])glazing(t,x,w,.188,3.726,n,steel,l,-.12,2.581,.062,.672)
 for(let x of [-2.348,2.041])t.box(x,1.843,-.209,.176,3.69,.831,0xc9c4b8,M.LIMESTONE)
 entry(t,-.159,-.52,4.287,3.729,steel,l,null,true,2.519,.045)
 canopy(t,-9.179,9.677,1.407,4.299,steel,0xb68062,l,{n:7,h:.211,slats:true})
 if(l){
  letters(t,-.188,3.294,-.078,3.19,.374,'Stanford Health Care',bright,'Georgia',465,2)
  for(let i=0;i<8;i++)f.box(42.122+i*2.231,2.982,-.025,.031,5.961,.06,0xc4bba9,M.STUCCO,15)
  for(let x of [15.418,18.276,39.54,44.92]){
   const q=f.sub(x,0)
   q.box(0,1.201,-.002,1.076,2.402,.082,0xa8a49a,M.METAL)
   q.box(0,1.193,.048,.981,2.349,.061,0xe6ded1,M.METAL)
   q.box(-.346,1,.106,.159,.037,.073,0x797b76,M.METAL)
   for(let i=0;i<6;i++)q.box(0,.42+i*.048,.096,.619,.027,.029,0xcfc9bc,M.METAL)
  }
  for(let x of [13.687,19.952,37.421,42.04,48.261]){
   f.box(x,2.981,.086,.161,.487,.239,steel,M.METAL)
   f.box(x,2.998,.196,.128,.382,.047,glow,M.GLOW)
  }
 }
}
export function gardenShell(plan){
 plan.envelope(walls,'#ceb091')
 plan.add(-22.482,34.883,42,bbTop)
 plan.add(-22.482,34.883,42,bbEdges)
 plan.add(-44.583,44.41,25,medical)
 plan.nav.push(g=>span(g,west(null),13.207,WW-.071,-.143,.268))
}
