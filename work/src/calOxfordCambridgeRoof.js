// Single lean-to roof shared by the four Cambridge storefronts.
// Returns at the rear are offset just under six metres. The front
// overhang stops at the opening in the screen above the tea patio.
import {M} from './palette.js'
import {facet,skirt,span} from './willowApproachCraft.js'
import {service,shutter,units,downpipe,pane} from './calAshMasonry.js'
import {wall} from './calAshPlan.js'

export const shellColor=0xb8a57c,coping=0x7a624d,bronze=0x554437,
 shale=0x7b6952,ivory=0xeee2c3,sill=0x855c3e,beam=0x855e3e
const pitch=(x,z)=>5.021+(z+111.142)*.042+(x+82)*.004
const contour=[-92.459,-111.274,-91.496,-111.28,-91.487,-109.273,
 -80.962,-109.316,-80.968,-111.134,-73.657,-111.164,-73.647,-109.297,
 -72.058,-109.302,-72.125,-124.369,-81.707,-124.327,-81.732,-130.202,-92.54,-130.173]
const behind=[-72.084,-111.174,-72.146,-124.317,-81.776,-124.273,
 -81.801,-130.164,-92.491,-130.116,-92.414,-111.271]
function side(f,l,g,x,z,X,Z,i){
 if(g){wall(g,f,x,z,X,Z,.127);return}
 const q=span(f,x,z,X,Z)
 const h=pitch(x,z),H=pitch(X,Z)
 f.b.quad(f.p(x,-.041,z),f.p(X,-.041,Z),f.p(X,H-.088,Z),f.p(x,h-.088,z),shellColor,M.STUCCO)
 q.box(0,.33,.016,q.len-.066,.653,.066,0x907954,M.CONCRETE,29)
 const w=q.len/2
 q.beam([-w,h-.121,.014],[w,H-.121,.014],.119,.147,coping,M.METAL)
 if(!l)return
 if(i===1||i===3){
  for(let s of [-1,1]){
   const x=s*q.len*.286
   service(q,l,x,.023,s===1?0x746143:0x758273)
   shutter(q,l,x+.817,2.492,.037,.412,.437,0x766955)
   q.box(x,2.73,.15,.263,.113,.381,bronze,M.METAL)
   q.box(x,2.688,.238,.226,.059,.206,0xf3e4b4,M.GLOW)
   q.box(x+.852,1.145,.149,.257,.44,.176,0x8a8981,M.METAL)
   q.pole(x+.85,.14,1.336,1.932,.026,0x7a746a,M.METAL,.025,6)
   downpipe(q,l,s*(w-.176),s>0?H-.139:h-.139,.101,0x907c6d)
  }
  pane(q,l,0,2.019,.038,1.749,.953,bronze,0x6f746d,1,3,true)
 }else{
  for(let j=0,n=Math.floor(q.len/2.368);j<n;j++){
   const x=((j+.5)/n-.5)*q.len
   q.box(x,3.843,.011,.213,.162,.137,coping,M.PLANK,29)
  }
  if(!i)for(let j of [-4.713,-2.878,3.673]){
   q.box(j,1.514,.073,.381,.635,.146,0x817765,M.METAL)
   q.disk(j,1.613,.171,.119,.119,0x35332f,M.MATTE,12)
   q.pole(j,.123,1.699,1.979,.031,0x8b8b7a,M.METAL,.027,6,false)
  }
 }
 for(let y of [.774,3.359])q.front(0,y,.01,q.len-.036,.017,0x866b4e)
}
export function terraceRear(f,l,g){
 for(let i=0;i<behind.length-2;i+=2)
  side(f,l,g,...behind.slice(i,i+4),i/2)
 if(g)return
 facet(f,contour,pitch,0xb5ab9a,M.ROOF,.184,0xceba9c)
 skirt(f,contour,pitch,.209,0x8d704f,M.PLANK)
 units(f,l,4.662,[[-78.61,-118.393,1.036,1.075,1.173,0x948a76],[-82.517,-119.594,1.039,.92,.772]])
 if(!l)return
 for(let [x,z]of [[-81.397,-119.891],[-78.696,-116.789],[-86.601,-121.477],[-74.691,-118.918]]){
  const y=pitch(x,z)
  f.pole(x,z,y-.22,.67,.102,0x84867c,M.METAL,.089,8,false)
  f.pole(x,z,y+.413,.115,.181,0x73746a,M.METAL,.062,8,'end')
 }
}
