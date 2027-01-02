// A measured opening lives on one surveyed edge, in local metres. Keep
// the porch under the main roof, so that it reads in silhouette and casts
// the same shadow from the other side of the road.
import {Frame,edge,up} from './mesh.js'
import {M,pi,cos,sin,min,max,ceil,round,rng,tint,hypot,atan2} from './palette.js'
import {clearance,roof,roofProfile,wall} from './roof.js'
import {sash} from './carpentry.js'
import {course,transomDoor} from './woodwork.js'
import {frontGarden} from './frontgarden.js'
import {registerStoop,overhang,stairRise,bend,walkHeight} from './stoops.js'

const shade=0x41372f,rock=0x897e6e
export const wood=(f,x,y,z,w,h,d,c)=>f.box(x,y,z,w,h,d,c,M.PLANK)
export function facing(b,row,i=row[5]){
 const e=edge(row[4],i)
 return new Frame(b,e.cx,e.cz,e.a)
}

export function dividedLight(f,x,y,w,h,n,panes,c,l,z=.023,glass=0x869493){
 sash(f,x,y,z,w,h,n,c,l,panes,glass)
 if(l<2)return
 wood(f,x,y+h/2+.127,z+.073,w+.253,.035,.196,c)
 wood(f,x,y-h/2-.128,z+.037,w+.055,.067,.082,tint(c,.92))
}

function shingles(f,w,a,b,c,l){
 if(l<2)return
 // Raised lower edges and split lengths on the exposed face. Keep the
 // grain continuous across courses. The sheen comes from the material.
 const R=rng(f.x*37+f.z)
 for(let y=ceil((a+.071)/.161)*.161;y<b-.037;y+=.161){
  f.box(0,y,.006,w-.014,.012,.024,tint(c,R.b(.922,1.05)),M.PLANK,49)
  for(let x=-w/2+R.b(0,.46);x<w/2-.215;x+=R.b(.39,1.13)){
   let v=R.b(.131,.202),height=min(y-a-.007,.144)
   f.front(x+v/2,y-height*.5-.008,.007,v,height,tint(c,R.b(.81,1.19)),M.SHAKE)
  }
 }
}

export function skirt(f,x,w,base,o,l,z=0){
 const color=o.skirt??o.foundation??rock
 f.front(x,base*.5,z,w,base,color,o.skirt?o.side:o.plinth??M.STONE,null,.78)
 if(!l)return
 wood(f,x,base-.047,z+.039,w+.009,.117,.114,o.sill??o.trim)
 if(l>1&&base>.47&&w>1.434&&!o.noVents){
  const n=max(1,round(w/2.939))
  for(let j=0;j<n;j++){
   const u=x+w*((j+.5)/n-.5)
   f.front(u,base*.521,z+.012,.41,.163,shade,M.METAL)
   for(let i=-2;i<=2;i++)wood(f,u,base*.521+i*.037,z+.026,.418,.018,.047,tint(color,.82))
  }
 }
}

function panel(f,x,w,B,H,o,l){
 if(w<.005)return
 const {side,color,trim}=o
 const q=f.sub(x,0)
 q.front(0,(B+H)/2,0,w,H-B,color,side,null,[.87,.86,.736,.736])
 skirt(q,0,w,B,o,l)
 if(w<.082)return
 if(side===M.SHAKE)shingles(q,w,B+.025,H,color,l)
 if(side===M.CLAP)course(q,0,0,w,B+.039,H-.013,color,l,o.lap??.155)
 if(l&&side===M.CLAP&&!o.flushTrim)for(let s of [-1,1])wood(q,s*(w/2-.047),.5*(B+H),.021,.1,H-B,.072,trim)
}

// Recess the ground floor between a and b. The open end, if any, turns
// under a return wall. Side windows are limited to the remaining wall.
export function porch(f,w,profile,o,l){
 const {inset:[a,b,D],base:B,ceiling:H,trim}=o
 const m=(a+b)/2,W=b-a
 if(o.archedEave){
  // Carry the side walls up to the scanned slopes. Leave the balcony
  // open right up to the underside of its own curved roof.
  const left=profile.filter(([x])=>x<a),right=profile.filter(([x])=>x>b)
  left.push([a,clearance(profile,a)])
  right.unshift([b,clearance(profile,b)])
  for(const part of [left,right])wall(f,part,H,o.color,o.side,null)
 }else if(!o.openSky)wall(f,profile,H,o.color,o.side,null)
 panel(f,(a-w/2)/2,a+w/2,B,H,o,l)
 panel(f,(b+w/2)/2,w/2-b,B,H,o,l)
 const rear=f.sub(0,-D)
 panel(rear,m,W,B,H,o,l)
 const floor=o.deck??0x87644d
 f.box(m,B*.5-.021,-D*.5,W-.006,B-.042,D-.016,o.foundation??rock,M.STONE)
 f.box(m,B-.039,.034-D*.5,W+.01,.096,D+.088,floor,o.deckMaterial??M.PLANK)
 f.box(m,B-.107,.056,W+.033,.094,.081,o.sill??trim,M.PLANK)
 if(!o.openSky){
  f.box(m,H-.038,.021-D*.5,W+.068,.087,D+.133,tint(trim,.86),M.PLANK)
  wood(f,m,H-.111,.034,W+.159,.174,.167,trim)
  if(l){
   wood(f,m,H-.193,.034,W+.176,.044,.183,tint(trim,.843))
   wood(f,m,H-.021,.105,W+.238,.053,.124,trim)
  }
 }
 if(l===2){
  const n=round(W/(o.deckMaterial===M.STONE?.63:.124))
  for(let i=1;i<n;i++)f.flat(a+W*i/n,B+.014,-D*.5+.056,.009,D+.037,tint(floor,.718),o.deckMaterial??M.PLANK)
  const k=round(D/.12)
  if(!o.openSky)for(let j=1;j<k;j++)wood(f,m,H-.077,-j*D/k,W,.021,.017,tint(trim,.705))
 }
 const reveal=(side,x,closed)=>{
  const q=f.sub(x,-D/2,side*pi/2)
  if(closed)panel(q,0,D,B,H,o,l)
  else if(!o.openSky)wood(q,0,H-.113,0,D+.013,.193,.152,trim)
  return q
 }
 const left=reveal(-1,a,a>-w/2+.02),right=reveal(1,b,b<w/2-.02)
 return {left,right,rear}
}

function sideWall(f,w,p,o,l,street,start,end,opening){
 const {base:B,color,side,trim}=o
 const x0=start-w*.5,x1=w*.5-end
 const top=clearance(p,0,w)-.262
 if(start||end){
  // A projecting porch with its own roof has no second-storey wall
  // along the open sides of the deck.
  if(!o.portico)wall(f,p,o.ceiling,color,side,null)
  if(x1<=x0+.005)return
  panel(f,(x0+x1)/2,x1-x0,B,o.ceiling,o,min(l,1))
 }else{
  wall(f,p,B,color,side,null)
  f.front(0,B/2,0,w,B,o.skirt??o.foundation??rock,o.skirt?side:o.plinth??M.STONE,null,.835)
  if(l)wood(f,0,B-.046,.032,w+.022,.118,.092,o.sill??trim)
 }
 const length=x1-x0
 if(length<1.894||top<B+1.628)return
 if(l&&!start&&!end&&side===M.CLAP&&!o.flushTrim)for(let x of [x0+.062,x1-.062]){
  let H=max(1.142,clearance(p,x,.117)-B-.111)
  wood(f,x,B+H*.5,.024,.116,H,.079,trim)
 }
 if(opening===false)return
 if(opening){
  const [x,y,width,h,n,panes,c]=opening
  dividedLight(f,x,y,width,h,n,panes,c,l)
  return
 }
 const n=max(1,round(length/(o.spacing??3.662))),span=length/n
 for(let j=0;j<n;j++){
  const high=j%3===2&&n>=4
  const x=x0+span*(j+.5),h=min(high?.686:1.433,top-B-.866)
  const W=min(span-.51,high?1.179:j%2===1?1.513:1.016)
  const y=B+min(2.19,top-B-.127)-h*.5
  sash(f,x,y,.021,W,h,W>1.39?2:1,o.casing??trim,street?l:min(l,1),o.panes??1,o.glass)
 }
}

// Keep an observed front free of an inferred ridge flue. Flues and vents
// that were actually visible are placed by the caller.
export function cottage(b,row,o,l){
 const [,,,,p,iz,,visible]=row
 const e=edge(p,iz),front=facing(b,row),n=p.length/2
 const [a,bx,D]=o.inset??[0,0,0]
 for(let i=0;i<n;i++)if(i!==iz){
  const f=facing(b,row,i),w=edge(p,i).w
  const start=i===(iz+1)%n&&bx>=e.w/2-.02?D:0
  const end=(i+1)%n===iz&&a<=-e.w/2+.02?D:0
  sideWall(f,w,roofProfile(row,i,w),o,l,visible.includes(i),start,end,o.sideLights?.[i])
 }
 roof(b,row,l,{...o,finish:o.finish??M.ROOF,chimney:false})
 const profile=roofProfile(row,iz,e.w)
 if(!o.inset){
  wall(front,profile,o.ceiling,o.color,o.side,null)
  panel(front,0,e.w,o.base,o.ceiling,o,l)
  return {f:front,w:e.w}
 }
 return {...porch(front,e.w,profile,o,l),f:front,w:e.w}
}

export function doorLight(f,x,B,paint,c,l,n=3,z=.018){
 transomDoor(f.sub(x,0),z,B,paint,c,l,n)
 if(l===2){
  const q=f.sub(x,z,0,B)
  if(!n){
   // Solid leaves have no transom hardware. Stand the plate proud of the
   // raised panels and turn the knob out toward the street.
   q.box(.42,1,.185,.089,.249,.078,0x594830,M.METAL)
   q.box(.42,1,.226,.068,.206,.013,0xa6864c,M.METAL)
   q.ball(.42,.962,.268,.047,0xc1a262,M.METAL)
   q.front(.42,1.063,.235,.019,.032,shade)
  }
  q.front(0,.008,.247,.924,.017,shade)
  q.box(0,.014,.493,.891,.034,.471,0x957453,M.FABRIC,31)
  for(let s of [-1,1])q.flat(0,.034,.496+.172*s,.872,.018,shade,M.FABRIC)
 }
}

export function squarePost(f,x,z,b,h,w,c,l){
 wood(f,x,(b+h)*.5,z,w,h-b,w,c)
 if(!l)return
 wood(f,x,b+.121,z,w+.056,.242,w+.054,c)
 wood(f,x,h-.081,z,w+.083,.16,w+.082,c)
 if(l===2){
  wood(f,x,b+.251,z,w+.089,.039,w+.09,tint(c,.901))
  wood(f,x,h-.153,z,w+.11,.036,w+.108,tint(c,.948))
  wood(f,x,h-.197,z,w+.037,.043,w+.04,tint(c,.872))
 }
}

// Use accumulated length through each turn so the grain of the walk
// stays continuous across the optional brick bands.
/** @param {Frame} f @param {import('../types/geometry.js').Detail} l
 * @param {import('../types/geometry.js').PlanPoint[]} points
 * @param {number} w @param {number} c @param {boolean} [bands]
 * @param {import('../types/geometry.js').Material} [material]
 */
export function gardenWalk(f,l,points,w,c,bands=false,material=M.CONCRETE){
 if(!l)return
 let length=0,prev
 for(let j=1;j<points.length;j++){
  const [a,b]=points[j-1],[u,v]=points[j],n=round(hypot(u-a,v-b)/.28)
  for(let i=j===1?0:1;i<=n;i++){
   const t=i/n,x=bend(a,u,t),z=b+(v-b)*t
   const angle=atan2(6*t*(1-t)*(u-a),v-b)
   const pt=s=>f.p(x+s*.5*w*cos(angle),walkHeight,z-s*.5*w*sin(angle))
   const L=pt(-1),R=pt(1)
   if(prev){
    let d=length+hypot(x-prev.x,z-prev.z)
    f.b.quad(prev.R,prev.L,L,R,c,material,up,[0,length/1.87,w/1.87,d/1.87])
    if(bands&&l===2&&i===n&&j<points.length-1){
     f.flat(x,.148,z,w,.134,0xa35e45,M.BRICKWALK)
     for(let k=1;k<10;k++)f.flat(x+w*(k*.1-.5),.15,z,.012,.136,0xc6bfad,M.CONCRETE)
    }
    length=d
   }
   prev={x,z,L,R}
  }
 }
}

export function frontWalk(f,o,l,nav){
 const {base:B,step:[x,w,n,t],depth}=o
 const d=n*t,rail=o.rail,side=rail==='box'
 const paint=o.railColor??o.trim,c=o.treads??0xa49b8d
 if(nav){
  if(o.walkable&&nav.stoops)registerStoop(nav.stoops,nav,f,o)
  else nav.rect(f,x,(d+.103)*.5,w+(rail?.342:.032),d+.121,.047)
  return
 }
 const q=f.sub(x,overhang),rise=stairRise(B,n,o.stepBase)
 const fullFlight=l||o.walkable
 for(let i=0;i<(fullFlight?n:1);i++){
  const top=B-i*rise,z=fullFlight?t*(i+.5):d*.5
  if(o.walkable&&!l){
   // The far mesh omits the cap. Include its height and projecting
   // edge in the tread so the silhouette stays on the walking surface.
   q.box(0,top*.5+.025,z+.012,w+.031,top-.037,t+.024,c,o.stepMaterial??M.CONCRETE,29)
  }else q.box(0,top*.5+.02,z,w,top-.047,fullFlight?t:d,c,o.stepMaterial??M.CONCRETE,29)
  if(l){
   q.box(0,top-.016,z+.007,w+.031,.045,t+.035,tint(c,1.14),o.nosingMaterial??M.STONE,53)
   if(l===2)q.front(0,top-.058,z+t/2+.004,w-.005,.028,tint(c,.783))
  }
 }
 const walk=depth-d+.246
 if(l&&!o.curved&&walk>.046){
  const color=o.walk??0xbdb3a2
  q.flat(0,.143,d+walk/2,w-.084,walk,color,o.walkMaterial??M.CONCRETE)
  if(l===2&&o.walkMaterial!==M.BRICKWALK)for(let z=d+1.117;z<d+walk-.157;z+=1.127)
   q.flat(0,.147,z,w-.086,.012,tint(color,.702),M.CONCRETE)
 }
 if(!rail)return
 for(let s of [-1,1]){
  const u=s*(w/2+(side?.123:.043))
  if(side){
   const h=B*.49+.373
   wood(q,u,h*.5,.493*d,.223,h,d+.039,paint)
   wood(q,u,h,.493*d,.291,.072,d+.073,tint(paint,1.131))
   if(l){
    q.box(u,(B+.441)*.5,.034,.343,B+.386,.346,0xab9680,M.SHAKE)
    wood(q,u,B+.441,.021,.406,.067,.42,paint)
    wood(q,u,B+.374,.034,.371,.061,.38,tint(paint,.862))
   }
   continue
  }
  const thin=rail==='iron',post=thin?.039:.099,bar=thin?.045:.075
  for(let Z of [d-.073,.031]){
   const height=Z>.1?1.043:B+.842
   wood(q,u,.5*height,Z,post,height,post,paint)
   if(l&&!thin)wood(q,u,height,Z,post+.04,.043,post+.039,paint)
  }
  const high=B+.812,low=1.018
  q.beam([u,high,-.027],[u,low,d+.015],bar,bar*1.218,paint,thin?M.IRON:M.PLANK)
  if(!thin&&l){
   q.beam([u,B+.157,-.031],[u,.347,d-.017],.079,.083,paint,M.PLANK)
   for(let j=1,m=round(d/.143);j<m;j++){
    const v=j/m
    wood(q,u,high+(low-high)*v-.354,v*d,.039,.686,.039,paint)
   }
  }
 }
}

// Keep the side boundaries and the surveyed drive registered with the
// same curb ramps as the rest of the block. Only the approach is new.
export function yard(f,row,o,l,nav){
 const site=row[11], [depth,,,drive]=site[2]
 if(o.step){
  const landing=o.landing??0
  frontWalk(f.sub(0,landing),{...o,depth:depth-landing},l,nav)
 }
 frontGarden({site,f,door:true,id:row[0],customWalk:true,ds:row[6],depth,drive,
  driveHead:o.driveHead,driveMaterial:o.driveMaterial??M.CONCRETE,twinStrips:o.twinStrips??false},o,l,nav)
}

// Three glazed faces sit proud of the water table. The two returns may
// be square, as on the cedar cottage, or angled, as on the clapboard bay.
export function oriel(f,o,l,x,y,h,span,back,projection,count,panes,c){
 const front=span/2,root=back/2,dy=h/2+.128
 const corners=[[-root,-.011],[-front,projection],[front,projection],[root,-.011]]
 const head=y+dy,base=y-dy
 for(let i=0;i<3;i++){
  const [a,b]=corners[i],[u,v]=corners[i+1]
  const q=f.sub(x+(a+u)/2,(b+v)/2,atan2(v-b,u-a))
  const W=hypot(u-a,v-b)
  q.front(0,(head+base)/2,0,W,head-base,o.color,o.side)
  const width=W-(i===1?.169:.112)
  sash(q,0,y,.032,width,h,i===1?count:1,c,l,panes,o.glass)
  wood(q,0,base+.049,.096,W+.107,.105,.231,c)
  wood(q,0,head-.043,.069,W+.104,.106,.195,c)
  if(l){
   wood(q,0,head+.031,.099,W+.139,.057,.193,tint(c,1.079))
   wood(q,0,base-.032,.049,W+.067,.061,.142,tint(c,.856))
  }
 }
 for(let s of [-1,1]){
  wood(f,x+front*s,y,projection+.041,.092,head-base,.095,c)
  if(l)f.beam([x+(front-.165)*s,base-.293,.032],
   [x+(front-.165)*s,base-.084,projection*.823],.079,.109,c,M.PLANK)
 }
 for(let [u,side] of [[head,1],[base,-1]]){
  const [a,b,c1,d]=corners.map(([a,b])=>f.p(x+a,u,b))
  f.b.quad(a,b,c1,d,c,M.PLANK,[0,side,0])
 }
}

// A projecting cap, stepped fascia and gutter line, separated in depth
// from the edge generated by the survey.
export function fascia(q,x,w,y,c,l){
 wood(q,x,y,.063,w,.127,.144,c)
 if(!l)return
 wood(q,x,y+.074,.109,w+.116,.037,.167,tint(c,1.042))
 wood(q,x,y-.088,.044,w+.032,.042,.123,tint(c,.8))
}
