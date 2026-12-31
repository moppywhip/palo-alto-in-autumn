// Apparel and a tasting bar under the same four triples of office sash.
// The setback entrance to the wine shop has two splayed side windows.
import {M,pi,cos,sin,tint,rng} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {glazing,entry,room,counter,tablet} from './display.js'
import {vintage} from './wineService.js'
import {form,handbag,necklace,shoe,stack} from './stanfordMall/merch.js'
import {rowClothes} from './universityGarments.js'
import {apron,site,solids,frontage,deck} from './calAshPlan.js'
import {shell,service,units,downpipe,shutter,ink,sash,enamel,aluminum,cedar,pane,cap} from './calAshMasonry.js'
import {patio,bikeRack} from './calAshPatios.js'
import {curveHood,edgeLights,pendant,shelves,chalk} from './calAshShop.js'

const a=-82.498,b=-67.113,join=-74.791,z=13.271,mid=28.31,rear=46.653
const stucco=0xc5c3b9,stone=0xe2d6c4,clay=0xa88569,cream=0xe9e6d8,navy=0x343942
const black=0x272728,wine=0x653e38,citrine=0xffdf91,gold=0xd4b171,slate=0x51565f
const floor=apron()
floor.slab(a,b,12.837,14.731,0x9b897a,M.CONCRETE,.157)
floor.slab(a,b,46.61,47.141,0xa99e91,M.CONCRETE,.151)
floor.slab(-75.979,-69.957,8.207,9.984,0x9f9386,M.AGGREGATE,deck)
export const tasting=[{
 name:'Vin Vino Wine',base:.139,
 style:{table:0x275c92,chairs:[0xebc750],seat:'steel',legs:0x274763,round:true,coffee:true,steel:true},
 rows:[[-73.883,10.816,pi/2+.043,5,0]]
}]
function tabs(q,l,word,show){
 const w=show?4.156:4.119,c=show?0x33313a:0x555869
 curveHood(q,l,0,3.614,w,.049,1.047,.596,c)
 q.box(0,2.746,1.106,w,.52,.057,c,M.FABRIC,47)
 for(let x of [-w/2+.017,w/2-.017])q.box(x,2.748,.556,.034,.517,1.087,tint(c,.82),M.FABRIC,47)
 if(!l)return
 const uv=pic('Cloth '+word,369,49,(p,w,h)=>textFit(p,word,w/2,h/2,w*.948,h*.901,show?'Sans':'Serif',show?600:540,'#fff',show?3:2))
 q.front(0,2.739,1.149,w*.88,.337,0xf7eddd,M.SIGN,uv)
}
function wineRoom(q,l){
 const p=q.sub(0,-.256)
 room(p,q.len-.226,4.033,9.724,0xc49e78,0x927862,0xc9c1af)
 const side=p.sub(-3.552,-4.997,-pi/2)
 shelves(side,l,4.022,2.29,5,'wine',4371)
 const back=p.sub(0,-9.451)
 shelves(back,l,5.493,2.419,5,'wine',4372)
 const tasting=p.sub(1.636,-5.666,.154)
 counter(tasting,2.799,1.197,.816,0x764936,0xd4b391)
 tablet(tasting,1.047,.077,1.228,l)
 for(let x of [-1.071,-.203,.618]){
  tasting.pole(x,.889,.161,.687,.058,sash,M.METAL,.053,5,false)
  tasting.pole(x,.889,.853,.074,.212,0x665041,M.PLANK,.211,8,'end')
  pendant(tasting,x,.167,3.961,2.421,0x624534)
 }
 const pyramid=p.sub(-1.206,-3.869,-.413)
 for(let i=0;i<5;i++){
  const x=i%3,z=i<3?.0:-.064
  const f=pyramid.sub((x-1)*.697+(i>=3?.337:0),z,0,i>=3?.817:.157)
  f.box(0,.336,0,.666,.659,.618,clay,M.PLANK,31)
  f.front(0,.349,.312,.513,.211,0xe2c790)
  if(l===2)sign(f,0,.362,.317,.419,.087,'VIN',wine,'Serif',740,7)
 }
 // The two shop windows have individual bottles on oak plinths.
 for(let s of [-1,1]){
  const f=p.sub(s*2.617,-.687,-s*.118)
  f.box(0,.674,.091,1.416,1.011,.749,0x755746,M.PLANK,31)
  for(let i=-1;i<=1;i++){
   const j=(i+1)+(s>0?3:0)
   const b=f.sub(i*.309,i===0?-.041:.246,-i*.207,1.194)
   if(!i)b.box(0,.103,0,.301,.209,.306,0xc7ab83,M.PLANK,31)
   vintage(b.sub(0,0,0,i?0:.216),l,j)
  }
  const art=f.sub(0,-.093)
  art.box(0,2.302,0,.872,1.003,.046,s<0?0xaa5341:0x386557,M.MATTE,31)
  for(let x of [-.299,.291])art.pole(x,0,2.791,.719,.007,sash,M.METAL,.007,4,false)
  sign(art,0,2.314,.029,.781,.249,s<0?'TASTING BAR':'WINE SHOP',enamel,'Serif',590,2)
  edgeLights(q,l,s*2.575,-.638,3.809,1.394,3)
 }
}
function boutique(q,l){
 const p=q.sub(0,-.231),R=rng(439)
 room(p,q.len-.279,4.018,8.218,0xe1ba92,0xaf9175,0xcfae8d)
 for(let s of [-1,1]){
  const v=p.sub(s*2.476,-.569)
  const clothes=s<0?0xb96448:0x435d64
  v.box(0,.496,0,1.742,.607,1.113,0xb69b74,M.PLANK,31)
  form(v.sub(-s*.189,.018,s*.177,.807),l===2?1:0,clothes,s<0,.983,l===2)
  const shelf=v.sub(.454*s,.159)
  shelf.box(0,1.006,.074,.492,.411,.427,0xe4c997,M.PLANK,31)
  if(l===2){
   if(s===1)handbag(shelf.sub(0,.104,-.111,1.218),0x8e462e,l,1.084,1)
   else necklace(shelf.sub(0,.11,.127,1.217),0x45413d,l,1.021)
  }
  sign(q,s*2.621,1.113,-.118,1.392,.166,'LEAF & PETAL',cream,'Sans',580,4,false,true)
  edgeLights(v,l,.033,-.345,3.759,1.562,4)
  const rail=p.sub(s*3.051,-4.431,s*pi/2)
  if(l===2)rowClothes(rail.sub(0,0,0,1.923),1,438+s,2.539,[0x753c32,0xe3c177,0xd6b9a6,0x424657,0x545f48],true)
  else rail.box(0,1.432,0,2.54,.986,.219,clothes,M.FABRIC,29)
  for(let x of [-1.218,1.218])rail.pole(x,0,.16,1.807,.029,gold,M.METAL,.017,6,false)
 }
 const t=p.sub(-.131,-4.269,-.251)
 t.box(0,1.019,0,2.151,.12,.867,0xb69c7a,M.PLANK,31)
 for(let x of [-.781,.781])t.box(x,.55,0,.095,.817,.577,gold,M.METAL,15)
 for(let i=0;i<4;i++)stack(t.sub((i-1.5)*.499,.042,0,1.081),R.pick([0x5b705e,0xce7849,0x667382,0xdbc79e]),l,R,4-i%2)
 counter(p.sub(.316,-6.914),2.711,1.133,.893,cedar,stone)
 tablet(p,1.134,-6.713,1.136,l)
 for(let i=-1;i<=1;i++)pendant(p,i*.857,-4.391,3.976,2.623,0xce9953)
}
function ground(q,l,show){
 const w=q.len
 const v=q.sub(0,-1.127)
 const c=show?0x333239:stucco
 const h=3.918,b=.686
 for(let s of [-1,1]){
  q.box(s*1.646,2.052,-.622,.294,3.803,1.334,c,M.STUCCO,13)
  q.box(s*2.621,.386,-.122,1.863,.699,.311,c,M.STUCCO,29)
  q.box(s*2.621,.687,-.127,1.903,.082,.409,tint(c,1.081),M.STONE,31)
  q.box(s*(w*.5-.146),2.044,-.186,.348,4.136,.401,c,M.STUCCO,13)
  if(l){
   glazing(q,s*2.627,1.78,b,h,1,black,l,-.157,3.016,.052,.424)
   const ff=q.sub(s*1.509,-.58,s*pi/2)
   ff.box(0,1.858,.023,.928,2.703,.119,c,M.STUCCO,13)
   pane(ff,l,0,1.768,.091,.754,2.268,black,0x5e5a56)
  }else q.front(s*2.608,1.94,-.156,1.861,3.438,0x40483f,M.GLASS)
 }
 q.box(0,3.501,-.599,3.425,.982,1.291,c,M.STUCCO,47)
 q.box(0,.106,-.591,3.449,.117,1.424,0xbfb09b,M.STONE,17)
 tabs(q,l,show?'LEAF & PETAL':'VIN VINO WINE',show)
 if(!l)return v.front(0,1.66,0,3.012,3.036,0x34373b,M.GLASS)
 entry(v,0,0,1.739,3.137,black,l,show?'439':'437',true,2.442,.167)
 for(let s of [-1,1])glazing(v,1.182*s,.597,.236,3.132,1,black,l,0,2.411,.041)
 v.box(0,2.976,.583,.712,.041,.168,0xffe6bb,M.GLOW,47)
 if(show)boutique(q,l)
 else wineRoom(q,l)
}
function windows(q,l,x,y,w){
 q.box(x,y,.013,w,1.844,.137,cream,M.METAL,29)
 for(let s of [-1,0,1]){
  const v=s?.204:.473
  q.front(x+w*.367*s,y,.086,w*v,1.693,s?0x344452:0x456175,M.WINDOW)
 }
 if(l)q.box(x,y-.939,.114,w+.111,.104,.231,0x4a4a49,M.STONE,31)
}
function exterior(f,l){
 const q=shell(f,a,b,z,mid,7.758,stucco)
 const front=q.len
 q.box(0,6.245,-.313,front,4.532,.688,stucco,M.STUCCO,61)
 q.box(0,4.067,.065,front+.017,.423,.207,0x35383c,M.METAL,61)
 cap(q,front+.053,8.567,.774,0xaaa99d,.072,-.277)
 for(let i=0;i<4;i++)windows(q,l,(i-1.5)*3.658,5.903,3.183)
 for(let x of [-front/2+.178,0,front/2-.181]){
  q.box(x,2.031,.039,.386,4.031,.313,0x3e4044,M.METAL,13)
  if(l){
   q.box(x,2.131,.277,.129,.521,.191,0x363433,M.METAL,31)
   q.box(x,2.128,.319,.089,.406,.141,0xffdfad,M.GLOW,31)
  }
 }
 ground(frontage(f,a+.237,join-.157,z),l,true)
 ground(frontage(f,join+.162,b-.193,z),l,false)
 const low=f.sub((a+b)/2,(mid+37.991)/2)
 low.box(0,2.443,0,front+.113,4.899,37.991-mid+.021,0xc4b6a3,M.STUCCO,31)
 const rearWall=f.sub(-74.986,rear)
 rearWall.box(0,3.176,-4.327,15.342,6.366,8.682,0xcebca0,M.STUCCO,31)
 if(!l)return
 for(let i=-2;i<=2;i++){
  const x=i*3.115
  pane(rearWall,l,x,4.893,.057,1.368,1.236,0x766d5e,0x536066,1,2)
  if(i%2===0)shutter(rearWall,l,x,2.497,.078,1.423,1.073,0x8b785e)
  else service(rearWall,l,x,.097,0x947353)
 }
 for(let s of [-1,1])downpipe(rearWall,l,s*7.141,6.329)
 units(f,l,7.743,[[-79.124,19.157,1.992,2.547,.49],[-75.432,21.002,2.156,3.502,.439],
  [-79.116,23.733,1.863,2.366,.788],[-72.604,22.827,2.022,2.94,.693],[-69.338,17.953,1.841,2.414,.191]])
 units(f,l,4.901,[[-78.124,33.425,1.329,1.662,.434],[-71.188,34.59,1.702,1.906,.69]])
 units(f,l,6.376,[[-79.083,40.836,1.929,1.841,.431],[-73.266,40.167,2.171,1.845,.499]])
}
function building(f,l){
 exterior(f,l)
 patio(tasting[0],f,l)
 if(l){
  for(let x of [-75.154,-70.518])bikeRack(f.sub(x,9.178,pi/2,deck),l,0)
  chalk(f.sub(-70.788,10.654,pi-.237,.139),l,'Wine',['Tastings','By the glass','Wine shop'],cedar)
 }
}
function walls(f,g){
 solids(g,f,[[a,b,z,mid],[a-.147,b,mid,38.021],[-82.639,-67.279,37.983,rear]])
 for(let x of [-75.154,-70.518])g.rect(f,x,9.178,.142,.871,.023)
 g.post(f,-70.788,10.654,.317)
 patio(tasting[0],f,0,g)
}
export const leafPetal=site(59729,building,walls,floor)
