import {T} from './mesh.js'
import {abs,floor,hypot,TAU,pi,min,max} from './palette.js'

// Near-field occlusion for the feet of walls, tree wells and street furniture.
// The green channel holds the pools of light from storefronts and street lamps.
export class Bounce{
 constructor(view,g){
  const a=this.img=document.createElement('canvas')
  a.width=a.height=1024
  this.pen=a.getContext('2d',{alpha:false})
  this.nav=g
  this.map=new T.CanvasTexture(a)
  this.map.flipY=false;this.map.generateMipmaps=false;this.map.minFilter=T.LinearFilter
  view.uniform.bounceTx.value=this.map
  this.center=view.uniform.bounceCenter.value
  this.center.set(99999,99999)
  this.lamps=[]
 }
 add(x,z,r=5,k=.86){this.lamps.push([x,z,r,k])}
 update(x,z){
  const c=this.pen
  if(hypot(x-this.center.x,z-this.center.y)<13.5)return
  x=Math.round(x);z=Math.round(z)
  this.center.set(x,z)
  c.setTransform(8,0,0,8,512-x*8,512-z*8)
  c.globalCompositeOperation='source-over';c.globalAlpha=1
  c.fillStyle='#ff0000';c.fillRect(x-64,z-64,128,128)
  let edges=new Set()
  for(let i=floor((x-68)/12);i<=floor((x+68)/12);i++){
   for(let j=floor((z-68)/12);j<=floor((z+68)/12);j++){
    const a=this.nav.caps.get(i*1000+j)
    if(a)for(let k of a)edges.add(k)
   }
  }
  c.strokeStyle='#000';c.lineCap='round';c.lineJoin='round'
  c.beginPath()
  for(let e of edges){
   if(!e.dx&&!e.dz||e.level)continue
   c.moveTo(e.x,e.z);c.lineTo(e.X,e.Z)
  }
  for(let [d,a] of [[2.63,.062],[1.49,.086],[.84,.105],[.45,.132],[.233,.233]]){
   c.lineWidth=d;c.globalAlpha=a;c.stroke()
  }
  function spot(X,Z,r,k,s){
   let a=c.createRadialGradient(X,Z,.031,X,Z,r)
   a.addColorStop(0,s);a.addColorStop(.37,s+'83');a.addColorStop(.7,s+'25');a.addColorStop(1,s+'00')
   c.globalAlpha=k;c.fillStyle=a;c.fillRect(X-r,Z-r,2*r,2*r)
  }
  for(let e of edges){
   if(e.dx||e.dz)continue
   spot(e.x,e.z,.68+e.r*2.36,.63,'#000000')
  }
  for(let [X,Z,,,r]of this.nav.city.t)if(abs(x-X)<71&&abs(z-Z)<71)spot(X,Z,r*1.22,.205,'#000000')
  c.globalCompositeOperation='lighter'
  for(let [X,Z,r,k] of this.lamps)if(abs(x-X)<74&&abs(z-Z)<74)spot(X,Z,r,k,'#00ff00')
  this.map.needsUpdate=true
 }
}
