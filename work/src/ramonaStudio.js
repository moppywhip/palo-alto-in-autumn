// Pedro de Lemos studios and court. HABS CA-2067 A-A and B-B show
// the projecting gridded light, long stair rake and broken eaves.
import {M,pi,cos,sin,round,tint,rng} from './palette.js'
import {Frame} from './mesh.js'
import {pic,sign} from './atlas.js'
import {glazing} from './display.js'
import {reveal,tiles} from './millwork.js'
import {redTile,walls,lantern} from './laneDetails.js'
import {courtFloor,courtSteps,bellCote} from './ramonaStone.js'
import {stair} from './ramona520Plan.js'
import {pots} from './garden.js'
const white=0xf4e6d0,wash=0xe5d7c2,iron=0x302723,wood=0x48362e,umber=0x694236,gold=0xbb9157
const clay=0xb86b47,ochre=0xb4946b,bronze=0x645341
const at=(b,z,x=60.038)=>new Frame(b,x,z,-pi/2)
const Y=stair.floor+(stair.n+stair.m)*stair.rise

export function relief(){
 return pic('de-lemos-step-tile',140,140,(p,w,h)=>{
  p.fillStyle='#cfa26c';p.fillRect(0,0,w,h)
  p.translate(70,70)
  p.fillStyle='#efe0bd';p.fillRect(-62,-62,124,124)
  p.fillStyle='#465852';p.fillRect(-57,-57,114,114)
  for(let i=0;i<4;i++){
   p.fillStyle='#b77451'
   p.fillRect(-55,-55,46,46)
   p.strokeStyle='#f3c779';p.lineWidth=6
   p.beginPath()
   for(let [x,y]of [[-14,-12],[-45,-12],[-45,-45],[-26,-45],[-26,-28],[-36,-28]])
    p.lineTo(x,y)
   p.stroke()
   p.fillStyle='#f1dcad';p.fillRect(-5,-53,10,43)
   p.rotate(pi/2)
  }
  p.rotate(pi/4)
  p.fillStyle='#4f3931';p.fillRect(-22,-22,44,44)
  p.fillStyle='#e5b685';p.fillRect(-16,-16,32,32)
  p.fillStyle='#627e76';p.fillRect(-9,-9,18,18)
 })
}
function gridded(q,l,x,b,w,h,arched=true){
 let f=q.sub(x,.026,0,b)
 const straight=arched?h-w*.5:h
 if(!arched)f.front(0,straight*.5,.013,w,straight,0x514a42,M.WINDOW)
 else{
  f.arch(0,0,.021,w,h-.002,0x584639,M.WINDOW,16)
  f.ring(0,straight,.047,w*.5,w*.5,.061,wood,M.PLANK,16)
  f.ring(0,straight,.018,w*.5+.062,w*.5+.062,.068,wash,M.STONE,16)
 }
 for(let s of [-1,1])f.box(s*w*.5,straight*.5,.034,.071,straight+.056,.092,wood,M.PLANK)
 f.box(0,-.029,.021,w+.174,.091,.176,white,M.STONE)
 if(!l)return
 for(let i=-2;i<=2;i++){
  const u=w*i/6,H=arched?straight+Math.sqrt((w*.5)**2-u*u):h
  f.box(u,H*.5,.062,.021,H,.052,wood,M.PLANK)
 }
 const n=round(straight/.241)
 for(let i=1;i<=n;i++)f.box(0,straight*i/n,.069,w,.031,.041,wood,M.PLANK)
 for(let k of [-1,1]){
  f.box(k*w*.273,.5*straight,.148,.039,straight+.23,.048,iron,M.IRON)
  f.pole(k*w*.273,.147,straight+.112,.138,.04,iron,M.METAL,.007,6)
 }
 for(let y of [.066,straight-.072])f.box(0,y,.159,w+.133,.036,.051,iron,M.IRON)
}
function upperDoor(q,l){
 q.box(0,1.172,-.016,1.083,2.322,.089,wood,M.PLANK)
 for(let j=0;j<3;j++){
  let y=.478+j*.668
  q.front(0,y,.036,.613,.496,0x5a392a,M.PLANK)
  for(let s of [-1,1]){
   q.box(.345*s,y,.058,.064,.639,.058,umber,M.PLANK)
   q.box(0,y+.298*s,.064,.754,.055,.064,umber,M.PLANK)
  }
 }
 if(l){
  q.box(.426,1.123,.046,.079,.291,.031,bronze,M.METAL)
  q.ball(.426,1.129,.116,.052,gold,M.CHROME,.052,.046,9)
 }
}
function dormer(f,x,l,h){
 const q=f.sub(x,-1.621)
 q.box(0,h+.291,-1.307,1.469,2.17,2.627,wash,M.STUCCO)
 q.b.tri(q.p(-.734,h+1.368,.011),q.p(.734,h+1.368,.011),q.p(0,h+1.794,.011),wash,M.STUCCO)
 gridded(q,l,0,h+.182,.618,1.074)
 for(let s of [-1,1]){
  const p=q.sub(0,-1.194,-s*pi/2)
  tiles(p,0,h+1.339,0,2.862,.859,.49,clay,l)
 }
}
function office(b,l){
 const f=at(b,55.921)
 let back=f.sub(0,-.125)
 reveal(f,0,2.229,.159,2.531,.325,umber,M.PLANK)
 back.flat(0,.179,.237,2.398,.753,0xbca081,M.STONE)
 // Keep the closed office doors translucent at the top with a real
 // setback, cane shade and timber panels on the room side of the glass.
 const p=back.sub(0,-.254)
 p.box(0,1.528,-.437,2.412,2.944,.801,0x392518,M.PLANK,62)
 p.front(0,1.531,-.756,2.286,2.663,0x92724c,M.PLANK)
 for(let i=-3;i<=3;i++){
  p.box(i*.333,1.572,-.649,.029,2.18,.109,wood,M.PLANK)
  for(let j=0;j<4;j++)p.box(i*.333,.55+.532*j,-.676,.284,.465,.065,tint(umber,1+(j%2)*.226),M.PLANK)
 }
 if(l)for(let i=0;i<(l===2?103:34);i++)p.box(0,.981+(l===2?.0148:.0444)*i,-.311,2.134,l===2?.012:.036,.014,tint(0xc0a77d,.66+.221*cos(i*3.881)),M.MATTE)
 let opening=2.226
 for(let s of [-1,1]){
  const q=f.sub(s*opening*.25,.071)
  glazing(q,0,opening*.5,.199,2.491,3,wood,l,0,1.747,.048,.769)
  q.box(0,.482,-.012,1.08,.562,.147,wood,M.PLANK)
  q.front(0,.482,.071,.895,.414,0x352b26,M.PLANK)
  for(let j=0;j<3;j++)q.box(0,.819+j*.416,.027,1.094,.046,.108,wood,M.PLANK)
  if(l)q.pole(-s*.446,.104,.979,.408,.017,bronze,M.CHROME)
 }
 f.box(0,2.578,.054,opening+.209,.218,.25,wood,M.PLANK)
 f.front(0,3.239,.013,2.499,1.178,white,M.STUCCO)
 if(l){
  for(let s of [-1,1]){
   const v=f.sub(s*1.249,.092)
   for(let i=0;i<10;i++)v.front(0,.421+.19*i,.064,.186,.187,0xe3d5be,M.SIGN,relief())
  }
  sign(f,0,2.582,.184,.312,.124,'522',gold,'Fraunces',662,3)
  sign(f,.375,3.496,.035,.387,.126,'522',iron,'Fraunces',602,5)
  lantern(f,0,2.917,.235,l)
  // Shallow, combed plaster in the tympanum. Continue the two
  // mirrored fans down to the top of the timber door frame.
  if(l===2)for(let s of [-1,1]){
   for(let j=0;j<9;j++){
    const v=(k,t)=>[s*(.033+.047*k+.469*t),2.719+.051*k*(1-t)+.033*sin(t*pi),.018]
    for(let k=0;k<6;k++)f.pipe(v(j,k/6),v(j,(k+1)/6),.006,0xdbc8aa,M.STUCCO,.006,5)
   }
  }
 }
 // Tapered tile-coloured line over the pointed arch, with the five
 // exposed wood corbels of the projecting window immediately above.
 for(let s of [-1,1])for(let i=0;i<14;i++){
  const A=i/14,B=(i+1)/14
  const end=k=>[1.635*s*(1-k*k),1.876+1.417*k,.112]
  f.pipe(end(A),end(B),.064,0xd4c4ab,M.STONE,.064,6)
 }
}
export function deLemos(b,l){
 courtFloor(b,l)
 const f=at(b,52.395),D=9.632
 // The original showroom extends to the stairs at the east end. Its
 // west side is a closed office and stair hall above the first arch.
 f.front(0,5.981,0,D,4.336,wash,M.STUCCO)
 walls(f,-D/2,D/2,.082,3.813,[[-3.526,2.229,.16,2.531]],wash)
 office(b,l)
 const entrance=at(b,stair.Z-(stair.outer+stair.inner)/2,60.051)
 upperDoor(entrance.sub(0,.024,0,Y),l)
 const wing=f.sub(-3.415,.953)
 wing.box(0,5.125,-.489,1.427,2.613,.981,white,M.STUCCO)
 gridded(wing,l,0,4.334,.832,1.764)
 redTile(wing,l,1.59,6.414,-.981,1.171,.493,clay,.183)
 for(let i=-2;i<=2;i++)wing.box(i*.283,3.685,-.395,.127,.271,1.45,umber,M.PLANK)
 for(let j=0;j<5;j++)gridded(f,l,-1.088+1.335*j,4.652,.808,1.793)
 const g=new Frame(b,60.012,53.542,0)
 // A lean-to follows the slope of the stair. Gridded lights have
 // actual iron security bars with spear tips and two cross ties.
 const high=7.228,w=3.961
 g.front(w*.5,3.991,.009,w,1.8,wash,M.STUCCO)
 g.b.quad(g.p(0,4.891,.009),g.p(w,4.891,.009),g.p(w,5.992,.009),g.p(0,high,.009),white,M.STUCCO)
 g.sub(w,-1.144,-pi/2).front(0,4.638,0,2.307,2.861,wash,M.STUCCO)
 gridded(g,l,.942,4.684,.712,1.479,false)
 gridded(g,l,2.869,4.092,.711,1.419,false)
 tiles(g.sub(w+.181,0,-pi/2),-1.046,5.873,-w-.181,2.56,w+.284,1.494,clay,l)
 redTile(f,l,9.862,7.974,-7.168,7.559,2.781,clay,.359)
 for(let x of [-3.451,-.236,3.158])dormer(f,x,l,8.597)
 const chimney=f.sub(1.328,-2.479)
 chimney.box(0,9.476,0,.938,3.007,.806,wash,M.STUCCO)
 chimney.box(0,10.963,0,1.036,.152,.909,0xbd9b79,M.STONE)
 for(let j=0;j<3;j++)chimney.front(0,9.592+.33*j,.417,.327,.328,white,M.SIGN,relief())
 courtSteps(b,l)
 const B=new Frame(b,66.164,58.587,pi)
 // The floor below the two east windows belongs to the jeweller.
 // Leave the view from the court through both of its arched lights.
 B.box(0,4.998,-.188,11.761,2.278,.367,white,M.STUCCO)
 B.box(3.041,1.974,-.188,5.679,3.772,.367,white,M.STUCCO)
 let r=rng(526525)
 for(let [u,y,w,h]of [[4.921,4.766,.759,1.29],[.571,4.68,.671,1.307],[-3.547,4.71,.927,1.531]]){
  gridded(B,l,u,y,w,h)
  if(l)B.front(u,y-.344,.024,.266,.266,white,M.SIGN,relief())
 }
 redTile(B,l,11.893,6.153,-1.528,1.819,.527,clay,.42)
 bellCote(b,l)
 if(l){
  for(let s of [1,-1])pots(f,-3.659+s*.882,.364,r,l,.938,0x9c4844)
  for(let j=0;j<4;j++){
   const p=new Frame(b,67.312+j*.57,56.057,0)
   p.box(0,.317,0,.562,.323,.38,ochre,M.STONE)
   pots(p,0,0,r,l,.69,0xb64440,.483)
  }
 }
}
