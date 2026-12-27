// Florence at University. Distances along the north storefront are from
// the NW property corner in city sheet A-0.4. The 353 and 355 roof lines
// differ by nearly two floors at the sidewalk.
import {Frame} from './mesh.js'
import {pi,TAU,sin,cos,sqrt,abs,min,max,hypot,round,M,clamp,rng,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {reveal,pane,archBand,course,iron,silver,bronze,paper} from './millwork.js'
import {glazing,entry,glass,tracklights,room} from './display.js'
import {hoop} from './props.js'
import {bush} from './garden.js'

const sand=0xc3ad99,cast=0xe4ddd0,basalt=0x534f4c,ironwork=0x334140,glassDoor=0x969b99
const wood=0x8c6957,black=0x272729,bronzeDoor=0x584c45,gold=0xccaa70
const h=12.341,w=18.974,depth=33.85,ax=263.72,az=-11.43
const fore=b=>new Frame(b,ax,az)
const side=b=>new Frame(b,ax,az-depth,pi/2)

// Scroll arms and tapered hexagonal lanterns. The suspended version is
// repeated below the vault, without the backplate and shepherd's crook.
function lantern(f,x,y,z,l,pendant=false){
 if(!l)return
 const q=f.sub(x,z,0,y)
 if(!pendant){
  q.box(0,-.024,-.284,.139,.432,.045,ironwork,M.METAL)
  q.beam([0,-.043,-.244],[0,.361,-.128],.039,.043,ironwork,M.METAL)
  let p=a=>[0,.389+.119*sin(a),-.021+.157*cos(a)]
  for(let j=0;j<11;j++)q.pipe(p(pi-j*.393),p(pi-(j+1)*.393),.014,ironwork,M.METAL,.014,5)
  q.pipe([0,.362,-.124],[0,.282,.011],.021,ironwork,M.METAL)
 }
 const n=6
 q.pole(0,0,-.207,.358,.095,0xf6d99f,M.GLOW,.161,n)
 q.pole(0,0,.151,.112,.201,ironwork,M.METAL,.04,n)
 q.pole(0,0,.257,.084,.035,ironwork,M.METAL,.024,n)
 q.pole(0,0,-.256,.062,.028,ironwork,M.METAL,.113,n)
 if(l!==2)return
 for(let j=0;j<6;j++){
  let a=j*TAU/n
  q.pipe([.098*cos(a),-.201,.098*sin(a)],[.169*cos(a),.173,.169*sin(a)],.013,ironwork,M.METAL,.014,5)
 }
 for(let s of [-1,1])q.pole(0,0,.144*s,.018,s>0?.182:.122,ironwork,M.METAL,s>0?.182:.122,6)
}
// Custom shallow segmental arch. Model the complete soffit. Butt the stone
// spring mouldings into the heavy charcoal base instead of painting them on.
function arcade(f,x,w,top,rise,d,edge,l){
 const r=w/2,trim=.345,n=l?36:9
 const point=(i,k,z)=>{
  let u=i*2/n-1
  return f.p(x+u*(r+k),top+rise*(1-u*u)+k,z)
 }
 for(let i=0;i<n;i++){
  f.b.quad(point(i,0,.035),point(i+1,0,.035),point(i+1,trim,.035),point(i,trim,.035),cast,M.STUCCO)
  f.b.quad(point(i,trim,.035),point(i+1,trim,.035),point(i+1,trim,-.002),point(i,trim,-.002),cast,M.STONE)
  f.b.quad(point(i,trim,0),point(i+1,trim,0),f.p(x+(2*(i+1)/n-1)*(r+trim),edge,0),f.p(x+(2*i/n-1)*(r+trim),edge,0),sand,M.SPLITFACE)
  f.b.quad(point(i+1,0,.035),point(i,0,.035),point(i,0,-d),point(i+1,0,-d),basalt,M.STUCCO,null,null,.694)
  f.b.quad(f.p(x+(2*i/n-1)*r,top-.03,-d),f.p(x+(2*(i+1)/n-1)*r,top-.03,-d),point(i+1,0,-d),point(i,0,-d),0x675d52,M.STUCCO,null,null,.692)
 }
 for(let s of [-1,1]){
  f.b.tri(f.p(x+s*r,top,.035),f.p(x+s*(r+trim),top,.035),f.p(x+s*(r+trim),top+trim,.035),cast,M.STUCCO,[-f.v,0,f.u])
  f.box(x+s*(r+trim/2),top/2,-.073,trim,top,.216,cast,M.STUCCO)
  const j=f.sub(x+s*r,-d/2,s*pi/2)
  j.front(0,top*.5,0,d+.006,top,basalt,M.STONE)
 }
 let v=f.sub(x,-d)
 v.flat(0,.159,.5*d,w,d,0x938f8b,M.SLATE)
 return v
}
function plinth(f,a,b,y=1.243){
 const x=(a+b)*.5,d=b-a
 f.box(x,.411,-.052,d,.822,.168,basalt,M.STONE)
 f.box(x,(.822+y)*.5,-.048,d+.01,y-.822,.18,cast,M.STUCCO)
}
function templeWall(f,n,l){
 f.box(n/2,h-.337,-.156,n,.674,.312,sand,M.SPLITFACE)
 f.box(n/2,h-.107,-.095,n+.051,.289,.34,cast,M.STONE)
 f.box(n/2,h+.056,-.138,n+.091,.057,.446,silver,M.METAL)
 if(!l)return
 for(let j=0;j<n/1.226-1;j++)f.front(1.226*(j+.703),h-.104,.077,.014,.28,0x847462,M.STONE)
}
function grille(f,x,y,d,l){
 const q=f.sub(x,d)
 q.box(0,y/2,-.041,2.015,y,.061,black,M.METAL)
 if(!l)return
 q.front(0,y/2,0,1.95,y,0x30343c,M.GLASS)
 for(let j=0;j<=9;j++)q.box((j-4.5)*.213,y/2,.031,.026,y,.043,silver,M.METAL)
 if(l===2)for(let j=0;j<9;j++)for(let k=0;k<3;k++)for(let s of [-1,1]){
  let i=j-4,t=k*.793+.215
  q.beam([i*.213-.105,t+(s===1?.688:0),.04],[i*.213+.105,t+(s===1?0:.688),.04],.014,.016,iron,M.METAL)
 }
}
function university(f,l){
 let x=11.328,r=4.561,d=2.014
 f.front(w/2,8.241,0,w,7.901,sand,M.SPLITFACE)
 f.front(3.211,2.153,0,6.422,4.306,sand,M.SPLITFACE)
 f.front((16.234+w)*.5,2.153,0,w-16.234,4.306,sand,M.SPLITFACE)
 plinth(f,0,6.476)
 plinth(f,16.196,w)
 const v=arcade(f,x,2*r,2.844,.702,d,4.3,l)
 v.front(0,2.755,-.012,9.122,.209,0x8d8177,M.STUCCO)
 glazing(v,.119,5.302,.168,2.672,5,glassDoor,l,0,0,.062,.575)
 for(let j=1;j<5;j++)v.box(.119,.167+j*.5,.024,5.32,.077,.098,glassDoor,M.METAL)
 for(let s of [-1,1]){
  const u=s<0?-3.583:3.667,width=s<0?2.083:1.821
  entry(v,u,0,width,2.696,glassDoor,l,s===1?'353':'',true,2.396,.167,true)
  v.box(u,.264,.065,width,.183,.014,silver,M.METAL)
  // Retractable metal grille across each return.
  grille(v.sub(s*(r-.073),1.015,s*pi/2),0,2.731,0,l)
  let k=s*2.46
  v.pole(k,.817,3.019,.263,.016,black,M.METAL)
  lantern(v,k,2.691,.814,l,true)
 }
 v.box(-2.474,1.426,-.039,.16,2.631,.186,cast,M.METAL)
 v.box(2.79,1.426,-.039,.131,2.631,.177,cast,M.METAL)
 sign(v,0,3.021,.049,.748,.33,'353',gold,'Fraunces',568,4)
 for(let a of [1.902,4.819,17.683])lantern(f,a,3.224,.318,l)
 templeWall(f,w,l)
}


// The stone panel to the left of the recessed lodge door, in gold leaf.
function tablet(f,l){
 let goldLeaf=0xeec679
 const mark=pic("florence lodge tablet",135,166,g=>{
  g.fillStyle="#fff"
  g.lineCap="round";g.strokeStyle="#fff";g.lineWidth=6
  for(let s of [-1,1]){
   g.beginPath();g.moveTo(67,106);g.lineTo(67+48*s,58);g.stroke()
   g.beginPath();g.moveTo(67,15);g.lineTo(67+40*s,94);g.stroke()
  }
  g.beginPath();g.arc(67,15,10,0,TAU);g.fill()
  textFit(g,'G',67,61,19,23,'Fraunces',600)
  textFit(g,'1925',68,139,88,31,'Fraunces',461,'#fff',10)
 })
 f.box(0,1.788,-.038,1.496,3.605,.109,0x805b51,M.STONE)
 if(!l)return
 f.front(0,1.266,.033,.391,.482,goldLeaf,M.SIGN,mark)
 for(let j=0;j<6;j++)f.front(0,.356+j*.592,.021,1.486,.011,0xb3907a)
 for(let x of [-.39,.391])f.front(x,1.803,.025,.008,3.59,0x5a3f38)
 f.box(0,.221,.264,1.391,.291,.468,0xafa693,M.LIMESTONE)
 f.box(0,.384,.263,1.36,.066,.522,cast,M.STONE)
 let R=rng(461)
 f.flat(0,.422,.265,1.306,.411,0x593e2c,M.SOIL)
 for(let j=0;j<9;j++){
  let x=-.583+.144*j,z=R.b(.135,.353),h=R.b(.258,.451)
  bush(f,x,.412,z,.211,h,R.pick([0x56632d,0x728c46,0x3e602f]),R,l,R.pick([0xffb46d,0xd64c38,0xffece0]))
 }
}
function florence(f,l){
 templeWall(f,depth,l)
 let v=arcade(f,7.469,8.474,2.543,.752,1.36,3.94,l)
 f.front(1.4435,1.97,0,2.887,3.94,sand,M.SPLITFACE)
 f.front(1.448,1.629,.009,1.876,.989,cast,M.STUCCO)
 pane(f,1.448,1.68,1.39,1.966,3,black,M.GLASS,l,.019)
 plinth(f,0,2.89)
 // Glazed doors at 461, the recessed lodge office, the dark stone planter.
 entry(v,2.816,0,1.713,2.712,bronzeDoor,l,'461',true,2.422,.176,false,.202)
 v.box(3.918,1.34,-.092,.656,2.68,.183,basalt,M.STONE)
 v.box(3.064,2.763,-.077,2.286,.355,.169,basalt,M.STONE)
 entry(v,-3.031,0,1.762,2.609,bronzeDoor,l,'',true,2.317,.178)
 entry(v,-1.201,0,1.811,2.579,bronzeDoor,l,'',true,2.316,.178)
 v.box(-4.002,1.277,-.076,.35,2.608,.167,basalt,M.STONE)
 v.box(-1.983,2.742,-.041,4.127,.432,.118,basalt,M.STONE)
 v.box(-.099,1.383,-.062,.401,2.765,.169,bronzeDoor,M.STONE)
 v.box(.924,1.534,.688,1.773,3.162,1.322,0x765446,M.STONE)
 tablet(v.sub(.912,1.345),l)
 if(l)for(let k of [-1,1]){
  let a=v.sub(.924+k*.896,.641,k===1?-pi*.5:pi*.5)
  for(let j=0;j<22;j++)a.box(-.559+.056*j,1.473,.01,.031,2.747,.049,wood,M.PLANK)
 }
 // Narrow rectangular sash windows in the upper hall. The street-level
 // three-light units have lower ledges and projecting cast stone surrounds.
 f.front(depth/2,5.925,0,depth,3.97,sand,M.SPLITFACE)
 f.front(depth/2,10.907,0,depth,2.674,sand,M.SPLITFACE)
 let prev=0
 for(let x of [2.516,5.729,8.973,12.18,15.455,18.657,21.89,25.104,28.379]){
  let a=x-.379
  f.front((a+prev)/2,8.74,0,a-prev,1.66,sand,M.SPLITFACE)
  const q=reveal(f,x,.758,7.907,9.584,.183,cast,M.STUCCO)
  pane(q,0,.769,7.901,9.592,1,iron,M.GLASS,l)
  for(let s of [-1,1]){
   f.box(x,8.74+s*.821,.009,1.073,.156,.11,cast,M.STUCCO)
   f.box(x+s*.457,8.738,.012,.154,1.499,.104,cast,M.STUCCO)
  }
  prev=x+.379
 }
 f.front((prev+depth)*.5,8.74,0,depth-prev,1.66,sand,M.SPLITFACE)
 prev=12.051
 for(let x of [15.547,21.984,28.801]){
  const a=x-1.005
  f.front((prev+a)*.5,1.972,0,a-prev,3.944,sand,M.SPLITFACE)
  f.front(x,3.309,0,2.01,1.273,sand,M.SPLITFACE)
  f.front(x,.593,0,2.01,1.19,basalt,M.STONE)
  let q=reveal(f,x,2.009,1.197,2.67,.171,basalt,M.STONE)
  glazing(q,0,2.009,1.198,2.67,3,iron,l,0,0,.065,.583)
  for(let s of [-1,1])f.box(x+1.079*s,1.979,.028,.171,1.793,.122,cast,M.STONE)
  f.box(x,2.781,.039,2.235,.221,.148,cast,M.STONE)
  prev=x+1.005
 }
 f.front((prev+depth)*.5,1.967,0,depth-prev,3.948,sand,M.SPLITFACE)
 plinth(f,12.032,depth)
 for(let x of [1.174,13.528,19.707,25.967,32.336])lantern(f,x,2.911,.304,l)
 // Exposed aggregate with short brick soldier separators. Cut openings
 // around all three sidewalk trees down to the underlying planters.
 const slices=[0,15.998,17.561,22.71,24.267,29.723,31.213,33.85]
 for(let j=1;j<slices.length;j++){
  let c=(slices[j-1]+slices[j])*.5,n=slices[j]-slices[j-1]
  if(j%2)f.flat(c,.144,1.323,n,2.646,0xbcb3ac,M.PEBBLE)
  else{
   f.flat(c,.144,.461,n,.922,0xbcb3ac,M.PEBBLE)
   f.flat(c,.144,2.583,n,.126,0xbcb3ac,M.PEBBLE)
   f.flat(c,.145,1.721,n,1.598,0x79604b,M.SOIL)
  }
 }
 if(l)for(let x of [2.422,10.427,15.241,19.807,25.739,29.203,31.56]){
  f.flat(x,.146,1.321,.218,2.637,0xae836c,M.BRICKWALK)
  if(l===2)for(let j=0;j<22;j++)f.flat(x,.148,.072+j*.117,.151,.105,tint(0xd9c4aa,.921+.153*sin(j*4.3)),M.STONE)
 }
}


function inside(f,l){
 // Wide empty hardwood floor. Clear the two portals and keep the views
 // through to the meeting room, the stair and the Florence windows.
 f.box(w/2,.04,-depth/2,w-.492,.206,depth-.488,0xb58252,M.MAPLE)
 f.flat((w+1.227)*.5,.161,-17.292,w-1.553,30.488,0xb58252,M.MAPLE)
 f.box(w/2,4.667,-depth/2,w-.073,.362,depth-.073,black,M.METAL)
 f.front(9.55,2.324,-31.348,18.846,4.649,0x544f48,M.STUCCO)
 f.sub(18.806,-17.641,pi/2).front(0,2.233,0,32.919,4.399,0x423f3b,M.STUCCO)
 if(!l)return
 // Exposed roof girders and air handling.
 for(let k=0;k<7;k++){
  let z=-4.085-k*4.212
  f.box(9.633,4.224,z,18.343,.526,.339,0x3f3936,M.METAL)
  f.box(9.633,3.978,z,18.343,.064,.439,0x514f4d,M.METAL)
  for(let j=0;j<4;j++)f.box(9.634,4.43,z-j*1.041,18.337,.197,.126,0x626058,M.METAL)
  if(k%2===0)tracklights(f,10.516,z,3.786,14.381,7,l)
 }
 for(let x of [4.866,9.317,14.696]){
  f.box(x,3.805,-16.55,.518,.479,27.984,0x4b4a4b,M.METAL)
  if(l===2)for(let j=0;j<8;j++)f.box(x,3.784,-3.153-j*3.715,.556,.486,.048,0x757570,M.METAL)
 }
 // Street-side glass office and glazed conference room beyond.
 for(let [x,z,ww,d]of [[3.505,-8.124,5.226,4.641],[6.874,-21.433,7.622,5.112]]){
  const q=f.sub(x,z)
  room(q,ww,3.701,d,0xefe7d5,0xcc9a68,0xf4eee4)
  pane(q,0,ww,.191,3.141,6,wood,M.WINDOW,l,0,2.755,.085,0xffebcc)
  pane(q.sub(ww/2+.017,-d/2,-pi/2),0,d,.191,3.122,4,wood,M.WINDOW,l,0,2.75,.085)
  q.box(0,3.422,.029,ww,.578,.208,0xe2d9c7,M.STUCCO)
  q.box(ww/2+.021,3.415,-d/2,.211,.608,d+.171,0xe5dcc7,M.STUCCO)
  for(let j=0;j<5;j++)q.box(-ww*.426+j*ww*.209,1.863,.143,.073,3.213,.112,wood,M.PLANK)
 }
 f.box(15.416,.69,-19.976,3.796,1.047,.989,0x7a3534,M.PLANK)
 f.box(15.412,1.221,-19.976,3.89,.071,1.051,paper,M.STONE)
 for(let j=0;j<13;j++)f.box(16.86,.293+j*.188,-26-j*.311,2.21,.212,.326,0x4d4847,M.STONE)
 f.pipe([15.731,1.292,-25.991],[15.731,3.68,-29.865],.022,silver,M.CHROME)
 f.box(2.55,1.393,-4.104,3.724,2.62,.232,0x5e5b51,M.PLANK)
}
export function hall(b,rec,l){
 const f=fore(b)
 f.box(w/2,h-.702,-depth/2,w-.291,1.355,depth-.171,0xb1a596,M.GRAVEL)
 f.sub(w/2,-depth,pi).front(0,h/2,-.014,w,h,sand,M.SPLITFACE)
 f.sub(w,-depth/2,-pi/2).front(0,h/2,-.007,depth,h,sand,M.SPLITFACE)
 f.box(w/2,h-.12,-depth+.075,w,.282,.158,cast,M.STONE)
 f.box(w-.078,h-.12,-depth/2,.158,.282,depth,cast,M.STONE)
 university(f,l)
 florence(side(b),l)
 inside(f,l)
 if(l){
  for(let x of [3.98,7.92,10.082,12.759,16.442]){
   let t=f.sub(x,-26.679+sin(x*2.76)*1.947,0,h-.069)
   t.box(0,.306,0,1.327,.661,1.093,0xbbb5a8,M.METAL)
   t.pole(0,0,.661,.08,.387,iron,M.METAL,.397,12)
  }
 }
}


function northern(f,l){
 // Low office immediately beyond the arcade, over the teal tile stalls.
 f.box(6.458,3.432,-10.414,12.916,6.866,20.828,0x867460,M.STUCCO)
 f.box(4.637,3.465,-22.417,9.262,6.773,4.811,0x9e8061,M.STUCCO)
 f.box(6.458,6.749,-10.441,12.987,.247,20.886,0x645a4f,M.GRAVEL)
 f.box(6.458,3.445,.035,12.917,6.918,.077,0xc5a788,M.STUCCO)
 if(!l)return
 for(let i=0;i<3;i++){
  let x=2.286+i*4.117
  pane(f,x,3.682,.645,2.616,3,bronze,M.WINDOW,l,.088,2.298)
  f.box(x,.367,.113,3.882,.613,.169,0x517875,M.TILE)
  f.box(x,2.697,.111,3.862,.166,.274,cast,M.STONE)
 }
 for(let x of [2.505,9.513])pane(f,x,3.075,4.086,6.463,3,bronze,M.WINDOW,l,.098)
 pane(f,6.619,.536,5.021,6.545,1,bronze,M.GLASS,l,.082)
 f.box(6.454,3.704,.267,12.684,.416,.945,0x685d4e,M.STONE)
 f.box(6.448,4.814,.656,12.725,.072,.076,ironwork,M.METAL)
 f.box(6.433,6.871,.265,13.117,.254,.729,cast,M.STONE)
 for(let j=0;j<98;j++)f.box(.171+j*.129,4.36,.658,.027,.897,.026,ironwork,M.METAL)
 // West door.
 f.box(2.304,1.376,.136,1.574,2.532,.155,0x4b4036,M.PLANK)
 pane(f,2.304,1.372,.453,2.461,1,bronze,M.GLASS,l,.216)
 f.pole(2.786,.358,.814,.585,.019,silver,M.CHROME)
 // Wall and vents along the narrow through-way.
 let q=f.sub(12.917,-10.419,-pi/2)
 for(let j=0;j<4;j++){
  let x=7.641-4.973*j
  q.box(x,1.68,.026,1.218,.821,.061,0x47403a,M.METAL)
  for(let i=0;i<9;i++)q.box(x,1.348+i*.086,.079,1.216,.041,.136,0x89817b,M.METAL)
 }
}


// The lane is at grade. Sheet A-1.0 puts the adjoining bicycle room off
// the through-way, behind a full-height grille, with an open court in front.
function shoulder(q,x1,x2,l){
 const r=.626,y=3.107,n=l?12:4
 for(let s of [-1,1]){
  const c=s>0?x2-r:x1+r
  const point=(j,z)=>q.p(c+s*r*cos(j*pi/2/n),y+r*sin(j*pi/2/n),z)
  for(let j=0;j<n;j++){
   const A=j+(s===1),B=j+(s===-1)
   const p=k=>q.p(c+s*r*cos(k*pi/2/n),3.738,0)
   q.b.quad(point(A,0),point(B,0),p(B),p(A),cast,M.STUCCO)
   q.b.quad(point(B,0),point(A,0),point(A,-.531),point(B,-.531),cast,M.STUCCO)
  }
 }
}
function passage(q,l){
 // 44'5" bay from the lane to the lodge. The middle pier separates the two
 // rounded openings. Keep the entire public alley clear under the trusses.
 const run=27.43,D=13.544
 q.box(D*.5,7.253,-run/2,D,7.052,run,0xe2d8c7,M.STUCCO)
 q.box(6.772,10.864,-13.726,D,.283,27.452,0x998e7d,M.GRAVEL)
 q.box(6.772,7.254,.068,13.51,5.694,.17,cast,M.STUCCO)
 q.box(6.772,7.221,.164,12.541,4.671,.04,0xe9e2d8,M.STUCCO)
 q.box(6.772,4.395,.161,13.492,.118,.366,0x978e82,M.STONE)
 q.box(6.772,10.211,.172,13.598,.111,.401,0x8a7d73,M.STONE)
 for(let [a,b] of [[0,.311],[6.028,6.513],[13.123,13.544]])q.box((a+b)/2,1.879,-.264,b-a,3.758,.528,cast,M.STUCCO)
 shoulder(q,.311,6.028,l)
 shoulder(q,6.513,13.123,l)
 q.box(6.244,1.896,-13.716,.318,3.792,27.43,0xb6aca0,M.STUCCO)
 q.box(11.978,1.861,-17.811,3.131,3.71,19.251,0x9d8e7c,M.STUCCO)
 q.box(10.039,1.794,-27.336,6.815,3.609,.179,0xcabcac,M.STUCCO)
 for(let x of [7.938,12.702])q.box(x,1.899,-2.823,.289,3.781,.331,cast,M.STUCCO)
 // Concrete apron, 2.7 m short-term bicycle bays and folded seating.
 q.flat(9.822,.16,-13.705,6.989,27.531,0xbcafa2,M.CONCRETE)
 q.flat(3.256,.141,-13.704,5.977,27.512,0x8e8980,M.CONCRETE)
 if(!l)return
 // Through-way lighting, conduit, beams and service grilles.
 for(let j=0;j<7;j++){
  const z=-1.324-3.911*j
  q.box(3.144,3.623,z,6.123,.226,.282,0xaca494,M.STUCCO)
  q.box(2.967,3.444,z,1.437,.183,.298,iron,M.METAL)
  q.box(2.967,3.336,z,1.362,.051,.24,0xfff2de,M.GLOW)
  q.box(6.006,1.964,z,.207,3.333,.305,0xb9b1a7,M.STUCCO)
  q.box(3.089,.1418,z,5.542,.003,.023,0x565758)
  q.box(9.273,3.437,z,1.384,.141,.227,0x756955,M.METAL)
  q.box(9.273,3.364,z,1.261,.031,.203,0xffe9c7,M.GLOW)
 }
 for(let j=0;j<3;j++)q.pipe([.681+j*.168,3.448,-.301],[.681+j*.168,3.448,-26.95],.039,0x827871,M.METAL)
 q.box(13.116,.391,-4.389,.648,.453,2.667,cast,M.STONE)
 for(let j=0;j<5;j++)q.box(12.916+j*.095,.658,-4.389,.081,.104,2.765,0x825642,M.PLANK)
 for(let j=0;j<3;j++)hoop(q.sub(11.614-j*1.241,-4.678,pi/2,.166),l,[0x986638,0,0x428693][j])
 // Inner racks visible through security mesh. The public court remains open.
 q.box(9.964,3.318,-7.243,6.385,.846,.223,cast,M.STUCCO)
 q.front(9.945,1.467,-7.211,6.354,2.633,0x72716e,M.FENCE,[0,0,8,3])
 for(let j=0;j<5;j++)q.box(6.763+j*1.554,1.473,-7.176,.078,2.761,.081,ironwork,M.METAL)
 for(let i=0;i<16;i++){
  let c=0
  if(i===0||i===1||i===3||i===5||i===10)c=[0x7a443f,0xb0af9c,0x567b70][i%3]
  const v=q.sub(9.163,-8.236-1.157*i,.65,.172)
  hoop(v,l,c)
 }
 // Lane arrow pointing from Florence towards Waverley.
 const m=q.sub(3.14,-20.823,0,.15)
 m.flat(0,0,0,.186,2.29,0xefe9d2,M.WHITELINE)
 for(let d of [-1,1])m.sub(d*.383,-.607,d*.639).flat(0,.001,0,.173,1.327,0xefe9d2,M.WHITELINE)
}
export function lodgeBlock(b,rec,l){
 const f=new Frame(b,263.72,-71.74,pi/2)
 northern(f,l)
 passage(f.sub(12.916,0),l)
}
