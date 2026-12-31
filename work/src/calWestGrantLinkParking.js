// 2515 El Camino. A shared drive connects Sherman to Grant along
// the west of the garage entrance. The shift at the south end keeps
// the exit lined up with the curb cut beside the cottage garden.
import {M,pi,rng} from './palette.js'
import {cal} from './calBirchPlan.js'
import {site,guard} from './calBirchJoinery.js'
import {yard} from './calGrantSouthPaving.js'
import {bush,tuft} from './garden.js'
import {flax} from './calBirchGardens.js'
import {sign} from './atlas.js'
import {slope,slopeGrade} from './calWestGrantRamp.js'
import {fleet} from './calWestGrantParking.js'

const ground=.137,concrete=0x908980,paint=0xe8e2cb,curb=0xbeb6a7,green=0x526532,steel=0x898b84,ink=0x31302a
const pavement=[
 [[-135.757,115.222,-135.591,115.222,-135.591,114.311,-128.451,114.311,-128.451,119.737,
 -122.411,119.737,-122.411,150.416,-138.745,150.416,-138.745,152.814,-158.571,152.814,
 -158.571,136.287,-135.757,136.287],ground,concrete,M.CONCRETE],
 [[-158.571,152.814,-146.133,152.814,-146.133,165.323,-158.571,165.323],ground,concrete,M.CONCRETE],
 [[-139.611,152.814,-138.745,152.814,-138.745,165.323,-139.611,165.323],ground,concrete,M.CONCRETE],
 [[-138.745,165.323,-138.745,193.422,-157.592,193.422,-157.592,186.217,-158.571,186.217,
 -158.571,165.323],ground,concrete,M.CONCRETE],
 [[-151.774,190.863,-145.332,190.863,-144.998,194.344,-151.792,194.348],.145,0xada899,M.CONCRETE]
]
const stalls=[
 [-125.93,122.115,0,2,0xd9d5c7],[-125.93,124.872,0,1,0x26343e],
 [-125.93,127.629,0],[-125.93,130.386,0,3,0x8f9394],[-125.93,133.143,0,2,0xefe9dc],
 [-125.93,135.9,0],[-125.93,138.657,0,4,0x34393f],[-125.93,141.414,0],
 [-154.281,139.669,-pi/2],[-151.495,139.669,pi/2,1,0x516366],
 [-141.713,179.449,0,3,0x9f9b94],[-141.713,182.208,0],[-141.713,184.967,0,0,0x2d3a42],
 [-154.071,181.581,pi]
]
const cars=fleet(stalls.filter(a=>a.length>3).map(a=>[...a,ground]))
// International access symbol, laid out on the same plane as the stripe.
export function markedBay(p){
 const dot=(x,z,r,a)=>p.p(x+r*Math.cos(a),0,z+r*Math.sin(a))
 function arc(x,z,r,R,a,b,n){
  for(let i=0;i<n;i++){
   const t=a+(b-a)*i/n,T=a+(b-a)*(i+1)/n
   p.b.quad(dot(x,z,r,t),dot(x,z,r,T),dot(x,z,R,T),dot(x,z,R,t),paint,M.MATTE)
  }
 }
 arc(-.113,.13,.204,.291,.473,4.191,16)
 for(let i=0;i<12;i++)p.b.tri(p.p(-.116,0,-.351),dot(-.116,-.351,.092,(i+1)*pi/6),dot(-.116,-.351,.092,i*pi/6),paint,M.MATTE)
 p.sub(-.067,-.116,-.139).flat(0,.001,0,.073,.355,paint,M.MATTE)
 p.flat(.068,.0039,.011,.294,.076,paint,M.MATTE)
 p.flat(.038,.002,-.14,.209,.066,paint,M.MATTE)
 p.sub(.243,.145,-.383).flat(0,.002,0,.074,.339,paint,M.MATTE)
 p.sub(.376,.266,-.236).flat(0,.003,0,.159,.068,paint,M.MATTE)
}
function parking(f,l,g){
 if(g)cars.occupy(g)
 for(let [i,[x,z,a]]of stalls.entries()){
  const isEnd=i===13,p=f.sub(x,z,a,ground),blue=0x4384b4
  if(g){
   if(isEnd)g.post(p,2.448,0,.042)
   g.rect(p,1.892,0,.191,1.639,.019)
   continue
  }
  p.box(1.892,.045,0,.172,.089,1.652,curb,M.CONCRETE,31)
  if(l)for(let s of [-1,1])p.flat(1.892,.091,s*.613,.112,.069,0xe1bd56,M.MATTE)
  const w=isEnd?3.311:i<8?2.757:i<10?2.786:2.759
  // Shared stripe between two spaces is painted once.
  for(let s of [-1,1]){
   if(i>0&&i!==8&&i!==10&&i!==13&&s<0)continue
   const t=i===9?-s:s
   p.flat(-.021,.005,t*w/2,5.333,.073,isEnd?blue:paint,M.MATTE)
  }
  p.flat(2.643,.006,0,.077,w-.08,isEnd?blue:paint,M.MATTE)
  if(isEnd){
   p.flat(-1.332,.008,0,1.079,1.193,blue,M.MATTE)
   markedBay(p.sub(-1.332,0,pi/2,.012))
   for(let k=0;k<8;k++)p.sub(-2.011+.565*k,2.472,.812).flat(0,.009,0,1.613,.069,blue,M.MATTE)
   p.pole(2.448,0,.002,1.873,.033,steel,M.METAL,.033,7)
   p.box(2.464,1.738,0,.037,.529,.342,blue,M.METAL)
   const q=p.sub(2.442,0,pi/2)
   sign(q,0,1.827,.009,.282,.061,'EV',paint,'Sans',769,3)
   if(l)sign(q,0,1.694,.01,.282,.048,'PARKING',paint,'Sans',709,3)
  }
 }
}
function utility(f,l,g){
 const q=f.sub(-147.781,160.232,.012)
 if(g)return g.rect(q,0,0,2.846,6.42,.052)
 q.box(0,1.804,0,2.843,3.403,6.419,0xb5ae9d,M.CONCRETE,15)
 q.box(0,3.504,0,2.936,.203,6.536,0xd5d3c8,M.METAL,31)
 q.flat(0,3.612,0,2.72,6.281,0xc1c0b6,M.ROOF)
 const west=q.sub(-1.438,0,pi/2)
 west.box(-1.441,1.298,.012,1.011,2.294,.044,0x737368,M.METAL,15)
 west.box(-1.073,1.195,.074,.15,.038,.072,steel,M.CHROME)
 west.box(1.313,1.769,.017,1.814,1.011,.063,ink,M.METAL,15)
 if(l){
  west.box(-1.449,2.699,.064,.353,.131,.141,steel,M.METAL,47)
  west.front(-1.449,2.673,.139,.287,.041,0xffe7be,M.GLOW)
  for(let i=0;i<12;i++)west.box(1.312,1.328+.079*i,.071,1.793,.047,.093,steel,M.METAL)
  for(let z of [-1.985,1.079])q.pole(.419,z,3.581,.166,.331,0xa8a69a,M.METAL,.342,10)
 }
}
function arrows(p){
 p.flat(0,.144,0,.121,1.346,paint,M.MATTE)
 p.b.tri(p.p(-.424,.1454,.591),p.p(0,.1454,1.332),p.p(.424,.1454,.591),paint,M.MATTE)
}
function beds(f,l,g){
 const r=rng(65647)
 for(let [x,z,w,d]of [[-154.043,191.583,3.977,1.33],[-141.181,189.817,4.338,1.989],
   [-147.878,155.094,2.971,3.411],[-147.923,164.713,2.897,2.135],
   [-135.548,139.803,1.864,4.431],[-139.079,139.853,1.817,3.139],
   [-122.955,146.136,.797,6.738],[-138.963,165.597,.488,21.566]]){
  if(g){g.rect(f,x,z,w,d,.023);continue}
  f.box(x,.192,z,w,.144,d,curb,M.CONCRETE,31)
  f.flat(x,.268,z,w-.159,d-.198,0x7c6647,M.SOIL)
  const n=Math.ceil(d/.846),m=Math.ceil(w/1.237)
  for(let j=0;j<n;j++)for(let k=0;k<m;k++){
   const X=x+w*((k+.5)/m-.5),Z=z+d*((j+.5)/n-.5)
   if((j+k)%3===0){
    flax(f.sub(0,0,0,.272),l,r,X,Z,.841,false)
    if(l)tuft(f,X+.127,.271,Z-.094,.172,.407,0x788658,r)
   }else bush(f,X,.238,Z,.417,r.b(.488,.756),r.pick([green,0x517143,0x784932,0x66703b]),r,l?1:0)
  }
 }
 if(!g)for(let [x,z,a] of [[-146.404,169.442,pi],[ -153.469,166.453,0],[-152.27,152.32,0],
 [-155.319,151.611,pi],[-145.288,160.732,pi],[-143.78,169.862,0],[-130.636,118.058,0],[-133.424,118.03,pi]]){
  if(z>153&&z<=165&&x> -146.2)continue
  arrows(f.sub(x,z,a))
 }
}
function features(f,l,g){
 parking(f,l,g)
 utility(f,l,g)
 slope(f,l,g)
 beds(f,l,g)
}
const court=yard(pavement,features,{grade:slopeGrade,draw(){},block(){}})
export const linkParking=site(65647,(b,r,l)=>court.draw(cal(b),l),court.block,court.grade,court.extent)
linkParking.extra=cars.park
