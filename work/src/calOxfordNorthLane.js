// The utility drop and portable hoop stand in the grass strip.
// Two different depths of recess shelter the entrances to the offices.
import {M,pi,rng} from './palette.js'
import {ash,apron,bollard,site} from './calAshPlan.js'
import {hedge} from './calYaleLots.js'
import {tuft,bush} from './garden.js'
import {paint} from './motors.js'
import {rakeFrame,office} from './calOxfordNorthRake.js'
import {woodFence,timed} from './calOxfordNorthGardens.js'
import {basketball} from './calOxfordNorthHoop.js'

const stone=0xcbbda6,yard=0x83644c
const f=ash(null),curb=f.sub(-235.964,-314.31,pi+.005)
const cypress=[4.087,6.579,11.594,14.116]
function lane(){
 const p=apron(),q=rakeFrame(f)
 p.put(q,[14.653,1.017,18.616,1.017,18.616,-15.291,18.371,-15.291,18.371,-36.726,
  .248,-36.726,.248,-15.179,14.651,-15.179],.146,0x988d7e,M.CONCRETE)
 p.put(q,[18.623,1.019,20.211,1.016,20.221,-17.541,18.647,-17.538],.149,0xb8ab96,M.CONCRETE)
 for(let [x,w]of [[5.198,1.421],[12.893,2.139]]){
  const a=x-w/2,b=x+w/2
  p.put(q,[a-.086,.971,b+.128,.972,b,-1.231,a,-1.229],.158,stone,M.CONCRETE)
 }
 for(let [a,b]of [[.265,4.395],[6.073,11.732],[14.067,14.681]])
  p.put(q,[a,.761,b,.762,b,-1.208,a,-1.205],.168,yard,M.SOIL)
 return p
}
function power(f,l,g){
 const x=-257.576,z=-316.036,H=10.366
 const p=f.sub(x,z)
 if(g){
  bollard(g,p,0,0,.152)
  g.rect(p,5.874,.122,1.34,.101,.047)
  return
 }
 const h0=[6.281,.103,.094],h1=[.086,9.853,.017],black=0x38312e
 const pin=u=>h0.map((t,i)=>t+(h1[i]-t)*u)
 p.pole(0,0,.099,H,.162,0x6d4a34,M.BARK,.109,l?9:6)
 p.pipe(h0,pin(.26),.027,0xc6ad7e,M.MATTE,.023,6)
 p.pipe(pin(.26),h1,.011,0xb0a99c,M.METAL,.011,4,false)
 if(!l)return
 p.box(.02,10.216,0,.207,.193,1.159,0x684635,M.PLANK)
 for(let y of [1.564,4.841,6.702,8.642,9.881])
  p.pole(0,0,y,.044,.163,0x938676,M.METAL,.169,8,false)
 // Three conductors on matching crossarms at the ends of one span.
 p.box(35.492,9.439,.101,.212,.171,1.177,0x664634,M.PLANK)
 for(let j=0;j<3;j++){
  const z=(j-1)*.412
  p.pole(0,z,10.304,.136,.064,0x706346,M.GLAZE,.058,7)
  p.pole(35.492,z+.101,9.512,.15,.063,0x736247,M.GLAZE,.058,7)
  const pt=t=>[35.492*t,10.427-.791*t-4.614*t*(1-t),z+.101*t]
  for(let i=0;i<12;i++)p.pipe(pt(i/12),pt((i+1)/12),.016,black,M.MATTE,.016,4,false)
 }
 if(l===2){
  p.pipe([.082,4.831,.134],[.075,9.671,.117],.022,0x8c8478,M.METAL,.022,6)
  p.box(-.147,2.076,0,.173,.468,.155,0x715442,M.METAL)
 }
}
function shrubs(q,l,g){
 hedge(q,g,l,6.741,.406,11.216,.406,.556,.896,.17)
 hedge(q,g,l,.539,-.148,.629,.384,.657,2.018,.17)
 for(let x of cypress){
  const z=.278+(x%1)*.238
  if(g){bollard(g,q,x,z,.186);continue}
  // Opaque tapered cores behind fine foliage. Exposed material
  // with cutout leaves made the trunks look broken in silhouette.
  q.pole(x,z,.159,1.461,.155,0x3c4e23,M.MOSS,.139,l?7:5)
  q.pole(x,z,1.601,.515,.141,0x455a2b,M.MOSS,.034,l?7:5)
  if(l){
   const r=rng(Math.floor(582*x))
   for(let j=0;j<5;j++)bush(q,x+r.b(-.021,.021),.211+.339*j,z,
      .212-.057*(j===4),.526,r.pick([0x405321,0x3c5021,0x4e6728]),r,1)
  }
 }
 if(g||!l)return
 const r=rng(560)
 for(let [a,b] of [[1.079,3.671],[6.927,11.225]])for(let x=a;x<b;x+=.471){
  bush(q,x,.179,-.093,r.b(.274,.537),r.b(.323,.647),r.pick([0x6d733a,0x9a8856,0x56602c]),r,1)
  if(l===2)tuft(q,x,.17,.609,.258,.305,0xad9764,r)
 }
 for(let x of [1.341,2.017,7.246,10.912])
  tuft(q,x,.174,-.687,.426,.371,0xa46945,r)
}
function walk(f,l,g){
 const q=rakeFrame(f)
 office(q,l,g)
 basketball(f,l,g)
 power(f,l,g)
 shrubs(q,l,g)
 timed(f,l,g,-247.151,-316.054,-.04)
 woodFence(f,l,g,[-257.821,-355.963],[-239.369,-355.887],1.864,0x96715c,0x976a4a)
 woodFence(f,l,g,[-238.962,-355.386],[-238.94,-337.389],1.782)
 if(g){
  g.rect(curb,0,0,4.468,1.845,.099)
  return
 }
 if(!l)return
 // Joints in the exposed apron turn into smooth, unbroken concrete
 // in the covered drive. Drainage covers sit clear of the back doors.
 for(let z of [.784,-3.395,-8.397,-13.413])q.flat(16.624,.149,z,3.814,.019,0x706855,M.MATTE)
 for(let z of [-15.571,-22.074,-29.622])q.flat(9.367,.149,z,17.977,.024,0x857e70,M.MATTE)
 q.flat(15.667,.151,-16.242,.611,.586,0x665f50,M.METAL)
 if(l===2)for(let i=-4;i<=4;i++)q.flat(15.66+i*.057,.154,-16.241,.022,.524,0x433d34,M.MATTE)
}
export const offices={...site(44435,walk,(f,g)=>walk(f,2,g),lane()),
 extra(w){w.lotCars.push([curb.x,curb.z,curb.a,2,paint[6],.003])}}
