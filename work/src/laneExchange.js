import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,atan2,hypot,min,max,abs,round,ceil,floor,tint,blend,rng,M,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,bronze,paper,silver,shell,course,reveal,pane,door,barnLamp,tiles,shade,blade,smallPrint} from './millwork.js'
import {glass,glazing,entry,room,tracklights,counter,tablet,displayCase} from './display.js'
import {chair,hoop} from './props.js'
import {pots,bush,tuft} from './garden.js'
import {arcade} from './ramona.js'
import {lime,wash,oak,aged,gild,panel,walls,sash,bracket,redTile,balcony,lantern,emblem,menu,cups,pendants,bottle,bottleRack} from './laneDetails.js'

import {display,rake,suspended,ribbon} from './laneGlass.js'

// 345 Hamilton. The one parcel contains three very different street
// planes. LiDAR puts the longer upper cornice almost at the lot line.
// A lower brick wall is plainly visible well behind the overhang.
const russet=0xad6147,brick=0xb5755c,beige=0xe3cba4,almond=0xf0dbb9
const putty=0xd8cab2,metal=0x514e49,glassBlue=0x6491ae
function brickCornice(f,l,w,h){
 f.box(0,h-.081,0,w,.155,.184,brick,M.BRICK)
 f.box(0,h+.016,.012,w+.051,.058,.221,0xaf896d,M.STONE)
 f.box(0,h-.389,.039,w,.073,.158,tint(brick,.941),M.BRICK)
 if(!l)return
 let n=round(w/.183)
 for(let i=0;i<n;i++)f.box(w*((i+.5)/n-.5),h-.274,.038,.089,.141,.087,brick,M.BRICK,13)
}
function glassBlock(q,l,W,H,b=0){
 // Offset rows of refracted light and rounded double rims, read as
 // thick translucent blocks even along the shallow clerestories.
 let a=pic('hamilton blocks',147,147,(g,w,h)=>{
  let r=rng(3749)
  for(let i=0;i<5;i++)for(let j=0;j<5;j++){
   let x=i*29.4,y=j*29.4
   g.fillStyle='#a8ac9e';g.fillRect(x,y,30,30)
   g.fillStyle='#484e43';g.fillRect(x+1.4,y+1.3,26.7,26.7)
   g.fillStyle='#81866f';g.fillRect(x+2.6,y+2.7,23.1,23.1)
   for(let n=0;n<28;n++){
    g.fillStyle=n%2?'rgba(209,227,223,.28)':'rgba(34,51,48,.28)'
    g.fillRect(x+r.b(3,18),y+r.b(3,22),r.b(3,7),r.b(.4,3))
   }
   g.fillStyle='rgba(255,255,231,.53)';g.fillRect(x+3,y+26,18,1.3)
   g.fillRect(x+22,y+4,1.8,10)
  }
 })
 let m=round(W/.874),n=max(1,round(H/.883))
 if(!l){q.front(0,b+H/2,.003,W,H,0x7e8984,M.GLASS);return}
 for(let i=0;i<m;i++)for(let j=0;j<n;j++){
  let X=W*((i+.5)/m-.5),Y=b+H*(j+.5)/n
  q.front(X,Y,.014,W/m+.003,H/n+.002,0xe6d3b8,M.SIGN,a)
 }
 glass(q,0,W,b,b+H,.017,.467)
}
function glassArch(f,l,w){
 const r=w/2
 let q=arcade(f,w,.671,4.286,r,4.286+r,.352,l,brick)
 glassBlock(q,l,w,3.628+r,.668)
 f.ring(0,4.286,.086,r,r,.148,0xa9634d,M.BRICK,l?24:10)
 f.box(0,.663,-.119,w+.149,.123,.477,tint(brick,.97),M.BRICK)
 if(l===2)for(let j=0;j<=21;j++){
  let a=pi*j/21
  f.beam([r*cos(a),4.286+r*sin(a),.091],[(r+.138)*cos(a),4.286+(r+.138)*sin(a),.091],.017,.009,0xcc9b7d,M.STONE)
 }
}
function bench(q,l){
 for(let s of [-1,1]){
  let v=q.sub(s*.879,0)
  v.box(0,.357,.021,.058,.416,.416,iron,M.METAL)
  v.ring(0,.579,.036,.058,.175,.027,iron,M.METAL,8)
  v.beam([0,.567,-.159],[0,1.055,-.319],.073,.043,iron,M.METAL)
  v.sub(0,-.018,pi/2).ring(0,.518,0,.229,.241,.042,iron,M.METAL,11)
 }
 for(let j=0;j<7;j++){
  q.box(0,.563,-.192+.062*j,1.81,.059,.042,iron,M.METAL)
  q.box(0,.607+.077*j,-.159-.026*j,1.811,.048,.04,iron,M.METAL)
 }
}
function bed(q,l,w,d,g,wall){
 if(g){g.rect(q,0,0,w,d);return}
 q.box(0,.317,0,w,.383,d,russet,M.BRICK)
 q.box(0,.515,0,w+.072,.082,d+.047,brick,M.BRICK)
 q.box(0,.559,0,w-.227,.016,d-.211,0x504132,M.SOIL)
 if(!l)return
 let k=round(w/.443),r=rng(q.x*8),p=wall?0x758649:0x68713b
 for(let i=0;i<k;i++){
  let x=(w-.421)*((i+.5)/k-.5)
  bush(q,x,.662,0,.379,r.b(wall?.528:.251,wall?.864:.481),r.pick([0xb3734d,p,p,p,p]),r,l,0)
 }
}
function neo(q,l){
 let W=30.772,H=20.444
 q.box(0,4.042,-.583,W,.264,1.884,almond,M.LIMESTONE)
 let bay=5.001,top=4.171
 for(let i=0;i<3;i++){
  let y=7.161+4.65*i
  let holes=Array.from({length:6},(_,j)=>[(j-2.5)*bay,4.206,y,y+1.27])
  walls(q,-W/2,W/2,top,y+2.231,holes,beige)
  for(let [x,w,b,t] of holes){
   let a=q.sub(x,0)
   let v=reveal(a,0,w,b,t,.267,putty,M.STONE)
   v.front(0,(t+b)/2,0,w,t-b,0x32495a,M.GLASS)
   if(l)v.box(0,(t+b)/2,.042,.066,t-b,.062,metal,M.METAL)
   for(let s of [-1,1])a.box(s*(w/2+.061),(b+t)/2,.094,.126,1.521,.359,almond,M.STUCCO)
   a.box(0,b-.066,.153,w+.246,.137,.474,almond,M.STUCCO)
   a.b.quad(a.p(-w/2,b+.551,.122),a.p(w/2,b+.551,.122),a.p(w/2,t-.057,-.082),a.p(-w/2,t-.057,-.082),glassBlue,M.METAL)
   a.box(0,b+.543,.116,w,.049,.061,0x314454,M.METAL)
   if(l)for(let s of [-1,1])a.b.tri(a.p(s*w*.5,b+.551,.119),a.p(s*w*.5,t-.062,-.078),a.p(s*w*.5,b+.552,-.071),0x3c677c,M.METAL)
   if(x>10)continue
   let f=a.sub(bay/2,0)
   f.box(0,t-.031,.091,bay-w,.106,.181,0xdfc59d,M.STUCCO)
   f.box(0,(b+t)/2,.052,.399,1.22,.127,0xdcc69e,M.STUCCO)
  }
  top=y+2.231
 }
 panel(q,-W/2,W/2,top,H,beige)
 // White wraparound rim and the small raised lift core at the parapet.
 for(let s of [-1,1])q.box(s*(W/2-.252),12.352,.302,.496,16.574,.711,0xf4ead7,M.STUCCO)
 q.box(0,H-.357,.261,W+.039,.733,.702,0xf1e7d4,M.STUCCO)
 q.box(0,H+.057,0,W+.13,.087,1.336,0xb4aa9b,M.METAL)
 q.box(-.353,21.194,-5.213,7.215,2.117,7.683,0xa69f90,M.STUCCO)
}
function entryBlock(f,l){
 let w=30.776
 let spans=[[-9.734,9.405,3.144,3.952],[.198,2.601,.156,3.414],[9.667,9.526,3.144,3.952]]
 walls(f,-w/2,w/2,0,4.052,spans,brick,M.BRICK)
 for(let [x,W,b,t] of spans){
  let a=f.sub(x,0)
  if(W>3){
   glassBlock(a.sub(0,-.069),l,W,.818,b)
   a.box(0,3.119,-.021,W+.051,.072,.146,russet,M.BRICK)
  }else{
   let q=arcade(a,W,.145,2.113,1.301,3.435,1.423,l,brick)
   door(q,0,.018,2.067,2.991,0x2b2826,l,0,true,23)
   q.front(0,1.817,-.101,W,3.614,iron,M.METAL)
   a.flat(0,.165,-.755,W,1.611,0x996143,M.BRICKWALK)
   sign(q,0,2.646,.124,.609,.207,'345',paper,'Sans',600,9)
   for(let s of [-1,1]){
    a.box(1.736*s,1.663,.024,.217,.33,.057,silver,M.METAL)
    a.box(1.736*s,1.672,.057,.164,.243,.016,iron,M.METAL)
   }
  }
 }
 let plate=pic('att hamilton',162,75,(g,w,h)=>{
  g.fillStyle='#e6e6e3';g.fillRect(0,0,w,h)
  g.fillStyle='#32aede';g.beginPath();g.arc(36,37,25,0,TAU);g.fill();g.clip()
  for(let j=0;j<7;j++){
   g.beginPath();g.moveTo(6,11+j*7);g.quadraticCurveTo(21,26+j*7,67,17+j*7)
   g.lineWidth=1.56;g.strokeStyle='#eee';g.stroke()
  }
 })
 f.box(5.141,2.363,.079,1.612,.724,.119,metal,M.METAL)
 sign(f,5.141,2.363,.144,1.58,.699,plate)
 sign(f,5.423,2.348,.148,.772,.316,'AT&T',iron,'Sans',680,1)
}
function benchesAndPaving(b,l,g=null){
 const a=new Frame(b,239.031,130.648)
 if(!g){
  a.flat(0,.163,.153,26.273,5.118,0xac7356,M.BRICKWALK)
  a.flat(14.123,.169,.759,2.031,3.802,0xad7555,M.BRICKWALK)
 }
 for(let x of [-8.419,-4.063]){
  let f=a.sub(x,.612)
  if(g)g.rect(f,0,0,1.838,.47)
  else bench(f,l)
 }
 bed(a.sub(-7.981,-1.457),l,9.251,1.074,g,false)
 for(let s of [-1,1])bed(a.sub(12.845+8.92*s,.611),l,10.947,1.191,g,true)
}
export function exchange(b,r,l){
 const f=new Frame(b,243.676,128.533),W=30.774,H=20.441
 let west=f.sub(-15.279,0),upper=f.sub(8.811,2.961)
 // Low red-brick stepped volume adjoining the restaurant row.
 let w=17.757
 west.box(0,4.994,-28.884,w,9.996,57.733,brick,M.BRICK)
 west.box(-5.587,3.533,1.304,6.649,7.049,2.852,russet,M.BRICK)
 west.box(-5.587,7.296,1.088,6.467,.527,1.373,0x585555,M.METAL)
 brickCornice(west,l,w,10.106)
 brickCornice(west.sub(-w/2,-28.88,pi/2),l,57.734,10.09)
 west.sub(-6.737,-19.498).box(5.312,11.126,-1.449,12.021,2.906,18.153,0xa16b52,M.BRICK)
 // Projecting glass-block recess at the change in building height.
 let side=new Frame(b,237.514,126.947,pi/2)
 side.box(0,4.931,-.396,8.637,9.852,.752,brick,M.BRICK)
 side.box(1.77,4.389,-.187,4.883,8.793,.482,brick,M.BRICK)
 brickCornice(side,l,8.634,9.853)
 brickCornice(side.sub(1.774,.132),l,4.812,8.786)
 let inset=west.sub(6.069,.473)
 glassArch(inset,l,2.566)
 inset.box(0,3.268,-.399,2.759,5.574,.086,0x423d38,M.STONE)
 // Main stucco shell. The lane-facing blank flank is an important part
 // of the silhouette. Only a thin row of glass blocks runs along its base.
 upper.box(0,12.194,-26.868,W,16.282,53.727,beige,M.STUCCO,62)
 upper.box(0,2.047,-27.745,W,4.103,52.457,brick,M.BRICK,62)
 let flank=upper.sub(W/2,-23.261,-pi/2)
 flank.box(0,12.208,.019,46.614,16.537,.183,0xeee8db,M.STUCCO)
 for(let j=0;j<5;j++)glassBlock(flank.sub(-19.557+4.349*j,.052),l,3.527,.864,3.003)
 upper.box(11.956,22.481,-43.999,6.648,7.106,10.389,0xbcbab4,M.STUCCO)
 upper.box(-2.684,20.821,-30.922,8.556,2.871,11.832,0xa6a29a,M.METAL)
 neo(upper,l)
 entryBlock(upper.sub(0,-1.517),l)
 benchesAndPaving(b,l)
}
export function exchangeWalls(g,r){
 if(r[0]!==64452)return false
 g.poly([219.536,131.336,226.175,131.336,226.175,128.525,237.119,128.525,237.119,129.978,251.385,129.978,251.385,128.544,253.988,128.544,253.988,129.978,267.858,129.978,...r[4].slice(0,16)],.098)
 benchesAndPaving(null,0,g)
 return true
}
