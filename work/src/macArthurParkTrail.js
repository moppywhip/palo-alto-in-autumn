// The existing asphalt trail between the back of Mitchell, the transfer
// island and the path junction at Quarry. This is the pre-extension
// layout, traced through the ground returns below the overlapping crowns.
import {Frame} from './mesh.js'
import {entrancePaint} from './caminoGreenway.js'
import {M,pi,rng,hypot,mix} from './palette.js'
import {bush,tuft} from './garden.js'
import {curve,cut,rev,inset,surf,paint} from './macArthurPaving.js'
const approach=curve([-273.514,-202.063],[-273.725,-211.166],[-274.516,-213.104],[-283.258,-218.426],12)
export const parkTrail=[
 ...approach,[-293.154,-225.199],[-302.076,-230.923],[-313.264,-237.892],
 ...curve([-316.883,-240.385],[-322.587,-244.116],[-324.891,-248.177],[-324.014,-254.223],12),
 [-322.486,-265.539],[-321.918,-269.362],[-320.556,-278.71],[-319.236,-287.531],
 ...curve([-318.29,-293.303],[-317.13,-298.239],[-314.534,-299.921],[-314.917,-305.088],9),
 // The trail bends around the third light standard and continues
 // between the foul pole and the line of utility poles.
 ...curve([-315.32,-309.08],[-315.802,-314.529],[-317.076,-316.114],[-316.604,-320.828],8),
 [-316.081,-326.061],[-316.084,-331.415],[-315.991,-339.995],
 [-315.492,-346.327],[-315.261,-350.952],[-314.922,-356.225],[-314.286,-364.583],
 [-313.498,-369.822],[-312.509,-376.061],[-311.266,-381.192],[-309.887,-386.36],
 [-308.611,-391.858],[-308.027,-399.809],[-307.62,-403.216],
 ...curve([-307.13,-405.136],[-306.279,-407.815],[-303.921,-410.182],[-303.866,-413.55],8),
 [-304.003,-419.971],[-304.908,-434.976],[-305.263,-442.564],[-305.671,-447.317]
]
// A transverse sidewalk leads from the bend to the bleachers and press box.
export const parkGate=[[-304.097,-413.261],[-298.114,-413.387],[-259.571,-414.265],[-241.009,-414.722],[-235.784,-414.896]]
export const parkApron=[[-318.01,-434.124],[-293.021,-434.922],[-291.803,-420.716],[-319.182,-420.188]]
const parkApronBars=17
function wide([,z],i){
 if(z< -434)return i===parkTrail.length-1?1.53:2.367
 if(i===0)return 1.936
 if(i<6)return 1.818-.095*i
 if(i<11)return 1.326
 return i>38?1.488:1.259
}
const side=s=>inset(parkTrail,(p,i)=>s*wide(p,i)+(s>0&&i>=24&&i<=32?.464:0)).map(([x,z],i)=>i?[x,z]:[-273.514+1.936*s,-202.063])
const parkEdges=[side(-1),side(1)]
// The northern tie-in includes the rounded approach beyond the survey
// station, so the full width of the trail stays on hardscape.
for(const edge of parkEdges){
 const [x,z]=edge.at(-1)
 edge.push([x-.109,z-1.272])
}
export const parkPaving=[...parkEdges[0],...rev(parkEdges[1])]
const branch=[
 ...curve([-314.531,-198.701],[-315.512,-206.794],[-317.011,-227.705],[-311.923,-231.551],14),
 [-307.039,-234.075]
]
const depotLink=[[-274.751,-212.326],[-270.346,-212.331],[-269.839,-212.369]]
const elCamino=[
 [-327.036,-235.16],[-321.82,-235.248],
 ...curve([-319.202,-235.375],[-316.585,-235.93],[-314.315,-237.571],[-313.109,-237.71],7)
]
const crossing=[
 [-323.183,-267.188],[-325.811,-267.967],[-325.671,-269.689],
 [-321.302,-270.089],[-318.542,-270.027],[-319.089,-267.831]
]
const catchment=[
 [-306.904,-234.088],[-311.158,-236.874],[-317.455,-235.388],
 [-318.889,-233.848],[-314.666,-230.855]
]
const joinWalk=(p,d)=>[...inset(p,-d*.5),...rev(inset(p,d*.5))]
const nudge={
 '-315.5,-236':[-316.504,-231.618],'-326,-264.9':[-326.347,-264.221],
 '-317,-299':[-312.733,-296.168],'-317.25,-289.25':[-315.639,-288.588]
}
export function quarryPaving(data){
 // Keep the bike route in front of the existing bench. Its original
 // point lands half inside the lane once the asphalt has a width.
 for(let t of data.features.bench)if(t[0]===-319.2&&t[1]===-276.5)t[0]=-317.431
 surf(data,5,joinWalk(branch,2.182))
 surf(data,5,joinWalk(elCamino,2.734))
 surf(data,2,joinWalk(depotLink,2.061))
 surf(data,2,crossing)
 surf(data,2,catchment)
 // Small trees beside the existing path are below the canopy sampler.
 for(let [x,z,k,h,r,c]of [
  [-307.82,-350.013,0,3.802,1.911,.117],[-305.11,-355.27,5,4.502,1.836,.139],
  [-307.567,-362.31,1,3.846,1.813,.121],[-303.08,-280.64,0,3.71,1.437,.098]
 ])data.t.push([x,z,k,h,r,c,3,0,[k,0,0,0,0,0,0],''])
 for(const t of data.t){
  const p=nudge[t[0]+','+t[1]]
  if(p)[t[0],t[1]]=p
 }
}
const masts=[
 // Mast center, height, crossarm angle and arm count.
 [-276.092,-115.649,17.398,-.172,3],
 [-285.397,-182.934,16.592,-.301,3],
 [-307.49,-250.2,19.404,-.673,3],
 // The lane and the sidewalk close together at this mast. Keep the
 // footing between the two travelled surfaces.
 [-317.104,-309.45,17.897,-.703,3],
 [-307.87,-366.51,17.811,-.811,3],
 [-299.349,-227.189,11.203,-.29,2],
 [-301.77,-234.536,11.834,-.682,2]
]
const oak=0x705441,iron=0x4a4b47,wire=0x343639,glass=0x537572
function mast(b,[x,z,h,a,n],l){
 const f=new Frame(b,x,z,a)
 f.pole(0,0,.059,h,.212,oak,M.BARK,.115,l?10:6)
 f.pole(0,0,h+.041,.051,.116,iron,M.METAL,.117,8)
 f.pole(0,0,.067,.167,.23,0x70685c,M.CONCRETE,.221,9)
 if(l>1){
  f.box(0,1.882,.212,.11,.182,.016,0x5b5143,M.METAL)
  f.front(0,1.886,.223,.073,.144,0xd19744)
  for(let i=0;i<4;i++)f.front(0,1.851+i*.026,.226,.041,.011,0x392e1e)
  f.pole(.188,-.079,.173,h-3.381,.019,0x80786b,M.METAL,.018,5)
  for(let y of [1.27,3.57,7.31])f.pole(0,0,y,.038,.214-y*.004,iron,M.METAL,.21-y*.004,9)
 }
 for(let k=0;k<n;k++){
  const Y=h-.244-k*1.774,W=k===n-1?1.441:1.213
  f.box(0,Y,-.178,2*W,.167,.154,oak,M.PLANK)
  for(let d of [-1,1]){
   f.beam([.066*d,Y-.618,-.146],[.811*d,Y-.071,-.173],.051,.04,iron,M.METAL)
   f.pole(W*.83*d,-.178,Y+.074,.171,.042,iron,M.METAL,.033,5)
   if(l)for(let j=0;j<4;j++)f.pole(W*.83*d,-.178,Y+.119+j*.042,.043,.086,glass,M.METAL,.042,7)
  }
  f.pole(0,0,Y-.328,.044,.157,iron,M.METAL,.155,6)
 }
 if(l&&n===3&&z> -216){
  f.box(.163,h-4.987,-.216,.916,.079,.252,iron,M.METAL)
  f.pole(.448,-.219,h-4.986,.849,.237,0x89918b,M.METAL,.235,12)
  f.pole(.448,-.219,h-4.142,.055,.256,0x99a4a1,M.METAL,.256,12)
  f.pipe([.449,h-4.056,-.236],[.729,h-3.091,-.133],.022,wire,M.METAL,.021,5)
 }
}
function span(b,j,l){
 const frame=([x,z,h,a,n],k,d)=>new Frame(b,x,z,a).p(d*(k===n-1?1.441:1.213)*.83,h+.052-k*1.774,-.178)
 const one=masts[j],two=masts[j+1],N=l?11:5
 for(let k=0;k<Math.min(one[4],two[4]);k++){
  if(!l&&k>0)continue
  for(let d of [-1,1]){
   let a=frame(one,k,d),c=frame(two,k,d),prev=a
   const sag=hypot(c[0]-a[0],c[2]-a[2])*(k===1?.022:.0167)
   for(let i=1;i<=N;i++){
    const u=i/N,p=a.map((q,axis)=>mix(q,c[axis],u)-(axis===1?4*u*(1-u)*sag:0))
    b.tube(prev,p,.009,.009,wire,M.METAL,4,false)
    prev=p
   }
  }
 }
}
function shoulders(b,[left,right],l){
 const f=new Frame(b),R=rng(28012)
 paint(b,left,0x927e5f,.098,.129,M.SOIL)
 paint(b,right,0x94845f,.095,.129,M.SOIL)
 if(!l||left[0][1]< -300)return
 for(const s of [-1,1]){
  const grass=inset(parkTrail,(p,i)=>s*(wide(p,i)+.503))
  for(let i=1;i<grass.length;i++){
   const a=grass[i-1],c=grass[i],n=Math.ceil(hypot(c[0]-a[0],c[1]-a[1])/.789)
   for(let j=0;j<n;j++){
    let [x,z]=cut(a,c,(j+R())/n)
    if(z< -263||z> -218||x< -306&&z> -241||s<0&&x< -324.11)continue
    if(R()<.229)bush(f,x,.089,z,R.b(.228,.491),R.b(.223,.538),R.pick([0x717835,0x526b33,0x6f8641]),R,l)
    else if(l>1)tuft(f,x,.099,z,R.b(.223,.426),R.b(.182,.568),R.pick([0x8b8135,0x887839,0x9e9754]),R)
   }
  }
 }
 for(let [x,z,a]of [[-318.46,-234.583,pi/2],[-322.402,-268.624,.099]]){
  const q=f.sub(x,z,a)
  for(let s of [-1,1])q.flat(.771*s,.143,0,.021,1.866,0x9d947d,M.MATTE)
 }
}
function trailCrossing(b,_,l){
 entrancePaint(b,_,l)
 const R=rng(239721),f=new Frame(b,-304.474,-427.257,-.06)
 // Short bars point along the driveway. Break in the middle is the
 // worn strip kept clear by bikes crossing between the two fields.
 for(const s of [-1,1])for(let i=0;i<parkApronBars;i++)
  f.flat(.997*s,.138,(i-8)*.816,1.503,.322,l?R.pick([0xdcd8c6,0xe7e2cb,0xd8d4c3]):0xe0dcc8,M.WHITELINE)
 for(const s of [-1,1]){
  f.flat(s*1.879,.137,0,.085,13.962,0xe2dfc8,M.WHITELINE)
  if(s>0)f.flat(0,.139,8.946,.101,1.922,0xeab34b,M.WHITELINE)
  f.flat(0,.14,s*7.689,2.833,.263,0xe4dfcb,M.WHITELINE)
 }
 if(!l)return
 for(const s of [-1,1]){
  const q=f.sub(s*(s<0?1.269:.692),s*9.721,s<0?pi:0)
  q.flat(0,.138,.006,.092,1.79,0xe2dfc8,M.WHITELINE)
  for(let side of [-1,1]){
   const wing=q.sub(.165*side,-.578,-side*.502)
   wing.flat(0,.138,-.033,.104,.716,0xe2dfc8,M.WHITELINE)
  }
 }
}
export function quarryApproach(world,insert){
 const first=parkTrail.findIndex(p=>p[1]< -325)
 insert(-303.623,-264.257,shoulders,parkEdges.map(a=>a.slice(0,first+1)),72)
 insert(-310.041,-387.13,shoulders,parkEdges.map(a=>a.slice(first)),64)
 insert(-304.47,-427.25,trailCrossing,null,13)
 for(let [i,m]of masts.entries()){
  const [x,z]=m
  insert(x,z,mast,m,4)
  world.nav.disc(x,z,.211)
  if(i+1<masts.length&&i!==4){
   const [X,Z]=masts[i+1]
   insert((x+X)/2,(z+Z)/2,span,i,hypot(x-X,z-Z)*.5+4)
  }
 }
}
