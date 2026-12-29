// Both facial meshes use the same optical surface. The low seven bits of
// the fourth colour byte give the eye centre in .04 mm steps. The high
// bit selects the lower eyelid pivot on the player.
export const cornea=146-256
const scale=1.056
export const eyeSpace=(mm,player=false)=>(Math.round((mm*scale-30)*25)+(player?128:0))/222

// Keep the eye line at the rig's original height. A little extra volume
// makes a glance legible from the opposite side of a café table. Carry
// the glasses, helmet, ears and hair with the face at all three distances.
export function fitHead(b,first,eyes){
 for(let i=first;i<b.vi;i++){
  const k=5*i
  b.v[k]*=scale
  b.v[k+1]=eyes+(b.v[k+1]-eyes)*scale
  b.v[k+2]*=scale
 }
}
