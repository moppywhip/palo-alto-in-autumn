// The low block on the station side of the parking lane. Dimensions
// here use the railway grid. The stepped overhangs are different depths
// and the taller end walls remain visible from the Sherman sidewalk.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {door} from './millwork.js'
import {bush,pots,tuft} from './garden.js'
import {site,west,solid,plant,glass,angle} from './calParkFrame.js'
import {ink,lead,white,drain} from './calParkSpans.js'
import {laneGround,serviceLane} from './calParkSouthLane.js'
import {apron} from './calParkSouthTile.js'

const buff=0xcdb38a,trim=0x312d29,soffit=0xc0ae94
const bays=[
 // front, north return, south return, awning lip and rise, full-height lights and door
 [-275.163,2601.312,2616.386,3.677,1.066,[2604.674,2609.687,2613.731],2607.136],
 [-273.918,2616.386,2628.814,3.504,1.033,[2618.917,2625.973],2622.244],
 [-275.178,2628.814,2646.708,3.713,1.051,[2631.094,2638.155,2642.502,2645.162],2635.271],
 [-274.004,2646.708,2661.184,3.538,1.059,[2648.083,2655.327,2659.774],2652.219]
]
function shade(q,l){
 const r=1.133,h=2.697
 q.pole(0,0,.142,2.644,.029,lead,M.IRON,.029,8)
 q.pole(0,0,.161,.101,.237,ink,M.METAL,.21,9)
 const p=(i,d=1,y=0)=>q.p(r*d*Math.cos(i*pi/8),h-d*.405-d*d*.187+y,r*d*Math.sin(i*pi/8))
 for(let i=0;i<16;i++){
  const c=i%2?0xeae6d8:0x292b51
  q.b.tri(p(i,0),p(i+1,.53),p(i,.53),tint(c,1.056),M.FABRIC)
  q.b.quad(p(i,.53),p(i+1,.53),p(i+1),p(i),c,M.FABRIC)
  q.b.quad(p(i),p(i+1),p(i+1,1,-.118),p(i,1,-.118),tint(c,.944),M.FABRIC)
  if(l===2&&!(i%2))q.b.tube(p(0,0,-.075),p(i,1,-.022),.009,.009,soffit,M.METAL,4,false)
 }
 q.pole(0,0,h-.006,.109,.045,white,M.METAL,.025,6)
}

function terrace(f,l,g){
 const q=f.sub(-277.206,2625.316,west)
 const flower=f.sub(-276.513,2619.127,west)
 if(g){
  g.rect(q,0,0,.463,.437,.036)
  g.rect(flower,0,0,4.713,.701,.042)
  g.rect(f,-275.714,2627.51,1.052,.601,.047)
  return
 }
 shade(q,l)
 const r=rng(31241)
 flower.box(0,.202,0,4.793,.146,.762,0x8a6447,M.SOIL)
 for(let s of [-1,1]){
  flower.box(s*2.395,.239,.002,.083,.204,.738,soffit,M.CONCRETE)
  flower.box(0,.237,s*.369,4.689,.207,.078,soffit,M.CONCRETE)
 }
 for(let i=-4;i<5;i++){
  bush(flower,i*.487,.264,.011,.292,r.b(.384,.672),r.pick([0x964e2f,0x865333,0x497038]),r,1,0xe59842)
  if(l)tuft(flower,i*.543,.262,.199,.381,.361,0x6f7739,rng(7762+i))
 }
 for(let j=0;j<2;j++)pots(f,-276.029+j*.564,2627.53,rng(478+j),l,.803+j*.143,j?0xd29554:0,.156)
}

function storefront(f,l,siteRow,j){
 const [x,z,Z,y,h,lights,entry]=siteRow
 const d=Z-z,b=(z+Z)/2
 const q=f.sub(x-.018,b,west)
 apron(q,d-.111,y,1.307,h,l,0x855940)
 q.box(0,y-.152,.633,d-.161,.043,1.292,soffit,M.STUCCO)
 q.box(0,5.953-.032*(j%2),-.063,d-.012,.074,.188,0xbba17a,M.METAL)
 q.box(0,.373,.026,d-.088,.451,.064,0xb79f7c,M.GROUND_FACE)
 for(let k of lights)glass(q,l,k-b,1.768,.086,1.351,2.447,2,trim,0x7f8b88,M.GLASS,.041,2.394)
 const t=q.sub(entry-b,0)
 door(t,0,.093,1.901,2.984,trim,l,'',true,M.GLASS)
 t.front(0,1.048,.142,1.691,.16,0x9ca19c,M.METAL)
 t.box(0,y-.19,.773,.227,.091,.327,lead,M.METAL)
 t.box(0,y-.247,.766,.187,.053,.276,0xffd9a2,M.GLOW)
 if(!l)return
 // Different opening and closing hardware on the end bays.
 t.box(-1.167,1.364,.066,.124,.252,.113,ink,M.METAL)
 t.front(-1.167,1.419,.137,.092,.045,0x799f79,M.GLOW)
 if(j===1)sign(t,-.401,1.949,.171,.424,.227,'150',white)
 if(j===2||j===3){
  const s=t.sub(1.516,.011)
  s.box(0,1.347,.078,.368,.491,.097,0x4c4a40,M.METAL)
  s.front(0,1.356,.133,.331,.437,0xddd5bf,M.METAL)
  for(let a=0;a<4;a++)s.front(0,1.489-.079*a,.143,.214-a*.011,.021,0x625649)
 }
 for(const end of [-1,1]){
  const u=(d/2-.162)*end
  q.box(u,1.861,.102,.047,3.389,.087,0xb8a286,M.METAL)
 }
 if(l===2&&j===2){
  const camera=q.sub(d*.5-.354,.092,.469)
  camera.pipe([0,2.935,0],[0,2.839,.291],.083,white,M.METAL,.078,9)
  camera.pipe([0,2.838,.292],[0,2.828,.319],.057,ink,M.GLASS,.062,8)
 }
}

function meterBank(q,l){
 q.box(0,1.248,.177,3.331,.941,.364,0xb0946d,M.METAL)
 if(!l)return
 for(let i=-2;i<=2;i++){
  const t=q.sub(i*.638,.365)
  t.front(0,1.275,.016,.582,.818,0xc7ad85,M.METAL)
  t.pipe([0,1.434,.008],[0,1.434,.149],.122,lead,M.METAL,.124,8)
  t.pipe([0,1.434,.152],[0,1.434,.178],.102,0xb6bcac,M.GLASS,.091,8)
  t.pole(-.133,-.194,.105,.706,.041,lead,M.METAL,.04,6)
  t.box(0,1.079,.031,.146,.053,.036,ink,M.METAL)
 }
}

function sideGarden(f,l,g){
 // Deep planted screening behind the Sherman turning court and the
 // boundary around the private courtyard beyond the last Grant stalls.
 solid(f,g,-261.421,2568.348,-261.212,2598.284,2.933,0xd3c5a7)
 solid(f,g,-261.203,2568.212,-256.338,2568.423,2.718,0xd6c9ae)
 solid(f,g,-262.288,2655.332,-262.023,2675.991,3.205,0xe0cbb1)
 solid(f,g,-269.596,2675.928,-257.816,2676.201,3.128,0xd9c8a8)
 const t=f.sub(-268.754,2598.113,pi+angle)
 const end=f.sub(-261.443,2584.412,west)
 if(g){
  g.rect(t,0,0,12.389,1.314,.036)
  g.rect(end,4.739,.161,7.426,.374,.026)
  g.rect(f,-268.621,2668.342,1.823,14.017,.037)
  return
 }
 const r=rng(2573881)
 end.box(0,1.361,.011,1.733,2.461,.149,0x60402b,M.PLANK)
 for(let s of [-1,1]){
  end.box(s*.901,1.509,.04,.174,2.971,.233,0xd5c4a2,M.STUCCO)
  end.box(s*.886,2.984,.036,.266,.105,.315,0xe7ddca,M.CONCRETE)
 }
 if(l){
  for(let j=0;j<11;j++)end.box((j-5)*.143,1.355,.093,.122,2.394,.042,j%3?0x85553b:0x78523c,M.PLANK)
  end.box(.674,1.116,.144,.049,.214,.089,ink,M.IRON)
  for(let y of [.382,2.277])end.box(-.529,y,.139,.586,.062,.049,ink,M.IRON)
 }
 end.box(4.726,.248,.185,7.397,.224,.412,0x867962,M.CONCRETE)
 for(let i=0;i<16;i++){
  const x=1.236+i*.463
  const h=r.b(1.774,2.231)
  for(let j=0;j<3;j++)bush(end,x,.26+j*.61,.199,.32,h*.493,
   r.pick([0x435635,0x657632,0x455531]),r,1)
 }
 t.box(0,.186,.021,12.516,.133,1.583,0x634931,M.SOIL)
 t.box(0,.244,.856,12.633,.176,.101,soffit,M.CONCRETE)
 for(let i=0;i<18;i++){
  bush(t,(i-8.5)*.671,.214,r.b(-.144,.351),.698,r.b(1.075,1.713),r.pick([0x4f5d35,0x635f31,0x586e3e]),r,1)
 }
 const q=f.sub(-268.626,2668.878,west)
 q.box(0,.19,0,13.856,.127,1.976,0x65492d,M.SOIL)
 q.box(0,.203,.99,13.935,.167,.131,0xb6aa92,M.CONCRETE)
 for(let j=0;j<15;j++){
  const x=(j-7)*.891
  bush(q,x,.19,r.b(-.312,.294),.486,r.b(.382,.85),r.pick([0x4a6e3f,0x597135,0x938649]),r,1)
  if(l)tuft(q,x,.208,.724,.438,.375,0x73814e,rng(462+j))
 }
 for(let v of [-4.97,4.973]){
  const at=q.sub(v,.79)
  at.pole(0,0,.174,.996,.027,lead,M.METAL,.024,7)
  at.box(0,1.029,.067,.641,.221,.049,white,M.METAL)
  if(l)sign(at,0,1.029,.101,.556,.143,'RESERVED',ink)
 }
}

function hall(frame,l,g){
 const f=new Frame(frame.b)
 serviceLane(f,l,g)
 sideGarden(f,l,g)
 terrace(f,l,g)
 solid(f,g,-273.909,2600.712,-262.457,2661.204,5.912,buff,M.GROUND_FACE)
 solid(f,g,-275.163,2601.297,-273.914,2616.387,5.945,0xd0b88c,M.GROUND_FACE)
 solid(f,g,-275.178,2628.796,-273.914,2646.735,5.947,0xcfb388,M.GROUND_FACE)
 solid(f,g,-274.004,2646.741,-273.911,2661.188,5.914,buff,M.GROUND_FACE)
 if(g)return
 for(let i=0;i<bays.length;i++)storefront(f,l,bays[i],i)
 const north=f.sub(-268.21,2600.699,pi)
 north.box(0,5.932,-.089,11.578,.089,.208,0xbfa97e,M.METAL)
 drain(north,-4.888,5.631)
 drain(north,5.269,5.644)
 meterBank(north.sub(-1.437,.027),l)
 const south=f.sub(-268.142,2661.212)
 meterBank(south.sub(-2.824,0),l)
 drain(south,-5.561,5.659)
 south.box(0,5.951,-.082,11.749,.096,.217,0xbba47d,M.METAL)
 f.flat(-268.125,5.926,2630.917,11.315,60.216,0xbab4a6,M.GRAVEL)
 for(const z of [2606.456,2627.006,2641.259,2652.989])plant(f,l,-267.544,z,5.934,1.331,1.552,.711)
}

export const southHall=site(65554,6.72,hall,{...laneGround,radius:64})
