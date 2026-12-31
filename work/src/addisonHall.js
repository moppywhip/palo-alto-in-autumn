// The new library, office, front doors and multipurpose room along
// Webster. See references/addison.md for the two elevations and sections.
import {Frame} from './mesh.js'
import {M,pi,sin,cos} from './palette.js'
import {flight} from './siteSteps.js'
import {sign,pic,textFit} from './atlas.js'
import {schoolRoof,mosaic,lights,schoolDoors,roundLight,cream,ivory,sand,steel,grey,pane,bronze,cedar} from './addisonFacade.js'

const library=b=>new Frame(b,724.278,765.247,pi*.5)
const hall=b=>new Frame(b,723.27,789.477)
const L=13.688,W=7.741,plate=8.035,peak=12.122
const canopy=0x8b786d,plinth=0xb9b3a3
export const landing=.176

function clock(f,l){
 const ink=0x262c31
 const figures=pic('addison-clock',346,346,(p,w,h)=>{
  for(let i=1;i<=12;i++){
   const a=i*pi/6
   textFit(p,''+i,w*.5+sin(a)*141,h*.5-cos(a)*141,i>=10?48:28,31,'Sans',810,'#ffffff')
  }
 })
 sign(f,0,0,.065,2.959,2.959,figures,ink)
 for(let [a,length,width]of [[37*pi/30,1.169,.061],[(1+37/60)*pi/6,.796,.09]]){
  f.beam([-.169*sin(a),-.169*cos(a),.144],[length*sin(a),length*cos(a),.144],width,.056,ink,M.METAL)
 }
 if(l)f.pipe([0,0,.026],[0,0,.223],.086,ink,M.METAL,.077,10)
}

function fascia(q,l,w,y,d){
 q.box(0,y-.184,d*.5,w,.362,d,canopy,M.METAL)
 q.flat(0,y+.013,d*.5,w-.043,d-.039,0x887969,M.METAL)
 if(!l)return
 for(let t=0;t<3;t++)q.box(0,y-.076-.11*t,d+.016,w,.025,.047,0xb4a598,M.METAL)
 q.box(0,y-.385,d*.5,w-.078,.066,d-.12,cedar,M.PLANK,47)
 for(let i=0;i<5;i++)q.box((i-2)*w*.188,y-.421,d-.528,.142,.024,.142,0xeeeadc,M.GLOW)
 if(l===2)for(let x=-w/2+.125;x<w/2-.096;x+=.221)
  q.box(x,y-.42,d/2,.024,.033,d-.134,0x7e5436,M.PLANK,44)
}

function slot(f,l,x,y,w,h,n=3){
 const trim=0xc8b499
 f.front(x,y+h/2,.072,w+.159,h+.171,grey,M.STUCCO)
 for(let i=0;i<n;i++){
  const X=x+(i-(n-1)*.5)*w/n
  f.box(X,y+h/2,.104,w/n-.047,h,.087,ivory,M.METAL,31)
  f.front(X,y+h/2,.158,w/n-.111,h-.1,trim,M.METAL)
  if(l===2)for(let j=0;j<Math.floor((h-.138)/.043);j++)
   f.front(X,y+.075+j*.043,.17,w/n-.168,.018,grey,M.METAL)
 }
}

// Deep cut-outs in the library, with a second, narrower opening on
// each side of the hall doors. The large window has an asymmetric grid.
function readingRoom(q,l){
 const radius=3.738,Y=1.376,H=7.923,c=-.218,top=9.741
 const reveal=.261,left=c-radius,right=c+radius
 function wall(x,X,y,h){
  q.box((x+X)*.5,y+h*.5,reveal*.5+.001,X-x,h,reveal,cream,M.STUCCO,29)
 }
 wall(-W,left,.079,plate-.079)
 wall(right,W,.079,plate-.079)
 wall(left,right,.079,Y-.079)
 mosaic(q,l,c,.136,reveal+.017,2*radius,Y-.175)
 roundLight(q,l,c,Y,radius*2,H,6,top,reveal+.001,false,4.211)
 // The whole gable sits on the same face as the plaster surrounding
 // the fanlight, right up to the underside of the roof.
 const p=(x,h)=>q.p(x,h,reveal+.001)
 const rake=x=>plate+(peak-.201-plate)*(1-Math.abs(x)/W)
 q.b.tri(p(-W,plate),p(left,plate),p(left,rake(left)),cream,M.STUCCO)
 q.b.tri(p(right,plate),p(W,plate),p(right,rake(right)),cream,M.STUCCO)
 q.b.quad(p(left,top),p(right,top),p(right,rake(right)),p(left,rake(left)),cream,M.STUCCO)
 q.b.tri(p(left,rake(left)),p(right,rake(right)),p(0,rake(0)),cream,M.STUCCO)
 const X=5.244
 for(let i=0;i<3;i++){
  const x=X+(i-1)*.624
  q.box(x,1.531,.329,.629,1.051,.172,ivory,M.METAL)
  q.front(x,1.531,.427,.531,.945,0x997857,M.METAL)
  if(l===2)for(let j=0;j<13;j++)q.front(x,1.12+.069*j,.439,.49,.025,0xb09677,M.METAL)
 }
 if(l){
  const spring=Y+H-radius
  q.box(c,spring,.133,radius*2,.21,.13,steel,M.METAL)
  q.box(c+1.246,5.307,.144,.116,7.466,.094,steel,M.METAL)
  for(const t of [-2,-1,1])q.box(c+t*1.18,6.688,.154,2.125,.066,.082,steel,M.METAL)
 }
}

function lookingIn(f,l){
 const west=f.sub(0,L)
 readingRoom(west,l)
 // The length of the library faces the big oak and the lower yard.
 const north=f.sub(-W,0,pi*.5)
 for(let i=0;i<6;i++){
  const x=-10.407+i*4.204
  if(i===0||i===5)schoolDoors(north,l,x,landing,.039,1.967)
  else roundLight(north,l,x,1.017,2.735,5.894,3,7.995,.148)
  if(i&&l)north.box(x-1.994,2.59,.094,.196,.277,.216,grey,M.METAL)
 }
 const s=f.sub(W,0,-pi*.5)
 for(let x of [-8.95,-4.451,.21,4.705,9.356])lights(s,l,x,5.013,.051,3.104,2.015,3,2)
 const q=f.sub(0,-L,pi)
 clock(q.sub(0,0,0,9.176),l)
 for(let i=-1;i<=1;i++){
  const t=q.sub(i*3.437,0)
  roundLight(t,l,0,5.033,1.872,2.641,2,7.965,.213)
  mosaic(t,l,0,landing,.091,1.853,4.842)
  if(i!==0){
   schoolDoors(t,l,0,landing,.145,1.55)
   lights(t,l,0,2.437,.146,1.596,.594,2,1)
  }else lights(t,l,-.147,.839,.145,1.256,1.896,2,2)
 }
 q.front(6.438,1.645,.053,1.215,2.944,steel,M.METAL)
 q.box(6.438,1.547,.074,1.1,2.741,.094,0xcbc8b9,M.METAL)
 lights(q,l,-5.749,.837,.176,2.271,2.229,3,2)
}

// Double-height stairwell. The flat roof and the projecting eaves over
// the two entries connect the separate high pitched roofs.
function connector(f,l){
 const t=f.sub(10.671,.07,-pi*.5)
 t.box(0,3.913,0,26.122,7.648,6.172,cream,M.STUCCO,15)
 t.box(0,7.837,0,26.568,.189,6.644,grey,M.METAL)
 const door=t.sub(-13.061,0,pi*.5)
 mosaic(door,l,0,landing,.022,5.791,6.836)
 lights(door,l,1.254,.311,.084,2.239,3.591,3,3)
 lights(door,l,1.254,4.778,.086,2.239,1.817,3,2)
 schoolDoors(door,l,-1.392,landing,.066)
 lights(door,l,-1.392,2.471,.072,2.209,1.416,2,2)
 fascia(door,l,6.197,7.219,1.571)
 const east=t.sub(13.061,0,-pi*.5)
 east.box(.77,4.115,.712,9.474,8.096,1.435,cream,M.STUCCO,15)
 const p=east.sub(.77,1.444)
 mosaic(p,l,0,landing,.031,9.46,7.942)
 lights(p,l,-2.278,.268,.091,4.618,3.836,4,4)
 lights(p,l,-2.278,4.978,.092,4.618,1.912,4,2)
 schoolDoors(p,l,3.153,landing,.084,2.16)
 lights(p,l,3.153,2.44,.086,2.219,.642,2,1)
 if(l){
  p.box(.413,4.12,.124,.183,7.913,.183,grey,M.METAL)
  p.box(.542,3.465,.163,.377,.376,.213,steel,M.METAL)
  p.box(1.976,1.241,.144,.213,.27,.115,grey,M.METAL)
 }
 fascia(p,l,10.158,8.203,1.725)
 fascia(p.sub(1.032,0),l,16.692,4.573,3.414)
}

export function addisonLibrary(b,r,l){
 const f=library(b)
 schoolRoof(f,l,W*2,L*2,plate,peak,0,.681)
 lookingIn(f,l)
 connector(f,l)
}
export function libraryWalls(g){
 const q=library(null)
 g.rect(q,0,0,2*W,L*2,.146)
 g.rect(q,10.671,.07,6.172,26.122,.139)
 g.rect(q,9.901,-13.703,9.474,1.442,.107)
}

// Six arches on Webster. The piers, the two skins of the head wall
// and the unbroken curved soffit leave a walkable loggia behind them.
const hw=12.691,hd=10.863,arcadeDepth=1.883,thick=.371,arcWidth=2.188
const posts=[-8.441,-5.277,-2.113,1.051,4.215,7.379]
const sideHall=f=>f.sub(-hw,0,pi*.5)
function piers(f,g){
 let start=-hd
 const pier=end=>{
  const x=(start+end)*.5,W=end-start
  if(g)g.rect(f,x,-thick/2,W,thick,.033)
  else f.box(x,3.964,-thick/2,W,7.799,thick,cream,M.STUCCO,15)
 }
 for(const x of posts){
  pier(x-arcWidth/2)
  start=x+arcWidth/2
 }
 pier(hd)
}
function loggia(f,l){
 const wallZ=-arcadeDepth,top=7.863
 f.front(0,(top+.066)*.5,wallZ,2*hd,top-.066,ivory,M.STUCCO)
 f.box(0,top-.015,wallZ/2,hd*2,.092,arcadeDepth,0xb58758,M.PLANK,47)
 f.box(0,landing-.047,wallZ/2+.033,hd*2,.094,arcadeDepth+.123,plinth,M.CONCRETE,31)
 piers(f)
 for(let i=0;i<posts.length;i++){
  const x=posts[i],n=l===2?21:11
  const pt=(j,z,y)=>f.p(x+arcWidth*.5*cos(pi*j/n),y??(5.171+arcWidth*.5*sin(pi*j/n)),z)
  for(let j=0;j<n;j++){
   f.b.quad(pt(j+1,0),pt(j,0),pt(j,0,top),pt(j+1,0,top),cream,M.STUCCO)
   f.b.quad(pt(j,-thick),pt(j+1,-thick),pt(j+1,-thick,top),pt(j,-thick,top),sand,M.STUCCO)
   f.b.quad(pt(j,-thick),pt(j,0),pt(j+1,0),pt(j+1,-thick),sand,M.STUCCO)
  }
  if(i>0&&i<5){
   const p=f.sub(x,wallZ)
   roundLight(p,l,0,1.16,2.593,5.843,3,top,.172)
   p.box(0,3.935,.152,2.571,.256,.113,bronze,M.METAL)
  }
 }
 for(const s of [-1,1]){
  const q=f.sub(s*(hd-.133),0,s*pi/2)
  q.front(-s*.93,3.971,0,arcadeDepth,7.776,cream,M.STUCCO)
 }
 if(l===2)for(let i=-15;i<=15;i++)f.box(i*.677,7.759,-1.019,.08,.114,1.664,cedar,M.PLANK)
}

export const hallSteps=flight(723.162,807.765,0,10.807,1.794,5,.351,.15,.864)
function stageSteps(q,l){
 const y=hallSteps.top
 for(const x of [-3.11,3.11]){
  schoolDoors(q,l,x,y,.039)
  slot(q,l,x,6.64,1.046,.624,2)
 }
 q.front(0,y+1.478,.064,3.915,2.964,steel,M.METAL)
 for(let i=0;i<13;i++)q.box(0,y+.144+i*.218,.087,3.83,.206,.052,0x77746c,M.METAL,49)
 fascia(q,l,12.742,4.522,2.243)
 for(let s of [-1,1])q.box(s*5.81,.422,.811,.879,.928,1.74,sand,M.CONCRETE,31)
 hallSteps.draw(q.b,l,0xc4bcaf,0x787671,false)
}

export function addisonHall(b,r,l){
 const f=hall(b)
 schoolRoof(f,l,2*hw,2*hd,7.863,12.586,-5.04,.607,cream,7)
 loggia(sideHall(f),l)
 // The ridge continues over the narrower stage. Higher eaves on this
 // return leave room for the stage vents on the wall facing the play yard.
 const a=new Frame(b,723.162,804.013)
 schoolRoof(a,l,20.594,7.521,8.877,12.49,-4.914,.488,cream,13)
 stageSteps(a.sub(0,3.76),l)
 for(const s of [-1,1]){
  const side=a.sub(-s*10.297,0,s*pi/2)
  slot(side,l,-1.109,1.069,1.486,.958)
  if(l){
   side.pole(3.288,.084,.143,8.489,.058,plinth,M.METAL)
   side.box(0,2.529,.094,.294,.183,.207,grey,M.METAL)
  }
 }
 // Folding and overhead doors opening onto the tarmac by the field.
 const q=f.sub(hw,0,-pi*.5)
 for(let i=0;i<3;i++){
  const t=q.sub(-6.477+5.018*i,0)
  lights(t,l,0,.193,.045,4.379,3.625,4,6)
  t.box(0,3.998,.114,4.636,.209,.284,0xd9d0be,M.METAL)
  if(l)t.box(0,.236,.127,4.403,.101,.097,steel,M.METAL)
 }
 schoolDoors(q,l,7.645,.153,.042)
 for(let x of [-9.404,8.942])q.pole(x,.039,.148,7.653,.071,grey,M.METAL,.071,l?8:5)
 fascia(q.sub(-1.751,0),l,17.153,4.501,2.316)
}

export function hallWalls(g){
 const q=hall(null)
 g.rect(q,arcadeDepth*.5,0,hw*2-arcadeDepth,hd*2,.103)
 const f=sideHall(q)
 piers(f,g)
 for(const s of [-1,1]){
  g.rect(f,s*(hd-.064),-arcadeDepth/2,.126,arcadeDepth,.062)
  g.rect(q,s*5.81-.108,19.357,.879,1.74,.048)
 }
 g.rect(new Frame(null),723.162,804.013,20.594,7.521,.108)
 hallSteps.walls(g)
}
