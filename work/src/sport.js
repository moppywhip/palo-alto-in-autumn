// Low pitch turf, grandstands, scoreboards and courts at Palo Alto High.
// Coordinate frames are fixed to the County roof mosaic. Distances for
// football markings, including the restraining stripes, use yards.
import {pi,TAU,cos,sin,abs,hypot,atan2,sqrt,rng,min,max,tint,round,ceil,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {Frame,unit,up,segment} from './mesh.js'
import {oval,radius,laneWidth,outside,straight,aroundTrack,lapLength} from './oval.js'
import {grandstands} from './grandstand.js'
export {sportHeight} from './grandstand.js'
import {ironArch} from './stadiumEntry.js'
import {apron} from './stadiumDrive.js'
import {concourse,border,dropoff} from './stadiumGrounds.js'
import {campus,schoolPoint,schoolRect,stadiumFrame} from './schoolFrame.js'
const line=0xe7e1c6,white=0xf7f4e8,marigold=0xe5bb52,night=0x193e32,
 bleacher=0xb5b6b1,metal=0x878781,rail=0x616660,pine=0x264e36,foam=0xd9cca8
const yard=.9144
const stamp=.157,glaze=.161
export const soccer=b=>campus(b).sub(95.918,20.201,-.0145)
export const field=stadiumFrame
const bball=b=>campus(b).sub(194.096,15.983,-.015)
const hardcourts=b=>campus(b).sub(261.666,18.687,-.016)
const court7=b=>campus(b).sub(211.333,45.025,-.015)
const pitch=(q,x,z,w,d,c=line,h=stamp)=>q.flat(x,h,z,w,d,c)
export function stroke(q,x,z,X,Z,w,c,y=stamp){
 const u=(x+X)*.5,v=(z+Z)*.5
 q.sub(u,v,atan2(Z-z,X-x)).flat(0,y,0,hypot(X-x,Z-z),w,c)
}
export function arc(q,x,z,rad,start,end,w,c,h=stamp,n=64){
 let at=(a,r)=>q.p(x+cos(a)*r,h,z+sin(a)*r)
 for(let j=0;j<n;j++){
  let a=start+(end-start)*j/n,b=start+(end-start)*(j+1)/n
  q.b.quad(at(a,rad-w*.5),at(b,rad-w*.5),at(b,rad+w*.5),at(a,rad+w*.5),c,0,up)
 }
}
function mark(q,w,d,c=line,wid=.103,h=stamp){
 for(let k of [-1,1]){
  pitch(q,0,k*d*.5,w+wid,wid,c,h)
  pitch(q,k*w*.5,0,wid,d,c,h)
 }
}
function emblem(){
 return pic('Palo Alto midfield',453,428,(c,w,h)=>{
  // Overlapping collegiate letters, stepped down and to the right.
  const letters=[
   [[21,17],[189,17],[239,66],[239,158],[193,204],[118,204],[118,241],[145,241],[145,287],[21,287],[21,241],[44,241],[44,65],[21,65]],
   [[189,366],[218,366],[272,189],[251,189],[251,141],[371,141],[371,189],[352,189],[405,366],[432,366],[432,414],[324,414],[324,366],[345,366],[335,331],[285,331],[274,366],[296,366],[296,414],[189,414]]
  ], inner=[[[118,68],[163,68],[174,80],[174,139],[162,151],[118,151]],[[310,223],[298,289],[322,289]]]
  for(let i of [0,1]){
   c.beginPath()
   for(let pts of [letters[i],inner[i]]){
    c.moveTo(...pts[0]);for(let j=1;j<pts.length;j++)c.lineTo(...pts[j]);c.closePath()
   }
   c.lineJoin='round'
   c.strokeStyle='#142e24';c.lineWidth=20;c.stroke()
   c.strokeStyle='#5d7a51';c.lineWidth=7;c.stroke()
   c.fillStyle='#f1ead9';c.fill('evenodd')
  }
 })
}
function floorWord(q,lab,x,z,w,d,col=white,outline=true){
 let u=pic('football '+lab,Math.max(64,Math.min(1048,round(72*w/d))),86,(c,W,H)=>{
  c.font='900 90px Serif';c.textAlign='center'
  const a=c.measureText(lab),h=a.actualBoundingBoxAscent+a.actualBoundingBoxDescent
  c.save();c.translate(W/2,H/2);c.scale(W*.945/a.width,H*.852/h)
  const y=(a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2
  if(outline){
   c.lineJoin='round';c.lineWidth=7;c.strokeStyle='#102a21';c.strokeText(lab,0,y)
  }
  c.fillStyle='#fff';c.fillText(lab,0,y);c.restore()
 })
 q.flat(x,glaze+.001,z,w,d,col,M.SIGN,u)
}
// The two straights extend beyond the curve. Short perpendicular
// marks are hurdle stations, relay exchanges and staggered starts.
function track(f,l){
 const a=straight,n=l?94:52
 for(let i=0;i<=8;i++){
  let r=radius+i*laneWidth,w=i?.049:.095
  for(let s of [-1,1]){
   const x0=s===1?-74.77:-57.246,x1=s===1?56.37:64.367
   pitch(f,(x0+x1)/2,r*s,x1-x0,w,line)
   let u=s===1?-.5*pi:.5*pi
   arc(f,a*s,0,r,u,u+pi,w,line,stamp,n)
   if(i===8)continue
   const center=r+laneWidth*.5,finish=s*41.926
   pitch(f,finish,s*center,.077,laneWidth,white)
   floorWord(f.sub(finish-s*1.387,s*center,s>0?-pi/2:pi/2),String(i+1),0,0,.63,.966,white,false)
   if(l){
    let offset=i?pi*(i*laneWidth-.1):0
    for(let length of [2*a-6.81+offset,2*a+offset*2-3.508]){
     const [x,z,rot]=aroundTrack(length,center),v=f.sub(x*s,z*s,rot+(s<0?pi:0))
     pitch(v,0,0,.063,laneWidth*.932,length<2*a+offset?white:0xe4b74b,glaze)
    }
    for(let j=0;j<10;j++){
     let x=s*(41.924-10.47-j*8.534)
     pitch(f,x,r*s+s*.048,.071,.242,0xf2d551,glaze)
     pitch(f,x-.915*s,(r+.977)*s,.113,.255,0x64a9ca,glaze)
    }
    for(let j=0;j<4;j++){
     const d=2*a-6.81+j*lapLength(center)*.25
     for(let k of [-1,1]){
      const [x,z,rot]=aroundTrack(d+10*k,center)
      const v=f.sub(x,z,rot),c=k>0?0xeac451:0x82adcb
      for(let m of [-1,1])stroke(v,0,.422*m,k*.496,0,.073,c,glaze)
     }
    }
   }
  }
 }
 // The high school wordmark is stencilled across the lanes at midfield.
 floorWord(f,'PALO ALTO',0,radius+laneWidth*3.18,7.223,1.023,0xeee7d9,false)
 floorWord(f,'VIKINGS',0,radius+laneWidth*5.13,6.007,1.105,0xeee7d9,false)
 const r=radius-.182
 for(let s of [-1,1]){
  let x0=s===1?-75.729:-58.841,x1=s===1?57.92:65.287
  f.box((x0+x1)*.5,.166,(outside+.07)*s,x1-x0,.064,.124,bleacher,M.CONCRETE)
  for(let j=0;j<67;j++){
   const a=(j-33)*1.38
   f.box(a,.156,s*r,1.36,.046,.173,0x9d9d95,M.METAL)
   if(l>1)for(let t of [-1,1])f.flat(a,.1814,s*r+t*.038,1.329,.013,0x424543)
  }
 }
}
function upright(q,l,g){
 if(g){g.post(q,0,2.184,.194);return}
 const gold=0xeed253
 q.pole(0,2.184,.108,2.322,.099,gold,M.METAL,.093,10)
 q.pipe([0,2.394,2.184],[0,3.243,-.036],.093,gold,M.METAL)
 q.pipe([-2.821,3.233,0],[2.821,3.233,0],.069,gold,M.METAL)
 for(let s of [-1,1]){
  q.pole(s*2.817,0,3.221,6.448,.063,gold,M.METAL,.049,l?8:5)
  if(l)q.front(2.813*s-.176,9.617,.013,.421,.139,0xff6414,M.FABRIC)
 }
 q.pole(0,2.184,.166,1.913,.204,night,M.VINYL,.203,12)
 if(l)for(let i=0;i<4;i++)sign(q,0,.523+i*.407,2.401,.248,.311,'YLAP'[i],white,'Sans',830,1)
}
function stadium(f,l,g=null){
 for(let s of [-1,1])upright(f.sub(60*yard*s,0,-s*pi/2),l,g)
 if(g)return
 track(f,l)
 let length=120*yard,width=(160/3)*yard
 mark(f,length,width,white,.151)
 for(let j=-10;j<=10;j++){
  let x=5*yard*j
  pitch(f,x,0,.102,width,white)
  for(let s of [-1,1]){
   if(j%2===0&&abs(j)!==10){
    let t=f.sub(x,s*16.496,s===1?0:pi)
    let num=50-abs(j)*5
    floorWord(t,String(num),0,0,3.099,2.047,white,false)
    if(j!==0){
     let a=Math.sign(s*j)
     t.b.tri(t.p(a*1.812,stamp,.056),t.p(a*2.276,stamp,.23),t.p(a*1.812,stamp,.386),white,0,up)
    }
   }
  }
  if(l||j%2===0)for(let k=1;k<5&&j<10;k++){
   let t=x+yard*k
   for(let s of [-1,1]){
    pitch(f,t,s*8.128,.099,.636,white)
    pitch(f,t,s*23.753,.099,.634,white)
   }
  }
 }
 for(let s of [-1,1]){
  let q=f.sub(s*55*yard,0,s<0?-pi/2:pi/2)
  floorWord(q,s<0?'PALO ALTO':'VIKINGS',0,0,42.36,6.118)
  for(let j=0;j<12;j++)pitch(f,s*(28+j*2.304),(j%2?1:-1)*26.347,1.33,.12,line)
 }
 f.flat(0,glaze+.0009,0,13.515,12.57,white,M.SIGN,emblem())
 arc(f,0,0,9.15,0,TAU,.101,0xc3ad64,glaze)
 mark(f,111.88,61.387,0xbeaa63,.092,glaze)
 for(let s of [-1,1]){
  let end=f.sub(s*55.94,0,s<0?-pi/2:pi/2)
  for(let [w,d] of [[40.32,16.5],[18.32,5.5]])for(let t of [-1,1]){
   pitch(end,t*w/2,d/2,.084,d,0xc3ac65,glaze)
   pitch(end,t*w/4,d,w/2,.086,0xc3ac65,glaze)
  }
  arc(end,0,11,9.15,.65,pi-.65,.082,0xc3ab65,glaze,32)
  for(let t of [-1,1]){
   pitch(f,s*18.292,t*27.138,36.584,.101,white)
   pitch(f,s*32.044,t*29.196,.106,4.141,white)
  }
 }
 pitch(f,0,0,.089,61.395,0xc0ab65,glaze)
}
export function soccerGoal(q,l,g){
 const r=3.658
 for(let s of [-1,1]){
  if(g){g.wall(...xz(q,s*r,0),...xz(q,s*r,1.848),.061);continue}
  q.pole(r*s,0,.124,2.521,.062,white,M.METAL,.061,10)
  q.pipe([r*s,2.634,0],[r*s,2.619,.716],.039,white,M.METAL)
  q.pipe([r*s,2.619,.716],[r*s,.216,1.852],.032,white,M.METAL)
  q.pipe([r*s,.199,0],[r*s,.194,1.873],.043,white,M.METAL)
 }
 if(g){g.wall(...xz(q,-r,1.841),...xz(q,r,1.841),.045);return}
 q.pipe([-r-.045,2.639,0],[r+.045,2.639,0],.061,white,M.METAL)
 q.pipe([-r,.208,1.859],[r,.208,1.859],.056,white,M.METAL)
 if(l){
  let x0=0xd1ccc2
  for(let j=0;j<56;j++){
   let u=r*(j/27.5-1)
   q.pipe([u,2.629,.009],[u,2.539,.766],.0063,x0,M.FABRIC,.006,3,false)
   q.pipe([u,2.539,.766],[u,.197,1.837],.006,x0,M.FABRIC,.006,3,false)
  }
  for(let j=0;j<21;j++){
   let t=(j+.5)/21,y=2.55-2.349*t,z=.766+t*1.071
   q.pipe([-r,y,z],[r,y,z],.006,x0,M.FABRIC,.006,3,false)
   for(let s of [-1,1])q.pipe([r*s,y,0],[r*s,y,z],.0055,x0,M.FABRIC,.005,3,false)
  }
 }
}
function soccerField(q,l,g=null){
 for(let s of [-1,1]){
  const t=q.sub(53.305*s,0,s>0?-pi/2:pi/2)
  soccerGoal(t,l,g)
  if(g)continue
  for(let k of [-1,1]){
   pitch(t,20.161*k,-8.225,.095,16.469,line)
   pitch(t,9.161*k,-2.777,.106,5.594,line)
   arc(t,k*29.117,0,.937,k<0?-pi/2:pi,k<0?0:pi*1.5,.092,line,stamp,9)
  }
  pitch(t,0,-16.484,40.433,.1,line)
  pitch(t,0,-5.506,18.351,.1,line)
  pitch(t,0,-10.982,.191,.191,line)
  arc(t,0,-11,9.135,-2.492,-.653,.094,line,stamp,26)
  arc(t,0,-4.344,14.69,-pi,0,.087,0xc88c61,glaze,52)
 }
 if(g)return
 mark(q,106.638,58.249,line,.101)
 arc(q,0,0,9.141,0,TAU,.104,line)
 pitch(q,0,0,.104,58.201,line)
 q.flat(0,glaze+.007,0,12.804,11.919,white,M.SIGN,emblem())
 for(let t of [-1,1]){
  pitch(q,0,28.284*t,103.215,.074,0xc78c60)
  pitch(q,0,t*19.36,92.11,.093,0xc78860)
  pitch(q,t*45.78,0,.126,38.844,0xd79963)
  for(let s of [-1,1])pitch(q,t*45.78,s*9.398,7.822,.077,0xd19468)
 }
}
export const xz=(q,x,z)=>{let [a,,b]=q.p(x,0,z);return [a,b]}

// Chain-link and the darker wind screens are separate runs. Gates
// are real breaks in both the screen and the collision line.
export function fenceRun(f,g,x,z,X,Z,H,l,cloth=false,color=rail,start=.144){
 let a=xz(f,x,z),b=xz(f,X,Z)
 if(g){g.wall(...a,...b,.045);return}
 let q=segment(f.b,...a,...b),n=ceil(q.len/3.304)
 for(let j=0;j<=n;j++){
  let x=(j/n-.5)*q.len
  q.pole(x,0,start,H,.037,color,M.METAL,.036,l?7:4)
  if(l)q.ball(x,H+start,0,.052,tint(color,1.104),M.METAL,.033,.053,6)
 }
 q.pipe([-q.len/2,H+start,0],[q.len/2,H+start,0],.032,color,M.METAL)
 if(l||cloth)q.front(0,start+.5*H-.046,0,q.len,H-.092,cloth?0x285045:color,cloth?M.FABRIC:M.FENCE,cloth?[0,0,q.len/2.22,H/2.28]:[64,0,64+q.len/2.22,(H-.092)/2.28])
 if(l)q.pipe([-q.len/2,start+.052,0],[q.len/2,start+.052,0],.016,color,M.METAL)
}
export function tennis(q,l,g){
 if(g){g.wall(...xz(q,-6.358,0),...xz(q,6.358,0),.028);return}
 q.flat(0,.151,0,11.083,23.873,0x526f7c,M.ROAD,[-4096,0,-4094.2,3.86])
 mark(q,10.977,23.774,white,.063,glaze)
 mark(q,8.229,12.802,white,.054,glaze)
 for(let s of [-1,1]){
  pitch(q,s*4.116,0,.054,23.761,white,glaze)
  q.pole(6.384*s,0,.137,1.135,.049,night,M.METAL)
  q.pipe([0,1.034,0],[6.38*s,1.244,0],.034,white,M.FABRIC,.032,5)
  q.b.quad(q.p(0,.217,0),q.p(6.386*s,.217,0),q.p(6.386*s,1.241,0),q.p(0,1.026,0),0x2f3635,M.FENCE,[0,0,1],[0,0,4,.59])
 }
 if(l)q.box(0,.61,0,.068,.87,.056,white,M.FABRIC)
 pitch(q,0,0,.071,12.8,white,glaze)
}
// The smaller courts use a lower rim on the same steel stanchion.
export function basket(q,l,g,drop=0){
 if(g){g.post(q,0,.985,.147);return}
 const edge=0x898a80,rim=0xc55222
 q.pole(0,.985,.136,3.334-drop,.094,edge,M.METAL,.092,9)
 if(drop)q=q.sub(0,0,0,-drop)
 q.pipe([0,3.427,.976],[0,3.522,-1.163],.073,edge,M.METAL)
 q.pipe([0,2.638,.983],[0,3.423,.083],.047,edge,M.METAL)
 for(let s of [-1,1])q.pipe([0,3.431,.514],[.638*s,3.597,-1.122],.04,edge,M.METAL)
 q.box(0,3.663,-1.173,1.822,1.122,.081,0xe8e5d6,M.METAL)
 let f=q.sub(0,-1.217,pi)
 for(let s of [-1,1]){
  f.box(.305*s,3.429,.011,.051,.494,.016,rim,M.PLA)
  f.box(0,3.426+s*.217,.011,.616,.051,.016,rim,M.PLA)
 }
 f.box(0,3.184,.086,.157,.093,.184,rim,M.METAL)
 let ring=(j,y=0,r=.229)=>[r*cos(j*TAU/20),3.199-y,.389+r*sin(j*TAU/20)]
 for(let j=0;j<20;j++){
  f.pipe(ring(j),ring(j+1),.016,rim,M.METAL,.016,5)
  if(l&&j%2===0)for(let s of [-1,1])f.pipe(ring(j),ring(j+s*2,.421,.143),.006,white,M.FABRIC,.006,3,false)
 }
}
function basketball(q,l,g){
 for(let s of [-1,1]){
  let f=q.sub(12.692*s,0,-s*pi/2)
  basket(f,l,g)
  if(g)continue
  for(let k of [-1,1]){
   pitch(f,1.83*k,-2.906,.074,5.819,line)
   pitch(f,6.061*k,-.822,.079,1.678,foam)
  }
  pitch(f,0,-5.812,3.751,.076,line)
  arc(f,0,-5.807,1.824,0,TAU,.078,line)
  arc(f,0,-1.648,6.062,-pi,0,.074,line)
  if(l)for(let j=0;j<4;j++)for(let k of [-1,1])pitch(f,1.979*k,-(1.982+j*.915),.302,.112,white)
 }
 if(g)return
 mark(q,25.384,14.546,line,.097)
 pitch(q,0,0,.094,14.531,white)
 arc(q,0,0,1.872,0,TAU,.083,line)
}
function courts(b,l,g=null){
 let q=hardcourts(b)
 for(let t of [-1,1]){
  for(let j of [-1,0,1])tennis(q.sub(j*15.326,17.736*t),l,g)
  for(let s of [-1,1]){
   fenceRun(q,g,25*s,0,s*25,t*34.944,3.591,l,true)
   fenceRun(q,g,25*s,t*34.936,1.34*s,t*34.936,3.593,l)
  }
  fenceRun(q,g,-24.946,1.261*t,24.946,1.26*t,3.633,l,true)
 }
 const j=court7(b).sub(0,0,pi/2)
 tennis(j,l,g)
 for(let t of [-1,1]){
  fenceRun(j,g,-8.481,16.1*t,8.481,16.1*t,3.281,l)
  for(let k of [-1,1])fenceRun(j,g,k*8.48,t*16.1,k*8.48,t*1.3,3.273,l)
 }
 let F=bball(b)
 for(let s of [-1,1])for(let t of [-1,1])basketball(F.sub(13.551*s,8.562*t),l,g)
 for(let s of [-1,1])fenceRun(F,g,28.733*s,-17.939,28.733*s,17.995,3.759,l)
}
const lights=[
 [-49.163,32.236],[.133,32.276],[47.651,32.107],[-41.357,-31.115],[40.177,-31.309],
 [56.316,-29.683],[56.332,24.216]
]
export function lightTower(q,l,h,d=5){
 let c=0x91938b
 q.pole(0,0,.106,.783,.318,0xa9a899,M.CONCRETE)
 q.pole(0,0,.832,h-.881,.182,c,M.METAL,.104,l?10:6)
 for(let i=0;i<2;i++){
  let y=h-.584*i
  q.box(0,y,0,d*.571,.112,.112,c,M.METAL)
  for(let j=0;j<d;j++){
   let x=(j-(d-1)/2)*.571
   q.pipe([x,y+.044,.082],[x,y-.069,.539],.178,0xbab9a6,M.METAL,.236,l?9:6)
   q.disk(x,y-.083,.542,.209,.204,0xeee9d9,M.METAL,10)
   if(l)q.disk(x,y-.077,.549,.162,.16,0xffeec9,73,11)
  }
 }
 if(l){
  q.pole(.023,-.136,.389,h-.448,.016,0x545950,M.METAL,.014,5)
  for(let j=0;j<h-2.1;j+=.397)q.box(0,j+2.14,-.16,.466,.02,.042,metal,M.METAL)
 }
}
function grid(q,l,g){
 for(let [x,z] of lights){
  if(g)g.post(q,x,z,.293)
  else lightTower(q.sub(x,z,atan2(x,-z)),l,17.7)
 }
 for(let s of [-1,1]){
  fenceRun(q,g,54.944*s,-30.839,54.944*s,30.619,4.173,l,false)
  fenceRun(q,g,-53.667,s*31.157,-31.168,s*31.157,2.432,l,false)
  fenceRun(q,g,-28.861,s*31.157,22.119,s*31.157,2.432,l,false)
  fenceRun(q,g,24.316,s*31.157,54.936,s*31.157,2.432,l,false)
 }
 for(let t of [-1,1])for(let k of [-1,0,1]){
  let x=16+t*6.387+k*2.117
  if(g){g.rect(q,x,34.716,2.141,2.937);continue}
  for(let j=0;j<4;j++){
   q.box(x,.467+.363*j,33.545+.697*j,2.113,.074,.391,bleacher,M.METAL)
   for(let s of [-1,1])q.pole(x+.863*s,33.545+.697*j,.143,.302+.363*j,.028,metal,M.METAL)
  }
 }
}
// Surveyed display panel sits in the corner between the curve and
// the high jump apron. Unlit seven-segment masks are visible in sun.
function marker(q,l,g){
 const face=0x325b48,black=0x182926,edge=0xe8e6d9
 for(let i of [-1,0,1]){
  if(g){g.rect(q,2.746*i,-.08,.389,.383);continue}
  q.box(i*2.746,2.306,-.082,.199,4.321,.236,0x555c56,M.METAL)
  q.box(i*2.746,.496,-.083,.379,.732,.42,0xc6bba8,M.CONCRETE)
 }
 if(g)return
 q.box(0,4.761,0,7.545,3.606,.28,0x244332,M.METAL)
 q.box(0,4.712,.106,7.478,3.447,.117,face,M.METAL)
 q.box(0,6.341,.162,7.652,.548,.043,edge,M.METAL)
 sign(q,0,6.348,.19,5.676,.444,'P A L Y   V I K I N G S',pine,'Sans',790,2)
 const clock=(x,y,n,width,h)=>{
  q.front(x,y,.175,width,h,black)
  if(!l)return
  const u=width/n
  for(let j=0;j<n;j++){
   const X=x+u*(j-(n-1)*.5),shade=0x433a2a
   for(let i of [-1,0,1])q.front(X,y+h*i*.382,.186,u*.567,.04,shade)
   for(let s of [-1,1])for(let i of [-1,1])q.front(X+s*u*.313,y+h*i*.191,.186,.039,h*.283,shade)
  }
 }
 for(let i of [-1,1]){
  sign(q,i*2.543,5.731,.183,1.843,.316,i<0?'VIKINGS':'GUEST',white,'Narrow',720,6)
  clock(i*2.543,4.872,2,1.363,1.074)
  clock(i*.581,5.32,2,1.058,.987)
  for(let y of [5.193,5.451])q.disk(0,y,.181,.034,.034,0x8b6b46)
 }
 sign(q,0,4.561,.182,1.256,.262,'QUARTER',white,'Narrow',750,4)
 for(let [x,t,n] of [[-2.878,'DOWN',1],[-1.552,'TO GO',2],[0,'BALL ON',2],[1.585,'QTR',1],[2.929,'T.O.L.',1]]){
  sign(q,x,4.019,.188,1.075,.221,t,white,'Narrow',740,5)
  clock(x,3.513,n,n*.364,.54)
 }
 for(let x=-3.586;x<3.705;x+=.896)q.box(x,4.761,-.164,.042,3.62,.061,0x6a7169,M.METAL)
}
// Keep the cleats, throwing surface, bleachers and landing heights in
// one datum while the scoreboard and entries use the scanned positions.
function home(f,l,g=null){
 grandstands(f,l,g)
 for(let [x,z,yaw,h] of [[-37.84,43.473,pi+.012,24.422],[33.637,43.437,pi-.022,24.132],
   [-37.106,-45.213,-.023,24.17],[33.536,-45.418,.023,24.268]]){
  const t=f.sub(x,z,yaw)
  if(g)g.post(t,0,0,.327)
  else lightTower(t,l,h,11)
 }
 for(let s of [-1,1])for(let t of [-1,1]){
  let q=f.sub(s*17.765,t*28.994,t>0?pi:0)
  if(g){g.rect(q,0,0,6.936,.584);continue}
  q.box(0,.621,.069,6.841,.092,.457,bleacher,M.METAL)
  q.box(0,.886,-.194,6.834,.369,.087,bleacher,M.METAL)
  for(let j=-3;j<=3;j++)q.box(j,.348,0,.079,.506,.314,metal,M.METAL)
 }
}
export function athletics(world,insert){
 const g=world.nav
 function part(gen,fn,r){
  const q=gen(null)
  fn(q,0,g)
  insert(q.x,q.z,(b,d,l)=>fn(gen(b),l),null,r)
 }
 const entrance=field(null).sub(-59.706,61.226)
 ironArch(field(null),0,g)
 insert(entrance.x,entrance.z,(b,d,l)=>ironArch(field(b),l),null,12)
 const court=field(null).sub(-82.165,47.278)
 concourse(field(null),0,g)
 insert(court.x,court.z,(b,d,l)=>concourse(field(b),l),null,51)
 apron(field(null),g)
 const drive=field(null).sub(-6,70)
 insert(drive.x,drive.z,(b,d,l)=>dropoff(field(b),l),null,120)
 part(field,(q,l,g)=>border(q,l,g,fenceRun),118)
 part(b=>field(b).sub(-86.038,18.178,-pi*.5),marker,6)
 part(oval,home,88)
 part(oval,stadium,99)
 part(soccer,grid,66)
 part(soccer,soccerField,66)
 courts(null,0,g)
 insert(...schoolPoint(234.186,18.513),(b,d,l)=>courts(b,l),null,81)
}

