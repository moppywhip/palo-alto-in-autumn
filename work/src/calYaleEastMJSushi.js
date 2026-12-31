// The long face along Cambridge carries two runs of the same forest
// green awnings as El Camino. The plumbing and meters are in the alley.
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {entry,glazing,room,counter} from './display.js'
import {bollard} from './calAshPlan.js'
import {chair} from './calAshPatios.js'
import {pendant} from './calAshShop.js'
import {pane} from './calAshMasonry.js'

const red=0x9d3025,pale=0xf0ece0,body=0x48454b,stone=0xaba59e,silver=0xbdbab0,ink=0x30312f
function panel(q,l,x,w,r){
 q.box(x,1.722,-.118,w,3.412,.341,body,M.STUCCO,45)
 if(!r)return
 q.box(x,1.784,.066,w*.626,2.191,.079,stone,M.STUCCO,61)
 if(!l)return
 q.disk(x,1.816,.117,w*.22,.878,0xbfb9af,M.STUCCO,25)
}
function roomEast(q,l){
 room(q,9.816,3.293,5.738,0xab8664,0x886953,0xc5bfb0,.162)
 counter(q.sub(1.152,-4.097),6.418,1.118,.782,0x8a5736,ink)
 for(let j=0;j<4;j++){
  const x=-1.228+j*1.516
  chair(q.sub(x,-3.074,pi,.168),l,0x654031,'rail',ink)
  pendant(q,x,-3.716,3.341,2.174,red,.202)
 }
}
export function cambridgeWindows(q,l,canopy){
 const w=q.len
 q.box(0,4.795,-.291,w-.026,3.04,.689,body,M.STUCCO,29)
 for(let [h,d]of [[3.363,.055],[4.239,.127],[4.512,.043],[5.603,.041],[6.226,.286]])
  q.box(0,h,.072,w+.061,d,.128,h>6?pale:stone,M.STUCCO,61)
 for(let [x,w]of [[-6.609,10.516],[6.703,10.227]]){
  canopy(q,l,-1,x,w/2)
  q.box(x,5.061,.109,w,1.056,.071,stone,M.STUCCO,29)
  for(let s of [-1,1])q.box(x+s*w/2,4.921,.156,.147,1.619,.207,stone,M.STUCCO,61)
 }
 panel(q,l,-12.172,.59)
 panel(q,l,-6.444,1.927,false)
 panel(q,l,.111,3.007,true)
 panel(q,l,6.739,3.093,true)
 panel(q,l,12.126,.694)
 glazing(q,-10.958,1.789,.191,3.323,1,silver,l,.009,2.652,.053,.58)
 q.front(-10.955,1.702,-.116,1.789,3.269,0x909f9c,M.BLINDS)
 entry(q,-8.754,.019,2.531,3.319,silver,l,'',true,2.626,.15,true)
 glazing(q,-3.44,4.017,.213,3.287,3,silver,l,.012,2.653,.053,.581)
 glazing(q,3.432,3.679,.182,3.278,4,silver,l,.014,2.639,.056,.539)
 glazing(q,10.037,3.507,.182,3.278,3,silver,l,.019,2.639,.056,.546)
 q.front(3.441,1.799,-.459,3.686,3.268,0x68615b,M.BLINDS)
 q.front(10.045,1.871,-.439,3.562,3.329,0x8c8073,M.BLINDS)
 if(!l)return
 for(let [x,k,c]of [[-7.763,'MJ',red],[-5.788,'SUSHI',pale]]){
  sign(q,x+.023,5.007,.152,k==='MJ'?.931:2.459,.502,k,ink,'Sans',791,4)
  sign(q,x,5.041,.207,k==='MJ'?.931:2.459,.502,k,c,'Sans',791,4)
 }
 for(let x of [-.577,.742])for(let s of [-1,1])for(let t of [-1,1])
  q.pipe([x,5.061+t*.418,.141],[x+s*.399,5.061,.141],.018,pale,M.METAL,.018,6)
 roomEast(q.sub(-6.501,-.125))
}
export function fireSupply(f,r,l,g){
 if(g){
  g.rect(r,.188,.509,5.658,1.028,.051)
  bollard(g,f,-168.041,-94.182,.139)
  return
 }
 const a=f.sub(-168.041,-94.182)
 a.pole(0,0,.131,.581,.124,0xd9ab46,M.METAL)
 a.pole(0,0,.694,.139,.164,0xe8b843,M.METAL,.069,8)
 a.pipe([-.211,.542,0],[.211,.542,0],.074,0xd9a13f,M.METAL)
 r.box(0,2.423,.018,r.len-.031,4.888,.072,body,M.STUCCO,29)
 pane(r,l,5.947,1.824,.065,1.657,3.286,silver,0x96abab,1,1,true)
 r.box(0,5.461,-.177,r.len-.019,1.752,.452,body,M.STUCCO,29)
 r.box(0,6.281,.008,r.len+.022,.173,.361,pale,M.STUCCO,61)
 r.box(0,4.529,.042,r.len,.117,.157,stone,M.STUCCO,61)
 r.box(4.746,5.286,.089,3.997,1.081,.091,stone,M.STUCCO)
 if(l){
  sign(r,3.625,5.275,.152,.749,.447,'MJ',red,'Sans',777,3)
  sign(r,5.328,5.281,.158,2.298,.457,'SUSHI',pale,'Sans',777,3)
 }
 for(let j=0;j<4;j++){
  const x=-2.271+.914*j
  r.box(x,1.383,.398,.891,2.563,.788,0x6f6a66,M.METAL,31)
  if(l)r.box(x,1.613,.803,.243,.342,.041,0xe7deca,M.METAL,29)
 }
 for(let x of [1.417,2.374]){
  r.box(x,.687,.537,.775,1.118,.755,0x393937,M.MATTE,31)
  r.box(x,1.271,.541,.861,.117,.811,0x212322,M.MATTE)
 }
 r.pole(1.634,.157,.262,3.724,.093,red,M.METAL)
 r.pole(2.284,.157,.224,3.769,.103,red,M.METAL)
 r.pipe([1.615,3.969,.162],[2.303,3.969,.162],.111,red,M.METAL)
 if(l)for(let x of [1.626,2.308])for(let y of [.517,2.911,3.722])
  r.pole(x,.161,y,.071,.149,0x75251f,M.METAL)
}
