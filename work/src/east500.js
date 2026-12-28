
// A pair of limestone second-floor openings share each bay with the braced
// shade above and one broad storefront below them.
import {M,pi,rng,tint} from './palette.js'
import {Frame} from './mesh.js'
import {paper,silver,pane} from './millwork.js'
import {sign} from './atlas.js'
import {glazing,entry,tracklights,counter,tablet} from './display.js'
import {openings,sides} from './eastMasonry.js'
import {bush,pots} from './garden.js'
import {chair} from './props.js'
import {room508} from './juiceRoom.js'
import {grounds500,rear,rearPillars} from './accelPlan.js'
import {court500} from './accelCourt.js'
import {offices500} from './accelOffice.js'
import {roof500} from './accelRoof.js'
import {cafeWalls} from './university508Plan.js'

const ochre=0xd9c3a1,reveal=0xc9b28f,frame=0x665f57,metal=0x968f83,gray=0x485253,pewter=0x949b97
const fog=0xe0d5c6
const x0=562.911,z0=11.529,step=6.973,w=step*5,corner=x0-w
const low=4.231,high=9.133,crown=13.488

function floorTwo(f,l,n,dx,full=false){
 const width=dx*n,R=rng(f.z+5.223*f.x)
 if(full){
  // Continuous glazing folds round both ends of the building.
  pane(f,width*.5,width,low+.191,high+.03,n*3,gray,23,l,-.027,low+1.111,.057,0xb3bdbe)
  f.box(width/2,low+.143,-.036,width+.01,.442,.234,metal,M.METAL)
  f.box(width/2,high-.033,.045,width+.092,.139,.253,pewter,M.METAL)
  for(let j=0;j<=n;j++)f.box(j*dx,(low+high)/2,.036,.089,high-low,.173,gray,M.METAL)
 }else{
  const windows=[]
  for(let j=0;j<2*n;j++){
   const u=dx/2*j,k=.379
   windows.push([u+k,u+dx/2-k,5.623,8.57,.228])
  }
  for(let q of openings(f,width,low,high,ochre,M.LIMESTONE,windows)){
   pane(q,0,q.w,q.s,q.h,2,frame,23,l,.005,6.414,.073,tint(0x9ba7a8,R.b(.873,1.187)))
   q.box(0,q.s-.057,.144,q.w+.046,.083,.347,reveal,M.LIMESTONE)
   if(l){
    q.box(0,q.h+.041,.025,q.w,.061,.104,0x5f594f,M.METAL)
    q.box(0,q.s+.058,.149,q.w-.076,.021,.083,0xb8b5af,M.CHROME)
   }
  }
  // One joint per full stone bay, continuing to the edge of the
  // canopy. The panel seams in the facing itself are much finer.
  if(l)for(let j=1;j<n;j++)f.front(dx*j,(low+high)/2,.006,.013,high-low,0xd6c09f,M.LIMESTONE)
 }
}
function clerestory(f,l,n,dx,depth=1.812){
 const width=dx*n,R=rng(f.x+f.z)
 f.box(width/2,high-.029,-.007,width+.022,.083,.126,0xb8a58d,M.METAL)
 for(let i=0;i<n;i++){
  let x=(i+.5)*dx
  pane(f,x,dx-.148,high,crown-.255,4,gray,23,l,-.192,11.977,.082,tint(0x809398,R.b(.933,1.158)))
  for(let s of sides)f.box(x+s*(dx/2-.081),(high+crown)/2,-.039,.172,crown-high,.414,frame,M.METAL)
  if(l)for(let j=0;j<4;j++){
   let u=x+(j-1.5)*dx/4
   f.box(u,12.52,-.089,.058,.979,.166,metal,M.METAL,29)
   if(l===2&&R()<.317){
    const h=R.b(.321,1.197)
    f.front(u,11.929-h*.5,-.128,dx/4-.121,h,0x9f978a,M.BLINDS)
   }
  }
 }
 f.box(width/2,crown-.201,-.054,width+.301,.414,.354,metal,M.METAL)
 f.box(width/2,11.984,.065,width+.047,.105,.198,pewter,M.METAL)
 f.box(width/2,12.717,depth,width+.427,.172,.188,frame,M.METAL)
 f.box(width/2,12.812,depth+.048,width+.547,.069,.291,metal,M.METAL)
 for(let j=0;j<=n;j++){
  const a=f.sub(j*dx,0)
  a.box(0,12.659,depth/2,.181,.204,depth+.134,pewter,M.METAL)
  if(l)for(let s of sides){
   const u=s*.093
   a.beam([u,11.051,.123],[u,12.617,depth-.184],.088,.061,pewter,M.METAL)
   a.beam([u,10.213,.089],[u,12.481,.444],.098,.051,metal,M.METAL)
   a.box(u,11.152,.132,.138,.289,.135,frame,M.METAL)
  }
 }
 if(l)for(let i=0;i<n;i++)for(let j=1;j<=13;j++){
  const u=dx*(i+j/14)
  f.box(u,12.684,depth/2,.297,.088,depth-.072,j%2?metal:pewter,M.METAL)
 }
}
function column(f,u,l){
 f.box(u,2.051,-.445,.652,4.035,.924,ochre,M.LIMESTONE)
 f.box(u,.228,-.445,.685,.252,.978,reveal,M.LIMESTONE)
 f.box(u,4.123,-.367,.631,.225,.734,0xb59f83,M.LIMESTONE)
 if(l===2){
  for(let x of [u-.275,u+.275])f.front(x,2.063,.024,.018,3.439,0xd9c4a7)
  for(let y of [1.234,3.271])f.front(u,y,.029,.619,.017,0xbcaa92)
 }
}
function eyebrow(f,l,n,dx){
 let width=n*dx
 f.box(width/2,3.979,-.367,width,.524,.569,0x383934,M.METAL)
 f.box(width/2,3.797,.394,width+.073,.051,1.121,0x827968,M.METAL)
 f.box(width/2,3.8,.956,width+.112,.077,.091,pewter,M.METAL)
 if(l)for(let j=0;j<=n*2;j++){
  let u=(j+.052)*dx/2
  f.pipe([u,4.219,-.026],[u,3.804,.862],.02,silver,M.CHROME,.02,6)
  f.box(u,3.756,.421,.052,.066,.953,frame,M.METAL)
 }
}

const arcade=519.882,cowperZ=13.393,end=34.579,sw=(end-cowperZ)/3
function terrace(q,l,width){
 // The upper canopy on Cowper is a terrace railing and clear setback
 // glazing instead of the Avenue's continuous third-storey curtain wall.
 const dx=width/3
 q.box(width/2,9.142,-1.266,width,.243,3.072,reveal,M.LIMESTONE)
 pane(q,width/2,width,9.226,crown-.27,12,frame,23,l,-2.366,12.05,.089,0x8d8983)
 for(let i=0;i<=3;i++){
  const a=q.sub(dx*i,0)
  a.box(0,8.631,-.172,.242,8.288,.251,gray,M.METAL)
  for(let s of sides)a.beam([0,9.865,-.161],[s*1.291,12.752,-.161],.081,.098,metal,M.METAL)
  a.beam([0,9.815,-.122],[0,12.687,1.544],.09,.112,metal,M.METAL)
  a.box(0,12.691,-.412,.196,.236,4.218,metal,M.METAL)
 }
 q.box(width/2,12.747,1.618,width+.412,.233,.223,metal,M.METAL)
 q.box(width/2,12.81,-1.204,width,.208,2.324,metal,M.METAL)
 if(l){
  for(let j=0;j<=42;j++)q.box(width*j/42,12.792,.876,.201,.084,1.775,pewter,M.METAL)
  for(let j=0;j<=15;j++)q.box(width*j/15,9.772,-.114,.053,1.069,.048,metal,M.METAL)
  for(let j=0;j<7;j++)q.box(width/2,9.368+j*.156,-.114,width,j===6?.055:.018,.035,metal,M.METAL)
 }
}
function westSide(b,l){
 const q=new Frame(b,arcade,cowperZ,pi/2,.003),width=3*sw
 const returnWidth=corner-arcade
 floorTwo(q,l,3,sw,true)
 terrace(q,l,width)
 const front=new Frame(b,corner,cowperZ,pi)
 floorTwo(front,l,1,returnWidth,true)
 clerestory(front,l,1,returnWidth,1.063)
 // Short end of the masonry where the building steps in for the arcade.
 const offset=new Frame(b,corner,z0,pi/2,.007)
 offset.front((cowperZ-z0)/2,(low+crown)/2,0,cowperZ-z0,crown-low,ochre,M.LIMESTONE)
 q.box(width/2,4.061,-returnWidth/2,width,.426,returnWidth,0xbba485,M.LIMESTONE)
 q.box(width/2,8.683,-2.946,width,.247,5.994,metal,M.METAL)
 q.box(width/2,.112,-4.156,width+.823,.079,8.753,0xbaa994,M.CONCRETE)
 // The entrance to the upper floors turns at the back of the west
 // arcade. The window beyond the stone fin belongs to the juice bar.
 for(let i=0;i<=3;i++)column(q,sw*i,l)
 cowperLobby(b,l)
 // The freestanding outlines of the address project above the corner beam.
 front.box(returnWidth/2,4.083,.716,returnWidth+.058,.129,1.592,metal,M.METAL)
 front.box(returnWidth/2,4.11,1.508,returnWidth+.518,.135,.106,frame,M.METAL)
 if(l)for(let i=-2;i<=2;i++)sign(front,5.707,4.726,1.355+i*.054,3.637,1.253,'500',i===2?0xdeebed:0x565859,'Sans',386,1)
 else sign(front,5.707,4.726,1.483,3.637,1.253,'500',paper,'Sans',409,1)
 sign(q,1.123,4.614,.367,2.361,.775,'500',silver,'Sans',425,1)
}

function sideWalls(b,l){
 const p=new Frame(b,x0,rear,-pi/2,.006),width=rear-z0,dx=width/4
 floorTwo(p,l,4,dx,true)
 clerestory(p,l,4,dx,1.148)
 eyebrow(p,l,4,dx)
 for(let j=0;j<4;j++)column(p,j*dx,l)
 const q=new Frame(b,corner,rear,0,.009)
 floorTwo(q,l,5,step)
 // The continuous guard and setback glass along the third floor
 // continue from Cowper across the face toward the parking lane.
 const setback=1.244
 clerestory(q.sub(0,-setback),l,5,step,2.728)
 eyebrow(q,l,5,step)
 q.box(w/2,9.137,-.648,w,.145,1.438,ochre,M.LIMESTONE)
 for(let j=0;j<=5;j++){
  const a=q.sub(step*j,.018)
  a.box(0,10.928,-.067,.193,3.679,.196,metal,M.METAL)
  if(l){
   for(let s of sides)a.beam([0,10.841,-.059],[1.047*s,12.611,-.059],.074,.081,metal,M.METAL)
   a.beam([0,10.928,.038],[0,12.631,1.279],.096,.106,pewter,M.METAL)
  }
 }
 for(let x of rearPillars)column(q,x-corner,l)
 if(l){
  for(let j=0;j<=20;j++)q.box(w*j/20,9.789,-.168,.055,1.069,.049,metal,M.METAL)
  for(let j=0;j<7;j++)q.box(w/2,9.391+j*.156,-.168,w,j===6?.055:.018,.035,metal,M.METAL)
 }
 const y=new Frame(b,arcade,end,0,.012),d=corner-arcade
 floorTwo(y,l,1,d,true)
 clerestory(y,l,1,d,1.616)
 y.box(d/2,3.958,-.266,d,.476,.667,0x8c8376,M.METAL)
 const fin=new Frame(b,corner-.114,end,pi/2)
 fin.box((rear-end)*.5,8.57,0,rear-end+.367,8.921,.576,ochre,M.LIMESTONE)
 fin.box(-.114,11.203,.021,.521,12.778,.712,ochre,M.LIMESTONE)
 fin.box(-.493,11.717,.025,1.173,11.94,.69,ochre,M.LIMESTONE)
 fin.box(-.383,6.212,-.315,.884,3.614,.274,0xb4a494,M.METAL)
 // Soffits over the recessed ground level, roof and upper storeys.
 const T=new Frame(b,(corner+x0)/2,(z0+rear)/2)
 T.box(0,4.04,0,w+.094,.407,width,0xc7ad91,M.LIMESTONE)
 T.box(0,8.981,0,w,.348,width-1.182,0xbfb5a0,M.METAL)
 if(l)for(let j=0;j<12;j++){
  const v=q.sub(w*(j+.5)/12,-1.08)
  v.pole(0,0,3.796,.038,.101,0xffdec3,M.GLOW,.082,10)
 }
}
export function accel(b,r,l){
 const f=new Frame(b,x0,z0,pi)
 floorTwo(f,l,5,step)
 clerestory(f,l,5,step)
 eyebrow(f,l,5,step)
 for(let i=0;i<=5;i++)column(f,i*step,l)
 room508(b,l)
 westSide(b,l)
 sideWalls(b,l)
 offices500(b,l)
 roof500(b,l)
 court500(b,l)
}
export function accelWalls(g){
 grounds500(g)
 cafeWalls(g)
 const f=new Frame(null,x0,z0,pi)
 for(let i=0;i<=5;i++)g.rect(f,step*i,-.411,.687,.956,.072)
 const v=new Frame(null,arcade,cowperZ,pi/2)
 for(let i=0;i<4;i++)g.rect(v,sw*i,-.398,.667,.948,.079)
 g.rect(v,15.449,-1.321,5.683,1.238,.139)
 const q=new Frame(null,x0,rear,-pi/2)
 for(let i=0;i<4;i++)g.rect(q,(rear-z0)*i/4,-.397,.684,.959,.078)
}
export function arcadeGuests(stand){
 stand(new Frame(null,521.496,15.03,1.408),29)
 stand(new Frame(null,521.663,16.118,-1.681),28)
}

function cowperLobby(b,l){
 const f=new Frame(b,522.611,21.907,pi/2),R=rng(548.5)
 const q=new Frame(b,528.784,21.898,pi)
 const extent=6.173
 q.box(extent/2,.098,-3.011,extent,.141,6.102,fog,M.TERRAZZO)
 q.box(extent/2,3.715,-3.058,extent,.193,6.183,0xb59c82,M.MAPLE)
 entry(q,3.781,0,2.36,3.672,gray,l,'500',true,2.597,.163,true)
 glazing(q,1.282,2.515,.163,3.637,1,gray,l,-.016,2.606,.051,.37)
 glazing(q,5.591,1.172,.166,3.64,1,gray,l,-.017,2.611,.051,.39)
 glazing(f,2.988,5.922,.163,3.676,3,gray,l,0,0,.061,.512)
 f.front(3.326,1.989,-6.132,6.742,3.714,0xb48869,M.PLANK)
 q.box(3.118,1.977,-5.963,6.287,3.731,.226,0xe9d7b9,M.LIMESTONE)
 counter(q.sub(3.277,-4.119),3.169,1.108,1.096,0x9a5332,0xeacfb6,M.PLANK)
 sign(q,3.131,2.201,-5.829,1.789,.43,'Accel',0x48423a,'Sans',687,0)
 f.box(6.936,.364,1.408,5.683,.452,1.238,0xc9b9a2,M.LIMESTONE)
 if(l){
  for(let i=0;i<11;i++)bush(f,4.536+.479*i,.56,1.398,.438,.627,0x648344,R,l)
  q.flat(3.769,.175,-.871,2.384,1.269,0x544c3e,M.FABRIC)
  for(let i=0;i<20;i++)q.flat(3.769,.178,-1.456+i*.061,2.316,.019,0x686050,M.FABRIC)
  // Slim walnut credenza, correspondence trays and recessed panel
  // lights inside the wood-paneled return, seen through both doors.
  const p=f.sub(2.842,-5.86)
  p.box(0,.57,0,3.726,.809,.483,0x825536,M.MAPLE)
  p.box(0,.977,0,3.798,.049,.502,0x5e4938,M.MAPLE)
  for(let k=-2;k<=2;k++){
   p.front(k*.717,.584,.248,.689,.706,0x976544,M.PLANK)
   p.box(.006+k*.717,.822,.277,.246,.016,.029,pewter,M.CHROME)
  }
  if(l===2)for(let k=-1;k<=1;k++){
   const a=p.sub(k*1.339,-.177)
   a.box(0,2.123,0,.945,1.373,.054,gray,M.METAL)
   a.front(0,2.123,.029,.912,1.332,fog,M.MATTE)
   a.front(0,2.136,.034,.814,1.213,k===0?0x62564b:k>0?0x75634a:0x739197,M.MATTE)
   for(let j=0;j<11;j++)a.front((j-5)*.067,2.141,.041,.014,R.b(.104,1.168),j%3?0xd4b995:0xf1d6ba,M.MATTE)
  }
  for(let i=0;i<3;i++){
   const v=q.sub(2.168,-4.127,0,1.121+i*.051)
   v.box(0,0,0,.404,.034,.276,0x886147,M.PLANK)
   v.box(0,.021,0,.376,.008,.253,0xe8ddc6,M.MATTE)
  }
  pots(q,5.323,-5.13,R,l,1.578)
  q.box(5.131,3.583,-5.145,1.364,.072,.065,0xfbe1b7,M.GLOW)
  tablet(q,3.002,-4.141,1.119,l)
  tracklights(q,2.807,-2.746,3.456,4.885,6,l)
  pots(q,.836,-4.175,R,l,1.231)
  chair(q.sub(3.728,-4.981,0,.165),l,0x664b39)
 }
}
