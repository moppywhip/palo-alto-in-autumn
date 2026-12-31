// Loose furnishings are arranged in play groups. Leave a continuous
// aisle from the inner gate to the back wall and a loop to the window.
import {M,pi,cos,sin,tint} from './palette.js'
import {sign} from './atlas.js'
import {service,pane} from './calAshMasonry.js'
import {catDepth} from './calAshCatPlan.js'
import {mural,pawPrint} from './calAshCatArt.js'
import {loungeSeats} from './calAshCatSeats.js'
import {basket,sisal} from './calAshCatWindow.js'
import {carpet,cave,tunnel,tower,walkways,discToy,camel,white,beech,rope,teal,rose,tangerine,navy,sage} from './calAshCatClimb.js'
import {kitten} from './calAshKittens.js'

const cream=0xf2dfbf,aqua=0xb3dce0,denim=0x497286
function playWall(q,l){
 const t=q.sub(4.578,-10.939,pi/2)
 const w=6.376
 t.front(0,1.719,.014,w,3.096,0xf5f1e9,M.SIGN,mural())
 for(let i of [-1,1]){
  t.box(i*(w/2+.042),1.746,.033,.083,3.21,.039,white,M.PLANK,31)
  t.box(0,1.732+i*1.571,.044,w+.152,.091,.051,white,M.PLANK,31)
 }
 const high=t.sub(-3.173,.027)
 high.box(3.557,3.721,0,12.117,.038,.022,0xb19476,M.PLANK,31)
 const back=q.sub(-4.578,-11.367,-pi/2)
 walkways(back,l)
 // An oak scratch and leap route below the mural.
 for(let i=0;i<3;i++){
  const p=t.sub(-2.667+i*.53,.352)
  const h=.246+i*.171
  p.box(0,.043,0,.434,.087,.473,beech,M.MAPLE,31)
  sisal(p,l,0,0,.071,h-.106,.084)
  p.box(0,h-.031,0,.451,.061,.464,camel,M.FABRIC,31)
 }
}
function back(q,l){
 const p=q.sub(0,-catDepth+.268)
 p.box(0,1.327,.008,9.173,2.696,.068,0xc5dcda,M.MATTE,13)
 p.box(0,2.718,.083,9.191,.12,.181,white,M.PLANK,31)
 p.box(0,.153,.069,9.151,.117,.132,white,M.PLANK,31)
 const door=p.sub(3.207,.085)
 service(door,l,0,.039,0x75aca1,1.091,2.225)
 pane(door,l,0,1.618,.089,.601,.86,white,0x7ea29c,1,1,true)
 p.box(2.291,1.522,.081,.506,.256,.081,teal,M.PLANK,31)
 sign(p,2.291,1.522,.133,.45,.093,'CAT CARE',white,'Sans',720,3)
 // Shelves of laundered blankets and supplies along the back partition.
 const unit=p.sub(-1.911,.214)
 unit.box(0,.919,0,4.253,1.867,.131,0xb8976b,M.MAPLE,31)
 for(let i=0;i<=4;i++)unit.box(0,.051+i*.453,.161,4.27,.046,.413,white,M.PLANK,31)
 for(let i=0;i<=7;i++){
  unit.box((i-3.5)*.597,.966,.183,.048,1.823,.423,white,M.PLANK,31)
  if(!l||i===7)continue
  const x=(i-3)*.597
  for(let j=0;j<4;j++){
   const h=.079+j*.453
   if((i+j)%3===1){
    unit.box(x,h+.159,.216,.478,.316,.301,[sage,cream,rose,denim][j],M.FABRIC,31)
    unit.box(x,h+.229,.37,.117,.032,.017,navy,M.PLANK,31)
   }else if((i+j)%3===0||i===3){
    for(let n=0;n<3;n++)unit.box(x-.011*n,h+.048+.096*n,.241,.421,.094,.253,
     [cream,white,denim,rose,sage][(i+j+n)%5],M.FABRIC,31)
   }
  }
 }
 if(!l)return
 for(let i=0;i<4;i++){
  const x=-2.377+i*1.567
  p.box(x,2.284,.061,.673,.593,.083,beech,M.MAPLE,31)
  p.front(x,2.284,.116,.606,.536,[white,aqua,cream,white][i],M.MATTE)
  p.front(x,2.294,.12,.242,.251,white,M.SIGN,pawPrint(i%2?'ink':'pink'))
 }
}
function throws(q,l){
 // Five flat stitched toys and balls, kept low enough to step over.
 const spots=[[-1.417,4.606,teal],[-.964,5.13,rose],[2.96,9.284,tangerine],
  [3.627,9.819,teal],[3.447,11.84,rose],[-2.593,13.357,teal],
  [-2.403,17.223,rose],[1.612,17.381,tangerine],[2.312,19.936,rose],
  [-2.613,20.717,teal],[.918,21.677,sage],[1.749,22.266,rose]]
 if(l===2)for(let [i,[x,d,c]]of spots.entries()){
  const f=q.sub(x,-d,i*1.445,.011)
  const fish=i%2===1
  f.ball(0,.042,0,fish?.083:.043,c,M.FUR,.044,.052,7)
  if(fish){
   f.b.tri(f.p(.031,.031,0),f.p(.14,.027,-.064),f.p(.132,.033,.066),tint(c,.834),M.FABRIC)
   f.pole(-.039,-.013,.071,.012,.008,navy,M.MATTE,.008,5,'end')
  }else f.pole(0,0,.036,.011,.045,white,M.FABRIC,.046,7,false)
 }
}
function floorPlay(q,l){
 carpet(q.sub(-1.824,-4.868),l,3.71,2.536,false)
 carpet(q.sub(2.931,-10.923,-pi/2),l,4.956,3.134,false)
 carpet(q.sub(-2.796,-11.521,pi/2),l,4.963,2.911,true)
 carpet(q.sub(.207,-17.254),l,6.223,4.111,true)
 carpet(q.sub(-1.146,-20.942),l,3.926,2.423,false)
 throws(q,l)
 const p=q.sub(-3.948,-4.321,-pi/2)
 tower(p,l)
 tunnel(q.sub(-3.712,-6.74,pi*.623),l,1.221,denim)
 const m=q.sub(4.149,-10.783,pi/2,.014)
 cave(m,l)
 const bed=q.sub(3.295,-10.938,.187,.014)
 bed.ball(0,.064,0,.429,cream,M.FUR,.077,.341,l===2?11:6)
 bed.ball(-.276,.092,.021,.168,white,M.FABRIC,.078,.319,7)
 discToy(q.sub(3.187,-12.413,0,.014),l)
 const play=q.sub(-2.847,-14.376,.737)
 tower(play,l)
 const mat=q.sub(-1.509,-16.419,-.367,.015)
 tunnel(mat,l,1.214,rose)
 const den=q.sub(2.417,-15.437,pi*.433,.013)
 cave(den,l)
 basket(q.sub(-3.599,-19.879,0,.012),l,.408,.178)
 const pair=q.sub(1.574,-19.856,.762)
 tower(pair,l)
 const end=q.sub(-2.872,-20.877,.519,.014)
 basket(end,l,.276,.128,camel)
 // Keep the same poses and IDs at the window and through the glass
 // doors. At street distance each kitten uses a lighter coat mesh.
 const pose=(f,id,coat,kind,yaw,pitch,scale=1,roll=0)=>kitten(f,l,{id,coat,pose:kind,yaw,pitch,scale,roll})
 pose(p.sub(.322,-.079,-.173,1.602),6,'calico','sleep',.419,-.128,.974,.165)
 pose(q.sub(-.929,-4.132,-2.737,.014),7,'tux','sit',-.031,.398,.966,-.124)
 pose(q.sub(-4.376,-11.051,-1.623,1.9),8,'pewter','loaf',.086,-.259,1.086,.072)
 pose(bed.sub(0,-.054,1.819,.133),9,'ginger','sleep',.439,-.151,1.021,.096)
 pose(q.sub(3.616,-9.774,1.993,.014),10,'snow','reach',.072,.327,.868,-.11)
 pose(q.sub(4.209,-12.541,1.241,.588),11,'sable','sit',.28,.151,.918)
 pose(play.sub(.314,-.085,-.101,1.602),12,'tortie','stand',-.381,-.171,1.117)
 pose(mat.sub(.577,0,-pi/2,.013),13,'domino','loaf',-.103,.191,.973)
 pose(den.sub(.026,.107,.21,.038),14,'pewter','loaf',0,.058,.821)
 pose(q.sub(-3.616,-19.874,-.168,.14),15,'ginger','sleep',.492,-.133,1.163,-.18)
 pose(pair.sub(-.312,.039,-.112,1.352),16,'calico','loaf',-.683,-.159,.941)
 pose(end.sub(.023,.028,0,.093),17,'blue','sleep',-.827,-.07,.969,-.114)
 pose(q.sub(-.859,-20.538,.451,.014),18,'apricot','stretch',-.683,.184,.981,.111)
}
function obstacles(q,g){
 const block=(x,d,w,h,a=0)=>g.rect(q.sub(x,-d,a),0,0,w,h,.023)
 block(-3.948,4.321,.853,1.247)
 block(-3.712,6.74,1.221,.383,pi*.623)
 block(4.149,10.783,.522,.524)
 block(3.295,10.938,.786,.646,.187)
 block(3.61,9.796,.27,.419)
 block(4.217,13.082,.481,1.553)
 block(-4.391,11.39,.399,6.423)
 block(-2.847,14.376,1.261,.884,.737)
 block(-1.509,16.419,1.216,.389,-.367)
 block(2.417,15.437,.532,.539,pi*.433)
 block(-3.599,19.879,.782,.756)
 block(1.574,19.856,1.231,.842,.762)
 block(-2.872,20.877,.537,.568)
 block(-1.911,23.723,4.28,.614)
 g.post(q,-.929,-4.132,.162)
 g.post(q,-.859,-20.538,.179)
 g.post(q,3.187,-12.413,.186)
}
export function lounge(q,l,g){
 loungeSeats(q,l,g)
 if(g)return obstacles(q,g)
 playWall(q,l)
 back(q,l)
 floorPlay(q,l)
}
