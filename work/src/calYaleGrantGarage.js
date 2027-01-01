// 2600 El Camino Real. The detached three-level garage rises west
// of a narrow planted passage behind the bank and the office lobby.
import {M,pi} from './palette.js'
import {site,wall} from './calAshPlan.js'
import {sign} from './atlas.js'
import {registerGrantDeck,west as W,east as E,north as N,south as S,
 levels,split,bank,heel,crown,stairs,pitch,leg,rest,stairX,landing,grantHall} from './calYaleGrantPlan.js'
import {privateDrive,descent} from './calYaleGrantBasement.js'
import {inclines,highLip} from './calYaleGrantRise.js'
import {addGarageCars,parked} from './calYaleGrantStalls.js'

const stone=0xbeb6a9,soffit=0xd4cfc5,tread=0xa4a095,white=0xe9e5dd
const reveal=0xa9aaac,steel=0x434b50,riser=0x858481
const a=split-bank,b=split+bank
const northDoor=[-281.193,-273.449]
const southDoor=stairs[1].z-landing

function slabs(f,l,k){
 const y=levels[k],x=k===2?highLip:heel
 const span=(x,X,z,Z)=>{
  const u=(x+X)/2,v=(z+Z)/2,w=X-x,d=Z-z
  f.flat(u,y,v,w,d,k?tread:0x95918b,M.CONCRETE)
  if(k)f.box(u,y-.121,v,w,.242,d,soffit,M.CONCRETE,32)
 }
 for(const [u,U]of [[W,x],[x,crown],[crown,E]]){
  span(u,U,N,a);span(u,U,b,S)
  if(u!==x)span(u,U,a,b)
 }
 for(let s of [-1,1]){
  const z=split+s*bank,depth=bank*2
  f.box((x+crown)/2,y-.117,z,crown-x-.038,.234,.145,stone,M.CONCRETE,15)
  const end=s<0?x:crown
  f.box(end,y-.186,split,.146,.371,depth+.331,stone,M.CONCRETE,47)
  if(!k)continue
  for(let i=1;i<8;i++){
   const u=W+(E-W)*i/8,v=split+s*(bank+(S-split-bank)/2)
   if(i%2===0){
    f.box(u,y-.391,v,.379,.321,S-split-bank-.061,stone,M.CONCRETE,47)
    continue
   }
   const r=split+s*14.271
   f.box(u,y-.309,r,1.688,.147,.323,steel,M.METAL,47)
   f.box(u,y-.394,r,1.533,.047,.252,0xffebbd,M.GLOW,47)
   if(l===2)f.box(u,y-.266,v,.039,.061,S-split-bank-.082,0x8b8885,M.METAL,47)
  }
  if(l){
   f.box((W+E)/2,y-.276,split+s*10.17,E-W-.391,.063,.093,0x995845,M.METAL,47)
   for(let u of [W+2.145,E-2.491])f.box(u,y-.331,split+s*6.838,.214,.207,1.304,0xc1bbb4,M.METAL)
  }
 }
}

// Wide openings in the east elevation correspond to the two stair
// landings. One can also walk straight in from the bank at ground level.
function walls(k){
 const g=[ [W,N,E,N,0], [E,S,W,S,1] ]
 if(!k)g.splice(0,1,[W,N,northDoor[0],N,0],[northDoor[1],N,E,N,0])
 if(!k)g.push([W,S,W,188.644],[W,182.354,W,159.647],[W,153.569,W,N])
 else g.push([W,S,W,N])
 g.push([E,N,E,stairs[0].z,1],[E,stairs[0].z+landing,E,southDoor,1],
  [E,stairs[1].z,E,S,1])
 return g
}
function parapet(f,l,k,edge){
 const [x,z,X,Z,bright]=edge,y=levels[k],w=Math.hypot(X-x,Z-z)-(z===Z?.288:x===E?.037:0)
 const q=f.sub((x+X)/2,(z+Z)/2,Math.atan2(Z-z,X-x)+pi,y)
 const base=k?-.409:-.113,h=bright?1.32:1.112
 q.box(0,(h+base)/2,.009,w,h-base,.268,bright?white:stone,M.CONCRETE,31)
 q.box(0,h+.018,.008,w+.013,.038,.292,bright?soffit:0x8a8a81,M.METAL,31)
 if(l&&bright){
  q.front(0,h-.771,.145,w,.018,reveal,M.MATTE)
  const n=Math.round(w/2.439)
  for(let i=1;i<n;i++)
   q.front((i/n-.5)*w,(base+h)*.5,.146,.019,h-base,reveal,M.MATTE)
 }
 if(l===2&&k<2){
  const n=Math.floor(w/6.133)
  for(let i=0;i<n;i++){
   const u=((i+.5)/n-.5)*w
   q.box(u,1.412,.059,.282,.116,.214,steel,M.METAL)
   q.front(u,1.414,.169,.159,.064,0xded6aa,M.GLOW)
  }
 }
}
function floorSupports(f,l,g,k){
 const y=levels[k]
 for(const [x,z,X,Z]of walls(k))if(g)wall(g,f,x,z,X,Z,.136)
 if(!g)for(const edge of walls(k))parapet(f,l,k,edge)
 for(const s of [-1,1]){
  if(k===2){
   for(const [x,z]of [[s<0?W+.483:E-.486,N+.442],[s<0?W+.481:E-.48,S-.433],
     [s<0?heel+.301:crown-.789,split+s*(bank+.354)]]){
    if(g)g.rect(f,x,z,.299,.299,.033)
    else{
     f.box(x,y+.383,z,.356,.768,.359,stone,M.CONCRETE,31)
     f.box(x,y+2.798,z,.095,4.125,.095,steel,M.METAL,31)
     f.box(x,y+4.831,z-s*.224,.241,.089,.586,steel,M.METAL)
     f.box(x,y+4.778,z-s*.307,.181,.031,.368,0xffe0a0,M.GLOW)
    }
   }
   continue
  }
  const columns=[
   [W+.211,s<0?N+.226:S-.234],[E-.229,s<0?N+.229:S-.252],
   [W+.209,split+s*10.683],[E-.212,split+s*10.703],
   [W+.209,split+s*bank],[E-.212,split+s*bank],
   [heel+.179,split+s*(bank+.199)],[crown-.247,split+s*(bank+.241)],
   ...[W+8.268,W+16.572].map(u=>[u,s<0?N+.218:S-.223])
  ]
  for(let [x,z]of columns){
   if(s<0&&z<N+1&&x>northDoor[0]-.2&&x<northDoor[1]+.2)x=x<(W+E)/2?northDoor[0]-.249:northDoor[1]+.24
   // Leave both east stair exits clear.
   if(x>E-1&&z>southDoor-.26&&z<stairs[1].z+.21)continue
   if(g)g.rect(f,x,z,.388,.438,.035)
   else{
    f.box(x,y+1.502,z,.388,2.971,.438,stone,M.CONCRETE,15)
    f.box(x,y+2.799,z,.689,.323,.733,soffit,M.CONCRETE,47)
    if(l)f.box(x,y+1.106,z,.403,.269,.451,0xe6b550,M.METAL,15)
   }
  }
 }
}
function shaft(f,l,g,k){
 const r=stairX+1.555,x=-260.614,z=(southDoor+179.801)*.5
 const w=3.898,d=southDoor-179.801
 if(g)g.rect(f,x,z,w,d,.027)
 else{
  const H=9.526
  f.box(x,H/2,z,w,H,d,white,M.CONCRETE,31)
  f.box(x,H-.124,z,w+.106,.252,d+.116,soffit,M.METAL)
  const vent=f.sub(x,z-d/2,pi)
  vent.box(0,8.182,.022,1.96,1.507,.153,steel,M.METAL)
  if(l)for(let j=0;j<12;j++)vent.box(0,7.555+j*.114,.11,1.859,.039,.086,soffit,M.METAL)
  const q=f.sub(x,z+d/2)
  for(const y of levels){
   const p=q.sub(.168,0,0,y)
   p.box(0,1.147,.017,1.621,2.309,.077,steel,M.METAL,31)
   for(const s of [-1,1])p.front(s*.365,1.072,.06,.713,2.143,0x999994,M.METAL)
   if(l){
    p.box(-.994,1.142,.037,.122,.239,.067,steel,M.METAL)
    p.disk(-.994,1.164,.077,.029,.029,0xf9edc6,M.GLOW,9)
    p.front(0,2.468,.029,.476,.151,steel,M.MATTE)
    sign(p,0,2.467,.041,.308,.101,String(levels.indexOf(y)+1),white,'Sans',609)
   }
  }
  for(const t of [-1,1]){
   const p=f.sub(x+t*w/2,z,-pi/2*t)
   p.front(0,8.191,.022,1.634,.911,steel,M.METAL)
   if(l)for(let i=0;i<8;i++)p.front(0,7.814+i*.109,.027,1.598,.037,0x777972,M.METAL)
  }
 }
 for(const {s,z}of stairs){
  const outer=z+s*(leg+rest),end=z-s*landing
  if(g){
   wall(g,f,r,z,r,outer,.086)
   wall(g,f,r,outer,E,outer,.065)
   if(k)wall(g,f,r,z,r,end,.081)
   if(s===-1)wall(g,f,E,end,r,end,.09)
   continue
  }
  const q=f.sub(stairX,z,s*pi/2)
  for(let k=0;k<3;k++){
   const h=levels[k]
   if(k)q.box(-landing/2,h+.526,-1.48*s,landing,1.056,.148,white,M.CONCRETE,19)
   if(s===-1)q.box(-landing,h+.653,0,.164,1.521,3.193,white,M.CONCRETE)
   const H=k===2?1.067:levels[k+1]-h,mask=k===2?31:15
   const p=q.sub(leg+rest-.027,0,pi/2)
   if(k!==2){
    p.front(0,h+3.041,.002,.391,.386,steel,M.METAL)
    if(l)sign(p,0,h+3.041,.011,.259,.32,String(k+2),white,'Sans',702)
    p.box(0,h+3.897,.047,1.266,.198,.141,steel,M.METAL)
    p.front(0,h+3.897,.123,1.139,.121,0xffedc8,M.GLOW)
    q.box(-landing*.491,h+2.783,0,1.051,.168,.292,steel,M.METAL)
    q.flat(-landing*.491,h+2.695,0,.982,.193,0xffebc5,M.GLOW)
   }
   q.box((leg+rest)/2,h+H/2,-s*1.488,leg+rest,H,.145,white,M.CONCRETE,mask&~12)
   q.box(leg+rest+.057,h+H/2-.002,0,.146,H,3.129,white,M.CONCRETE,mask)
  }
 }
}
function garage(f,l,g,k){
 if(g){
  if(!k)privateDrive(f,0,g)
  inclines(f,0,g,k)
  shaft(f,0,g,k)
  floorSupports(f,0,g,k)
  parked(f,0,k,g)
  return
 }
 for(let i=0;i<3;i++){
  slabs(f,l,i)
  floorSupports(f,l,null,i)
  parked(f,l,i)
 }
 privateDrive(f,l)
 inclines(f,l)
 shaft(f,l)
}
function blocks(f,g){
 registerGrantDeck()
 for(let k=0;k<3;k++)garage(f,0,g.above(k),k)
}
const grade=(x,z)=>grantHall.room.contains(x,z)?descent(x,z)??levels[0]:null
export const grantGarage={...site(67573,garage,blocks),grade,extent:[grantHall.x,grantHall.z,grantHall.X,grantHall.Z],
 extra:addGarageCars}
