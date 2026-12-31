import {Frame} from './mesh.js'
import {M,pi} from './palette.js'
import {specs} from './motors.js'
import {parkingBay} from './parking.js'
import {sign} from './atlas.js'
import {span} from './willowApproachCraft.js'

// Ordered from the driver aisle, with +z towards the wheel stops. Slots
// skipped in the car list still get paint. The hatch is left fully clear.
export function row(frame,slots,step,cars=[],access=-1,stops=true){
 const list=[]
 for(const [i,k,c,back=0] of cars){
  const p=frame.sub((i+.5)*step,-2.91,back?-pi/2:pi/2)
  list.push([p.x,p.z,p.a,k,c,.127])
 }
 function draw(b,l){
  const f=new Frame(b,frame.x,frame.z,frame.a),paint=0xe6e0cd
  if(!l)return
  for(let i=0;i<=slots;i++){
   if(i===access+1&&access>=0)continue
   f.flat(i*step,.136,-2.717,.078,5.033,i===access?0x5281b6:paint,M.WHITELINE)
  }
  for(let i=0;i<slots;i++){
   const u=(i+.5)*step
   if(i===access){
    const q=f.sub(u,-2.717,pi/2)
    parkingBay(b,[q.x,q.z,q.a,true,.124],l)
    const p=f.sub(u,.14,pi)
    p.box(0,1.09,0,.06,2.03,.054,0x757572,M.METAL,31)
    p.box(0,1.93,0,.381,.54,.056,0x436d90,M.METAL)
    p.front(0,1.934,.037,.346,.508,paint)
    p.front(0,1.996,.046,.314,.341,0x386fad)
    sign(p,0,2.03,.054,.15,.218,'P',0xffffff,'Sans',820)
    continue
   }
   if(access>=0&&i===access+1){
    for(let j=0;j<5;j++){
     const z=-.308-.802*j,t=span(f,u-step*.44,z,u+step*.44,z-1.534)
     t.flat(0,.135,0,t.len,.094,paint,M.WHITELINE)
    }
   }else if(stops){
    f.box(u,.19,-.625,1.577,.145,.208,0xc6bcb0,M.CONCRETE,31)
    if(l===2)for(let s of [-1,1])f.sub(u+s*.588,-.734,pi).front(0,.193,0,.183,.052,0xe5b350)
   }
  }
 }
 function reserve(g){
  if(access>=0)g.post(frame,(access+.5)*step,.14,.13)
  for(const [x,z,a,k] of list){
   const [length,width]=specs[k]
   g.rect(new Frame(null,x,z,a),0,0,length-.139,width-.062,.096)
  }
 }
 return {draw,reserve,list}
}
