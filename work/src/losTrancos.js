// Town & Country south parking courts and the Embarcadero driveways.
// Private landscape islands read from low 3DEP returns. The two palms
// on each side of the entrance are positioned by their crowns.
import {village,villagePos as P,southLandings} from './villagePlan.js'
import {throat,lip,walkDepth} from './losTrancosPlan.js'
import {M,pi,TAU,hypot,cos,sin,min,mix,rng,tint} from './palette.js'
import {inside,projectToSegment,bounds,segment} from './mesh.js'
import {paint,curb,curve,arc,arrow,pavementWord,warning} from './macArthurPaving.js'
import {bush,tuft,greens} from './garden.js'

const ivory=0xe7e2d3,granite=0xbcb5a7,ash=0x6c6764,white=0xf1eadb,half=pi*.5
const oakBed=arc(174.14,90.904,1.897,1.043,0,TAU,26).slice(0,-1)
const westBed=[
 [144.634,99.995],[144.866,99.548],[145.408,99.315],[147.853,99.183],
 ...curve([147.853,99.183],[150.399,99.036],[151.047,100.314],[152.702,102.544],7).slice(1),
 [156.978,109.152],[157.444,110.23],[157.205,110.96],[156.57,111.264],
 [153.766,111.339],[152.826,111.57],[151.381,111.587],[149.449,108.58],
 [149.411,101.546],[149.235,101.16],[148.78,100.985],[145.461,100.925],[144.798,100.674]
]
const westFoot=[[144.528,111.972],[154.871,111.932],[155.941,112.446],[156.688,114.063],[156.961,116.462],
 [156.825,117.036],[156.504,117.284],[143.796,117.567],[143.351,117.426],[143.161,117.172],[143.417,112.531],[143.876,111.948]]
// Two narrow tapers run along the angled inbound and outbound lanes.
const median=[[157.874,99.883],[157.822,99.47],[158.063,99.172],[158.422,99.12],[158.8,99.335],
 [165.779,108.605],[168.668,112.624],[171.069,116.483],[171.105,116.788],[170.848,116.88],
 [170.504,116.704],[167.641,113.327],[165.01,109.856]]
const eastBed=[
 ...curve([175.163,98.509],[172.934,98.775],[168.759,100.486],[171.057,103.655],11),
 [175.847,109.731],[176.911,110.322],[178.634,110.31],[179.557,110.077],[179.778,109.513],
 [178.981,106.153],[178.382,105.523],[176.013,105.291],[174.601,104.642],[173.958,103.516],
 [174.652,100.504],[175.583,99.068],[175.505,98.74]
]
const eastFoot=[[180.125,115.493],[179.463,115.049],[178.834,112.321],[178.881,111.934],
 [181.331,111.532],[182.645,110.104],[185.383,110.087],[186.437,114.877],[186.324,115.38],[185.772,115.605]]
const middle=[
 ...curve([187.251,94.943],[185.135,95.261],[183.899,98.915],[185.996,99.946],9),
 [189.248,102.946],[190.554,103.501],[191.914,103.411],[192.196,101.66],[191.768,101.189],
 [187.158,99.337],[186.313,98.942],[186.542,97.513],[187.767,95.586],[187.706,95.186]
]
const outside=[
 [188.1,116.809],[188.421,116.326],[234.652,119.548],[234.893,119.736],[234.44,121.029],[188.467,118.106]
]
const marketShade=[[234.854,104.024],[235.903,98.471],[236.169,94.715],[236.427,94.133],[237.196,93.468],[238.585,93.408],
 [239.368,94.032],[239.617,94.796],[239.691,102.716],[239.05,103.74],[237.211,104.488],[235.316,104.483]]
const marketPalms=[[247.239,94.271],[248.073,93.836],[249.845,93.849],[250.183,94.176],[250.192,95.934],
 [251.567,96.763],[251.592,99.484],[251.137,99.936],[250.433,99.894],[247.352,97.175]]
const eastPalm=[[255.639,96.523],[255.965,96.241],[257.761,96.258],[259.576,99.271],[259.483,99.582],
 [259.032,99.861],[255.939,99.869],[255.612,99.438]]
const stopBed=[[245.416,113.366],[245.507,112.978],[246.148,112.721],[252.339,112.715],
 [252.754,112.932],[252.823,114.035],[245.53,114.046]]
const little=[[251.971,117.95],[252.272,117.668],[252.946,117.673],[254.684,121.796],[254.65,122.46],[254.25,122.838],
 [252.019,122.008],[251.353,121.389],[251.29,120.707]]
const back=[[235.594,112.199],[237.672,110.981],[238.943,111.288],[239.541,112.117],[239.564,113.262],[235.895,114.129]]
const nearTree=[[233.873,124.189],[242.812,121.515],[243.728,121.47],[243.976,126.132],[236.638,125.917],[233.876,125.093]]
const beds=[oakBed,westBed,westFoot,median,eastBed,eastFoot,middle,outside,marketShade,marketPalms,stopBed,little,back,nearTree,eastPalm]
const trunks=[[174.14,90.91,.614],[147.461,114.391,.685],[151.819,110.392,.708],[176.612,107.368,.736],[183.054,113.006,.731],
 [191.107,101.933,.457],[185.618,97.366,.389],[236.768,103.068,.418],[237.746,96.42,.376],[250.683,98.742,.659],[256.882,98.682,.688],[249.71,94.427,.667]]
function island(b,index,l){
 const q=village(b),bed=beds[index],p=bed.map(t=>P(...t)),soil=bed===oakBed?.243:.269
 const dark=0x5f4938,lip=soil+.038
 curb(b,p,bed===median?0xb4ac97:granite,.151,lip,.106,false)
 b.poly([p.flat()],soil,bed===oakBed?0x745338:dark,M.SOIL)
 const seed=49+index*951.41,r=rng(seed),[x,z,X,Z]=bounds(bed.flat())
 const edges=bed.map((pt,j)=>[...pt,...bed[(j+1)%bed.length]])
 const garden=(u,v,radius,h,color,blossom)=>{
  bush(q,u,soil-.008,v,radius,h,color,r,l,blossom)
 }
 if(bed===oakBed){
  // Loose bark and a small fan of roots below the trunk lights. The
  // walk under the tree passes directly along the south edge.
  if(l===2)for(let i=0;i<59;i++){
   let a=r.b(0,TAU),t=r.b(.37,.94)
   const m=q.sub(174.14+1.756*t*cos(a),90.904+.929*t*sin(a),a+r.b(-.39,.38))
   if(i%7===0){
    m.pipe([0,.244,0],[.27,.259,0],.068,0x503828,M.BARK,.029,6)
    continue
   }
   m.flat(0,r.b(.245,.252),0,r.b(.051,.131),.027,tint(0x5c3d2b,r.b(.72,1.212)),M.SOIL)
  }
  return
 }
 if(bed===outside){
  for(let j=0;j<45;j++){
   const u=188.851+j*1.018,v=117.192+(u-188.851)*.066
   garden(u,v,.72,r.b(.62,.855),r.pick([0x455828,0x667734,0x4f6c37,0x586832]))
  }
 }
 // Preserve a narrow open ring round each trunk. Low, warm grasses
 // along the driver's edge, denser clipped foliage towards shopfronts.
 let density=bed===outside?.36:1
 const shape=bed.flat(),used=[]
 for(let u=x+.16;u<X;u+=.492)for(let v=z+.167;v<Z;v+=.523){
  let U=u+r.b(-.155,.155),V=v+r.b(-.167,.167)
  if(!inside(U,V,shape)||r()>density||trunks.some(([a,b,w])=>hypot(a-U,b-V)<w))continue
  const dist=min(...edges.map(line=>{
   const [X,Z]=projectToSegment(U,V,...line)
   return hypot(U-X,V-Z)
  }))
  if(dist<.213)continue
  if(dist>.338&&bed!==outside){
   const R=min(.736,dist*r.b(.86,1.091)),h=bed===median?r.b(.294,.528):r.b(.369,.779)
   if(!used.some(([a,b,t])=>hypot(U-a,V-b)<.631*(t+R))){
    used.push([U,V,R])
    garden(U,V,R,h,r.pick(greens),r()<.092?r.pick([0xe6a058,0xd87059,0xffecd2]):0)
    continue
   }
  }
  if(l===2&&r()<.76)tuft(q,U,soil,V,.352,r.b(.243,.514),r.pick([0xb5a456,0x70834d,0xaa7e32,0x828c3b]),r)
 }
}

// The apron slab meets the curb face at full height. Splay the edge
// down to the asphalt and keep the tactile panel on that same slope.
function landing(b,index,l){
 const [x,z,X,Z]=southLandings[index]
 const q=segment(b,...P(x,z),...P(X,Z)),w=q.len*.5,d=walkDepth
 const grade=y=>mix(.278,.167,y/d)
 const corners=(u,v,a,c,h)=>{
  return [[u,c],[v,c],[v,a],[u,a]].map(([x,z])=>q.p(x,grade(z)+h,z))
 }
 for(let s of [-1,1])b.tri(q.p(s*w,.278,0),q.p(s*w,.159,0),q.p(s*w,.167,d),granite,M.CONCRETE,[q.u*s,0,q.v*s])
 for(let z of [.027,.586,1.418])b.quad(...corners(-w,w,z-.007,z+.007,.004),0x827969,M.MATTE)
 const r=min(w-.089,1.015)
 b.quad(...corners(-r,r,.754,1.376,.006),0xf4bd3d,M.MATTE)
 if(l)for(let n=Math.floor(r*28),i=0;i<n;i++)for(let j=0;j<8;j++){
  let u=r*((i+.5)*2/n-1),v=.794+j*.076
  if(l===1)q.flat(u,grade(v)+.013,v,.041,.037,0xd89024)
  else q.pole(u,v,grade(v)+.004,.012,.017,0xe7a024,M.MATTE,.012,6)
 }
}
function drivePaint(b,_,l){
 const q=village(b)
 const mark=(w,...pts)=>paint(b,pts.map(t=>P(...t)),ivory,w,.176)
 mark(.173,[154.4,101.746],[161.983,111.773])
 mark(.137,[164.06,98.077],[173.919,111.745])
 mark(.249,[157.916,111.782],[164.874,111.782])
 mark(.129,[160.361,106.954],[163.392,110.992])
 // Reversed turn arrows below the join to Los Trancos Lane.
 for(let [x,z,a,d]of [
  [158.603,108.337,2.506,1],[165.476,101.994,-.632,-1],[171.63,109.084,-.643,0],
  [168.558,97.958,-.187,1],[142.221,98.133,pi,-2],[152.37,82.191,-half,0],[183.854,93.211,-half,-2],
  [210.607,106.614,half,0],[149.573,93.758,half,0]
 ])arrow(q.sub(x,z,a),d,.177)
 mark(.086,[144.19,109.836],[149.232,109.836])
 // Open diagonal hatching at the access aisle by the terrace.
 const blue=0x4578bc
 const stripe=(A,B,y)=>paint(b,[P(...A),P(...B)],blue,.092,y)
 for(let i=0;i<7;i++){
  const z=86.984+i*.633,X=182.71+i*.184
  stripe([181.934,z],[X,z+.537],.184)
 }
 stripe([181.893,86.993],[181.893,91.381],.18)
 stripe([181.893,91.381],[183.966,91.381],.18)
 if(!l)return
 for(let z of [112.387,114.564]){
  q.flat(161.663,.169,z,8.682,.121,ash,M.CONCRETE)
  q.flat(174.645,.169,z,9.05,.121,ash,M.CONCRETE)
 }
 // Seams run across the concrete in the drive mouth. Wrap each one
 // onto the low concrete channel at the road edge.
 const [a,m,c]=throat
 const height=(x,v)=>mix(.152,.022,(v-120.488)/(lip(x)-120.488))
 const point=(x,v,h)=>q.p(x,height(x,v)+h,v)
 for(let [u,v]of [[a+.843,m],[m,c-.843]]){
  for(let d of [.114,2.921]){
   const h=d<1?.004:.006
   b.quad(point(u,lip(u)-d,h),point(v,lip(v)-d,h),point(v,lip(v)-d-.031,h),point(u,lip(u)-d-.031,h),0x938677,M.MATTE)
  }
  const n=Math.round((v-u)/2.213)
  for(let j=1;j<n;j++){
   const x=mix(u,v,j/n),z=lip(x),X=x+.017
   b.quad(point(x,z-.018,.004),point(X,z-.018,.004),point(X,120.512,.004),point(x,120.512,.004),0x8f8576,M.CONCRETE)
  }
  paint(b,[P(u,lip(u)+.077),P(v,lip(v)+.077)],0x9d9385,.112,.02,M.CONCRETE)
 }
 for(const x of [157.525,183.003])warning(q.sub(x,118.018,half),l,1.851,.602,.146)
}
function marketPaint(b,_,l){
 const q=village(b)
 // The T in the grocery drive has a striped crossing over the short
 // one-way spur, not over the incoming aisle next to it.
 const s=q.sub(242.711,115.809)
 for(let x of [-1.851,-.641,.593,1.825])s.flat(x,.187,0,.604,3.019,white,M.WHITELINE)
 for(let z of [-1.559,1.561])s.flat(0,.184,z,5.634,.179,ivory,M.WHITELINE)
 for(let x of [239.571,245.764])warning(q.sub(x,115.828,half),l,1.781,.621,.185)
 q.flat(242.326,.179,113.886,4.322,.222,white,M.WHITELINE)
 q.flat(255.653,.182,116.778,4.372,.233,white,M.WHITELINE)
 pavementWord(q.sub(242.339,110.909,pi),'STOP',2.582,1.633,.183,ivory)
 pavementWord(q.sub(255.384,114.998,pi),'STOP',2.169,1.513,.185,ivory)
 arrow(q.sub(248.643,106.11,half),2,.177)
 arrow(q.sub(255.914,109.188,pi),1,.177)
 arrow(q.sub(262.238,104.314,-half),2,.177)
 arrow(q.sub(239.272,108.539,-.675),0,.175)
 if(l){
  for(let x of [237.944,245.105,247.273,249.454,251.604])q.flat(x,.183,115.816,.02,3.154,ash,M.MATTE)
  for(let j=0;j<5;j++){
   const z=117.465+j*2.048,h=j<4?.18:.159
   q.flat(249.748,h,z,4.147,.019,0x81756a,M.MATTE)
  }
 }
}
export function southLots(world,insert){
 const nav=world.nav
 for(const [index,p]of beds.entries()){
  const [x,z,X,Z]=bounds(p.flat())
  insert(...P((x+X)*.5,(z+Z)*.5),island,index,hypot(X-x,Z-z)*.5+1)
  for(let i=0;i<p.length;i++)nav.wall(...P(...p[i]),...P(...p[(i+1)%p.length]),.067)
 }
 for(let [j,[x,z]]of southLandings.entries())insert(...P(x,z),landing,j,4)
 insert(...P(171,106),drivePaint,null,41)
 insert(...P(247,113),marketPaint,null,21)
}
