// 430 Emerson. Looking in from the street, +u points to the right
// (north) and d increases toward the screens. One aisle on each outer
// wall, with paired reclining seats in the left hand room.
import {Frame} from './mesh.js'
import {pi,clamp,abs} from './palette.js'
import {swingPair} from './doors.js'
export const aq={
 x:-10.10,z:-79.62,
 y:.162,rise:.314,
 half:7.01,side:5.445,divider:.148,
 door:1.084,gap:1.861,inset:1.828,
 cross:7.329,front:4.337,
 screen:30.702,centre:3.579,
 grid:[-41.875,-87.25,265,124,261,52]
}
export const cinema=b=>new Frame(b,aq.x,aq.z,-pi/2)
export const entry430=(f,s)=>f.sub(s*aq.door,-aq.inset,0,aq.y)
export const barEdge=4.452
export const stage=8.06
export const deckEnd=28.363
export const rake=d=>aq.y+aq.rise*(clamp((d-aq.front)/(stage-aq.front))-clamp((d-stage)/(deckEnd-stage)))
export function inAquarius(x,z){
 const d=aq.x-x
 return d>aq.inset-.029&&d<=aq.screen&&abs(z-aq.z)<=aq.half
}
export function cinemaHeight(x,z){
 if(!inAquarius(x,z))return null
 const d=aq.x-x
 return d<aq.cross&&abs(z-aq.z)<barEdge?aq.y:rake(d)
}
// Published post-remodel capacities are 79 reclining and 108 stationary
// leather seats. The row distribution, open transfer space and pitch are
// reconstructed from the width available within the two long rooms.
export const theatres=[
 {s:-1,rows:10,columns:8,pitch:1.894,first:9.168},
 {s:1,rows:12,columns:9,pitch:1.625,first:9.161}
]
export const rowside=(s,i)=>s<0?.302+.628*i+.141*Math.floor(i/2):.316+.613*i
const cushions=(s,i)=>rowside(s,i)+(s<0?.314:.307)
// Audience in pairs, scattered groups and individual seats. String
// order is from back to front and from the partition out to the aisle.
// o marks an empty recliner with both foot cushions raised.
const audience=[
 ['..mm...','...m....','mm..mm..','oo..m...','m...mm..','mm......','..m...m.','oomm....','........','....oo..'],
 ['....mm...','..m......','...mm..m.','.........','.....mm..','.m.......','...mmm...','.......mm','.....m...','.........','.........','.........']
]
export function screenings(b,row,seat){
 const f=cinema(b)
 for(let [h,p]of theatres.entries()){
  let {s,rows,pitch,first}=p
  for(let i=0;i<rows;i++){
   const d=first+i*pitch,people=audience[h][i]
   const y=rake(d),sf=f.sub(0,-d,0,y)
   // Each pair of recliners shares its inner arm, with a break and
   // two separate armrests between neighboring pairs.
   row?.(sf,s,i,d,people)
   for(let j=0;j<people.length;j++){
    const q=sf.sub(s*cushions(s,j),0,pi)
    seat?.(q,s,i,j,people[j],d)
   }
  }
 }
}
export const frontStools=[.297,.998,1.699,2.4,3.101]
export const endStools=[4.795,5.325,5.855,6.385,6.915]
export function moviegoers(at){
 screenings(null,null,(q,s,i,j,c)=>{
  if(c==='m'){
   const id=[21,25,26,27,29,31,32,35,48,49,50,51][(5*i+7*j+(s>0?6:11))%12]
   at(q,0,-.019,pi/2,0,id,.947+((i*7+j*2)%7)*.008)
  }
 })
 const f=cinema(null).sub(0,0,0,aq.y)
 at(f,-2.811,-3.678,-1.28,1,25,.977)
 at(f,-2.398,-5.632,1.792,2,44,.965,0x24262b)
 at(f,-.614,-5.717,1.241,3,45,1,0x29292c)
 at(f,1.435,-5.664,1.863,2,49,.947,0x181d29)
 const high=f.sub(0,0,0,.329)
 at(high,frontStools[4],-4.039,-1.626,4,50,.979)
 at(high,4.151,-endStools[2],-3.023,4,48,.957)
 at(f,5.344,-2.336,2.056,1,32)
 at(f,-5.267,-2.651,-2.459,2,26,.971)
 at(f,-5.902,-3.059,.442,2,23,1.017)
}
export function cinemaWalls(g,r){
 const f=cinema(null)
 const block=(a,d,b,D,k=.042)=>g.rect(f,(a+b)/2,-(d+D)/2,b-a,D-d,k)
 // Keep both entrances off the sidewalk and set back between the
 // poster cabinets. Reserve a pair of clear approaches under the board.
 block(-aq.half,aq.inset-.058,-aq.door-aq.gap/2,aq.inset+.064)
 block(aq.door+aq.gap/2,aq.inset-.058,aq.half,aq.inset+.064)
 block(-.154,aq.inset-.059,.154,aq.inset+.065)
 block(-.164,aq.inset-.381,.164,aq.inset+.022)
 const x=aq.x,z=aq.z
 for(let s of [-1,1]){
  const corner=i=>r[4].slice(i,i+2)
  const [A,B]=corner(s<0?4:2),[X,Z]=corner(s<0?6:0)
  g.poly([A,B,X,Z,x,z-s*aq.half,x-aq.screen-.16,z-s*aq.half],.054)
  swingPair(entry430(f,s),0,g,aq.gap)
  g.rect(f,5.253*s,-.864,3.636,1.931,.059)
  g.rect(f,2.762*s,-.937,.386,1.96,.057)
  g.rect(f,2.409*s,-1.367,.486,.879,.055)
  g.rect(f,s*5.401,-6.746,.129,1.102,.064)
  g.rect(f,s*6.793,-7.334,.443,.211,.051)
 }
 block(-7.229,aq.screen,7.326,31.469)
 block(-aq.side,7.105,aq.side,7.512)
 block(-aq.divider,7.466,aq.divider,aq.screen)
 block(-barEdge,4.446,barEdge,7.183)
 block(-.146,3.72,3.496,4.52)
 // Keep the shallow dips along the upholstery accessible wherever
 // they are wide enough. Raised footrests have their own clearance.
 screenings(null,(q,s,i,d,people)=>{
  const out=rowside(s,people.length-1)+(s<0?.761:.723)
  const lo=s<0?-.472:-.377,hi=s<0?.437:.354
  g.rect(q,s*(out+.163)/2,-(lo+hi)/2,out-.163,hi-lo,.042)
 },(q,s,i,j,c,d)=>{
  if(c==='o')g.rect(q,0,.731,.639,.692,.043)
  if(c==='m')g.rect(q,0,s<0?.463:.392,.407,.171,.041)
 })
 moviegoers((f,x,z,a,p)=>{if(p)g.post(f,x,z,.211)})
}

// Choose from the same unoccupied cushions that generated the chairs.
// Start in the front half, where neither film is lost in the room. A
// patron immediately ahead also rules a seat out for the viewing camera.
export function auditorium(x,z){
 if(!inAquarius(x,z)||aq.x-x<aq.cross+.18||abs(z-aq.z)<aq.divider)return 0
 return z<aq.z?1:-1
}
export function filmSeat(x,z){
 const side=auditorium(x,z)
 if(!side)return null
 const h=side<0?0:1
 let lens=null,best=Infinity
 screenings(null,null,(q,s,i,j,c,d)=>{
  if(s!==side||c==='m'||audience[h][i+1]?.[j]==='m')return
  const offset=aq.centre-cushions(s,j)
  const distance=aq.screen-d
  if(abs(offset)>.91||distance<4||distance>9.5)return
  const cost=abs(x-q.x)+1.45*abs(offset)+.17*abs(distance-7)
  if(cost>=best)return
  best=cost
  const [X,Y,Z]=q.p(0,1.218,-.036)
  // A little air above the matte and the backs of the row ahead below.
  const a=Math.atan2(aq.z-side*aq.centre-Z,aq.x-aq.screen-X)
  const r=Math.hypot(aq.x-aq.screen-X,aq.z-side*aq.centre-Z)
  const b=Math.atan2(2.621-Y,r)
  const fov=2*Math.atan2(2.54,r)*180/pi
  lens={x:X,y:Y,z:Z,a,b,fov,center:a,screen:side,row:i,col:j}
 })
 return lens
}
