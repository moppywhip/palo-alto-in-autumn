// South field, between the transit turnaround and the softball dugout.
// Upper branches hide most of this route from overhead. The intensity
// change in the ground returns picks up both edges under the trees.
import {seatRow} from './benches.js'
import {Frame} from './mesh.js'
import {M,pi,cos,sin,atan2,rng} from './palette.js'
import {box,curve,rev,inset,surf,curb,slabJoints,paint} from './macArthurPaving.js'
import {bush,tuft} from './garden.js'
import {clearUnderstory} from './sitePlants.js'

const granite=19
const wall=0xb7a17e,rim=0xc6b18a,iron=0x646964
// Behind the backstop. Leave a corridor on both sides of the dugout,
// then follow the outside edge of the chain link down the first line.
const fence=[
 [-226.348,-414.199],[-226.127,-409.476],[-225.675,-405.342],
 [-225.557,-395.794],[-224.971,-373.941],[-224.943,-369.724],
 [-224.126,-331.642],[-224.031,-326.541],[-224.956,-324.525],
 [-228.164,-322.542],[-231.208,-322.209]
]
const rail=[
 [-220.394,-418.108],[-220.373,-404.719],[-220.396,-396.559],
 [-222.934,-394.93],[-222.607,-379.038],[-221.472,-374.174],
 [-221.421,-368.93],[-222.502,-365.61],[-221.645,-329.388],
 ...curve([-221.671,-326.482],[-221.758,-320.141],[-225.329,-317.209],[-231.271,-316.619])
]
// Distinct bends in the low seat wall seen from the train. The inset
// and rounded ear face the yellow rail at the edge of the outfield.
const lip=[
 [-235.931,-319.951],[-239.171,-320.182],[-241.553,-319.872],
 ...curve([-241.892,-320.531],[-243.885,-324.664],[-250.176,-320.241],[-246.345,-316.326],12),
 ...curve([-246.345,-316.326],[-248.141,-313.705],[-249.051,-309.969],[-248.387,-306.316],10).slice(1)
]
const fan=[
 ...curve(lip.at(-1),[-256.58,-302.507],[-260.177,-294.641],[-256.351,-284.071],17),
 ...curve([-256.351,-284.071],[-253.849,-282.179],[-249.057,-280.491],[-242.866,-281.229],9).slice(1)
]
// The bands cut across the gravel fan. Each terminates at the curved
// edging, so the grass stays visible between the fan and the grove.
const crossing=[
 ...curve([-241.822,-306.226],[-245.433,-304.964],[-252.037,-300.952],[-254.791,-287.584],13)
]
const belt=[
 ...curve([-237.275,-260.812],[-236.551,-267.472],[-237.714,-270.553],[-241.572,-273.269],12),
 ...curve([-241.572,-273.269],[-245.19,-275.713],[-247.41,-278.112],[-247.534,-285.671],11).slice(1)
]
const grove=[
 ...curve([-253.108,-283.457],[-264.681,-282.057],[-273.674,-281.157],[-284.719,-283.659],15),
 ...curve([-284.719,-283.659],[-294.683,-285.374],[-300.502,-281.723],[-306.218,-285.224],9).slice(1),
 ...curve([-306.218,-285.224],[-310.436,-288.041],[-313.015,-293.718],[-318.317,-293.002],13).slice(1)
]
const band=(p,w)=>[...inset(p,-w),...rev(inset(p,w))]
const crown=(x,z,r)=>Array.from({length:32},(_,i)=>[x+r*cos(i*pi/16),z+r*sin(i*pi/16)])
const island=crown(-237.262,-309.082,5.693)
const outline=[
 ...lip,...fan.slice(1),[-224.352,-282.118],[-224.446,-298.657],[-227.718,-300.284],
 [-231.479,-305.221],[-230.879,-317.346],[-228.769,-320.216],
 [-230.964,-322.37],[-236.071,-322.306]
]
const near=[[-244.43,-301.045],[-239.667,-301.637],[-233.404,-301.103],[-227.998,-299.663],[-225.034,-297.819],
 [-225.019,-285.726],[-238.614,-284.282],[-244.166,-285.748],[-246.802,-289.171],[-246.239,-295.828]]
const pad=box(-246.339,-320.512,-244.751,-317.881)

function prepare(data){
 // Remove the old double rows that crossed the eastern outfield fence.
 // The cluster of coast redwoods along the other trail stays in place.
 data.t=data.t.filter(([x,z])=>!(
  (x===-282||x===-263.8||x===-245.6)&&z> -330&&z< -282||
  x===-222.75&&z===-330.25))
 const changes=[
  [-223.5,-341,-221.512,-340.907],
  [-226.5,-312,-226.489,-312.117],[-228.5,-264.5,-228.612,-265.262]
 ]
 for(const t of data.t){
  for(const [x,z,u,v]of changes)if(t[0]===x&&t[1]===z)t.splice(0,2,u,v)
 }
 const R=rng(485543)
 for(const [x,z,k,h,r,t]of [
  [-240.106,-309.271,14,5.632,2.57,.156],
  [-235.719,-311.163,15,8.394,3.132,.181],
  [-237.492,-306.262,14,6.448,2.888,.187],
  [-229.513,-314.148,3,8.231,3.67,.31],[-221.231,-331.251,5,7.015,2.018,.249],
  [-298.844,-288.414,4,21.791,5.294,.621],
  [-285.191,-286.206,3,5.432,2.327,.208],[-263.189,-279.371,0,3.656,1.551,.115],
  [-268.357,-277.472,14,4.613,1.69,.141],[-246.844,-274.001,3,9.164,4.271,.358],
  [-231.863,-280.842,3,9.892,4.683,.399],[-231.664,-274.717,15,4.731,2.264,.128],
  [-250.819,-280.039,0,5.361,2.582,.18]
 ]){
  const form=[k,R.b(-36,36)|0,R.b(-32,38)|0,R.b(-81,80)|0,R.b(-71,57)|0,29,-38]
  data.t.push([x,z,k,h,r,t,3,0,form])
 }
 clearUnderstory(data,(x,z)=>x> -261&&x< -224&&z> -322.379&&z< -282.056)
 surf(data,2,[...fence,...rev(rail)])
 surf(data,granite,outline,island)
 surf(data,granite,band(grove,.983))
 surf(data,2,near)
 surf(data,5,band(belt,1.528))
}
function walls(g){
 for(let j=1;j<lip.length;j++)g.wall(...lip[j-1],...lip[j],.234)
 g.rect(new Frame(null),-245.546,-319.169,1.532,2.511,.054)
 // Face out over the grass or back to the gravel path, depending
 // on which side of the curved wall the player is standing on.
 for(const i of [1,18,20,22,24]){
  const [x,z]=lip[i-1],[u,v]=lip[i]
  for(const s of [0,1]){
   const base=s?.134:.105
   const f=new Frame(null,(x+u)*.5,(z+v)*.5,atan2(v-z,u-x)+s*pi,base)
   seatRow(g,f,'El Camino Park',1,.849,.618-base)
  }
 }
}

function benches(b,_,l){
 const f=new Frame(b)
 curb(b,lip,wall,.471,.553,.094)
 curb(b,lip,rim,.505,.618,.553)
 // Step down to a mow strip at the turf, with a curved band that
 // continues the arc around the island on the other side of the path.
 curb(b,fan,wall,.293,.149,.061)
 curb(b,[...island,island[0]],wall,.341,.179,.099)
 b.poly([island.flat()],.129,0x755b3e,M.SOIL)
 b.poly([near.flat()],.146,0xb5ac9c,M.CONCRETE)
 b.poly([pad.flat()],.161,0x8e8b7e,M.CONCRETE)
 f.box(-245.546,.248,-319.169,1.439,.193,2.385,iron,M.METAL,31)
 paint(b,crossing,0xb8afa0,1.618,.148,M.CONCRETE)
 if(l){
  f.box(-245.547,.369,-319.169,1.537,.086,2.507,0xa6a899,M.METAL)
  for(let u of [-.354,.354])f.flat(-245.548+u,.418,-319.171,.689,2.393,0x939a96,M.METAL)
  for(let k=0;k<lip.length;k+=2){
   const [x,z]=lip[k],[u,v]=lip[k+(k===lip.length-1?-1:1)]
   const q=f.sub(x,z,atan2(v-z,u-x))
   q.box(0,.601,0,.026,.038,.514,iron,M.METAL,31)
   if(l===2)for(let j of [-1,1])q.sub(0,.239*j,j>0?0:pi).front(0,.339,0,.012,.415,0x88765a)
  }
  for(let i of [2,9,15,19])paint(b,[fan[i],[-242.407,-292.13]],0xa79980,.352,.14,M.CONCRETE)
  const bed=rng(775214)
  for(let i=0;i<59;i++){
   const a=i*2.4,r=Math.sqrt(i/59)*5.031
   const u=-237.262+r*cos(a),v=-309.082+r*sin(a)
   const h=.421+.79*(1-r/5)+.266*cos(2.71*i)
   bush(f,u,.116,v,bed.b(.73,1.184),h,bed.pick([0x656c32,0x636b2f,0x526831,0x6a763e,0x7a8136]),bed,l)
  }
 }
 if(l===2){
  const R=rng(297931)
  for(let j=0;j<93;j++){
   const a=j*2.3997,r=R.b(4.744,5.32)
   tuft(f,-237.262+r*cos(a),.135,-309.082+r*sin(a),R.b(.325,.563),R.b(.22,.62),R.pick([0x7e804a,0xa19665,0x78783c]),R)
  }
 }
}
function approach(b,_,l){
 const f=new Frame(b),R=rng(305745)
 for(const [x,z,a,n,w]of [
  [-244.573,-296.428,1.581,3,1.178],
  [-244.573,-290.698,1.581,5,1.178],
  [-241.928,-284.147,-.094,9,1.327],
  [-228.016,-281.434,.025,6,1.827],
  [-228.409,-302.35,-.243,4,1.316]
 ]){
  const p=f.sub(x,z,a)
  p.flat(0,.153,0,n*.782,w,0x655644,M.SOIL)
  p.box(0,.128,w*.5,n*.782,.107,.121,0xb8ae94,M.CONCRETE,31)
  for(let j=0;j<n;j++){
   const u=(j-(n-1)*.5)*.782
   bush(p,u,.128,R.b(-.2,.2),R.b(.542,.764),R.b(.729,1.418),R.pick([0x546035,0x667540,0x7e873a,0x565b2b]),R,l)
   if(l===2)tuft(p,u,.154,w*.442,.482,.42,0xb59a57,R)
  }
 }
 const ends=inset(belt,1.529)
 for(const line of [ends,inset(belt,-1.529)])curb(b,line,0xac9d86,.124,.147,.076)
 // Low evergreen mass along the bus turnaround. Keep the interlocking
 // crowns high enough for someone coming off the gravel to see the path.
 for(const [x,z,u,v,rise] of [
  [-226.017,-277.968,-226.689,-246.182,1.254],
  [-230.034,-277.516,-235.41,-269.409,1.108],
  [-242.516,-266.746,-255.121,-267.372,.734],
  [-254.876,-267.462,-266.885,-258.764,1.221],
  [-269.942,-279.284,-254.837,-279.728,1.054],
  [-242.663,-303.966,-241.864,-303.587,.742]
 ]){
  const n=Math.ceil(Math.hypot(u-x,v-z)/1.215)
  for(let j=0;j<n;j++){
   const t=(j+.5)/n,a=x+(u-x)*t+R.b(-.248,.27),b=z+(v-z)*t+R.b(-.331,.348)
   bush(f,a,.094,b,R.b(.662,1.228),R.b(.572,1.116)*rise,R.pick([0x4f622e,0x85883b,0x627737,0x52613a]),R,l)
   if(l===2)tuft(f,a+.391,.112,b-.841,.469,.422,0x9c944a,R)
  }
 }
 if(!l)return
 for(let i=0;i<belt.length-4;i+=2){
  const [x,z]=ends[i]
  for(let k of [-1,1])tuft(f,x+.086*k,.129,z+R.b(-.264,.197),R.b(.294,.534),R.b(.276,.612),0x817939,R)
 }
}
function margin(b,_,l){
 const q=new Frame(b)
 if(l)slabJoints(b,fence.slice(2,-3),-1.94,2.672)
 const R=rng(200823)
 for(const [x,z,n] of [[-221.379,-363.731,28],[-221.269,-393.179,15]]){
  for(let i=0;i<n;i++){
   const u=x+R.b(-.25,.229),v=z+i*1.107
   if(l||i%2===0)bush(q,u,.101,v,R.b(.481,.821),R.b(.378,.911),R.pick([0x676b32,0x58632f,0x7f762f,0x4b662e]),R,l)
   if(l===2)tuft(q,u-.463,.137,v,.377,.568,0x7d8145,R)
  }
 }
}
function extra(w,insert){
 insert(-241.429,-303.354,benches,null,29)
 insert(-248.137,-275.119,approach,null,42)
 insert(-222.156,-363.34,margin,null,38)
}
export const fieldWalks={prepare,walls,extra}
