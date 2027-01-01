// Looking east across Park, the yellow No Outlet diamond stands between
// the lamp and the garage sign. The next warning faces northbound riders.
import {M,pi} from './palette.js'
import {cal,west} from './calParkFrame.js'
import {well,parkingSign,warningDiamond} from './calParkCurb.js'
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

export function posts(f,l,g){
 if(g){
  carWalls(f,g,street)
  g.post(f,254.547,210.401,.234)
  g.post(f,256.384,208.206,.063)
  g.post(f,251.782,216.227,.064)
  g.post(f,251.692,225.496,.057)
  return
 }
 warningDiamond(f.sub(256.384,208.206,west+.099),l,false)
 warningDiamond(f.sub(251.782,216.227,.384),l,true)
 parkingSign(f.sub(251.692,225.496,west-.269),l)
 well(f,l,251.819,211.246)
}
