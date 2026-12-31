// The laboratory keeps both banks of ground glass frosted. Daylight
// reaches the small clear vestibule between them, under a thin white
// marquee. The old sign board above is blank in October 2025.
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {entry,glazing,room,counter} from './display.js'
import {ash,apron,site,outline} from './calAshPlan.js'
import {ink,enamel,aluminum,units,downpipe,service,shutter} from './calAshMasonry.js'
import {panels} from './calYaleDesk.js'
import {parkingPole,envelope,outlineFace,sidewalkPanel} from './calYaleEastDetail.js'

const p=[-177.415,-75.529,-178.573,-64.19,-156.502,-63.936,-156.307,-75.435]
const plate=apron(),q=outlineFace(ash(null),p)
const W=q.len,plaster=0xeae9e1,silver=0x9da4a0,frost=0x98adb1,bronze=0x36363b
sidewalkPanel(plate,q,-W/2,W/2,-.112,.634,.151)
sidewalkPanel(plate,q,2.165,3.296,.836,1.347,.155,0x897369,M.AGGREGATE)
plate.slab(-180.136,-179.319,-73.481,-72.089,0x73553a,M.SOIL,.153)

function opaque(q,l,x,w,n,door=false){
 const v=q.sub(x,.012)
 if(!l){
  v.front(0,1.573,0,w,2.903,frost,M.BLINDS)
  return
 }
 glazing(v,0,w,.206,2.845,n,bronze,l,.017,0,.052,.533)
 for(let i=0;i<n;i++){
  const u=w*((i+.5)/n-.5)
  v.front(u,1.513,-.041,w/n+.004,2.682,frost,M.MATTE)
  v.front(u,2.719,-.033,w/n,.231,0x737f84,M.MATTE)
  if(door&&i<2){
   v.box(u,.197,.017,w/n,.121,.146,bronze,M.METAL,29)
   v.box(u,1.056,.082,w/n-.041,.046,.032,bronze,M.METAL,29)
   v.box(u+(i===0?1:-1)*.137,1.122,.138,.031,.435,.034,silver,M.CHROME)
  }
 }
}
function post(f,g,l){
 parkingPole(f,l,g,-179.476,-69.388,.02)
 if(!g&&l){
  const q=f.sub(-179.476,-69.388,pi+.02)
  q.front(0,2.541,.048,.353,.518,silver,M.METAL)
 }
}
function facade(f,l){
 const q=envelope(f,p,4.181,plaster)
 q.box(0,3.686,-.111,W,1.576,.221,plaster,M.STUCCO,29)
 q.box(0,4.423,-.122,W+.021,.091,.307,enamel,M.METAL,61)
 q.box(0,2.965,.383,W+.034,.188,1.019,plaster,M.STUCCO,63)
 q.box(0,3.066,.913,W+.057,.086,.082,enamel,M.METAL)
 q.box(0,2.844,-.049,W-.265,.083,.236,ink,M.METAL,45)
 for(let [x,w]of [[-5.581,.219],[.879,.384],[5.546,.302]])
  q.box(x,1.506,.104,w,3.022,.362,plaster,M.STUCCO,13)
 q.box(0,.108,-.026,W-.031,.187,.188,bronze,M.METAL,29)
 opaque(q,l,-3.359,4.228,3)
 opaque(q,l,3.253,4.364,4,true)
 entry(q,-.273,.027,1.887,2.863,bronze,l,'2325',true,2.349,.155,true)
 if(l){
  sign(q,-1.944,1.778,.077,.967,.107,'PaloAltoPathology',0xf5f7f2,'Sans',530,1)
  room(q.sub(-.287,-.049),2.478,2.856,4.439,0xc6c3bf,0x928c81,0xc1c0b7,.155)
  counter(q.sub(-.361,-3.482),1.929,1.273,.589,0x61584a,0xcccbbe)
  panels(q,l,-.281,-2.351,1.316,1,2.725)
  q.box(-.873,1.763,.081,.124,.169,.029,0xe0d6c0,M.MATTE)
  q.box(-1.238,1.496,.102,.042,.151,.061,silver,M.METAL)
  if(l===2){
   let u=[-4.901,3.265,.11]
   for(let t of [[-4.24,3.393,.148],[-3.749,3.269,.091],[-3.627,3.133,.131],[-3.581,3.564,.129],[-3.262,3.613,.135],[-2.837,3.396,.113]]){
    q.pipe(u,t,.014,0x676761,M.METAL,.014,5,false)
    u=t
   }
  }
  units(f,l,4.181,[[-173.585,-69.716,2.103,2.793,1.071],[-170.86,-69.789,1.469,2.757,1.017]])
 }
 const r=f.sub(-156.331,-69.469,-pi/2)
 service(r,l,-2.476,.087,0x70776f,1.034,2.317)
 shutter(r,l,1.634,2.635,.047,1.776,.966,0x716f66)
 downpipe(r,l,-4.527,4.202,.126)
 post(f,0,l)
}
function solid(f,g){
 outline(g,f,p)
 post(f,g,0)
}
export const pathology=site(59723,facade,solid,plate)
