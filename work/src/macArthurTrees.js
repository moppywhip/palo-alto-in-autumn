// Trunks at the returns are distinct from the canopies touching the
// pergola. The date-palm form is based on the 2025 aerial, not a tag in
// the city tree list. Keep the original high canopy beyond both lots.
export function terraceTrees(data){
 const move={
  '-257.5,-65.5':[-257.61,-66.7],'-285,-64':[-284.782,-62.618],
  '-295,-43.5':[-296.317,-43.523],'-267.5,-132':[-266.831,-131.19],
  '-259.9,-97.9':[-257.893,-97.294],'-271.4,-46.14':[-272.813,-44.37],'-267.75,-66.75':[-268.785,-67.719],'-238.5,-33.5':[-241.457,-33.192]
 }
 for(let t of data.t){
  const p=move[t[0]+','+t[1]]
  if(p)[t[0],t[1]]=p
  if(t[0]===-292&&t[1]===-104.5){
   t[2]=7;t[4]=5.294;t[5]=.624
   t[8]=[7,0,0,0,0,0,0];t[9]='Phoenix sp.'
  }
 }
 data.t=data.t.filter(([x,z])=>!(x> -304.44&&x< -286&&z< -94&&z> -102))
}
