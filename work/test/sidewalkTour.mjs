// Drive real walking and camera input in both directions. Test the space
// between the route samples too, including a few centimetres beyond the
// walker's radius for a player who is slightly off the centre line.
import assert from 'node:assert/strict'
import {Walker} from '../src/walker.js'
const {hypot,atan2,round,ceil,abs}=Math

export function tour(world,routes,{step=.073,threshold=.87}={}){
 const g=world.nav,player=new Walker(world),p=player.p,follow=player.follow
 const floor=(x,z)=>g.floor({x,z})
 const dt=1/60
 let samples=0,frames=0,visible=0,maxStep=0
 follow.enabled=true
 for(const [title,points]of Object.entries(routes)){
  assert(points.length>=2)
  for(let i=1;i<points.length;i++){
   const [x,z]=points[i-1],[X,Z]=points[i]
   const n=ceil(hypot(X-x,Z-z)/.038)
   let last=floor(x,z)
   for(let j=0;j<=n;j++){
    const a=x+(X-x)*j/n,b=z+(Z-z)*j/n,y=floor(a,b)
    assert(!g.inside(a,b)&&!g.occupied(a,b,.316),title+' blocked '+[a,b])
    maxStep=Math.max(abs(y-last),maxStep)
    assert(abs(y-last)<step,title+' step '+[a,b,last,y])
    last=y
    samples++
   }
  }
  for(const line of [points,points.slice().reverse()]){
   const [x,z]=line[0]
   player.go({x,z,a:atan2(line[1][1]-z,line[1][0]-x),b:-.043})
   for(let [X,Z]of line.slice(1)){
    p.a=atan2(Z-p.z,X-p.x)
    const n=round(hypot(X-p.x,Z-p.z)/(2.156*dt))
    for(let j=0;j<n+22;j++){
     player.stepFrame(dt,0,j<n?1:0,false,1,false)
     const q=follow.camera
     assert(follow.active&&q.y-floor(q.x,q.z)>.61,title+' low camera '+[q.x,q.z,q.y])
     for(let k=1;k<=11;k++){
      const a=p.x+(q.x-p.x)*k/11,b=p.z+(q.z-p.z)*k/11
      assert(!g.occupied(a,b,.108),title+' camera wall '+[a,b])
     }
     frames++
     if(follow.visibility>.95)visible++
    }
    assert(hypot(X-p.x,Z-p.z)<.232,title+' stuck '+[p.x,p.z,X,Z])
   }
  }
 }
 assert(visible>=threshold*frames,'visibility '+visible+'/'+frames)
 return {samples,frames,visible,maxStep}
}
