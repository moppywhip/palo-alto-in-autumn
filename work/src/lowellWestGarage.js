// The detached outbuilding sits on the same axis as the north–south
// drive. The crown and the bright rectangle beside it are visible in
// plan. The doors and small yard return are estimates under the trees.
import {M,pi,rng} from './palette.js'
import {sash} from './lowellWestWindows.js'
import {gable} from './lowellWestRoof.js'
import {fence} from './calYaleEastBlockDetail.js'
import {hedge} from './calYaleLots.js'
import {bush} from './garden.js'
import {site,front,board,home,rearWalk,trim,pale} from './lowellWestPlan.js'

const base=home(null)
const rect=(a,z,b,Z,y,c,m)=>rearWalk.put(base,[a,z,a,Z,b,Z,b,z],y,c,m)
rect(17.273,22.134,18.482,23.596,.123,0x64432d,M.SOIL)
rect(11.407,25.884,17.828,32.133,.154,0xa69c8d,M.CONCRETE)
rect(11.253,27.203,12.525,30.324,.174,0xc6b896,M.TRAVERTINE)
rect(-4.106,21.297,18.343,39.514,.112,0x83904b,M.GRASS)
rect(-4.217,37.372,18.227,39.544,.121,0x564730,M.SOIL)
rect(-4.246,16.974,-2.131,39.287,.128,0x64533d,M.SOIL)
rect(-.452,17.422,10.617,20.672,.138,0xbaad90,M.TRAVERTINE)
rect(4.112,16.391,8.447,17.546,.212,0xb1a287,M.TRAVERTINE)
rect(9.764,16.542,10.68,25.63,.121,0x826b4e,M.SOIL)
for(let i=0;i<7;i++){
 const z=16.741+i*1.315
 rect(9.846,z,10.61,z+1.041,.137+Math.sin(i)*.002,0xb8ad95,M.CONCRETE)
}

function garage(f,l){
 const t=f.sub(0,0,pi/2)
 gable(t,l,25.458,31.708,25.866,31.37,-17.709,-12.222,
  -18.013,-14.937,-11.851,3.968,2.588,2.594)
 const q=front(f,14.937,25.866)
 q.box(0,1.27,.016,4.849,2.224,.083,0x756858,M.PLANK,61)
 for(let s of [-1,1])q.box(2.411*s,1.27,.079,.116,2.218,.121,trim,M.PLANK,13)
 q.box(0,2.426,.072,4.941,.137,.147,trim,M.PLANK,61)
 for(let j=0;j<4;j++){
  const a=.427+j*.547
  q.front(0,a,.071,4.717,.528,board,M.PLANK)
  for(let k=0;k<7;k++){
   const x=.669*(k-3)
   q.front(x,a,.079,.598,.433,pale,M.PLANK)
   q.front(x,a,.087,.528,.361,j===3?0x565f61:0xe0dacc,j===3?M.WINDOW:M.PLANK)
   if(j===3&&l)q.front(x,a,.092,.03,.398,trim,M.PLANK)
  }
 }
 q.front(0,2.942,.012,.71,.305,0x685948,M.PLANK)
 if(l)for(let i=-2;i<=2;i++)q.front(0,2.942+i*.053,.037,.669,.026,trim,M.PLANK)
 const r=f.sub(12.222,28.589,pi/2)
 sash(r.sub(0,0,0,1.574),l,1.168,1.047,.802)
 for(let s of [-1,1])r.box(1.384*s,1.344,.861,.089,2.308,.091,pale,M.PLANK,15)
 r.box(0,2.436,.529,2.965,.101,1.067,0xece3c8,M.PLANK)
}

function yard(f,l,g){
 if(g){
  g.rect(f,14.966,28.618,5.487,5.504,.039)
  for(let s of [-1,1])g.post(f,11.361,28.589+s*1.384,.068)
 }else garage(f,l)
 fence(f,l,g,-4.173,3.106,-4.159,39.461,1.865,0x70543d,.094,.009)
 fence(f,l,g,-4.206,39.571,18.481,39.527,1.884,0x695339,.097,.009)
 hedge(f,g,l,-3.427,3.541,-3.38,38.648,1.238,2.008,.104)
 hedge(f,g,l,-2.148,38.578,17.492,38.505,1.423,1.434,.116)
 hedge(f,g,l,11.664,32.683,17.518,32.794,1.155,.759,.116)
 if(g)return
 const R=rng(49081)
 for(let i=0;i<14;i++){
  const x=i<7?R.b(.573,3.395):R.b(7.884,9.16)
  bush(f,x,.145,R.b(16.635,17.431),R.b(.334,.531),
   R.b(.361,.803),R.pick([0x4f6b30,0x72803c,0x445f3b]),R,l)
 }
}

export const lowellWestGarage=site(49081,rearWalk,[775.674,1703,798.534,1739.723],yard)
