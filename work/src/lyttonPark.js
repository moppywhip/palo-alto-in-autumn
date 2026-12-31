// Lytton and the rail-side bend of El Camino Park. See
// references/lytton.md for the material board, aerial and survey.
import {Frame} from './mesh.js'
import {M,pi} from './palette.js'
import {fieldWalks} from './southDiamond.js'

const block=0xc8ae81,base=0xac9c84,shadow=0x4b4f4a,edge=0x696e6a,
 metal=0x8e938e,cap=0xacae9f,opal=0xc1c8bb,iron=0x363d39
const X=-232.979,Z=-292.651
const w=6.972,d=4.776,rw=7.516,rd=5.789
const frame=b=>new Frame(b,X,Z,-.0062)
const roof=z=>5.049+z*.1687
const wings=[
 [-8.018,-3.933,2.646,3.623,2.571],
 [2.821,6.213,9.467,3.886,3.137]
]

function prepare(data,rec){
 rec[2]=roof(rd)+.088
 fieldWalks.prepare(data)
}
function walls(g){
 const q=frame()
 g.rect(q,0,0,w*2,d*2,.092)
 for(const [x,z,a,b] of wings)g.rect(q,x,z,a,b,.081)
 fieldWalks.walls(g)
}

// The three small lights sit on the pitched plane. The framing divides
// the translucent panels into one by two foot rectangles.
function light(f,x,z,y,l){
 const pane=(a,v,k=0)=>f.p(x+a,y+v*.1687+k,z+v)
 f.b.quad(pane(-.618,.896),pane(.618,.896),pane(.618,-.896),pane(-.618,-.896),opal,M.MATTE)
 const rail=(a,b,c,d,h,t,col)=>f.beam([x+a,y+b*.1687+h,z+b],[x+c,y+d*.1687+h,z+d],t,.058,col,M.METAL)
 for(let s of [-1,1]){
  rail(.631*s,-.941,.631*s,.941,-.178,.396,edge)
  rail(-.611,.921*s,.611,.921*s,-.182,.404,metal)
  if(l){
   rail(.604*s,-.931,.604*s,.931,.018,.036,cap)
   rail(-.622,.89*s,.622,.89*s,.015,.039,cap)
  }
 }
 if(l===2){
  for(let j=-1;j<2;j++)rail(.305*j,-.92,.305*j,.92,.004,.009,metal)
  for(let s of [-1,1])rail(-.616,s*.3,.616,s*.3,.005,.009,metal)
 }
}

function canopy(f,l){
 const v=(x,z,h=0)=>f.p(x,roof(z)+h,z)
 for(const y of [-.168,.016]){
  const a=y>0?rw:-rw
  f.b.quad(v(-a,rd,y),v(a,rd,y),v(a,-rd,y),v(-a,-rd,y),y>0?metal:edge,M.METAL)
 }
 for(const s of [-1,1]){
  f.beam([s*rw,roof(-rd)-.053,-rd],[s*rw,roof(rd)-.053,rd],.246,.102,edge,M.METAL)
  f.box(0,roof(rd*s)-.055,rd*s,rw*2,.237,.11,edge,M.METAL)
  f.box(0,roof(rd*s)+.056,rd*s,rw*2+.103,.039,.156,cap,M.METAL)
 }
 for(const x of [-2.693,-.622,1.479])light(f,x,1.101,roof(1.101)+.332,l)
 if(!l)return
 f.box(0,roof(-rd)-.147,-rd-.126,14.931,.166,.168,shadow,M.METAL)
 for(const x of [-6.711,-3.319,-.109,3.403,6.673]){
  f.beam([x,roof(-rd)-.254,-rd+.06],[x,roof(rd)-.254,rd-.051],.175,.091,shadow,M.METAL)
  f.box(x,roof(rd)-.264,rd-.53,.119,.139,1.036,metal,M.METAL)
 }
 for(const x of [6.69,-4.879]){
  f.pole(x,-d-.059,.182,roof(-d)-.557,.058,metal,M.METAL)
  f.pipe([x,roof(-d)-.38,-d-.059],[x,roof(-rd)-.154,-rd-.126],.059,edge,M.METAL)
  if(l===2)for(let y of [.495,2.036,3.504])f.box(x,y,-d-.059,.141,.038,.149,edge,M.METAL,15)
 }
 if(l===2)for(let j=-18;j<=18;j++){
  const x=j*.394
  f.beam([x,roof(-rd)+.043,-rd],[x,roof(rd)+.043,rd],.056,.029,cap,M.METAL)
 }
}

function ribbon(q,x,y,z,n,l){
 const pitch=.608,a=n*pitch
 q.box(x,y,z+.017,a+.141,.995,.106,shadow,M.METAL)
 q.front(x,y,z+.075,a,.894,0xadb6ab,M.MATTE)
 q.box(x,y-.49,z+.091,a+.207,.079,.149,cap,M.METAL)
 for(let i=0;i<=n;i++){
  let b=x-a*.5+i*pitch
  if(!l&&i%4)continue
  if(i%4===0)q.box(b,y,z+.097,.063,.941,.095,edge,M.METAL,15)
  else q.front(b,y,z+.085,.017,.896,metal,M.METAL)
 }
 if(l)for(let s of [-1,1])q.front(x,y+.152*s,z+.082,a,.016,metal,M.METAL)
}
function louvers(f,x,y,w,h,l){
 f.box(x,y,.036,w+.138,h+.117,.092,edge,M.METAL)
 f.front(x,y,.088,w,h,iron)
 f.box(x,y-h*.5-.052,.104,w+.174,.073,.157,cap,M.METAL)
 if(!l)return
 f.box(x,y,.122,.043,h,.074,metal,M.METAL)
 for(let v=y-h*.5+.05;v<y+h*.5;v+=.094){
  if(l===1)f.front(x,v,.122,w,.062,metal,M.METAL)
  else{
   const k=(X,Y,Z)=>f.p(X*w*.5+x,v+Y,Z)
   f.b.quad(k(-1,-.033,.153),k(1,-.033,.153),k(1,.033,.09),k(-1,.033,.09),metal,M.METAL)
  }
 }
}
function door(f,l,double){
 const a=double?1.202:.576,h=double?2.871:2.273
 const mid=.166+h*.5
 f.box(0,mid,.027,2*a+.146,h+.122,.113,iron,M.METAL)
 for(const side of double?[-1,1]:[0]){
  const x=side*a*.5,w=double?a:2*a
  f.box(x,mid,.087,w-.023,h,.042,0x7b8078,M.METAL)
  if(!l)continue
  f.box(x,.336,.114,w-.074,.277,.017,metal,M.METAL)
  f.box(x+.365*(side?-side:1),1.198,.145,.079,.21,.073,iron,M.METAL)
  f.box(x+.357*(side?-side:1),1.212,.204,.178,.036,.051,cap,M.METAL)
  if(l===2)for(let j of [.471,h*.54,h-.045])f.pole(x+(side||-1)*w*.481,.116,j,.135,.014,cap,M.METAL,.014,6)
 }
 if(l){
  f.box(0,h+.407,.093,.429,.217,.21,edge,M.METAL)
  f.box(0,h+.334,.14,.376,.114,.16,0xf1e8c4,M.GLOW)
  f.box(0,h+.191,.077,a*2+.224,.061,.19,cap,M.METAL)
 }
}

function draw(b,_,l){
 const q=frame(b)
 q.box(0,.133,0,w*2+.741,.176,2*d+.58,base,M.CONCRETE,31)
 for(const s of [-1,1]){
  const h=roof(d*s)-.127
  const end=q.sub(0,d*s,s>0?0:pi)
  end.front(0,(h+.17)*.5,0,w*2,h-.17,block,M.GROUND_FACE)
  const side=q.sub(w*s,0,-s*pi*.5)
  b.quad(side.p(-d,.17,0),side.p(d,.17,0),side.p(d,roof(-d*s)-.113,0),side.p(-d,roof(d*s)-.113,0),block,M.GROUND_FACE)
  for(const [f,span]of [[end,w],[side,d]]){
   f.box(0,.265,.013,2*span+.067,.182,.084,base,M.GROUND_FACE,31)
   if(l)for(let j of [-1,1])f.box((span-.324)*j,1.844,.008,.298,3.343,.059,0xbda47d,M.GROUND_FACE,15)
  }
  // Exterior bays wrap under the high edge of the roof.
  if(s>0){
   ribbon(end,0,4.859,0,20,l)
   louvers(end,-4.312,2.487,2.976,1.117,l)
   louvers(side,1.996,3.062,1.932,1.258,l)
  }else{
   door(end.sub(.449,0),l,true)
   for(let u of [-4.19,4.192])louvers(end,u,2.59,2.207,1.179,l)
   door(side.sub(-1.119,0),l,false)
   louvers(side,-2.996,3.39,1.261,1.018,l)
  }
 }
 for(const [x,z,a,d,h]of wings){
  const f=q.sub(x,z)
  f.box(0,h*.5,0,a,h,d,block,M.GROUND_FACE,15)
  f.box(0,h-.056,0,a+.174,.133,d+.163,edge,M.METAL,31)
  f.box(0,.19,0,a+.125,.189,d+.113,base,M.CONCRETE,31)
  if(!l)continue
  for(const s of [-1,1]){
   f.box(0,h+.016,s*d*.5,a+.213,.051,.157,metal,M.METAL)
   f.box(a*s*.5,h+.017,0,.149,.051,d+.153,metal,M.METAL)
  }
  if(x>0)for(let i=0;i<3;i++)louvers(f.sub(0,d*.5),-2.712+i*2.712,1.961,1.976,1.194,l)
  else louvers(f.sub(-a*.5,0,pi*.5),0,1.67,2.366,.872,l)
 }
 canopy(q,l)
}
export const lyttonPark={id:900002,draw,prepare,walls,extra:fieldWalks.extra}
