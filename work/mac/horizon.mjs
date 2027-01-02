// Old county roofs are still needed several streets beyond each walkable
// edge. Reject the whole discarded shell when it straddles the boundary,
// including a long warehouse whose corners all lie outside the survey.
import {bounds} from '../src/mesh.js'
import {southernMargin,senecaMargin} from '../src/oldPaloAltoBounds.js'

export function replacedRoof(data){
 if(!data.oldPaloAlto)return ()=>false
 const ids=new Set(data.b.map(b=>b[0]))
 return (id,p)=>{
  if(ids.has(id))return true
  const box=bounds(p)
  return southernMargin(...box)===0||!!data.seneca&&senecaMargin(...box)===0
 }
}
