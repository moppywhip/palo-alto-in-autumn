// Street elevations are normalized to local grade. The channel is a
// separate walkable surface below this plane. Neither the deck nor the
// cut leaks into the other when the player walks across their overlap.
import {Frame,unit,projectToSegment} from './mesh.js'
import {abs,min,max,floor,hypot,atan2,clamp} from './palette.js'
const size=16,scale=2,stride=33,datum=.105
const key=(x,z)=>floor(x/size)*1024+floor(z/size)
const unpack=s=>{
 const values=new Uint16Array(stride*stride)
 let i=0,k=0
 while(i<s.length){
  const a=s.charCodeAt(i++)-49
  if(a===77){k+=(s.charCodeAt(i++)-49)*40+s.charCodeAt(i++)-49;continue}
  values[k++]=a*32+s.charCodeAt(i++)-49
 }
 if(k!==values.length)throw new Error('Incomplete creek elevation tile')
 return values
}
export class Crossing{
 constructor(name,x,z,X,Z,half,rise,kind){
  this.name=name;this.x=x;this.z=z;this.X=X;this.Z=Z;this.half=half
  this.kind=kind;this.rise=rise;this.road=kind==='middle'||kind==='real'
  const dx=X-x,dz=Z-z
  this.length=hypot(dx,dz);this.u=dx/this.length;this.v=dz/this.length;this.a=atan2(dz,dx)
  this.cx=(x+X)*.5;this.cz=(z+Z)*.5
  this.r=4+this.length*.5+half
 }
 along(x,z){return (x-this.x)*this.u+(z-this.z)*this.v}
 side(x,z){return (z-this.z)*this.u-(x-this.x)*this.v}
 point(t,k=0){return [this.x+this.u*t-this.v*k,this.z+this.v*t+this.u*k]}
 frame(b){return new Frame(b,this.x,this.z,this.a)}
 contains(x,z,extra=0){
  if(abs(x-this.cx)>this.r+extra||abs(z-this.cz)>this.r+extra)return false
  const l=this.along(x,z)
  return l>=-extra&&l<=this.length+extra&&abs(this.side(x,z))<=this.half+extra
 }
 grade(t){
  const u=clamp(t/this.length)
  return (this.kind==='willow'?.148:.146)+this.rise*(4*u*(1-u))
 }
}
// Registered deck returns give the actual axes. The paths on either bank
// have small bends between their survey endpoints and the bridge bearings.
export const parkBridge=new Crossing('Alma Street footbridge',-174.056,-683.949,-166.559,-715.8,1.658,.442,'alma')
export const willow=new Crossing('Willow Place bridge',305.07,-722.04,341.04,-729.97,1.788,.851,'willow')
export const elCamino=new Crossing('El Camino Real',-301.86,-746.72,-299.41,-786.04,20.06,0,'real')
export const middle=new Crossing('Middlefield Road',818.47,-596.47,806.11,-643.32,9.015,0,'middle')
export const railroad=new Crossing('Caltrain',-194.05,-686.51,-194.05,-717.16,4.942,0,'rail')
export const bridges=[parkBridge,willow,elCamino,middle]
export const overCreek=(x,z,pad=0)=>z< -592&&bridges.find(a=>a.contains(x,z,pad))||null
export const channelName='San Francisquito Creek'
export const gridKey=key
function lines(map,line,w){
 for(let j=0;j<line.length-2;j+=2){
  const x=line[j],z=line[j+1],X=line[j+2],Z=line[j+3]
  let a=[x,z,X,Z]
  for(let p=floor((min(x,X)-w)/size);p<=floor((max(x,X)+w)/size);p++)
   for(let q=floor((min(z,Z)-w)/size);q<=floor((max(z,Z)+w)/size);q++){
    const k=p*1024+q
    if(!map.has(k))map.set(k,[])
    map.get(k).push(a)
   }
 }
}
const empty=[]
export class Channel{
 constructor(source){
  this.axis=source.axis;this.paths=source.paths
  this.tiles=new Map();this.routes=new Map()
  this.current=new Map()
  lines(this.current,this.axis,2.24)
  for(let [x,z,s]of source.tile)this.tiles.set(key(x,z),{x,z,h:unpack(s),stream:this})
  for(let p of this.paths)lines(this.routes,p,4.65)
 }
 distance(x,z,route=this.routes){
  let d=1e4
  for(let [a,b,A,B] of route.get(key(x,z))||empty){
   const [u,v]=projectToSegment(x,z,a,b,A,B)
   d=min(d,(x-u)**2+(z-v)**2)
  }
  return Math.sqrt(d)
 }
 depth(x,z){
  if(z>= -456||z< -864)return 0
  const tile=this.tiles.get(key(x,z))
  if(!tile)return 0
  const u=(x-tile.x)*scale,v=(z-tile.z)*scale,j=floor(u),k=floor(v),i=j+k*stride
  const a=u-j,b=v-k,h=tile.h
  // Match the triangle diagonal used by creekSurface, even at abrupt
  // breaks in the bank. Bilinear heights can be well above a shoe here.
  return .01*(h[i]*(1-max(a,b))+h[i+stride+1]*min(a,b)+(a>b?h[i+1]*(a-b):h[i+stride]*(b-a)))
 }
 y(x,z){return datum-this.depth(x,z)}
 normal(x,z){
  const rx=this.depth(x+.5,z)-this.depth(x-.5,z),rz=this.depth(x,z+.5)-this.depth(x,z-.5)
  return unit(rx,1,rz)
 }
 // A deck can only be entered from a landing. Clear it when leaving
 // through the other end. Walking under the slab never sets p.bridge.
 deck(p,x,z){
  const a=overCreek(x,z)
  if(!a)return null
  if(p.bridge===a)return a
  if(p.below||this.depth(p.x,p.z)>.545)return null
  const u=a.along(x,z)
  if(u<=1.133||u>=a.length-1.133||a.road&&this.depth(x,z)<.247)return a
  return null
 }
 spawn(p,low){
  p.bridge=low?null:overCreek(p.x,p.z)
  p.below=!p.bridge&&this.depth(p.x,p.z)>.459
 }
 // Keep pedestrians out of the underside of an abutment once the
 // exposed height falls below headroom. Approach the walls tangentially.
 hitsSlab(x,z,y,pad=0){
  const b=overCreek(x,z,pad)||(railroad.contains(x,z,pad)?railroad:null)
  if(!b)return false
  return y+pad>=b.grade(b.along(x,z))-(b.kind==='rail'?1.86:b.road?1.223:.635)
 }
 lowClearance(x,z){
  const b=overCreek(x,z,.22)||(railroad.contains(x,z,.36)?railroad:null)
  if(!b)return false
  return this.depth(x,z)<(b.kind==='rail'?3.96:b.road?3.12:2.67)-b.grade(b.along(x,z))
 }
 move(p,x,z){
  const bridge=this.deck(p,x,z)
  if(!bridge&&p.below&&this.lowClearance(x,z))return false
  if(!bridge&&!p.bridge){
   const dy=this.depth(x,z)-this.depth(p.x,p.z)
   if(abs(dy)>max(.066,hypot(x-p.x,z-p.z)*.976))return false
  }
  p.bridge=bridge
  p.below=!bridge&&this.depth(x,z)>(p.below?.366:.459)
  return true
 }
 here(p){
  if(p.bridge)return p.bridge.name
  if(this.depth(p.x,p.z)>.22)return channelName
  if(p.z<-589&&p.x> -191&&p.x< -135&&p.z> -693)return 'El Palo Alto Park'
  if(p.z<-708&&p.x> -184&&p.x< -98)return 'Menlo Park'
  if(p.z<-712&&p.x>337&&p.x<481)return 'Willow Place'
  return null
 }
}

