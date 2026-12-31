import {Frame,segment,inside} from './mesh.js'
import {M,pi,rng,ceil,tint} from './palette.js'
import {seatRow} from './benches.js'
import {box,surf} from './macArthurPaving.js'
import {bush,tuft} from './garden.js'
import {clearUnderstory} from './sitePlants.js'
import {parkBench,parkBoard,fountain,bookCase,twinBins,table,tableSeats} from './scottFittings.js'
import {rocker,swing,halfCourt,bocce} from './scottPlay.js'

// The Channing entrance, two ribbons of concrete and the short dead end
// on Scott Street come from the same survey as the bordering sidewalks.
// The bocce alley continues *behind* the houses on the east side.
const play=box(250.876,591.78,260.794,598.016)
const benches=[
 [263.806,579.91,pi/2,.139],
 [280.496,607.183,.021,.134],
 [283.195,607.24,.021,.134],
 [263.925,615.611,pi,.139]
]
const tables=[[254.119,600.079,.012],[257.961,600.121,.012],[261.924,600.159,.012]]
const board=[255.641,572.443,pi,.134]
const posts=[[261.528,570.022],[262.605,570.036],[249.097,570.088],[250.289,570.084]]
const borders=[
 [248.421,572.086,248.467,595.08],[248.5,597.665,248.56,614.858],
 [263.091,572.064,263.142,578.013],[264.868,578.024,264.922,584.976],
 [263.144,578.021,264.868,578.024],[264.921,584.976,267.703,584.968],
 [267.761,587.384,267.751,591.321],[267.751,591.321,267.925,604.543],[267.925,604.543,295.011,605.14],
 [294.625,616.854,267.774,616.981]
]
const hedges=[
 [251.999,604.342,252.184,614.093,1.73],
 [252.596,602.458,265.257,602.637,1.054],
 [267.842,591.67,268.037,604.12,1.914],
 [269.412,605.211,291.568,605.538,1.924],
 [270.662,616.775,279.053,616.618,1.331]
]
const baskets=[251.557,600.386,pi*.521]
const tap=[263.802,583.982,pi*.49]
const planter=[265.409,586.192,.446]
const hoop=[260.135,605.146,-.014]
const beam=[257.004,595.365,.014]
const spring=[252.669,593.986,-pi*.43]
const concrete=.139
// The north and south halves of the path meet at a world cell seam.
// Reuse the original paved outline, with a longer inward edge at the
// end of the lawn. No coincident floor under the bark or the picnic pad.
export function scottGround(data){
 const court=data.s.find(([k,p])=>k===8&&inside(258.95,607.8,p))
 if(!court)return
 const alley=data.s.find(([k,p])=>k===7&&inside(281.33,610.193,p))
 const entry=data.s.find(([k,p,h])=>k===2&&h&&inside(256.01,589.124,h))
 if(!alley||!entry||!entry[1].includes(588.22))throw new Error('Scott Park survey is incomplete')
 entry[2]=[260.78,591.774,260.79,598.016,250.877,598.016,250.81,571.888,260.284,571.9]
 court.splice(0,2,2,[252.632,603.253,265.25,603.419,265.309,613.766,252.741,613.831])
 alley[0]=19
 surf(data,19,play)
 surf(data,19,box(253.894,571.868,257.379,573.011))
 // Water, the recessed bench and the book exchange along the east fence.
 entry[1].splice(entry[1].indexOf(588.22)+1,0,262.924,584.95,264.85,584.975,264.783,578.036,262.752,578.022)
 surf(data,18,[[263.172,585.083],[267.492,585.04],[267.507,589.271],[263.24,588.313]])
 surf(data,18,[[251.086,604.413],[252.54,604.401],[252.64,613.711],[251.127,613.901]])
 surf(data,19,[[267.618,606.029],[291.15,606.546],[291.082,608.486],[272.901,608.11],[272.76,612.529],[267.674,612.381]])
 // Survey points on the far side of a fence belong to this path. An
 // automatic curb orientation here turned the pair of spectator seats away.
 // The privet in the inventory falls on the through path. Returns above
 // two metres cluster west of the fence and overhang its north end.
 const privet=data.t.find(([x,z])=>x===249.6&&z===608.9)
 if(privet){privet[0]=248.163;privet[1]=608.236}
 // The neighboring back fence formerly cut through the little library.
 // Set its return to the east edge of the stone bed. These two edges
 // are in the house's local frame, facing Channing.
 const edges=data.b.find(row=>row[0]===50593)?.[11]?.[4]
 if(edges){
  edges[0]=[5,7.554,-10.884,7.505,-13.3]
  edges[1]=[5,7.505,-13.3,-12.14,-13.39]
 }
 const features=data.features
 const removed={
  bench:[[261.2,616.9],[280.5,607.2],[283.2,607.2],[271.7,588.2]],
  drinking_water:[[269.1,586]],waste_basket:[[262.5,615.2]]
 }
 for(const [kind,items] of Object.entries(removed)){
  if(features?.[kind])features[kind]=features[kind].filter(([x,z])=>!items.some(([X,Z])=>x===X&&z===Z))
 }
 clearUnderstory(data,(x,z)=>x>248.46&&z>571.76&&z<616.98&&(x<267.95||x<294.5&&z>604.58))
}

// Leave the irregular top edge and the deeper horizontal rails visible.
// The east perimeter is the back of the private garden fences.
function redwood(b,ends,l){
 const f=segment(b,...ends),n=ceil(f.len/.142),w=f.len/n
 const c=0x845e46,R=rng(Math.round(f.x*5484+f.z*5301))
 const count=ceil(f.len/2.424)
 for(let j=0;j<=count;j++){
  f.box(f.len*(j/count-.5),.998,0,.106,1.834,.108,0x624734,M.PLANK)
 }
 for(const h of [.392,1.678])f.box(0,h,0,f.len,.104,.076,0x6d4f3f,M.PLANK)
 if(!l){f.box(0,.985,.061,f.len,1.664,.051,c,M.PLANK);return}
 for(let j=0;j<n;j++){
  const x=(j+.5-n*.5)*w,h=R.b(1.668,1.724)
  f.box(x,.168+h/2,.062,w-.006,h,.037,tint(c,R.b(.81,1.12)),M.PLANK)
 }
}
function landscape(b,l){
 for(const fence of borders)redwood(b,fence,l)
 if(!l)return
 const r=rng(30614),leaves=rng(371001)
 for(const [x,z,X,Z,h] of hedges){
  const f=segment(b,x,z,X,Z),n=ceil(f.len/.926)
  for(let j=0;j<n;j++){
   const a=((j+.5)/n-.5)*f.len,R=r.b(.594,.829),H=h*r.b(.91,1.21)
   const c=r.pick([0x52642c,0x6f782e,0x465934,0x6b742d,0x4d612e])
   f.pole(a,0,.119,H*.66,.048,0x5b422c,M.BARK,.022,5)
   bush(f,a,.113,r.b(-.081,.081),R,H,c,leaves,l,h>1.85&&r()<.473?0xd95265:0)
  }
 }
 const f=new Frame(b)
 for(let i=0;i<31;i++){
  const x=263.57+r()*3.48,z=585.332+r()*2.528
  if((x-planter[0])**2+(z-planter[1])**2<.814)continue
  if(i%3===0)f.ball(x,.191,z,r.b(.209,.372),r.pick([0x7c6c61,0x94877f,0xb29c87]),M.STONE,r.b(.168,.353),r.b(.185,.351))
  else tuft(f,x,.147,z,r.b(.159,.337),r.b(.244,.55),0x8a873c,r)
 }
 for(let i=0;i<17;i++){
  const x=264.61+r()*2.552,z=572.493+r()*5.032
  bush(f,x,.106,z,r.b(.336,.536),r.b(.562,1.347),0x607b36,leaves,l,i%4===0?0xc8544a:0)
 }
}
function scottGarden(b,_,l){
 landscape(b,l)
 const site=(pose,h=concrete)=>new Frame(b,...pose,h)
 for(const pose of benches)parkBench(new Frame(b,...pose),l)
 for(const t of tables)table(site(t),l)
 twinBins(site(baskets),l)
 bookCase(site(planter,.148),l)
 fountain(site(tap),l)
 parkBoard(new Frame(b,...board),l)
 halfCourt(site(hoop),l)
 for(const [x,z] of posts){
  const f=new Frame(b,x,z,0,concrete)
  f.pole(0,0,0,1.018,.063,0x272b2c,M.METAL,.064,l?9:5)
  f.pole(0,0,.006,.026,.111,0x212326,M.METAL)
  f.ball(0,1.013,0,.063,0x333534,M.METAL,.032)
  if(l)f.pole(0,0,.834,.048,.065,0xc8bd99,M.METAL)
 }
 const c=0xb4ac97
 for(let i=0;i<4;i++){
  const edge=segment(b,...play[i],...play[(i+1)%4])
  edge.box(0,.139,0,edge.len,.066,.142,c,M.CONCRETE)
 }
 // The dark insets under the two bucket swings are rubber wear mats.
 const f=new Frame(b)
 // Mulch and fieldstones between the recessed seat and fountain.
 f.flat(263.798,.145,582.171,1.811,2.468,0x7b6047,M.SOIL)
 if(l){
  const r=rng(593481)
  for(let i=0;i<26;i++){
   const x=r.b(263.011,264.591),z=r.b(581.067,583.209)
   if((x-263.34)**2+(z-581.22)**2<.294)continue
   if(i%4===1)f.ball(x,.159,z,.116,r.pick([0x947d65,0x705b4e,0xb7a796]),.074,.138)
   else tuft(f,x,.144,z,r.b(.081,.161),r.b(.105,.238),r.pick([0x646a36,0x7e7137,0x526135]),r)
  }
 }
 for(let i=0;i<3;i++)f.flat(i===0?252.716:beam[0]+(i===1?-.869:.869),.147,i?beam[1]:594.025,.966,1.29,0x685244,M.FABRIC)
 swing(site(beam,.134),l)
 rocker(site(spring,.134),l)
 if(l){
  // Loose chips gather along the raised concrete rim.
  const r=rng(3030)
  for(let j=0;j<(l===2?614:136);j++){
   const x=r.b(250.95,260.702),z=r.b(591.864,597.952)
   const q=f.sub(x,z,r()*pi)
   q.flat(0,r.b(.136,.142),0,r.b(.034,.096),r.b(.011,.026),r.pick([0xa0764f,0xc6985b,0x98703b,0xe6c48b]),M.PLANK)
  }
  for(const x of [263.324,263.944]){
   f.flat(x,.161,585.461,.515,.387,0x586a56,M.METAL)
   f.flat(x,.163,585.461,.464,.33,0x75927a,M.METAL)
  }
 }
}
function alley(b,_,l){
 bocce(new Frame(b,281.915,610.47,.0205,.134),l)
}
export function scottPark({nav:g},insert){
 insert(257.76,593.15,scottGarden,null,49)
 insert(281.92,610.47,alley,null,22)
 for(const ends of borders)g.wall(...ends,.084)
 for(const [x,z,X,Z] of hedges)g.wall(x,z,X,Z,.408)
 for(const [x,z] of posts)g.disc(x,z,.064)
 for(const p of benches){
  const f=new Frame(null,...p)
  g.rect(f,0,0,1.912,.592)
  seatRow(g,f,'Scott Park')
 }
 for(const p of tables)tableSeats(g,new Frame(null,...p,concrete))
 g.rect(new Frame(null,...board),0,0,2.586,.174)
 g.rect(new Frame(null,...baskets),0,0,1.7,.712)
 g.rect(new Frame(null,...tap),0,.242,.398,.699)
 g.disc(planter[0],planter[1],.267)
 g.disc(hoop[0],hoop[1],.103)
 g.rect(new Frame(null,...spring),0,0,1.067,.476)
 const arch=new Frame(null,...beam)
 g.post(arch,0,0,.082)
 for(let s of [-1,1])g.rect(arch,s*.869,0,.497,.428)
}
