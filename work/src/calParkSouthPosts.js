// Looking east across Park, the yellow No Outlet diamond stands between
// the lamp and the garage sign. The next warning faces northbound riders.
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {cal,west} from './calParkFrame.js'
import {well,parkingSign} from './calParkCurb.js'
import {carWalls,parked} from './calParkSouthGarage.js'

const street=[
 [250.124,232.677,-pi/2+.009,4,0x8a8d8e,0],
 [265.446,206.636,.008,1,0x404148,0],
 [271.457,206.618,-.013,6,0xd9d5c9,0],
 [279.151,206.381,-.015,3,0x32363a,0],
 [289.505,206.137,-.032,6,0x46484b,0],
 [273.824,197.896,pi+.024,1,0x94332b,0]
]
const lamp=q=>q.sub(254.547,210.401,.986,.135)
// Slim pole and short swan neck over the northeast end of the crossing.
function swan(b,_,l){
 const p=lamp(cal(b)),zinc=0xb9b9b2
 p.pole(0,0,-.047,.193,.21,0x979283,M.CONCRETE,.197,10)
 p.pole(0,0,.138,.217,.16,zinc,M.METAL,.116,11,false)
 p.pole(0,0,.352,8.526,.112,zinc,M.METAL,.061,l?10:7)
 if(l)for(let h of [.26,1.95,2.331])p.pole(0,0,h,.041,h<1?.158:.12,0x93948d,M.METAL,h<1?.158:.12,10)
 const arc=[[0,8.535,0],[-.18,8.874,0],[-.526,9.141,0],[-1.138,9.348,0],[-2.653,9.547,0],[-3.387,9.567,0]]
 for(let i=1;i<arc.length;i++)p.pipe(arc[i-1],arc[i],.052,zinc,M.METAL,.051,8,false)
 p.pipe([-.05,8.204,.004],[-1.45,9.359,.004],.032,0x979b99,M.METAL,.032,7,false)
 p.box(-3.583,9.566,0,.801,.136,.313,0x93938c,M.METAL)
 p.box(-3.681,9.488,0,.536,.074,.281,0xffeabb,M.GLOW)
}
export function grantExtras(w,insert){
 parked(w,street)
 if(!insert)return
 const pole=lamp(cal(null)),lit=pole.sub(-3.68,0)
 insert(pole.x,pole.z,swan,null,4.69)
 w.light?.add(lit.x,lit.z,9.555,.58)
}

const zinc=0x949595,yellow=0xf5b51a,ink=0x302718
function diamond(q,l,bump){
 const h=bump?3.043:2.737,a=bump?.563:.53
 q.pole(0,0,.129,h+.25,.039,zinc,M.METAL,.032,7)
 q.pole(0,0,.134,.091,.073,0x635b51,M.METAL,.055,6)
 const p=(s,t,r,z)=>q.p(r*s,h+r*t,z)
 const sheet=(r,z,c,back=1)=>q.b.quad(p(0,-1,r,z),p(back,0,r,z),p(0,1,r,z),p(-back,0,r,z),c,M.METAL)
 sheet(a,.048,zinc,-1)
 sheet(a,.057,yellow)
 sheet(a-.022,.059,ink)
 sheet(a-.044,.061,yellow)
 if(bump){
  q.box(0,2.211,.052,.397,.466,.026,zinc,M.METAL)
  q.front(0,2.211,.069,.389,.46,yellow,M.METAL)
  q.front(0,2.211,.071,.368,.437,ink,M.METAL)
  q.front(0,2.211,.073,.348,.416,yellow,M.METAL)
 }
 if(!l)return
 sign(q,0,h+.077,.07,bump?.479:.199,.122,bump?'BUMP':'NO',ink,'Narrow',740)
 sign(q,0,h-.077,.07,bump?.511:.59,.113,bump?'AHEAD':'OUTLET',ink,'Narrow',740)
 if(bump){
  sign(q,0,2.27,.08,.242,.19,'15',ink,'Sans',730)
  sign(q,0,2.098,.08,.232,.075,'M P H',ink,'Narrow',710)
 }
 for(let j of [-1,1])q.disk(0,h+j*(a-.147),.074,.012,.012,zinc,M.METAL,6)
 for(let j=0;j<12;j++)q.front(0,.262+.139*j,.042,.012,.023,0x514b45,M.IRON)
}
export function posts(f,l,g){
 if(g){
  carWalls(f,g,street)
  g.post(f,254.547,210.401,.234)
  g.post(f,256.384,208.206,.063)
  g.post(f,251.782,216.227,.064)
  g.post(f,251.692,225.496,.057)
  return
 }
 diamond(f.sub(256.384,208.206,west+.099),l,false)
 diamond(f.sub(251.782,216.227,.384),l,true)
 parkingSign(f.sub(251.692,225.496,west-.269),l)
 well(f,l,251.819,211.246)
}
