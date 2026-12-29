// The north half of the public path, from the bike crossing to the
// fork for El Palo Alto Park. Widths include the apron at the stands.
import {Frame,up} from './mesh.js'
import {M,hypot,cos,sin,pi,rng,ceil} from './palette.js'
import {inset,rev,paint,cut,pavementWord,arrow} from './macArthurPaving.js'
import {local} from './stanfordMall/axis.js'
import {tuft,bush} from './garden.js'

const field=[
 // World x, z, western and eastern offsets from the through lane.
 [-305.643,-447.129,1.538,1.536],[-305.674,-451.157,1.573,1.489],
 [-305.549,-458.839,1.473,1.42],[-305.018,-465.74,1.473,1.41],
 [-304.288,-472.764,1.501,1.5],[-303.887,-476.931,1.492,1.593],
 [-303.073,-482.232,1.528,1.553],[-302.281,-487.429,1.607,1.578],
 [-301.365,-493.337,1.592,1.629],[-300.453,-498.742,1.701,1.648],
 [-299.945,-504.423,1.677,1.726],[-299.149,-511.357,1.667,4.169],
 [-298.737,-518.86,1.695,4.55],[-297.65,-524.987,1.766,3.62],
 [-296.842,-528.785,1.779,2.869],[-296.437,-535.078,1.777,2.583],
 [-296.272,-538.441,1.728,2.428],[-296.248,-540.728,1.661,1.815],
 [-296.106,-546.736,1.461,1.413],[-295.877,-552.936,1.476,1.315],
 [-296.342,-560.743,1.476,1.244],[-295.613,-570.176,1.414,1.36],
 [-295.28,-580.993,1.402,1.44],[-295.04,-587.774,1.452,1.477],
 [-294.868,-591.733,1.462,1.444],[-294.384,-594.836,1.411,1.392],
 [-293.732,-596.376,1.415,1.391],[-292.681,-598.681,1.513,1.187],
 [-291.761,-601.006,1.618,1.461],[-291.235,-602.653,1.435,1.437]
]
export const soccerPath=field.slice(0,-1).map(r=>r.slice(0,2))
const west=inset(field,(_,i)=>-field[i][2]),east=inset(field,(_,i)=>field[i][3])
const toSite=pts=>pts.map(p=>local(...p))
const white=0xe9e8d6

function joints(b,[from,to],l){
 const f=new Frame(b),R=rng(4849+from)
 let next=1.493
 for(let i=from;i<to;i++){
  const [x,z]=field[i],[X,Z]=field[i+1],d=hypot(X-x,Z-z)
  for(;next<d;next+=3.046){
   let a=cut(west[i],west[i+1],next/d),u=cut(east[i],east[i+1],next/d)
   paint(b,[a,u],0x9c907f,.019,.148,M.MATTE)
  }
  next-=d
  if(!l)continue
  for(let side of [-1,1]){
   const arr=side<0?west:east
   const n=ceil(d/.817)
   paint(b,[arr[i],arr[i+1]],0x94846c,.052,.148,M.MATTE)
   for(let j=0;j<n;j++){
    const [p,q]=cut(arr[i],arr[i+1],(j+R())/n)
    if(side===1&&(q< -504||q> -476)||side===-1&&(q< -569||q> -491.38&&q< -485.972))continue
    if(R()>.573)continue
    const blade=R()>.81?bush:tuft
    blade(f,p+R.b(.387,1.044)*side,.109,q,R.b(.25,.603),R.b(.117,.346),R.pick([0x9a913b,0x86854b,0x656a39,0x928449]),R,l)
   }
  }
 }
}
export function northTrail(plan){
 // Flare the two sidewalk links into the level edge of the path
 // beside the pedestrian crossing and the drinking fountain.
 for(const strip of [
  [[-306.872,-490.721],[-302.163,-489.612],[-302.267,-486.577],[-307.186,-486.717]],
  [[-298.177,-604.874],[-295.811,-604.245],[-295.462,-602.656],[-295.762,-599.634],[-293.707,-597.678],[-295.084,-594.741],[-297.586,-597.673],[-298.101,-599.072]],
  [[-294.807,-596.924],[-291.723,-596.134],[-289.72,-595.001],[-289.284,-593.558],[-289.789,-592.621],[-291.07,-592.491],[-294.087,-594.184]]
 ])plan.surface(toSite(strip),.141,M.CONCRETE,0xcac1ae,2,5.831)

 plan.surface(toSite(west.concat(rev(east))),.143,M.CONCRETE,0xc9c4b6,2,5.831).weight=10
 for(let [i,j] of [[0,7],[7,13],[13,20],[20,field.length-1]]){
  const [x,z]=field[i],[X,Z]=field[j]
  plan.add(...local((X+x)*.5,(Z+z)*.5),hypot(X-x,Z-z)*.5+5,joints,[i,j])
 }
}

export function entrancePaint(b,_,l){
 const f=new Frame(b,-304.474,-427.257,-.06),q=f.sub(0,-12.694)
 const asphalt=0x888782
 // Tapered central refuge at the north approach. The outside lane
 // markings follow the bulge, with a break at each pointed end.
 const nose=t=>[.744*cos(t),1.97*sin(t)]
 const line=(frame,p,w=.079,c=white,h=.141)=>{
  paint(b,p.map(([x,z])=>{let [a,,v]=frame.p(x,0,z);return [a,v]}),c,w,h,M.WHITELINE)
 }
 line(q,Array.from({length:37},(_,j)=>nose(j*pi/18)),.126,0xebd78f)
 for(let s of [-1,1]){
  const t=q.sub(0,0,s===1?0:pi)
  line(t,[[0,-6.725],[0,-2.825],[.38,-1.696]],.095,0xe3b646,.144)
  const h=new Frame(b,-312.7,-427.312,-.029)
  h.flat(0,.126,s*6.032,6.382,.133,white,M.WHITELINE)
 }
 // Yield teeth on the inbound lane. The driveway permits a right turn
 // onto El Camino. Traffic entering the lot turns in at the park walk.
 const mouth=new Frame(b,-312.592,-424.508,-.029)
 for(let i=0;i<6;i++){
  const z=-2.155+i*.842
  b.tri(mouth.p(-.368,.132,z),mouth.p(.256,.132,z-.257),mouth.p(.256,.132,z+.257),white,M.WHITELINE,up)
 }
 const exit=new Frame(b,-310.791,-430.81,-pi*.5-.029)
 pavementWord(exit,'STOP',2.517,1.087,.13,0xdcd9c7)
 exit.flat(0,.131,-1.021,4.736,.313,white,M.WHITELINE)
 arrow(new Frame(b,-297.908,-423.944,pi*.5-.029),0,.131)
 if(l){
  // White diamonds and directional markings for the two bike lanes.
  for(let s of [-1,1]){
   let p=q.sub(s*1.66,0,s===1?0:pi)
   line(p,[[0,-.71],[.251,0],[0,.71],[-.251,0],[0,-.71]],.062,0xd3d2b9)
   p.flat(0,.142,.036,.294,.131,asphalt,M.ROAD)
  }
 }
}
