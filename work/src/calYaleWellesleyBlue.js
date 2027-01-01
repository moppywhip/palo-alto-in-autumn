// Wellesley end building. The outer stair turns across the principal
// facade to share its upper landing between the two apartment doors.
import {M,pi,rng} from './palette.js'
import {ash,site,wall} from './calAshPlan.js'
import {street,lampGlow} from './calYaleWellesleyStreet.js'
import {square} from './willowApproachCraft.js'
import {hip,postLight} from './calOxfordNorthJoinery.js'
import {fence,vehicles,cart} from './calYaleEastBlockDetail.js'
import {bush,tuft} from './garden.js'
import {blueYard as p,timber} from './calYaleWellesleyDrive.js'

const cool=0xb7bdc2,blue=0xb8c2cc,trim=0x696f6c,steel=0x636962,light=0xe4e3d9,door=0x3e4645,
 guard=0x858e87,pitch=0x59564f
const house=f=>f.sub(-487.634,-18.966,.00642),F=ash(null),front=house(F)
const floor=.166,landing=2.927,rise=(landing-floor)/17,run=.252
const stop=2.057,stepEnd=stop+16*run,left=-3.556,width=1.369
p.put(front,[left,-.017,stop,-.017,stop,width,left,width],landing,0xa0a6a6,M.CONCRETE,landing-.167)
for(let i=0;i<16;i++){
 const h=landing-rise*(i+1)
 p.put(front,square(stop+run*(i+.5),width/2,run+.005,width-.005-.002*i),h,0x888d8b,M.CONCRETE,h-.108)
}
p.put(front,[6.088,-.042,7.673,-.041,7.643,1.506,6.102,1.457],floor,0xbeb3a3,M.CONCRETE)
p.put(front,[-1.033,.075,.235,.013,.315,4.181,2.867,8.767,1.569,8.785,-1.024,4.541],.151,0xb9af9e,M.CONCRETE)
p.put(front,[-1.008,1.687,6.578,1.411,6.781,2.425,-.889,2.892],.158,0xb7b0a5,M.CONCRETE)
function balcony(q,l,g){
 const a=landing+.884,b=floor+rise+.922
 if(g){
  wall(g,q,left,width,stop,width)
  wall(g,q,left,0,left,width)
  wall(g,q,stop,width-.013,stepEnd,width-.013,.057)
  return
 }
 const deck=stop-left
 q.box((left+stop)/2,landing-.151,width+.028,deck+.17,.286,.129,trim,M.PLANK,63)
 for(let x of [left+.045,(left+stop)*.5,stop-.058]){
  q.box(x,(landing+5.592)*.5,width-.045,.099,5.592-landing,.101,steel,M.METAL,15)
  if(x<left+.11)q.box(x,1.441,width-.034,.131,2.89,.132,cool,M.PLANK,15)
 }
 for(let [x,z,X,Z,A,B]of [[left,.024,left,width-.046,a-.002,a-.002],[left,width-.033,stop,width-.033,a,a],
  [stop,width-.053,stepEnd,width-.053,a,b],[stop,.086,stepEnd,.086,a,b]]){
  const stair=x===stop
  const line=(y,t,c)=>q.beam([x,A-y,z],[X,B-y,Z],t,t,c,M.METAL)
  line(0,.049,steel)
  if(stair)line(.981,.126,trim)
  if(!l)continue
  line(.781,.024,guard)
  const n=Math.ceil(Math.hypot(x-X,z-Z)/(l===2?.135:.35))
  for(let j=1;j<=n;j++){
   const u=j/n,y=A+(B-A)*u
   q.box(x+(X-x)*u,y-.438,z+(Z-z)*u,.021,.854,.021,guard,M.METAL,15)
  }
 }
 if(l){
  for(let i=0;i<16;i++)
   q.box(stop+(i+.934)*run,landing-(i+1)*rise-.026,width/2,.068,.049,width+.014,light,M.CONCRETE,31)
  for(let x of [-3.09,-2.475,.662,1.264]){
   const c=x>0?0xa0593b:0x738885
   q.pole(x,width-.328,landing-.004,.289,.133,c,M.PLA,.171,9)
   bush(q,x,landing+.276,width-.328,.21,.458,0x63743e,rng(9989+x),l,x>0?0xc14838:0)
  }
  const dish=q.sub(-2.927,1.512,.66,5.835)
  dish.pipe([0,-.435,-.219],[0,.201,0],.031,steel,M.METAL,.031,6)
  dish.ball(0,.142,.042,.281,light,M.PLA,.261,.078,10)
  dish.pipe([0,-.033,.041],[0,.142,.333],.019,trim,M.METAL,.019,6)
 }
}
function pivot(q,l,x,y,w=1.501,n=2,h=1.201,blind=.663){
 const r=q.sub(x,.027,0,y),inner=(w-.066)/n
 r.box(0,0,0,w+.078,h+.089,.071,trim,M.METAL,29)
 for(let j=0;j<n;j++){
  const X=(j+.5-n/2)*inner
  r.front(X,0,.041,inner-.029,h-.053,0x83979b,M.WINDOW)
  if(blind>0)r.front(X,(1-blind)*h*.483,.047,inner-.042,(h-.066)*blind,0xc1b6a2,M.BLINDS)
 }
 if(l){
  for(let s of [-1,1])r.box(0,s*h/2,.038,w+.026,.037,.057,light,M.METAL,61)
  for(let j=1;j<n;j++)r.box((j-n/2)*inner,0,.052,.022,h-.061,.05,0xb1b0a3,M.METAL,15)
 }
}
function portal(q,l,x,y,w=.924){
 const r=q.sub(x,.014,0,y)
 r.box(0,1.052,0,w+.139,2.131,.092,trim,M.METAL,29)
 r.front(0,1.034,.054,w,2.066,door,M.PLANK)
 if(!l)return
 r.box(0,.017,.086,w+.051,.032,.163,0xbbbaaf,M.METAL,31)
 r.front(-.33,.979,.064,.093,.201,steel,M.METAL)
 r.ball(-.33,.924,.098,.041,light,M.METAL,.041,.052,6)
 r.front(0,1.553,.065,.034,.034,0xb5a483,M.METAL)
}
function frontBay(q,l){
 pivot(q,l,-4.786,1.328,1.624,2,1.274,.697)
 pivot(q,l,-2.014,1.312,2.317,3,1.449,.851)
 portal(q,l,-.117,.172)
 pivot(q,l,1.724,1.372,1.553,2,1.15,.707)
 portal(q,l,-1.913,landing)
 postLight(q,l,-1.181,landing+1.886)
 pivot(q,l,-.284,landing+1.651,.803,1,.652,.063)
 portal(q,l,.886,landing)
 postLight(q,l,1.573,landing+1.886)
 pivot(q,l,4.23,landing+1.565,1.802,2,.95,.486)
 if(l)for(let x of [-5.938,5.891]){
  q.pole(x,.112,.268,5.374,.042,steel,M.METAL,.04,6)
  q.box(x,.341,.171,.101,.089,.234,trim,M.METAL)
 }
}
function frontShell(q,l,g){
 const d=12.614,w=12.094
 if(g)g.rect(q,0,-d/2,w,d,.038)
 else{
  q.box(0,2.815,-d/2,w,5.63,d,cool,M.STUCCO,15)
  q.box(0,.203,-d/2,w+.065,.364,d+.057,0xb8b0a6,M.CONCRETE,31)
  hip(q.sub(.003,-5.613),l,13.811,15.651,5.661,7.109,pitch,trim,1.276)
  frontBay(q,l)
  const east=q.sub(w/2,-d/2,-pi/2),west=q.sub(-w/2,-d/2,pi/2)
  for(let j=0;j<3;j++){
   const x=-4.055+4.176*j
   pivot(east,l,x,1.511,1.72,2,1.076,.251+.281*(j%2))
   pivot(east,l,x-.205,4.311,1.861,2,1.214,.771-.438*(j%2))
  }
  pivot(west,l,4.691,1.421,1.491,2,1.274,.791)
  pivot(west,l,1.647,1.466,1.163,2,1.193,.208)
  pivot(west,l,-.241,1.71,1.111,2,.879,.818)
  pivot(west,l,-4.399,1.446,2.051,2,1.392,.188)
  portal(west,l,2.861,.183)
  west.box(.078,2.539,.488,7.018,.15,1.114,trim,M.PLANK)
  for(let x of [-3.357,3.491])west.box(x,1.316,.897,.095,2.491,.095,steel,M.METAL,15)
 }
 balcony(q,l,g)
}
// The long rear wing sits a little lower. The two window walls turn
// inward behind vertical pairs of masonry cheeks facing Wellesley.
const rearBay=f=>f.sub(-487.684,-42.182,.00642)
const baySteps=[-8.411,1.172,8.328]
for(let [i,v]of baySteps.entries()){
 const z=v-42.182,west=-498.729-.009*(z+14)
 p.put(F,[west,z-.561,-493.009,z-.526,-493.026,z+.485,west-.005,z+.57],.156+i*.003,
  i===1?0x9b7154:0xb9af9d,i===1?M.BRICKWALK:M.CONCRETE)
}
p.put(F,[-498.657,-22.931,-493.247,-23.042,-493.203,-21.933,-498.691,-21.883],.151,0xb6ab98,M.CONCRETE)
p.put(F,[-495.804,-25.512,-493.182,-25.617,-493.254,-21.927,-494.789,-21.891],.154,0xb1a189,M.AGGREGATE)
p.put(F,[-495.433,-55.186,-495.518,-53.568,-491.212,-53.319,-489.115,-54.218,-486.863,-53.929,
 -479.011,-53.482,-477.832,-61.216,-489.861,-61.39,-493.939,-61.411,-495.998,-58.938],.142,0x786858,M.GRAVEL)
function westDoors(q,l,g){
 for(let [i,x] of baySteps.entries()){
  const r=q.sub(x,0)
  if(g){g.rect(r,-.779,.623,.113,1.465,.031);continue}
  const w=1.598
  r.box(-.779,1.297,.615,.127,2.528,1.303,cool,M.STUCCO,63)
  portal(r,l,0,.192,.842)
  postLight(r,l,.677,1.911)
  r.box(0,2.554,.586,w+.076,.132,1.356,trim,M.CONCRETE)
  r.box(0,.195,.599,w,.112,1.146,0xa8755d,M.BRICKWALK,31)
  // The wide square lights over the sheltered doors carry white muntins.
  const t=r.sub(0,.023,0,3.991)
  t.box(0,0,.008,w+.113,1.761,.089,0xa3a7a6,M.METAL,29)
  t.front(0,.023,.061,w,1.646,0x748184,M.WINDOW)
  if(l)for(let j=-1;j<=1;j++){
   t.box(.399*j,0,.082,.044,1.668,.053,light,M.METAL,13)
   t.box(0,.416*j,.086,w,.047,.061,light,M.METAL,13)
  }
 }
 if(g)return
 for(let [x,w] of [[-5.485,1.785],[-2.155,2.117],[4.631,1.929]]){
  pivot(q,l,x,1.412,w,2,1.327,.371)
  pivot(q,l,x,3.941,w+.126,2,1.265,.792)
 }
}
function rear(f,l,g){
 const q=rearBay(f),w=11.408,d=22.395
 if(g){
  g.rect(q,-2.514,0,w-5.028,d,.036)
  for(let j of [-1,1])g.rect(q,3.239,j*10.108,5.119,2.173,.035)
 }
 else{
  q.box(0,3.81,0,w,2.76,d,blue,M.STUCCO,47)
  q.box(-2.511,1.215,0,w-5.035,2.43,d,cool,M.STUCCO,15)
  for(let j of [-1,1]){
   q.box(3.193,1.215,j*10.117,5.026,2.43,2.161,cool,M.STUCCO,15)
   q.box(-.002,.172,j*11.181,w+.068,.341,.113,0xb6aca0,M.SPLITFACE,31)
   pivot(q.sub(w/2,0,-pi/2),l,j*10.192,1.422,1.172,2,.917,.194)
  }
  q.box(-5.736,.174,.005,.128,.342,22.258,0xb6aca0,M.SPLITFACE,31)
  hip(q.sub(-.034,.994),l,12.894,25.034,5.257,6.606,pitch,trim,6.079)
  const r=q.sub(w/2,0,-pi/2)
  for(let i=0;i<5;i++){
   const x=-8.621+4.276*i
   pivot(r,l,x,4.094,1.826,2,1.201,i%2?.602:.81)

  }
  const back=q.sub(0,-d/2,pi)
  for(let x of [-3.083,.03,3.384])for(let j=0;j<2;j++)
   pivot(back,l,x,j*2.457+1.525,1.896,2,1.224,.21+(x>0?.455:.193))
  if(l){
   for(let x of [-5.719,5.699]){
    back.pole(x,.045,.136,5.092,.049,trim,M.METAL,.049,6)
    back.box(x,.205,.171,.114,.113,.336,steel,M.METAL)
   }
   for(let [x,z,y] of [[-2.91,-5.316,5.835],[3.621,4.183,5.642],[-1.172,4.217,6.138],[1.281,-5.414,6.039]]){
    q.pole(x,z,y,.781,.071,0x9c9486,M.METAL,.071,7)
    q.pole(x,z,y+.747,.122,.123,0x74756f,M.METAL,.083,7)
   }
  }
 }
 westDoors(q.sub(-w/2,0,pi/2),l,g)
}
p.put(rearBay(F),[.585,-9.326,7.793,-9.313,7.638,9.317,.634,9.441],.148,0x6c625a,M.ROAD)
const curb=vehicles([-502.524,-24.712,-pi/2-.009,8,16],[-502.478,-31.885,-pi/2-.009,9,12],
 [-502.332,-40.227,-pi/2-.009,5,2],[-502.303,-48.171,-pi/2-.009,3,16])
function lowWall(f,l,g){
 const a=-498.133,b=-495.438,z=-47.532,Z=-43.377
 if(g){
  g.rect(f,(a+b)/2,(z+Z)/2,b-a,Z-z,.017)
  return
 }
 f.box((a+b)/2,.318,(z+Z)/2,b-a,.472,Z-z,0xb3bec1,M.STUCCO,15)
 f.box((a+b)/2,.556,(z+Z)/2,b-a+.033,.058,Z-z+.039,trim,M.METAL,31)
 if(l){
  f.box((a+b)/2,.59,(z+Z)/2,b-a-.329,.043,Z-z-.327,0x7c5d43,M.SOIL,31)
  const r=rng(21632)
  for(let i=0;i<17;i++)tuft(f,b-.336-r()*1.877,.608,Z-.279-3.517*r(),.382,.399+r()*.49,0x798756,r)
 }
}
function furniture(f,l,g){
 const q=f.sub(-480.918,-16.838,.0041)
 if(g)g.rect(q,0,0,1.523,.331,.025)
 else{
  for(let x of [-.663,.663])q.box(x,.602,0,.089,.973,.114,light,M.PLANK,15)
  q.box(0,1.041,0,1.488,.168,.305,light,M.PLANK,63)
  q.box(0,1.153,0,1.591,.062,.347,0xdbd9ca,M.METAL)
  if(l)for(let j=0;j<6;j++){
   const x=(j-2.5)*.226
   q.front(x,1.038,.157,.215,.132,0x626962,M.METAL)
   q.front(x,1.072,.162,.178,.019,0x252b2b,M.MATTE)
   q.front(x,1.015,.163,.086,.035,0xd6d8c8,M.MATTE)
  }
 }
 fence(f,l,g,-495.534,-61.728,-477.442,-61.612,1.886,0x77634c,.117,.014)
 fence(f,l,g,-495.694,-61.685,-495.611,-55.03,1.884,0x6e6251,.099,.019)
 cart(f,l,g,-484.805,-54.099,0x3c4636,.024,.142)
 cart(f,l,g,-484.053,-54.037,0x34455b,.17,.142)
 cart(f,l,g,-483.292,-53.997,0x3a3b3c,.074,.142)
 lowWall(f,l,g)
 street(f,l,g)
 timber(f,l,g)
 if(g){
  curb.block(g)
  return
 }
 const r=rng(37763)
 for(let [x,z,w,h] of [[-492.171,-17.071,1.743,1.027],[-489.567,-17.478,.882,.972],
  [-495.045,-19.321,.736,.627],[-494.217,-17.797,.975,.908],[-495.034,-30.837,.658,.79],
  [-492.326,-57.635,1.297,1.827],[-496.821,-54.723,1.731,.694],[-481.594,-60.841,1.392,.893],
  [-495.06,-51.764,.573,1.61],[-495.539,-52.86,.636,2.32],[-494.816,-48.037,.701,2.35]])
   bush(f,x,.111,z,w,h,r.pick([0x697139,0x7a803e,0x4e682f]),r,l)
 if(!l)return
 for(let [x,z,w] of [[-494.19,-18.135,2.654],[-485.127,-16.37,3.031],[-497.535,-56.771,3.324]]){
  for(let j=0;j<9;j++)tuft(f,x+w*j/9,.129,z+.553*r(),.526,.354+r()*.369,0x7a823e,r)
 }
 for(let j=0;j<12;j++)tuft(f,-494.079-r()*.328,.134,-35.089-4.834*r(),.577,.643,0x718246,r)
}
function corner(f,l,g){
 frontShell(house(f),l,g)
 rear(f,l,g)
 carport(f,l,g)
 furniture(f,l,g)
}
export const cornerBlue={...site(44363,corner,(f,g)=>corner(f,0,g),p),extra(w){curb.add(w);shelter.add(w);lampGlow(w)}}
const shelter=vehicles([-484.358,-49.747,pi+.00642,2,6,.148],[-484.211,-43.713,.00642,0,9,.148],
 [-484.373,-40.713,pi+.00642,1,2,.148],[-484.292,-34.727,.00642,11,17,.148])
function carport(f,l,g){
 const q=rearBay(f)
 if(g)shelter.block(g)
 else{
  q.box(5.624,2.397,0,.357,.334,18.302,trim,M.PLANK)
  q.box(.801,1.286,0,.059,2.332,18.014,0x7d7367,M.STUCCO,15)
 }
 for(let j=0;j<=6;j++){
  const z=-9.014+j*3.004
  if(j===2||j===4){
   if(g)g.rect(q,5.371,z,.174,.182,.029)
   else q.box(5.371,1.298,z,.171,2.317,.19,guard,M.METAL,15)
  }
  if(g||!l)continue
  q.flat(3.292,.157,z,4.841,.071,0xd7ccab,M.WHITELINE)
  if(j===6)continue
  q.box(1.219,.205,z+1.504,.201,.105,1.822,0xb2a692,M.CONCRETE,31)
  q.box(3.571,2.376,z+1.531,.134,.127,.871,0xffe3b8,M.GLOW)
 }
}
