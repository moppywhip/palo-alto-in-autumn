// West of the tracks the loop is a single continuous pair of lanes.
// Three survey lines allow both the lane and the sidewalk to vary in
// width independently through the two hairpins. North ends join the
// sidewalks, stripe, and asphalt edges in macArthurDrive.js.
import {M,pi,mix,abs,rng,hypot,min,max,ceil,atan2,sin,cos} from './palette.js'
import {T,Frame,segment} from './mesh.js'
import {buildPatch,ribbon,position,between,wall} from './pathPaving.js'
import {loopCrossing} from './palmJunction.js'
import {subwayWest,platformY} from './stationPlan.js'
import {curve,join,cut,inset,curb,paint,slabJoints,zebra,warning,pavementWord,arrow,grate,asphalt,walk,paintY,top,fire,concrete,yellow,cream,steel} from './macArthurPaving.js'
import {lightStandard} from './subway.js'
import {sign,textFit,pic} from './atlas.js'
import {tuft,bush,greens} from './garden.js'

const label='University Circle',road=0x6c6966,sand=0xc6bcab
const arc=(paths,n=10)=>{
 let a=[paths[0]]
 for(let i=1;i<paths.length;i+=3)a=join(a,curve(...paths.slice(i-1,i+3),n))
 return a
}
const inside=arc([
 [-250.63,-28],[-247.28,-24.825],[-246.72,-21.387],[-246.593,-14.038],
 [-246.523,-10.924],[-246.282,-7.64],[-246.231,.079],
 [-246.187,8.544],[-246.72,13.77],[-249.088,17.536],
 [-251.97,21.783],[-258.13,23.423],[-269.486,27.153],
 [-277.981,29.933],[-286.479,32.804],[-299.855,31.937],
 [-312.596,31.218],[-321.458,26.161],[-323.034,20.281],
 [-323.979,16.852],[-324.134,14.793],[-322.971,12.174]
])
const center=arc([
 [-245.7,-28],[-242.06,-24.661],[-241.737,-19.612],[-241.396,-14.957],
 [-241.118,-11.097],[-240.782,-5.569],[-240.931,.123],
 [-241.183,7.442],[-241.822,15.602],[-245.83,19.861],
 [-249.415,24.347],[-257.91,28.169],[-268.238,31.376],
 [-277.418,34.345],[-289.453,39.122],[-300.949,38.556],
 [-313.193,37.768],[-325.315,30.294],[-328.033,23.182],
 [-329.799,19.711],[-330.549,16.074],[-330.891,12.872]
])
const outside=arc([
 [-238.8,-28],[-235.577,-25.076],[-235.669,-18.24],[-235.611,-14.354],
 [-235.522,-8.822],[-235.214,-4.128],[-235.322,.273],
 [-235.514,9.881],[-236.856,18.933],[-240.804,23.433],
 [-245.214,29.152],[-255.191,33.857],[-266.176,38.519],
 [-275.422,42.682],[-288.447,47.047],[-301.464,45.939],
 [-315.713,44.696],[-330.255,35.833],[-332.613,28.169],
 [-334.538,23.283],[-336.114,18.324],[-336.154,14.369]
])
// Keep the three measured mouths tangent and the turned curb continuous
// above the shared portal. The outer walk spreads to fill the apron at
// the station, staying open to the drop-off lane south of the ramp.
const innerWalk=inset(inside,2.177)
innerWalk[0]=[-253.819,-28]
for(let i=1;i<innerWalk.length;i++){
 if(abs(innerWalk[i][1])<15)innerWalk[i][0]=max(subwayWest+.03,innerWalk[i][0])
}
const outerWalk=inset(outside,-2.961)
for(let i=0;i<outerWalk.length;i++){
 const p=outerWalk[i]
 if(i<=30)p[0]=min(-235,p[0])
}
outerWalk[0]=[-235,-28]
const westIn=arc([[-315.73,-28],[-319.336,-24.188],[-319.922,-17.047],[-316.203,-12.781],[-314.133,-10.399],[-309.923,-9.563],[-303,-10.54]])
const westOut=arc([[-326.9,-28],[-330.71,-22.732],[-331.008,-18.578],[-331.22,-14.294],[-331.414,-11.699],[-332.582,-10.522],[-336.688,-10.213]])
const westLine=arc([[-322.07,-28],[-324.651,-24.501],[-325.38,-19.479],[-324.29,-14.958],[-323.469,-11.2],[-322.541,-8.851],[-324.15,-5.406]])
const westInnerWalk=inset(westIn,-2.064)
const westOuterWalk=inset(westOut,2.11)
westInnerWalk[0]=[-313.46,-28];westOuterWalk[0]=[-328.9,-28]
function piece(a,b,c,d,h,m,c1,k,skin=2){
 const v=ribbon(a,b,c,d,h,h,label,c1,m,k,{upper:true,circle:true,skin})
 return v
}
function fill(A,B,h,c,m,k,skin=2){
 for(let i=1;i<A.length;i++)piece(A[i-1],B[i-1],B[i],A[i],h,m,c,k,skin)
}
const roadbed=(A,B)=>fill(A,B,asphalt,road,M.ROAD,23,1)
// The far returns continue over the public sidewalk polygon.
const sidewalk=(A,B)=>fill(A,B,walk-.003,sand,M.CONCRETE,10)
roadbed(inside,center)
roadbed(center,outside)
sidewalk(inside,innerWalk)
sidewalk(outerWalk,outside)
roadbed(westOut.slice(0,11),westIn.slice(0,11))
sidewalk(westIn,westInnerWalk)
sidewalk(westOut,westOuterWalk)
// At the stop line on both sides the approaches meet flat asphalt.
// Triangulate the full returns to keep every vertex at the curb cut.
function junction(points,y,c,m,k,skin){
 const v=points.map(([x,z])=>new T.Vector2(x,z))
 // The loop is 12 cm higher than University. Finish the slope before
 // reaching the railway. Clip each triangle so the transition uses the
 // same pair of planes as the tyres regardless of diagonals.
 const lip=-309.823
 for(const tri of T.ShapeUtils.triangulateShape(v,[])){
  for(const s of [-1,1]){
   const ring=[]
   for(let i=0;i<3;i++){
    const a=points[tri[i]],d=points[tri[(i+1)%3]]
    if((a[0]-lip)*s>=0)ring.push(position(a,circleY(a[0])))
    if((a[0]-lip)*(d[0]-lip)<0)ring.push(position(between(a,d,(lip-a[0])/(d[0]-a[0])),y))
   }
   if(ring.length>=3)buildPatch(ring,label,c,m,k,{upper:true,skin,circle:true})
  }
 }
}
export function circleY(x){return mix(asphalt,.003,min(1,max(0,(x+309.823)/6.823)))}
const leftReturn=arc([inside.at(-1),[-320.593,10.748],[-309.387,10.419],[-303,10.54]])
const rightReturn=arc([outside.at(-1),[-336.749,11.387],[-340.107,12.162],[-344,13.137]])
const northCorner=arc([westOut.at(-1),[-339.683,-9.691],[-341.461,-7.968],[-344,-6.77]])
junction([...westIn.slice(10),...leftReturn.slice().reverse(),...rightReturn,...northCorner.slice().reverse(),...westOut.slice(10,20).reverse()],asphalt,road,M.ROAD,23,1)
sidewalk(northCorner,inset(northCorner,2.121))
sidewalk(leftReturn,inset(leftReturn,2.16))
// Use shared boundaries along each curb segment on the inside of the
// triangular sidewalk. Retain the cedar bed on the side of the lot.
const rearPath=arc([[-235,15],[-235.984,23.431],[-237.475,31.976],[-237.086,43.97],[-237.027,49.67],[-236.946,54.96],[-235,55.311]])
sidewalk(rearPath,rearPath.map(([,z])=>[-235,z]))
// Set the handoff from the raised platform to the parking court on a
// gentle continuous ramp. At its head the sidewalk widens for cyclists.
const verge=-235.006,edge=-234.622,trail=-231.788
for(let [z,Z,u,v] of [[55.262,57.936,.455,.455],[57.936,60.555,.455,.311],[60.555,64.442,.311,.168]]){
 ribbon([edge,z],[trail,z],[trail,Z],[edge,Z],u,v,'Station parking exit',0xc1b7a6,M.CONCRETE,10,{upper:true,circle:true})
 buildPatch([[edge,u,z],[edge,v,Z],[verge,.144,Z],[verge,.144,z]],'Station parking exit',0xb3a892,M.STONE,13,{upper:true,circle:true})
}
export const circleAxis=[...center].reverse()
export const circleTail=westLine


// A bus shelter is not present on the east turnout. The narrow stop
// flags are set immediately behind the concrete lip of each loading zone.
export function margueriteStop(b,[x,z,a,name,lines,base=walk],l){
 const f=new Frame(b,x,z,a,base-walk),oval=name==='Campus Oval'
 f.pole(0,0,walk,1.967,.034,0xa7a8a6,M.METAL)
 f.pole(0,0,walk,.126,.083,0x78796e,M.METAL)
 f.box(0,2.632,0,.574,1.107,.055,0xb9b7af,M.METAL)
 const uv=pic('marguerite-stop-'+name,220,413,(c,w,h)=>{
  c.fillStyle='#f7f5e9';c.fillRect(0,0,w,h)
  c.fillStyle='#881e26';c.fillRect(0,0,w,144)
  textFit(c,'Stanford',110,31,189,44,'Serif',550,'#fff')
  textFit(c,'MARGUERITE',110,91,188,36,'Sans',760,'#fff')
  textFit(c,'SHUTTLE',110,123,141,21,'Sans',740,'#fff',6)
  const str=oval?['CAMPUS','OVAL']:name==='Caltrain Platform'?['CALTRAIN','PLATFORM']:['PLATFORM',name.slice(9).toUpperCase()]
  for(let j=0;j<2;j++)textFit(c,str[j],110,169+j*34,193,33,'Sans',630,'#302d2c')
  for(let j=0;j<lines.length;j++){
   const t=110+66*(j-(lines.length-1)*.5)
   c.fillStyle=['#981b26','#b31822','#458449'][j]
   c.beginPath();c.arc(t,275,31,0,2*pi);c.fill()
   textFit(c,lines[j],t,275,45,46,'Sans',670,'#fff')
  }
  textFit(c,oval?'TO CALTRAIN':'UNIVERSITY CIRCLE',110,348,190,20,'Sans',640,'#742127',2)
  textFit(c,oval?'University Circle':'Palo Alto Transit Center',110,384,192,18,'Sans',630,'#3f3c39')
 })
 for(let s of [0,pi])f.sub(0,0,s).front(0,2.632,.032,.559,1.101,cream,M.SIGN,uv)
 f.box(0,1.462,0,.381,.634,.092,0x484a4d,M.METAL)
 for(let s of [0,pi])f.sub(0,0,s).front(0,1.462,.051,.347,.595,cream,M.SIGN,pic(name==='Platform South'||oval?'line-p-card-'+name:'shuttle-times',146,232,(c,w,h)=>{
  c.fillStyle='#e8e3d8';c.fillRect(0,0,w,h)
  textFit(c,'MARGUERITE',73,16,130,17,'Sans',740,'#852331')
  if(name==='Platform South'||oval){
   textFit(c,'LINE P',73,39,110,18,'Sans',820,'#313735',2)
   textFit(c,oval?'To Caltrain':'To Campus Oval',73,57,133,13,'Sans',630,'#7b1e29')
   const list=oval?['6:40','7:07','7:23','7:38','7:53','8:08','8:23','8:38','8:53','9:08','9:23']:
    ['6:31','6:49','7:05','7:20','7:35','7:50','8:05','8:20','8:35','8:50','9:05']
   textFit(c,'Morning service',73,83,113,13,'Sans',700,'#313735')
   for(let i=0;i<list.length;i++)textFit(c,list[i],42+i%2*62,103+18*Math.floor(i/2),55,14,'Sans',550,'#35342e')
   textFit(c,'Free shuttle',73,217,103,12,'Sans',650,'#7d2130')
   return
  }
  for(let i=0;i<14;i++){
   c.fillStyle=i%5?'#6c6d65':'#9d2727'
   c.fillRect(9,35+i*13,i%5?23:125,i%5?5:9)
   if(i%5)for(let j=0;j<4;j++)c.fillRect(46+22*j,35+i*13,14,4)
  }
 }))
 if(l)for(let y of [2.27,3.079])f.disk(0,y,.035,.01,.01,steel,M.METAL,6)
}
const busSigns=[
 [-235.433,-20.644,.146,'Caltrain Platform',['X','Y']],
 [-252.282,32.955,.962,'Platform East',['MC']],
 [-278.338,44.512,1.221,'Platform South',['P']]
]
const standards=[[-247.027,-14.082,.04],[-247.684,12.584,-.119],[-267.022,26.052,-.266],[-307.462,30.322,.468],[-317.62,-18.837,.042]]
function loopPaint(b,v,l){
 for(let points of [inside,westIn,westOut,northCorner,leftReturn,rightReturn])curb(b,points,concrete,.174,top,-.011)
 curb(b,outside,concrete,.179)
 paint(b,center.slice(0,66),yellow,.132)
 paint(b,westLine.slice(0,12),yellow,.132)
 for(let row of [inset(inside,-.4).slice(0,62),inset(outside,.401).slice(0,61)])paint(b,row,cream,.084)
 slabJoints(b,inside,1.996)
 slabJoints(b,westIn,-1.821)
 slabJoints(b,westOut,1.824)
 for(let [x,z,a]of [[-238.25,-9.3,0],[-243.1,4.56,pi],[-323.8,-22,pi]]){
  arrow(new Frame(b,x,z,a))
 }
 for(let [x,z,a]of [[-238.583,-19.087,.06],[-270.358,36.286,1.143]]){
  const q=new Frame(b,x,z,a)
  pavementWord(q,'BUS',2.063,1.817)
  pavementWord(q.sub(0,2.872),'STOP',2.207,1.864)
 }
 paint(b,[[-236.973,-23.456],[-240.449,-23.057]],0xdbb246,.183)
 for(let [x,z,a]of [[-236.311,-14.542,.017],[-235.871,5.25,-.06],[-246.632,28.952,-.841],[-265.215,37.736,-.281],[-281.316,44.125,-.312]])grate(new Frame(b,x,z,a),l)
 zebra(b,...loopCrossing,19)
 paint(b,[[-330.841,-13.172],[-324.136,-14.368]],cream,.298)
 for(let [x,z,a]of [[-317.12,-13.865,1.41],[-336.589,-10.572,1.406]]){
  const q=new Frame(b,x,z,a);warning(q,l,1.792,.698)
  if(l)q.pole(0,.695,walk,.114,.166,0x787870,M.STONE)
 }
}
function lighting(b,[x,z,a],l){
 lightStandard(new Frame(b,x,z,a),0,0,.121,l,6.082)
}
export function stationCircle(world,insert){
 insert(-291,9,loopPaint,null,74)
 for(const [x,z,a]of standards){
  insert(x,z,lighting,[x,z,a],9)
  world.nav.disc(x,z,.231,1);world.light.add(x,z,9.221,.687)
 }
 for(const e of busSigns){
  const [x,z]=e;insert(x,z,margueriteStop,e,4)
  world.nav.disc(x,z,.073,1)
 }
}
