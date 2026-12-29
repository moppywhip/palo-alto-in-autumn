import assert from 'node:assert/strict'
import {d,w,g,walk,report} from './eastWalks.js'
import {Walker} from '../src/walker.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {rooms,roomAt,roomStep} from '../src/rooms.js'
import {plazaGuests,plazaShops,tea,shades,scoop,y0} from '../src/ramonaPlan.js'
const {abs,hypot,ceil,cos,sin,min,max}=Math
const names=new Set(),doors=[],triangles=[],b=new Batch()
setPrinter(id=>{names.add(id.split('/')[0]);return [0,0,1,1]})
const row=d.b.find(a=>a[0]===1012)
assert.deepEqual(row[4].slice(0,6),[122.862,11.96,114.67,11.96,114.67,11.47])
for(let l=0;l<=2;l++){
 b.vi=b.ii=0
 building(b,row,l)
 triangles.push(b.ii/3)
 const pairs=new Set()
 const upper=[0,0,0]
 let gable=0,tower=0,bridge=0
 for(let i=0;i<b.vi;i++){
  let [x,y,z,u,v]=b.v.subarray(i*5,i*5+5),m=b.n[i*4+3]
  assert(Number.isFinite(x+y+z+u+v))
  if(x>117.96&&x<123.012&&z>12&&z<19.5)gable=max(gable,y)
  if(x>94&&x<99.31&&z>11&&z<16.37)tower=max(tower,y)
  if(x>104.4&&x<111.73&&z>35&&z<40.02)bridge=max(bridge,y)
  // Keep the same addressed window glass at all viewing distances.
  if(x>100&&x<114.58&&z<11.96&&m===23&&u<0&&v<0&&y>5.24&&y<7.66)upper[0]++
  if(x>114.85&&x<122.79&&z<12.352&&m===23&&u<0&&v<0&&y>5.267&&y<7.521)upper[1]++
  if(x<95.06&&z>16.533&&z<31.422&&m===23&&u<0&&v<0&&y>5.267&&y<7.521)upper[2]++
  if(z>24.855||x<96.297)continue
  assert(m<50||m>57,'stock shop image')
  if(y<.305||y>2.139||m===30||m===31||m===36)continue
  if(abs(u)>2048&&v>2048){
   const X=abs(u)-4096,Z=v-4096
   pairs.add(X)
   if(l===2)doors.push([X,Z,x-X,z-Z,Math.sign(u)])
  }else assert(g.inside(x,z)||g.occupied(x,z,.153),'unmarked fixture at '+[x,y,z])
 }
 assert.equal(pairs.size,6)
 assert(abs(gable-9.6)<.33&&abs(tower-19.8)<.22&&abs(bridge-19.54)<.25,'roof levels '+[gable,tower,bridge])
 assert(upper.every(u=>u>8),'lost upper floor '+upper)
}
for(let name of ['101','101 Seicha','101 menu','101 poster 1','THE SHADE STORE','ROMAN SHADES','TEXTURES','110 cedar letters','110 wallpaper','HANDMADE ICE CREAM','110 slate 1','110 cup pattern','110 placard'])assert(names.has(name),name)
const patrons=[]
plazaGuests((f,x,z,a)=>{
 const q=f.sub(x,z,a)
 const p=w.life.crowd[z<0?'patrons':'static'].find(v=>hypot(v.x-q.x,v.z-q.z)<.001&&abs(v.a-q.a)<.001)
 assert(p,'missing customer')
 if(z<0)assert(roomAt(p.x,p.z)>=0)
 else assert.equal(roomAt(p.x,p.z),-1)
 assert.equal(!!(g.occupied(p.x,p.z,.121)||g.inside(p.x,p.z)),z<0)
 assert.equal(p.y,f.y)
 for(let v of patrons)assert(hypot(p.x-v.x,p.z-v.z)>.574)
 patrons.push(p)
})
assert.equal(patrons.length,26)
const planner=new Walker(w).planner,exits=[]
for(let s of plazaShops){
 const room=rooms.findIndex(r=>r.name===s.name),[X,Z,W,H]=s.grid
 assert(room>0)
 const x0=s.x-s.door,z0=s.z+s.recess
 assert(planner.fromStore([x0,z0+.358],room))
 // The open-door clearance is measured from the stored hinge tags,
 // including the moving lettering in the last two leaves.
 let clear=9,count=0,walked=0
 const hinges=doors.filter(([x])=>abs(x-x0)<1.1)
 for(let x=x0-1.937;x<x0+1.944;x+=.024)for(let z=z0-1.934;z<z0+.825;z+=.031){
  if(g.inside(x,z)||g.occupied(x,z,.287))continue
  for(let [u,w,a,b,d]of hinges){
   let v=min(1,max(0,(hypot(x-u,z-w)-2.775)/2.249)),r=d*(1-v*v*(3-2*v))*1.559
   clear=min(clear,hypot(x-u-a*cos(r)-b*sin(r),z-w-b*cos(r)+a*sin(r)))
  }
 }
 assert(clear>.246&&clear<.485,'moving glass clearance '+clear)
 for(let i=0;i<W;i++)for(let j=0;j<H;j++){
  let x=X+roomStep*i,z=Z+roomStep*j
  if(roomAt(x,z)!==room||g.inside(x,z)||g.occupied(x,z,.287))continue
  count++
  assert.equal(g.floor({x,z}),y0)
  const p=planner.fromStore([x,z],room)
  assert(p&&roomAt(...p.at(-1))===-1,'trapped in '+[s.name,x,z])
  if(!g.occupied(x,z,.317))assert(planner.exits[room][i+j*W],'disconnected '+[s.name,x,z])
  if((i+7*j)%7)continue
  let a={x,z}
  for(let [u,v]of p.slice(1)){
   let n=ceil(hypot(u-a.x,v-a.z)/.069),dx=(u-a.x)/n,dz=(v-a.z)/n
   for(let k=0;k<n;k++){
    const h=g.floor(a)
    g.move(a,dx,dz)
    assert(abs(h-g.floor(a))<.045)
   }
   assert(hypot(a.x-u,a.z-v)<.046,'blocked path '+[x,z,u,v,a.x,a.z])
  }
  walked++
 }
 assert(count>763&&walked>90)
 exits.push({shop:s.name,count,walked,clear})
}
console.log({triangles,exits})

// Follow the storefront past all three doors and turn down the
// passage. Check both approaches to the corner at walking pace.
walk([[92.825,9.528],[101.965,9.417],[110.687,9.53],[121.018,9.184],[124.521,9.184],[124.522,21.184]])
walk([[92.61,13.887],[95.265,13.887],[96.196,12.517],[96.873,11.348],[96.873,9.51]])
walk([[97.258,9.68],[97.97,14.939],[98.733,15.484],[100.372,15.486],[105.182,15.28],[105.282,19.03]])
walk([[110.687,9.375],[110.687,13.794],[108.853,14.118],[108.465,15.613],[108.465,21.83],[109.295,22.606],[112.138,22.606],[113.09,21.614],[113.038,13.53],[110.687,13.794]])
walk([[116.935,9.188],[116.935,14.176],[119.056,14.227],[119.052,18.038],[118.706,18.701],[118.706,22.333]])
walk([[119.056,15.996],[121.417,16.076]])
const auto=new Walker(w)
for(let [s,x,z]of [[tea,105.281,18.041],[tea,100.318,14.414],[shades,113.004,21.146],[scoop,118.788,21.472],[scoop,120.097,15.436]]){
 auto.go({x,z,a:0,b:0})
 assert.equal(auto.place,s.name)
 assert(auto.guide(8))
 let n=0
 while(!auto.trail.finished&&n++<23607){
  auto.trail.advance(g,auto.p,.153)
  assert(auto.trail.stalled<1.1,'route to Paly blocked')
 }
 assert(auto.trail.finished)
}
report()
