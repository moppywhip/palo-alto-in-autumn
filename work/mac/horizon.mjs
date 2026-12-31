// Old county roofs are still needed several streets beyond each walkable
// edge. Reject the whole discarded shell when it straddles the boundary,
// including a long warehouse whose corners all lie outside the survey.
import {bounds} from '../src/mesh.js'
import {southernMargin} from '../src/oldPaloAltoBounds.js'

export function replacedRoof(data){
 if(!data.oldPaloAlto)return ()=>false
 const ids=new Set(data.b.map(b=>b[0]))
 return (id,p)=>ids.has(id)||southernMargin(...bounds(p))===0
}
