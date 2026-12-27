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

const cream=0xe7c184,creamEdge=0xf2d9ad,ochre=0xc79f6b,bronzeEdge=0x373837
const turquoise=0x7ca8a4,indigo=0x133165,service=0x2157a0
const west=181.932,east=201.415,north=154.761,south=185.944,width=east-west,length=south-north
const centerX=(east+west)/2,centerZ=(south+north)/2
function bands(f,w,y){
 f.box(0,y,.021,w,.607,.064,creamEdge,M.STUCCO,31)
 for(let h of [-.306,0,.308])f.box(0,y+h,.041,w,.018,.067,ochre,M.STUCCO,31)
}
function glazingStrip(f,l,x,w,b,t,panes,sunk=.149,blinds=false){
 let a=reveal(f,x,w,b,t,sunk,cream)
 let R=rng(x+t+f.x)
 for(let i=0;i<panes;i++){
  let X=w*((i+.5)/panes-.5)
  let g=tint(turquoise,R.b(.919,1.052))
  a.front(X,(b+t)/2,0,w/panes+.004,t-b,g,M.GLASS)
  if(blinds&&l)a.front(X,(b+t)/2+.132,.018,w/panes-.036,t-b-.321,tint(turquoise,.81),M.BLINDS)
 }
 for(let i=0;i<=panes;i++)a.box((i/panes-.5)*w,(b+t)/2,.021,.034,t-b,.052,bronzeEdge,M.METAL,1)
 for(let y of [b,t])a.box(0,y,.029,w,.053,.076,bronzeEdge,M.METAL,17)
 a.box(0,b+.019,.177,w,.036,.048,0x756c55,M.METAL)
}
function side(f,l){
 let base=4.397
 for(let [i,[b,t]] of [[5.997,8.152],[10.012,12.381],[14.037,16.273],[18.012,20.429]].entries()){
  let W=length-4.053
  let holes=i?[[0,W,b,t]]:[[-9.027,8.429,b,t],[0,7.936,b,t],[9.027,8.429,b,t]]
  let split=i===0?[[0,1.318,4.45,5.673],[-8.851,1.318,4.45,5.673],[8.851,1.318,4.45,5.673]]:[]
  if(split.length){
   walls(f,-length/2,length/2,base,5.74,split,cream)
   for(let [x,w,B,T] of split)glazingStrip(f,l,x,w,B,T,1)
   base=5.738
  }
  walls(f,-length/2,length/2,base,t+.922,holes,cream)
  for(let [x,w] of holes)glazingStrip(f,l,x,w,b,t,i?17:5,.105)
  if(i<3)bands(f,length,t+.683)
  base=t+.916
 }
 f.box(0,21.33,-.048,length+.021,.123,.269,0x554945,M.METAL)
}
// Two polished blue frames recessed in a single dark-green transom bay.
function cashFacade(q,l){
 let v=q.sub(0,-1.057)
 v.front(0,2.303,0,4.36,4.527,cream,M.STUCCO)
 v.front(0,3.701,.008,4.31,1.311,turquoise,M.GLASS)
 for(let x of [-2.157,-.697,.697,2.157])v.box(x,3.714,.047,.058,1.343,.068,bronzeEdge,M.METAL)
 for(let y of [3.037,4.361])v.box(0,y,.063,4.358,.086,.122,bronzeEdge,M.METAL)
 for(let x of [-.761,.761]){
  let a=v.sub(x,.046)
  a.box(0,1.379,0,1.26,2.457,.089,indigo,M.METAL)
  a.box(0,1.161,.088,1.067,1.871,.183,0x686963,M.METAL)
  a.box(0,2.361,.064,1.211,.398,.076,service,M.METAL)
  sign(a,-.034,2.361,.106,.939,.233,'CHASE',paper,'Sans',655,12,true)
  if(!l)continue
  a.box(0,1.284,.207,.89,1.48,.072,0x2b2e31,M.METAL)
  a.box(-.065,1.447,.257,.643,.447,.083,iron,M.MATTE)
  a.front(-.063,1.441,.304,.535,.304,0x38516a,M.GLASS)
  a.box(-.074,1.011,.335,.478,.074,.257,0x999a95,M.METAL)
  a.box(.316,1.078,.272,.118,.062,.046,0x66844a,M.GLOW)
  a.box(0,.531,.264,.978,.129,.219,0x343839,M.METAL)
 }
}
function planter(v,l,w){
 v.box(0,.344,0,w,.422,.877,0x9e8a70,M.STONE)
 v.box(0,.566,0,w+.069,.071,.93,0xb7a387,M.STONE)
 v.box(0,.605,0,w-.132,.038,.771,0x685043,M.SOIL)
 let R=rng(v.z)
 if(l)for(let j=0;j<7;j++){
  let x=(j-3)*(w-.479)/7
  tuft(v,x,.619,.224,.468,.401,R.pick([0x537149,0x617638,0x94ac5b]),R)
  if(j%2===0)bush(v,x,.586,-.114,.393,.416,0x637a43,R,l)
 }
}
function banking(q,l){
 let start=north-centerZ
 let spans=[]
 for(let i=0;i<5;i++)spans.push([-8.857+i*4.429,4.329,.148,4.446])
 walls(q,start+3.801,-start-.019,0,4.45,spans,cream)
 for(let [j,[x,w]] of spans.entries()){
  let a=q.sub(x,0)
  // Deep porch with a coved light at every circular column.
  let col=-w/2-.046
  q.pole(x+col,-.313,.146,4.322,.349,cream,M.STUCCO,.349,l?16:8)
  a.box(0,4.457,-.527,w+.151,.128,1.177,cream,M.STUCCO)
  a.pole(0,-.475,4.361,.029,.078,0xffedcd,M.GLOW)
  a.flat(0,.156,-.584,w+.168,1.22,0xb7ad9e,M.CONCRETE)
  if(!j){
   cashFacade(a,l)
   continue
  }
  a.box(0,.246,-.976,w,.273,.231,ochre,M.STONE)
  a.front(0,2.377,-1.027,w+.14,4.122,0x467873,M.GLASS)
  for(let k=0;k<4;k++)a.box(w*(k/3-.5),2.369,-.974,.053,4.145,.096,bronzeEdge,M.METAL)
  for(let y of [3.291,4.342])a.box(0,y,-.971,w,.061,.092,bronzeEdge,M.METAL)
  if(l){
   a.front(0,1.841,-.991,w-.03,2.714,0x5e8280,M.BLINDS)
   planter(a.sub(0,-.432),l,w-.751)
  }
 }
 for(let x of [-11.114,11.122]){
  q.sub(x,-.536,(x<0?-1:1)*pi/2).front(0,2.302,0,1.123,4.352,cream,M.STUCCO)
 }
}
function marked(q,l){
 let stamp=pic('hamilton logo',311,62,(a,w,h)=>{
  textFit(a,'CHASE',127,31,236,39,'Sans',680,'#12356b',10)
  for(let i=0;i<4;i++){
   a.save();a.translate(277,31);a.rotate(i*pi/2)
   a.fillStyle='#18519a';a.beginPath();a.moveTo(-23,-10);a.lineTo(-10,-23);a.lineTo(10,-23);a.lineTo(10,-10);a.closePath();a.fill();a.restore()
  }
 })
 sign(q,0,2.8,.057,1.529,.299,stamp)
}
function portico(b,l){
 // The tower entry crosses the corner, with a free-standing corner pier
 // and a diagonal glass door behind it. Leave both approaches walkable.
 let f=new Frame(b,west,north)
 f.flat(2.032,.158,2.063,4.232,4.214,0xb9ada3,M.CONCRETE)
 f.box(2.054,4.397,2.046,4.116,.13,4.111,cream,M.STUCCO)
 f.box(.779,2.243,.771,1.557,4.476,1.539,cream,M.STUCCO)
 f.box(4.024,2.208,1.001,.463,4.396,2.077,cream,M.STUCCO)
 f.box(1.009,2.241,4.012,2.05,4.462,.489,cream,M.STUCCO)
 f.pole(2.441,2.481,4.311,.041,.119,0xffdea0,M.GLOW)
 let a=f.sub(2.971,2.971,.75*pi),w=2.81
 room(a,w,4.421,4.027,0xede3d3,0xa99f91,0xefeadd)
 entry(a,0,0,1.909,4.313,bronzeEdge,l,'',true,2.486)
 for(let s of [-1,1])glazing(a,s*1.189,.482,.182,4.312,1,bronzeEdge,l,0,2.483)
 counter(a.sub(0,-2.45),2.262,1.226,.743,0x8b6546,0xd8cebf)
 let v=a.sub(0,-4.019)
 v.box(0,2.199,.009,2.863,1.463,.086,0xf0eada,M.LIMESTONE)
 marked(v.sub(0,.047,0,-.575),l)
 marked(f.sub(0,.829,pi/2),l)
 for(let t of [f.sub(1.522,0,pi),f.sub(0,2.844,pi/2)]){
  sign(t,0,4.968,.071,.716,.318,'300',bronzeEdge,'Sans',592,7)
  sign(t,0,4.695,.071,1.668,.296,'Hamilton',bronzeEdge,'Sans',562,1)
 }
}
function circle(q,l){
 // The circular vent has a second stone reveal and a radial grille.
 q.disk(0,21.338,.025,.817,.817,0x464744,M.METAL,18)
 for(let [r,d,z,col] of [[.819,.172,.067,creamEdge],[.979,.042,.071,ochre]])q.ring(0,21.338,z,r,r,d,col,M.STONE,29,0,TAU)
 if(l){
  for(let x=-.724;x<.814;x+=.133){
   let h=1.97*Math.sqrt(.815*.815-x*x)
   q.box(x,21.338,.051,.037,h,.037,0x85806b,M.METAL)
   q.box(0,21.338+x,.055,h,.035,.04,0x908366,M.METAL)
  }
 }
}
function endWall(f,l,front){
 const w=width,h=21.347
 let proj=front?1.146:.873,A=3.469
 const holes=[[-5.583,2.432],[5.574,2.491]]
 for(let i=0;i<4;i++){
  let b=6.032+i*3.986,t=b+2.311,y=i?b-1.317:4.404
  let openings=holes.map(([x,W])=>[x,W,b,t+i*.014])
  if(i===0&&front)openings[1][3]=9.021
  walls(f,-w/2,w/2,y,i===3?h:b+2.674,openings,cream)
  for(let [x,W,B,T] of openings){
   if(i===0&&front&&x>0){
    let q=arcade(f.sub(x,0),W,B,7.774,1.249,T,.571,l,cream)
    q.front(0,(B+T)/2,0,W,T-B,0x578187,M.GLASS)
    q.box(0,6.783,.049,W,.045,.054,metal,M.METAL)
   }else glazingStrip(f,l,x,W,B,T,1,.146,i===1)
  }
  if(i<3)bands(f,w,8.997+i*3.971)
 }
 let q=f.sub(.578,proj)
 q.box(0,11.211,-proj/2-.122,6.857,22.41,proj+.239,cream,M.STUCCO)
 circle(q.sub(0,.052),l)
 // The sloped cap has the same pitch as the two low triangular shoulders.
 let a=q.sub(0,.041)
 a.b.tri(a.p(-A,22.391,0),a.p(A,22.391,0),a.p(0,23.369,0),cream,M.STUCCO)
 for(let s of [-1,1]){
  a.b.quad(a.p(0,23.374,0),a.p(s*A,22.39,0),a.p(s*A,22.39,-proj-.31),a.p(0,23.374,-proj-.31),0x725f50,M.METAL)
  a.beam([s*A,22.403,.04],[0,23.394,.041],.124,.212,0x594946,M.METAL)
  a.sub(s*A,-proj/2,-s*pi/2).front(0,22.187,0,proj+.285,.408,cream,M.STUCCO)
 }
 f.b.tri(f.p(-w/2,h,0),f.p(w/2,h,0),f.p(0,23.318,0),cream,M.STUCCO)
 for(let s of [-1,1])f.beam([s*w/2,h,.03],[0,23.325,.048],.121,.169,0x564539,M.METAL)
}
const metal=0x333432
function planterBay(f,l){
 let q=f.sub(-5.653,2.199),w=8.199
 let R=rng(300)
 let holes=[[.118,3.051,.151,4.492]]
 walls(q,-w/2,w/2,0,5.258,holes,cream)
 let s=display(q,l,.118,3.054,4.489,0,1.639,'',{depth:.553,sill:.169,frame:cream,trim:bronzeEdge,wall:0xb3a98f,paving:0x978e7f,ceiling:0xbdb398,cross:3.423})
 counter(s.sub(-.069,-2.935),2.417,1.17,.691,0x8a775f,0xe0d5c0)
 pendants(s,l,0,-1.652,2.445,4.418,1.896,3,0x594b36)
 for(let i=0;i<2;i++){
  let y=5.246+i*4.001,t=y+2.683
  walls(q,-w/2,w/2,y,i?13.513:y+4.021,[[0,2.775,y+.212,t]],cream)
  let v=reveal(q,0,2.775,y+.213,t,1.678,cream)
  pane(v,0,2.768,y+.214,t,2,bronzeEdge,23,l)
  q.box(0,y+.267,.026,2.869,.242,.423,0x66513b,M.STONE)
  if(l)for(let k=-3;k<=3;k++)bush(q,k*.396,y+.369,.079,.409,R.b(.529,.833),R.pick([0x455932,0x34482a,0x64883c]),R,l)
  bands(q,w,y-.039)
 }
 q.b.tri(q.p(-w/2,13.509,0),q.p(w/2,13.509,0),q.p(0,14.338,0),cream,M.STUCCO)
 for(let s of [-1,1]){
  q.beam([s*w/2,13.516,.023],[0,14.341,.026],.087,.117,0x786044,M.METAL)
  q.beam([s*w/2,13.139,.012],[0,13.974,.012],.444,.053,creamEdge,M.STONE)
  q.sub(s*w/2,-1.11,-s*pi/2).front(0,6.757,0,2.221,13.514,cream,M.STUCCO)
  q.b.quad(q.p(0,14.332,0),q.p(s*w/2,13.514,0),q.p(s*w/2,13.514,-2.341),q.p(0,14.332,-2.341),0x6b6052,M.METAL)
 }
}
export function bank(b,r,l){
 let w=new Frame(b,west,centerZ,pi/2),e=new Frame(b,east,centerZ,-pi/2)
 let n=new Frame(b,centerX,north,pi),s=new Frame(b,centerX,south)
 for(let f of [w,e]){
  side(f,l)
  // Seamed metal gabled roof instead of a flat extrusion. Ridge height
  // and slope come from independent east-west LiDAR cuts.
  f.b.quad(f.p(-length/2,21.342,.012),f.p(length/2,21.342,.012),f.p(length/2,23.33,-width/2),f.p(-length/2,23.33,-width/2),0x755d52,M.METAL)
  if(l)for(let j=0;j<28;j++){
   let x=length*((j+.5)/28-.5)
   f.beam([x,21.36,0],[x,23.364,-width/2],.039,.04,0x5c4d44,M.METAL)
  }
 }
 endWall(n,l,true);endWall(s,l,false)
 panel(n,-width/2,width/2-3.811,0,4.418,cream)
 panel(s,-width/2,width/2,0,4.418,cream)
 banking(w,l)
 for(let j=0;j<4;j++){
  let x=-8.241+j*5.462
  let a=e.sub(x,0)
  let v=reveal(a,0,5.373,.152,4.421,.996,cream)
  pane(v,0,5.37,.153,4.419,4,bronzeEdge,23,l,0,3.281,.047,turquoise)
  e.pole(x-2.724,-.314,.154,4.29,.348,cream,M.STUCCO,.349,l?16:8)
 }
 for(let x of [-10.996,10.998])e.sub(x,-.552,(x>0?1:-1)*pi/2).front(0,2.231,0,1.141,4.464,cream,M.STUCCO)
 e.pole(10.927,-.314,.154,4.29,.348,cream,M.STUCCO,.348,l?16:8)
 for(let j of [-1,1])e.box(j*13.318,2.21,-.56,4.601,4.42,1.119,cream,M.STUCCO)
 portico(b,l)
 planterBay(n,l)
}
export function bankWalls(g,r){
 if(r[0]!==51741)return false
 g.poly([west,158.562,west,159.264,182.982,159.264,182.982,163.689,west,163.689,west,south,188.759,south,188.759,186.868,195.703,186.868,195.703,south,east,south,east,152.584,193.197,152.584,193.197,153.558,187.653,153.558,187.653,north,185.727,north,185.727,156.729,183.901,158.562],.086)
 g.rect(new Frame(null,west,north),.779,.771,1.557,1.539,.076)
 for(let i=0;i<2;i++)g.disc(182.247,159.288+4.429*i,.351)
 return true
}

