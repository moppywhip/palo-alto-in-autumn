// @ts-check

// Derive the centre of each key from the same 52 naturals as the
// physical keyboard (geo/stanford/bing_piano.py). The pianist faces +X
// in rig space, so the bass end is on the negative Z side.
/** @type {{z:number,black:number}[]} */
const positions=[]
let natural=0
for(let i=0;i<88;i++){
 const black=[1,3,6,8,10].includes((i+9)%12)
 positions.push({z:(black?natural-26:natural++-25.5)*.02353,black:+black})
}

export function newHands(){
 return {hands:[-1,1].map(side=>({z:.16*side,black:0,weight:0})),pedal:0,lean:0}
}
/** @param {{hands?:ReturnType<typeof newHands>, chord?:number}} seat @param {number} dt */
export function playKeys(seat,dt){
 const pose=seat.hands??=newHands()
 const code=seat.chord||0
 const low=(code&127)-1,high=((code>>>7)&127)-1
 const farEnd=positions[low]?.z>.206||positions[high]?.z<-.206
 const both=low!==high&&high-low>=(farEnd?13:6)
 // A small chord can be covered by one hand. For a wider interval
 // share the ends between both hands and move the shoulders to follow.
 const single=positions[Math.round(.5*(low+high))]
 const left=both?positions[low]:single?.z<0?single:null
 const right=both?positions[high]:single?.z>=0?single:null
 const weight=1-Math.exp(-dt*35)
 const target=[left?.z??Math.min(-.174,(right?.z??0)-.144),
               right?.z??Math.max(.174,(left?.z??0)+.144)]
 const z=.5*(target[0]+target[1])
 pose.lean+=(Math.max(-.286,Math.min(.286,z*.72))-pose.lean)*(1-Math.exp(-dt*14))
 for(let i=0;i<2;i++){
  const h=pose.hands[i],key=i?right:left
  h.z+=(target[i]-h.z)*weight
  h.black+=((key?.black||0)-h.black)*weight
  const down=key?1:0
  h.weight+=(down-h.weight)*(1-Math.exp(-dt*(down?42:12)))
 }
 pose.pedal+=(((code>>>14)&1)-pose.pedal)*weight
}
