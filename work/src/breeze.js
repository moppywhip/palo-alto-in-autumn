// A seed belongs to a particular tree. Evaluating its trajectory in world time
// means it keeps falling when the player turns around or leaves the block.
import {Batch,Frame,up,unit,add,mul,sub} from './mesh.js'
import {M,pi,TAU,abs,cos,sin,hypot,rng,floor,round,min,max,clamp,smooth,mix,tint,blend} from './palette.js'
import {treeHue} from './forest.js'
import {measuredRecords,firstMeasured,avenueRoot,alongProfile,trunkProfile} from './avenueSurvey.js'
import {identity} from './botany.js'
import {bladeId,bladeBank,widthOf,lengthOf} from './leaf.js'
// Own a small moving asset per outline. The asset IDs 14..63 are reserved
// for trains and people. The material/UV banks match the sidewalk meshes.
const air=[26,28,29,30,34,38,40,42,43,45,46,49,18,14,12,15]
export const leafCatalog=[12,13,...air.map((_,j)=>70+j)]
export function fallingShape(k,r){
 const one=r()>.51?1:0
 if(k===8)return 70+one
 if(k===1)return 72+one
 if(k===11)return 74
 if(k===16)return 75
 if(k===18)return 76+one
 if(k===17)return 78
 if(k===15)return 79+one
 if(k===5)return 81
 if(k===9||k===2||k===13||k===10||k===14)return 82+one
 if(k===3)return 84+one
 return 12+one
}
export function curl(shape,l){
 const b=new Batch(48),n=l===2?4:l?3:1
 const index=shape<70?(shape===12?2:7):air[shape-70],bank=bladeBank(index),w=widthOf(index)
 b.space((n+1)*(n+1),n*n*6)
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
  const u=i/n,v=j/n,a=u*2-1,d=v*2-1
  let y=.106*(a*a+.58*d*d)+.037*a*d
  let p=[a*.5*w,y,.54*d],normal=unit(-a*.39,1,-d*.232)
  let k=b.vert(p,normal,0xfff4dc,bladeId(index),u+bank,v)
  if(i&&j){b.idx(k-n-2,k-1,k);b.idx(k-n-2,k,k-n-1)}
 }
 return b
}
const colors=[0xfbaa32,0xb84920,0xedc552,0xbf7331,0xe9772d,0xf29d46,0xefa91b]
export class Breeze{
 constructor(world){
  this.nav=world.nav
  this.trees=new Map()
  for(let t of world.data.t){
   if(t[2]===4||t[2]===7)continue
   const k=floor(t[0]/24)*10000+floor(t[1]/24)
   if(!this.trees.has(k))this.trees.set(k,[])
   this.trees.get(k).push(t)
  }
  this.active=[]
  this.crowns=new Map()
  this.down=[]
  this.clock=-1
  this.x=this.z=1e4
 }
 nearby(px,pz){
  this.x=px;this.z=pz
  const list=this.active=[],old=this.crowns
  this.crowns=new Map()
  // Search past the visible radius. A broad crown and a long descent
  // can put a blade well downwind of its tree by the next refresh.
  for(let i=floor((px-76)/24);i<=floor((px+76)/24);i++)
   for(let j=floor((pz-76)/24);j<=floor((pz+76)/24);j++){
    let rec=this.trees.get(i*10000+j)
    if(!rec)continue
    for(let tree of rec){
     let [x,z,kind,h,r,diam,side]=tree
     if(hypot(x-px,z-pz)>67+min(9,r))continue
     // Keep the previous poses of trees shared by both neighborhoods.
     const cached=old.get(tree)
     if(cached){this.crowns.set(tree,cached);list.push(...cached);continue}
     const shoots=[]
     this.crowns.set(tree,shoots)
     const species=identity(tree)
     const low=z< -436,root=low?min(0,this.nav.height(x,z)):0
     let a=rng(x*17.32-z*2.81),base=treeHue(tree),oak=kind===3||kind===5||species===16||species===17||species===11
     let n=oak?1:species===8?12:side===2?12:side===1||side===4?7:5
     const tips=tree[10]&&measuredRecords[tree[10]-firstMeasured][8]
     for(let k=0;k<n;k++){
      let color=blend(base,a.pick(colors),oak?.765:a.b(.13,.606))
      let angle=a()*TAU,p=a.b(.22,.852)*r
      let u=x+p*cos(angle),v=z+p*sin(angle)
      if(side===2)v=mix(v,z-.84*Math.sign(z),.217)
      let height=clamp(h*a.b(.343,.693),4.15,9.74),fall=height*a.b(1.1,1.775),cycle=fall*a.b(1.188,2.183)
      if(tips){
       // Start at a real shoot, including a lopsided crown. Avoid
       // liberating leaves above a roof behind a cut-back branch.
       const [dx,dy,dz]=a.pick(tips)
       u=x+dx*.01;v=z+dz*.01;height=dy*.01
       fall=height*a.b(1.1,1.775);cycle=fall*a.b(1.188,2.183)
      }
      // Shoots over the creek need time to reach a bed below street
      // level before the next generation starts at the branch.
      if(low)cycle=max(cycle,fall*(1+9/height))
      shoots.push({x:u,z:v,height,root,fall,cycle,offset:a()*cycle,curve:a.b(1.1,2.6),phase:a()*TAU,skew:a.b(1.65,4.3),
       width:lengthOf(species)*a.b(.723,1.126),shape:fallingShape(species,a),color,bias:a.b(-.454,.72)})
     }
     list.push(...shoots)
    }
   }
 }
 update(out,px,pz,time){
  if(abs(this.x-px)>6||abs(this.z-pz)>6)this.nearby(px,pz)
  const last=this.clock
  this.clock=time
  const reset=time<last||time-last>.18
  if(time<last||time-last>1.25)this.down.length=0
  let speed=.844+.192*cos(time*.46)+.177*sin(.817*time)
  for(let e of this.active){
   if(abs(e.x-px)>45+.76*e.fall||abs(e.z-pz)>45+.27*e.fall)continue
   let age=(time+e.offset)%e.cycle
   const cycle=floor((time+e.offset)/e.cycle)
   if(reset)e.landed=-1
   if(e.landed===cycle)continue
   let t=age/e.fall
   if(t>1.16&&e.z> -436)continue
   let x=e.x+(.415+e.bias*.38)*age,z=e.z+e.bias*age*.34
   const phase=time*.874+e.phase+e.z*.041
   let s=sin(phase),wave=sin(e.curve*age+e.phase),h=cos(e.curve*age+e.phase)
   // Start attached to the shoot, then catch the travelling breeze.
   const drift=smooth(0,1.36,age)
   x+=drift*(.423*wave+.706*s+.286*sin(phase*2.41))
   z+=drift*(.617*h+.317*cos(phase)-.149*cos(phase*1.93))
   let t2=(x-px)**2+(z-pz)**2
   if(t2>42*42)continue
   // Oscillatory lift opposes the descent at the edges of the drift.
   let y=e.root+e.height*(1-t)+drift*(.176*(1-h*h)+.094*speed*sin(phase*2.097))
   const floorY=y<1.36?this.nav.height(x,z):.086
   const base=floorY+(abs(floorY)<.015?.015:.007)
   let az=e.phase+time*.686+.533*wave
   let seen=!reset&&e.time===last&&age>=e.age
   if(y<=base){
    // Only deposit a leaf we actually watched land. Keep its model,
    // pigment, scale, and complete final pose after the next one falls.
    e.landed=cycle
    if(!seen||t2>34*34||time===last||e.Y<base-.055||this.down.length>=320)continue
    const d=1/(time-last)
    const u=(x-e.X)*d,v=(z-e.Z)*d,k=min(1,1.36/max(.01,hypot(u,v)))
    // Reserve space for new arrivals in dense groves. Vary the lifetime
    // on arrival, never by dropping an already visible leaf at the cap.
    const duration=(19+2.9*e.phase)*mix(1,.414,smooth(171,277,this.down.length))
    this.down.push({...e,x,z,bearing:az,y:base,ground:floorY,u:u*k,v:v*k,at:time,until:time+duration})
    continue
   }
   let settle=smooth(base,base+.366,y)
   let tilt=(1.21*sin(age*e.skew+phase)+.642*h)*settle,bend=(wave*.646+cos(age*5)*.262)*settle
   // The player's map position is not the lens. A leaf several metres
   // overhead can pass through that column and still be in full view.
   // Match the shorter litter draw distance over the last metre of fall.
   const reach=mix(smooth(34*34,24*24,t2),smooth(42*42,31*31,t2),smooth(base+.023,base+.94,y))
   const size=e.width*smooth(0,.355,age)*reach
   if(size<.005)continue
   this.emit(out,e,x,y,z,az,tilt,bend,size,time,seen)
   e.age=age
  }
  let kept=0
  const pressure=4*smooth(206,280,this.down.length)*clamp(time-last,0,.18)
  for(let e of this.down){
   let t=time-e.at,dist=(px-e.x)**2+(pz-e.z)**2
   if(dist>34*34)continue
   // Let nearby blades lie until the walker passes. Ageing only removes
   // old leaves behind or well away from the walker. Bound long idle shots.
   if(time>e.until)continue
   if(dist<9*9&&e.until-time>3.5&&this.down.length<247)e.until=max(e.until,time+4)
   // Free distant spots first, giving every leaf its full fade.
   if(pressure&&dist>12*12&&e.until-time>3.5)e.until=max(time+3.5,e.until-pressure)
   const size=e.width*smooth(34*34,24*24,dist)*smooth(0,3.5,e.until-time)
   if(size<.004)continue
   this.down[kept++]=e
   // The tip rebounds once, then slides a few centimetres. Never glide
   // unsupported over a kerb or climb onto a higher piece of paving.
   let hop=max(0,1-t/.293),x=e.x,z=e.z
   if(hop||!e.done){
    const drift=(1-Math.exp(-min(t,.293)*11.63))*.084
    x+=e.u*drift;z+=e.v*drift
    const grade=this.nav.height(x,z)
    if(abs(grade-e.ground)>.021){x=e.X;z=e.Z;e.u=e.v=0;e.x=x;e.z=z}
    else e.y=grade+(abs(grade)<.015?.015:.007)
    if(!hop){e.x=x;e.z=z;e.done=true}
   }
   const bounce=hop?max(.000001,hop*sin((1-hop)*pi)):0
   this.emit(out,e,x,e.y+bounce*.022,z,e.bearing+(.221+.07*e.bias)*(1-hop*hop),
    bounce*.261,bounce*.136,size,time,e.time===last||t===0)
  }
  this.down.length=kept
 }
 emit(out,e,x,y,z,az,tilt,bend,size,time,seen){
  // Both tilt axes fit into an exact 24-bit integer in the actor stream.
  const axes=round((tilt+2)*1023.75)+round((bend+2)*1023.75)*4096
  if(seen)out.push(e.shape,x,y,z,az,e.color,size,3,tilt,bend,e.axes,e.size,e.X,e.Y,e.Z,e.az)
  else out.push(e.shape,x,y,z,az,e.color,size,3,tilt,bend,axes,size,x,y,z,az)
  e.X=x;e.Y=y;e.Z=z;e.az=az;e.size=size;e.axes=axes;e.time=time
 }
}
// Match the procedural centre-line of the London plane trunks in forest.js,
// including the rotation and taper for each planted tree. Cable and bulbs
// are separate, so only the small lamps bloom toward dusk.
export function stringLights(b,t,l){
 const [x,z,k,h,r,d,sw]=t
 if(!l||k!==0||t[7]!==3&&(sw!==2||abs(z)>11||x< -93||x>678))return
 const profile=t[10]&&trunkProfile(t[10]),root=avenueRoot(t)
 const a=rng(x+z*100),variant=floor(a()*6),phi=-a()*TAU
 let q=rng(11027+variant*219)
 q();const lean=q.b(.35,.93),ori=q.b(0,TAU)+phi
 const R=r/6*1.116,width=.241*R,H=max(h,7.75)/14
 const nodes=[[.48,.03,ori,1.17],[1.57,lean*.16,ori,1],[4.61*.82,lean*.42,ori+.33,.975],[4.61*1.14,lean*.56,ori+.3,.908],[4.61+2.13,lean*.82,ori+.48,.78]]
 let light=rng(x*1.79+z*2.491),n=l===2?254:134,turns=light.b(11.8,15.74),lo=light.b(.81,1.493)
 const high=profile?profile.fork-.149:5.744
 if(profile){lo=min(lo,high*.332);turns=(high-lo)*light.b(3.86,5.11);n=2*round(clamp(turns*(l===2?11.7:5.82),43,232))}
 let prev
 for(let i=0;i<=n;i++){
  let t=i/n,alt=mix(lo,high,t)
  let j=1;while(j<nodes.length-1&&alt>nodes[j][0])j++
  let A=nodes[j-1],B=nodes[j],v=clamp((alt-A[0])/(B[0]-A[0]))
  let u=mix(A[1]*cos(A[2]),B[1]*cos(B[2]),v),w=mix(A[1]*sin(A[2]),B[1]*sin(B[2]),v)
  const ang=t*TAU*turns+phi,s=sin(ang),c=cos(ang)
  let rad=width*mix(A[3],B[3],v)*1.079+.012
  let X=x+u*R+c*rad,Y=.067+alt*H+sin(ang*1.8)*.018+max(0,1-H)*4.04*smooth(.16,3.8,alt)*(1-smooth(4,13.74,alt)),Z=z+w*R+s*rad
  if(profile){
   let [dx,dz,r]=alongProfile(profile.line,alt)
   let outer=r*1.072+.008
   X=x+dx+c*outer;Z=z+dz+s*outer;Y=root+alt+.007*sin(ang*1.8)
  }
  let p=[X,Y,Z]
  if(prev&&l===2)b.tube(prev,p,.0035,.0035,0x292b23,74,4,false)
  prev=p
  if(i%2===0&&l===2)continue
  let col=light.pick([0xffdeb0,0xffc96d,0xfff2df,0xffd893])
  if(l===2){
   // A short moulded rubber socket connects the glass to the cord.
   const sag=.018+.012*sin(ang*.783)
   let socket=[X+c*.014,Y-sag*.523,Z+s*.014]
   let bulb=[X+c*.019,Y-sag,Z+s*.019]
   b.tube(p,socket,.0081,.0074,0x2f3126,74,5,false)
   b.ball(bulb,.0123,.0167,.0123,col,73,5,3)
   continue
  }
  let m=.0187
  let start=[X+c*.017,Y-.017,Z+s*.017]
  const top=add(start,[0,m*1.41,0]),bottom=sub(start,[0,m*1.22,0])
  let points=[[m,0,0],[0,0,m],[-m,0,0],[0,0,-m]].map(q=>add(q,start))
  for(let a=0;a<4;a++){
   const i=points[a],j=points[(a+1)%4]
   b.tri(i,top,j,col,73)
   b.tri(i,j,bottom,col,73)
  }
 }
}
