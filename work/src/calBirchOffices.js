// Glass-fronted duplex office on Ash behind Hotel California. The first
// floor is recessed behind the five-bay balcony. The smaller service
// volume at the end of the lane steps down to just over four metres.
import {M,pi} from './palette.js'
import {bounds} from './mesh.js'
import {sign} from './atlas.js'
import {cal} from './calBirchPlan.js'
import {ring,pavement} from './willowApproachCraft.js'
import {site,panel,edge,sash,room,conduit,serviceDoor,ventilator,dark,metal,paper} from './calBirchJoinery.js'
const street=8.703,side=39.757,back=51.603,W=back-side,main=32.522,X=43.957
const ivory=0xe7e0d5,matte=0xbcb6a8,grey=0x919591,deck=3.249,cap=6.529
const lower=street+1.067,upper=street+1.98
const porch=pavement(),empty=cal(null)
porch.put(empty,[street-.751,side+.005,lower+.363,side+.005,lower+.363,back+.153,street-.751,back+.153],.149,0xb3a38c,M.AGGREGATE)
const columns=[.116,2.485,4.758,7.097,9.397,W-.106]
function walls(g,f){
 const q=f.sub(street,side,pi*.5)
 g.poly(ring(f,[lower,side,X,side,X,back,lower,back]))
 for(let x of columns)g.rect(q,x,0,.151,.179,.024)
}
function terrace(q,l){
 for(let x of columns)q.box(x,3.329,0,.165,6.473,.191,ivory,M.STUCCO,31)
 q.box(W/2,deck-.196,-.991,W-.033,.397,2.518,ivory,M.STUCCO,61)
 q.box(W/2,6.322,-1.056,W-.033,.414,2.371,ivory,M.STUCCO,61)
 q.box(W/2,6.076,-1.019,W-.267,.087,1.858,0xc9a980,M.MAPLE,32)
 for(let i=0;i<5;i++){
  const c=(columns[i]+columns[i+1])*.5
  q.pole(c,-1.641,6.009,.052,.088,0xffedbf,M.GLOW,.089,8)
  q.pole(c,.171,deck-.004,1.126,.019,grey,M.METAL,.019,5)
 }
 for(let [y,w]of [[1.086,.046],[.629,.021]])q.box(W/2,deck+y,.182,W-.035,w,.047,metal,M.METAL,61)
 if(l){
  for(let j=0;j<8;j++)q.front(W/2,deck+.136+j*.115,.183,W-.03,.009,0x979999,M.METAL)
  for(let a of [.086,W-.083])q.box(a,deck+.57,.051,.048,1.167,.057,metal,M.METAL)
 }
 // Low outdoor armchairs under the timber soffit. The wide head span
 // faces the street, the two end chairs face one another across a table.
 for(let [x,a]of [[.766,.323],[1.712,-.312],[4.079,.505],[5.43,-.146],[6.493,-.339],[9.649,-1.079],[11.178,.835]]){
  const t=q.sub(x,-.859,a,deck)
  t.box(0,.424,0,.653,.121,.603,0xa19480,M.FABRIC,31)
  t.box(0,.719,-.289,.659,.491,.139,0xb7a894,M.FABRIC,31)
  if(l)for(let s of [-1,1]){
   t.box(.314*s,.423,.033,.042,.207,.604,metal,M.METAL,31)
   for(let z of [-.247,.201])t.box(.261*s,.233,z,.045,.463,.055,dark,M.METAL,15)
  }else t.box(0,.217,0,.392,.431,.401,dark,M.METAL,15)
 }
 for(let x of [3.123,10.394]){
  q.pole(x,-.626,deck,.69,.211,matte,M.STONE,.127,8)
  q.pole(x,-.626,deck+.679,.069,.388,ivory,M.STONE,.387,11)
 }
}
function facade(q,l){
 const p=q.sub(0,street-lower),u=q.sub(0,street-upper)
 room(p,l,.137,9.954,2.93,5.643,0xc6b393,0x98836d,M.TERRAZZO)
 const opts={sill:.217,head:2.917,frame:grey,fill:matte,coating:.469,transom:2.441,width:.047}
 sash(p,l,[.184,1.182,2.226,3.331,4.382,5.387,6.528,7.684,8.834,9.972],{...opts,doors:[2,3,5],num:2443})
 for(let [a,b]of [[0,.15],[9.99,10.935],[W-.067,W]])panel(p,a,b,.071,2.922,.011,ivory)
 serviceDoor(p,l,11.347,.149,.689,2.452,0x353133)
 sign(p,10.472,2.153,.025,.706,.16,'2443',dark,'Sans',650,4)
 panel(u,.041,.789,deck,6.097,0,matte)
 panel(u,10.943,W-.051,deck,6.095,0,ivory)
 sash(u,l,[.811,1.956,3.127,4.221,5.283,6.468,7.61,8.829,10.025,10.93],{...opts,sill:3.472,base:deck+.021,head:6.032,transom:5.62,doors:[2,5],blind:0x476067,frame:grey})
 for(let x of [.068,W-.054]){
  edge(q,x,-2.132,x,-.036,deck,6.321,ivory)
  edge(q,x-.002,-1.184,x-.002,.033,.065,deck-.051,ivory)
 }
 if(l){
  p.box(7.787,.633,-2.171,2.584,.946,.842,0xa59076,M.VERTICAL_SIDING,31)
  p.box(7.799,1.142,-2.177,2.702,.103,.913,paper,M.STONE,31)
  p.box(8.087,1.381,-2.322,.586,.407,.12,dark,M.METAL,31)
  for(let x of [2.389,4.449,6.463,8.437])p.box(x,2.793,-2.882,.054,.051,3.784,0xffeac4,M.GLOW)
 }
}
function lane(p,l){
 const w=main-lower
 panel(p,0,w,.022,cap,0,0xd6cdb8)
 panel(p,w,X-lower,.022,4.474,-.002,0xbbaa95)
 for(let z of [2.117,5.229,8.337,13.162,16.311,19.456]){
  for(let y of [1.871,4.568]){
   if(y<2&&z>6&&z<14)continue
   p.front(z,y,.022,2.604,1.427,0x746e67,M.METAL)
   p.front(z,y,.03,2.506,1.342,y<2?0x707575:0x595b57,M.WINDOW)
   if(!l)continue
   p.box(z,y,.044,.049,1.361,.081,grey,M.METAL,13)
   p.box(z,y-.724,.064,2.709,.077,.189,matte,M.STONE,61)
   if(z<9)p.front(z,y+.361,.051,2.433,.539,0x9a9383,M.FABRIC)
  }
 }
 serviceDoor(p,l,10.741,.131,1.184,2.423,0x575750,true)
 serviceDoor(p,l,28.906,.141,1.122,2.311,0x696658)
 conduit(p,l,24.118,1.214,4.129)
 if(l)for(let a of [.707,21.881,31.211])p.pole(a,.078,.118,a>25?4.116:5.799,.047,grey,M.METAL,.048,7)
}
function draw(b,r,l){
 const f=cal(b),q=f.sub(street,side,pi/2)
 porch.draw(b)
 facade(q,l)
 terrace(q,l)
 lane(f.sub(lower,back))
 edge(f,main,side,lower,side,.024,cap,matte)
 edge(f,X,side,main,side,.024,4.474,0xb2a48e)
 edge(f,main,back,main,side,4.134,cap,0xb99e82)
 edge(f,X,back,X,side,.017,4.474,0xb2a48e)
 const annex=f.sub(X,back,-pi/2)
 serviceDoor(annex,l,3.118,.135,1.073,2.363,0x7b7062)
 conduit(annex,l,6.552,1.364,4.012)
 annex.front(8.723,2.847,.014,1.794,.686,0x655d54,M.FLUTED_METAL)
 for(let [a,b,h]of [[street+1.877,main,6.252],[main,X,4.236]]){
  f.flat((a+b)/2,h,(side+back)/2,b-a,W,0xe0d9c6,M.TIN)
  for(let z of [side+.075,back-.078])f.box((a+b)/2,h+.242,z,b-a-.023,.114,.221,0xb6b5a9,M.TIN,31)
 }
 for(let [u,v,w]of [[12.192,43.291,.573],[12.242,46.296,.623],[22.818,42.091,.645],[24.768,48.866,.497],[30.846,42.773,.593]])ventilator(f,l,u,6.265,v,1.091,1.254,w)
}
export const offices=site(59731,draw,walls,porch.grade,bounds(porch.slabs[0].points))
