// Park-facing end of the stepped row at 2585. A projecting screened
// bay interrupts the otherwise blank plaster above the street planting.
// The return to the pedestrian path carries a small inset number plaque.
import {M,rng,tint} from './palette.js'
import {bush,tuft} from './garden.js'
import {sign} from './atlas.js'
import {west,glass} from './calParkFrame.js'
import {stucco,shaded,white,lead,ink} from './calParkSpans.js'
import {parkingSign,well} from './calParkCurb.js'

const umber=0x754233,red=0x924536
function screen(q,l,w,h){
 q.front(0,0,.011,w+.09,h+.073,0x634d44,M.METAL)
 q.front(0,0,.022,w,h,0x674b3f,M.FABRIC)
 if(!l)return
 for(let s of [-1,1]){
  q.box(s*(w+.019)/2,0,.031,.036,h+.069,.074,lead,M.METAL)
  q.box(0,s*(h+.015)/2,.036,w+.059,.032,.066,umber,M.METAL)
 }
 if(l===2){
  // Thin horizontal lattice over the smoke-coloured panel. A woven
  // backing carries the colour when the fine screen is out of view.
  const n=Math.ceil(h/.054),k=Math.ceil(w/.062)
  for(let j=1;j<n;j++)q.front(0,h*(j/n-.5),.043,w,.016,0x916e5c,M.METAL)
  for(let j=1;j<k;j++)q.front(w*(j/k-.5),0,.047,.013,h,0x745447,M.METAL)
 }
}

function bay(q,l){
 const w=3.851,d=.862,top=6.314,low=2.417
 q.box(0,(top+low)/2,d/2-.016,w,top-low,d+.036,0xdac8ac,M.STUCCO)
 q.box(0,top+.043,d/2,w+.117,.156,d+.115,umber,M.PLANK)
 q.box(0,top+.114,d/2,w+.137,.054,d+.133,red,M.METAL)
 q.box(0,low-.027,d/2,w+.023,.076,d+.037,shaded,M.STUCCO)
 screen(q.sub(0,d+.002,0,4.697),l,2.926,1.384)
 if(!l)return
 for(let s of [-1,1]){
  q.box(s*(w/2-.056),top+.027,d+.112,.114,.176,.286,red,M.PLANK)
  q.box(s*(w/2-.092),4.34,d+.012,.017,3.756,.026,0xc7ac8d,M.STUCCO)
 }
 // The conduit comes up beside the bay, then turns above the top flat.
 const x=-w/2-.153
 q.pole(x,.084,.637,8.121,.038,0xbba486,M.METAL,.041,7)
 for(let y of [.849,2.711,4.35,5.752,7.14,8.084])q.box(x,y,.072,.104,.061,.131,lead,M.METAL)
 q.box(x,8.594,.108,.213,.302,.127,white,M.METAL)
 q.pipe([x,8.629,.209],[x+.112,8.856,.249],.042,lead,M.METAL,.045,6)
 q.front(x,8.683,.189,.077,.028,ink,M.METAL)
}
function wing(q,l){
 const edge=x=>x<6.76?3.672:3.672-(x-6.76)*.583
 const a=5.923,b=6.76,c=8.662
 for(const [left,right]of [[a,b],[b,c]]){
  const B=.507,F=.698,P=(x,z)=>q.p(x,edge(x),z)
  const bottom=(x,z)=>q.p(x,.068,z)
  q.b.quad(bottom(left,F),bottom(right,F),P(right,F),P(left,F),white,M.STUCCO)
  q.b.quad(bottom(right,B),bottom(left,B),P(left,B),P(right,B),shaded,M.STUCCO)
  q.b.quad(P(left,F),P(right,F),P(right,B),P(left,B),white,M.STUCCO)
 }
 for(const x of [a,c]){
  const F=x===a?.698:.507,B=x===a?.507:.698
  q.b.quad(q.p(x,.068,B),q.p(x,.068,F),q.p(x,edge(x),F),q.p(x,edge(x),B),stucco,M.STUCCO)
 }
 q.box(7.78,1.881,.738,.619,.242,.102,0xb19b83,M.STONE)
 q.front(7.78,1.881,.794,.608,.236,0xf0e6d3,M.STUCCO)
 if(l)sign(q,7.78,1.891,.801,.502,.132,'2585',lead,'Sans',580,3)
}
function garden(q,l){
 const r=rng(25851)
 q.flat(.364,.148,.327,13.6,.683,0x70503c,M.SOIL)
 q.box(-.169,.161,.733,12.794,.074,.084,0xb2a691,M.CONCRETE,31)
 for(let j=0;j<24;j++){
  const x=-6.162+j*.54
  const height=x>-.96&&x<3.44?.693:x>3.73?1.443:1.129
  bush(q,x,.137,.359,r.b(.318,.474),height*r.b(.832,1.091),r.pick([0x4c642e,0x4d5734,0x5e6d3b,0x58663a]),r,1)
 }
 for(let [x,h]of [[-5.861,6.651],[-4.422,4.814],[-3.63,6.161],[3.934,5.915],[5.617,4.469]]){
  // Upright evergreen flanks with a few shorter, wine-coloured crowns.
  for(let j=0;j<3;j++){
   const x0=x+r.b(-.184,.184),z=r.b(.208,.544)
   const d=h*(j===2?.98:r.b(.612,.811))
   q.pole(x0,z,.132,d*.819,.056,0x684334,M.BARK,.014,5,false)
   bush(q,x0,.513,z,j===2?.416:.359,d-.432,r.pick([0x304325,0x42642d,0x486825]),r,1)
  }
 }
 bush(q,4.681,.54,.504,.496,2.351,0x56363b,r,1)
 bush(q,7.771,.144,.987,.413,.794,0x586d35,r,1)
 if(l)for(let j=0;j<16;j++)tuft(q,-5.345+.64*j,.154,.619,.325,r.b(.31,.551),tint(0x7c823d,r.b(.853,1.141)),r)
}
export function parkEnd(f,l,g){
 const q=f.sub(254.227,272.903,west)
 if(g){
  g.rect(q,0,.357,12.354,.683,.035)
  g.rect(q,7.292,.612,2.75,.214,.041)
  g.post(f,251.726,270.876,.059)
  return
 }
 q.box(.071,9.171,.038,12.681,.136,.153,umber,M.PLANK)
 q.box(.077,9.247,.058,12.711,.052,.179,red,M.METAL)
 glass(q,l,-4.713,7.971,.037,1.573,.901,1,lead,0x89a1aa,M.GLASS,.053)
 screen(q.sub(-4.526,0,0,4.975),l,1.586,1.32)
 bay(q.sub(1.296,0),l)
 wing(q,l)
 garden(q,l)
 well(f,l,251.657,277.746)
 parkingSign(f.sub(251.726,270.876,west+.144),l)
}
