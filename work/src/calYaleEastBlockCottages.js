// Three stepped gable volumes present their eaves to Cambridge.
// Two of the entrances are set behind the side gardens. A wider,
// lower twin garage stands under the rear roof across the drive.
import {M,pi,rng} from './palette.js'
import {site,apron,ash,outline,bollard} from './calAshPlan.js'
import {downpipe,pane,service} from './calAshMasonry.js'
import {bush,tuft} from './garden.js'
import {hedge} from './calYaleLots.js'
import {facet} from './willowApproachCraft.js'
import {vehicles,fence,meter,cart} from './calYaleEastBlockDetail.js'

const north=-132.347,south=-113.06,east=-272.966
const west=-280.083,notch=-279.022,peach=0xe7cba6,wall=0xe9d3b6,
 chalk=0xebe8dc,bark=0x725739,coffee=0x745143,dark=0x4c3b31,ashGrey=0x989a90
const plan=[west,north,east,north,east,south,-279.993,south,
 -279.993,-120.184,notch,-120.184,notch,-125.081,west,-125.081]
const back=[-285.45,-135.05,-274.76,-135.05,-274.736,-143.694,
 -283.908,-143.766,-283.919,-142.986,-285.494,-142.979]
const apron568=apron(),rear=apron(),surround=ash(null)
apron568.put(surround,[-287.627,-108.549,-287.862,-119.691,-286.966,-121.206,
 -286.969,-135.208,-280.087,-135.163,-279.879,-127.923,-282.112,-124.151,
 -282.367,-108.518],.154,0xb9b2a4,M.CONCRETE)
apron568.slab(-288.062,-286.494,-119.766,-108.526,0x806045,M.SOIL,.182)
apron568.slab(-282.667,-279.81,-125.205,-108.545,0x718345,M.GRASS,.162)
apron568.slab(-280.091,-271.507,-113.235,-108.548,0x72583b,M.SOIL,.173)
apron568.slab(-273.043,-271.529,-144.76,-112.601,0xb6a585,M.GRAVEL,.152)
apron568.slab(-280.266,-272.887,-135.284,-132.091,0xbcb4a4,M.CONCRETE,.158)
for(let [v,b]of [[-117.54,-279.787],[-122.705,-278.763]])
 apron568.slab(-282.569,b,v-.614,v+.615,0xbdac98,M.CONCRETE,.184)
rear.slab(-286.928,-274.267,-145.948,-134.887,0xb7ada2,M.GRAVEL,.152)
const parked=vehicles([-280.011,-105.113,pi+.005,11,0],[-274.419,-105.051,pi+.009,2,2],
 [-282.929,-129.384,.028,8,4,.154])

// Symmetric ridge in local +z. end walls stand slightly inboard
// of the eaves so the fascia casts a shadow over the gable vents.
function gable(q,l,w,d,y,h,c,edge=.37,brick=peach){
 const a=w/2,b=d/2
 for(let s of [-1,1]){
  facet(q,[s*a,-b,s*a,b,0,b,0,-b],(x,z)=>h-s*x*(h-y)/a,c,M.ROOF,.097,dark)
  q.box(s*a,y-.042,0,.107,.131,d+.024,coffee,M.PLANK)
  const front=q.sub(0,s*(b-edge),s<0?pi:0)
  front.b.tri(front.p(-a+.075,y-.087,0),front.p(a-.075,y-.087,0),
   front.p(0,h-.068,0),brick,M.STUCCO)
  for(let t of [-1,1])front.beam([a*t,y-.035,edge+.003*t],[0,h-.017,edge+.003*t],.118,.133,dark,M.PLANK)
  if(l&&w>4){
   front.front(0,y+.572,.016,.508,.347,0x654832,M.MATTE)
   for(let k=0;k<4;k++)front.box(0,y+.452+.079*k,.038,.486,.047,.079,bark,M.PLANK,29)
  }
 }
 if(l)q.box(0,h-.004,0,.138,.075,d+.087,c,M.ROOF,31)
}
function chimney(f,x,z,h,y,c){
 f.pole(x,z,h,y-h,.116,c,M.METAL,.098,8)
 f.pole(x,z,y-.044,.081,.149,dark,M.METAL,.147,8)
 f.pole(x,z,y+.046,.078,.171,c,M.METAL,.058,8)
}
function porch(q,l){
 const awning=q.sub(0,.507)
 gable(awning,l,1.454,1.206,2.453,2.997,0x8c6349,.091)
 service(q,l,0,.046,0xd0c2a7,1.011,2.193)
 q.front(0,1.914,.104,.659,.481,0x665b52,M.BLINDS)
 for(let s of [-1,1])q.beam([s*.547,2.12,.073],[s*.547,2.426,.689],.092,.072,coffee,M.PLANK)
 if(l){
  q.box(-.657,1.916,.127,.159,.296,.214,0x4e3931,M.METAL)
  q.front(-.657,1.926,.24,.114,.209,0xffd290,M.GLOW)
  q.flat(0,.188,.458,.813,.449,0x876743,M.MATTE)
 }
}
function walls(f,l){
 f.box((west+east)/2,1.417,-128.714,7.117,2.782,7.266,peach,M.STUCCO,15)
 f.box((notch+east)/2,1.402,-122.6325,6.056,2.768,4.897,0xe5caa2,M.STUCCO,12)
 f.box((-279.993+east)/2,1.412,-116.622,7.027,2.778,7.124,peach,M.STUCCO,15)
 // Shared valleys divide the block into unequal bays.
 const roofs=[[-129.231,7.147,-276.526,7.953,4.951],[-122.654,6.062,-276.031,6.972,4.436],
  [-116.124,7.087,-276.479,7.808,4.433]]
 for(let [i,[z,w,x,d,h]]of roofs.entries())
  gable(f.sub(x,z,pi/2),l,w,d,2.783+i*.011,h,[0x825f4f,0x866655,0x855f4d][i],.377)
 const front=f.sub(-276.479,south)
 pane(front,l,1.844,1.69,.03,1.057,1.363,chalk,0x707372,1,2,true,.065)
 front.box(0,2.612,.15,7.188,.086,.112,coffee,M.METAL)
 for(let x of [-3.396,3.343])downpipe(front,l,x,2.66,.144,coffee)
 const up=f.sub(west,-129.248,pi/2),lower=f.sub(-279.993,-117.54,pi/2)
 porch(lower,l)
 porch(f.sub(notch,-122.705,pi/2),l)
 pane(lower,l,2.581,1.734,.051,1.213,.925,chalk,0x7b7770,1,2)
 pane(up,l,-1.353,1.596,.061,1.554,1.103,chalk,0x6d756e,1,2)
 pane(up,l,1.318,1.636,.037,1.256,1.204,chalk,0x888276,1,2,true)
 pane(f.sub(-276.496,north,pi),l,1.693,1.443,.037,1.684,1.115,chalk,0x857b6b,1,2,true)
 const left=f.sub(east,south,-pi/2)
 for(let i of [2.311,7.718,11.994,15.263])pane(left,l,i,1.616,.023,1.827,1.196,chalk,0x6f7565,1,2,true)
 meter(lower,l,1.147,1.531,.068)
 if(l){
  for(let [x,z,H,h,c]of [[-277.673,-113.212,2.884,3.458,peach],[-277.399,-113.929,3.23,3.757,wall],
   [-276.8,-114.625,3.512,4.23,ashGrey],[-276.61,-115.894,4.139,4.807,ashGrey],
   [-278.601,-114.739,3.383,3.879,wall],[-275.608,-121.214,3.379,4.404,coffee],[-277.201,-131.089,3.08,4.331,ashGrey]])
   chimney(f,x,z,H,h,c)
  for(let i=0;i<10;i++)front.box(-3.078+.678*i,2.654,.231,.146,.083,.477,coffee,M.PLANK,31)
 }
}
function garden(f,l,g){
 // Lifted rosemary edging, privet next to the drive and a new tree
 // in the divider between the two private concrete strips.
 fence(f,l,g,-271.821,-111.141,-271.923,-145.948,1.701,0x82674f,.149,.009)
 fence(f,l,g,-272.987,-112.716,-271.886,-112.673,1.461,0x94755a,.139,.012)
 hedge(f,g,l,-272.077,-109.437,-272.099,-116.926,1.38,3.24,.17)
 hedge(f,g,l,-280.711,-118.818,-280.739,-119.28,1.141,2.023,.168)
 hedge(f,g,l,-280.938,-120.378,-280.956,-121.659,.809,.809,.172)
 hedge(f,g,l,-287.314,-109.151,-287.226,-118.837,1.251,.856,.18)
 if(g){
  bollard(g,f,-287.263,-111.343,.098)
  bollard(g,f,-272.996,-108.189,.137)
  g.rect(f,-276.419,-109.379,8.618,.942,.072)
  return parked.block(g)
 }
 const R=rng(568)
 f.box(-272.996,.174,-108.189,.357,.046,.354,0x483e31,M.MATTE)
 f.pole(-272.996,-108.189,.184,.583,.145,0xe38a28,M.MATTE,.027,8)
 f.pole(-272.996,-108.189,.432,.127,.102,0xeae6d5,M.MATTE,.071,8)
 f.pole(-287.263,-111.343,.19,2.127,.104,bark,M.BARK,.067,7,false)
 bush(f,-287.264,1.691,-111.367,1.05,1.851,0x667539,R,1)
 for(let i=0;i<=8;i++){
  const x=-280.574+.919*i
  bush(f,x,.133,-109.362,.628,R.b(.993,1.383),R.pick([0x6c632e,0x756934,0x525329,0x6f7338]),R,1)
  if(l)tuft(f,x,.148,-110.819,.831,.979,0x848441,R)
 }
 if(!l)return
 for(let u of [-286.979,-286.451,-286.024]){
  f.box(u,.411,-119.177,.074,.279,.074,bark,M.PLANK)
  f.box(u+.024,.477,-119.178,.384,.088,.092,0x936346,M.PLANK)
 }
 for(let i=0;i<6;i++){
  f.flat(-284.298,.159,-112.139-i*3.81,3.828,.025,0x948d7e,M.MATTE)
  tuft(f,-281.73,.136,-108.984-i*.744,.691,.616,0x8e6e2e,R)
 }
 if(l===2)for(let j=0;j<7;j++)tuft(f,-286.613,.174,-109.067-j, .379,.483,0x7b793c,R)
}
function rearYard(f,l,g){
 fence(f,l,g,-286.701,-145.77,-286.672,-132.492,1.806,0x856a56,.14,.013)
 fence(f,l,g,-286.614,-145.754,-271.939,-145.814,1.872,0x694e37,.157,.008)
 for(let [i,c]of [0x305e40,0x3d3d36,0x488293].entries())
  cart(f,l,g,-286.108,-134.674+i*.838,c,-pi*.39,.154)
 for(let [i,c]of [0x3e4740,0x5881a5].entries())
  cart(f,l,g,-271.29,-142.859+i*.769,c,-pi*.48,.148)
}
function garage(q,l,w){
 q.box(0,1.307,.051,w+.251,2.352,.194,bark,M.PLANK,29)
 q.front(0,1.272,.156,w,2.197,chalk,M.PLANK)
 if(!l)return
 for(let j=0;j<4;j++){
  const h=.455+j*.545
  q.box(0,h,.161,w-.023,.526,.028,0xe4d6bc,M.METAL,29)
  if(l===2)for(let i=-1;i<=1;i++)q.front(i*w*.32,h,.179,w*.284,.379,0xcabfac,M.PLANK)
 }
 q.box(0,.787,.2,.157,.042,.041,dark,M.METAL)
}
function backHouse(f,l){
 f.box(-280.105,1.368,-139.021,10.69,2.683,7.942,wall,M.STUCCO,15)
 f.box(-279.32,1.428,-143.337,9.109,2.791,.757,wall,M.STUCCO,13)
 const face=f.sub(-280.106,-135.05)
 gable(f.sub(-280.106,-139.34),l,11.38,9.296,2.741,4.532,0x806358,.371,wall)
 garage(face.sub(-3.617,0),l,2.611)
 garage(face.sub(-.662,0),l,2.683)
 service(face,l,1.837,.044,bark,1.043)
 pane(face,l,3.924,1.576,.041,1.657,1.168,chalk,0x5c615a,1,2)
 const west=f.sub(-285.45,-139.123,pi/2),east=f.sub(-274.76,-139.104,-pi/2)
 for(let x of [-2.16,1.538]){
  pane(east,l,x,1.477,.031,1.638,1.291,chalk,0x737366,1,2)
  pane(west,l,x,1.663,.032,1.32,.864,chalk,0x666356,1,2,true)
 }
 downpipe(face,l,-5.243,2.742,.128,bark)
 downpipe(face,l,5.216,2.742,.139,bark)
 if(l){
  const rear=f.sub(-279.286,-143.722,pi)
  pane(rear,l,-1.816,1.634,.023,1.948,1.13,chalk,0x6b695c,1,2)
  meter(rear,l,2.933,1.415,.106)
  chimney(f,-281.33,-139.54,3.613,4.859,ashGrey)
  chimney(f,-276.411,-139.021,3.142,3.953,ashGrey)
 }
 rearYard(f,l)
}
export const cambridgeCottages={
 ...site(44640,(f,l)=>{walls(f,l);garden(f,l)},(f,g)=>{outline(g,f,plan);garden(f,0,g)},apron568),
 extra:parked.add
}
export const rearGarage=site(65679,backHouse,(f,g)=>{outline(g,f,back);rearYard(f,0,g)},rear)
