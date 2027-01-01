// 1958 apartments with the long, open flight on the south wall.
// Local x points north along Yale and +z faces the street.
import {pi,M,rng,tint} from './palette.js'
import {apron,ash,site,wall} from './calAshPlan.js'
import {downpipe,pane} from './calAshMasonry.js'
import {hip,stovepipe} from './calOxfordNorthJoinery.js'
import {facet,square} from './willowApproachCraft.js'
import {bush,tuft} from './garden.js'

const olive=f=>f.sub(-332.158,-140.405,-pi/2)
const base=olive(ash(null)),court=apron()
const body=0x98a073,wood=0x888e63,trim=0xe8e3ce,cap=0x5b5041,rail=0x444038
const half=4.631,depth=15.453
// This footprint is measured to the roof drip. The side of the house
// stays inside it, leaving a full-width stair above the narrow path.
const upper=2.883,rise=(upper-.153)/17,run=.279,nose=.49,top=nose+16*run
const xStair=-half-.653,back=top+1.496
court.put(base,[-4.992,-16.57,-4.973,6.039,6.818,6.197,6.746,-16.79],.145,0x887354,M.SOIL)
court.put(base,[-5.017,-21.118,-5.043,6.048,-8.217,6.009,-8.104,-21.034],.153,0x9c9989,M.CONCRETE)
court.put(base,square(1.337,3.287,1.041,5.74),.156,0xb3a790,M.CONCRETE)
court.put(base,square(1.337,.395,1.29,.967),.294,0x775642,M.BRICK)
court.put(base,square(1.337,.258,1.284,.652),.432,0x805942,M.BRICK)
for(let j=0;j<16;j++){
 const y=.153+(j+1)*rise
 court.put(base,square(xStair,-nose-(j+.5)*run,1.229,run-.001),y,0x785640,M.PLANK,y-.069)
}
court.put(base,square(xStair,-(top+back)/2,1.31,back-top),upper,0x795b41,M.PLANK,upper-.105)

function flight(q,l,g){
 const inner=-half-.073,out=xStair-.596
 if(g){
  wall(g,q,out,-nose,out,-back,.04)
  wall(g,q,out,-back,inner,-back,.05)
  return
 }
 // Stringers, corner posts and short rail round the top landing.
 for(const x of [inner,out]){
  q.beam([x,.124,-nose],[x,upper-.116,-top],.191,.091,0x62513e,M.PLANK)
  for(const z of [top+.139,back-.063])q.box(x,1.505,-z,.093,2.737,.105,wood,M.PLANK,15)
  if(x===inner)continue
  q.pipe([x,1.125,-nose],[x,upper+.809,-top],.031,rail,M.METAL,.03,7)
  q.pipe([x,upper+.809,-top],[x,upper+.809,-back],.031,rail,M.METAL,.03,7)
  q.pipe([x,upper+.809,-back],[inner,upper+.809,-back],.031,rail,M.METAL,.03,7)
  for(let j=0;j<=16;j+=l?1:4){
   const z=-nose-run*j-.044
   q.pole(x,z,.191+(j+1)*rise,.804,j%4?.013:.026,rail,M.IRON,undefined,5)
  }
  for(let j=0;j<=8;j+=l?1:4){
   const z=-back+(back-top)*j/8
   q.pole(x,z,upper-.036,.846,j%4?.013:.026,rail,M.IRON,undefined,5)
   if(j&&l)q.pole(x+(inner-x)*j/8,-back,upper,.806,.014,rail,M.IRON,.014,5)
  }
 }
}
function door(q,l,x,h){
 const a=q.sub(x,0,0,h)
 a.box(0,.979,.017,1.045,2.032,.163,0x574633,M.PLANK,29)
 a.front(0,.996,.106,.926,1.956,0x704931,M.PLANK)
 if(!l)return
 for(let s of [-1,1])for(let j of [.513,1.392]){
  a.front(.211*s,j,.11,.368,.766,0x543728,M.PLANK)
  a.front(.211*s,j,.114,.297,.696,0x815339,M.PLANK)
 }
 a.box(.324,.982,.126,.052,.173,.048,0x847451,M.METAL,29)
 a.ball(.324,.96,.168,.044,0xa9885d,M.METAL)
 a.box(.821,1.065,.106,.243,.361,.178,0x3e423b,M.METAL,29)
 a.front(.821,1.178,.204,.236,.021,0xb9aa91,M.METAL)
 a.front(.821,1.024,.207,.086,.049,trim,M.MATTE)
 a.box(-.702,1.82,.127,.157,.282,.184,rail,M.METAL,29)
 a.front(-.702,1.828,.224,.103,.171,0xffe3ac,M.GLOW)
}
function light(q,l,x,y,w,h,large=false,blind=false){
 pane(q,l,x,y,.02,w,h,trim,blind?0xa49b88:0x627572,1,1,blind,.044)
 if(large){
  for(let i of [-1,1]){
   q.box(x+i*w*.247,y,.107,.042,h-.035,.042,trim,M.METAL,29)
   q.box(x+i*w*.367,y+.322*h,.105,w*.22,.032,.033,trim,M.METAL,29)
  }
 }else q.box(x,y,.106,.038,h-.03,.034,trim,M.METAL,29)
}
function apartment(q,l){
 const glass=0x697876
 q.box(0,2.714,-depth/2,half*2,5.292,depth,body,M.STUCCO,15)
 q.box(.001,.225,-depth/2,half*2+.064,.327,depth+.053,0x897959,M.STUCCO,15)
 hip(q.sub(0,-7.772),l,10.639,17.36,5.268,6.883,cap,trim)
 // The shallow skirt below the upper windows wraps around the front
 // only. Leave the external stair open to the sky.
 facet(q,[-5.403,-.173,5.403,-.173,5.761,.918,-5.761,.918],
  (_,z)=>2.899-.361*z,cap,M.SHAKE,.091,0xcfc6ac)
 q.box(0,2.504,.922,11.596,.138,.113,trim,M.PLANK,47)
 for(let s of [-1,1]){
  const h=q.sub(half*s,-depth/2,-s*pi/2)
  q.box(4.595*s,3.997,.008,.116,2.368,.066,wood,M.PLANK,29)
  downpipe(q,l,4.407*s,5.253,.149,wood)
  for(const x of [-5.956,-1.242,2.312,5.794]){
   if(s>0||x<1.6)light(h,l,x,1.764,1.49,1.174,false,x<0)
   if(s>0||x<.1||x>4)light(h,l,x+.016,4.049,1.574,1.14,false,x>3)
  }
  if(s<0)door(h,l,depth/2-(back+top)/2,upper)
  const r=q.sub(0,-depth,pi)
  for(let y of [1.645,4.159])pane(r,l,s*2.446,y,.014,2.112,1.185,trim,glass,1,2,y<3)
 }
 light(q,l,-1.946,4.066,2.613,1.452,true)
 light(q,l,2.704,4.428,1.862,1.005)
 light(q,l,-1.969,1.739,2.697,1.396,true,true)
 light(q,l,3.104,2.02,1.227,1.009)
 door(q,l,1.337,.432)
 if(!l)return
 // Pair of flues and a slender TV aerial visible from across Yale.
 for(const [x,z] of [[.302,-7.638],[.057,-7.349]])stovepipe(q,l,x,z,6.666,.582,0x898171,true)
 q.pole(.703,-8.228,6.373,1.366,.022,rail,M.METAL,.013,5)
 q.box(-3.969,1.483,.092,.618,.683,.239,0xccc8b9,M.METAL,29)
 q.front(-3.972,1.471,.219,.458,.497,0xb6b1a4,M.METAL)
 q.pole(-4.065,.104,.164,1.148,.036,0x99988e,M.METAL,.032,6)
}
function garden(q,l,g){
 for(let [x,z,X,Z] of [[-4.802,1.143,.321,3.922],[2.372,1.247,4.462,4.663]]){
  if(g)g.rect(q,(x+X)/2,(z+Z)/2,X-x,Z-z,.01)
 }
 if(g)return
 const r=rng(44404)
 for(let [x,z,w,h,c] of [[-2.236,1.627,1.064,1.288,0x735730],
   [-.74,1.368,.744,1.083,0x554836],[3.84,1.672,1.333,1.014,0x687532],
   [3.443,2.169,1.007,1.049,0x828653],[2.957,2.978,.828,.874,0x6d783b],
   [-.263,3.144,.638,.785,0x969865],[-2.752,3.437,.927,.563,0x737634],
   [-4.077,1.598,.532,1.334,0x73824c],[.041,5.313,.596,.445,0x6e9132]])
   bush(q,x,.149,z,w,h,c,r,l===2?2:1,x>3?0xd9b29d:0)
 if(!l)return
 for(let j=0;j<41;j++){
  const x=r.b(-4.381,4.842)
  if(Math.abs(x-1.337)<.815)continue
  const z=r.b(1.684,5.243)
  tuft(q,x,.146,z,r.b(.376,.577),r.b(.34,.678),tint(0x798338,r.b(.891,1.151)),r)
 }
 // Individual path joints run into the ground-level front steps.
 for(let j=0;j<5;j++)q.flat(1.337,.158,1.378+j*.909,1.014,.017,0x806c58,M.MATTE)
}
function flats(f,l,g){
 const q=olive(f)
 if(g)g.rect(q,0,-depth/2,half*2,depth,.031)
 else apartment(q,l)
 flight(q,l,g)
 garden(q,l,g)
}
export const oliveFlats=site(44404,flats,(f,g)=>flats(f,0,g),court)
