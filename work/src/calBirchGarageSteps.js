// Stair, enclosed returns and handrails share the survey offsets with
// the deck planner. A landing has a real underside visible from below.
import {M,mix,pi} from './palette.js'
import {sign} from './atlas.js'
import {guard,paper} from './calBirchJoinery.js'
import {decks,runs,width,stairX,hallTop,hallEnd} from './calBirchGaragePlan.js'

export const stairL=stairX-width*.5,stairR=stairX+width*.5
export const landingEnd=93.087
export const steel=0x454949,rail=0x7b817f
const pale=0xaaa89e,cast=0xbfb7a7

// A pedestrian on the deck can only reach the stair via its own
// landing. Keep both uphill and downhill stringers in that floor.
export function stairWalls(g,f,i){
 const from=i?runs[i-1][0]:runs[0][0]
 const to=i<3?runs[i][1]:landingEnd
 const low=i?runs[i-1][1]:runs[0][0]
 const high=i<3?runs[i][0]:landingEnd
 const wall=(x,z,X,Z,r=.051)=>guard(g,f,x,z,X,Z,r)
 if(i){
  wall(stairL,hallTop,stairL,low)
  wall(stairL,high,stairL,hallEnd)
  wall(stairL,from,stairR,from)
  wall(stairR,from,stairR,to)
  wall(stairL,to,stairR,to)
 }else{
  const z=from+3.944
  for(let x of [stairL,stairR])wall(x,from,x,z)
  wall(stairL,z,stairR,z)
 }
}
function railings(f,l,x,a,b,h,H,side){
 const n=Math.ceil((b-a)/1.127),pitch=(b-a)/n
 const v=x+side*.043
 f.pipe([v,h+1.125,a],[v,H+1.125,b],.035,steel,M.METAL,.035,l===2?7:4,false)
 f.pipe([x,h+.171,a],[x,H+.171,b],.024,rail,M.METAL,.024,4,false)
 for(let j=0;j<n;j++){
  const u=a+j*pitch,y=mix(h,H,j/n)
  f.box(x,y+.522,u,.053,1.148,.041,steel,M.METAL,15)
  if(!l)continue
  f.pipe([x,y+1.072,u],[v,y+1.125,u],.022,rail,M.METAL,.023,6,false)
  if(l===2)for(let k=1;k<=8;k++){
   const z=u+pitch*k/9
   f.box(x,mix(h,H,(z-a)/(b-a))+.643,z,.017,.952,.018,rail,M.METAL,15)
  }
 }
 if(l)f.pipe([x-side*.119,h+.898,a],[x-side*.119,H+.898,b],.023,0xa7a89c,M.CHROME,.023,7,false)
}
function climb(f,l,i){
 const [a,b,n]=runs[i],h=decks[i],H=decks[i+1]
 const rise=(H-h)/n,run=(b-a)/n,A=stairL,B=stairR
 for(let j=1;j<=n;j++){
  const z=a+(j-1)*run,y=h+rise*j
  f.flat(stairX,y,z+run*.5,width,run,cast,M.CONCRETE)
  f.b.quad(f.p(B,y-rise,z),f.p(A,y-rise,z),f.p(A,y,z),f.p(B,y,z),pale,M.CONCRETE)
  if(l)f.flat(stairX,y+.003,z+.026,width-.023,.039,
   j===1||j===n?0xb8884d:0x897f71,M.STONE)
 }
 f.b.quad(f.p(A,h-.249,a),f.p(B,h-.249,a),f.p(B,H-.249,b),f.p(A,H-.249,b),0x9b9489,M.STUCCO)
 for(let s of [-1,1]){
  const x=stairX+s*width*.5,d=x+s*.016
  f.beam([d,h-.062,a],[d,H-.062,b],.373,.126,cast,M.CONCRETE)
  railings(f,l,x-s*.024,a,b,h,H,s)
 }
}
export function steps(f,l){
 for(let i=0;i<3;i++){
  const h=decks[i+1],a=runs[i][1],b=i===2?landingEnd:runs[i+1][0]
  climb(f,l,i)
  f.box(stairX,h-.124,(a+b)*.5,width,.248,b-a,cast,M.CONCRETE,53)
  railings(f,l,stairR-.024,a,b,h,h,1)
  f.box(stairL+.02,h+.528,a,.051,1.115,.044,steel,M.METAL,15)
  if(l){
   const east=f.sub(stairR+.041,(a+b)/2,-pi/2,h)
   east.box(0,.697,0,.485,.563,.033,0x37575c,M.METAL,61)
   sign(east,0,.708,.021,.235,.321,''+(i+2),paper,'Sans',670,1)
   f.box(stairX,h-.283,(a+b)/2,1.143,.059,.257,rail,M.METAL,47)
   f.box(stairX,h-.321,(a+b)/2,1.072,.024,.189,0xffe5be,M.GLOW,47)
  }
 }
 railings(f.sub(stairL,landingEnd,-pi/2),l,0,0,width,decks[3],decks[3],1)
 // The first haunch ends where there is headroom to walk underneath.
 const z=runs[0][0],end=z+3.944
 for(let x of [stairL+.077,stairR-.077]){
  const p=f.p(x,decks[0],z+.59),q=f.p(x,1.999,end),r=f.p(x,decks[0],end)
  f.b.tri(p,x<stairX?q:r,x<stairX?r:q,cast,M.CONCRETE)
 }
 f.box(stairX,1.068,end-.073,width-.132,1.844,.153,pale,M.CONCRETE,15)
}
