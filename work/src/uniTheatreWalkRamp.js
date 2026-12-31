// The passage behind the two sets of oak doors rises gently from
// the lit poster cases to the rear aisle of the orchestra.
import {M,pi,ceil,min} from './palette.js'
import {sign} from './atlas.js'
import {swingPair} from './doors.js'
import {rake,orchestra,curtainDoors,entry,inclineStart,inclineEnd,house} from './uniTheatreWalkHousePlan.js'
import {carpet,framed,bronze,cream,gild,ebony,honey,oak,ochre,walnut,plaster,mould,glow} from './uniTheatreWalkDecor.js'

const wood=M.PLANK,metal=M.METAL,sides=[-1,1],{opening,axis,edge}=entry

// The rail and both apertures share the same pitch changes as the
// walker's feet. Keep a physical layer under the illustrated carpet.
export function slopedFloor(q,l,left,right,from,to,uv,step=1.033){
 const n=ceil((right-left)/step),m=ceil((to-from)/step)
 const p=(x,d,h)=>q.p(x,rake(d)+h,-d)
 q.b.quad(p(left,from,-.004),p(right,from,-.004),p(right,to,-.004),p(left,to,-.004),0x744334,M.FABRIC)
 if(!l)return
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
  const x=left+i*step,d=from+j*step,X=min(x+step,right),D=min(d+step,to)
  const part=[uv[0],uv[1],uv[0]+(uv[2]-uv[0])*(X-x)/step,uv[1]+(uv[3]-uv[1])*(D-d)/step]
  q.b.quad(p(x,d,.002),p(X,d,.002),p(X,D,.002),p(x,D,.002),0xfff8ec,M.SIGN,null,part)
 }
}

function panel(f,l,s,r,h){
 // The panic rail, closer and push handle are applied by swingPair.
 f.box(0,h*.5,0,r-.021,h-.075,.115,walnut,wood)
 for(let t of sides){
  const q=f.sub(0,t*.06,t===1?0:pi)
  q.front(0,.125,0,r-.077,.17,0xa57d50,metal)
  for(let [y,H]of [[.666,.774],[1.72,.821]]){
   q.front(0,y,0,r-.163,H,ebony,wood)
   q.front(0,y,.006,r-.209,H-.041,oak,wood)
   if(l===2){
    q.front(0,y,.012,r-.251,H-.091,0x6d3e2a,wood)
    q.front(0,y-H*.5+.014,.008,r-.174,.015,honey,wood)
   }
  }
  if(l===2)for(let u of [-1,0,1])for(let y of [.059,.177]){
   q.disk(u*.322,y,.004,.007,.007,bronze,metal,6)
  }
 }
}
export function exitBox(q,l,y){
 q.box(0,y,.044,.463,.216,.095,ebony,metal)
 q.front(0,y,.096,.409,.163,0x2c3f34,M.MATTE)
 if(l)sign(q,0,y,.099,.337,.136,'EXIT',0xc8ffcc,'Narrow',700,6,true)
}
export function hallDoors(b,l){
 const q=curtainDoors(b)
 for(let [x,w]of [[0,2*axis-opening],...sides.map(s=>[s*(3.759+axis+opening*.5)/2,3.759-axis-opening*.5])]){
  q.box(x,1.412,-.099,w,2.855,.22,ochre,M.STUCCO)
  q.box(x,.109,-.095,w,.217,.324,walnut,wood)
 }
 q.box(0,2.598,-.096,7.512,.545,.224,ochre,M.STUCCO)
 q.box(0,2.589,.029,7.159,.111,.153,mould,M.STUCCO)
 for(let s of sides){
  const p=q.sub(s*axis,0)
  swingPair(p,l,null,opening,2.317,walnut,bronze,panel)
  p.box(0,2.387,-.083,opening+.146,.097,.428,oak,wood)
  for(let t of sides)p.box(t*(opening*.5+.049),1.166,-.08,.075,2.359,.368,oak,wood)
  p.box(0,2.509,.091,1.193,.213,.075,walnut,wood)
  if(l)sign(p,0,2.514,.133,.996,.106,'ORCHESTRA',cream,'Narrow',650,8)
  exitBox(p.sub(0,-.239,pi),l,2.541)
 }
 for(let [i,k]of ['hat','fleet','time'].entries())framed(q.sub((1-i)*.812,-.211,pi),l,k,1.443,.748,1.204)
}

export function upRamp(b,l){
 const side=entry.x-house.x,d=house.z-entry.z,q=orchestra(b).sub(side,0)
 const carpetUV=l&&carpet()
 const sections=[d,inclineStart,inclineEnd,0]
 for(let i=0;i<3;i++){
  const a=sections[i],z=sections[i+1]
  slopedFloor(q,l,-edge-.081,edge+.081,a,z,carpetUV)
  for(let s of sides){
   for(let [x,h,r,t,c]of [
    [edge-.008,.12,.156,.068,walnut],[edge-.019,.854,.091,.077,oak],
    [edge-.106,.948,.056,.059,bronze],[edge-.106,.983,.039,.062,honey]
   ]){
    if(!l&&h>.91)continue
    q.beam([s*x,rake(a)+h,-a],[s*x,rake(z)+h,-z],r,t,c,h===.948?metal:wood)
   }
  }
 }
 // Clamp the end of the hall ceiling under the two roof returns.
 q.box(0,3.127,-d*.5,7.481,.217,-d+.023,plaster,M.STUCCO)
 for(let s of sides){
  q.box(s*(edge+.112),1.639,-d*.5,.224,3.312,-d+.042,ochre,M.STUCCO)
  q.box(s*(edge-.017),2.883,-d*.5,.152,.118,-d+.036,mould,M.STUCCO)
  if(l)for(let j=0;j<6;j++){
   const t=d+.337+j*.964
   q.pipe([s*(edge+.007),rake(t)+.774,-t],[s*(edge-.106),rake(t)+.935,-t],.019,bronze,metal,.019,6,false)
   const p=q.sub(s*edge,-t,s*pi/2)
   p.front(0,rake(t)+.516,.002,.817,.482,0xd39f65,M.STUCCO)
   p.front(0,rake(t)+.518,.007,.781,.443,0xd9ac73,M.STUCCO)
  }
  for(let [t,k]of [[d+1.676,s<0?'general':'city'],[d+3.889,s<0?'speed':'robe']])
   framed(q.sub(s*edge,-t,s*pi/2),l,k,rake(t)+1.795,.717,1.191)
 }
 for(let t of [d+.808,d+2.78,d+4.94]){
  q.box(0,2.985,-t,7.227,.149,.211,mould,M.STUCCO,47)
  for(let s of sides){
   q.pole(s*1.796,-t,2.867,.058,.136,bronze,metal,.19,10,false)
   q.pole(s*1.796,-t,2.818,.052,.096,glow,M.GLOW,.14,10,'start')
  }
 }
}
