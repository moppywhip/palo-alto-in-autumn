import {starSetting,caliGold,nuggets} from './calWestGrantStarKitchen.js'
import {Batch,Frame} from './mesh.js'
import {onionSoup,hanger,linen585} from './zolaKitchen.js'
import {setting} from './tableware.js'
import {burger,frenchToast} from './localKitchen.js'
import {bao,pizza} from './wildKitchen.js'
export function mealMesh(id,level){
 const b=new Batch(level===2?54700:8000),f=new Frame(b)
 if(id===156||id===157)setting(f,id===157,level)
 else if(id===158)linen585(f,level)
 else if(id===159)starSetting(f,level)
 else if(id===164)caliGold(f,level)
 else if(id===165)nuggets(f,level)
 else [burger,frenchToast,bao,pizza,onionSoup,hanger][id-150](f,level)
 for(let i=0;i<b.vi*5;i+=5){
  b.v[i]*=.001;b.v[i+1]*=.001;b.v[i+2]*=.001
  if(b.n[4*(i/5)+3]===78)continue
  // Projection in plate space keeps small surface detail attached when
  // the entire setting turns or slides into place.
  const cut=b.n[4*(i/5)+3]===-81
  b.v[i+3]=b.v[i]+(cut?.143:.541)*b.v[i+1]
  b.v[i+4]=b.v[i+2]+(cut?-.781:.317)*b.v[i+1]
 }
 return b
}
