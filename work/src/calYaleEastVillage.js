// The flower shop is a narrow slot between the bank and the
// printing shop. Its narrow north return carries a flower visible
// to walkers following the side of El Camino from College.
import {pi,M,sin,cos} from './palette.js'
import {sign,pic} from './atlas.js'
import {room,entry,glazing,counter,tracklights} from './display.js'
import {span} from './willowApproachCraft.js'
import {ash,site,outline,apron} from './calAshPlan.js'
import {shutter,service,units,pane} from './calAshMasonry.js'
import {envelope,outlineFace,sidewalkPanel} from './calYaleEastDetail.js'

const p=[-162.675,-143.635,-163.879,-139.141,-139.578,-138.952,
 -139.665,-141.589,-136.896,-141.601,-136.952,-143.592]
const F=ash(null),plate=apron(),walk=outlineFace(F,p)
const red=0xa53b54,pink=0xd1647d,rose=0xf0a1ab,cream=0xe8d9c0
const silver=0xb0afa7,ecru=0xf6f3dd,dark=0x4b4844,leaf=0x488041
sidewalkPanel(plate,walk,-2.298,2.318,-.221,.776,.152,0xc1b29b)
plate.slab(-166.001,-164.803,-142.114,-140.809,0x856246,M.SOIL,.155)
const petals=()=>pic('Village cut flowers',211,174,(c,w,h)=>{
 c.fillStyle='#552535'
 c.fillRect(0,0,w,h)
 for(let [x,y,r,s] of [[17,41,52,0],[119,-32,72,4],[231,9,73,1],[212,141,82,6],
    [33,167,86,2],[121,88,68,3]]){
  c.save();c.translate(x,y);c.rotate(s*.82)
  for(let k=0;k<21;k++){
   c.rotate(2.4131)
   const d=r*(1-k/22)
   c.fillStyle=['#ed9aaf','#e14c78','#a61e4a','#f69cb9','#d4355f'][k%5]
   c.beginPath()
   c.moveTo(-d*.734,d*.199)
   c.bezierCurveTo(-d*.941,d,d*1.138,d*1.363,d*.644,d*.091)
   c.bezierCurveTo(d*.114,-d*.482,-d*.62,-d*.446,-d*.734,d*.199)
   c.fill()
  }
  c.restore()
 }
})
function blossom(q,x,y,z,r){
 for(let j=0;j<5;j++){
  const a=j*2*pi/5
  q.disk(x+sin(a)*r*.56,y+cos(a)*r*.56,z+.002*j,r*.455,r*.455,red,M.MATTE,8)
  q.disk(x+sin(a)*r*.56,y+cos(a)*r*.56,z+.002*j+.001,r*.311,r*.311,rose,M.MATTE,8)
 }
 q.disk(x,y,z+.013,r*.272,r*.272,0xf2c574,M.MATTE,8)
}
function stems(q,l,tint1,scale=1){
 const d=.284*scale,n=l===2?8:5
 q.pole(0,0,0,d,.11*scale,0x565654,M.METAL,.143*scale,8,'end')
 q.pole(0,0,d-.047,.041,.149*scale,0x97948b,M.METAL,.148*scale,8)
 for(let j=0;j<n;j++){
  const a=q.sub(0,0,j*2.39,0),h=d+scale*(.249+.06*cos(j*3))
  const r=j?.172*scale:.011
  a.pipe([0,d-.051,.021],[.022,h,r],.028*scale,leaf,M.SHRUB,.042*scale,4,false)
  a.pole(.022,r,h-.03,.104*scale,.061*scale,j%3===1?rose:tint1,M.FLOWER,.094*scale,5,'end')
 }
}
function spray(q,l){
 q.box(-.851,.263,.287,1.929,.227,.372,0x604532,M.PLANK,31)
 for(let i=0;i<4;i++)stems(q.sub(-1.562+i*.472,.309,0,.378),l,[red,cream,pink,rose][i],.728)
 stems(q.sub(.477,.327,0,.153),l,red,1.106)
}
function workshop(q,l){
 room(q,4.172,2.994,6.139,0x958c69,0x6f6048,cream,.159)
 if(!l)return
 tracklights(q,-.402,-1.227,2.861,3.123,5,l,dark)
 counter(q.sub(-.787,-2.741),2.147,1.079,.687,0x785f48,cream)
 for(let x of [-1.559,-.774,-.163])stems(q.sub(x,-2.787,0,1.084),l,x< -1?cream:rose,.854)
 q.box(0,1.527,-5.943,3.871,2.672,.323,dark,M.METAL)
 for(let i=-2;i<=2;i++){
  const x=i*.728
  q.box(x,1.52,-5.644,.671,2.415,.493,0x485a54,M.METAL,29)
  for(let y of [.435,1.367]){
   q.box(x,y,-5.19,.672,.061,.519,silver,M.METAL,61)
   stems(q.sub(x,-5.185,0,y+.031),1,i<0?red:rose,1.211)
  }
 }
}
function village(f,l){
 const q=envelope(f,p,5.651,cream),w=q.len
 const h=6.096
 q.box(0,h-.332,-.429,w,.701,1.169,cream,M.STUCCO,63)
 q.box(0,h-.017,-.027,w+.064,.073,.407,silver,M.METAL,31)
 for(let s of [-1,1])
  q.box(s*(w/2-.23),2.9,-.242,.467,5.807,.761,cream,M.STUCCO,31)
 pane(q,l,-.032,4.241,-.052,w-.817,2.734,dark,0x41596a,2,3,false,.066)
 q.box(0,2.881,.621,w-.084,.189,1.377,0x84715f,M.STONE,63)
 q.box(0,2.884,1.317,w+.058,.199,.062,dark,M.METAL)
 glazing(q,-.554,2.662,.191,2.84,2,silver,l,.042,0,.058,.529)
 entry(q,1.318,.016,1.047,2.799,silver,l,'2237',false,2.493,.154)
 q.front(-1.207,.955,.132,1.253,1.053,0x913454,M.MATTE)
 workshop(q,l)
 spray(q,l)
 if(l){
  for(let i=-6;i<=6;i++)blossom(q,i*.343,2.884,1.361,.091)
  const side=span(f,...p.slice(-2),...p.slice(0,2))
  blossom(side,side.len/2-.762,1.785,.064,.548)
  for(const [i,t] of Array.from('FLOWERS').entries())
   sign(q,2.098,2.612-.341*i,.158,.397,.414,t,red,'Trebuchet MS',725,1)
  blossom(q,2.365,2.266,.167,.157)
  sign(q,-.051,2.094,.132,3.64,.331,'Village Flower Shoppe',ecru,'Serif',526,1,false,true)
  q.front(-1.207,.953,.137,1.241,1.048,0xffffff,M.SIGN,petals())
  q.box(.027,1.149,.091,.811,.719,.018,ecru,M.MATTE)
  q.front(.027,1.159,.112,.721,.614,0x8ab5c6,M.MATTE)
  q.box(.022,1.364,.122,.504,.035,.016,ecru,M.MATTE)
  units(f,l,5.651,[[-148.675,-141.292,1.238,1.008,.614]])
 }
 const r=span(f,...p.slice(8,12))
 service(r,l,.128,.039,dark,1.017)
 shutter(r,l,0,2.979,.061,1.132,.662,0x65554a)
}
function walls(f,g){
 outline(g,f,p)
 const q=outlineFace(f,p)
 g.rect(q,-.837,.341,1.944,.371,.037)
 g.rect(q,.461,.315,.287,.287,.045)
}
export const florist=site(66559,village,walls,plate)
