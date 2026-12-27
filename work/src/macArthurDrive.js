// The north arc of University Circle flows into the two carriageways
// of Mitchell Lane. The station frontage is fitted to the actual raised
// depot floor in depot.js; all other edges here follow the ground returns.
import {poleLight,stop,curbNotice,wayfinding,signboard} from './macArthurStreet.js'
import {bush,tuft,greens} from './garden.js'
import {Frame,segment,up} from './mesh.js'
import {M,pi,abs,sin,cos,atan2,hypot,max,min,clamp,tint,rng} from './palette.js'
import {box,band,curve,cut,arc,inset,rev,join,surf,curb,paint,zebra,
 slabJoints,warning,pavementWord,arrow,grate,
 asphalt,walk,paintY,top,fire,concrete,yellow,cream,steel} from './macArthurPaving.js'

export const courtMouth=[[-267.482,-51.061],[-266.796,-59.806]]
export const lotMouth=[[-264.283,-105.671],[-263.846,-114.42],[-263.613,-118.537],[-263.181,-126.821]]
export const busEnd=[-242.563,-126.821]
const outerStart=[-326.9,-28],innerEnd=[-250.63,-28]
const outer=join(
 curve(outerStart,[-320.452,-37.863],[-308.073,-40.426],[-293.734,-40.537],21),
 curve([-293.734,-40.537],[-278.57,-40.64],[-267.715,-39.381],[-267.369,-42.195],16))
const inner=join(
 curve([-315.73,-28],[-308.174,-31.151],[-297.721,-31.571],[-288.771,-31.351],15),
 curve([-288.771,-31.351],[-270.777,-30.892],[-260.868,-31.347],innerEnd,19))
const eastern=curve([-238.8,-28],[-243.358,-32.092],[-248.387,-35.313],[-248.699,-41.207],14)
const dividing=join(
 curve([-322.07,-28],[-316.5,-34.956],[-300.462,-36.476],[-291.252,-36.479],21),
 curve([-291.252,-36.479],[-276.718,-36.522],[-269.613,-35.481],[-263.516,-34.348],15))
const bend=curve([-245.7,-28],[-248.681,-30.762],[-251.671,-31.541],[-254.483,-32.087],9)
const westA=[outer.at(-1),...curve([-267.116,-43.381],[-266.974,-44.965],[-266.485,-50.064],courtMouth[0])]
const westB=join(
 curve(courtMouth[1],[-265.867,-61.121],[-266.245,-71.502],[-265.744,-77.41]),
 curve([-265.744,-77.41],[-265.404,-87.38],[-265.629,-94.268],[-264.85,-98.579]))
westB.push([-264.335,-101.274],[-264.069,-104.641],lotMouth[0])
const westC=curve(lotMouth[1],[-263.208,-115.922],[-263.246,-117.498],lotMouth[2],5)
const west=[...outer,...westA.slice(1),...westB,...westC,lotMouth[3]]
const eastA=join(eastern,curve(eastern.at(-1),[-248.811,-45.739],[-249.435,-49.544],[-249.594,-53.068]))
const eastB=join(
 curve(eastA.at(-1),[-249.994,-66.839],[-249.821,-80.437],[-250.045,-93.808],16),
 curve([-250.045,-93.808],[-250.127,-98.756],[-250.039,-107.015],[-249.854,-113.438]))
eastB.push([-249.821,-117.839],[-249.703,-121.098],[-249.546,-122.187])
const eastC=curve(eastB.at(-1),[-249.237,-123.72],[-246.196,-124.929],busEnd,10)
const east=join(join(eastA,eastB),eastC)
// The island narrows north of the crosswalk and spreads around the grove.
const medianA=[
 ...arc(-257.003,-45.801,.718,.791,0,pi,10),
 [-257.987,-52.682],[-258.234,-61.921],[-259.05,-66.683],[-259.219,-72.521],
 [-258.898,-78.897],[-258.447,-85.363],[-258.437,-90.678],[-259.196,-95.729],
 ...curve([-259.712,-97.232],[-259.818,-97.982],[-259.25,-98.38],[-257.349,-98.467],7),
 [-255.351,-98.252],[-254.824,-97.723],[-254.784,-95.653],
 [-255.408,-90.391],[-255.452,-85.781],[-255.403,-77.81],[-255.291,-70.544],
 [-255.66,-61.201],[-256.022,-53.142]
]
const medianB=[
 ...curve([-258.828,-101.624],[-258.167,-103.912],[-257.618,-107.134],[-256.986,-110.988],7),
 [-256.188,-118.431],[-255.521,-124.139],[-255.134,-124.826],[-254.551,-125.029],
 [-252.791,-125.282],[-251.995,-124.961],[-251.765,-124.162],[-252.149,-120.619],
 [-253.041,-111.623],[-253.68,-105.429],[-254.24,-101.748],
 ...curve([-254.529,-101.164],[-255.173,-100.858],[-257.231,-101.01],[-258.419,-101.233],6)
]
const onArc=(p,w,a,b)=>{
 const q=inset(p,w);q[0]=a;q[q.length-1]=b;return p.concat(rev(q))
}
const outerWalk=onArc(outer,-1.97,[-328.9,-28],[-269.249,-43.054])
const innerWalk=onArc(inner,1.594,[-313.46,-28],[-253.819,-28])
const lowZ=-53.068,highZ=-122.187,westX=-248.799,stationX=-235
const forecourt=[
 ...eastA,[stationX,lowZ],[stationX,-28]
]
const rampWest=[...eastB,[westX,highZ],[westX,lowZ]]
const terminalPath=[...eastC,[stationX,-126.821],[stationX,highZ]]
const vergeA=[...westA,[-269.361,-51.186],[-268.998,-46.323],[-269.151,-43.056],[-269.249,-43.054]]
const vergeB=[...westB,[-266.249,-105.726],[-266.881,-98.597],[-267.339,-91.535],[-267.659,-80.033],[-267.997,-71.563],[-268.261,-63.022],[-268.558,-59.749]]
const vergeC=[...westC,[-265.595,-118.511],[-265.943,-114.58]]
export function laneSurvey(data){
 surf(data,6,[...west,...rev(east),...rev(inner)],medianA,medianB)
 surf(data,2,outerWalk)
 surf(data,2,innerWalk)
 surf(data,2,forecourt)
 surf(data,2,rampWest)
 surf(data,2,terminalPath)
 for(let w of [vergeA,vergeB,vergeC])surf(data,2,w)
 surf(data,18,medianA)
 surf(data,18,medianB)
}
function xAt(p,z){
 for(let i=1;i<p.length;i++)if(p[i][1]<=z){
  return cut(p[i-1],p[i],clamp((z-p[i-1][1])/(p[i][1]-p[i-1][1])))[0]
 }
 return p.at(-1)[0]
}
export function stationHeight(x,z){
 if(z> -49.074||z< -126.181||x>stationX||x< -250.21)return null
 const west=westX-x
 if(west>0&&z<=lowZ&&z>=highZ){
  const span=westX-xAt(eastB,z)
  if(west<=span)return .455-.316*clamp(west/span)
 }
 if(z>lowZ||z<highZ){
  const north=z<highZ,edge=north?eastC:eastA.slice(eastern.length-1)
  const stop=north?highZ:lowZ,v=clamp(1-abs(stop-z)/3.994)
  const u=(x-xAt(edge,z))/(westX-xAt(edge,stop))
  return u>=0?walk+.316*min(v,u):null
 }
 if(west>0)return null
 return null
}
function aprons(b,l){
 // Three independent surfaces avoid a sudden .32 m step or a false
 // curb across either end of the station. The body is the depot slab.
 const joint=0x958b77,base=0xc7bbaa
 for(let [stop,s]of [[lowZ,1],[highZ,-1]]){
  const path=s>0?eastA.slice(eastern.length-1):eastC
  const span=westX-xAt(path,stop),Z=stop+s*3.994
  const at=t=>{
   const z=stop+s*t*3.994,x=xAt(path,z),X=x+span*(1-t)
   return [[x,walk,z],[X,.455-t*.316,z],[stationX,.455-t*.316,z]]
  }
  let a=at(0)
  for(let j=1;j<=12;j++){
   const t=j/12,c=at(t)
   if(j===12)b.tri(a[0],c[0],a[1],base,M.CONCRETE,up)
   else b.quad(a[0],c[0],c[1],a[1],base,M.CONCRETE,up)
   b.quad(a[1],c[1],c[2],a[2],base,M.CONCRETE,up)
   a=c
  }
  if(l)for(let x=westX+1.973;x<stationX;x+=2.08){
   if(s<0&&x< -243.431)continue
   b.quad([x-.009,walk+.003,Z],[x+.009,walk+.003,Z],[x+.009,.458,stop],[x-.009,.458,stop],joint,M.MATTE,up)
  }
 }
 for(let i=1;i<eastB.length;i++){
  let [x,z]=eastB[i-1],[X,Z]=eastB[i]
  b.quad([x,walk,z],[westX,.455,z],[westX,.455,Z],[X,walk,Z],base,M.CONCRETE,up)
  if(l)b.quad([x,.142,z],[westX,.458,z],[westX,.458,z-.021],[x,.142,z-.021],joint,M.MATTE,up)
 }
 const f=new Frame(b,0,0)
 f.box(-248.228,.281,(lowZ+highZ)/2,1.142,.348,lowZ-highZ,base,M.CONCRETE)
 f.box(-241.334,.282,-122.079,12.668,.346,.216,base,M.CONCRETE)
 if(l){
  for(let z=lowZ-2;z>highZ;z-=2.816)f.flat(-248.234,.458,z,1.126,.018,joint)
  for(let z of [-75.462,-87.092,-99.073,-113.267])f.flat(-248.647,.46,z,.184,2.526,0xcaa167,M.CONCRETE)
 }
}




const streetFurniture=[
 [stop,-267.391,-44.175,3.1,walk,true],[stop,-248.268,-39.921,.18,walk],
 [stop,-269.93,-30.382,-pi*.5,.139],
 [poleLight,-316.348,-37.835,-.27,.139],[poleLight,-272.378,-42.305,.174,.139],
 [poleLight,-257.598,-57.584,pi*.5,.148],[poleLight,-256.821,-88.345,-pi*.5,.148],
 [poleLight,-253.909,-119.345,.38,.148],[poleLight,-244.036,-35.369,-.664,.139],
 [curbNotice,-248.198,-49.088,.146,.142,true],[curbNotice,-267.216,-63.013,.321,.139],
 [curbNotice,-266.367,-87.237,.273,.139],[wayfinding,-255.264,-107.327,-.075,.148]
]
function circle(b,_,l){
 // Red paint stops at each dropped kerb. The broad band around the
 // inside of the loop leaves the portal approach clear.
 curb(b,outer,fire,.176,([x])=>x> -296.194&&x< -291.511?.153:top)
 curb(b,inner,concrete)
 curb(b,eastern,fire,.178,([x,z])=>z< -39.878?.145:top)
 curb(b,westA,fire,.169,([x,z])=>z> -44.011?.143:top)
 for(let path of [dividing,bend]){
  for(let r of [-.093,.093])paint(b,inset(path,r),yellow,.084,.129)
 }
 zebra(b,[-267.214,-42.176],[-248.731,-41.013],3.031,16)
 warning(new Frame(b,-267.8,-42.125,pi*.5+.062),l,2.198)
 warning(new Frame(b,-248.184,-40.975,-pi*.5+.062),l,2.191)
 const west=new Frame(b,-263.483,-47.241,pi+.062)
 pavementWord(west,'STOP',2.324,2.212)
 west.flat(0,paintY,-3.084,6.339,.372,cream,M.WHITELINE)
 const east=new Frame(b,-252.89,-46.574,.061)
 pavementWord(east,'STOP',2.312,2.221)
 east.flat(0,paintY,2.803,6.718,.363,cream,M.WHITELINE)
 arrow(new Frame(b,-264.102,-52.191,pi+.033),1)
 arrow(new Frame(b,-260.608,-51.343,pi+.034))
 arrow(new Frame(b,-254.08,-53.673,.037))
 arrow(new Frame(b,-250.985,-53.538,.037))
 for(let f of [new Frame(b,-262.633,-49.396,.041),new Frame(b,-252.499,-49.661,.035)]){
  for(let j=0;j<4;j++)f.flat(0,paintY,-j*3.771,.094,2.004,cream,M.WHITELINE)
 }
 if(!l)return
 slabJoints(b,outer,-1.953,2.279)
 slabJoints(b,inner,1.551,1.884)
 slabJoints(b,eastern,1.874,1.947)
 for(let [x,z,a]of [[-307.503,-39.433,-.128],[-253.288,-28.779,.238],[-265.99,-48.343,1.611]]){
  grate(new Frame(b,x,z,a),l)
 }
}
function depotEdge(b,_,l){
 curb(b,eastA.slice(eastern.length-1),fire,.18,([x,z])=>z< -43.726?top:.149)
 curb(b,eastB,fire,.184,([x,z])=>z>=-96.374||z< -102.114?top:.149)
 curb(b,eastC,concrete,.173,([x,z])=>z< -123.784?.151:top)
 for(let w of [westB,westC])curb(b,w,concrete)
 for(let m of [medianA,medianB])curb(b,m,concrete,.174,.264,.105,false)
 if(l)for(let w of [westA,westB,westC])slabJoints(b,w,-1.712,2.022)
 aprons(b,l)
 // The middle crossing is shorter and has just a pair of white bars.
 for(let z of [-97.232,-100.345])paint(b,[[-259.542,z-.554],[-250.104,z+.459]],cream,.183)
 for(let i=0;i<4;i++)new Frame(b,-252.793,-62.965-i*7.713,-.02).flat(0,paintY,0,.092,3.411,cream,M.WHITELINE)
 if(l){
  for(let [x,z]of [[-259.85,-68.114],[-250.208,-95.886],[-263.191,-119.505]]){
   grate(new Frame(b,x,z,1.598),l)
  }
 }
}
function medians(b,_,l){
 const q=new Frame(b,0,0),R=rng(126818)
 // The older median has groundcover between the trunks, while the new
 // concrete head and tail have a finer gravel and clipped shrubs.
 for(let [a,z,X,Z,w,h,count]of [
  [-257.096,-47.813,-257.558,-59.711,.452,.571,15],
  [-257.478,-63.054,-257.101,-85.116,.656,.614,25],
  [-256.901,-85.163,-257.991,-97.012,.771,.634,11],
  [-256.171,-102.157,-254.226,-121.35,.824,.552,22]
 ]){
  for(let j=0;j<count;j++){
   let [x,u]=cut([a,z],[X,Z],j/count)
   const hue=R.pick([0x596446,0x768348,0x837745,0x4b673e,0x645631,0x2c4e36])
   bush(q,x+R.b(-.31,.31)*w,.166,u+R.b(-.171,.172),w*R.b(.53,.87),h*R.b(.52,1.568),hue,R,l,0)
   if(l&&R()<.7)tuft(q,x+R.b(-.592,.59)*w,.17,u,.34,.32,0x877130,R,l)
  }
 }
}
export function laneGrounds(world,insert){
 signboard(world,insert,streetFurniture)
 insert(-284,-40,circle,null,48)
 insert(-255,-87,depotEdge,null,47)
 insert(-257,-85,medians,null,42)
}



