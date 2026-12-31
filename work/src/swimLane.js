// Rectangular pool fittings. Orient the frame's X-axis along the swim
// lane. Datum is a .182 m deck. Shift the frame for a higher terrace.
import {M,pi,cos,sin,tint} from './palette.js'

const low=.182,buff=0xdacfb9,tile=0x355861,chrome=0xc4c8bc

function edge(f,w,l){
 f.box(0,.148,0,w,.153,.299,buff,M.TRAVERTINE,31)
 f.front(0,.166,.152,w-.318,.079,tile,M.MATTE)
 if(!l)return
 const n=Math.round(w/.583)
 for(let i=1;i<n;i++)f.flat(w*(i/n-.5),.226,0,.009,.293,0x8d816c,M.STONE)
}

function rail(f){
 f.pole(0,0,low,.889,.024,chrome,M.CHROME)
 f.pole(0,0,low,.039,.074,chrome,M.CHROME,.064,9)
 for(let i=0;i<9;i++){
  const p=j=>[0,low+.889+.352*sin(j*pi/9),.352-.352*cos(j*pi/9)]
  f.pipe(p(i),p(i+1),.023,chrome,M.CHROME)
 }
 f.pole(0,.704,.144,.932,.024,chrome,M.CHROME)
}

export function swimLane(q,l,length,width,rails,stripe){
 // Rectangular swimming water. U measures metres along from the tile
 // stripe at 64. V is metres across the width, centred on the pool.
 const u=64+stripe
 q.flat(0,.142,0,length,width,0x32bcae,M.MILLPOND,[u-length/2,width/2,u+length/2,-width/2])
 for(let s of [-1,1]){
  edge(q.sub(length*s/2,0,pi/2*s),width+.307,l)
  edge(q.sub(0,width*s/2,s<0?0:pi),length-.31,l)
 }
 if(!l)return
 for(const [a,d]of rails){
  const f=q.sub((length/2-.97)*a,(width/2+.43)*d,d>0?pi:0)
  for(const x of [-.334,.334])rail(f.sub(x,0))
  f.box(0,.189,.684,.689,.026,.131,chrome,M.CHROME,31)
 }
}

export function lounge(f,l,c=0x9c997c,k=0x313636){
 f.box(0,.284,.258,.716,.063,1.487,c,M.FABRIC)
 f.beam([0,.302,-.471],[0,.78,-1.015],.066,.717,c,M.FABRIC)
 for(const x of [-.358,.358]){
  f.pipe([x,.283,-.472],[x,.798,-1.041],.026,k,M.METAL)
  f.pipe([x,.259,-.869],[x,.259,.998],.034,k,M.METAL)
  if(!l){
   for(const z of [-.71,.71])f.box(x,.141,z,.046,.252,.063,k,M.METAL,13)
   continue
  }
  for(const z of [-.64,.697]){
   f.pipe([x,.011,z-.122],[x,.263,z+.069],.026,k,M.METAL)
   f.pipe([x,.011,z-.122],[x,.011,z+.262],.026,k,M.METAL)
  }
 }
 if(l===2)for(let i=0;i<19;i++)f.flat(0,.317,-.399+i*.073,.681,.006,tint(c,.731),M.FABRIC)
}
