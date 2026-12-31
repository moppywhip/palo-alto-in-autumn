// Former tutor office, the narrow walk to Backyard Brew, and the small
// service structures along New Mayfield Lane. The café is temporarily
// closed in this snapshot. Furniture in the yard stays folded or stacked.
import {M,pi,tint} from './palette.js'
import {sign} from './atlas.js'
import {shade} from './millwork.js'
import {room,glazing,entry} from './display.js'
import {shell,service,downpipe,cap,units,shutter,ink,enamel,sash,aluminum,cedar} from './calAshMasonry.js'
import {apron,solids,site} from './calAshPlan.js'
import {chair} from './calAshPatios.js'
import {parasol} from './laneTerraces.js'

const sand=0xe4cc92,ochre=0xb89262,cream=0xf2e5bc,tin=0x757870
const alley=apron()
alley.slab(-88.891,-87.693,-32.853,-13.671,0x9f998c,M.CONCRETE,.16)
alley.slab(-87.71,-79.155,-14.63,-13.521,0xc3b28d,M.CONCRETE)
alley.slab(-87.688,-83.364,-32.57,-25.497,0xa79d8e,M.CONCRETE)
alley.slab(-88.876,-84.687,-39.671,-32.849,0x867362,M.PLANK,.202)
alley.slab(-88.713,-81.641,-46.816,-39.672,0x958674,M.PLANK,.198)
alley.slab(-98.218,-88.883,-46.559,-35.178,0x7d7565,M.CONCRETE,.189)

function office(q,l){
 q.box(0,4.222,-.166,q.len+.013,2.327,.333,sand,M.STUCCO,45)
 cap(q,q.len+.174,5.447,.387,cream,.089,-.131)
 for(let x of [-4.104,-1.962,1.798,4.102]){
  q.box(x,1.539,-.136,.289,3.107,.294,sand,M.STUCCO,13)
  q.box(x,.481,-.127,.336,.952,.348,ochre,M.STUCCO,29)
 }
 const h=q.sub(0,-.248)
 h.box(-3.042,.653,0,2.031,1.364,.318,sand,M.STUCCO,29)
 h.box(.538,.427,0,2.527,.887,.308,sand,M.STUCCO,29)
 if(!l){
  h.front(0,1.651,-.136,q.len-.16,2.966,0x344747,M.GLASS)
  return
 }
 room(h,8.263,3.051,5.471,0x937e5f,0x807054,0xa48462)
 entry(h,-1.228,0,1.112,3.094,tin,l,'442',false)
 glazing(h,-3.048,1.844,1.348,3.093,1,tin,l,0,2.45)
 glazing(h,.552,2.372,.881,3.093,2,tin,l,0,2.45)
 glazing(h,2.952,2.096,.173,3.093,2,tin,l,0,2.45)
 for(let [x,w,y]of [[-3.035,1.821,1.351],[.558,2.361,.887],[2.959,2.019,.193]]){
  for(let i=0,n=l===2?Math.ceil(w/.147):5;i<n;i++){
   const a=h.sub(x+w*((i+.5)/n-.5),-.117,.372)
   a.box(0,(y+2.439)*.5,0,w/n-.004,2.441-y,.018,i%2?0xbbb4a1:0xd1cbbc,M.FABRIC,13)
  }
 }
 for(let z of [-1.178,-2.4,-3.622]){
  h.box(.983,.923,z,1.411,.077,.663,0x9b7046,M.PLANK,31)
  h.box(.983,.554,z,.124,.691,.429,ashGrey,M.METAL,31)
 }
 // Dark scalloped canvas and the row of chairs under it.
 shade(q,0,3.157,8.508,0,1.466,0x4e4438,l,'','Sans',0,.371,.156)
 if(l===2)for(let i=0;i<34;i++){
  const x=(i-16.5)*.25
  q.disk(x,2.457,1.468,.125,.061,cream,M.FABRIC,8)
  q.disk(x,2.473,1.472,.125,.061,0x413b33,M.FABRIC,8)
 }
 for(let i=0;i<4;i++){
  const v=q.sub(3.561-i*.469,.313,i*.086-.037,.14)
  chair(v,1,0x3b403e,'weave')
  if(l===2)chair(v.sub(0,-.014,0,.11),1,0x404640,'weave')
 }
}
const ashGrey=0x5d6260
function gate(f,l,z,x,w){
 const q=f.sub(x,z)
 q.box(0,.789,0,w,1.312,.071,0x826249,M.PLANK,31)
 if(l){
  for(let y of [.299,1.201,1.474])q.box(0,y,0,w+.029,.064,.115,0x533f30,M.PLANK,31)
  for(let s of [-1,1])q.box(s*(w/2-.038),.871,0,.079,1.478,.118,sash,M.METAL,31)
 }
}
function storefront(f,l){
 const q=shell(f,-87.716,-79.151,-13.887,-25.523,5.073,sand)
 office(q,l)
 units(q,l,5.071,[[.896,-7.132,1.188,1.679,.582],[-1.667,-9.37,1.311,1.224,.648]])
 // The alley has daylight overhead and a hanging entry pointer between
 // the two street elevations. There is no service window on the street.
 const g=f.sub(-88.301,-14.397)
 g.box(0,3.048,0,1.122,.077,.116,sash,M.METAL,47)
 gate(f,l,-20.127,-88.298,1.139)
 if(!l)return
 for(let s of [-1,1])g.pole(.367*s,0,2.771,.261,.011,sash,M.METAL,.011,5,false)
 g.box(0,2.648,.005,.971,.416,.059,0x54412d,M.PLANK,31)
 sign(g,0,2.735,.039,.937,.138,'BACKYARD',enamel,'Sans',715,5)
 sign(g,0,2.56,.039,.664,.126,'BREW',enamel,'Sans',715,11)
 g.box(0,.996,-5.646,.582,.332,.026,0xf0e2c6,M.MATTE,29)
 sign(g,0,1.048,-5.628,.509,.081,'TEMPORARILY',sash,'Narrow',600,7)
 sign(g,0,.929,-5.628,.416,.093,'CLOSED',sash,'Narrow',720,2)
 const rear=f.sub(-83.428,-25.523,pi)
 service(rear,l,1.668,0,0x67675e)
 shutter(rear,l,3.133,2.657,.073,1.127,.438,aluminum)
 downpipe(rear,l,4.059,5.193)
 // Suspended lamps over the closed courtyard and idle tables beyond.
 for(let i=0;i<4;i++){
  const u=-86.481+i*.884
  f.pipe([u,3.011,-25.62],[u-.307,2.807,-32.451],.012,0x423833,M.METAL,.012,4,false)
  for(let j=0;j<6;j++)f.pole(u-j*.046,-26.409-j,2.901-j*.029,.066,.029,0xd8c09e,M.GLASS,.024,5,false)
 }
 for(let i=0;i<2;i++){
  const p=f.sub(-86.149,-27.315-3.774*i,.17*i,.157)
  p.box(0,.719,0,1.598,.101,.741,0x97744d,M.PLANK,31)
  for(let s of [-1,1]){
   p.box(s*.541,.368,0,.101,.693,.573,ink,M.METAL,31)
   p.box(0,.431,s*.68,1.612,.116,.292,0x876537,M.PLANK,31)
  }
  parasol(p,l,1,2.639,0xb7a384,false,true)
 }
}
function frontWalls(f,g){
 solids(g,f,[[-87.717,-79.151,-14.043,-25.523],[-81.594,-79.61,-13.21,-14.028],
  [-88.904,-87.683,-20.17,-20.096],[-86.993,-85.304,-26.451,-28.171],[-86.993,-85.304,-30.241,-31.954]])
}
export const closedBrew=site(59408,storefront,frontWalls,alley)

// The large white roof in the survey is lightweight and up on legs.
// Through the side screen the folded furnishings remain visible.
function terrace(f,l){
 const tarp=0xe1d9bc,q=f.sub(-93.484,-40.93)
 const W=9.691,D=11.229
 q.box(0,2.867,0,W,.133,D,tarp,M.FABRIC,47)
 const r=f.sub(-87.265,-41.37)
 r.box(0,2.704,0,2.983,.13,9.663,0xc9bda3,M.TIN,47)
 for(let s of [-1,1]){
  q.box(s*4.817,.691,0,.097,1.201,D,0x805d42,M.PLANK,31)
  q.box(0,.708,s*5.53,W,1.16,.106,0x766345,M.PLANK,31)
  if(l)for(let i=-2;i<=2;i++){
   q.pole(s*4.812,i*2.761,.131,2.681,.043,tin,M.METAL,.043,6,false)
   q.pole(i*2.276,s*5.526,.173,2.643,.043,tin,M.METAL,.043,6,false)
   r.pole(s*1.412,i*2.362,.127,2.557,.041,tin,M.METAL,.041,6,false)
  }
 }
 if(!l)return
 for(let i=-2;i<=2;i++)q.box(i*1.722,2.946,0,.029,.029,D,0xc3b497,M.METAL,31)
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
  const t=q.sub(i*2.799,j*3.454,.031*(i+j),.189)
  t.box(0,.742,0,1.242,.082,.811,0x866449,M.PLANK,31)
  t.box(0,.381,0,.152,.717,.291,sash,M.METAL,31)
  for(let k=0;k<2;k++)chair(t.sub(1-.017*k,-.217*k,.176*j,k*.101),1,0x44403c)
 }
 // Stacked serviceware inside the narrow end of the covered work space.
 r.box(0,.711,0,1.117,1.126,9.615,0x8d775d,M.PLANK,31)
 if(l===2){
  for(let i=-3;i<=3;i++)r.box(0,1.477,i*1.304,.726,.369,.939,0x765f4a,M.PLANK,31)
  r.box(0,1.054,-4.514,2.783,1.753,.111,tin,M.METAL,31)
 }
}
const courtyard=site(67576,terrace,(f,g)=>{
 solids(g,f,[[-98.316,-88.679,-46.488,-35.321],[-88.701,-85.763,-46.166,-36.573]])
})
function annex(id,x,X,z,Z,h,c,variant){
 const w=X-x
 return site(id,(f,l)=>{
  const p=shell(f,x,X,z,Z,h,c,M.TIN)
  p.front(0,h/2,0,w,h,c,M.TIN)
  cap(p,w+.051,h+.051,.064,tint(c,.822),.072)
  if(!l)return
  const rear=f.sub((x+X)/2,Z,pi)
  if(variant===0){
   service(rear,l,-.501,.023,tint(c,.776))
   shutter(rear,l,.761,1.599,.077,.601,.552,tin)
  }else if(variant===1){
   for(let s of [-1,1]){
    rear.box(s*w*.247,1.167,.044,w*.462,2.062,.077,tint(c,.934),M.TIN,29)
    rear.box(s*.237,1.198,.142,.028,1.911,.042,aluminum,M.CHROME,31)
   }
  }else if(variant===2){
   const t=f.sub(x,(z+Z)/2,pi/2)
   shutter(t,l,.752,1.921,.082,1.619,1.263,aluminum)
   service(t,l,-1.332,.056,tin)
   t.box(.834,1.178,.203,1.881,.064,.416,cedar,M.PLANK,31)
  }else{
   shutter(rear,l,0,1.364,.074,1.449,1.148,tin)
   rear.pole(.652,.174,.198,2.544,.066,aluminum,M.CHROME,.06,7,false)
  }
 },(f,g)=>solids(g,f,[[x,X,z,Z]]))
}
export const yard=[courtyard,
 annex(67577,-88.148,-84.927,-48.071,-51.127,2.411,0xc4b89b,0),
 annex(67578,-81.657,-78.116,-47.61,-51.133,2.226,0xb7b295,1),
 annex(67579,-81.618,-78.988,-39.651,-45.662,2.892,0xd9d3b9,2),
 annex(44756,-75.879,-74.128,-46.686,-48.464,2.743,0x9eaaa3,3)
]
