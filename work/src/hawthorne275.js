// Corner of Hawthorne and Bryant. Leave the central route open from
// both stairways to the garden and from the pool to the north lot.
import {Frame} from './mesh.js'
import {pi,rng,M} from './palette.js'
import {specs} from './motors.js'
import {bush,tuft} from './garden.js'
import {clippedBed} from './understory.js'
import {clearUnderstory} from './sitePlants.js'
import {flight} from './siteSteps.js'
import {wing,wingWalls,wings,pine,trim,paint,sage,grade,iron,screen} from './hawthorneWings.js'
import {gateGrade,gateDraw,gateWalls} from './hawthorneGate.js'
import {clubDraw,clubWalls,patioDraw,patioWalls} from './hawthornePatio.js'

const pavement=.13,drive=-525.122
const west=57439
const brick=0x9a5a40,soil=0x694d39,concrete=0xb6ac99
const stairs=flight(158.896,-508.264,0,1.686,1.553,16,.282,grade,2.818,-1)
const bays=[[120.312,-516.858,12,-1],[138.847,-535.761,6,1]]
const stall=2.667
const cars=[]
for(const [x,z,n,s]of bays){
 const r=rng(n*25)
 for(let i=0;i<n;i++){
  if(s===-1?[3,5,6,9].includes(i):[0,1].includes(i))continue
  const t=s===-1?r.pick([0,1,2,6,11,3,4,10]):r.pick([2,1,6,4,5,3])
  const a=r.b(-.032,.032)+(r()<.638?-s:s)*pi/2
  const c=r.pick([0xb7b9b5,0xe8e4da,0x555b5a,0x85212a,0x47413f,0x252425,0xa6aaac,0xc2b6aa,0x2b3442])
  cars.push([x+(i+.5)*stall+r.b(-.103,.103),z+s*r.b(2.749,2.891),a,t,c,pavement])
 }
}
cars.push([105.973,-521.616,pi-.04,1,0xa43328,pavement])

function prepare(d,p){
 const id=p[0]
 p[1]=3
 p[2]=id===57506?5.82:Math.max(...wings[id].h)
 p[3]=0
 p[9]=p[10]=p[11]=null
 if(id!==west)return
 clearUnderstory(d,(x,z)=>x>85.39&&x<161.877&&z>-538.222&&z< -431.644)
 // A second trunk is visible just east of the pergola, under the
 // 27 m crown. Keep the measured radius of the taller coast redwood.
 for(const t of d.t){
  const [x,z]=t
  if(x===106.9&&z===-437.4)t.splice(0,3,99.321,-434.792,4)
  if(x===106.35&&z===-429.35){
   t.splice(0,3,104.963,-435.351,4)
   t[8][0]=4
  }
  if(x===110.75&&z===-457.75)t.splice(0,2,112.861,-455.407)
 }
 d.t.push([115.256,-434.974,4,21.117,4.463,.629,0,0,[9,-6,51,281,8,-14,38],'Sequoia sempervirens'])
}
function parking(b,_,l){
 const q=new Frame(b)
 q.flat(128.826,pavement,-526.322,53.822,20.646,0x736c69,M.ROAD)
 q.flat(158.919,pavement,drive,6.393,5.516,0x736c69,M.ROAD)
 q.flat(162.876,.141,drive,1.789,5.522,concrete,M.AGGREGATE)
 for(const [x,z,n,s]of bays){
  const f=q.sub(x,z)
  for(let i=0;i<=n;i++){
   const u=i*stall
   f.flat(u,pavement+.007,s*2.451,.093,5.092,0xe7dec8,M.WHITELINE)
   if(i===n)continue
   f.box(u+stall/2,pavement+.064,s*.696,1.739,.149,.218,concrete,M.AGGREGATE,31)
   if(l===2)for(let t of [-1,1])f.pole(u+stall/2+.664*t,s*.697,.265,.023,.033,iron,M.METAL,.031,5)
  }
  f.box(n*stall/2,.199,0,stall*n,.21,.216,concrete,M.CONCRETE,31)
 }
 const r=rng(21247)
 for(let [x,z,w,d]of [[123.448,-534.65,29.936,3.343],[157.972,-519.323,5.879,4.338],[157.792,-530.861,5.703,4.241]]){
  q.flat(x,.14,z,w,d,soil,M.SOIL)
  q.box(x,.159,z-.5*d,w,.149,.139,concrete,M.CONCRETE,31)
  q.box(x,.162,z+.5*d,w,.149,.139,concrete,M.CONCRETE,31)
  for(let i=0;i<w/.73;i++)bush(q,x-w*.5+.32+.73*i,.513,z+r.b(-.584,.584),r.b(.54,.847),r.b(.769,1.367),0x315d39,r,l,i%5===0?0xffd5bd:0)
 }
 // Low brown planter and oleanders between the trees at the drive.
 for(let s of [-1,1]){
  const f=q.sub(158.489,drive+s*3.468)
  f.box(0,.232,0,6.629,.269,.712,brick,M.BRICK,31)
  f.flat(0,.372,0,6.429,.503,soil,M.SOIL)
  for(let j=0;j<12;j++){
   const x=-2.892+.468*j
   bush(f,x,.616,.055,.51,.877,0x476737,r,l,j%3===1?0xd86e72:0)
   if(l)tuft(f,x,.403,.011,.611,1.098,0x68844e,rng(j+52))
  }
 }
 q.box(155.745,.777,-521.831,.081,1.24,.094,pine,M.METAL)
 q.box(155.745,1.374,-521.831,.063,.507,.793,sage,M.METAL)
}
function grounds(b,_,l){
 const f=new Frame(b)
 f.flat(109.336,grade,-485.45875,7.926,61.0765,concrete,M.AGGREGATE)
 f.flat(133.5205,grade,-457.125,40.443,4.409,0xb7af9a,M.AGGREGATE)
 f.flat(132.51,grade,-497.204,38.421,4.065,0xbdb3a2,M.AGGREGATE)
 f.flat(125.2455,grade,-465.244,23.893,11.829,concrete,M.AGGREGATE)
 f.flat(139.088,grade,-477.2505,5.792,35.842,0xbead9a,M.AGGREGATE)
 // Walk up the open steel stair along the plain Bryant gable.
 stairs.draw(b,l,0x786554,iron)
 f.box(159.724,3.328,-508.23,.129,1.047,1.659,sage,screen)
 f.box(158.984,3.333,-508.223,1.641,1.062,.109,sage,screen)
 f.box(159.974,1.459,-508.068,.119,2.931,.132,pine,M.PLANK,15)
 f.flat(160.226,grade,-500.439,3.251,4.304,concrete,M.CONCRETE)
 f.flat(156.864,grade,-497.364,10.285,1.804,concrete,M.AGGREGATE)
 f.flat(157.779,grade,-458.532,8.074,2.786,concrete,M.AGGREGATE)
 const fence=(x,z,d)=>{
  const q=f.sub(x,z,pi*.5)
  q.box(0,.689,0,d,1.136,.121,paint,screen)
  q.box(0,1.263,0,d+.025,.064,.139,trim,M.PLANK)
  clippedBed(q,0,-.461,d,.689,0x4c6a31,l,.764,z)
 }
 fence(159.324,-489.321,10.466)
 fence(159.317,-469.32,13.118)
 fence(159.253,-447.23,10.663)
 const r=rng(4728)
 for(const [x,z,w,d]of [[159.132,-511.592,3.518,6.154],[160.228,-504.608,1.357,3.812],
  [158.831,-478.387,5.389,30.375],[159.966,-445.71,3.428,19.443],[111.09,-483.429,1.745,34.012],
  [110.324,-510.683,1.521,8.129],[139.002,-470.418,1.661,7.874],[139.556,-488.026,1.678,7.434]]){
  f.flat(x,.134,z,w,d,soil,M.SOIL)
  const n=Math.ceil(d/.568)
  for(let i=0;i<n;i++){
   const u=x+r.b(-.24,.24)*w,v=z+((i+.5)/n-.5)*d
   bush(f,u,.292,v,r.b(.527,.967),r.b(.319,.738),r.pick([0x487035,0x526841,0x445937]),r,l)
  }
 }
 if(!l)return
 for(const [x,z,radius]of [[109.75,-479.75,1.559],[111.25,-468.75,1.189],[112.861,-455.407,.857]]){
  f.pole(x,z,.116,.051,radius,soil,M.SOIL,radius,l===2?24:16)
  for(let j=0;j<(l===2?24:16);j++){
   const a=2*pi*j/(l===2?24:16)
   const p=f.sub(x,z,a)
   p.box(0,.189,radius,2*radius*Math.tan(pi/(l===2?24:16)),.112,.119,concrete,M.AGGREGATE,31)
  }
 }
 // Expansion joints across the western walk stop at the pool lip.
 for(let i=0;i<33;i++)f.flat(109.353,grade+.004,-455.879-i*1.83,7.784,.017,0x6b6458,M.MATTE)
 if(l===2)for(const z of [-455.411,-466.741,-490.271,-499.438]){
  f.flat(106.442,.158,z,.624,.497,0x413f32,M.METAL)
  for(let j=-4;j<=4;j++)f.flat(106.443,.163,z+j*.049,.582,.026,0x888374,M.METAL)
 }
}
function walls(g,rec){
 wingWalls(g,rec)
 gateWalls(g)
 patioWalls(g)
 stairs.walls(g)
 const f=new Frame(null)
 g.rect(f,158.906,-508.251,1.613,.102,.048)
 for(let [z,d]of [[-489.321,10.466],[-469.32,13.118],[-447.23,10.663]])g.rect(f,159.319,z,.123,d,.045)
 for(let s of [-1,1])g.rect(f,158.489,drive+s*3.468,6.625,.721,.043)
 // The driveway crosses a grass verge here. Fit its depth from the
 // curb to the sidewalk like the other Bryant approaches on this block.
 g.drives.push({id:west,f:new Frame(null,161.823,drive,-pi/2),drive:[0,0,5.498],ds:3.399})
}

function height(x,z){
 if(z> -454.9205)return gateGrade(x,z)
 if(z< -515.947&&x<161.862)return pavement
 if(z< -500&&x>158)return stairs.grade(x,z)??(z>=-502.461?grade:null)
 if(z>=-498.872&&z<=-471.139&&x>=113.703&&x<=136.08)return .182
 if(z> -515.947&&x>=105.308&&x<113.315)return grade
 if(z> -500&&x>=113.315&&x<141.664)return grade
 return null
}
function extra(w,insert){
 for(const [x,z,a,t]of cars){
  const [length,width]=specs[t]
  w.nav.rect(new Frame(null,x,z,a),0,0,length-.126,width-.057,.061)
 }
 w.lotCars.push(...cars)
 insert(123.737,-443.115,gateDraw,null,40.513)
 insert(125.888,-478.006,patioDraw,null,26.742)
 insert(134.93,-484.838,grounds,null,46.922)
 insert(132.539,-526.432,parking,null,34.566)
}

export const hawthorne275=[
 {id:west,prepare,draw:wing,walls,extra,grade:height,extent:[85.4,-536.734,161.969,-431.639]},
 ...[57505,57507,57441].map(id=>({id,prepare,draw:wing,walls:wingWalls})),
 {id:57506,prepare,draw:clubDraw,walls:clubWalls}
]
