// Barrel tiles over exposed rafter tails along the three Mission
// frontages. The short cylindrical noses follow the actual pitch.
import {M,tint} from './palette.js'
import {Frame} from './mesh.js'
import {specs} from './motors.js'
import {solar} from './bryantNeighborsNorth.js'
import {W} from './bryantNeighborsRoof.js'

export function rolls(q,l,s,w,y,slope=.347){
 if(!l)return
 const n=Math.round(w/.211)
 for(let j=0;j<n;j++){
  const x=w*((j+.5)/n-.5)
  if(j%3===1)q.box(x,y-.211,-.39,.091,.168,.687,s.trim,M.PLANK)
  if(l===2)q.pipe([x,y-.026,.086],[x,y+.337*slope,-.368],.071,
   tint(s.roof,.966+.069*(j%4)),M.TILE,.065,6,'start')
 }
}

// The two arrays facing Bryant are laid in portrait along the west
// pitch. The other panels face north along the high Washington ridge.
export function westArray(f,l,x,z,d,w,h,slope,n){
 solar(f.sub(x,z+d,W),l,-d,-w,d,w,h+slope*w,slope,n)
}

export function parked(...cars){
 return {
  extra(world){world.lotCars.push(...cars)},
  barriers(g){
   for(const [x,z,a,k]of cars){
    const [length,width]=specs[k]
    g.rect(new Frame(null,x,z,a),0,0,length-.115,width-.064,.055)
   }
  }
 }
}
