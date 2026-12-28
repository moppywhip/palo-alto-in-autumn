import {Batch,Frame} from './mesh.js'
import {setting} from './tableware.js'
import {burger,frenchToast} from './localKitchen.js'
import {bao,pizza} from './wildKitchen.js'
export function mealMesh(id,level){
 const b=new Batch(level===2?54700:8000),f=new Frame(b)
 if(id===154||id===155)setting(f,id===155,level)
 else [burger,frenchToast,bao,pizza][id-150](f,level)
 for(let i=0;i<b.vi*5;i+=5){
  b.v[i]*=.001;b.v[i+1]*=.001;b.v[i+2]*=.001
  if(b.n[4*(i/5)+3]===78)continue
  // Projection in plate space keeps small surface detail attached when
  // the entire setting turns or slides into place.
  b.v[i+3]=b.v[i]+.541*b.v[i+1]
  b.v[i+4]=b.v[i+2]+.317*b.v[i+1]
 }
 return b
}
