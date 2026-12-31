// The dark western bay at 200 California has a stair rising across the
// facade. The return inside the opening is inferred from the space left
// between the piers. Each run uses the same limits as its walking grade.
import {M} from './palette.js'
import {door} from './millwork.js'
import {local,solid,glass,point} from './calParkFrame.js'

const L=239.391,A=240.278,B=241.891,R=242.831
const entry=-13.433,near=-13.91,far=-14.921,high=-16.835,back=-17.985
const base=.147,top=3.174,rise=(top-base)/17
const tread=0xbba98e,band=0x887661,metal=0x46443e,pale=0xdac9ad
const level=i=>base+rise*i

function slab(f,u,U,v,V,y,depth=.139){
 f.box((u+U)/2,y-depth*.5,(v+V)/2,U-u-.003,depth,V-v-.003,tread,M.AGGREGATE)
}

function rail(f,l,x,z,X,Z,h,H){
 const distance=Math.hypot(X-x,Z-z)
 const n=l?Math.ceil(distance/.235):2
 for(let dh of [.175,.905])f.pipe([x,h+dh,z],[X,H+dh,Z],.023,metal,M.METAL,.023,l?8:5)
 for(let j=0;j<=n;j++){
  const t=j/n,s=j===0||j===n?.022:.012
  f.pole(x+t*(X-x),z+t*(Z-z),h+t*(H-h)-.054,.957,s,metal,M.METAL,s,l?7:4)
 }
}

function along(f,l,x,X,z,Z,start,n){
 const d=(Z-z)/n
 for(let j=0;j<n;j++){
  const y=level(start+j+1),v=Z-j*d
  slab(f,x,X,v-d+.002,v-.002,y)
  if(l)f.flat((x+X)/2,y+.003,v-.041,X-x-.035,.054,band,M.AGGREGATE)
 }
}

export function spaStair(f,l,g){
 // The rear landing opens along the length of a closed office door.
 solid(f,g,239.034,back-.164,L,-15.424,6.046,pale)
 solid(f,g,R,back-.155,242.968,-15.531,6.061,pale)
 solid(f,g,A,high,R+.022,far,5.845,0xb8ac94)
 if(g){
  const guard=(x,z,X,Z)=>g.wall(...point(f,x,z),...point(f,X,Z),.041)
  guard(L,near,B,near)
  guard(B,near,B,entry)
  return
 }
 f.box((L+R)*.5,5.993,-16.483,3.501,.237,3.211,0xbca987,M.STUCCO)
 f.box((L+R)*.5,6.117,-16.484,3.514,.044,3.212,0x9c9387,M.GRAVEL)
 // Two treads facing the street, seven below the open transom,
 // then the return up to the lit lobby.
 along(f,l,B,R,near,entry,0,2)
 slab(f,B+.002,R,far,near,level(2))
 const d=(B-A)/7
 for(let j=0;j<7;j++){
  const u=B-d*j,y=level(3+j)
  slab(f,u-d+.002,u-.002,far,near,y)
  if(l)f.flat(u-.043,y+.003,(near+far)*.5,.06,near-far-.037,band,M.AGGREGATE)
 }
 slab(f,L,A-.002,far,near,level(9))
 along(f,l,L,A,high,far,9,8)
 slab(f,L,R,back,high,top,.194)
 rail(f,l,B-.01,entry,B-.01,near,base,level(2))
 for(let z of [near+.012,far+.02]){
  f.beam([B,level(2)-.041,z],[A,level(9)-.044,z],.126,.063,band,M.METAL)
  if(z>near)rail(f,l,B-.067,z,A,z,level(3),level(9))
 }
 rail(f,l,L+.027,near+.015,A-.053,near+.015,level(9),level(9))
 for(let x of [L+.051,A-.049]){
  f.pipe([x,level(9)+.909,far],[x,top+.924,high],.024,metal,M.METAL)
  for(let t of [.117,.844]){
   const v=far+(high-far)*t,h=level(9)+.902+t*rise*8
   f.pipe([x,h,v],[x<L+.122?L:A,h,v],.017,metal,M.METAL)
  }
 }
 const q=f.sub(241.15,back,0,top-.155)
 door(q,0,.029,1.144,2.411,metal,l,'200',false,M.GLASS)
 for(let x of [-1.09,1.072])glass(q,l,x,1.49,.022,.807,1.714,1,metal,0x818582,M.BLINDS)
 glass(f,l,241.539,4.994,far+.008,2.201,1.373,2,metal,0x697478,M.GLASS)
 for(let [u,v]of [[239.951,-15.431],[241.562,-17.331]]){
  f.box(u,5.859,v,.498,.047,.307,metal,M.METAL)
  f.box(u,5.831,v,.439,.022,.263,0xffde9b,M.GLOW)
 }
}

export function spaGrade(x,z){
 const [u,v]=local(x,z)
 if(u>239.03&&u<252.873&&v< -13.184&&v> -16.917){
  if(u<L||u>R||v>=entry)return base
  if(v>near&&u<B)return base
 }
 if(u<L||u>R||v<back||v>=entry)return null
 if(v<=high)return top
 if(v<=far)return level(9+Math.ceil((far-v)*8/(far-high)))
 if(v<=near)return level(u<=A?9:u>=B?2:2+Math.ceil((B-u)*7/(B-A)))
 return level(Math.ceil((entry-v)*2/(entry-near)))
}
