// College Avenue and El Camino. The Clear entrance is behind a
// stone portico. Carry the stone through to the door threshold and
// the upper patio. Solar panels cover three roof terraces.
import {pi,M} from './palette.js'
import {sign} from './atlas.js'
import {span,ring} from './willowApproachCraft.js'
import {entry,room,glazing,tracklights} from './display.js'
import {site,ash,apron} from './calAshPlan.js'
import {shutter,pane,units,service} from './calAshMasonry.js'
import {envelope,outlineFace,sidewalkPanel} from './calYaleEastDetail.js'
import {station,bench,planter} from './calYaleDesk.js'

const p=[-150.856,-181.432,-155.569,-165.782,-147.713,-165.771,
 -126.032,-166.745,-121.945,-182.263,-149.118,-182.692]
const F=ash(null),a=outlineFace(F,p),W=a.len,plate=apron()
const wall=0xd6c5a4,stone=0xd7c7aa,dark=0x424348,muted=0x797a75
const shade=0x517178,al=0xbbc0bf,ivory=0xf7efdc,black=0x252733
const width=3.671,depth=3.022,x=W/2-width/2-.707,t=11.661
sidewalkPanel(plate,a,-W/2,W/2,-.079,1.047,.15,0xc1b498)
sidewalkPanel(plate,a,x-width/2,x+width/2,-depth-.079,.173,.159,0xb5a88a,M.TRAVERTINE)
plate.put(F,[-151.307,-181.607,-149.69,-181.772,-122.063,-181.744,-121.417,-183.108,
 -149.621,-183.581],.148,0xb3a891,M.CONCRETE)
plate.put(F,[-126.494,-166.377,-125.016,-166.406,-120.173,-182.932,-122.26,-182.436],.143,0x958979,M.CONCRETE)

// Recessed ground floor door with glass transom. The call panel
// and directory are on the right hand return.
function portico(q,l){
 const r=q.sub(x,0)
 r.box(0,4.051,-depth/2,width+.042,2.074,depth+.071,stone,M.TRAVERTINE,63)
 for(let s of [-1,1]){
  r.box(s*(width/2+.283),2.73,-depth/2,.582,5.633,depth+.089,stone,M.TRAVERTINE,61)
  r.box(s*(width/2+.249),6.624,-1.169,.526,3.143,2.411,stone,M.TRAVERTINE,61)
  r.box(s*1.429,1.663,-depth,.847,3.191,.313,stone,M.TRAVERTINE,61)
 }
 r.box(0,5.096,-1.342,width+.044,.119,2.928,muted,M.STONE)
 r.box(0,7.981,-1.187,width+.056,.208,2.573,stone,M.TRAVERTINE)
 pane(r,l,0,6.531,-2.229,width+.067,2.934,dark,shade,2,3)
 entry(r,0,-depth,2.069,3.029,dark,l,'2209',true,2.614,.159,true)
 const h=r.sub(0,-depth-.084)
 room(h,3.214,3.126,5.149,0x94856d,0x766752,ivory,.157)
 if(!l)return
 tracklights(h,0,-1.441,2.988,2.577,3,l)
 station(h.sub(.417,-3.549),l,1.742)
 r.box(0,4.212,.119,2.477,.749,.147,0x989a95,M.METAL)
 for(let [z,c] of [[.22,0x52504e],[.29,black]]){
  sign(r,-.497,4.238,z,1.272,.566,'CLE',c,'Sans',689,2)
  for(let s of [-1,1])r.pipe([.387+s*.227,4.016,z],[.387,4.474,z],.048,z>.25?0x3c84b6:c,M.METAL,.052,5,z>.25)
  sign(r,.907,4.238,z,.502,.566,'R',c,'Sans',690,1)
 }
 sign(r,0,3.433,.087,.675,.235,'2209',black,'Sans',770,1)
 const inside=r.sub(width/2-.014,-1.682,pi/2)
 inside.box(0,1.363,.015,.769,.448,.093,black,M.METAL)
 sign(inside,0,1.441,.081,.629,.056,'2209 EL CAMINO REAL',ivory)
 for(let z of [-.511,-1.577,-2.639]){
  r.pole(0,z,2.973,.059,.098,muted,M.METAL,.102,9)
  r.pole(0,z,2.966,.013,.073,0xffffde,M.GLOW,.073,9)
 }
 r.pole(1.612,-.186,2.907,.123,.091,black,M.METAL,.104,9)
}
function window(q,l){
 const left=-W/2+.688,right=x-width/2-.587,w=right-left
 const a=q.sub((left+right)/2,0)
 room(a,w+.118,3.252,6.699,0xc3b8a1,0x958670,ivory,.159)
 glazing(a,0,w,.342,3.051,8,0x767f7c,l,.019,2.511,.066,.634)
 a.box(0,.243,-.036,w,.198,.198,muted,M.STONE,61)
 a.box(0,4.052,-.211,w+.012,2.046,.451,stone,M.TRAVERTINE,63)
 q.box(-W/2+.343,2.517,-.207,.706,5.049,.49,stone,M.TRAVERTINE,61)
 if(!l)return
 // The adjacent cabinet was blank in the 2025 street view.
 a.box(3.594,4.211,.139,2.193,.766,.164,0xe0dcd7,M.METAL)
 for(let i=-1;i<=1;i++){
  tracklights(a,i*3.006,-1.826,3.069,2.94,4,l,al)
  bench(a.sub(i*3.145,-2.547),l,0x806149)
  planter(a.sub(i*3.146-1.103,-1.291),l,0x736856)
 }
}
function upper(q,l){
 const w=x-width/2-.576+W/2
 q.box(-W/2+w/2,6.497,-.223,w,3.004,.492,wall,M.STUCCO,61)
 for(let j=0;j<3;j++)pane(q,l,-W/2+w*(j+.5)/3,6.544,.084,w/3-.408,2.533,muted,shade,1,2)
 q.box(0,9.731,-.217,W-.022,3.763,.533,stone,M.TRAVERTINE,61)
 pane(q,l,0,9.573,.121,W-1.211,2.537,al,shade,2,10)
 for(let i=0;i<=3;i++){
  q.box(W*(i/3-.5)*.951,9.634,.154,.245,3.298,.312,ivory,M.METAL)
 }
 q.box(0,11.311,.411,W+.166,.289,1.411,al,M.METAL)
 q.box(0,11.523,.449,W+.272,.173,1.512,ivory,M.STUCCO)
}
function college(q,l){
 const w=q.len
 q.box(0,t/2,-.125,w,t,.257,stone,M.TRAVERTINE,45)
 for(let j=0;j<5;j++){
  const x=w*((j+.5)/5-.5),u=w/5-.436
  pane(q,l,x,1.891,.063,u,2.603,muted,shade,1,3,true)
  for(let y of [6.541,9.637])pane(q,l,x,y,.077,u,2.328,al,0x53676e,1,3)
  q.box(x,3.294,.458,w/5-.132,.096,.904,al,M.METAL,63)
  q.box(x,8.069,.146,w/5-.147,.212,.371,wall,M.STUCCO,63)
  if(l)q.box(x+u/2+.167,2.094,.112,.096,1.079,.117,muted,M.METAL)
 }
 q.box(0,11.421,.327,w+.111,.312,.967,ivory,M.STUCCO,63)
}
function solar(f,l){
 function rack(x,z,w,d,h,n){
  f.box(x,h-.153,z,w,.171,d,al,M.METAL)
  for(let i=0;i<n;i++)f.flat(x+w*((i+.5)/n-.5),h-.051,z,w/n-.068,d-.063,0x373e48,M.GLASS)
  if(l)for(let s of [-1,1])
   f.box(x+s*(w/2-.238),h-.353,z,.127,.419,d-.343,muted,M.METAL,15)
 }
 f.box(-145.109,13.113,-168.237,6.712,2.982,4.416,wall,M.STUCCO,31)
 rack(-145.109,-168.237,6.518,4.283,14.872,3)
 rack(-149.407,-175.083,3.775,10.164,12.038,2)
 rack(-130.752,-177.397,6.017,8.626,12.175,3)
 if(l)units(f,l,t,[[-142.213,-179.117,4.533,3.419,2.681],[-138.643,-170.52,2.091,2.437,1.378]])
}
function clear(f,l){
 const q=envelope(f,p,t,wall,M.STUCCO,0xbab4a8,.021,8)
 portico(q,l)
 window(q,l)
 upper(q,l)
 const side=span(f,...p.slice(8,12))
 college(side,l)
 const r=span(f,...p.slice(6,10))
 for(let y of [6.497,9.631])pane(r,l,0,y,.062,r.len-1.849,1.896,muted,shade,1,7,true)
 shutter(r,l,-2.861,2.719,.046,3.421,1.032,dark)
 service(r,l,-5.729,.176,dark,1.543)
 solar(f,l)
}
function solid(f,g){
 const q=outlineFace(f,p)
 g.poly([...ring(q,[-W/2,0,x-width/2,.04,x-width/2,-depth,
   x+width/2,-depth,x+width/2,.04,W/2,.04]),...ring(f,p.slice(4))],.055)
}
export const clearVentures=site(66556,clear,solid,plate)
