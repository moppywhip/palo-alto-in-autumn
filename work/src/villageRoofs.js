// The terracotta perimeter and gallery of each building are independent
// of the set-back roof behind. Cross sections fitted to 3DEP roof returns.
import {onWall} from './villageSuitePlan.js'
import {peets} from './villageCoastalPlan.js'
import {counter50,valleyTurn} from './villageValleyPlan.js'
import {gotts,endPaper,screenLine} from './villageRoadsidePlan.js'
import {roadsideCover,arcadePosts} from './villageRoadsideRoof.js'
import {openTimbers,bakeryPost} from './bakeryStreet.js'
import {upperStore,pharmacySetup} from './villagePharmacy.js'
import {encinaPlacement} from './villageEnds.js'
import {designApproach,designWall,designScreen} from './villageDesign.js'
import {serviceWall,courtRoof,serviceYards} from './villageService.js'
import {marketHall} from './marketHall.js'
import {edge,down} from './mesh.js'
import {M,pi,round,ceil,max,min,cos,tint,rng,smooth} from './palette.js'
import {village,valleySide,villageWalls,villagePolygon,villagePos} from './villagePlan.js'
import {pane} from './millwork.js'
const clay=0xc26e49,wood=0x604634,tan=0xa68b69,cypress=0x6f5643
export const runs=[
 // local start, walk angle, span, depth to beam, eave, ridge run & rise,
 // material, bays. +z (right of local tangent) faces the drive aisle.
 [1.93,-3.74,0,99.46,3.19,3.004,10.32,1.038,0,24],
 [101.39,-3.74,-pi/2,11.96,2.48,3.004,4.21,.42,2,3],
 [-7.87,-25.32,1.142,23.59,2.116,3.01,4.17,.37,2,6],
 [129.13,18.58,pi,74.36,3.437,3.02,8.92,1.133,0,18],
 [valleyTurn.x,valleyTurn.z,valleyTurn.a,valleyTurn.w,3.139,3.02,5.93,.797,2,5],
 [valleySide.x,valleySide.z,valleySide.a,valleySide.w,3.326,3.014,7.62,1.402,0,15],
 [62.65,83.83,0,66.48,3.419,2.958,9.616,1.047,0,16],
 [129.13,83.83,-pi/2,30.66,3.39,3,7.11,.94,1,8],
 [129.13,45.36,-pi/2,26.78,3.257,3,7.11,.94,1,7],
 [120.21,-5.19,0,98.65,3.253,2.991,9.936,.982,0,24],
 [218.86,-5.19,-pi/2,9.25,3.104,3.02,4.91,.76,2,2],
 [117.64,-14.66,pi/2,9.47,1.342,2.992,4.56,.643,2,2],
 [223.82,17.19,pi,52.26,3.646,3.033,7.59,1.638,0,13],
 [171.56,17.19,pi/2,63.35,3.472,3.052,8.43,1.194,0,15],
 [171.56,80.54,0,56.33,3.574,3.002,7.776,1.602,0,14],
 [232.05,-6.85,0,7.6,2.799,3.011,4.76,.858,2,2],
 [232.05,-34.16,pi/2,27.31,2.964,2.974,7.51,1.116,2,7],
 [242.9,-19.97,1.024,25.437,2.91,2.968,6.6,1.151,1,6],
 [256.13,1.75,-.56,19.75,2.268,2.967,7.992,1.048,2,5]
]
const ends=[
 [1.97,-4.938],[.262,.1],[.12,1.86],
 [3.288,.824],[.795,1.046],[1.22,2.334],[2.319,3.321],[3.47,.1],[.07,3.412],
 [3.052,3.25],[3.194,.022],[.04,3.17],
 [.96,3.683],[3.75,-4.222],[-6.144,2.997],[3.23,.467],[.33,2.918],[.24,2.245],[2.934,.448]
]
// Blend between the open street camera and the low ceiling of the gallery.
// Use the same beam offsets and overhangs as the built roof. Leave the far
// ends gradually so walking diagonally through a corner never snaps the lens.
const covers=runs.map(([x,z,a,L,d],k)=>{
 const [l,r]=ends[k],q=village(null).sub(x,z,a)
 // The custom clay roof at Wildseed takes over where the regular
 // beams stop. Stay under the eaves through the turn around the patio.
 const low=k===14?-3.472:-l,high=k===13?L+3.574:L+r
 return {...q,low,high,drive:d+.444}
})
export function underEaves(x,z){
 if(x< -520||x> -141||z<488||z>851)return 0
 let gap=3.55
 for(const e of covers){
  const dx=x-e.x,dz=z-e.z,u=e.u*dx+e.v*dz,v=e.u*dz-e.v*dx
  gap=min(gap,max(e.low-u,u-e.high,v-e.drive,-1.335-v))
 }
 return 1-smooth(0,3.55,gap)
}
const extra=[0,0,.019,.019,.019,.049,.032,.007,.007,0,.016,.016,.026,0,.026,0,.011,.015,.031]
const clearPosts=[[0,16],[0,23],[0,24],[1,1],[4,4],[4,5],[5,0],[5,9],[8,5],[10,1],[11,1],[13,4],[13,11],[13,15],[14,0],[14,1],[17,1]]
// One continuous clay apron turns across both sides of Gott's.
const plainLimits=(k,L)=>k===5?[ends[k][0],endPaper-L]:k===6?[62.65-gotts.hi,ends[k][1]]:ends[k]
const gap=(id,i)=>id===5&&i>11||id===6&&i<7||clearPosts.some(([k,j])=>k===id&&i===j)
const joint=(l,i,n,k)=>k===4&&i===2?7.831:k===4&&i===3?14.971:k===5&&i===1?4.332:l*i/n
export function villageStructure(world,insert){
 const q=village(null),g=world.nav
 serviceYards(world,insert)
 designApproach(world)
 encinaPlacement(world,insert)
 for(const [x,z,r]of arcadePosts)g.post(q,x,z,r)
 const t=q.sub(73.36,81.185)
 insert(t.x,t.z,roadsideCover,0,23)
 pharmacySetup(world,insert)
 for(let k=1;k<=6;k++){
  let p=villageWalls[k],x=0,z=0
  for(let j=0;j<p.length;j+=2){x+=2*p[j]/p.length;z+=2*p[j+1]/p.length}
  let [a,b]=villagePos(x,z)
  insert(a,b,mainRoof,k,[0,85,84,69,59,43,41][k])
 }
 runs.forEach(([x,z,a,L,d,y,S,H,kind,N],k)=>{
  let f=q.sub(x,z,a),p=f.sub(L/2,d)
  if(k===2)return
  insert(p.x,p.z,covered,k,L/2+9)
  for(let i=0;i<=N;i++)if(!gap(k,i)){
   const T=joint(L,i,N,k)
   if(kind===0&&i%3!==1)g.rect(f,T,d,.321,.384,.083)
   else g.post(f,T,d,.159)
  }
  for(let j=0;j<N;j+=3){
   let [X,,Z]=f.p(joint(L,j+.562,N),0,d*.51)
   world.light.add(X,Z,3.71,.63)
  }
 })
}
// Close the rake on every roof edge. The fascia follows the roof pitch,
// but the boarding behind it stops at the level of the arcade ceiling.
function rake(f,x,z,y,Z,Y,shop=false){
 const B=Math.min(y,Y)-.156
 // Where the tiles stop for an oak the rake is above a room. Step its
 // backing over the lintel so the low board stays outside the glass.
 const face=(a,b,low,u,v)=>f.b.quad(f.p(x,low,a),f.p(x,low,b),f.p(x,v-.037,b),f.p(x,u-.037,a),0x725744,M.PLANK)
 if(shop){
  const wall=.052,t=y+(Y-y)*(z-wall)/(z-Z)
  face(z,wall,B,y,t)
  face(wall,Z,3.097,t,Y)
 }else face(z,Z,B,y,Y)
 f.beam([x,y-.087,z],[x,Y-.087,Z],.177,.129,0x59412f,M.PLANK)
 f.beam([x,y+.002,z],[x,Y+.002,Z],.04,.15,0x986347,M.TILE)
}
function returnPitch(f,x,X,z,y,Z,Y){
 roofStrip(f,x,X,z,y,Z,Y)
 for(let a of [x,X])rake(f,a,z,y,Z,Y)
 f.box((x+X)*.5,Y-.093,Z,X-x,.197,.119,wood,M.PLANK)
}
function roofStrip(q,L,R,z,t,Z,T,c=clay,m=M.TILE){
 const flip=Z>z
 if(flip)q.b.quad(q.p(L,T,Z),q.p(R,T,Z),q.p(R,t,z),q.p(L,t,z),c,m)
 else q.b.quad(q.p(L,t,z),q.p(R,t,z),q.p(R,T,Z),q.p(L,T,Z),c,m)
}
function clayCap(q,L,R,z,y,s,h,l,weather=0){
 const n=round((R-L)/.196),rng1=rng(L*256+R+weather*202),w=(R-L)/n
 roofStrip(q,L,R,z,y,z-s,y+h,tint(clay,weather?.813:.933))
 q.box((L+R)/2,y-.052,z-.043,R-L,.086,.113,wood,M.PLANK)
 if(!l)return
 for(let i=0;i<n;i++){
  const x=L+(i+.5)*w,c=tint(weather?0xb18469:clay,rng1.b(.762,1.207)),d=.049+rng1.b(-.032,.029)
  q.pipe([x,y+.007,z+d],[x,y+h+.006,z-s],.078,c,M.TILE,.068,l===2?7:4,false)
  if(l===2){
   q.pipe([x,y+.007,z+d-.006],[x,y+.007,z+d+.009],.06,tint(c,.24),M.STUCCO,.06,7)
   q.pipe([x,y+.007,z+d+.007],[x,y+.007,z+d+.013],.046,0x472f28,M.STUCCO,.048,6)
  }
 }
 if(l===2)for(let k=.362;k<s;k+=.374)q.box((L+R)/2,y+h*k/s+.014,z-k,R-L,.047,.038,tint(clay,.717),M.TILE,31)
}
// Open latticework under the live oaks. Positions along the two longer
// runs use the outermost rafters visible on the county orthophoto.
const openBays={
 4:[[7.831,14.971]],
 5:[[4.332,15.203],[27.037,40.426]],
 6:[[92.38-62.65,96.86-62.65],[117.52-62.65,121.783-62.65]],
 7:[[83.83-75.21,83.83-67.33]],
 14:[[196.763-171.56,202.914-171.56]]
}
function covered(b,k,l,range=null){
 const [x,z,a,L,depth,t,S,H,kind,N]=runs[k],q=village(b).sub(x,z,a),[left,right]=range||plainLimits(k,L),w=L+left+right,u=(L+right-left)*.5
 // The short corner eaves end over the two cake-shop signs. The tile
 // plane still meets the main roof. Posts remain on the longer spans.
 const cut=range&&(k===4&&left<0||k===5&&left>0)
 const d=cut?.927:depth
 const r=rng(x*211+z),y=t+extra[k]+(cut?.112:0),s=d+.315,h=t+extra[k]-.293
 if(openBays[k]&&!range){
  let from=left
  for(const [A,B] of openBays[k]){
   const t=s-.052
   covered(b,k,l,[from,A-L,from===left])
   clayCap(q,A,B,.052,y+t*H/S,S-t,H*(S-t)/S,l)
   if(k===14)rake(q,A,s,y,s-S,y+H)
   openTimbers(q,A,B,d,y,l)
   from=-B
  }
  covered(b,k,l,[from,right])
  return
 }
 const beam=kind===1?0x50372a:0x493d33
 const weather=k===3||k===6||k===0&&L>56
 clayCap(q,-left,L+right,s,y,S,H,l,weather)
 const shops=k===4||k===5||k===6||k===7
 for(let x of [-left,L+right])if(k!==13&&k!==14||k===13&&x<0||k===14&&x>L*.5)rake(q,x,s,y,s-S,y+H,shops&&x>0&&x<L)
 q.box(u,h,d,w,.299,.259,beam,M.PLANK)
 q.box(u,h+.127,d+.068,w,.083,.357,tint(beam,.79),M.PLANK)
 q.box(u,h-.077,d,w,.11,.198,beam,M.PLANK)
 q.box(u,y-.157,s-.102,w,.141,.098,tint(wood,.684),M.PLANK)
 // Visible underside incl the overhang. Shift successive planks vertically
 // with the shallow roof pitch. Low detail still has an enclosed soffit.
 if(!l){
  const wall=shops?-.083:-.75
  q.box(u,y-.143,(s+.02+wall)/2,w,.114,s+.02-wall,wood,M.PLANK)
 }
 else{
  const n=ceil((s+.76)/.238)
  for(let j=0;j<n;j++){
   let p=(s+.76)*(j+.5)/n
   const Y=y-.177+p*H/S,Z=s-p,plank=(s+.76)/n
   const c=tint(k===9?0xafa495:0x9e8f7d,r.b(.913,1.123))
   // Longitudinal grain. The walk turns twice across the diagonal wing.
   // Break the boards on the beams, with a slightly grey exposed face.
   q.box(u,Y,Z,w,.123,plank+.006,0x6a5846,M.PLANK,31)
   const z0=Z-plank*.5+.001,z1=Z+plank*.5-.001,B=y-.239+p*H/S
   for(let i=-1;i<=N;i++){
    let x=max(-left,i*L/N),X=min(L+right,(i+1)*L/N),offset=((j*13+i+1)%10)*.1
    if(X<=x)continue
    let o=.061*j+.032*i
    b.quad(q.p(x,B,z1),q.p(x,B,z0),q.p(X,B,z0),q.p(X,B,z1),tint(c,1+.022*cos(i*47+j)),M.PLANK,down,
     [offset+.006,o,offset+.094,o+(X-x)*.316])
   }
  }
  // Closely spaced joists, metal stirrups and cafe lights.
  const nn=2*N
  for(let j=0;j<=nn;j++){
   let p=L*j/nn
   if(p>L+right||p< -left)continue
   const stop=cut?-.041:-.415
   q.beam([p,y-.176,s+.037],[p,y-.176+(s-stop)*H/S,stop],.221,j%2?.126:.205,beam,M.PLANK)
   if(l===2){
    q.box(p,y-.193,s+.046,j%2?.127:.206,.142,.016,0x776352,M.PLANK)
    if(j%2===0)for(let v of [-.076,.076])q.box(p+v,h-.049,d+.137,.022,.032,.037,0x322d29,M.METAL)
    if(j%4===1&&!cut){
     q.box(p,y-.227,1.487,1.147,.087,.218,0x716b5b,M.METAL)
     q.box(p,y-.279,1.487,1.04,.026,.136,0xffebb6,M.GLOW)
    }
   }
  }
  if(l===2){
   q.box(u,y-.064,s+.007,w,.024,.022,0x403633,M.METAL)
   let n=ceil(w/.379)
   for(let j=0;j<n;j++){
    let p=(j+.18)*w/n-left
    if(k===14&&p>18.44&&p<25.21||k===13&&p>39.31&&p<47.11)continue
    q.box(p,y-.096,s+.027,.032,.063,.04,0x403633,M.METAL)
    q.ball(p,y-.134,s+.034,.029,0xffe2ad,M.GLOW,.045,.028,4)
   }
  }
 }
 if(range&&!range[2])return
 for(let j=0;j<=N;j++){
  const d=depth
  if(gap(k,j))continue
  const T=joint(L,j,N,k),plain=kind===0&&j%3!==1,post=plain?.336:.207,base=plain?0xcab69c:beam
  if(k===13&&j===10||k===14&&j>=5&&j<=7){
   bakeryPost(q.sub(T,d),l,h,k===13,k===14&&j===6)
   continue
  }
  q.box(T,(h+.147)*.5,d,post,h-.147,plain?.36:.218,base,plain?M.STUCCO:M.PLANK,15)
  if(!l)continue
  q.box(T,.465,d,post+.021,.396,.407,tint(base,.72),plain?M.CONCRETE:M.METAL,31)
  q.box(T,h-.197,d,post+.14,.146,.399,tint(base,.939),M.PLANK)
  if(l===2){
   q.box(T,h-.281,d,post+.114,.042,.373,tint(base,.661),M.PLANK)
   if(plain){
    for(let s of [-1,1])q.box(T+s*.088,h*.5,d+.178,.019,h-.48,.013,0x886f58,M.STUCCO)
   }else for(let y of [.49,.58,h-.381,h-.467])q.disk(T,y,d+.121,.017,.017,0x31302b,M.METAL,6)
   if(j%4===2){
    q.pipe([T+.19,.262,d-.079],[T+.19,h-.092,d-.079],.045,0x705645,M.METAL,.045,6)
    for(let h of [.64,1.964])q.box(T+.18,h,d-.071,.172,.039,.117,0x423b32,M.METAL,31)
   }
  }
 }
}

function ridge(f,x,X,z,Z,y,Y,l){
 const s=(Z-z)*.5,m=(z+Z)*.5
 roofStrip(f,x,X,Z,y,m,Y)
 roofStrip(f,x,X,z,y,m,Y,0xb67351)
 f.pipe([x,Y+.038,m],[X,Y+.038,m],.159,0xb96942,M.TILE,.159,8)
 for(let t of [x,X]){
  let a=t===x?pi/2:-pi/2
  let v=f.sub(t,m,a)
  v.b.tri(v.p(-s,y,0),v.p(s,y,0),v.p(0,Y,0),0x946d4f,M.PLANK)
  for(let j of [-1,1])v.beam([s*j,y,-.033],[0,Y,-.033],.232,.221,wood,M.PLANK)
 }
 if(l)for(let j=x+.08;j<=X;j+=.227)for(let k of [1,-1])f.pipe([j,y+.012,m+k*s],[j,Y+.024,m],.073,0xc87856,M.TILE,.071,5,false)
}
function clerestory(f,x,X,z,Z,base,y,l,n=8,light=0x5a5548){
 const w=X-x,c=(x+X)/2,d=Z-z
 f.box(c,(base+y)/2,(z+Z)/2,w,y-base,d,0x806451,M.PLANK,31)
 for(let t=0;t<4;t++){
  const w2=t%2?d:w
  const v=f.sub(c,(z+Z)/2,pi*t/2).sub(0,(t%2?w:d)*.5+.026)
  let k=t%2?max(3,round(d/1.24)):n
  pane(v,0,w2-.248,y-min(.948,y-base-.283),y-.103,k,0x594433,M.GLASS,l,.01,0,.066,light)
  v.box(0,y-.048,.048,w2+.36,.103,.282,cypress,M.PLANK)
  v.box(0,base+.107,.044,w2+.087,.242,.154,cypress,M.PLANK)
  if(l)for(let j=0;j<=k;j+=2)v.box((j/k-.5)*(w2-.23),y-.511,.087,.118,1.094,.189,wood,M.PLANK)
 }
}
function yard(q,x,z,w,d,y,l){
 q.box(x,y,z,w,.251,d,0xcac0b2,M.ROOF,31)
 for(let s of [-1,1]){
  q.box(x,y+.098,z+s*d*.49,w,.281,.153,0xb5a599,M.STUCCO,31)
  q.box(x+s*w*.49,y+.098,z,.132,.281,d,0xb5a599,M.STUCCO,31)
 }
 if(l===0)return
 let r=rng(x*z)
 for(let i=0;i<ceil(w/8);i++){
  const u=x+(.5-(i+.5)/ceil(w/8))*(w-3),v=z+d*r.b(-.235,.235),h=r.b(.51,1.26)
  q.box(u,y+h/2+.17,v,2.2,h,1.358,r.pick([0xa59c90,0xbfbdb3,0xb8a99b]),M.METAL)
  q.box(u,y+h+.176,v,2.336,.088,1.502,0xaba69e,M.METAL)
  q.pole(u+.317,v,y+h+.213,.066,.513,0x746f68,M.METAL,.508,10)
  q.box(u-1.263,y+.29,v,.367,.411,.631,0xafaca5,M.METAL)
 }
}
function mainRoof(b,k,l){
 if(k===6)return marketHall(b,l)
 const q=village(b),p=villageWalls[k],v=villagePolygon(p)
 const H=[0,3.221,3.311,3.241,3.628,3.382,4.693][k]
 const cap=k===2?[...p.slice(0,2),...screenLine,...p.slice(4)]
  :k===4?[...p.slice(0,2),171.56,64.314,189.972,64.314,189.972,80.54,...p.slice(4)]:null
 b.poly([cap?villagePolygon(cap):v],H,0xa9947e,M.ROOF)
 for(let i=0;i<p.length/2;i++){
  const e=edge(p,i),f=q.sub(e.cx,e.cz,e.a)
  const storefront=[null,[0],[0,1,2,6,7,8],[0],[0,1,9],[0,1,4,5],[]][k].includes(i)
  // Whole window bays, transoms and recessed doors occupy these edges.
  // Leave the shell closed behind them for unloaded cells on the skyline.
  if(storefront){
   const start=k===2&&i===1?gotts.hi-62.65:k===4&&i===1?18.44:0
   const end=k===2&&i===0?endPaper:k===4&&i===0?47.11:e.w
   let last=k===2&&i===0?counter50:k===4?start:0
   // Let the glass continue around the coffee shop and cake shop.
   // At the clothing wing the backing board is inset 3.975 m, so it
   // reaches the angled taqueria wall before the front beam does.
   const stop=k===2&&i===1?end-peets.returnLength:k===2&&i===7?end-3.975*Math.tan(pi-valleyTurn.a):end
   for(const {a,b} of [...onWall(k,i),{a:stop,b:stop}]){
    if(a>end+.0001)continue
    if(a-last>.0001)f.front((last+a-e.w)/2,(H+.132)*.5,-3.975,a-last,H-.132,0x75604f,M.PLANK)
    last=b
   }
   const mid=(start+end-e.w)/2
   f.front(mid,H-.259,-.145,end-start,.518,0x755b42,M.PLANK)
   f.box(mid,.196,-1.9,end-start,.127,4.055,tan,M.PLANK)
  }else if(k===1&&i===11)designWall(f,e.w,l)
  else if((k===3&&(i===1||i===9))||(k===1&&i===1))continue // Glass returns are part of the shops
  else serviceWall(f,k,i,e.w,H,l)
 }
 if(k===1){
  clayCap(q,96.449,102.495,-3.116,3.005,7.438,1.037,l)
  rake(q,96.449,-3.116,3.005,-10.554,4.042)
  q.box(98.99,2.812,-3.439,5.193,.164,.616,0x5e4834,M.PLANK)
  designScreen(q,l)
  clayCap(q.sub(-8.18,-26,1.1443),-.162,24.591,.53,2.971,3.117,.559,l,true)
  for(let t of [-.162,24.591])rake(q.sub(-8.18,-26,1.1443),t,.53,2.971,-2.587,3.53)
  yard(q,76.9,-18.99,53.96,9.219,3.218,l)
  yard(q,29,-17.74,16.829,10.14,3.222,l)
  returnPitch(q,-.04,102.47,-10.554,4.042,-15.496,3.034)
  const loft=[-6.189,-23.362,-1.359,-12.032,20.378,-12.032,20.378,-23.362]
  b.poly([villagePolygon(loft)],5.158,0xbeb4a4,M.ROOF)
  for(let j=0;j<4;j++){
   const e=edge(loft,j),v=q.sub(e.cx,e.cz,e.a)
   v.box(0,4.169,-.057,e.w+.124,2.162,.139,0x76634f,M.PLANK)
   v.box(0,5.171,.017,e.w+.206,.099,.256,wood,M.METAL)
   if(j===0||j===1){
    let n=j===1?4:2
    for(let i=0;i<n;i++){
     let x=((i+.5)/n-.5)*e.w,w=e.w/n-.438
     v.front(x,4.472,.024,w,.892,0x352f25,M.PLANK)
     if(l)for(let k=0;k<8;k++)v.box(x,4.074+k*.114,.051,w,.059,.122,0x73533c,M.PLANK)
    }
   }else pane(v,0,e.w-.64,3.922,4.94,round(e.w/1.28),cypress,M.BLINDS,l,.04)
  }
  yard(q,8.818,-17.949,7.177,5.611,5.206,l)
  clerestory(q,37.78,56.62,-27.51,-10.06,3.152,6.027,l,13)
  ridge(q,37.29,57.014,-27.86,-9.57,5.996,6.974,l)
 }else if(k===2){
  returnPitch(q,48.1,126.88,23.613,4.178,28.21,3.263)
  // Fit the lower purlin between the room ceilings and the roof deck.
  returnPitch(q,89.9,125.802,77.946,4.01,73.42,3.268)
  yard(q,89.08,35.31,74.34,14.5,3.301,l)
  yard(q,95.49,62.051,60.131,14.34,3.282,l)
  clerestory(q,77.48,117.18,54.039,68.39,3.265,4.72,l,24)
  yard(q,97.313,61.337,40.22,15.33,4.692,l)
  courtRoof(q,l)
 }else if(k===3){
  returnPitch(q,117.158,222.11,-11.559,3.973,-16.519,3.205)
  yard(q,152.65,-20.42,65.21,8.26,3.185,l)
  clerestory(q,185.99,221.89,-33.947,-11.64,3.108,5.661,l,24)
  q.box(203.87,5.71,-22.661,36.592,.246,22.804,wood,M.PLANK)
  yard(q,203.94,-23.113,35.63,21.44,5.747,l)
 }else if(k===4){
  const c=0x76573e
  clerestory(q,174.24,224.59,20.816,34.043,3.425,5.715,l,32)
  ridge(q,173.91,225.131,20.183,34.683,5.711,7.577,l)
  // The lower beams turn inward over Suite 110. Keep the clerestory
  // skirt above the exposed sloping rafters inside that room.
  clerestory(q,174.161,227.9,64.443,76.983,4.118,5.711,l,32)
  q.box(201.039,3.741,67.317,53.711,.824,5.688,0x806451,M.PLANK,15)
  q.box(208.866,3.747,73.526,37.997,.824,6.88,0x806451,M.PLANK,15)
  ridge(q,173.845,228.69,63.847,77.61,5.684,7.561,l)
  const half=14.91,zc=48.616,ry=3.144,rb=5.741
  upperStore(q,l)
  const front=q.sub(176.341,0,pi/2)
  clayCap(front,31.101,67.43,.75,5.784,2.001,1.481,l,1)
  for(let x of [31.101,67.43])rake(front,x,.75,5.784,-1.251,7.265)
  q.box(177.651,6.631,49.266,.219,1.238,36.329,0x715140,M.PLANK)
  q.pipe([177.561,7.248,31.113],[177.561,7.248,67.43],.084,clay,M.TILE,.087,8)
  // A barrel vault spanning the CVS floor, visible above the tiled wings.
  q.box(194.026,4.516,zc,34.301,2.752,half*2,0x807362,M.PLANK,15)
  for(let j=-13;j<13;j++){
   const Z=half*j/13,D=half*(j+1)/13,y=rb+ry*(1-(Z/half)**2),Y=rb+ry*(1-(D/half)**2)
   roofStrip(q,182.868,211.103,Z+zc,y,D+zc,Y,0x8d7561,M.ROOF)
   const u=rb+.457+.343*(1-(Z/half)**2),v=rb+.457+.343*(1-(D/half)**2)
   b.quad(q.p(177.544,u,Z+zc),q.p(177.544,v,D+zc),q.p(182.868,Y,D+zc),q.p(182.868,y,Z+zc),0x9e8063,M.ROOF)
   if(l&&!(j%3))q.beam([177.544,u+.051,Z+zc],[182.868,y+.046,Z+zc],.071,.083,0x75614b,M.METAL)
   for(let x of [211.103]){
    b.quad(q.p(x,rb-.033,Z+zc),q.p(x,rb-.033,D+zc),q.p(x,Y,D+zc),q.p(x,y,Z+zc),c,M.PLANK)
    q.beam([x,y,Z+zc],[x,Y,D+zc],.139,.149,wood,M.PLANK)
   }
  }
  yard(q,217.954,49.2,13.527,28.249,4.24,l)
  for(let x of [181,194.6,208.92])for(let z of [35.31,63.69])q.box(x,5.252,z,4.616,3.48,2.678,0x817560,M.ROOF)
 }else if(k===5){
  b.poly([v],6.284,0xac8c6f,M.ROOF)
  for(let i=0;i<p.length/2;i++){
   const e=edge(p,i),f=q.sub(e.cx,e.cz,e.a)
   f.front(0,4.836,0,e.w,2.938,0x9e896e,M.PLANK)
   pane(f,0,e.w-.41,4.091,5.696,ceil(e.w/1.34),wood,M.GLASS,l,.041)
   f.box(0,6.195,0,e.w+.756,.272,.782,cypress,M.PLANK)
  }
  const v5=q.sub(254.42,-23.669,1.022)
  yard(v5,10.29,0,20.14,15.139,6.287,l)
  yard(q,243.1,-28.39,20.711,10.342,6.267,l)
 }
}
