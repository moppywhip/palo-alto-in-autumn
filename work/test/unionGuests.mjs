// Check the actual guests after casting and conversation matching. Use
// the two levels of seating, both arm positions and the nearest mesh.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {unionGuests} from '../src/union271.js'
import {person,shoulders,whenSeated} from '../src/person.js'
import {Stride,transform,pose,supper} from '../src/pose.js'
import {wildLayout} from '../src/wildTables.js'
import {inPalm} from '../src/silverware.js'
const {abs,hypot,min,max,sin,cos}=Math
const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const guests=[],J=new Float32Array(Stride)
unionGuests((p,k,e)=>{
 const a=world.life.crowd.patrons.find(q=>hypot(q.x-p.x,q.z-p.z)<.001)
 assert.equal(k,a.k)
 assert.equal(e,a.act===supper)
 assert.equal(a.s,1)
 for(const b of guests){
  if(k===b.k)assert(hypot(a.x-b.x,a.z-b.z)>4.48,'duplicate guest '+a.k)
  assert.notEqual(a.c,b.c)
 }
 guests.push(a)
},()=>{})
assert.equal(guests.length,42)
const wild=[]
wildLayout(null,null,(p,s,t)=>{
 if(!t||typeof s.k!=='number'||!s.k)return
 const a=world.life.crowd.patrons.find(q=>hypot(q.x-p.x,q.z-p.z)<.001)
 assert.equal(a.s,1)
 const edge=(t.round?hypot(s.u,s.v):abs(s.v))-t.d/2
 if(a.act===supper)for(const b of wild)if(b.act===supper&&a.k===b.k)
  assert(hypot(a.x-b.x,a.z-b.z)>4,'duplicate diner across the aisle')
 wild.push({...a,edge,round:t.round,tabletop:t.y})
})
// Project the cloth surface into the local frame of the upper leg.
// Only sample below the waistband and above the blended knee.
function front(body,k,d){
 const v=body.v,cells=new Map(),key=(u,w)=>Math.floor(u*100)*100+Math.floor(w*100)
 for(let i=0;i<body.ii;i+=3){
  const [a,b,c]=[0,1,2].map(j=>5*body.i[i+j])
  if(v[a+3]!==k||v[b+3]!==k||v[c+3]!==k)continue
  const x=v[a],y=v[a+1],z=v[a+2]-.089*d
  const p=v[b+1]-y,q=v[c+1]-y,r=v[b+2]-v[a+2],s=v[c+2]-v[a+2]
  const det=p*s-q*r
  if(Math.abs(det)<1e-11)continue
  const triangle=(u,w)=>{
   const m=(s*(u-y)-q*(w-z))/det,n=(p*(w-z)-r*(u-y))/det
   if(m<0||n<0||m+n>1)return -1
   return x+m*(v[b]-x)+n*(v[c]-x)
  }
  for(let u=Math.floor(100*(y+Math.min(0,p,q)));u<=100*(y+Math.max(0,p,q));u++)
   for(let w=Math.floor(100*(z+Math.min(0,r,s)));w<=100*(z+Math.max(0,r,s));w++){
    const i=u*100+w
    if(!cells.has(i))cells.set(i,[])
    cells.get(i).push(triangle)
   }
 }
 return (u,w)=>{
  if(u<.543||u>.783)return -1
  const c=cells.get(key(u,w))
  if(!c)return -1
  let x=-1
  for(const t of c)x=Math.max(x,t(u,w))
  return x
 }
}

const least={},dishes=new Set()
let settings=0,lapHands=0,frames=0,count=0,bites=0
function meal(a){
 const {k,support}=a,{course:c}=support
 const wide=shoulders(k)
 dishes.add(c.name)
 let held=0,raised=0
 for(let i=0;i<600;i++){
  pose(J,0,supper,i/40,0,0,0,a.index,a.phase,0,1.34,wide,null,support,a.pair)
  const [x,y,z]=transform(J,15,[0,0,0])
  const [X,Y,Z]=transform(J,1,[.122,1.558,0])
  const [u,v,w]=transform(J,8,inPalm(wide))
  assert(min(y,v)>c.top+.018&&hypot(x-u,y-v,z-w)>.032,c.name)
  if(hypot(x-c.reach,y-c.top-c.height,z-c.side)<.015)held++
  if(hypot(x-X,y-Y,z-Z)<.003)raised++
  for(let j of [8,14]){
   const p=[0,.843,(j===8?-1:1)*.194*wide]
   const A=transform(J,j,p),B=transform(J,j-1,p)
   assert(hypot(...A.map((v,k)=>v-B[k]))<.001,c.name+' wrist')
  }
 }
 assert(raised>32&&held>70)
 bites++
}
function check(key,d){
 if(!(least[key]<=d))least[key]=d
}
function inspect(a){
 const {k,phase,act,index,support,pair}=a
 if(act===supper)meal(a)
 else if(support?.lap==null)return
 const wide=shoulders(k),body=person(whenSeated(k),2),v=body.v
 const d=support.lap,L=(d<0?3:9)*12
 const cloth=d?front(body,L/12,d):null
 const top=a.tabletop??.7865,edge=a.edge??.172
 if(act!==supper)settings++
 if(d)lapHands++
 const indices=[]
 for(let i=0;i<body.vi;i++){
  const m=v[5*i+3]
  if(m>=3&&m<=14)indices.push(i)
 }
 for(let frame=0;frame<(act===supper?84:160);frame++){
  const t=frame/10.071
  pose(J,0,act,t,0,0,0,index,phase,0,1.34,wide,null,support,pair)
  count+=indices.length
  frames++
  let lapGap=1,near=1
  for(const i of indices){
   const j=i*5,m=v[j+3],h=v[j+4],s=(h|0)*12,q=h-(h|0),r=m*12
   const U=v[j],V=v[j+1],W=v[j+2]
   let x=J[r]*U+J[r+1]*V+J[r+2]*W+J[r+3]
   let y=J[r+4]*U+J[r+5]*V+J[r+6]*W+J[r+7]
   let z=J[r+8]*U+J[r+9]*V+J[r+10]*W+J[r+11]
   if(q){
    x+=q*(J[s]*U+J[s+1]*V+J[s+2]*W+J[s+3]-x)
    y+=q*(J[s+4]*U+J[s+5]*V+J[s+6]*W+J[s+7]-y)
    z+=q*(J[s+8]*U+J[s+9]*V+J[s+10]*W+J[s+11]-z)
   }

   if(m===5||m===11){
    if(support.rail)check('shoe',max(y+.002,abs(hypot(x,z)-.196)-.012))
    else check('sole',y)
    continue
   }
   if(m===3||m===4||m===9||m===10){
    if(x>edge)check('knee',top-.084-y)
    continue
   }
   const lip=max(edge-x,y-top,top-.07-y)
   const trim=a.tabletop?lip:max(.2275-x,abs(z)-.266,y-.7315,.7025-y)
   if((m>11?1:-1)===d){
    check('lap',min(lip,trim))
    if((m===8||m===14)&&frame%7===0){
     // Inverse rotation into the same frame as the trouser fabric.
     const at=i=>(x-J[L+3])*J[L+i]+(y-J[L+7])*J[L+i+4]+(z-J[L+11])*J[L+i+8]
     lapGap=min(lapGap,at(0)-cloth(at(1),at(2)-d*.089))
    }
    continue
   }
   if(m===8||m===14){
    check('tips',lip)
    near=min(near,lip)
   }else check('arm',min(lip,trim))
   if(a.tabletop){
    check('villageGlass',max(hypot(x-(a.round?.547:.570),z-(a.round?.139:.178))-.066,y-.976))
    check('bottle',max(hypot(x-.549,z+.201)-.07,y-.95))
    check('villagePlate',max(.753-y,hypot(x-.443,z)-.153,y-.779))
    continue
   }
   check('glass',max(hypot(x-.521,z-.142)-.05,y-1.005))
   if(act!==supper)check('cutlery',max(.783-y,abs(x-.388)-.12,abs(abs(z)-.148)-.016,y-.8))
   check('plate',max(.783-y,hypot(x-.388,z)-.157,y-.812))
   if(act!==supper)check('meal',max(.796-y,hypot(x-.388,z)-.118,y-.911))
  }
  if(cloth&&frame%7===0){
   check('fabric',lapGap)
   assert(lapGap<.006,'unsupported palm '+lapGap)
  }
  if(act!==supper&&!pair)assert(near<.004,'unsupported fingers '+near)
 }
}
guests.forEach(inspect)
assert.equal(dishes.size,3)
assert.equal(bites,10)
assert.equal(settings,25)
assert.equal(lapHands,12)
wild.forEach(inspect)
console.log({settings,lapHands,bites,dishes,frames,count,least})
assert.equal(dishes.size,7)
assert.equal(bites,69)
for(const key of ['knee','shoe','sole','lap','tips','arm','glass','cutlery','plate','meal','fabric','villageGlass','bottle','villagePlate'])
 assert(least[key]>.0001,key+' '+least[key])


// Check limbs at neighbouring seats, including across the joints
// between small tables. Use the arm facing the other diner.
function armPoints(actor,d,t){
 const {act,index,phase,k,support,pair,x,y,z,a}=actor,wide=shoulders(k),arm=d>0?12:6
 pose(J,0,act,t,0,0,0,index,phase,0,1.34,wide,null,support,pair)
 const end=(j,h)=>{
  const [u,v,w]=transform(J,arm+j,[0,h,d*.194*wide])
  return [x+u*cos(a)-w*sin(a),y+v,z+u*sin(a)+w*cos(a)]
 }
 const A=end(0,1.402),B=end(1,1.113),C=end(2,.843)
 const along=(p,w)=>B.map((v,j)=>v+w*(p[j]-v))
 return [along(A,.41),along(A,.21),B,along(C,.21),along(C,.42),along(C,.63)]
}
function neighbours(tables){
 let nearest=1,neighbours=0
 for(const [i,a]of tables.entries())for(const b of tables.slice(0,i)){
  if(a.act!==supper&&b.act!==supper||abs(a.y-b.y)>.14||hypot(a.x-b.x,a.z-b.z)>1.04)continue
  const side=g=>Math.sign((b.z-a.z)*cos(g.a)-(b.x-a.x)*sin(g.a))
  neighbours++
  for(let f=0;f<480;f++){
   const t=f/10.5,A=armPoints(a,side(a),t),B=armPoints(b,-side(b),t)
   for(const p of A)for(const q of B){
    const d=hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])
    nearest=min(nearest,d)
   }
  }
 }
 assert(neighbours>0&&nearest>.16,'elbows sharing space '+nearest)
 console.log({neighbours,nearest})
}
neighbours(guests)
neighbours(wild)
