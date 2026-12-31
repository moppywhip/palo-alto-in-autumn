// East of Birch the public lane resumes. The red-brick crossings have
// narrow white margins. At Park the bars wrap around a T junction.
import {pi,M} from './palette.js'
import {pic} from './atlas.js'
import {ash} from './calAshPlan.js'
import {crosswalks} from './calZebras.js'
import {span} from './willowApproachCraft.js'
import {bikeMark,stopWord,stopPost} from './junctions.js'

const white=0xeae6d9,gold=0xd5a74a,half=pi/2
function stripe(f,u,v,x,z,w,c=white,y=.013){
 const q=span(f,u,v,x,z)
 q.flat(0,y,0,q.len,w,c,M.WHITELINE)
}
function centre(f,x,X,v=0){
 for(const s of [-.106,.106])stripe(f,x,v+s,X,v+s,.095,gold)
}
export function turn(arrow){
 return pic('Cal/turn/'+arrow,136,211,c=>{
  c.fillStyle='#f3efe7'
  // Direction of travel points to the top of the atlas tile.
  c.beginPath()
  if(arrow==='straight'){
   c.moveTo(58,207);c.lineTo(58,83);c.lineTo(29,96)
   c.lineTo(68,5);c.lineTo(107,96);c.lineTo(78,83);c.lineTo(78,207)
  }else{
   if(arrow==='right'){c.translate(136,0);c.scale(-1,1)}
   const both=arrow==='split'
   c.moveTo(58,208);c.lineTo(58,145)
   c.bezierCurveTo(58,120,46,104,32,104)
   c.lineTo(38,129);c.lineTo(2,84);c.lineTo(38,41);c.lineTo(32,72)
   c.bezierCurveTo(64,72,78,116,78,138)
   if(both){
    c.lineTo(78,134);c.lineTo(78,79);c.lineTo(56,91)
    c.lineTo(87,5);c.lineTo(122,91);c.lineTo(98,79);c.lineTo(98,207)
   }else c.lineTo(78,208)
  }
  c.closePath();c.fill()
 })
}
function stencil(q,style){
 q.flat(0,.022,0,1.943,2.47,white,M.SIGN,style==='stop'?stopWord():turn(style))
}
function across(f,x,z,w,d,dir=0){
 const q=f.sub(x,z,dir)
 q.flat(0,.0114,0,w,d,0x8e726b,M.BRICKWALK)
 for(const s of [-1,1]){
  q.flat(s*(w/2-.073),.0165,0,.146,d,white,M.WHITELINE)
  q.flat(s*(w/2-.229),.015,0,.159,d,0x876964,M.BRICKWALK)
 }
}
function birch(b,r,l){
 const f=ash(b)
 stripe(f,121.95,-8.21,121.95,-.877,.335)
 stripe(f,121.85,-4.66,137.83,-4.66,.13)
 stripe(f,123.25,4.524,138.04,4.524,.129)
 // Taper at each nose of the broad landscaped island.
 for(const v of [-1,1]){
  stripe(f,145.68,.796*v,152.16,.137*v,.088,gold)
  stripe(f,152.16,.137*v,175.693,.107*v,.092,gold)
 }
 if(l){
  stencil(f.sub(126.086,-6.289,-half),'stop')
  stencil(f.sub(126.086,-2.415,-half),'stop')
  stencil(f.sub(130.521,-2.966,-half),'split')
  stencil(f.sub(130.583,-6.09,-half),'turn')
 }
}
function mayfield(b,r,l){
 const f=ash(b)
 across(f,178.34,.19,3.268,8.942)
 centre(f,180.934,231.98)
 // Painted aisle at the north driveway and a marked buffer against the
 // first diagonal stall. The one-way arrow points north into Mayfield.
 stripe(f,197.081,-9.792,197.081,-7.55,.105)
 stripe(f,197.081,-7.55,198.644,-5.628,.104)
 stripe(f,198.644,-5.628,201.21,-4.972,.101)
 for(let i=0;i<3;i++)stripe(f,197.28+1.044*i,-9.773,197.466+1.034*i,-7.63+i*1.056,.086)
 if(l){
  stencil(f.sub(194.729,-7.421,0),'straight')
  bikeMark(f.sub(172.153,-2.031,-half),l)
  bikeMark(f.sub(230.487,-1.855,-half),l)
 }
}
function park(b,r,l){
 const f=ash(b)
 across(f,236.825,2.636,3.338,13.986)
 across(f,250.481,1.877,3.43,12.542)
 // The east and west stripes end against the crosswalk, not on top of
 // its brick joints.
 across(f,243.806,9.763,3.296,10.33,half)
 stripe(f,234.162,.242,234.162,7.582,.297)
 stripe(f,253.075,-4.276,253.075,-.197,.301)
 stripe(f,244.84,11.824,249.24,11.824,.31)
 centre(f,255.022,298.093)
 for(let v=17.138;v<105;v+=10.087){
  stripe(f,244.263,v,244.266,v+3.162,.109,gold)
  for(const u of [240.672,247.846])stripe(f,u,v-.171,u,v+3.47,.126)
 }
 if(l){
  stencil(f.sub(230.448,2.711,half),'stop')
  stencil(f.sub(256.624,-1.984,-half),'stop')
  stencil(f.sub(246.545,14.911),'stop')
  bikeMark(f.sub(258.574,2.342,half),l)
 }
}
function plaza(b,r,l){
 const f=ash(b)
 across(f,306.245,.246,3.45,9.849)
 across(f,316.277,-10.615,3.438,15.812,half+.019)
 across(f,319.029,6.774,3.389,6.922,half)
 across(f,325.104,-4.422,3.408,6.481)
 stripe(f,303.208,.122,303.208,5.105,.321)
 stripe(f,328.297,-6.906,328.297,-2.564,.323)
 stripe(f,309.628,-12.829,316.934,-12.829,.312)
 for(const x of [317.214,317.467])stripe(f,x,-49.13,x,-12.928,.11,gold)
 stripe(f,296.13,-.453,304.414,-.453,.134)
 if(l){
  stencil(f.sub(300.005,2.223,half),'stop')
  stencil(f.sub(331.571,-4.589,-half),'stop')
  stencil(f.sub(313.28,-15.916,pi),'stop')
  stencil(f.sub(295.277,1.576,half),'split')
  bikeMark(f.sub(300.838,-2.018,-half),l)
 }
}
const bollards=[]
for(let j=0;j<24;j++)bollards.push([146.618+j*1.227,0])
// The two wider limit lines at Ash and Grant stop near the middle
// of the street. Neither arm has a yellow centre stripe here.
export const grantStops=[
 [-11.32,204.37,half,5.311],[10.007,198.53,-half,5.723],
 [-2.91,190.885,pi,3.631],[1.075,212.83,0,3.723]
]
// Grant at Birch uses parallel markings around a skew box, with
// staggered openings either side of the planted median on Birch.
export const grantBox=[
 [104.905,194.125],[124.113,194.247],
 [124.442,209.272],[104.446,209.256]
]
function birchGrant(b,r,l){
 const f=ash(b)
 const bars=[
  [105.832,193.294,113.676,193.124],[115.418,193.046,122.647,192.763],
  [105.862,196.666,122.508,196.044],[122.508,196.044,122.476,207.554],
  [122.476,207.554,105.862,207.074],[105.862,207.074,105.862,196.666],
  [102.53,195.768,102.482,207.766],[125.865,196.386,125.851,207.48],
  [105.604,210.105,113.644,210.398],[115.374,210.465,122.922,210.735]
 ]
 for(const [u,v,U,V]of bars)stripe(f,u,v,U,V,.277)
 if(l){
  stencil(f.sub(111.564,190.325,pi),'stop')
  stencil(f.sub(117.67,213.489),'stop')
 }
}
function grant(b,r,l){
 const f=ash(b)
 for(const [u,v,a,w] of grantStops){
  const q=f.sub(u,v,a)
  q.flat(0,.014,0,w,.305,white,M.WHITELINE)
  if(l)stencil(q.sub(0,3.421),'stop')
 }
}

function flexiblePosts(b,rows,l){
 const f=ash(b)
 for(const [u,v]of rows){
  const q=f.sub(u,v)
  q.pole(0,0,.021,.872,.037,0xf5c51b,M.MATTE,.035,l?9:5)
  if(!l)continue
  q.pole(0,0,.016,.047,.122,0x443e32,M.MATTE,.107,10)
  q.pole(0,0,.064,.059,.061,0xdca802,M.MATTE,.048,9)
  for(const y of [.583,.733])q.pole(0,0,y,.087,.038,0xe6deac,M.MATTE,.038,9,false)
 }
}
const avenue='California Avenue'
const corners=[
 [121.658,-10.79,-half,'Birch Street'],
 [234.296,9.82,half,'Park Boulevard'],
 [254.83,-5.051,-half,'Park Boulevard'],
 [250.313,12.228,0,'Park Boulevard',1],
 [302.703,9.68,half,'Park Boulevard'],
 [327.161,-8.78,-half,'Park Boulevard'],
 [324.976,-13.263,pi,'Park Boulevard',1]
]
function corner(b,[u,v,a,s,t,y],l){
 const q=ash(b).sub(u,v,a,y)
 stopPost(q,{name:t?s:avenue,cross:t?avenue:s,all:true,stop:true},l)
}
export function eastPaint(w,insert){
 crosswalks(w,insert)
 const f=ash(null)
 for(const [u,v,draw,r]of [[149,0,birch,32],[201,0,mayfield,34],
                           [255,46,park,77],[313,-4,plaza,23],[0,201,grant,18],
                           [114.5,201.5,birchGrant,19]]){
  const p=f.sub(u,v)
  insert(p.x,p.z,draw,null,r)
 }
 for(const row of corners){
  const [u,v,a,name,t=0]=row,q=f.sub(u,v)
  w.nav.disc(q.x,q.z,.083)
  insert(q.x,q.z,corner,[u,v,a,name,t,w.nav.height(q.x,q.z)],1.67)
 }
 for(const [u,v]of bollards)w.nav.post(f,u,v,.05)
 const p=f.sub(160.75,0)
 insert(p.x,p.z,flexiblePosts,bollards,16)
}
