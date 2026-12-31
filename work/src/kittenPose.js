// The actor uses solid colours, so we can keep joint data in its two
// unused float texture coordinates. Both are exact 24-bit integers.
//   u = sleeping | facing high bit | offset z (11) | offset x (11)
//  -v = marker   | facing low 6    | local y (9)  | id (5) | part (3)
// On the tail the high 15 payload bits hold arc fraction instead.
// Offsets are relative to the *same* yaw pivot for all facial parts.
// Keeping them short avoids visible steps at the far end of the map.
import {M,TAU} from './palette.js'

function fixed(t,scale,width){
 const v=Math.round(t*scale)+(1<<(width-1))
 if(v<0||v>=1<<width)throw RangeError('Kitten outside joint range')
 return v
}

export function register(b,{id,part,first,last,pivot,fraction,head,forward,asleep}){
 if(!part)return
 if(!Number.isInteger(id)||id<0||id>31||part>6)throw RangeError('Invalid kitten part')
 const tail=part===4,anchor=tail?pivot:head,scale=tail?1024:4096
 const angle=Math.round(Math.atan2(forward[2],forward[0])*128/TAU)&127
 const flags=(asleep?1<<23:0)|((angle>>6)<<22)
 const marker=(1<<23)|(id<<3)|part
 const extra=tail?Math.round(fraction*32767)<<8:(angle&63)<<17
 for(let j=first;j<last;j++){
  const i=j*5,w=b.v,m=b.n[j*4+3]
  if(m!==M.MATTE&&m!==M.PLA)throw Error('Animated coat needs an untextured material')
  const dx=fixed(w[i]-anchor[0],scale,11),dz=fixed(w[i+2]-anchor[2],scale,11)
  const dy=part===1||tail?0:fixed(w[i+1]-pivot[1],2048,9)
  w[i+3]=flags|(dz<<11)|dx
  w[i+4]=-(marker|extra|(dy<<8))
 }
}
