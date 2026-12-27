// Four houses at 672-678 Webster turn around a common stair. The lower
// volume stops behind the overhanging timber gables on each street.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {skin,pair,border,landing} from './eastHomeParts.js'
import {boxDoor,slider,touchpad} from './eastHomeModern.js'
import {profile} from './carpentry.js'
import {downspout} from './woodwork.js'
import {bush,pots,tuft} from './garden.js'

const h=pi/2
const ivory=0xe8e5da,putty=0xbcb8a8,grey=0xa6a292,iron=0x3c3b38,pine=0xa06a42
const black=0x373431,shadow=0x62594b,bronze=0x655b48,white=0xf8f4e6
const cap=0x544e48,slate=0x605f5a,ash=0xa39378,soil=0x665143
const west=651.273,east=654.687,track=(east+west)*.5,span=east-west
const ramped=new WeakSet()
export function install678(data){
 let a=data.b.find(r=>r[0]===55808)
 if(!a)return
 // The 3DEP ground profile drops 1.9 m beneath the west end. Leave
 // the outer edge of the grass intact for the sloping curb cuts.
 data.s?.forEach(([k,p,...holes],i)=>{
  if(k!==0||holes.length||p.length!==16||p[0]!==608||p[1]!==228||p[4]!==674.17||p[3]!==277.45||data.cutwalk?.[i])return
  const far=261.896,near=273.728
  const right=p[14]+(near-p[15])*(p[12]-p[14])/(p[13]-p[15])
  data.cutwalk??={}
  data.cutwalk[i]=[
   [0,[608,near,...p.slice(2,14),right,near]],
   [0,[608,228,608,near,west,near,west,far,east,far,east,near,right,near,p[14],228]]
  ]
  ramped.add(a)
 })
}
function siding(q,l,w,t=6.184,b=3.481,peak=0){
 q.front(0,(b+t)*.5,.01,w,t-b,ivory,M.PLANK)
 q.box(0,b-.025,-.018,w+.068,.125,.194,tint(putty,.912),M.PLANK)
 if(!l)return
 const n=Math.round(w/(l===1?.394:.192))
 for(let i=1;i<n;i++){
  const s=i/n-.5,u=t+peak*(1-2*Math.abs(s)),x=w*s
  q.front(x,(u+b)*.5,.025,.016,u-b,0xa69a82)
  if(l===2)q.front(x+.012,(u+b)*.5,.031,.007,u-b,white)
 }
}
function window(q,l,x,y,w,height,bars=2,blinds=false){
 const p=q.sub(x,.023,0,y)
 q.box(x,y,.041,w+.246,height+.262,.064,black,M.PLANK,31)
 slider(p,l,0,0,.038,w,height,bars,0x635d52,0,0x6d7b77)
 if(!l)return
 if(blinds){
  for(let i=0;i<bars;i++){
   const u=(i+.5)/bars-.5
   p.front(u*w,0,.075,w/bars-.043,height-.057,0x978e75,M.BLINDS,[0,0,1,1])
   for(let s of pair)p.box((u+s/(2*bars))*w,0,.107,.043,height+.035,.136,bronze,M.PLANK,29)
  }
  if(l===2){
   for(let j=-.5*height+.074;j<height*.507;j+=.099)p.front(0,j,.092,w-.028,.016,0xd8d0b5)
  }
 }
 for(let s of pair){
  p.box(s*(w*.5+.081),0,.066,.075,height+.212,.132,iron,M.PLANK,29)
  p.box(0,s*(height*.5+.078),.063,w+.231,.084,.149,iron,M.PLANK,29)
 }
}
function gable(q,l,w,d,eave,tip){
 profile(q,[[-w*.5-.177,eave-.057],[0,tip],[w*.5+.177,eave-.057]],d,cap,ivory,iron,l,M.PLANK,M.ROOF,.272)
 siding(q,l,w,eave-.113,3.481,tip-eave)
 siding(q.sub(0,-d,pi),l,w,eave-.113,3.481,tip-eave)
 if(l)for(let s of pair){
  q.box(s*(w*.5-.014),5.028,.025,.082,3.032,.092,white,M.PLANK,29)
  q.beam([s*w*.511,eave-.133,.215],[0,tip-.081,.215],.093,.164,black,M.PLANK)
 }
}
function fence(q,l,w,height=1.812){
 const y=.799,n=Math.ceil(w/1.664),k=w/n
 q.box(0,y+height*.5-.224,0,w,height-.447,.119,pine,M.PLANK,31)
 for(let i=0;i<=n;i++)q.box(i*k-w*.5,y+height*.5,0,.102,height+.047,.136,0x805339,M.PLANK,31)
 for(let Y of [y+.061,y+height-.433,y+height])q.box(0,Y,.015,w+.116,.087,.172,0x71442e,M.PLANK)
 if(!l)return
 let m=Math.round(w/.125)
 for(let j=0;j<m;j++){
  let x=w*((j+.5)/m-.5)
  q.front(x,y+height*.5-.21,.066,.013,height-.412,shadow)
  q.box(x,y+height-.208,.015,.039,.386,.051,tint(ash,.813),M.PLANK,15)
 }
 for(let s of pair)q.box(0,y+height-.227+s*.063,-.019,w,.038,.029,0x734934,M.PLANK,15)
}
function chimney(q,l,y){
 const w=.877
 q.box(0,y-.661,0,w,1.952,.721,ivory,M.STUCCO,31)
 q.box(0,y+.381,0,w+.09,.166,.801,putty,M.METAL)
 if(l){
  q.pole(0,0,y+.438,.254,.203,black,M.METAL,.177,10)
  for(let j=0;j<3;j++)q.box(0,y+.502+j*.099,0,.546,.043,.548,slate,M.METAL)
 }
}
function ramp(f,l,has){
 const p=f.sub(track,0)
 const floor=has?-2.033:.079
 const points=has?[[261.762,floor],[263,-1.803],[269.996,-.579],[272.988,-.064],[273.786,.143]]:[[261.762,.144],[273.786,.143]]
 for(let j=1;j<points.length;j++){
  let [z,y]=points[j-1],[Z,Y]=points[j],w=span*.5+.05
  f.b.quad(p.p(-w,Y,Z),p.p(w,Y,Z),p.p(w,y,z),p.p(-w,y,z),0xb3ab9e,M.CONCRETE,null,null,[.95,.95,.63,.63])
 }
 p.flat(0,.145,273.972,span+.149,.43,0xb3ac9f,M.CONCRETE)
 for(let s of pair){
  const x=(span*.5+.011)*s
  p.box(x,(floor+.837)/2,267.817,.164,.837-floor,11.933,putty,M.STUCCO,31)
  p.box(x,.843,267.811,.21,.089,11.927,ivory,M.CONCRETE)
  if(l){
   for(let i=0;i<10;i++)p.box(x,1.144,262.172+i*1.247,.051,.579,.049,iron,M.METAL)
   p.box(x,1.409,267.777,.074,.068,11.418,black,M.METAL)
  }
 }
 p.box(0,(floor+.826)/2,261.859,span,.826-floor,.414,black,M.METAL,31)
 p.box(0,.611,262.304,span,.455,.91,putty,M.STUCCO)
 p.box(0,.653,262.791,span+.078,.465,.164,ivory,M.STUCCO)
 p.box(0,.857,273.237,span-.034,.076,.068,bronze,M.METAL)
 if(l){
  p.box(1.454,.562,273.165,.147,1.123,.244,iron,M.METAL)
  p.box(1.454,1.175,273.183,.247,.251,.224,shadow,M.METAL)
  for(let i=-4;i<=4;i++)p.box(i*.374,.858,273.28,.18,.067,.024,0xd5cebb)
  for(let x=-(span*.5-.167);x<span*.5;x+=.166)p.box(x,(floor+.364)/2,262.079,.061,.364-floor,.123,grey,M.METAL)
  for(let i=0;i<9;i++)p.flat(0,.15,273.812+i*.027,span-.102,.019,i%2?iron:shadow,M.METAL)
 }
}


function eastEntrance(q,l,address,signSide=-1){
 const door=q.sub(0,0,0,.775)
 boxDoor(door,l,0x5e5443,true)
 q.box(0,2.927,.143,1.41,.119,.332,black,M.METAL)
 q.box(signSide*.849,2.619,.054,.424,.201,.097,putty,M.STUCCO)
 sign(q,signSide*.849,2.619,.108,.386,.154,address,black,'Sans',541,1)
 q.box(-signSide*.829,2.169,.085,.172,.358,.181,iron,M.METAL)
 q.front(-signSide*.829,2.179,.182,.125,.26,0xffefce,M.GLOW)
 if(l){
  q.flat(0,.799,.549,.937,.52,0x765736,M.FABRIC)
  touchpad(q.sub(signSide*.704,0),l)
 }
}
export function webster678(b,r,l,nav){
 const f=new Frame(b)
 if(nav){
  nav.rect(f,track,267.824,span+.185,11.981,.028)
  nav.rect(f,664.408,272.214,18.867,2.466,.058)
  nav.rect(f,672.476,267.565,1.078,7.126,.052)
  nav.rect(f,673.245,260.758,1.684,2.051,.04)
  nav.rect(f,673.138,253.877,1.657,1.522,.041)
  nav.rect(f,663.755,244.958,18.777,2.953,.053)
  nav.rect(f,662.759,258.739,4.525,7.613,.056)
  return
 }
 // West, north, south and east roofs resolve as four intersecting
 // ridges. All upper floors project proud of the paved lower courts.
 const P=(x,z,X,Z,y,t,c,m)=>skin(f,(x+X)/2,(z+Z)/2,X-x,Z-z,y,t,c,m)
 P(650.976,243.677,673.213,261.719,.093,.79,putty,M.STUCCO)
 P(654.762,261.427,673.359,273.485,.093,.789,putty,M.STUCCO)
 P(651.207,261.341,654.741,269.279,.418,.796,grey,M.STUCCO)
 P(655.236,250.296,671.744,256.833,.775,3.519,putty,M.STUCCO)
 P(655.174,256.711,660.839,260.143,.791,3.49,putty,M.STUCCO)
 P(655.223,261.915,665.661,268.475,.779,3.451,putty,M.STUCCO)
 P(665.332,258.194,672.128,268.445,.775,3.487,putty,M.STUCCO)
 P(652.242,247.864,660.392,260.281,3.398,6.205,ivory,M.STUCCO)
 P(660.298,248.121,671.781,256.862,3.413,6.276,ivory,M.STUCCO)
 P(652.764,261.849,667.626,270.104,3.386,6.384,ivory,M.STUCCO)
 P(663.651,258.077,672.168,270.756,3.391,6.491,ivory,M.STUCCO)
 P(660.125,256.128,664.657,262.367,.782,3.689,grey,M.STUCCO)
 f.flat(662.431,3.693,259.477,4.464,6.049,0xcccbc7,M.METAL)
 const G=f.sub(667.911,270.772),east=f.sub(672.184,264.42,-h),rear=f.sub(656.317,260.319)
 const north=f.sub(671.797,252.469,-h),south=f.sub(652.728,265.967,h)
 gable(G,l,8.51,12.721,6.491,7.873)
 gable(rear,l,8.154,12.474,6.211,7.507)
 gable(north,l,8.716,15.501,6.351,7.764)
 gable(south,l,8.306,15.184,6.344,7.788)
 siding(east,l,12.702,6.463)
 siding(f.sub(658.206,270.123),l,10.889,6.327)
 siding(f.sub(665.994,248.114,pi),l,11.646,6.251)
 siding(f.sub(652.234,254.102,h),l,12.445,6.163)
 // Dark horizontal clerestories on the inside of each projecting
 // gable. At the street a wider frame encloses horizontal blinds.
 window(G,l,-2.616,5.438,1.247,.558)
 window(G,l,1.609,5.091,2.482,1.426,2,true)
 window(east,l,-2.942,5.042,2.042,1.407,2,true)
 window(east,l,1.073,5.041,1.824,1.417,2,true)
 window(east,l,4.865,5.515,.947,.592)
 window(north,l,1.428,4.932,2.243,1.36,2,true)
 window(north,l,-2.317,5.377,1.427,.553)
 for(let q of [rear,south]){
  window(q,l,1.754,4.806,1.832,1.333,2,true)
  window(q,l,-2.11,5.038,1.471,.96)
 }
 const S=f.sub(658.123,270.129)
 for(let s of pair){
  window(S,l,s*2.817,4.974,1.963,1.273,2,true)
  window(rear.sub(0,-12.501,pi),l,s*1.846,4.925,1.892,1.318)
  window(f.sub(652.23,254.124,h),l,s*3.063,4.959,2.047,1.346,2,true)
  window(f.sub(666.132,248.113,pi),l,s*3.085,4.933,1.996,1.152)
 }
 for(let x of [658.191,662.536,668.57])window(f.sub(x,268.498),l,0,2.041,2.382,2.303)
 const main=f.sub(672.162,263.795,-h)
 eastEntrance(main.sub(2.839,0),l,'678')
 window(main,l,-.178,2.194,1.532,1.176,2,true)
 window(main,l,-3.167,2.241,1.486,1.309)
 const second=f.sub(671.77,253.567,-h)
 eastEntrance(second,l,'672',-1)
 window(second,l,2.148,2.326,1.762,1.216,2,true)
 for(let z of [250.474,257.767,264.376,267.188])window(f.sub(655.154,z,h),l,0,2.301,1.582,1.296,2)
 f.box(672.435,.558,260.843,.711,.463,1.652,putty,M.STUCCO,31)
 landing(f.sub(672.674,260.851,-h),l,1.414,1.332,.792,4,0xb4ab9c)
 landing(f.sub(672.717,253.593,-h),l,1.374,1.315,.791,4,0xb8ad9c)
 const walkway=f.sub(673.844,257.359,-h)
 walkway.flat(0,.141,0,16.666,1.057,0xb3a99d,M.AGGREGATE)
 walkway.flat(0,.142,-.673,2.84,.985,0xa79b8b,M.AGGREGATE)
 for(let u of [258.292,262.684])downspout(f.sub(672.178,u,-h),0,.066,6.236,putty,l,.214)
 for(let x of [655.118,663.302])downspout(f.sub(x,270.121),0,.11,6.194,ivory,l,.269)
 for(let [x,z] of [[658.649,249.707],[670.434,254.162],[666.927,269.071],[653.864,263.417]])chimney(f.sub(x,z),l,7.796)
 // The street-facing patio has a narrow, open strip of wood lattice.
 fence(f.sub(663.351,273.244),l,16.854,1.774)
 fence(f.sub(671.75,271.664,-h),l,3.217,1.778)
 fence(f.sub(655.023,271.427,h),l,3.617,1.749)
 fence(f.sub(660.872,244.094,pi),l,18.815,1.677)
 ramp(f,l,ramped.has(r))
 for(let [x,z,w,d,height,c] of [[658.673,272.49,6.544,1.64,2.034,0x526d3b],[666.664,272.419,5.098,1.406,2.821,0x506936],[670.967,272.571,3.292,1.647,2.333,0x61783f]]){
  border(f.sub(x,z),l,w,d,height,c,0,x*9)
 }
 const walk=f.sub(673.041,0,-h)
 for(let [z,w] of [[251.235,2.603],[255.639,1.404],[262.768,1.347],[266.483,4.313],[271.411,3.348]]){
  const side=walk.sub(-z,0)
  if(z>262){
   side.box(0,.423,-.023,w,.658,.956,putty,M.STUCCO,31)
   side.box(0,.767,-.018,w+.011,.084,.991,ivory,M.STUCCO,31)
   if(l){
    const R=rng(z)
    for(let i=-w*.5+.394;i<=w*.5;i+=.776)bush(side,i,.776,.043,.574,.956+R()*.492,0x597540,R,l)
    for(let i=-w*.5+.301;i<=w*.5;i+=.556)bush(side,i,.736,.234,.322,.537,0x6f7a31,R,l,0xe6cd9d)
   }
  }else border(side,l,w,.824,1.162,0x4a6236,0,z,true)
 }
 if(l){
  const R=rng(678)
  for(let j=0;j<9;j++)bush(f,655.517+j*1.737,.14,273.283+R()*.31,.526,.882+R()*.481,0x58763f,R,l)
  for(let j=0;j<7;j++)tuft(f,673.44,.151,263.167+j*1.218,.492,.524,0x6f8742,R)
  pots(f.sub(671.737,262.153,-h),0,.438,R,l,.83,0xe9945b,.797)
 }
}

