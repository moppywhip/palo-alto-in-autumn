// 1899 Park Boulevard. The low, projecting glass corner faces the lawn.
// The outer posts hold up the overhanging roof, well in front of the doors.
import {M,pi,rng} from './palette.js'
import {park,pavilion} from './peersPlan.js'

const cream=0xe4daca,stiles=0xece3d3,cedar=0x51382d,shade=0x423730
const [left,top,right,end]=pavilion
const run=(right-left)/2, span=(end-top)/2
const house=b=>park(b).sub(.5*(left+right),.5*(top+end),-pi/2,.139)
const bay=-6.385, reveal=2.972
const posts=[-2.69,2.13]

export function houseWalls(g){
 const f=house(null)
 g.rect(f,.035,-.01,14.79,5.97)
 g.rect(f,-5.45,3.36,3.82,.82)
 for(const x of posts)g.post(f,x,4.11,.084)
 g.rect(f,6.642,3.38,1.552,.84)
}

function eaves(f,l){
 const endH=2.14,peak=3.556,edge=0x675549
 // Both planes meet at the measured ridge. Side faces are closed
 // separately so a camera under the eave sees the painted soffit.
 for(const s of [0,pi]){
  const q=f.sub(0,0,s),d=run,x=span
  const a=q.p(-x,endH,d),b=q.p(x,endH,d),c=q.p(x,peak,0),e=q.p(-x,peak,0)
  q.b.quad(a,b,c,e,0x66554d,M.SHAKE,null,[0,0,5.35,2.31])
  q.b.quad(q.p(-x,endH-.096,d),q.p(-x,peak-.096,0),q.p(x,peak-.096,0),
   q.p(x,endH-.096,d),shade,M.PLANK,null,[0,0,3,6.3],.67)
  q.box(0,endH-.056,d,2*x+.035,.145,.088,edge,M.PLANK)
  q.box(0,endH+.007,d+.023,2*x+.076,.044,.092,0x473c36,M.METAL)
  const side=q.sub(x,0,-pi/2)
  for(const sign of [-1,1]){
   const strip=(u,y)=>side.p(sign*u,y,.001)
   q.b.quad(strip(0,peak),strip(d,endH),strip(d,endH-.094),strip(0,peak-.094),edge,M.PLANK)
  }
  const wall=q.sub(7.427,0,-pi/2)
  q.b.tri(wall.p(-4.74,2.021,0),wall.p(4.74,2.021,0),wall.p(0,peak-.103,0),cream,M.STUCCO,[q.u,0,q.v])
  if(!l)continue
  for(let j=-9;j<=9;j++){
   const u=.855*j
   q.pipe([u,2.04,d-.042],[u,2.573,d-1.861],.05,cedar,M.PLANK,.05,4)
  }
  for(let j=-5;j<=5;j++)wall.box(0,2.874+j*.047,.018,.787,.033,.056,shade,M.PLANK)
  for(const u of [-7.21,7.21]){
   q.pipe([u,2.01,d-.084],[u,1.91,3.059],.045,cedar,M.METAL)
   q.pole(u,3.045,0,1.921,.045,cedar,M.METAL)
  }
 }
 f.box(0,peak+.004,0,2*span+.057,.049,.21,0x544239,M.SHAKE)
}
function pane(f,l,x,w,z,sill,door=false){
 const y=(2.104+sill)*.5,h=2.104-sill
 f.front(x,y,z+.035,w,h,0x728180,M.GLASS,[0,0,w*.57,h*.57])
 for(const s of [-1,1])f.box(x+s*(w-.048)/2,y,z+.066,.063,h+.022,.105,stiles,M.PLANK)
 for(const Y of [sill,2.111])f.box(x,Y,z+.077,w+.034,.083,.127,stiles,M.PLANK)
 if(!door)return
 f.box(x,.693,z+.08,w-.052,.111,.101,stiles,M.PLANK)
 f.box(x,.089,z+.084,w-.063,.147,.121,cream,M.PLANK)
 if(!l)return
 f.box(x+w*.322,1.01,z+.143,.052,.313,.037,0x79654b,M.METAL)
 f.pipe([x+w*.363,.934,z+.17],[x+w*.363,1.148,z+.17],.017,0xc1b68e,M.METAL)
 for(const k of [.941,1.14])f.pipe([x+w*.363,k,z+.17],[x+w*.309,k,z+.131],.012,0xb8b5a3,M.METAL)
}
function paper(f){
 // Children's paper cutouts hung on the inside faces of the windows.
 const r=rng(1899),ink=[0x417a79,0xcb803d,0xe9c44b,0x8d5347,0x42713f,0xbb4743]
 for(const [x,w] of [[-.24,1.63],[1.63,1.54],[3.12,.81]]){
  for(let i=-1;i<=1;i++){
   const u=x+i*w*.257,y=r.b(1.16,1.66)
   f.front(u,y-.111,.045,.034,.34,0x749443)
   for(let j=0;j<7;j++){
    const a=j*2.3999,h=.037*Math.sqrt(j)
    f.disk(u+h*Math.cos(a),y+h*Math.sin(a),.046+j*.0018,.054,.046,r.pick(ink),M.MATTE,7)
   }
  }
 }
 for(const [x,y] of [[-2.481,1.53],[-2.204,1.46]]){
  f.front(x,y,.049,.189,.25,0xd6d0c4)
  for(let j=0;j<5;j++)f.front(x,y+.074-j*.027,.051,.139,j?.009:.017,0x78726c)
 }
}
export function drawHouse(b,rec,l){
 const f=house(b)
 f.box(.035,1.096,-.013,14.79,2.222,5.97,cream,M.STUCCO)
 // Projecting corner lounge and the solid return by the double doors.
 f.box(-5.453,1.069,3.375,3.814,2.153,.802,cream,M.STUCCO)
 f.box(6.642,1.066,3.376,1.554,2.174,.824,cream,M.STUCCO)
 for(let i=0;i<3;i++)pane(f,l,bay-.302+1.271*i,1.285,3.776,.705)
 pane(f.sub(-3.546,3.377,-pi/2),l,0,.796,0,.72)
 const main=f.sub(0,reveal)
 for(let i=0;i<4;i++)pane(main,l,-2.651+1.786*i,1.81,0,.735)
 for(const x of [4.02,4.795])pane(main,l,x,.792,0,.084,true)
 pane(main,l,5.552,.641,0,.536)
 const back=f.sub(0,-2.998,pi)
 for(let i=0;i<4;i++)pane(back,l,-1.148+1.982*i,1.923,0,.89)
 for(let i=0;i<2;i++)pane(back,l,-5.83+i*1.45,.806,0,.061,true)
 for(const x of posts){
  f.box(x,1.124,4.11,.148,2.249,.149,cedar,M.PLANK)
  if(l)f.box(x,.077,4.11,.176,.164,.177,0x4b403a,M.METAL)
 }
 f.box(0,2.14,4.118,15.668,.168,.148,cedar,M.PLANK)
 if(l>1)paper(main)
 if(l){
  for(const x of [-2.318,1.84,4.381])f.box(x,2.177,3.641,.332,.061,.169,0xf0e5c4,M.GLOW)
  for(const x of [3.606,5.222])main.box(x,.071,.105,.051,.143,.086,0x554a42,M.METAL)
  for(let i=0;i<3;i++)back.box(-5.127,1.32+i*.053,.046,.22,.033,.053,0x294e4d,M.METAL)
 }
 eaves(f,l)
}
