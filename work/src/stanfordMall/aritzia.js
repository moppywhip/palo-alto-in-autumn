// Garden Walk × Elector Court. Two separately recessed pairs of glazed
// doors, warm metal lettering and an exposed constellation of bulbs.
import {M,pi,cos,sin,TAU,rng,tint} from '../palette.js'
import {glazing} from '../display.js'
import {sign,pic} from '../atlas.js'
import {black,chrome,brass,glow,milk,letters,openPair,rail,slab,span,wall} from './shopfront.js'
import {aritzia as A} from './aaPlan.js'
import {high} from './aaShell.js'
import {box,runway,desk,display,rounded,globe,partitions,stand,worker,rackway,lamp,fill} from './retail.js'
import {leafPot} from './salon.js'
import {sofa} from './ddHome.js'
import {casement,address} from './lease.js'
import {riser,wardrobe,mirror,fineRail,fitting,boxRug,spots} from './fittings.js'
import {form,stack,handbag} from './merch.js'

const h=4.512,w=A.w,d=A.d
const slate=0x272929,bark=0x504235,putty=0xdacbb3,cream=0xf5ecdd,bronz=0xa78558
const bay=0xbf9e77,ginger=0x8f522e,ochre=0xb97939,blackberry=0x482539
const palette=[
 [0xf3e6d3,0xdec6a9,0x9a785f,0x6c4837,0x4d433c,0x312622,0x2d2b2b],
 [0x302929,0x756e67,0xccb7a1,0xc77a50,0x8c5144,0x703748,0x502e39],
 [0xd4cbaa,0xaca27e,0x5b6059,0x424e46,0x314037,0x262f34],
 [0xe6dfcd,0xbab9b5,0x7e8186,0x4e565f,0x34363a,0x292d30]
]
const entries=[A.entry,9.636]
function marquee(q,l){
 const a=4.351,b=11.621,H=4.381
 q.box(7.986,H,.961,b-a,.164,2.331,slate,M.METAL)
 // Three reflector trays, one short, one double and one short. Glass
 // panes on the back wall pick up the warm pinpoints after dark.
 for(let i=0;i<4;i++){
  let x=a+(i+.5)*(b-a)/4
  q.box(x,H-.101,.937,(b-a)/4-.041,.064,2.211,bronz,M.METAL,51)
  for(let j=0;j<(l===2?9:4);j++)for(let k=0;k<(l===2?9:4);k++){
   let u=x+((j+.5)/(l===2?9:4)-.5)*1.743,v=-.034+(k+.263)/(l===2?9:4)*2.101
   if(l===2)q.pole(u,v,H-.166,.038,.043,bark,M.METAL,.048,5,false)
   q.pole(u,v,H-.227,.066,l===2?.04:.069,0xffda75,M.GLOW,.048,l===2?6:4)
  }
 }
 for(let i=0;i<=4;i++)q.box(a+i*(b-a)/4,H-.087,.979,.056,.221,2.332,slate,M.METAL)
}
function front(q,l){
 wall(q,0,w,4.276,high-4.276,slate,M.METAL,.24,.053)
 rail(q,0,w,4.284,.33,.117,slate,.027)
 for(let [x,X]of [[0,.416],[4.312,5.317],[10.618,11.667],[w-.283,w]]){
  wall(q,x,X,0,4.276,slate,M.METAL,.321,.039)
  if(l){
   q.box((x+X)*.5,1.744,.159,.164,.661,.191,slate,M.METAL)
   q.box((x+X)*.5,1.744,.214,.112,.534,.088,0xf5e6c4,M.GLOW)
  }
 }
 for(let [x,X]of [[.416,4.312],[11.667,w-.283]]){
  casement(q,l,x,X,.152,4.267,2,slate,-.14,.166,3.221,.426,.063)
  wall(q,x,X,0,.153,bark,M.METAL,.296,.096)
  rail(q,x,X,3.226,.211,.048,bronz,-.061)
 }
 casement(q,l,5.319,10.618,2.729,4.279,8,bark,-.218,.122,3.011,.416,.029)
 casement(q,l,7.249,8.677,.062,2.728,1,slate,-.294,.157,.212,.371,.094)
 for(let x of entries)openPair(q,x,-.324,1.866,2.733,slate,l,{brassKick:false,split:2.616,silver:bronz})
 rail(q,5.249,10.702,2.706,.349,.152,slate,-.221)
 marquee(q,l)
 letters(q,7.998,3.494,.016,3.894,.764,'ARITZIA',0xffeed9,'Serif',523,6,true,.082)
 if(l){
  for(let x of [6.935,9.106])q.box(x,3.874,.052,.016,.754,.016,brass,M.METAL)
  address(q,l,7.965,2.244,-.224,.342,'1001',milk)
 }
}
function canvas(){
 return pic('ssc-aritzia-print',496,517,(g,w,h)=>{
  g.fillStyle='#e4d6b7';g.fillRect(0,0,w,h)
  for(let [x,y,c,a,r]of [[237,132,'#744435',.16,103],[179,243,'#dfa865',-.812,123],[345,233,'#283329',-.712,66],[291,378,'#6d7659',.3,139],[234,262,'#e2c9ac',.1,82]]){
   g.beginPath();g.ellipse(x,y,r*.576,r,a,0,TAU);g.fillStyle=c;g.fill()
  }
  for(let [x,y,a]of [[147,85,.16],[386,299,-1.22],[151,422,.553]]){
   for(let i=0;i<5;i++){
    g.beginPath();g.ellipse(x,y,18+i*13,61+i*13,a,0,TAU);g.strokeStyle='#352f26';g.lineWidth=3;g.stroke()
   }
  }
 })
}
const left=-pi/2,right=pi/2
const items=[
 [2.397,-1.071,3.122,1.057,.041,'study',1],
 [13.574,-1.181,3.342,1.188,-.04,'study',0],
 [.644,-4.913,4.941,.825,left,'rail',1],[14.959,-5.617,3.816,.917,right,'rail',0],
 [5.013,-1.631,.814,.809,0,'tree'],[10.958,-1.576,.834,.878,0,'tree'],
 [4.162,-4.781,2.511,.846,right,'rail',3],[11.964,-4.868,2.384,.838,left,'rail',2],
 [8.003,-5.382,2.893,1.361,.031,'edit',0],
 [3.646,-8.204,2.193,1.085,.091,'edit',3],
 [8.017,-8.226,3.667,.821,pi,'rail',1],
 [12.544,-8.519,2.286,1.181,-.165,'edit',2],
 [.634,-11.799,6.154,.866,left,'rail',2],
 [15.411,-11.766,3.712,.701,right,'closet',1],
 [11.143,-12.572,3.315,.814,-.019,'rail',0],
 [6.513,-11.678,2.819,.982,-.102,'sofa'],
 [6.902,-13.251,1.981,.738,-.227,'round',2],
 [4.263,-12.564,.854,.877,0,'tree'],
 [3.949,-16.967,3.951,.78,0,'closet',1],
 [8.011,-16.017,2.441,.839,-.006,'rail',2],
 [11.992,-16.411,2.271,1.227,.174,'edit',0],
 [14.711,-16.098,3.963,.757,right,'rail',3],
 [1.046,-19.027,4.046,.755,left,'rail',0],
 [15.179,-19.723,2.743,.671,right,'closet',0],
 [8.525,-19.711,4.392,1.014,0,'cash'],
 [11.644,-20.304,.852,.912,0,'tree'],
 [3.181,-22.058,2.837,.468,0,'room'],
 [12.352,-22.062,2.156,.436,0,'room']
]
function knitwear(q,l){
 spots(q,l,items,(p,W,D,key,j)=>{
  let tones=palette[j]
  switch(key){
   case 'rail':fineRail(p,l,W,tones,j===1?2:0,bronz,W>3.68);break
   case 'closet':wardrobe(p,l,W,D,2.713,putty,bark,tones,j===1?2:0,j);break
   case 'room':fitting(p,l,W,2.949,cream,bark,0xb09877);break
   case 'tree':leafPot(p,l,1.308,0xb3a794);break
   case 'sofa':sofa(p,l,W,0xbe8859);break
   case 'round':rounded(p,0,.414,W,D,.402,bark,M.MAPLE);handbag(p.sub(.423,0,.114,.416),0xb9804e,l,1.209);break
   case 'edit':display(p,W,D,.833,bay,l,tones,1,true);break
   case 'cash':desk(p,l,W,D,0xe0d3bc,M.LIMESTONE,cream,'ARITZIA',black);break
   case 'study':riser(p,l,W,D,.317,putty,M.TRAVERTINE,[[-.848,0,.423,tones[1],j],[.026,-.051,-.084,tones[2],!j],[.826,.104,-.23,tones[4],true]]);break
  }
 })
}
function inside(q,l){
 partitions(q,w,d,h,cream,M.STUCCO,13)
 // Shallow pale oak and mirror bands behind two rows of hanging rails.
 for(let x of [.159,w-.066]){
  let side=x>8?right:left
  if(x>8)continue
  for(let z of [-7.963,-15.616])mirror(q.sub(x,z,side),l,1.291,2.816,bark)
 }
 wall(q,5.127,11.171,0,h,0xd8c8b3,M.STONE,.086,.202-d)
 if(!l)return
 q.box(.177,2.399,-3.12,.084,4.082,4.122,bay,M.MAPLE)
 const p=q.sub(.248,-3.121,left)
 p.box(0,2.932,0,2.072,2.092,.082,0xb59269,M.MAPLE)
 p.front(0,2.932,.047,1.994,2.024,milk,M.SIGN,canvas())
 letters(q,8.411,2.644,.21-d,3.038,.629,'ARITZIA',bark,'Serif',545,7,false)
 boxRug(q.sub(6.307,-12.703,-.103),4.915,3.757,0xd6bb90,putty)
 for(let x of [1.783,4.722,8.043,11.891,14.071])runway(q,l,x,-1.461,x,1.147-d,4.138,9,slate)
 for(let z of [-4.75,-8.126,-13.068,-17.217,-21.491])q.box(w*.5,4.221,z,w-.204,.193,.19,bark,M.MAPLE)
 for(let [x,z]of [[7.998,-5.199],[6.003,-12.022],[11.983,-16.481]]){
  for(let j=0;j<5;j++){
   let a=TAU*j/5
   globe(q,x+cos(a)*.533,2.641+.33*sin(a*3.258),z+sin(a)*.439,.125+.04*cos(a),bronz,4.428,l)
  }
 }
}
function shop(q,l){
 front(q,l)
 inside(q,l)
 knitwear(q,l)
}
export function aritzia(plan){
 const {q}=A
 fill(plan,q,A.p,0xcdb798,M.STRIP_OAK)
 plan.nav.push(g=>{
  g.rect(q,.062,-d*.5,.124,d)
  g.rect(q,w*.5,.063-d,w,.126)
  span(g,q,0,5.411,-.197,.307)
  span(g,q,7.229,8.746,-.204,.292)
  span(g,q,10.514,w,-.213,.336)
 })
 rackway(plan,q,items)
 for(let [x,z,a,k,c]of [[13.551,-2.316,1.782,22,0x374135],[3.117,-4.194,.14,24,0x85623f],[7.447,-6.785,1.331,27,0x733933],[1.841,-8.812,.349,30,0x685744],[6.422,-10.687,-1.517,21,0xa86c4a],[13.517,-11.843,-.056,35,0xcbb7a1],[10.631,-13.766,1.772,28,0x4e514b],[7.517,-20.691,1.618,32,slate],[9.561,-20.717,1.583,25,slate],[9.853,-18.541,-1.738,24,ginger],[12.866,-15.178,-1.867,22,0xaa8660],[13.915,-7.482,.313,27,0xb69a87]])stand(plan,q,x,z,a,k,c)
 for(let x of [3.183,7.932,12.386])for(let z of [-2.231,-6.397,-10.684,-15.624,-20.414])lamp(plan,q,x,z,3.618,.89)
 lamp(plan,q,7.994,.82,3.551,1.022)
 worker(plan,q,w,d,shop)
}
