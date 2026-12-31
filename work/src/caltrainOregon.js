// The Oregon Expressway flyovers and 1950s cloverleaf. The upper roadway
// is part of the street survey. Each lower triangle is shared by both
// foot and tyre heights, including the two accessible ends north of Oregon.
import {Frame,T,normal,segment,sub,up} from './mesh.js'
import {M,abs,ceil,floor,hypot,max,min,mix,pi,round} from './palette.js'
import {islandWalls,oregonPaint} from './caltrainOregonPaint.js'
import {returnLandscape,returnWalls} from './caltrainOregonEdge.js'

const clay=0xa19888,cement=0xb1a998,shadow=0x605e58,steel=0x77807e,galvanised=0xb6b9af
const guarded=new WeakMap()
function surfaces(record){
 if(guarded.has(record))return guarded.get(record)
 const all=[],playable=[],levels=[]
 for(const [kind,ring] of record.paving){
  const pts=[],v=[]
  for(let i=0;i<ring.length;i+=3){
   pts.push(ring.slice(i,i+3))
   v.push(new T.Vector2(ring[i],ring[i+2]))
  }
  for(const [k,j,i] of T.ShapeUtils.triangulateShape(v,[])){
   const a=pts[i],b=pts[j],c=pts[k],n=normal(sub(b,a),sub(c,a))
   const x=min(a[0],b[0],c[0]),X=max(a[0],b[0],c[0])
   const z=min(a[2],b[2],c[2]),Z=max(a[2],b[2],c[2])
   const face={kind,a,b,c,n,x,z,X,Z}
   all.push(face)
   for(let r=floor((z-2580)/7);r<=floor((Z-2580)/7);r++)(levels[r]??=[]).push(face)
   if(kind===4&&z<=2644.005)playable.push(face)
  }
 }
 const scene={all,playable,levels}
 guarded.set(record,scene)
 return scene
}
export function oregonGrade(record,x,z){
 if(z<2580||z>2644.005||x< -181||x> -105||!record)return null
 return surface(surfaces(record).playable,x,z)
}
function surface(faces,x,z){
 for(const p of faces){
  if(x<p.x||x>p.X||z<p.z||z>p.Z)continue
  const {a,b,c,n}=p
  if((b[0]-a[0])*(z-a[2])-(b[2]-a[2])*(x-a[0])>.00001||
     (c[0]-b[0])*(z-b[2])-(c[2]-b[2])*(x-b[0])>.00001||
     (a[0]-c[0])*(z-c[2])-(a[2]-c[2])*(x-c[0])>.00001)continue
  return a[1]-(n[0]*(x-a[0])+n[2]*(z-a[2]))/n[1]
 }
 return null
}
// Loose leaves can drift well over the retaining wall, even on the side
// past the player boundary. Follow the weather surface on both decks.
export function oregonLeafGrade(nav,x,z){
 if(x< -422||x> -30||z<2580||z>2904)return null
 if(x> -326&&x< -300&&z>=2793&&z<=2832&&nav.skin(x,z)!==0)return null
 if(x>=-201.013&&x<=-188.25&&z>=2701&&z<=2753.64)return .117
 if(x> -166&&x< -144&&z>=2678&&z<=2720&&nav.skin(x,z)!==0)return null
 if(x> -236&&x< -218&&z>2735&&z<2760&&nav.skin(x,z)===6)return null
 const rows=surfaces(nav.city.oregon).levels[floor((z-2580)/7)]
 return rows?surface(rows,x,z):null
}
function pavement(b,{kind,a,b:q,c,n}){
 const median=kind===3
 const x=(a[0]+q[0]+c[0])/3
 const shade=median?.68:.74+.21*min(1,abs(x+183)/71)
 b.tri(a,q,c,median?0x897e6c:kind===4?0x6d6a65:0x88847d,median?M.GRAVEL:M.ROAD,n,
       [a[0]/6,-a[2]/6,q[0]/6,-q[2]/6,c[0]/6,-c[2]/6],shade)
}
function fence(f,y,h,l,cap=true){
 const w=f.len,c=0x6e7674
 if(w<.05)return
 f.front(0,y+h*.5,0,w,h,c,M.FENCE,[64,0,64+w/2.22,h/2.28])
 f.box(0,y+h-.008,0,w+.024,.042,.043,steel,M.METAL)
 if(!l)return
 const n=max(1,ceil(w/3.16))
 for(let k=0;k<n;k++){
  const x=-w*.5+w*k/n
  f.box(x,y+h*.5,0,.071,h+.047,.069,steel,M.METAL)
  if(l===2)f.box(x,y+h+.026,0,.084,.037,.084,galvanised,M.METAL,31)
 }
 if(cap)f.box(0,y+.027,0,w,.034,.033,steel,M.METAL)
}
function wall(b,[x,y,z,X,Y,Z,covered],l){
 const f=segment(b,x,z,X,Z),w=f.len
 const top=covered?-1.061:.174
 const a=[x,y-.072,z],c=[X,Y-.072,Z]
 const finish=abs(x+193)<39||x< -164?0x9d968c:0x948f83
 b.quad(a,c,[X,top,Z],[x,top,z],finish,M.CONCRETE,null,null,[.52,.52,.911,.911])
 if(covered)return
 f.box(0,.111,0,w+.025,.142,.272,cement,M.CONCRETE)
 // A woven fence protects the open drops alongside the two platforms.
 // The lower arms carry a short steel crash rail instead.
 if(x< -350&&min(y,Y)>-.39)return
 const nearRail=x< -165&&z<2779||x< -186&&max(x,X)> -370
 if(nearRail)fence(f,.184,1.901,l)
 else{
  f.box(0,.837,0,w+.028,.241,.116,steel,M.METAL)
  const k=max(1,ceil(w/3.61))
  for(let i=0;i<k;i++)f.box(w*(i/k-.5),.502,0,.107,.792,.096,shadow,M.METAL)
 }
 if(!l)return
 // Tall cast-in-place panels, their pour joints and a shallow ledge
 // above the drain. Break the darkening at the change in wall finish.
 const h=-max(y,Y)
 // Taper the gutter in at street grade. The kerb starts shallow on
 // the approach and reaches full depth halfway down the entrance.
 const end=(u,a,s)=>f.p(u,a+.177*min(1,max(.048,-a/.715)),s)
 const a0=end(-w/2,y,-.183),a1=end(-w/2,y,.183)
 const b0=end(w/2,Y,-.183),b1=end(w/2,Y,.183)
 b.quad(a1,b1,b0,a0,0xa49d8e,M.CONCRETE,up)
 for(const s of [-1,1]){
  const v=.183*s
  b.quad(f.p(-w/2,y-.036,v),f.p(w/2,Y-.036,v),end(w/2,Y,v),end(-w/2,y,v),0x908980,M.CONCRETE)
 }
 if(h<.55)return
 const n=max(1,round(w/5.7))
 for(let j=0;j<n;j++){
  const d=j/n,u=w*(d-.5),H=mix(-y,-Y,d)
  f.box(u,-H*.5,0,.021,H,.041,0x726d61,M.CONCRETE,3)
 }
 for(let H=-1.25;H>-h+.21;H-=1.26)f.box(0,H,0,w,.016,.033,0x857e70,M.CONCRETE,3)
}
function median(b,[x,y,z,X,Y,Z,d,D],l){
 // Section stations are measured at a common x. Offsetting a stripe
 // along the local normal changes x too, raising it off a diagonal road
 // or burying it on the uphill side. Keep the paint on the survey plane.
 const w=hypot(X-x,Z-z),sec=w/(X-x)
 const n=max(1,round(w/9.1))
 for(const s of [-1,1]){
  const r=z+s*d*.5,R=Z+s*D*.5
  const dash=(u,v,h,width,color)=>{
   const p=(t,k)=>[mix(x,X,t),mix(y,Y,t)+.014,mix(r,R,t)+sec*(s*h+k*width*.5)]
   b.quad(p(u,1),p(v,1),p(v,-1),p(u,-1),color,M.WHITELINE,up)
  }
  dash(0,1,.167,.101,0xe5ae39)
  for(let i=0;i<n;i++)dash((i+.069)/n,(i+.473)/n,3.726,.103,0xeee9df)
  const f=segment(b,x,r-s*.148*sec,X,R-s*.148*sec),v=f.len
  const beam=(dy,a,c,color)=>f.beam([-v*.5,y+dy,0],[v*.5,Y+dy,0],a,c,color,M.METAL)
  beam(.616,.286,.087,steel)
  if(l)for(const k of [-1,1])beam(.622+.117*k,.026,.123,galvanised)
  const posts=max(1,ceil(v/2.912))
  for(let i=0;i<posts;i++){
   const u=v*(i/posts-.5),h=mix(y,Y,i/posts)
   f.box(u,h+.343,0,.118,.71,.102,0x62584f,M.METAL)
   if(l&&i%3===0)f.box(u,h+.623,.069*s,.047,.131,.015,0xe1ad3a,M.MATTE)
  }
 }
}
function apronFence(b,line,l){
 const f=segment(b,...line)
 f.box(0,.149,0,f.len+.021,.155,.192,clay,M.CONCRETE)
 fence(f,.205,1.941,l)
}
function handrail(f,u,h,z,width,l){
 f.box(u,h+.572,z,width,.039,.033,galvanised,M.METAL)
 f.box(u,h+1.031,z,width,.057,.061,galvanised,M.METAL)
 const n=ceil(width/1.865)
 for(let i=0;i<n;i++){
  const a=u-width/2+i*width/n
  f.box(a,h+.52,z,.065,1.039,.071,steel,M.METAL)
  if(l){
   const bars=ceil(width/n/.176)
   for(let j=1;j<bars;j++)f.box(a+width*j/(bars*n),h+.501,z,.021,.94,.019,galvanised,M.METAL,3)
  }
 }
}
function railway(b,_,l){
 const west=-201.013,east=-188.25,x=(west+east)*.5,w=east-west
 const f=new Frame(b,x,2727.32,pi*.5),span=52.64
 // The wing walls are skewed to the track and follow the retaining
 // walls below. Keep the superstructure level between the bearings.
 f.box(0,-.567,0,span,1.309,w,0xa69d93,M.CONCRETE)
 f.flat(0,.117,0,span,w-.11,0x857d70,M.GRAVEL)
 // The short approaches are surfaced with ballast right up to the gate.
 f.flat(-span*.5-.74,.118,0,1.48,w-.11,0x857d70,M.GRAVEL)
 for(const side of [-1,1]){
  const u=(side>0?-.586:.194),z=(w/2-.171)*side
  f.box(0,-.506,z,span,1.14,.456,0x9d998e,M.CONCRETE)
  f.box(0,.189,z,span,.205,.359,0xc1b9ab,M.CONCRETE)
  f.box(0,-.959,z,span,.079,.497,0x8c857b,M.CONCRETE)
  f.box(0,.118,z-side*.644,span,.021,.91,0xbab6aa,M.CONCRETE)
  handrail(f,u,.293,z,span-1.28,l)
  if(l){
   const edge=z+side*.273
   f.beam([-span/2,-.098,edge],[span/2,-.098,edge],.119,.129,0x817f76,M.METAL)
   for(let j=-23;j<=23;j+=3.39){
    f.box(j,-.109,edge,.068,.175,.176,steel,M.METAL)
    f.box(j,-.521,z+side*.226,.022,.707,.019,0x70685f,M.CONCRETE)
   }
  }
 }
 // Each of the old twin decks meets a rectangular central pier on
 // the divider, with a haunch across the underside of the beam.
 const centre=segment(b,-200.991,2731.75,-188.41,2722.5)
 centre.box(0,-4.34,0,centre.len-.396,6.543,.717,0x8d887d,M.CONCRETE)
 centre.box(0,-1.33,0,centre.len,.803,1.456,0x9d9588,M.CONCRETE)
 centre.box(0,-7.19,0,centre.len+.028,.882,.978,0x797367,M.CONCRETE)
 // Slender detached span on the east side. LiDAR resolves a top lower
 // than the platform, with open daylight on either side.
 const u=new Frame(b,-181.82,2716.04,pi*.5,-.28)
 u.box(0,-.409,0,40.19,.817,2.422,0xaca99e,M.CONCRETE)
 for(const s of [-1,1]){
  u.box(0,.091,1.086*s,40.19,.18,.21,clay,M.CONCRETE)
  u.box(0,-.683,1.114*s,40.19,.192,.25,0x999586,M.CONCRETE)
 }
}
function roadBridge(b,[x,z,X,Z,width,park],l){
 const f=segment(b,x,z,X,Z),w=f.len
 f.box(0,-.629,0,w,1.215,width,0x9c968b,M.CONCRETE)
 for(const s of [-1,1]){
  const v=s*(width*.5-.193)
  // Park Boulevard crosses at a skew. End each barrier at its own
  // abutment, leaving the two offset Sheridan junctions unobstructed.
  const u=park?s*6.12:0,length=park?23.1:w
  f.box(u,-.676,v,length,1.21,.499,clay,M.CONCRETE)
  f.box(u,.188,v,length,.129,.371,cement,M.CONCRETE)
  handrail(f,u,.253,v,length,l)
 }
}
function almaPier(b){
 const p=segment(b,-164.4,2705.11,-146.538,2692.56)
 p.box(0,-3.962,0,p.len-.37,6.01,.654,0x8a867e,M.CONCRETE)
 p.box(0,-1.387,0,p.len,.53,1.069,0x979387,M.CONCRETE)
}
function site(insert,make,points,record){
 const x=points.map(p=>p[0]),z=points.map(p=>p[1])
 const u=(min(...x)+max(...x))*.5,v=(min(...z)+max(...z))*.5
 insert(u,v,make,record,hypot(u-min(...x),v-min(...z))+(make===median?6.3:5))
}
export function oregonWalls(g){
 const plan=g.city?.oregon
 if(!plan)return
 returnWalls(g)
 islandWalls(g)
 for(const [x,,z,X,,Z,covered] of plan.walls){
  // Protect the far corner of the walk on Sheridan. The western
  // exit peels away to within a few centimetres of the town limit.
  if(!covered&&max(x,X)<-340&&min(z,Z)<2834){
   g.wall(x,z,X,Z,.16)
   continue
  }
  if(covered||min(z,Z)>2647&&(min(z,Z)>2708||max(x,X)<-212||min(x,X)>-177))continue
  g.wall(x,z,X,Z,.124)
 }
}
export function oregonCrossing(insert,world,track){
 const record=world?.data?.oregon
 if(!record)return
 const faces=surfaces(record).all,ramps=faces.filter(p=>p.kind===4)
 oregonPaint(insert,world,(x,z)=>surface(ramps,x,z))
 for(const p of faces)site(insert,pavement,[[p.x,p.z],[p.X,p.Z]],p)
 const line=(f,p)=>site(insert,f,[[p[0],p[2]],[p[3],p[5]]],p)
 for(const e of record.walls)line(wall,e)
 for(const e of record.median)line(median,e)
 insert(-194.62,2727.32,railway,null,36)
 insert(-155.6,2696.28,roadBridge,[-156.78,2678.22,-154.34,2714.6,17.334],23)
 insert(-155.4,2699,almaPier,null,14)
 insert(-226.94,2747.48,roadBridge,[-233.01,2737.94,-221.08,2757.19,5.436],16)
 if(record.median[0][0]<=-330)
  insert(-311.08,2811.58,roadBridge,[-312.69,2792.68,-309.47,2830.48,18.05,true],23)
 returnLandscape(insert,world,track,([x,z,X,Z])=>{
  insert((x+X)/2,(z+Z)/2,apronFence,[x,z,X,Z],hypot(x-X,z-Z)/2+1)
 })
}
