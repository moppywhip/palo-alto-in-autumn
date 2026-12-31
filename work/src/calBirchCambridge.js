// 375 Cambridge. Six nearly equal street bays, a long roof light well
// and the very different slatted screen seen from New Mayfield Lane.
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {bush} from './garden.js'
import {bounds} from './mesh.js'
import {pavement,ring,square} from './willowApproachCraft.js'
import {cal,walk} from './calBirchPlan.js'
import {site,edge,panel,metal,paper,dark,serviceDoor,ventilator} from './calBirchJoinery.js'
import {cambridgeLots,lotWalls,lotCars} from './calBirchCambridgeLots.js'

const x=59.647,X=75.322,front=-91.627,back=-64.087
const top=6.857,roof=6.684,frame=0x3c4240,wall=0xe1dbc8,trim=0xbdad8a
const beam=0x364745,teal=0x397278,paint=0xc7b991,dgrey=0x696058
const shrubs=[60.91,62.113,63.362,64.518,65.649,70.014,71.297,72.531,73.889]
const apron=pavement(),base=cal(null)
apron.put(base,[58.523,-92.531,76.489,-92.531,76.489,-59.132,58.523,-59.132],.126,0x898279,M.ROAD)
apron.put(base,[59.472,-92.648,75.519,-92.648,75.519,-91.213,59.472,-91.213],.146,0xbab2a1,M.CONCRETE)
const outline=[x,front,x,back,X,back,X,front]
function walls(g,f){
 g.poly(ring(f,outline))
 for(let u of shrubs)g.post(f,u,front-.312,.231)
 lotWalls(g,f)
}

function pane(q,l,a,b,j){
 const u=(a+b)/2,w=b-a
 panel(q,a,b,3.019,4.167,-.046,tint(paint,j%2?.986:1))
 panel(q,a,b,5.849,top,-.041,paint)
 // Half-height office windows behind the dark paired vertical fins.
 q.front(u,5.022,-.014,w,1.772,0x414643,M.METAL)
 for(let s of [-1,1]){
  const r=u+w*.244*s
  q.front(r,5.02,.003,w*.471,1.653,[0x465a63,0x516067,0x576978,0x616e76,0x56626e,0x5c6a72][j],M.WINDOW)
  if(l){
   q.front(r,4.871,.014,w*.469,.028,frame,M.METAL)
   if(j===1||j===5)q.front(r,5.705,.019,w*.463,.227,0xb7b3a5,M.BLINDS)
  }
 }
 q.box(u,4.134,.024,w-.037,.086,.153,0x5b5750,M.METAL,51)
 q.box(u,5.907,.038,w-.039,.087,.163,frame,M.METAL,51)
 q.box(u,3.004,.054,w-.008,.093,.199,frame,M.METAL,51)
 if(j===2){
  const grey=0x222b2a
  q.front(u,1.578,-.124,w,2.884,grey,M.METAL)
  for(let s of [-1,1]){
   q.front(u+s*w*.242,1.399,-.107,w*.446,2.149,0x243639,M.WINDOW)
   q.front(u+s*w*.243,2.723,-.107,w*.455,.378,0x434f4d,M.WINDOW)
   if(l){
    q.pole(u+s*.123,.014,.937,.604,.018,metal,M.CHROME,.018,7)
    for(let y of [.978,1.487])q.pipe([u+s*.123,y,-.116],[u+s*.123,y,.018],.019,metal,M.CHROME,.019,6,false)
   }
  }
  for(let t of [a,u,b])q.box(t,t===u?1.311:1.598,-.077,.059,t===u?2.326:2.888,.102,grey,M.METAL,15)
  q.box(u,2.489,-.073,w,.044,.114,frame,M.METAL,49)
  sign(q,u,2.718,-.009,.638,.212,'375',paper,'Sans',700,2)
  q.box(u,.142,.021,w,.026,.296,metal,M.METAL,17)
  q.box(u,3.098,.318,w+.113,.127,.846,beam,M.METAL)
  if(l)q.box(u,3.021,.44,.967,.031,.144,0xffe2b9,M.GLOW)
 }else{
  panel(q,a,b,.036,1.891,-.041,0xc6c0ad)
  panel(q,a,b,2.577,3.015,-.051,0xbbb18d)
  q.front(u,2.237,-.023,w,.714,0x252e2d,M.METAL)
  q.front(u,2.236,-.008,w-.052,.589,j<2?0x354546:0x51534e,M.WINDOW)
  q.box(u,1.882,.001,w-.022,.071,.132,frame,M.METAL,51)
  if(l)q.box(u,.296,.014,w-.033,.352,.083,0x908670,M.CONCRETE,17)
 }
}
function frontDoor(f,l){
 const q=f.sub(X,front,pi),joints=[.128,2.693,5.276,7.862,10.447,13.032,15.543]
 for(let i=0;i<joints.length;i++){
  const t=joints[i]
  q.box(t,3.479,.017,.138,6.77,.302,beam,M.METAL,31)
  if(l)q.box(t,3.484,.176,.088,6.778,.029,0x2d3734,M.METAL,29)
  if(i<6)pane(q,l,t,joints[i+1],i)
 }
 for(let a of [.043,X-x-.041])q.box(a,3.452,-.072,.097,6.833,.351,wall,M.STUCCO,29)
 q.box((X-x)/2,6.851,.038,X-x+.073,.187,.374,frame,M.METAL,63)
 // A small projecting placard remains off center, between two fins.
 const t=q.sub(9.155,.239)
 t.box(0,2.697,0,2.438,.717,.061,0xf0e9da,M.METAL)
 sign(t,.064,2.786,.036,1.986,.288,'Caminar',0x235767,'Sans',650,1)
 if(l)sign(t,0,2.516,.036,2.119,.119,'TEEN & FAMILY WELLNESS',teal,'Sans',660,2)
 const r=rng(375)
 for(let x of shrubs)bush(f,x,walk-.021,front-.329,.477,r.b(.627,.989),r.pick([0x52603a,0x767142,0x667047]),r,l)
}
function streetWalls(f,l){
 const side=f.sub(X,back,-pi/2),west=f.sub(x,front,pi/2),d=back-front
 for(let q of [side,west]){
  panel(q,0,d,.014,top,0,wall)
  panel(q,0,d,.01,.31,.007,0x9a978a,M.CONCRETE)
  q.box(d*.5,top-.014,-.044,d,.091,.231,trim,M.STONE,19)
  if(!l)continue
  for(let z=1.643;z<d;z+=3.25)q.front(z,3.529,.009,.012,6.342,0xc5bfac,M.STONE)
  for(let y=1.086;y<top;y+=1.147)q.front(d*.5,y,.007,d-.181,.013,0xcfc7b8,M.STONE)
  for(let u of [4.603,18.464])q.pole(u,.077,.22,6.647,.047,0xc3bdae,M.METAL,.051,6,false)
 }
 // Square high vents on the southeast wall and exposed corner channel.
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  const u=.843+i*.523,h=4.372+.447*j
  side.front(u,h,.012,.193,.224,0x797769,M.MATTE)
  side.front(u,h+.02,.023,.148,.172,frame,M.MATTE)
  if(l)side.box(u,h-.113,.064,.219,.026,.129,0xece5d4,M.STONE,61)
 }
 for(let j=0;j<5;j++)side.box(.202,2.684+.681*j,.054,.298,.097,.204,trim,M.CONCRETE,61)
}
function lane(f,l){
 const q=f.sub(x,back),w=X-x
 for(let [a,b]of [[0,3.147],[12.967,w]])panel(q,a,b,.037,top,0,wall)
 panel(q,3.147,12.967,.038,2.163,0,0xd6cfbe,M.VERTICAL_SIDING)
 panel(q,3.147,12.967,2.163,3.557,-.399,0x55564f,M.WINDOW)
 panel(q,3.147,12.967,3.557,5.761,0,0xe0dbcf,M.VERTICAL_SIDING)
 // The upper gap is open to the light well behind the screen.
 for(let i=0;i<9;i++){
  const u=3.147+1.2275*i
  q.box(u,4.328,-.064,.071,4.557,.105,wall,M.METAL,15)
 }
 for(let h of [1.116,2.104,3.647,5.654,6.269])q.box(w/2,h,.026,w-.231,.061,.117,trim,M.METAL,51)
 for(let i=0;i<6;i++)q.box(8.057,2.252+i*.231,.068,9.853,.074,.338,0xe8e2d3,M.METAL,63)
 serviceDoor(q,l,11.807,.128,1.076,2.037,teal)
 serviceDoor(q,l,13.772,.133,1.842,2.057,0xc6c5b7)
 if(l){
  for(let u of [2.881,7.433]){
   q.box(u,1.62,.094,.564,.671,.039,0xedecdd,M.METAL,61)
   sign(q,u,1.756,.116,.476,.092,'PRIVATE',0x973c36,'Sans',670,1)
   sign(q,u,1.601,.116,.49,.086,'PARKING',0x973c36,'Sans',670,1)
  }
  q.pole(14.91,.179,.182,3.172,.046,0x8b8679,M.METAL,.048,7)
  q.pipe([14.91,3.352,.179],[15.662,3.356,.179],.052,0x8b8679,M.METAL,.052,7)
 }
}
function terrace(f,l){
 const left=66.762,right=69.817,b=-78.899,end=-65.621
 const slab=(x,X,z,Z)=>f.flat((x+X)/2,roof,(z+Z)/2,X-x,Z-z,0xc1bdb3,M.ROOF)
 slab(x,X,front,b)
 slab(x,left,b,end)
 slab(right,X,b,end)
 for(let u of [left,right]){
  const a=u===left?end:b,c=u===left?b:end
  edge(f,u,a,u,c,.156,roof,0xa39c89)
  f.box(u,6.846,(b+end)/2,.138,.336,end-b,trim,M.METAL,29)
 }
 edge(f,left,b,right,b,.143,roof,0xb5b2a8)
 edge(f,right,end,left,end,.142,5.749,0x958b79)
 f.flat((left+right)/2,.153,(b+end)/2,right-left,end-b,0x736e5a,M.GRAVEL)
 for(let [a,c]of [[x,left],[right,X]])f.box((a+c)/2,5.764,(end+back)/2,c-a,.153,back-end-.005,0xc1bdad,M.STONE,49)
 if(l){
  const c=f.sub(left,b,-pi/2),east=f.sub(right,end,pi/2)
  for(let u of [c,east])for(let j=0;j<5;j++)for(let h of [1.688,4.848])
   u.front(-1.429-2.55*j,h,.009,1.858,1.325,0x51676d,M.WINDOW)
 }
 for(let [u,z,w,d,h]of [[61.223,-89.842,1.812,1.891,.57],[63.216,-88.756,1.491,1.717,.724],
  [65.24,-86.177,1.822,1.213,.45],[68.891,-89.388,2.137,1.298,.437],
  [72.433,-86.712,1.072,1.961,.658],[72.859,-89.224,1.372,1.523,.547]])
  ventilator(f,l,u,roof,z,w,d,h,0xb2ada4)
 if(l)for(let [a,b,z]of [[61.272,73.31,-84.682],[63.057,74.331,-83.31],[60.633,66.327,-81.793]]){
  f.box((a+b)/2,roof+.217,z,b-a,.378,.429,0xbab7ac,M.METAL,31)
  for(let u=a+.368;u<b;u+=1.431)f.box(u,roof+.222,z,.034,.393,.449,dgrey,M.METAL,31)
 }
}
function draw(b,rec,l){
 const f=cal(b)
 apron.draw(b)
 if(l)f.flat(64.704,.134,-63.461,10.243,.114,0xe1bd58,M.WHITELINE)
 frontDoor(f,l)
 streetWalls(f,l)
 lane(f,l)
 terrace(f,l)
 cambridgeLots(f,l)
}
export const cambridge={...site(44738,draw,walls,apron.grade,bounds(apron.slabs.flatMap(t=>t.points))),extra:lotCars}
